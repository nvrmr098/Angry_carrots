// ===== Environment: textured ground, 3D grass, water, sky, day/night, weather, bloom =====
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RINGS, MAX_RING, BIOMES, WORLD_R, CASTLE_R, FENCE_R } from './data.js';
import { TEX } from './textures.js';
import { WATER, waterAt, bakeWaterMap } from './world.js';
import { onRoad } from './logic.js';

export const QUALITY = {
  low:    { pr: 1,   shadow: 0,    grass: 0,    bloom: false, rain: 350,  tex: 'low' },
  medium: { pr: 1.5, shadow: 1024, grass: 5400, bloom: false, rain: 800,  tex: 'medium' },
  high:   { pr: 2,   shadow: 2048, grass: 13500, bloom: true,  rain: 1400, tex: 'high' },
};
const GRASSY = [0, 1, 1, 0.75, 0, 0, 0.85, 0, 0];
let Q, scene, renderer, camera, composer, sky, skyMat, waterMat, waterMesh, grassMat, grassMesh, rainIM, rainData = [], snowIM, snowData = [], sun, moonLight, hemi, groundMat, waterTex;
export const ENV = { tod: 0.3, weather: 'clear', wT: 60, flash: 0, onThunder: null, night: 0 };

function noise(x, z) { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); }
function vn(x, z) { const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi, u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf); const a = noise(xi, zi), b = noise(xi + 1, zi), c = noise(xi, zi + 1), d = noise(xi + 1, zi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
function biomeAt(r) { for (let k = 1; k <= MAX_RING; k++) if (r < RINGS[k]) return k; return MAX_RING; }

export function initEnv(_scene, _renderer, _camera, quality, lights) {
  scene = _scene; renderer = _renderer; camera = _camera; Q = QUALITY[quality] || QUALITY.medium; sun = lights.sun; hemi = lights.hemi;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, Q.pr));
  renderer.shadowMap.enabled = Q.shadow > 0; if (Q.shadow) sun.shadow.mapSize.set(Q.shadow, Q.shadow);
  moonLight = new THREE.DirectionalLight(0x8fb0ff, 0); scene.add(moonLight); scene.add(moonLight.target);
  buildSky(); buildGround(); buildWater(); if (Q.grass) buildGrass(); buildWeather();
  if (Q.bloom) { composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera)); const b = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.42, 0.55, 0.82); composer.addPass(b); composer.addPass(new OutputPass()); }
  return Q;
}
export function envResize(w, h) { if (composer) composer.setSize(w, h); }
export function envRender() { if (composer) composer.render(); else renderer.render(scene, camera); }

