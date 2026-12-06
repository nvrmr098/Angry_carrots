// ===== Cinematic intro trailer (deterministic: every frame is a pure function of time) =====
// Shots: 1 Awakening (0-1.9s), 2 Uprising (1.9-4.05s), 3 The Defender (4.05-5.6s), 4 Impact + Title (5.6-7.0s)
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { TexturePass } from 'three/examples/jsm/postprocessing/TexturePass.js';
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { TEX, triMat } from './textures.js';

export const DUR = 7.0;
export const CUES = { eyes: 1.25, burst: 1.36, cut1: 1.9, bolt1: 2.55, bolt2: 3.45, cut2: 4.05, rear: 4.2, release: 5.05, cut3: 5.6, impact: 5.8, title: 6.1 };

/* ---------- small utils ---------- */
const rngF = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, f) => a + (b - a) * f;
const sm = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
const easeOutBack = x => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const easeOut = x => 1 - Math.pow(1 - clamp(x, 0, 1), 3), easeInOut = x => { x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const V = THREE.Vector3;
function M(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) { return new THREE.Matrix4().compose(new V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V(sx, sy, sz)); }
function cg(geo, color, m, grad) {
  let g = geo.index ? geo.toNonIndexed() : geo.clone(); if (m) g.applyMatrix4(m);
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  const c = new THREE.Color(color), c2 = grad ? new THREE.Color(grad.to) : null, p = g.attributes.position, n = p.count, arr = new Float32Array(n * 3), tc = new THREE.Color();
  for (let i = 0; i < n; i++) { tc.copy(c); if (grad) { const f = clamp((p.getY(i) - grad.y0) / (grad.y1 - grad.y0), 0, 1); tc.lerp(c2, f); if (grad.rings && (p.getY(i) * 3.3 % 1) < 0.1) tc.multiplyScalar(0.8); } arr[i * 3] = tc.r; arr[i * 3 + 1] = tc.g; arr[i * 3 + 2] = tc.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3)); return g;
}
class B { constructor() { this.g = {}; } add(mat, geo, col, ...m) { (this.g[mat] = this.g[mat] || []).push(cg(geo, col, M(...m))); return this; } addG(mat, g) { (this.g[mat] = this.g[mat] || []).push(g); return this; }
  geo(mat) { return mergeGeometries(this.g[mat]); }
  group(MAT, shadow = true) { const gr = new THREE.Group(); for (const k in this.g) { const m = new THREE.Mesh(mergeGeometries(this.g[k]), MAT[k]); m.castShadow = shadow; m.receiveShadow = true; gr.add(m); } return gr; } }
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (a, b, h, s = 12) => new THREE.CylinderGeometry(a, b, h, s), cone = (r, h, s = 12) => new THREE.ConeGeometry(r, h, s), sph = (r, d = 2) => new THREE.IcosahedronGeometry(r, d), cap = (r, l, s = 10) => new THREE.CapsuleGeometry(r, l, 6, s);
function blob(r, detail, amp, seed, sy = 1) { const g = new THREE.IcosahedronGeometry(r, detail); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const n = Math.sin(x * 2.1 / r + seed) * Math.sin(y * 2.7 / r + seed * 1.3) * Math.sin(z * 2.3 / r + seed * 0.7) + 0.5 * Math.sin((x * 5.3 + y * 4.1) / r + seed); const k = 1 + n * amp; p.setXYZ(i, x * k, y * k * sy, z * k); } g.computeVertexNormals(); return g; }
function canvasTex(w, h, draw, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const glowTex = () => canvasTex(128, 128, (g, w) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });

/* ---------- terrain ---------- */
const CASTLE = { x: 0, z: -72 }, PLATEAU = 13, HERO = { x: 0, z: -49 };
export function hgt(x, z) {
  const d = Math.hypot(x - CASTLE.x, z - CASTLE.z);
  let y = PLATEAU * (1 - sm(27, 60, d));
  y += 0.5 * Math.sin(x * 0.045 + 1) * Math.cos(z * 0.035) * sm(30, 70, d);
  return y;
}
function furrow(x, z) { const f = sm(-12, -4, z) * (1 - sm(60, 66, Math.abs(x))) * (1 - sm(150, 156, z)); return f * 0.26 * (0.5 + 0.5 * Math.cos(x * Math.PI * 2 / 3.2)); }
function roadW(x, z) { if (z > -6 || z < -58) return 0; const cx = Math.sin(z * 0.08) * 2.2; return 1 - sm(2.2, 3.4, Math.abs(x - cx)); }
export const ground = (x, z) => hgt(x, z) + furrow(x, z);

