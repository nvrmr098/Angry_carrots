// ===== Environment: textured ground, 3D grass, water, sky, day/night, weather, bloom =====
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RINGS, MAX_RING, BIOMES } from './data.js';
import { TEX } from './textures.js';
import { WATER, waterAt } from './world.js';
import { onRoad } from './logic.js';

export const QUALITY = {
  low:    { pr: 1,   shadow: 0,    grass: 0,    bloom: false, rain: 350,  tex: 'low' },
  medium: { pr: 1.5, shadow: 1024, grass: 2600, bloom: false, rain: 800,  tex: 'medium' },
  high:   { pr: 2,   shadow: 2048, grass: 6500, bloom: true,  rain: 1400, tex: 'high' },
};
const GRASSY = [0, 1, 1, 0.75, 0, 0, 0.85, 0, 0];
let Q, scene, renderer, camera, composer, sky, skyMat, waterMat, grassMat, grassMesh, rainIM, rainData = [], snowIM, snowData = [], sun, moonLight, hemi;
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

/* ---------- ground ---------- */
let ground;
function buildGround() {
  const N = 260, S = 470, geo = new THREE.PlaneGeometry(S, S, N, N); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, cols = new Float32Array(pos.count * 3), mix = new Float32Array(pos.count * 2);
  const ca = new THREE.Color(), cb = new THREE.Color(), cc = new THREE.Color(), road = new THREE.Color(0xb08a5a), stone = new THREE.Color(0xb3ab9c), sand = new THREE.Color(0xd8c48e), mud = new THREE.Color(0x6a5a3a);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), r = Math.hypot(x, z), k = biomeAt(r), B = BIOMES[k];
    const n = vn(x * 0.07, z * 0.07) * 0.6 + vn(x * 0.3, z * 0.3) * 0.4;
    ca.set(B.c1).lerp(cb.set(B.c2), n); let g = GRASSY[k], rd = 0;
    if (k < MAX_RING) { const e = RINGS[k] - r; if (e < 6) { const f = (1 - e / 6) * 0.5; ca.lerp(cc.set(BIOMES[k + 1].c1), f); g += (GRASSY[k + 1] - g) * f; } }
    if (k > 1) { const e = r - RINGS[k - 1]; if (e < 6) { const f = (1 - e / 6) * 0.5; ca.lerp(cc.set(BIOMES[k - 1].c1), f); g += (GRASSY[k - 1] - g) * f; } }
    let y = 0;
    if (r < 15.5) { ca.copy(stone); g = 0; rd = 0; }
    else if (onRoad(x, z, 3.4)) { const inner = onRoad(x, z, 2.6); ca.copy(road).multiplyScalar(inner ? 1 : 0.85); rd = inner ? 1 : 0.6; g *= 0.3; }
    const w = WATER.ready ? waterAt(x, z) : 0;
    if (w > 0) { y = -w * 1.6; ca.lerp(w > 0.5 ? mud : sand, Math.min(1, w * 1.5)); g *= 1 - w; rd = 0; }
    if (r > 160) { y += (r - 160) * 0.35 * (0.5 + vn(x * 0.05, z * 0.05)); ca.multiplyScalar(0.85); }
    pos.setY(i, y); cols[i * 3] = ca.r; cols[i * 3 + 1] = ca.g; cols[i * 3 + 2] = ca.b; mix[i * 2] = g; mix[i * 2 + 1] = rd;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3)); geo.setAttribute('aMix', new THREE.BufferAttribute(mix, 2)); geo.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 });
  m.onBeforeCompile = sh => {
    sh.uniforms.tG = { value: TEX.grass }; sh.uniforms.tN = { value: TEX.ground }; sh.uniforms.tD = { value: TEX.dirt };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aMix; varying vec2 vMix; varying vec2 vXZ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMix = aMix; vXZ = (modelMatrix*vec4(transformed,1.0)).xz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tG; uniform sampler2D tN; uniform sampler2D tD; varying vec2 vMix; varying vec2 vXZ;')
      .replace('#include <map_fragment>', `#include <map_fragment>
        vec3 gG = texture2D(tG, vXZ*0.22).rgb * (0.85 + 0.3*texture2D(tN, vXZ*0.013).r);
        vec3 gN = texture2D(tN, vXZ*0.16).rgb;
        vec3 gD = texture2D(tD, vXZ*0.2).rgb;
        vec3 det = mix(mix(gN, gG, vMix.x), gD, vMix.y);
        diffuseColor.rgb *= det * 1.38;`);
  };
  ground = new THREE.Mesh(geo, m); ground.receiveShadow = true; scene.add(ground);
}