/* ---------- sky ---------- */
function buildSky() {
  skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3() }, night: { value: 0 }, sunCol: { value: new THREE.Color(0xfff0c0) } },
    vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform float night; uniform vec3 sunCol; varying vec3 vD;
      float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453);}
      void main(){ float y=max(vD.y,0.0); vec3 c=mix(hor,top,pow(y,0.55)); float s=max(dot(vD,normalize(sunDir)),0.0);
        c+=sunCol*pow(s,600.0)*3.0 + sunCol*pow(s,12.0)*0.25*(1.0-night);
        vec3 q=floor(vD*220.0); float st=step(0.9975,h(q))*night*smoothstep(0.05,0.3,vD.y); c+=vec3(st);
        float m=max(dot(vD,normalize(-sunDir)),0.0); c+=vec3(0.85,0.9,1.0)*smoothstep(0.9985,0.999,m)*night*1.4;
        gl_FragColor=vec4(c,1.0); }` });
  sky = new THREE.Mesh(new THREE.SphereGeometry(520, 32, 16), skyMat); scene.add(sky);
}

/* ---------- ground: a GPU terrain grid that follows the camera ---------- */
let ground; const GSPAN = 560, GN = 280, GSTEP = GSPAN / GN;
const GLSL_NOISE = `float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float vn(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),u.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),u.x),u.y); }`;
function ringUniforms() { const c1 = [], c2 = [], gr = []; for (let k = 0; k <= MAX_RING; k++) { c1.push(new THREE.Color(k ? BIOMES[k].c1 : 0x7cc04e)); c2.push(new THREE.Color(k ? BIOMES[k].c2 : 0x5fa83c)); gr.push(GRASSY[k]); } return { c1, c2, gr }; }
function buildGround() {
  const W = bakeWaterMap();
  waterTex = new THREE.DataTexture(W.data, W.size, W.size, THREE.RedFormat, THREE.UnsignedByteType); waterTex.minFilter = waterTex.magFilter = THREE.LinearFilter; waterTex.wrapS = waterTex.wrapT = THREE.ClampToEdgeWrapping; waterTex.needsUpdate = true;
  const geo = new THREE.PlaneGeometry(GSPAN, GSPAN, GN, GN); geo.rotateX(-Math.PI / 2);
  const RU = ringUniforms();
  groundMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, metalness: 0 });
  const U = { uCenter: { value: new THREE.Vector2() }, tWater: { value: waterTex }, uSpan: { value: W.span }, uRings: { value: RINGS.slice() }, uC1: { value: RU.c1 }, uC2: { value: RU.c2 }, uGr: { value: RU.gr }, uT: { value: 0 }, uNight: { value: 0 },
    tG: { value: TEX.grass }, tN: { value: TEX.ground }, tD: { value: TEX.dirt }, tS: { value: TEX.stone } };
  groundMat.userData.U = U;
  groundMat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
      uniform vec2 uCenter; uniform sampler2D tWater; uniform float uSpan; uniform float uRings[9]; uniform vec3 uC1[9]; uniform vec3 uC2[9]; uniform float uGr[9];
      varying vec2 vXZ; varying vec3 vCol; varying vec4 vMa; varying vec4 vMb; varying float vWet;
      ${GLSL_NOISE}
      float wAt(vec2 w){ return texture2D(tWater, w / uSpan + 0.5).r; }
      float gH(vec2 w){ float r = length(w); float y = -wAt(w) * 1.7; if (r > ${WORLD_R.toFixed(1)}) y += (r - ${WORLD_R.toFixed(1)}) * 0.55 * (0.7 + 0.3 * sin(w.x * 0.031) * cos(w.y * 0.027)) + 2.5 * sin(w.x * 0.11) * sin(w.y * 0.13) * smoothstep(${WORLD_R.toFixed(1)}, ${(WORLD_R + 30).toFixed(1)}, r); return y; }
      int ringK(float r){ int k = 8; for (int i = 8; i >= 1; i--) { if (r < uRings[i]) k = i; } return k; }`)
      .replace('#include <beginnormal_vertex>', `vec2 wq = position.xz + uCenter; float e = 1.0; vec3 objectNormal = normalize(vec3(gH(wq - vec2(e, 0.)) - gH(wq + vec2(e, 0.)), 2.0 * e, gH(wq - vec2(0., e)) - gH(wq + vec2(0., e))));
        #ifdef USE_TANGENT
        vec3 objectTangent = vec3( tangent.xyz );
        #endif`)
      .replace('#include <begin_vertex>', `vec3 transformed = vec3(position); transformed.xz += uCenter; vec2 w = transformed.xz; float r = length(w);
        int k = ringK(r); float n = vn(w * 0.07) * 0.6 + vn(w * 0.3) * 0.4;
        vec3 col = mix(uC1[k], uC2[k], n); float g = uGr[k];
        vec4 ma = vec4(g, k == 3 ? 1. : 0., k == 4 ? 1. : 0., k == 5 ? 1. : 0.), mb = vec4(k == 6 ? 1. : 0., k == 7 ? 1. : 0., k == 8 ? 1. : 0., 0.);
        if (k < 8) { float ed = uRings[k] - r; if (ed < 7.0) { float f = (1.0 - ed / 7.0) * 0.5; col = mix(col, uC1[k + 1], f); ma.x = mix(ma.x, uGr[k + 1], f); } }
        if (k > 1) { float ed = r - uRings[k - 1]; if (ed < 7.0) { float f = (1.0 - ed / 7.0) * 0.5; col = mix(col, uC1[k - 1], f); ma.x = mix(ma.x, uGr[k - 1], f); } }
        if (r < ${(FENCE_R + 2).toFixed(1)}) { col = mix(col, vec3(0.30, 0.52, 0.22), 0.55); ma.x = 0.9; }
        if (r < ${(CASTLE_R + 0.6).toFixed(1)}) { mb.w = 1.0; ma.x = 0.0; }
        float wt = wAt(w); vWet = wt;
        if (r > ${WORLD_R.toFixed(1)}) { float f = smoothstep(${WORLD_R.toFixed(1)}, ${(WORLD_R + 40).toFixed(1)}, r); col = mix(col, vec3(0.36, 0.33, 0.31), f); ma.x *= 1.0 - f; }
        transformed.y = gH(w); vXZ = w; vCol = col; vMa = ma; vMb = mb;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      uniform sampler2D tG; uniform sampler2D tN; uniform sampler2D tD; uniform sampler2D tS; uniform float uT; uniform float uNight;
      varying vec2 vXZ; varying vec3 vCol; varying vec4 vMa; varying vec4 vMb; varying float vWet;
      ${GLSL_NOISE}
      float roadM(vec2 w){ float r = length(w); if (r < 16.0) return 0.0; float m = 0.0; vec2 D[4]; D[0]=vec2(0.,1.); D[1]=vec2(0.,-1.); D[2]=vec2(1.,0.); D[3]=vec2(-1.,0.);
        for (int i = 0; i < 4; i++) { float al = dot(w, D[i]); if (al <= 0.0) continue; vec2 pp = vec2(-D[i].y, D[i].x); float ac = dot(w, pp) - sin(al * 0.06 + float(i) * 2.0) * 5.0; m = max(m, 1.0 - smoothstep(2.5, 3.5, abs(ac))); } return m; }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        vec2 w = vXZ; vec3 base = vCol;
        vec3 gG = texture2D(tG, w * 0.22).rgb * (0.85 + 0.3 * texture2D(tN, w * 0.013).r);
        vec3 gN = texture2D(tN, w * 0.16).rgb; vec3 gD = texture2D(tD, w * 0.2).rgb;
        float rd = roadM(w) * (1.0 - smoothstep(0.05, 0.35, vWet)) * (1.0 - vMb.w);
        // land patterns
        float rows = sin(dot(w, vec2(0.83, 0.55)) * 1.7); base *= mix(1.0, 0.86 + 0.18 * smoothstep(-0.2, 0.7, rows), vMa.y);
        float rip = sin(w.x * 0.42 + sin(w.y * 0.07) * 5.0 + vn(w * 0.05) * 3.0); base *= mix(1.0, 0.9 + 0.12 * rip, vMa.z);
        float mud = smoothstep(0.55, 0.72, vn(w * 0.09)); base = mix(base, base * vec3(0.55, 0.6, 0.5), mud * vMb.x * 0.8);
        vec3 det = mix(gN, gG, vMa.x);
        det = mix(det, gD, rd);
        vec3 roadC = vec3(0.69, 0.54, 0.35);
        base = mix(base, roadC, rd * 0.9);
        if (vMb.w > 0.5) { base = vec3(0.71, 0.67, 0.61); det = texture2D(tS, w * 0.16).rgb; }
        float wetd = smoothstep(0.0, 0.6, vWet); base = mix(base, mix(vec3(0.85, 0.77, 0.56), vec3(0.42, 0.35, 0.23), smoothstep(0.4, 0.9, vWet)), wetd);
        float spk = step(0.996, h21(floor(w * 5.0))) * vMa.w; base += spk * 0.5;
        diffuseColor.rgb *= base * det * 1.38;`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        { float v1 = abs(vn(vXZ * 0.11) * 2.0 - 1.0), v2 = abs(vn(vXZ * 0.23 + 7.0) * 2.0 - 1.0);
          float cry = (1.0 - smoothstep(0.015, 0.06, v1)) * vMb.y; float lav = (1.0 - smoothstep(0.02, 0.07, v2)) * vMb.z;
          totalEmissiveRadiance += vec3(0.55, 0.25, 1.0) * cry * (0.5 + uNight * 1.4) + vec3(1.0, 0.35, 0.05) * lav * (0.9 + 0.5 * sin(uT * 2.0 + vXZ.x * 0.1)) * (0.8 + uNight); }`);
  };
  ground = new THREE.Mesh(geo, groundMat); ground.receiveShadow = true; ground.frustumCulled = false; scene.add(ground);
}
export function setGroundVisible(v) { if (ground) ground.visible = v; if (waterMesh) waterMesh.visible = v; if (grassMesh) grassMesh.visible = v; }

/* ---------- water (follows the camera; lakes in the tundra are frozen) ---------- */
function buildWater() {
  waterMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false,
    uniforms: { T: { value: 0 }, sunDir: { value: new THREE.Vector3(0, 1, 0) }, skyC: { value: new THREE.Color(0x9ecff0) }, deep: { value: new THREE.Color(0x1f5a7a) }, fogC: { value: new THREE.Color() }, fogN: { value: 150 }, fogF: { value: 330 }, night: { value: 0 }, iceR: { value: new THREE.Vector2(RINGS[4], RINGS[5]) } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }',
    fragmentShader: `uniform float T; uniform vec3 sunDir; uniform vec3 skyC; uniform vec3 deep; uniform vec3 fogC; uniform float fogN; uniform float fogF; uniform float night; uniform vec2 iceR; varying vec3 vW;
      vec2 wv(vec2 p, float t){ return vec2(sin(p.x*0.9+t*1.3)+sin(p.y*0.7-t*1.1)*0.6+sin((p.x+p.y)*1.7+t*2.1)*0.3, cos(p.y*0.8+t*1.2)+cos(p.x*0.6+t*0.9)*0.6+cos((p.x-p.y)*1.9-t*1.8)*0.3); }
      void main(){ float r = length(vW.xz); float ice = step(iceR.x, r) * step(r, iceR.y);
        vec2 g = wv(vW.xz, T)*0.09*(1.0-ice); vec3 n = normalize(vec3(-g.x, 1.0, -g.y)); vec3 v = normalize(cameraPosition - vW);
        float fr = pow(1.0 - max(dot(n, v), 0.0), 3.0); vec3 c = mix(deep, skyC, 0.25 + fr*0.7);
        vec3 hv = normalize(normalize(sunDir) + v); c += vec3(1.0,0.95,0.85)*pow(max(dot(n,hv),0.0), 160.0)*(1.6 - night*1.2);
        float sp = smoothstep(0.75, 1.0, sin(vW.x*2.3+T*2.0)*sin(vW.z*2.1-T*1.7)); c += sp*0.05*(1.0-ice);
        vec3 icec = mix(vec3(0.78,0.88,0.96), vec3(0.95,0.98,1.0), smoothstep(0.3,0.9, sin(vW.x*0.7)*sin(vW.z*0.6)*0.5+0.5)) * (0.45 + 0.55*(1.0-night*0.7));
        c = mix(c, icec, ice);
        float d = length(cameraPosition - vW); float f = smoothstep(fogN, fogF, d); c = mix(c, fogC, f);
        gl_FragColor = vec4(c, mix(0.86, 0.97, ice)); }` });
  waterMesh = new THREE.Mesh(new THREE.PlaneGeometry(GSPAN, GSPAN, 1, 1).rotateX(-Math.PI / 2), waterMat); waterMesh.position.y = -0.45; waterMesh.renderOrder = 1; waterMesh.frustumCulled = false; scene.add(waterMesh);
}

/* ---------- 3D grass ---------- */
const GRASS_AREA = 140;
function buildGrass() {
  const n = Q.grass, base = new THREE.PlaneGeometry(1.5, 1.1, 1, 2); base.translate(0, 0.55, 0);
  const parts = []; for (let i = 0; i < 3; i++) { const g = base.clone(); g.rotateY(i * Math.PI / 3); parts.push(g); }
  const clump = (() => { const pos = [], uv = [], idx = []; let o = 0; for (const g of parts) { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); uv.push(u.getX(i), u.getY(i)); } const ix = g.index.array; for (const v of ix) idx.push(v + o); o += p.count; } return { pos, uv, idx, count: o }; })();
  const P = [], UV = [], OFF = [], IDX = []; let o = 0;
  for (let i = 0; i < n; i++) { const x = (Math.random() - 0.5) * GRASS_AREA, z = (Math.random() - 0.5) * GRASS_AREA, s = 0.7 + Math.random() * 0.8, rot = Math.random() * 6.28;
    for (let k = 0; k < clump.count; k++) { const px = clump.pos[k * 3], py = clump.pos[k * 3 + 1], pz = clump.pos[k * 3 + 2]; P.push((px * Math.cos(rot) - pz * Math.sin(rot)) * s, py * s, (px * Math.sin(rot) + pz * Math.cos(rot)) * s); UV.push(clump.uv[k * 2], clump.uv[k * 2 + 1]); OFF.push(x, z, Math.random()); }
    for (const v of clump.idx) IDX.push(v + o); o += clump.count; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); geo.setAttribute('aOff', new THREE.Float32BufferAttribute(OFF, 3)); geo.setIndex(IDX);
  const tints = []; const grassy = []; for (let k = 0; k <= MAX_RING; k++) { tints.push(new THREE.Color(k ? BIOMES[k].c1 : 0x7cc04e)); grassy.push(GRASSY[k]); }
  grassMat = new THREE.ShaderMaterial({ transparent: false, side: THREE.DoubleSide, fog: false,
    uniforms: { tex: { value: TEX.blade }, center: { value: new THREE.Vector2() }, T: { value: 0 }, rings: { value: RINGS.slice() }, tints: { value: tints }, grassy: { value: grassy }, light: { value: 1 }, fogC: { value: new THREE.Color() }, fogN: { value: 150 }, fogF: { value: 330 }, holes: { value: Array.from({ length: 96 }, () => new THREE.Vector2(9999, 9999)) }, R: { value: 46 }, tWater: { value: waterTex }, uSpan: { value: 1240 } },
    vertexShader: `uniform vec2 center; uniform float T; uniform float rings[9]; uniform vec3 tints[9]; uniform float grassy[9]; uniform vec2 holes[96]; uniform float R; uniform sampler2D tWater; uniform float uSpan;
      attribute vec3 aOff; varying vec2 vUv; varying vec3 vC; varying float vH; varying float vD;
      float rOff(float r, float i){ return sin(r*0.06 + i*2.0)*5.0; }
      void main(){ vUv = uv; vec2 o = aOff.xy; vec2 w = o + floor((center - o)/${GRASS_AREA.toFixed(1)} + 0.5)*${GRASS_AREA.toFixed(1)};
        float r = length(w); int k = 8; for (int i = 8; i >= 1; i--) { if (r < rings[i]) k = i; }
        float g = grassy[k]; vec3 tint = tints[k];
        float keep = step(aOff.z, g) * step(17.8, r) * step(r, R + 2.0) * step(r, 492.0) * step(texture2D(tWater, w / uSpan + 0.5).r, 0.04);
        // roads (same formula as the game logic)
        vec2 dirs[4]; dirs[0]=vec2(0.0,1.0); dirs[1]=vec2(0.0,-1.0); dirs[2]=vec2(1.0,0.0); dirs[3]=vec2(-1.0,0.0);
        for (int i = 0; i < 4; i++) { float al = dot(w, dirs[i]); vec2 pp = vec2(-dirs[i].y, dirs[i].x); float ac = dot(w, pp) - rOff(al, float(i)); if (al > 0.0 && abs(ac) < 3.6) keep = 0.0; }
        for (int i = 0; i < 96; i++) { if (distance(w, holes[i]) < 3.8) keep = 0.0; }
        vec3 p = position * keep; float h = p.y; vH = uv.y;
        p.x += sin(T*1.8 + w.x*0.35 + w.y*0.2) * h * 0.25; p.z += cos(T*1.5 + w.y*0.3) * h * 0.18;
        vec4 wp = vec4(p.x + w.x, p.y, p.z + w.y, 1.0); vC = tint * (0.85 + aOff.z*0.3); vD = length(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: `uniform sampler2D tex; uniform float light; uniform vec3 fogC; uniform float fogN; uniform float fogF; varying vec2 vUv; varying vec3 vC; varying float vH; varying float vD;
      void main(){ vec4 t = texture2D(tex, vUv); if (t.a < 0.5) discard; vec3 c = vC * t.rgb * (0.7 + vH*0.65) * light * 1.15; c = mix(c, fogC, smoothstep(fogN, fogF, vD)); gl_FragColor = vec4(c, 1.0); }` });
  grassMesh = new THREE.Mesh(geo, grassMat); grassMesh.frustumCulled = false; scene.add(grassMesh);
}
export function setGrassHoles(list) { if (!grassMat) return; const h = grassMat.uniforms.holes.value; for (let i = 0; i < 96; i++) { const p = list[i]; if (p) h[i].set(p[0], p[1]); else h[i].set(9999, 9999); } }