export function createCinema(renderer, W, H, opts = {}) {
  const realtime = !!opts.realtime, K = realtime ? 1 : (opts.K || 3);
  const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0x1c1a34, 0.0028);
  const cam = new THREE.PerspectiveCamera(42, W / H, 0.1, 4000); scene.add(cam);
  const rnd = rngF(20261206);
  const disposables = [];
  const MAT = {
    plain: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, flatShading: true }),
    smooth: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }),
    metal: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.28, metalness: 0.85 }),
    stone: triMat(TEX.stone, { scale: 0.3 }), roof: triMat(TEX.roof, { scale: 0.45 }), wood: triMat(TEX.wood, { scale: 0.4 }),
    bark: triMat(TEX.bark, { scale: 0.6, wind: 1 }), leaf: triMat(TEX.leaf, { scale: 0.4, wind: 1 }), rock: triMat(TEX.rock, { scale: 0.25, flat: true, strength: 1.3 }),
    soil: triMat(TEX.dirt, { scale: 0.5, flat: false, rough: 1, strength: 1.3 }), grass: triMat(TEX.grass, { scale: 0.22, flat: false, rough: 1, strength: 1.35 }),
    skin: triMat(TEX.ground, { scale: 1.6, flat: false, rough: 0.45, strength: 1.2 }),
    glow: new THREE.MeshBasicMaterial({ vertexColors: true }),
  };
  MAT.window = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 0.9, 0.32) });
  MAT.flame = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.2, 0.25) });

  /* ---------- lights ---------- */
  const hemi = new THREE.HemisphereLight(0x6a78b8, 0x1a1410, 0.75); scene.add(hemi);
  const moonL = new THREE.DirectionalLight(0xffa36a, 2.6); moonL.castShadow = true; moonL.shadow.mapSize.set(realtime ? 1024 : 2048, realtime ? 1024 : 2048);
  moonL.shadow.bias = -0.0003; moonL.shadow.normalBias = 0.04; scene.add(moonL); scene.add(moonL.target);
  const rim = new THREE.DirectionalLight(0x86a8ff, 0); scene.add(rim); scene.add(rim.target);
  const fill = new THREE.DirectionalLight(0x9ab0ff, 0); scene.add(fill); scene.add(fill.target);
  const torches = [];
  for (const x of [-4.2, 4.2]) { const l = new THREE.PointLight(0xff9a40, 0, 22, 1.6); l.position.set(x, PLATEAU + 4.6, -54.2); scene.add(l); torches.push(l); }

  /* ---------- sky ---------- */
  const MOON = new V(-8, 64, 430), moonDir = MOON.clone().normalize();
  const skyU = { T: { value: 0 }, flash: { value: 0 }, moonDir: { value: moonDir } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1800, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: 'varying vec3 vD; void main(){ vD=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform float T; uniform float flash; uniform vec3 moonDir; varying vec3 vD;
      float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453);}
      float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
      void main(){ vec3 d=normalize(vD); float y=d.y;
        vec3 top=vec3(0.004,0.006,0.022), mid=vec3(0.022,0.02,0.07), hor=vec3(0.1,0.05,0.1);
        vec3 c=mix(hor,mid,smoothstep(-0.02,0.18,y)); c=mix(c,top,smoothstep(0.15,0.75,y));
        float md=max(dot(d,normalize(moonDir)),0.0); c+=vec3(1.0,0.38,0.12)*pow(md,12.0)*0.22 + vec3(1.0,0.5,0.25)*pow(md,60.0)*0.35;
        float neb=n(d*4.0+vec3(0.0,T*0.01,0.0))*0.6+n(d*9.0)*0.4; c+=vec3(0.09,0.03,0.15)*smoothstep(0.45,0.9,neb)*smoothstep(0.05,0.5,y);
        vec3 q=floor(d*520.0); float st=step(0.9965,h(q)); c+=vec3(0.9,0.95,1.0)*st*(0.5+0.5*sin(T*6.0+h(q)*90.0))*smoothstep(0.03,0.25,y)*1.4;
        c+=vec3(0.55,0.6,1.0)*flash*(0.6+0.4*smoothstep(0.0,0.4,y));
        gl_FragColor=vec4(c,1.0); }` }));
  scene.add(sky);
  // moon with a face
  const moonTex = canvasTex(1024, 1024, (g, w) => {
    const gr = g.createRadialGradient(440, 400, 60, 512, 512, 520); gr.addColorStop(0, '#ffb070'); gr.addColorStop(0.6, '#f06a2a'); gr.addColorStop(1, '#a8300e'); g.fillStyle = gr; g.fillRect(0, 0, w, w);
    const r2 = rngF(7); for (let i = 0; i < 160; i++) { const x = r2() * w, y = r2() * w, r = 6 + r2() * 46; g.fillStyle = `rgba(120,30,10,${0.08 + r2() * 0.18})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,200,150,.12)'; g.lineWidth = 3; g.beginPath(); g.arc(x - 2, y - 2, r, 3.6, 5.6); g.stroke(); }
    // angry face in darker maria
    g.fillStyle = 'rgba(90,16,6,.75)';
    for (const s of [-1, 1]) { g.save(); g.translate(512 + s * 170, 440); g.rotate(s * 0.35); g.beginPath(); g.ellipse(0, 0, 105, 52, 0, 0, 7); g.fill(); g.restore(); g.save(); g.translate(512 + s * 160, 330); g.rotate(s * 0.42); g.fillRect(-130, -22, 260, 44); g.restore(); }
    g.beginPath(); g.ellipse(512, 720, 170, 70, 0, Math.PI, 0); g.lineWidth = 46; g.strokeStyle = 'rgba(90,16,6,.75)'; g.stroke();
  });
  const eyeTex = canvasTex(1024, 1024, (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024); for (const s of [-1, 1]) { g.save(); g.translate(512 + s * 170, 440); g.rotate(s * 0.35); const gr = g.createRadialGradient(0, 0, 4, 0, 0, 100); gr.addColorStop(0, '#fff'); gr.addColorStop(0.35, '#ff4020'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, 100, 48, 0, 0, 7); g.fill(); g.restore(); } });
  const moonU = { map: { value: moonTex }, eyes: { value: eyeTex }, glow: { value: 0 } };
  const moon = new THREE.Mesh(new THREE.SphereGeometry(56, 64, 32), new THREE.ShaderMaterial({ fog: false, uniforms: moonU,
    vertexShader: 'varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv=uv; vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform sampler2D map; uniform sampler2D eyes; uniform float glow; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vec3 c=texture2D(map,vUv).rgb; c=pow(c,vec3(2.2)); float limb=pow(max(dot(vN,vV),0.0),0.6); c*=1.15*(0.3+0.7*limb); c+=texture2D(eyes,vUv).rgb*vec3(2.6,0.45,0.15)*glow; gl_FragColor=vec4(c,1.0); }' }));
  // orient the face texture toward the field (uv center at -z direction of sphere): rotate so its front faces the camera area
  moon.position.copy(MOON); moon.rotation.y = Math.PI / 2 + 0.06; moon.rotation.x = -0.1; scene.add(moon);
  const gTex = glowTex(); disposables.push(gTex, moonTex, eyeTex);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: gTex, color: new THREE.Color(0.55, 0.18, 0.06), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  halo.position.copy(MOON).add(new V(0, 0, 40)); halo.scale.setScalar(250); scene.add(halo);
  // aurora ribbons
  const auroraU = { T: { value: 0 } };
  for (let i = 0; i < 3; i++) {
    const g = new THREE.PlaneGeometry(900, 120, 120, 1); const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k); p.setZ(k, Math.sin(x * 0.008 + i * 2) * 60 + Math.sin(x * 0.02 + i) * 15); }
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { T: auroraU.T, seed: { value: i * 3.7 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: 'uniform float T; uniform float seed; varying vec2 vUv; void main(){ float b=sin(vUv.x*60.0+seed+T*1.5)*0.5+0.5; b*=sin(vUv.x*23.0-T*0.7+seed*2.0)*0.5+0.5; float v=smoothstep(0.0,0.25,vUv.y)*smoothstep(1.0,0.35,vUv.y); vec3 c=mix(vec3(0.1,1.0,0.55),vec3(0.65,0.2,1.0),vUv.y); float e=smoothstep(0.0,0.15,vUv.x)*smoothstep(1.0,0.85,vUv.x); gl_FragColor=vec4(c*(0.25+0.75*b)*v*e*0.55,1.0); }' }));
    m.position.set(-60 + i * 80, 210 + i * 30, 640 + i * 70); m.rotation.x = -0.25; scene.add(m);
  }
  // floating islands
  const islands = [];
  MAT.isl = triMat(TEX.rock, { scale: 0.25, flat: true, strength: 1.3, emissive: 0x1c0c2c });
  const ISL = [[-110, 96, 330, 16], [96, 128, 380, 22], [-170, 150, 470, 26], [175, 84, 350, 13], [40, 190, 560, 30]];
  ISL.forEach(([x, y, z, r], i) => { const b = new B(); b.add('isl', blob(1, 2, 0.28, i * 3.1), 0x6a5e70, 0, -r * 0.55, 0, Math.PI, 0, 0, r, r * 1.25, r);
    b.add('grass', cyl(r * 0.98, r * 0.9, r * 0.14, 20), 0x3a6a30, 0, r * 0.07, 0);
    for (let k = 0; k < 6; k++) { const a = k * 1.1 + i, d = r * (0.2 + (k % 3) * 0.22); b.add('leaf', cone(r * 0.1, r * 0.38, 7), 0x23503a, Math.cos(a) * d, r * 0.3, Math.sin(a) * d); }
    const g = b.group(MAT, false); const cr = new THREE.Mesh(new THREE.OctahedronGeometry(r * 0.12, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.9, 0.4, 2.2) })); cr.position.set(r * 0.4, r * 0.5, 0); cr.scale.set(1.6, 3.2, 1.6); g.add(cr);
    g.position.set(x, y, z); g.rotation.y = i; scene.add(g); islands.push({ g, y, i, cr }); });
  // clouds near the horizon (billboards)
  const cloudTex = canvasTex(256, 256, (g) => { const r2 = rngF(3); for (let i = 0; i < 40; i++) { const x = 40 + r2() * 176, y = 70 + r2() * 110, r = 20 + r2() * 50; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.28)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); } });
  const clouds = []; disposables.push(cloudTex);
  for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: cloudTex, color: new THREE.Color(0.22, 0.14, 0.3), transparent: true, depthWrite: false, fog: false }));
    const a = (rnd() - 0.5) * 1.5, d = 330 + rnd() * 160; m.position.set(Math.sin(a) * d, 25 + rnd() * 50, Math.cos(a) * d); m.scale.set(220 + rnd() * 200, 90 + rnd() * 60, 1); scene.add(m); clouds.push(m); }

  /* ---------- ground ---------- */
  { // fine mesh: field, road, castle hill
    const geo = new THREE.PlaneGeometry(140, 252, realtime ? 175 : 280, realtime ? 315 : 504); geo.rotateX(-Math.PI / 2); geo.translate(0, 0, 26);
    const p = geo.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color(), soilD = new THREE.Color(0x24170e), soilL = new THREE.Color(0x5e3e26), grassA = new THREE.Color(0x24401e), grassB = new THREE.Color(0x3a5a2a), dirt = new THREE.Color(0x6a5034);
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), f = furrow(x, z), inField = sm(-12, -6, z) * (1 - sm(60, 64, Math.abs(x))) * (1 - sm(150, 154, z));
      const n = (Math.sin(x * 1.7 + z * 0.3) * Math.sin(z * 1.3 - x * 0.2) + 1) * 0.5;
      c.copy(grassA).lerp(grassB, n); const s = soilD.clone().lerp(soilL, f / 0.26 * 0.8 + n * 0.2); c.lerp(s, inField);
      const rw = roadW(x, z); if (rw > 0) c.lerp(dirt, rw);
      let y = hgt(x, z) + f - rw * 0.05; p.setY(i, y); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, MAT.soil); m.receiveShadow = true; scene.add(m);
    // coarse surroundings
    const g2 = new THREE.PlaneGeometry(1600, 1600, 200, 200); g2.rotateX(-Math.PI / 2); const p2 = g2.attributes.position, c2 = new Float32Array(p2.count * 3);
    for (let i = 0; i < p2.count; i++) { const x = p2.getX(i), z = p2.getZ(i); const inside = Math.abs(x) < 69 && z > -99 && z < 151; let y = hgt(x, z) - (inside ? 0.3 : 0); const far = Math.hypot(x, z);
      y += sm(260, 700, far) * 60 * (0.5 + 0.5 * Math.sin(x * 0.01) * Math.cos(z * 0.013)); p2.setY(i, y); c.copy(grassA).lerp(grassB, (Math.sin(x * 0.07) * Math.cos(z * 0.05) + 1) * 0.5).multiplyScalar(1 - sm(200, 600, far) * 0.5); c2[i * 3] = c.r; c2[i * 3 + 1] = c.g; c2[i * 3 + 2] = c.b; }
    g2.setAttribute('color', new THREE.BufferAttribute(c2, 3)); g2.computeVertexNormals(); const m2 = new THREE.Mesh(g2, MAT.grass); m2.receiveShadow = true; scene.add(m2);
  }
  // pebbles and weeds in the field, trees around it
  {
    const pb = new THREE.InstancedMesh(cg(blob(0.13, 1, 0.3, 2), 0x8a8078), MAT.rock, realtime ? 300 : 900); const m4 = new THREE.Matrix4();
    for (let i = 0; i < pb.count; i++) { const x = (rnd() - 0.5) * 120, z = -8 + rnd() * 158; pb.setMatrixAt(i, M(x, ground(x, z), z, rnd() * 3, rnd() * 3, 0, 0.6 + rnd() * 1.4)); } pb.receiveShadow = true; scene.add(pb);
    const clumpGeo = (() => { const parts = []; for (let i = 0; i < 3; i++) { const g = new THREE.PlaneGeometry(1.4, 1.0, 1, 1); g.translate(0, 0.5, 0); g.rotateY(i * Math.PI / 3); parts.push(g); } return mergeGeometries(parts); })();
    const grassM = new THREE.MeshStandardMaterial({ map: TEX.blade, alphaTest: 0.5, color: 0x6a9a4a, side: THREE.DoubleSide, roughness: 1 });
    const N = realtime ? 1800 : 5200, gr = new THREE.InstancedMesh(clumpGeo, grassM, N); let k = 0;
    while (k < N) { const x = (rnd() - 0.5) * 220, z = -110 + rnd() * 300; const inField = Math.abs(x) < 62 && z > -8 && z < 150; if (inField && rnd() > 0.06) continue; if (roadW(x, z) > 0.2) continue; if (Math.abs(x) < 22 && z < -50 && z > -94) continue;
      gr.setMatrixAt(k++, M(x, ground(x, z), z, 0, rnd() * 6, 0, 0.7 + rnd() * 0.9, 0.6 + rnd() * 0.9, 0.7 + rnd() * 0.9)); }
    scene.add(gr);
    const tb = new B(); tb.add('bark', cyl(0.3, 0.45, 3, 7), 0x4a3020, 0, 1.5); for (let j = 0; j < 4; j++) tb.add('leaf', cone(2.3 - j * 0.45, 2.6, 9), [0x1d4030, 0x22503a, 0x285a42, 0x2e6648][j], 0, 2.6 + j * 1.3);
    const tg = { bark: tb.geo('bark'), leaf: tb.geo('leaf') }, NT = realtime ? 160 : 320; const trunk = new THREE.InstancedMesh(tg.bark, MAT.bark, NT), crown = new THREE.InstancedMesh(tg.leaf, MAT.leaf, NT); let t = 0;
    while (t < NT) { const x = (rnd() - 0.5) * 420, z = -160 + rnd() * 440; if (Math.abs(x) < 70 && z > -14 && z < 158) continue; if (Math.hypot(x - CASTLE.x, z - CASTLE.z) < 34) continue; if (Math.abs(x) < 8 && z > -60 && z < 0) continue; const mm = M(x, ground(x, z), z, 0, rnd() * 6, 0, 0.9 + rnd() * 1.1); trunk.setMatrixAt(t, mm); crown.setMatrixAt(t, mm); t++; }
    trunk.castShadow = crown.castShadow = true; scene.add(trunk, crown);
  }
  // ground mist
  const mistU = { T: { value: 0 } };
  for (const [y, z, s, a] of [[0.7, 60, 220, 0.2], [2.6, 150, 420, 0.25], [6, 320, 900, 0.3]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: { T: mistU.T, A: { value: a } },
      vertexShader: 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: 'uniform float T; uniform float A; varying vec3 vW; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);} void main(){ vec2 p=vW.xz*0.035+vec2(T*0.12,T*0.05); float v=n(p)*0.6+n(p*2.3+3.0)*0.4; float a=smoothstep(0.35,0.85,v)*A; gl_FragColor=vec4(vec3(0.42,0.42,0.62)*a,a); }' }));
    m.position.set(0, y, z); m.renderOrder = 3; scene.add(m);
  }

  /* ---------- castle ---------- */
  const castleG = new THREE.Group(); scene.add(castleG);
  {
    const b = new B(), cx = CASTLE.x, cz = CASTLE.z, Y = PLATEAU, st = 0xc9c1b2, roofC = 0x2a4ea8, trim = 0xd8a83a, HW = 17, WH = 7.5;
    b.add('stone', cyl(30, 31, 1.6, 40), 0x8a8478, cx, Y - 0.6, cz);
    for (const [x, z, ry] of [[0, -HW, 0], [-HW, 0, Math.PI / 2], [HW, 0, Math.PI / 2]]) { b.add('stone', box(HW * 2, WH, 2), st, cx + x, Y + WH / 2, cz + z, 0, ry); for (let i = -7; i <= 7; i++) b.add('stone', box(1.2, 1.3, 2.2), st, cx + x + (ry ? 0 : i * 2.3), Y + WH + 0.6, cz + z + (ry ? i * 2.3 : 0), 0, ry); }
    for (const sx of [-1, 1]) { b.add('stone', box(HW - 5, WH, 2), st, cx + sx * (HW + 5) / 2, Y + WH / 2, cz + HW); for (let i = 0; i < 5; i++) b.add('stone', box(1.2, 1.3, 2.2), st, cx + sx * (6 + i * 2.3), Y + WH + 0.6, cz + HW); }
    for (const [x, z] of [[-HW, -HW], [HW, -HW], [-HW, HW], [HW, HW]]) { const th = 15; b.add('stone', cyl(3.4, 3.8, th, 18), st, cx + x, Y + th / 2, cz + z).add('plain', cyl(3.9, 3.9, 0.6, 18), trim, cx + x, Y + th + 0.3, cz + z).add('roof', cone(4.4, 8, 18), roofC, cx + x, Y + th + 4.6, cz + z);
      for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; b.add('stone', box(1, 1.1, 1), st, cx + x + Math.cos(a) * 3.5, Y + th + 1.1, cz + z + Math.sin(a) * 3.5); } }
    for (const sx of [-1, 1]) { const th = 13.5; b.add('stone', cyl(2.8, 3.1, th, 16), st, cx + sx * 5.2, Y + th / 2, cz + HW + 0.4).add('roof', cone(3.5, 6.5, 16), roofC, cx + sx * 5.2, Y + th + 3.2, cz + HW + 0.4).add('plain', cyl(3.2, 3.2, 0.5, 16), trim, cx + sx * 5.2, Y + th + 0.2, cz + HW + 0.4); }
    b.add('stone', box(7.6, 3.2, 2.6), st, cx, Y + WH + 0.2, cz + HW + 0.2).add('wood', box(5, 6.2, 0.5), 0x5a3a22, cx, Y + 3.1, cz + HW + 0.9);
    for (let i = -2; i <= 2; i++) b.add('metal', box(0.18, 6, 0.18), 0x3a3a40, cx + i * 1.0, Y + 3.4, cz + HW + 1.3); for (let j = 0; j < 4; j++) b.add('metal', box(5, 0.16, 0.18), 0x3a3a40, cx, Y + 1.2 + j * 1.5, cz + HW + 1.3);
    const KH = 24; b.add('stone', box(14, KH, 12), 0xd2cabb, cx, Y + KH / 2, cz - 3).add('roof', cone(10.5, 9, 4), roofC, cx, Y + KH + 4.5, cz - 3, 0, Math.PI / 4, 0, 1, 1, 0.86).add('plain', box(14.6, 0.6, 12.6), trim, cx, Y + KH + 0.2, cz - 3);
    for (const sx of [-1, 1]) b.add('stone', cyl(2, 2.2, KH + 8, 14), 0xd2cabb, cx + sx * 7.2, Y + (KH + 8) / 2, cz + 2.6).add('roof', cone(2.6, 7, 14), roofC, cx + sx * 7.2, Y + KH + 11.5, cz + 2.6);
    for (const sx of [-3.6, 3.6]) b.add('plain', box(2.4, 5, 0.15), 0x2f5fcf, cx + sx, Y + WH - 1.8, cz + HW + 1.05).add('plain', box(2.4, 0.4, 0.17), 0xffd23a, cx + sx, Y + WH + 0.5, cz + HW + 1.06).add('plain', cone(0.6, 0.9, 3), 0xffd23a, cx + sx, Y + WH - 2.6, cz + HW + 1.1, 0, 0, Math.PI);
    castleG.add(b.group(MAT));
    // glowing windows and torches
    const win = new B(); for (let r = 0; r < 4; r++) for (let c = -2; c <= 2; c++) if ((r + c) % 2 === 0 || r === 3) win.add('glow', box(0.9, 1.6, 0.1), 0xffffff, cx + c * 2.4, Y + 8 + r * 4, cz + 3.06);
    for (const sx of [-1, 1]) for (let r = 0; r < 3; r++) win.add('glow', box(0.7, 1.3, 0.1), 0xffffff, cx + sx * 7.2, Y + 10 + r * 6, cz + 4.75);
    const wm = new THREE.Mesh(win.geo('glow'), MAT.window); castleG.add(wm);
    for (const x of [-4.2, 4.2]) { const f = new THREE.Mesh(cone(0.35, 1.1, 8), MAT.flame); f.position.set(cx + x, Y + 4.6, cz + HW + 1.6); castleG.add(f); const h = new THREE.Mesh(cyl(0.12, 0.16, 1.2, 6), MAT.plain); h.position.set(cx + x, Y + 3.8, cz + HW + 1.6); castleG.add(h); torches.push(f); }
  }

  /* ---------- carrot army ---------- */
  const carrotPts = [[0, 0], [0.18, 0.1], [0.42, 0.55], [0.6, 1.15], [0.66, 1.6], [0.56, 1.92], [0.32, 2.06], [0, 2.1]].map(p => new THREE.Vector2(p[0], p[1]));
  function carrotGeo(seg, hero) {
    const parts = [];
    const lathe = new THREE.LatheGeometry(carrotPts, seg); lathe.translate(0, 0.35, 0); parts.push(cg(lathe, 0xa8400a, null, { to: 0xff8c1e, y0: 0.35, y1: 2.3, rings: true }));
    for (let i = -2; i <= 2; i++) parts.push(cg(cone(0.15, 1.15, 6), i % 2 ? 0x3a8a24 : 0x4caa2e, M(0, 2.85, i * 0.13, i * 0.38, 0, i * 0.16 - 0.08)));
    if (!hero) { for (const s of [-1, 1]) { parts.push(cg(sph(0.2, 1), 0x2a0a02, M(0.5, 1.72, s * 0.24, 0, 0, 0, 0.7, 1, 1.1))); parts.push(cg(box(0.11, 0.11, 0.46), 0x2a0800, M(0.62, 1.98, s * 0.25, -s * 0.6, 0, 0))); }
      parts.push(cg(new THREE.TorusGeometry(0.17, 0.04, 4, 10, Math.PI), 0x2a0800, M(0.62, 1.3, 0, 0, Math.PI / 2, 0))); }
    return mergeGeometries(parts);
  }
  const carrots = []; const H0 = { x: 3.2, z: 22 };
  for (let xi = -17; xi <= 17; xi++) for (let zi = 0; zi < 46; zi++) {
    const x = xi * 3.2 + (rnd() - 0.5) * 0.35, z = 2 + zi * 3.0 + (rnd() - 0.5) * 0.9;
    if (Math.abs(x - H0.x) < 1.2 && Math.abs(z - H0.z) < 1.6) continue; // hero carrot slot
    if (Math.abs(x - H0.x) < 0.9 && z < H0.z && z > 10) continue;      // keep the close-up view clear
    const d = Math.hypot(x - H0.x, z - H0.z);
    carrots.push({ x, z, s: 0.88 + rnd() * 0.32, te: 1.45 + d / 55 + rnd() * 0.12, ph: rnd() * 6.28, spd: 2.4 + rnd() * 0.6, blast: Infinity });
  }
  const NC = carrots.length;
  const armyMat = MAT.skin;
  const army = new THREE.InstancedMesh(carrotGeo(realtime ? 12 : 16, false), armyMat, NC); army.castShadow = true; army.receiveShadow = true; army.frustumCulled = false; scene.add(army);
  const eyeGeo = mergeGeometries([cg(sph(0.12, 1), 0xffffff, M(0, 0, 0.24, 0, 0, 0, 0.6, 1, 1)), cg(sph(0.12, 1), 0xffffff, M(0, 0, -0.24, 0, 0, 0, 0.6, 1, 1))]);
  const eyeOff = new THREE.Matrix4().makeTranslation(0.66, 1.72, 0), eyeS = new THREE.Matrix4(), mE = new THREE.Matrix4();
  const eyes = new THREE.InstancedMesh(eyeGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 0.42, 0.12), vertexColors: true }), NC); eyes.frustumCulled = false; scene.add(eyes);
  const legs = new THREE.InstancedMesh(cg(cap(0.09, 0.4, 6), 0x7a3008, M(0, -0.28, 0)), MAT.smooth, NC * 2); legs.frustumCulled = false; legs.castShadow = true; scene.add(legs);
  // carrot position as a pure function of story time
  const TMP = { y: 0, z: 0, hop: 0, out: 0, march: 0 };
  function carrotState(c, W) {
    const e = clamp((W - c.te) / 0.45, 0, 1), out = e <= 0 ? 0 : easeOutBack(e);
    const mt = Math.max(0, W - c.te - 0.4); const z = c.z - mt * c.spd;
    const hop = mt > 0 ? Math.abs(Math.sin(c.ph + mt * 10.5)) * 0.28 * c.s : 0;
    TMP.y = ground(c.x, z) - 2.55 * c.s * (1 - out) + (e > 0 && e < 1 ? Math.sin(e * Math.PI) * 0.9 : 0) + hop; TMP.z = z; TMP.hop = hop; TMP.out = out; TMP.march = mt; return TMP;
  }
  // hero carrot (close-up)
  const heroC = new THREE.Group(); scene.add(heroC);
  const hBody = new THREE.Mesh(carrotGeo(36, true), armyMat); hBody.castShadow = true; heroC.add(hBody);
  const hEyes = [], hIris = [], hBrows = [];
  for (const s of [-1, 1]) { const sc = new THREE.Mesh(sph(0.21, 3), new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.3 })); sc.position.set(0.5, 1.72, s * 0.25); sc.scale.set(0.75, 1, 1.05); heroC.add(sc); hEyes.push(sc);
    const ir = new THREE.Mesh(sph(0.1, 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 0.5, 0.12) })); ir.position.set(0.66, 1.71, s * 0.22); heroC.add(ir); hIris.push(ir);
    const br = new THREE.Mesh(box(0.12, 0.13, 0.52), new THREE.MeshStandardMaterial({ color: 0x2a0800, roughness: 0.8 })); br.position.set(0.63, 2.0, s * 0.26); heroC.add(br); hBrows.push(br); }
  const hMouth = new THREE.Group(); hMouth.position.set(0.53, 1.3, 0); heroC.add(hMouth);
  hMouth.add(new THREE.Mesh(sph(0.2, 3).scale(0.35, 0.6, 1.25), new THREE.MeshStandardMaterial({ color: 0x3a0604, roughness: 0.6 })));
  hMouth.add(new THREE.Mesh(mergeGeometries([...[-0.15, -0.05, 0.05, 0.15].map(z => cg(box(0.06, 0.075, 0.085), 0xf4f0e0, M(0.06, 0.07, z))), ...[-0.1, 0, 0.1].map(z => cg(box(0.06, 0.06, 0.085), 0xf4f0e0, M(0.06, -0.075, z)))]), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35 })));
  heroC.rotation.y = Math.PI / 2; // face toward the castle side camera (-z)
  heroC.scale.setScalar(1.0);

  /* ---------- hero knight on an armored warhorse ---------- */
  const pmrem = new THREE.PMREMGenerator(renderer); const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; pmrem.dispose(); disposables.push(envTex);
  MAT.metal.envMap = envTex; MAT.metal.envMapIntensity = 0.75; MAT.metal.metalness = 0.8; MAT.metal.roughness = 0.3; MAT.metal.needsUpdate = true;
  MAT.gold = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.28, metalness: 0.9, envMap: envTex, envMapIntensity: 1.1 });
  const capTex = canvasTex(2048, 512, (g, w, h) => {
    g.fillStyle = '#1c3a96'; g.fillRect(0, 0, w, h); const N = 20, cw = w / N;
    g.strokeStyle = 'rgba(140,175,255,.3)'; g.lineWidth = 5;
    for (let i = -2; i <= N + 2; i++) { g.beginPath(); g.moveTo(i * cw, 30); g.lineTo(i * cw + cw * 2, 420); g.stroke(); g.beginPath(); g.moveTo(i * cw + cw * 2, 30); g.lineTo(i * cw, 420); g.stroke(); }
    for (let i = 0; i < N; i++) { const x = i * cw + cw / 2, y = 230; g.fillStyle = '#f2c445'; g.beginPath(); g.moveTo(x - 30, y + 20); g.lineTo(x - 30, y - 12); g.lineTo(x - 15, y + 4); g.lineTo(x, y - 24); g.lineTo(x + 15, y + 4); g.lineTo(x + 30, y - 12); g.lineTo(x + 30, y + 20); g.closePath(); g.fill(); g.fillStyle = '#c0302a'; g.beginPath(); g.arc(x, y + 8, 6, 0, 7); g.fill(); }
    g.fillStyle = '#e8b840'; g.fillRect(0, 0, w, 24); g.fillRect(0, h - 64, w, 64); g.fillStyle = '#9a1c1c'; g.fillRect(0, h - 50, w, 16);
    for (let x = 0; x < w; x += 4) { const s = Math.sin(x / w * Math.PI * 2 * 16); g.fillStyle = `rgba(0,0,0,${0.14 + 0.13 * s})`; g.fillRect(x, 0, 4, h); }
  }); disposables.push(capTex);
  MAT.cloth = new THREE.MeshStandardMaterial({ map: capTex, roughness: 0.85, side: THREE.DoubleSide });
  function skirtGeo(a, b, yTop, yBotF, yBotR, N = 72, Mv = 14) {
    const pos = [], uv = [], idx = [];
    for (let j = 0; j <= Mv; j++) { const v = j / Mv, down = 1 - v;
      for (let i = 0; i <= N; i++) { const th = i / N * Math.PI * 2, c = Math.cos(th), yb = yBotF + (yBotR - yBotF) * Math.max(0, -c);
        const y = lerp(yb + (j === 0 ? 0.06 * Math.sin(th * 16) : 0), yTop, v), k = (1 + 0.15 * down) * (1 + 0.045 * Math.sin(th * 16) * down);
        pos.push(c * a * k, y, Math.sin(th) * b * k); uv.push(i / N, v); } }
    for (let j = 0; j < Mv; j++) for (let i = 0; i < N; i++) { const p = j * (N + 1) + i, q = p + N + 1; idx.push(p, q, p + 1, p + 1, q, q + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  const knight = new THREE.Group(); scene.add(knight); const kp = { fl: [], bl: [], tail: [] };
  {
    const white = 0xf0ece4, silver = 0xd4d8e2, gold = 0xe8b840, blue = 0x1c3a96, red = 0xb3181c, mail = 0x8a8e98;
    const pivot = new THREE.Group(); pivot.position.set(-1.35, 2.25, 0); knight.add(pivot);
    const body = new THREE.Group(); body.position.set(1.35, -2.25, 0); pivot.add(body);
    const top = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), MAT.cloth); top.scale.set(2.0, 0.7, 0.98); top.position.set(-0.1, 3.05, 0); top.castShadow = true; body.add(top);
    const skirt = new THREE.Mesh(skirtGeo(2.0, 0.98, 3.05, 0.95, 1.35), MAT.cloth); skirt.position.x = -0.1; skirt.castShadow = true; body.add(skirt);
    const hb = new B();
    hb.add('plain', box(0.95, 0.2, 1.06), 0x4a2a14, -0.15, 3.74, 0).add('plain', box(0.16, 0.55, 0.86), 0x4a2a14, -0.62, 3.92, 0, 0, 0, 0.3).add('plain', box(0.14, 0.38, 0.5), 0x4a2a14, 0.3, 3.9, 0, 0, 0, -0.25).add('gold', box(0.97, 0.05, 1.08), gold, -0.15, 3.85, 0);
    body.add(hb.group(MAT));
    // neck + armored head (flexes forward when rearing)
    const neck = new THREE.Group(); neck.position.set(1.05, 3.35, 0); body.add(neck); kp.neck = neck;
    const nb = new B(), AX = [0.643, 0.766], PP = [-0.766, 0.643];
    nb.add('plain', cyl(0.34, 0.5, 1.7, 16), blue, AX[0] * 0.85, AX[1] * 0.85, 0, 0, 0, -0.698);
    for (let i = 0; i < 7; i++) { const s = 0.2 + i * 0.21, r = 0.5 - 0.1 * s + 0.03; nb.add('metal', box(0.1, 0.28, 0.48), silver, AX[0] * s + PP[0] * r, AX[1] * s + PP[1] * r, 0, 0, 0, -0.698); }
    const P = [1.04, 1.24], D = [0.766, -0.643], N = [0.643, 0.766], at = (k, o = 0) => [P[0] + D[0] * k + N[0] * o, P[1] + D[1] * k + N[1] * o], aD = Math.atan2(D[1], D[0]);
    let q2 = at(0.2, -0.04); nb.add('smooth', sph(0.3, 3), white, q2[0], q2[1], 0, 0, 0, aD, 1.3, 1.05, 0.85);           // cheeks / jaw
    q2 = at(0.6); nb.add('smooth', cyl(0.24, 0.16, 0.75, 14), white, q2[0], q2[1], 0, 0, 0, Math.atan2(D[0], -D[1]));   // face
    q2 = at(1.0, -0.02); nb.add('smooth', sph(0.19, 3), 0xcdb9ae, q2[0], q2[1], 0, 0, 0, aD, 1.1, 0.95, 0.9);           // soft muzzle
    q2 = at(1.12, -0.02); nb.add('smooth', sph(0.04, 1), 0x1a1010, q2[0], q2[1], 0.08).add('smooth', sph(0.04, 1), 0x1a1010, q2[0], q2[1], -0.08);
    q2 = at(0.45, 0.2); nb.add('metal', box(0.82, 0.06, 0.36), silver, q2[0], q2[1], 0, 0, 0, aD);                     // chanfron plate
    q2 = at(0.45, 0.235); nb.add('gold', box(0.84, 0.025, 0.08), gold, q2[0], q2[1], 0, 0, 0, aD);
    q2 = at(0.22, 0.36); nb.add('gold', cone(0.05, 0.34, 8), gold, q2[0], q2[1], 0, 0, 0, -0.6);                       // brow spike
    for (const s of [-1, 1]) { q2 = at(0.14, 0.06); nb.add('gold', new THREE.TorusGeometry(0.085, 0.024, 6, 14), gold, q2[0], q2[1], s * 0.25).add('smooth', sph(0.065, 1), 0x080808, q2[0], q2[1], s * 0.25);
      q2 = at(-0.08, 0.3); nb.add('smooth', cone(0.075, 0.3, 6), white, q2[0], q2[1], s * 0.13, s * 0.25, 0, 0.3);
      q2 = at(0.75, 0.0); nb.add('plain', box(0.05, 0.42, 0.04), 0x3a2416, q2[0], q2[1], s * 0.2, 0, 0, aD + 1.57); }    // bridle straps
    for (let i = 0; i < 6; i++) nb.add('plain', cone(0.07, 0.5, 6), red, P[0] - 0.2 - i * 0.08, P[1] + 0.35 + Math.sin(i * 0.5) * 0.06, 0, 0, 0, 0.95 + i * 0.12);
    neck.add(nb.group(MAT));
    // legs: hip -> knee -> hoof
    const legU = cg(cap(0.2, 0.7, 10), white, M(0, -0.5, 0)), legL = mergeGeometries([cg(cap(0.125, 0.78, 10), white, M(0, -0.52, 0)), cg(sph(0.15, 2), 0xe2dcd2, M(0, -1.0, 0)), cg(cyl(0.16, 0.2, 0.24, 12), 0x24201c, M(0, -1.14, 0))]);
    for (const [x, z, front] of [[1.2, 0.42, 1], [1.2, -0.42, 1], [-1.35, 0.42, 0], [-1.35, -0.42, 0]]) {
      const hip = new THREE.Group(); hip.position.set(x, 2.25, z); body.add(hip); const u = new THREE.Mesh(legU, MAT.smooth); u.castShadow = true; hip.add(u);
      const knee = new THREE.Group(); knee.position.y = -1.04; hip.add(knee); const l = new THREE.Mesh(legL, MAT.smooth); l.castShadow = true; knee.add(l); (front ? kp.fl : kp.bl).push({ hip, knee }); }
    // tail
    let par = new THREE.Group(); par.position.set(-2.05, 3.15, 0); body.add(par);
    for (let i = 0; i < 4; i++) { const seg = new THREE.Group(); if (i) seg.position.y = -0.4; par.add(seg); const m = new THREE.Mesh(cg(cap(0.17 - i * 0.03, 0.3, 8), 0xe6e0d6, M(0, -0.2, 0)), MAT.smooth); m.castShadow = true; seg.add(m); kp.tail.push(seg); par = seg; }
    // rider
    const rider = new THREE.Group(); rider.position.set(-0.15, 3.64, 0); rider.scale.setScalar(1.15); body.add(rider); kp.rider = rider; const rb = new B();
    for (const s of [-1, 1]) rb.add('metal', cap(0.16, 0.48, 8), silver, 0.27, -0.04, s * 0.55, 0, 0, 1.31).add('metal', cap(0.13, 0.48, 8), silver, 0.58, -0.42, s * 0.6, 0, 0, 0.12).add('metal', box(0.36, 0.12, 0.19), silver, 0.66, -0.76, s * 0.6).add('gold', new THREE.TorusGeometry(0.12, 0.025, 6, 12), gold, 0.66, -0.84, s * 0.6, Math.PI / 2, 0, 0);
    rb.add('metal', cap(0.33, 0.5, 12), mail, 0, 0.62, 0).add('plain', box(0.6, 0.84, 0.76), blue, 0.02, 0.58, 0).add('gold', box(0.62, 0.09, 0.78), gold, 0.02, 0.2, 0).add('gold', box(0.04, 0.46, 0.1), gold, 0.33, 0.62, 0).add('gold', box(0.04, 0.1, 0.36), gold, 0.33, 0.72, 0);
    for (const s of [-1, 1]) rb.add('metal', sph(0.24, 2), silver, 0, 0.98, s * 0.42, 0, 0, 0, 1.1, 0.75, 1);
    rb.add('metal', cyl(0.17, 0.2, 0.16, 12), silver, 0.01, 1.08, 0).add('metal', cyl(0.25, 0.26, 0.48, 18), silver, 0.02, 1.38, 0).add('metal', sph(0.255, 3), silver, 0.02, 1.62, 0, 0, 0, 0, 1, 0.5, 1);
    rb.add('plain', box(0.05, 0.045, 0.34), 0x050505, 0.265, 1.45, 0).add('gold', box(0.03, 0.4, 0.05), gold, 0.275, 1.37, 0).add('gold', box(0.03, 0.05, 0.3), gold, 0.275, 1.53, 0);
    rb.add('gold', cyl(0.27, 0.27, 0.08, 18), gold, 0.02, 1.66, 0); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; rb.add('gold', cone(0.05, 0.17, 4), gold, 0.02 + Math.cos(a) * 0.255, 1.77, Math.sin(a) * 0.255); }
    for (let i = 0; i < 7; i++) rb.add('plain', cone(0.07, 0.46, 6), red, -0.08 - i * 0.1, 1.9 + Math.sin(i * 0.45) * 0.14 - i * 0.03, 0, 0, 0, 1.25 + i * 0.13);
    rb.add('plain', cyl(0.13, 0.11, 0.85, 8), 0x5a3418, -0.34, 0.75, 0.16, -0.35, 0, 0.35);
    rider.add(rb.group(MAT));
    const seg = r => { const m = new THREE.Mesh(cg(cap(r, 1, 8), silver), MAT.metal); m.castShadow = true; rider.add(m); return m; };
    kp.arm = { uL: seg(0.11), fL: seg(0.09), uR: seg(0.11), fR: seg(0.09) };
    const hand = () => { const m = new THREE.Mesh(cg(sph(0.1, 2), 0x5a3a24), MAT.smooth); rider.add(m); return m; }; kp.hL = hand(); kp.hR = hand();
    // golden recurve bow
    const bowMat = new THREE.MeshStandardMaterial({ color: 0xffc83a, emissive: 0xff9020, emissiveIntensity: 1.3, metalness: 0.7, roughness: 0.3, envMap: envTex });
    const bow = new THREE.Group(); rider.add(bow); kp.bow = bow;
    const arc = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.045, 8, 40, Math.PI * 0.34), bowMat); arc.rotation.z = -Math.PI * 0.17; arc.position.x = -1.3; bow.add(arc);
    for (const s of [-1, 1]) { const tip = new THREE.Mesh(sph(0.06, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2, 0.6) })); tip.position.set(-0.181, s * 0.662, 0); bow.add(tip); }
    const strMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.5, 1.2) }); kp.str = [0, 1].map(() => { const m = new THREE.Mesh(cyl(0.012, 0.012, 1, 4), strMat); rider.add(m); return m; });
    const arrowG = mergeGeometries([cg(cyl(0.022, 0.022, 0.95, 5), 0xffffff, M(0, 0.475, 0)), cg(cone(0.055, 0.16, 6), 0xffffff, M(0, 1.0, 0))]);
    kp.nocked = new THREE.Mesh(arrowG, new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.2, 0.7), vertexColors: true })); rider.add(kp.nocked);
    // flowing red cape
    const capeGeo = new THREE.PlaneGeometry(1.25, 2.5, 10, 18); capeGeo.translate(0, -1.25, 0); const cb = capeGeo.attributes.position, ccol = new Float32Array(cb.count * 3), cc = new THREE.Color();
    for (let i = 0; i < cb.count; i++) { const edge = Math.abs(cb.getX(i)) > 0.56 || cb.getY(i) < -2.38; cc.set(edge ? gold : red); ccol[i * 3] = cc.r; ccol[i * 3 + 1] = cc.g; ccol[i * 3 + 2] = cc.b; }
    capeGeo.setAttribute('color', new THREE.BufferAttribute(ccol, 3)); kp.capeBase = Float32Array.from(cb.array); kp.capeGeo = capeGeo;
    const cape = new THREE.Mesh(capeGeo, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.75, emissive: 0x4a0808, emissiveIntensity: 0.6 })); cape.castShadow = true; cape.position.set(-0.28, 1.08, 0); rider.add(cape);
    kp.pivot = pivot; kp.body = body;
    knight.position.set(HERO.x, ground(HERO.x, HERO.z), HERO.z); knight.rotation.y = -Math.PI / 2;
  }
  const _a = new V(), Y1 = new V(0, 1, 0), _q = new THREE.Quaternion(), _m = new THREE.Matrix4(), XA = new V(1, 0, 0);
  function place(mesh, A, Bp, r) { _a.subVectors(Bp, A); const L = _a.length(); mesh.position.addVectors(A, Bp).multiplyScalar(0.5); mesh.quaternion.setFromUnitVectors(Y1, _a.normalize()); mesh.scale.set(1, L / (1 + 2 * r), 1); }
  function poseKnight(t) {
    const r01 = sm(4.16, 4.5, t) * (1 - sm(5.15, 5.6, t)), rear = r01 * 0.8 + Math.sin(t * 9) * 0.012;
    kp.pivot.rotation.z = rear; kp.neck.rotation.z = -r01 * 0.75 + Math.sin(t * 5) * 0.03;
    kp.fl.forEach((L, i) => { const paw = Math.sin(t * 11 + i * 2.2); L.hip.rotation.z = r01 * (0.55 + 0.3 * paw); L.knee.rotation.z = -r01 * (1.7 + 0.35 * paw); });
    kp.bl.forEach(L => { L.hip.rotation.z = -rear + 0.15 * r01; L.knee.rotation.z = -0.06 * r01; });
    kp.tail.forEach((s, i) => { s.rotation.z = (i ? 0.25 : 0.55) + Math.sin(t * 6 - i * 0.9) * 0.18 + r01 * (i ? 0.1 : 0.5); s.rotation.x = Math.sin(t * 4.3 - i) * 0.12; });
    kp.rider.rotation.z = -rear * 0.72;
    const e = 0.3 + sm(4.3, 4.75, t) * 0.2, draw = sm(4.45, 4.95, t) * (1 - sm(5.03, 5.07, t));
    const SL = new V(0, 1.0, -0.4), SR = new V(0, 1.0, 0.4), hand = new V(0.78 * Math.cos(e), 1.12 + 0.78 * Math.sin(e), -0.22);
    const aim = hand.clone().sub(new V(-0.04, 1.22, -0.09)).normalize(), by = Y1.clone().addScaledVector(aim, -aim.y).normalize(), bz = new V().crossVectors(aim, by);
    _m.makeBasis(aim, by, bz); kp.bow.quaternion.setFromRotationMatrix(_m).multiply(_q.setFromAxisAngle(XA, -0.18)); kp.bow.position.copy(hand);
    const tipU = new V(-0.181, 0.662, 0).applyQuaternion(kp.bow.quaternion).add(hand), tipD = new V(-0.181, -0.662, 0).applyQuaternion(kp.bow.quaternion).add(hand);
    const nock = hand.clone().addScaledVector(aim, -0.181 - 0.6 * draw);
    place(kp.str[0], tipU, nock, 0.012); place(kp.str[1], tipD, nock, 0.012);
    kp.nocked.visible = t < CUES.release; kp.nocked.position.copy(nock); kp.nocked.quaternion.setFromUnitVectors(Y1, aim);
    const eL = SL.clone().lerp(hand, 0.5).add(new V(0, -0.04, -0.08)); place(kp.arm.uL, SL, eL, 0.11); place(kp.arm.fL, eL, hand, 0.09); kp.hL.position.copy(hand);
    const eR = SR.clone().lerp(nock, 0.5).add(new V(-0.3 * draw - 0.06, 0.1 + 0.12 * draw, 0.2)); place(kp.arm.uR, SR, eR, 0.11); place(kp.arm.fR, eR, nock, 0.09); kp.hR.position.copy(nock);
    const p = kp.capeGeo.attributes.position, b = kp.capeBase;
    for (let i = 0; i < p.count; i++) { const x = b[i * 3], y = b[i * 3 + 1], f = -y / 2.5;
      p.setXYZ(i, -(0.08 + f * 1.75 + Math.sin(t * 8 + f * 5 + x * 2) * 0.12 * f), -f * 1.15 + Math.sin(t * 6.5 + f * 4.5) * 0.16 * f, x * (1 + 0.3 * f) + Math.sin(t * 9 + f * 6) * 0.1 * f); }
    p.needsUpdate = true; kp.capeGeo.computeVertexNormals();
  }

  /* ---------- particles (all pure functions of time) ---------- */
  const g9 = new V(0, -24, 0);
  // soil chunks: from every emerging carrot + hero carrot burst
  const debris = [];
  for (const c of carrots) for (let k = 0; k < 2; k++) { const a = rnd() * 6.28, s = 1.5 + rnd() * 3; debris.push({ t0: c.te + 0.02, x: c.x, z: c.z, y: ground(c.x, c.z) + 0.2, vx: Math.cos(a) * s, vy: 5 + rnd() * 5, vz: Math.sin(a) * s, sz: 0.1 + rnd() * 0.16, col: rnd() < 0.5 ? 0x6a4a30 : 0x8a6444, spin: rnd() * 10 }); }
  for (let k = 0; k < 70; k++) { const a = rnd() * 6.28, s = 1 + rnd() * 3.5; debris.push({ t0: k < 20 ? 0.98 + rnd() * 0.2 : CUES.burst, x: H0.x + Math.cos(a) * 0.3, z: H0.z + Math.sin(a) * 0.3, y: ground(H0.x, H0.z) + 0.15, vx: Math.cos(a) * s * (k < 20 ? 0.3 : 1), vy: (k < 20 ? 2 : 6) + rnd() * 5, vz: Math.sin(a) * s * (k < 20 ? 0.3 : 1), sz: 0.025 + rnd() * 0.06, col: rnd() < 0.5 ? 0x6a4a30 : 0x94704c, spin: rnd() * 10 }); }
  // arrows of light: launch from the bow
  const arrows = [], impacts = [];
  poseKnight(CUES.release); knight.updateMatrixWorld(true); const bowWorld = new V(); kp.bow.getWorldPosition(bowWorld);
  for (let i = 0; i < 30; i++) {
    const tx = (rnd() - 0.5) * 34, tz = 40 + rnd() * 34, T0 = CUES.release + i * 0.006, Tf = 0.74 + rnd() * 0.1;
    const p0 = bowWorld.clone().add(new V((rnd() - 0.5) * 1.2, (rnd() - 0.5) * 0.6, 0)), gy = -200;
    // target position: where a carrot will roughly be
    const ty = ground(tx, tz) + 1.2; const v = new V((tx - p0.x) / Tf, (ty - p0.y - 0.5 * gy * Tf * Tf) / Tf, (tz - p0.z) / Tf);
    arrows.push({ T0, Tf, p0, v, gy }); impacts.push({ t: T0 + Tf, x: tx, z: tz, y: ty });
  }
  // carrots blasted by impacts + chunks
  const chunks = [];
  for (const im of impacts) for (const c of carrots) { if (c.blast < Infinity) continue; const s = carrotState(c, im.t); if (s.out < 0.5) continue; if (Math.hypot(c.x - im.x, s.z - im.z) < 3.4) { c.blast = im.t; for (let k = 0; k < 6; k++) { const a = rnd() * 6.28, sp = 4 + rnd() * 9; chunks.push({ t0: im.t, x: c.x, y: s.y + 1.2 * c.s, z: s.z, vx: Math.cos(a) * sp, vy: 7 + rnd() * 12, vz: Math.sin(a) * sp - 3, sz: c.s * (0.35 + rnd() * 0.45), col: k === 5 ? 0x4cb02e : 0xff7a1a, spin: rnd() * 12 }); } } }
  for (const im of impacts) for (let k = 0; k < 8; k++) { const a = rnd() * 6.28, sp = 3 + rnd() * 7; chunks.push({ t0: im.t, x: im.x, y: im.y, z: im.z, vx: Math.cos(a) * sp, vy: 6 + rnd() * 10, vz: Math.sin(a) * sp, sz: 0.15 + rnd() * 0.2, col: 0x4a3020, spin: rnd() * 12 }); }
  const NDEB = debris.length + chunks.length;
  const debrisIM = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ roughness: 0.9, flatShading: true }), NDEB); debrisIM.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(NDEB * 3), 3); debrisIM.frustumCulled = false; debrisIM.castShadow = true; scene.add(debrisIM);
  const chunkIM = new THREE.InstancedMesh(cg(cyl(0.5, 0.4, 0.7, 7), 0xffffff), MAT.smooth, chunks.length); chunkIM.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(chunks.length * 3), 3); chunkIM.frustumCulled = false; chunkIM.castShadow = true; scene.add(chunkIM);
  chunks.forEach((c, i) => chunkIM.setColorAt(i, new THREE.Color(c.col))); debris.forEach((d, i) => debrisIM.setColorAt(i, new THREE.Color(d.col)));
  // glowing points: fireflies, embers, sparks
  const pts = [];
  for (let i = 0; i < 140; i++) pts.push({ kind: 0, x: H0.x + (rnd() - 0.5) * 30, y: 0.4 + rnd() * 3, z: H0.z + 2 + rnd() * 40, a: rnd() * 6, b: rnd() * 6, r: 0.5 + rnd() * 1.5, s: 0.09 + rnd() * 0.1 });
  for (let i = 0; i < 260; i++) pts.push({ kind: 1, x: (rnd() - 0.5) * 30, y: PLATEAU + rnd() * 4, z: HERO.z - 6 + rnd() * 14, a: rnd() * 6, sp: 1 + rnd() * 2.5, s: 0.06 + rnd() * 0.08 });
  for (const im of impacts) for (let k = 0; k < 10; k++) { const a = rnd() * 6.28, sp = 5 + rnd() * 14; pts.push({ kind: 2, t0: im.t, x: im.x, y: im.y, z: im.z, vx: Math.cos(a) * sp, vy: 4 + rnd() * 14, vz: Math.sin(a) * sp, s: 0.1 + rnd() * 0.15 }); }
  for (let i = 0; i < 240; i++) pts.push({ kind: 3, a: rnd() * 6.28, r: rnd(), sp: 0.5 + rnd(), y0: rnd(), s: 0.02 + rnd() * 0.035 });
  const NP = pts.length, pPos = new Float32Array(NP * 3), pCol = new Float32Array(NP * 3), pSize = new Float32Array(NP);
  const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3)); pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3)); pGeo.setAttribute('size', new THREE.BufferAttribute(pSize, 1));
  const pMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { scale: { value: 1 } },
    vertexShader: 'attribute float size; attribute vec3 color; varying vec3 vC; uniform float scale; void main(){ vC=color; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=max(1.0,size*scale/-mv.z); gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'varying vec3 vC; void main(){ vec2 d=gl_PointCoord-0.5; float a=smoothstep(0.5,0.0,length(d)); a*=a; gl_FragColor=vec4(vC*a,a); }' });
  const points = new THREE.Points(pGeo, pMat); points.frustumCulled = false; scene.add(points);
  // arrow streaks (+ ghost trail copies)
  const NTR = 14, arrowIM = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.08, 0.08).translate(-0.5, 0, 0), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), arrows.length * NTR); arrowIM.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(arrows.length * NTR * 3), 3); arrowIM.frustumCulled = false; scene.add(arrowIM);
  // explosion flashes and shockwave rings
  const flashIM = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: gTex, color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), impacts.length); flashIM.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(impacts.length * 3), 3); flashIM.frustumCulled = false; scene.add(flashIM);
  const ringIM = new THREE.InstancedMesh(new THREE.RingGeometry(0.93, 1, 64).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), impacts.length); ringIM.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(impacts.length * 3), 3); ringIM.frustumCulled = false; scene.add(ringIM);
  const relFlash = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: gTex, color: new THREE.Color(3, 2, 0.8), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(relFlash);
  const relRing = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 64), new THREE.MeshBasicMaterial({ color: new THREE.Color(2, 1.5, 0.7), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); scene.add(relRing);
  // lightning bolts
  const bolts = [];
  for (const [tb, bx, bz] of [[CUES.bolt1, -20, 360], [CUES.bolt1 + 0.09, -14, 366], [CUES.bolt2, 45, 380], [CUES.bolt2 + 0.07, 58, 372]]) {
    const ptsB = []; let x = bx, y = 150, z = bz; const r2 = rngF(Math.floor(tb * 1000)); while (y > 0) { ptsB.push(new V(x, y, z)); x += (r2() - 0.5) * 14; z += (r2() - 0.5) * 8; y -= 6 + r2() * 10; } ptsB.push(new V(x, 0, z));
    const segs = []; for (let i = 0; i < ptsB.length - 1; i++) { const a = ptsB[i], b = ptsB[i + 1], d = b.clone().sub(a), L = d.length(); const g = new THREE.CylinderGeometry(0.6, 0.6, L, 5); g.translate(0, L / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V(0, 1, 0), d.normalize())); g.translate(a.x, a.y, a.z); segs.push(g); }
    const m = new THREE.Mesh(mergeGeometries(segs), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 6, 12), fog: false })); m.visible = false; scene.add(m); bolts.push({ tb, m });
  }
  // title (3D plane attached to the camera so it gets bloom and grading)
  const titleTex = canvasTex(2048, 1400, (g, w, h) => {
    const F = '"Luckiest Guy", "Arial Black", Impact, sans-serif';
    const line = (txt, y, size) => { g.font = `${size}px ${F}`; let m = g.measureText(txt).width; if (m > 1880) { size = size * 1880 / m; g.font = `${size}px ${F}`; }
      g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
      for (let i = 26; i > 0; i -= 2) { g.fillStyle = i > 14 ? '#2a0700' : '#621800'; g.fillText(txt, w / 2, y + i); }
      g.lineWidth = size * 0.1; g.strokeStyle = '#220500'; g.strokeText(txt, w / 2, y);
      const gr = g.createLinearGradient(0, y - size * 0.82, 0, y + size * 0.05); gr.addColorStop(0, '#fff8d0'); gr.addColorStop(0.3, '#ffd04a'); gr.addColorStop(0.62, '#ff8a14'); gr.addColorStop(1, '#c8380a'); g.fillStyle = gr; g.fillText(txt, w / 2, y);
      g.save(); g.globalCompositeOperation = 'source-atop'; const hl = g.createLinearGradient(0, y - size * 0.8, 0, y - size * 0.45); hl.addColorStop(0, 'rgba(255,255,255,.55)'); hl.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = hl; g.fillRect(0, y - size * 0.85, w, size * 0.42); g.restore(); };
    line('ANGRY', 560, 470); line('CARROTS', 1040, 470);
    g.font = `112px ${F}`; g.textAlign = 'center'; try { g.letterSpacing = '22px'; } catch (e) { } g.lineWidth = 16; g.strokeStyle = 'rgba(20,6,0,.85)'; g.strokeText('KINGDOM DEFENSE', w / 2, 1255); g.fillStyle = '#ffe9b8'; g.fillText('KINGDOM DEFENSE', w / 2, 1255);
  });
  const raysTex = canvasTex(1024, 1024, (g) => { g.translate(512, 512); for (let i = 0; i < 28; i++) { g.rotate(Math.PI * 2 / 28); const gr = g.createLinearGradient(0, 0, 0, -512); gr.addColorStop(0, 'rgba(255,220,140,.9)'); gr.addColorStop(1, 'rgba(255,140,40,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(-26 - (i % 3) * 14, -512); g.lineTo(26 + (i % 3) * 14, -512); g.fill(); } });
  disposables.push(titleTex, raysTex);
  const titleG = new THREE.Group(); cam.add(titleG); titleG.position.set(0, 0, -10);
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: gTex, color: 0x000000, transparent: true, opacity: 0, depthTest: false, depthWrite: false })); shade.renderOrder = 20; titleG.add(shade);
  const rays = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: raysTex, color: new THREE.Color(0.9, 0.55, 0.25), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false })); rays.renderOrder = 21; titleG.add(rays);
  const title = new THREE.Mesh(new THREE.PlaneGeometry(1, 1400 / 2048), new THREE.MeshBasicMaterial({ map: titleTex, color: new THREE.Color(1.0, 0.97, 0.94), transparent: true, opacity: 0, depthTest: false, depthWrite: false })); title.renderOrder = 22; titleG.add(title);
  const tRing = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 64), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 1.0, 0.55), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false })); tRing.renderOrder = 21; titleG.add(tRing);
  titleG.visible = false;

  /* ---------- post processing ---------- */
  const rtScene = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: realtime ? 2 : 4 });
  const rtAccum = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
  const accMat = new THREE.ShaderMaterial({ uniforms: { tex: { value: null }, w: { value: 1 } }, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation, transparent: true,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }', fragmentShader: 'uniform sampler2D tex; uniform float w; varying vec2 vUv; void main(){ gl_FragColor=vec4(texture2D(tex,vUv).rgb*w,w); }' });
  const accScene = new THREE.Scene(), accCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); accScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), accMat));
  const composer = new EffectComposer(renderer); composer.setPixelRatio(1);
  const texPass = new TexturePass(rtAccum.texture); composer.addPass(texPass);
  const bokeh = new BokehPass(scene, cam, { focus: 6, aperture: 0.004, maxblur: 0.012 }); bokeh.enabled = !realtime; composer.addPass(bokeh);
  const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.55, 0.45, 0.92); composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, T: { value: 0 }, vig: { value: 0.55 }, grain: { value: 0.035 }, flash: { value: 0 }, fade: { value: 0 }, ca: { value: 0.002 }, sat: { value: 1.08 }, con: { value: 1.08 }, asp: { value: W / H } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float T, vig, grain, flash, fade, ca, sat, con, asp; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec2 d=vUv-0.5; vec3 c; c.r=texture2D(tDiffuse,vUv+d*ca).r; c.g=texture2D(tDiffuse,vUv).g; c.b=texture2D(tDiffuse,vUv-d*ca).b;
        float l=dot(c,vec3(0.299,0.587,0.114));
        c+=vec3(-0.02,0.03,0.07)*(1.0-smoothstep(0.0,0.45,l)) + vec3(0.07,0.02,-0.05)*smoothstep(0.5,1.0,l);
        c=mix(vec3(l),c,sat); c=(c-0.5)*con+0.5;
        vec2 dv=d*vec2(asp<1.0?1.0:asp, asp<1.0?1.0/asp*0.55:1.0); float v=smoothstep(0.9,0.25,length(dv)); c*=mix(1.0,v,vig);
        c+=(h(vUv*vec2(1311.0,2793.0)+fract(T*7.31))-0.5)*grain;
        c=mix(c,vec3(1.0),flash); c*=1.0-fade; gl_FragColor=vec4(clamp(c,0.0,1.0),1.0); }` });
  composer.addPass(grade);
  composer.setSize(W, H);

  /* ---------- camera direction ---------- */
  const shot = t => t < CUES.cut1 ? 1 : t < CUES.cut2 ? 2 : t < CUES.cut3 ? 3 : 4;
  // story time: slow motion around the impacts
  const Wt = t => t <= 5.8 ? t : t <= 6.3 ? 5.8 + (t - 5.8) * 0.25 : 5.925 + (t - 6.3) * 0.55;
  const shake = (t, amp) => new V(Math.sin(t * 61) * amp + Math.sin(t * 23) * amp * 0.5, Math.sin(t * 53 + 1) * amp, 0);
  function cameraAt(t) {
    const s = shot(t); let pos, look, fov, focus = 0, aperture = 0;
    if (s === 1) { const f = easeOut(t / CUES.cut1); pos = new V(lerp(3.75, 3.4, f), lerp(1.0, 1.12, f), lerp(13.6, 15.4, f)); look = new V(3.2, lerp(1.05, 1.5, sm(1.0, 1.7, t)), 22); fov = 34;
      pos.add(shake(t, 0.012 + sm(1.34, 1.4, t) * (1 - sm(1.4, 1.85, t)) * 0.09)); focus = pos.distanceTo(new V(H0.x, 1.3, H0.z)); aperture = 0.0065; }
    else if (s === 2) { const f = easeInOut((t - CUES.cut1) / (CUES.cut2 - CUES.cut1)); pos = new V(lerp(-10, -7, f), lerp(22.6, 39, f), lerp(-58.5, -40, f)); look = new V(lerp(-2, 2, f), lerp(9, 0, f), lerp(40, 75, f)); fov = 48;
      const fl = Math.max(boltF(t), 0); pos.add(shake(t, 0.05 * fl)); }
    else if (s === 3) { const f = easeOut((t - CUES.cut2) / (CUES.cut3 - CUES.cut2)); const hy = ground(HERO.x, HERO.z); pos = new V(HERO.x - lerp(14.5, 12.8, f), hy + lerp(1.0, 1.35, f), HERO.z - lerp(3.2, 2.6, f)); look = new V(HERO.x - 0.2, hy + lerp(3.8, 4.1, f), HERO.z - 0.5); fov = 52;
      pos.add(shake(t, 0.01 + sm(5.03, 5.06, t) * (1 - sm(5.06, 5.4, t)) * 0.06)); focus = pos.distanceTo(new V(HERO.x, hy + 4, HERO.z - 0.5)); aperture = 0.0016; }
    else { const f = easeOut((t - CUES.cut3) / (DUR - CUES.cut3)); pos = new V(lerp(-1.5, 0.5, f), lerp(7.2, 8.6, f), lerp(20, 16.5, f)); look = new V(lerp(-1, 0.5, f), lerp(3.5, 6.5, f), lerp(52, 60, f)); fov = 50;
      const hit = Math.max(0, ...impacts.map(im => { const rt = realOf(im.t); return t > rt ? Math.max(0, 1 - (t - rt) * 4) : 0; })); pos.add(shake(t, 0.12 * Math.min(1, hit) + sm(CUES.title, CUES.title + 0.03, t) * (1 - sm(CUES.title + 0.03, CUES.title + 0.45, t)) * 0.18)); }
    return { pos, look, fov, focus, aperture, s };
  }
  const realOf = w => w <= 5.8 ? w : w <= 5.925 ? 5.8 + (w - 5.8) / 0.25 : 6.3 + (w - 5.925) / 0.55;
  const boltF = t => Math.max(0, ...bolts.map(b => (t >= b.tb && t < b.tb + 0.22) ? (1 - (t - b.tb) / 0.22) * (0.6 + 0.4 * Math.sin((t - b.tb) * 90)) : 0));

  let SHOT_MOON = null;
  function shotMoon(s) {
    if (!SHOT_MOON) { SHOT_MOON = {}; for (const [k, tm, r, u] of [[1, 1.3, 0.02, 0.17], [2, 3.0, 0.03, 0.22], [3, 4.8, -0.03, 0.2], [4, 6.3, 0.0, 0.33]]) {
      const C = cameraAt(tm), f = C.look.clone().sub(C.pos).normalize(), rt = new V().crossVectors(f, new V(0, 1, 0)).normalize(), up = new V().crossVectors(rt, f); SHOT_MOON[k] = f.addScaledVector(rt, r).addScaledVector(up, u).normalize(); } }
    return SHOT_MOON[s];
  }
  /* ---------- per-frame state ---------- */
  const _v3 = new V(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e3 = new THREE.Euler(), vS = new V(), vP = new V(), col = new THREE.Color(), XAX = new V(1, 0, 0), UP = new V(0, 1, 0);
  function setTime(t) {
    const W = Wt(t), s = shot(t), C = cameraAt(t);
    cam.position.copy(C.pos); cam.fov = C.fov; cam.aspect = W_ / H_; cam.updateProjectionMatrix(); cam.lookAt(C.look); cam.updateMatrixWorld(true);
    // shadows follow the action
    const focusPt = s === 1 ? new V(H0.x, 0, H0.z) : s === 2 ? new V(0, 0, 60) : s === 3 ? new V(HERO.x, PLATEAU, HERO.z) : new V(0, 0, 45);
    const sz = s === 1 ? 14 : s === 2 ? 90 : s === 3 ? 14 : 40; const sc = moonL.shadow.camera; sc.left = -sz; sc.right = sz; sc.top = sz; sc.bottom = -sz; sc.near = 1; sc.far = 600; sc.updateProjectionMatrix();
    const md = shotMoon(s); moon.position.copy(cam.position).addScaledVector(md, 430); moon.lookAt(cam.position); moon.rotateY(-Math.PI / 2); halo.position.copy(cam.position).addScaledVector(md, 480); skyU.moonDir.value.copy(md);
    moonL.position.copy(focusPt).addScaledVector(md, 250); moonL.target.position.copy(focusPt);
    const bf = boltF(t); skyU.flash.value = bf * 0.9; hemi.intensity = 0.75 + bf * 2.5; moonL.intensity = s === 3 ? 3.2 : 2.6;
    fill.color.set(s === 3 ? 0xffb070 : 0x9ab0ff); fill.intensity = s === 1 ? 1.6 : s === 2 ? 0.7 : s === 3 ? 1.5 : 1.0; fill.position.copy(cam.position).add(new V(2, 5, -2)); fill.target.position.copy(C.look);
    rim.intensity = s === 3 ? 2.2 : 0; rim.position.set(HERO.x + 8, PLATEAU + 12, HERO.z + 6); rim.target.position.set(HERO.x, PLATEAU + 3, HERO.z);
    torches.forEach((o, i) => { if (o.isLight) o.intensity = 22 * (0.85 + 0.15 * Math.sin(t * 23 + i * 2)); else o.scale.set(1, 0.85 + 0.25 * Math.sin(t * 31 + i), 1); });
    for (const m of [MAT.bark, MAT.leaf]) m.userData.uni.uTime.value = t;
    skyU.T.value = t; auroraU.T.value = t; mistU.T.value = t;
    moonU.glow.value = sm(1.2, 1.32, t) * (0.85 + 0.15 * Math.sin(t * 6));
    islands.forEach(o => { o.g.position.y = o.y + Math.sin(t * 0.6 + o.i) * 2.5; o.cr.rotation.y = t * 1.5; });
    clouds.forEach(c => c.quaternion.copy(cam.quaternion)); halo.quaternion.copy(cam.quaternion);
    bolts.forEach(b => { b.m.visible = t >= b.tb && t < b.tb + 0.16 && Math.sin((t - b.tb) * 120) > -0.3; });
    // hero carrot
    const hy = ground(H0.x, H0.z), rumble = sm(0.75, 1.0, t), pop1 = sm(0.95, 1.2, t), pop2 = easeOutBack(clamp((t - CUES.burst) / 0.3, 0, 1));
    heroC.visible = s === 1;
    heroC.position.set(H0.x + Math.sin(t * 47) * 0.02 * rumble * (1 - pop2), hy - 2.55 + pop1 * 1.05 + pop2 * 1.15, H0.z);
    heroC.rotation.z = Math.sin(t * 31) * 0.03 * rumble; const open = sm(CUES.eyes, CUES.eyes + 0.06, t);
    hEyes.forEach(e => e.scale.set(0.75, 0.08 + open * 0.92, 1.05)); hIris.forEach(e => { e.visible = open > 0.3; e.scale.setScalar(0.9 + 0.3 * sm(1.4, 1.8, t)); });
    hBrows.forEach((b, i) => { const s2 = i ? 1 : -1; b.rotation.x = -s2 * (0.22 + 0.48 * sm(CUES.burst - 0.05, CUES.burst + 0.1, t)); b.position.y = 2.0 - 0.07 * sm(CUES.burst, CUES.burst + 0.1, t); });
    hMouth.scale.set(1, 0.3 + 0.7 * sm(CUES.burst - 0.05, CUES.burst + 0.12, t), 1);
    // army
    let ne = 0;
    for (let i = 0; i < NC; i++) { const c = carrots[i], st = carrotState(c, W); let sc2 = c.s; if (W >= c.blast) sc2 = 0;
      const lean = st.march > 0 ? 0.12 : 0, wob = st.out > 0 && st.out < 1 ? Math.sin(W * 30 + c.ph) * 0.1 : 0;
      q.setFromEuler(e3.set(wob, Math.PI / 2, -lean)); vS.set(sc2, sc2 * (1 + st.hop * 0.15), sc2); m4.compose(vP.set(c.x, st.y, st.z), q, vS); army.setMatrixAt(i, m4);
      const eo = clamp((W - c.te + 0.05) / 0.12, 0, 1); eyeS.makeScale(1, Math.max(0.04, eo), 1); mE.multiplyMatrices(m4, eyeOff).multiply(eyeS); eyes.setMatrixAt(i, mE);
      for (const sd of [-1, 1]) { const sw = st.march > 0 ? Math.sin(c.ph + st.march * 10.5 + (sd > 0 ? 0 : Math.PI)) * 0.7 : 0; q.setFromEuler(e3.set(sw, Math.PI / 2, 0)); m4.compose(vP.set(c.x + sd * 0.27 * sc2, st.y + 0.5 * sc2 - st.hop * 0.5, st.z), q, vS.set(sc2, sc2, sc2)); legs.setMatrixAt(i * 2 + (sd > 0 ? 1 : 0), m4); }
    }
    army.instanceMatrix.needsUpdate = eyes.instanceMatrix.needsUpdate = legs.instanceMatrix.needsUpdate = true;
    // knight
    knight.visible = s >= 2; castleG.visible = s !== 3; poseKnight(t);
    // debris and chunks
    const ballistic = (d, tt, i, im, dt0) => { const lt = tt - d.t0; if (lt < 0 || lt > 2.2) { m4.makeScale(0, 0, 0); im.setMatrixAt(i, m4); return; }
      let y = d.y + d.vy * lt - 12 * lt * lt; const gy = ground(d.x + d.vx * lt, d.z + d.vz * lt); let x = d.x + d.vx * lt, z = d.z + d.vz * lt; if (y < gy + d.sz * 0.5) { y = gy + d.sz * 0.5; }
      const fade = 1 - sm(1.5, 2.2, lt); q.setFromEuler(e3.set(d.spin * lt, d.spin * lt * 0.7, 0)); m4.compose(vP.set(x, y, z), q, vS.set(d.sz * fade, d.sz * fade, d.sz * fade)); im.setMatrixAt(i, m4); };
    for (let i = 0; i < debris.length; i++) ballistic(debris[i], W, i, debrisIM);
    for (let i = 0; i < chunks.length; i++) ballistic(chunks[i], W, i, chunkIM);
    debrisIM.instanceMatrix.needsUpdate = chunkIM.instanceMatrix.needsUpdate = true; debrisIM.count = debris.length;
    // arrows
    let na = 0;
    arrows.forEach((a, i) => { for (let g = 0; g < NTR; g++) { const lt = W - a.T0 - g * 0.016; const vis = lt > 0 && lt < a.Tf; const p = vP.copy(a.p0).addScaledVector(a.v, lt); p.y += 0.5 * a.gy * lt * lt; const vel = vS.copy(a.v); vel.y += a.gy * lt; const sp = vel.length();
      q.setFromUnitVectors(XAX, vel.divideScalar(sp)); m4.compose(p, q, _v3.set(vis ? (g ? sp * 0.017 : 2.2) : 0, vis ? (g ? 0.9 - g * 0.04 : 1.3) : 0, vis ? (g ? 0.9 - g * 0.04 : 1.3) : 0)); arrowIM.setMatrixAt(na, m4);
      const k = g ? Math.pow(1 - g / NTR, 1.6) * 0.55 : 1; arrowIM.setColorAt(na, col.setRGB(3.2 * k, 2.0 * k, 0.6 * k)); na++; } });
    arrowIM.instanceMatrix.needsUpdate = true; arrowIM.instanceColor.needsUpdate = true;
    impacts.forEach((im, i) => { const lt = W - im.t; const on = lt >= 0 && lt < 0.6; const f = clamp(lt / 0.6, 0, 1);
      m4.compose(vP.set(im.x, im.y + 0.8, im.z), cam.quaternion, vS.setScalar(on ? 3 + f * 9 : 0)); flashIM.setMatrixAt(i, m4); flashIM.setColorAt(i, col.setRGB(2.4, 1.2, 0.35).multiplyScalar(on ? Math.pow(1 - f, 2) : 0));
      m4.compose(vP.set(im.x, ground(im.x, im.z) + 0.15, im.z), q.identity(), vS.setScalar(on ? 1 + f * 9 : 0)); ringIM.setMatrixAt(i, m4); ringIM.setColorAt(i, col.setRGB(1.2, 0.7, 0.3).multiplyScalar(on ? Math.pow(1 - f, 1.6) * 0.8 : 0)); });
    flashIM.instanceMatrix.needsUpdate = ringIM.instanceMatrix.needsUpdate = true; flashIM.instanceColor.needsUpdate = ringIM.instanceColor.needsUpdate = true;
    // glowing points
    pts.forEach((p, i) => { let x = 0, y = -999, z = 0, s0 = p.s, r = 0, g = 0, b = 0;
      if (p.kind === 0) { x = p.x + Math.sin(t * 0.7 + p.a) * p.r; y = p.y + Math.sin(t * 1.3 + p.b) * 0.4; z = p.z + Math.cos(t * 0.6 + p.a) * p.r; const tw = 0.4 + 0.6 * Math.max(0, Math.sin(t * 4 + p.a * 3)); r = 1.3 * tw; g = 1.9 * tw; b = 0.4 * tw; if (s > 1 && s !== 4) y = -999; }
      else if (p.kind === 1) { const lt = (t * p.sp * 0.25 + p.a) % 1; x = p.x + Math.sin(t + p.a) * 0.6; y = p.y + lt * 8; z = p.z; const f = Math.sin(lt * Math.PI); r = 2.4 * f; g = 0.9 * f; b = 0.18 * f; if (s !== 3) y = -999; }
      else if (p.kind === 2) { const lt = W - p.t0; if (lt > 0 && lt < 1.4) { x = p.x + p.vx * lt; y = p.y + p.vy * lt - 10 * lt * lt; z = p.z + p.vz * lt; const f = 1 - lt / 1.4; r = 2.6 * f; g = 1.3 * f; b = 0.35 * f; } }
      else { if (s === 4 && t > CUES.title - 0.05) { const lt = (t - CUES.title) * p.sp * 0.6 + p.y0; const dir = new V(Math.cos(p.a), Math.sin(p.a) * 1.6 + 0.4, 0); const wp = new V(0, 0, -9).addScaledVector(dir, 0.8 + lt * 3.2 * p.r + p.r * 2); wp.applyMatrix4(cam.matrixWorld); x = wp.x; y = wp.y; z = wp.z; const f = clamp(1 - lt * 0.5, 0, 1); r = 2.4 * f; g = 1.1 * f; b = 0.25 * f; } }
      pPos[i * 3] = x; pPos[i * 3 + 1] = y; pPos[i * 3 + 2] = z; pCol[i * 3] = r; pCol[i * 3 + 1] = g; pCol[i * 3 + 2] = b; pSize[i] = s0; });
    pGeo.attributes.position.needsUpdate = pGeo.attributes.color.needsUpdate = pGeo.attributes.size.needsUpdate = true;
    pMat.uniforms.scale.value = H_ / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2));
    const rl = t - CUES.release, ron = rl >= 0 && rl < 0.4 && s === 3; relFlash.visible = relRing.visible = ron;
    if (ron) { relFlash.position.copy(bowWorld); relFlash.quaternion.copy(cam.quaternion); relFlash.scale.setScalar(1.5 + rl * 12); relFlash.material.opacity = Math.pow(1 - rl / 0.4, 2); relRing.position.copy(bowWorld); relRing.quaternion.copy(cam.quaternion); relRing.scale.setScalar(0.3 + rl * 9); relRing.material.opacity = (1 - rl / 0.4) * 0.8; }
    // title
    const tt = t - CUES.title; titleG.visible = tt > -0.02;
    if (titleG.visible) { const vh = 2 * 10 * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2), vw = vh * cam.aspect, base = Math.min(vw * 0.92, vh * 0.62 / (1400 / 2048));
      const pop = tt < 0 ? 0 : tt < 0.22 ? lerp(2.4, 1, easeOutBack(tt / 0.22)) : 1 + (tt - 0.22) * 0.04;
      title.scale.set(base * pop, base * pop, 1); title.material.opacity = clamp(tt / 0.06, 0, 1);
      shade.scale.set(vw * 1.6, vh * 0.9, 1); shade.material.opacity = 0.75 * sm(0, 0.3, tt);
      rays.scale.setScalar(base * 2.4); rays.rotation.z = t * 0.25; rays.material.opacity = 0.32 * sm(0, 0.15, tt) * (0.8 + 0.2 * Math.sin(t * 3));
      tRing.scale.setScalar(base * (0.3 + tt * 3.2)); tRing.material.opacity = clamp(1 - tt * 2.2, 0, 1); }
    // grading
    const gu = grade.uniforms; gu.T.value = t;
    const cutFlash = (c0) => sm(c0 - 0.04, c0, t) * (1 - sm(c0, c0 + 0.12, t));
    gu.flash.value = Math.max(cutFlash(CUES.cut1) * 0.85, cutFlash(CUES.cut3) * 0.5, sm(CUES.title - 0.04, CUES.title, t) * (1 - sm(CUES.title, CUES.title + 0.16, t)) * 0.55, bf * 0.12);
    gu.fade.value = 1 - sm(0, 0.45, t);
    gu.ca.value = 0.0015 + gu.flash.value * 0.012 + (s === 4 ? 0.002 : 0);
    gu.vig.value = s === 4 && t > CUES.title ? 0.75 : 0.55;
    bokeh.enabled = !realtime && (s === 1 || s === 3);
    if (bokeh.enabled) { bokeh.uniforms.focus.value = C.focus; bokeh.uniforms.aperture.value = C.aperture; bokeh.uniforms.maxblur.value = s === 1 ? 0.014 : 0.008; }
    bloom.strength = s === 4 ? 0.6 : s === 1 ? 0.6 : 0.5;
    return C;
  }
  let W_ = W, H_ = H;
  function render(t) {
    const prevAuto = renderer.autoClear; renderer.autoClear = false;
    const shutter = 1 / 60; renderer.setRenderTarget(rtAccum); renderer.setClearColor(0x000000, 0); renderer.clear();
    for (let k = 0; k < K; k++) {
      const tk = K > 1 ? t - shutter * (k / (K - 1)) : t;
      // never blur across a hard cut
      const tc = shot(tk) !== shot(t) ? t : tk; setTime(tc);
      renderer.setRenderTarget(rtScene); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, cam);
      accMat.uniforms.tex.value = rtScene.texture; accMat.uniforms.w.value = 1 / K; renderer.setRenderTarget(rtAccum); renderer.render(accScene, accCam);
    }
    setTime(t); renderer.setRenderTarget(null); renderer.autoClear = prevAuto;
    composer.render();
  }
  function resize(w, h) { W_ = w; H_ = h; rtScene.setSize(w, h); rtAccum.setSize(w, h); composer.setSize(w, h); grade.uniforms.asp.value = w / h; }
  function dispose() { rtScene.dispose(); rtAccum.dispose(); composer.dispose(); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); disposables.forEach(d => d.dispose()); }
  return { render, resize, dispose, DUR, scene, cam };
}