/* ---------- water ---------- */
function buildWater() {
  waterMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false,
    uniforms: { T: { value: 0 }, sunDir: { value: new THREE.Vector3(0, 1, 0) }, skyC: { value: new THREE.Color(0x9ecff0) }, deep: { value: new THREE.Color(0x1f5a7a) }, fogC: { value: new THREE.Color() }, fogN: { value: 150 }, fogF: { value: 330 }, night: { value: 0 } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }',
    fragmentShader: `uniform float T; uniform vec3 sunDir; uniform vec3 skyC; uniform vec3 deep; uniform vec3 fogC; uniform float fogN; uniform float fogF; uniform float night; varying vec3 vW;
      vec2 wv(vec2 p, float t){ return vec2(sin(p.x*0.9+t*1.3)+sin(p.y*0.7-t*1.1)*0.6+sin((p.x+p.y)*1.7+t*2.1)*0.3, cos(p.y*0.8+t*1.2)+cos(p.x*0.6+t*0.9)*0.6+cos((p.x-p.y)*1.9-t*1.8)*0.3); }
      void main(){ vec2 g = wv(vW.xz, T)*0.09; vec3 n = normalize(vec3(-g.x, 1.0, -g.y)); vec3 v = normalize(cameraPosition - vW);
        float fr = pow(1.0 - max(dot(n, v), 0.0), 3.0); vec3 c = mix(deep, skyC, 0.25 + fr*0.7);
        vec3 hv = normalize(normalize(sunDir) + v); c += vec3(1.0,0.95,0.85)*pow(max(dot(n,hv),0.0), 160.0)*(1.6 - night*1.2);
        float sp = smoothstep(0.75, 1.0, sin(vW.x*2.3+T*2.0)*sin(vW.z*2.1-T*1.7)); c += sp*0.05;
        float d = length(cameraPosition - vW); float f = smoothstep(fogN, fogF, d); c = mix(c, fogC, f);
        gl_FragColor = vec4(c, 0.86); }` });
  const w = new THREE.Mesh(new THREE.PlaneGeometry(470, 470, 1, 1).rotateX(-Math.PI / 2), waterMat); w.position.y = -0.45; w.renderOrder = 1; scene.add(w);
}

/* ---------- 3D grass ---------- */
const GRASS_AREA = 96;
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
    uniforms: { tex: { value: TEX.blade }, center: { value: new THREE.Vector2() }, T: { value: 0 }, rings: { value: RINGS.slice() }, tints: { value: tints }, grassy: { value: grassy }, light: { value: 1 }, fogC: { value: new THREE.Color() }, fogN: { value: 150 }, fogF: { value: 330 }, holes: { value: Array.from({ length: 96 }, () => new THREE.Vector2(9999, 9999)) }, R: { value: 46 } },
    vertexShader: `uniform vec2 center; uniform float T; uniform float rings[9]; uniform vec3 tints[9]; uniform float grassy[9]; uniform vec2 holes[96]; uniform float R;
      attribute vec3 aOff; varying vec2 vUv; varying vec3 vC; varying float vH; varying float vD;
      float rOff(float r, float i){ return sin(r*0.06 + i*2.0)*5.0; }
      void main(){ vUv = uv; vec2 o = aOff.xy; vec2 w = o + floor((center - o)/${GRASS_AREA.toFixed(1)} + 0.5)*${GRASS_AREA.toFixed(1)};
        float r = length(w); int k = 8; for (int i = 8; i >= 1; i--) { if (r < rings[i]) k = i; }
        float g = grassy[k]; vec3 tint = tints[k];
        float keep = step(aOff.z, g) * step(16.5, r) * step(r, R + 2.0);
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
  // water & grass
  waterMat.uniforms.T.value = t; waterMat.uniforms.sunDir.value.copy(elev > 0 ? sunDir : V3.set(-sunDir.x, 0.6, 0.3)); waterMat.uniforms.skyC.value.copy(cHor).lerp(cTop, 0.3); waterMat.uniforms.night.value = night;
  waterMat.uniforms.fogC.value.copy(cHor); waterMat.uniforms.fogN.value = scene.fog.near; waterMat.uniforms.fogF.value = scene.fog.far; waterMat.uniforms.deep.value.set(0x1f5a7a).multiplyScalar(0.35 + day * 0.65);
  if (grassMat) { const u = grassMat.uniforms; u.center.value.set(cx, cz - 10); u.T.value = t; u.light.value = 0.35 + day * 0.8; u.fogC.value.copy(cHor); u.fogN.value = scene.fog.near; u.fogF.value = scene.fog.far; u.R.value = fogR; }
  updateWeather(dt, cx, cz - 10, ring);
  return { night, day };
}