/* ---------- weather ---------- */
function buildWeather() {
  rainIM = new THREE.InstancedMesh(new THREE.BoxGeometry(0.04, 1.4, 0.04), new THREE.MeshBasicMaterial({ color: 0xaac8ff, transparent: true, opacity: 0.5, depthWrite: false }), Q.rain); rainIM.frustumCulled = false; rainIM.count = 0; scene.add(rainIM);
  snowIM = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.12, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }), Q.rain); snowIM.frustumCulled = false; snowIM.count = 0; scene.add(snowIM);
  for (let i = 0; i < Q.rain; i++) { rainData.push({ x: (Math.random() - 0.5) * 120, y: Math.random() * 60, z: (Math.random() - 0.5) * 120, s: 50 + Math.random() * 20 }); snowData.push({ x: (Math.random() - 0.5) * 120, y: Math.random() * 60, z: (Math.random() - 0.5) * 120, s: 4 + Math.random() * 3, p: Math.random() * 6 }); }
}
const M4 = new THREE.Matrix4(), Qr = new THREE.Quaternion(), V3 = new THREE.Vector3(), S3 = new THREE.Vector3(1, 1, 1);
function updateWeather(dt, cx, cz, ring) {
  ENV.wT -= dt;
  if (ENV.wT <= 0) { const r = Math.random(); const snowy = ring === 5, dry = ring === 4 || ring === 8;
    ENV.weather = snowy ? (r < 0.6 ? 'snow' : 'clear') : dry ? (r < 0.15 ? 'fog' : 'clear') : (r < 0.45 ? 'clear' : r < 0.7 ? 'rain' : r < 0.85 ? 'storm' : 'fog');
    ENV.wT = 70 + Math.random() * 110; }
  const raining = ENV.weather === 'rain' || ENV.weather === 'storm', snowing = ENV.weather === 'snow';
  let n = 0;
  if (raining) for (const d of rainData) { d.y -= d.s * dt; d.x -= dt * 4; if (d.y < 0) { d.y += 60; d.x = (Math.random() - 0.5) * 120; d.z = (Math.random() - 0.5) * 120; } const wx = cx + ((d.x % 120) + 180) % 120 - 60, wz = cz + d.z; M4.compose(V3.set(wx, d.y, wz), Qr, S3); rainIM.setMatrixAt(n++, M4); }
  rainIM.count = n; rainIM.instanceMatrix.needsUpdate = true; n = 0;
  if (snowing) for (const d of snowData) { d.y -= d.s * dt; d.p += dt; if (d.y < 0) { d.y += 60; } M4.compose(V3.set(cx + d.x + Math.sin(d.p) * 1.5, d.y, cz + d.z + Math.cos(d.p * 0.7)), Qr, S3); snowIM.setMatrixAt(n++, M4); }
  snowIM.count = n; snowIM.instanceMatrix.needsUpdate = true;
  if (ENV.weather === 'storm' && Math.random() < dt * 0.12) { ENV.flash = 1; if (ENV.onThunder) setTimeout(ENV.onThunder, 300 + Math.random() * 900); }
  ENV.flash = Math.max(0, ENV.flash - dt * 3);
}

/* ---------- per frame ---------- */
const cTop = new THREE.Color(), cHor = new THREE.Color(), tmpC = new THREE.Color();
const DAY_T = new THREE.Color(0x3f86da), DAY_H = new THREE.Color(0xbfe0ff), SET_T = new THREE.Color(0x4a4a96), SET_H = new THREE.Color(0xff9a5a), NIGHT_T = new THREE.Color(0x03060f), NIGHT_H = new THREE.Color(0x17203d);
export function updateEnv(dt, t, cx, cz, tod, ring, fogR, raid) {
  // sun path: tod 0.25 = noon, 0.75 = midnight
  const ang = (tod - 0.25) * Math.PI * 2, elev = Math.cos(ang), az = Math.sin(ang);
  const sd = V3.set(az * 0.8, elev, 0.45).normalize(); const sunDir = sd.clone();
  const day = THREE.MathUtils.smoothstep(elev, -0.12, 0.25), sunset = Math.max(0, 1 - Math.abs(elev) * 3.5) * (elev > -0.2 ? 1 : 0);
  let night = 1 - day; if (raid) night = Math.max(night, 0.7);
  ENV.night = night;
  cTop.copy(NIGHT_T).lerp(DAY_T, day).lerp(SET_T, sunset * 0.6); cHor.copy(NIGHT_H).lerp(DAY_H, day).lerp(SET_H, sunset * 0.75);
  const wet = ENV.weather === 'rain' || ENV.weather === 'storm' ? 0.45 : ENV.weather === 'fog' ? 0.3 : 0;
  if (wet) { cTop.lerp(tmpC.set(0x5a6270), wet * day); cHor.lerp(tmpC.set(0x8a929e), wet * day); }
  if (ENV.flash > 0) { cHor.lerp(tmpC.set(0xddeeff), ENV.flash * 0.6); cTop.lerp(tmpC.set(0xbbccff), ENV.flash * 0.5); }
  skyMat.uniforms.top.value.copy(cTop); skyMat.uniforms.hor.value.copy(cHor); skyMat.uniforms.sunDir.value.copy(sunDir); skyMat.uniforms.night.value = night;
  sky.position.set(cx, 0, cz);
  scene.fog.color.copy(cHor); scene.background = cHor;
  const fogNear = ENV.weather === 'fog' ? 70 : wet ? 120 : 150, fogFar = ENV.weather === 'fog' ? 190 : 330;
  scene.fog.near += (fogNear - scene.fog.near) * dt; scene.fog.far += (fogFar - scene.fog.far) * dt;
  // lights
  sun.intensity = (2.7 * day * (1 - wet * 0.55) + ENV.flash * 2) ; sun.color.setRGB(1, 0.82 + day * 0.15 - sunset * 0.2, 0.65 + day * 0.3 - sunset * 0.3);
  sun.position.set(cx + sunDir.x * 80, Math.max(12, sunDir.y * 80), cz + sunDir.z * 80); sun.target.position.set(cx, 0, cz - 8);
  moonLight.intensity = night * 0.65; moonLight.position.set(cx - sunDir.x * 80, 70, cz + 30); moonLight.target.position.set(cx, 0, cz);
  hemi.intensity = 0.45 + day * 0.75 + ENV.flash; hemi.color.copy(cHor).lerp(tmpC.set(0xffffff), 0.5);
  // ground, water & grass follow the camera
  if (groundMat) { const U = groundMat.userData.U; U.uCenter.value.set(Math.round(cx / GSTEP) * GSTEP, Math.round(cz / GSTEP) * GSTEP); U.uT.value = t; U.uNight.value = night; }
  if (waterMesh) waterMesh.position.set(cx, -0.45, cz);
  waterMat.uniforms.T.value = t; waterMat.uniforms.sunDir.value.copy(elev > 0 ? sunDir : V3.set(-sunDir.x, 0.6, 0.3)); waterMat.uniforms.skyC.value.copy(cHor).lerp(cTop, 0.3); waterMat.uniforms.night.value = night;
  waterMat.uniforms.fogC.value.copy(cHor); waterMat.uniforms.fogN.value = scene.fog.near; waterMat.uniforms.fogF.value = scene.fog.far; waterMat.uniforms.deep.value.set(0x1f5a7a).multiplyScalar(0.35 + day * 0.65);
  if (grassMat) { const u = grassMat.uniforms; u.center.value.set(cx, cz - 22); u.T.value = t; u.light.value = 0.35 + day * 0.8; u.fogC.value.copy(cHor); u.fogN.value = scene.fog.near; u.fogF.value = scene.fog.far; u.R.value = fogR; }
  updateWeather(dt, cx, cz - 10, ring);
  return { night, day };
}
