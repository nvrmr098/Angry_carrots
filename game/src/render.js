// ===== Angry Carrots: 3D renderer (Three.js) =====
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RINGS, MAX_RING, BIOMES, ET, TT, WEAP, ST, PK } from './data.js';
import { G, padVisible, padCost, padMax, weapon, armyInfo, heroStats, castleStats, lv, onRoad, buildDeco, ROAD_ANG, roadOffset } from './logic.js';

const V = THREE.Vector3, C3 = THREE.Color;
export let renderer, scene, camera;
let sun, hemi, fogMat, cloudIM, guideArrow, ground;
const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpV = new V(), tmpS = new V(), tmpE = new THREE.Euler(), tmpC = new C3();
const UP = new V(0, 1, 0), XAX = new V(1, 0, 0);

/* ---------- geometry helpers ---------- */
const MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0.04, flatShading: true });
const MAT_S = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.02 });
function M(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) { return new THREE.Matrix4().compose(new V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V(sx, sy, sz)); }
function cg(geo, color, m) {
  let g = geo.index ? geo.toNonIndexed() : geo.clone();
  if (m) g.applyMatrix4(m);
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  const c = new C3(color), n = g.attributes.position.count, arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3)); return g;
}
class Mk {
  constructor() { this.g = []; }
  add(geo, col, ...m) { this.g.push(cg(geo, col, M(...m))); return this; }
  geo() { const g = mergeGeometries(this.g); g.computeBoundingSphere(); return g; }
  mesh(mat = MAT, shadow = true) { const m = new THREE.Mesh(this.geo(), mat); m.castShadow = shadow; m.receiveShadow = true; return m; }
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, s = 10) => new THREE.CylinderGeometry(rt, rb, h, s);
const cone = (r, h, s = 10) => new THREE.ConeGeometry(r, h, s);
const sph = (r, d = 1) => new THREE.IcosahedronGeometry(r, d);
const glowMat = (col, opacity = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: opacity < 1, opacity, toneMapped: false });
const emiMat = (col, ei = 1.4) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: ei, roughness: 0.3, flatShading: true });

/* ---------- init ---------- */
export function initRender(canvas) {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  scene = new THREE.Scene();
  scene.background = new C3(0x9ecff0); scene.fog = new THREE.Fog(0x9ecff0, 150, 330);
  camera = new THREE.PerspectiveCamera(40, 1, 1, 600);
  hemi = new THREE.HemisphereLight(0xe2f2ff, 0x56783a, 1.15); scene.add(hemi);
  sun = new THREE.DirectionalLight(0xfff0d6, 2.5); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); const sc = sun.shadow.camera; sc.left = -62; sc.right = 62; sc.top = 62; sc.bottom = -62; sc.near = 1; sc.far = 160;
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05; scene.add(sun); scene.add(sun.target);
  buildGround(); buildDecor(); buildCastle(); buildFog(); buildInstancing(); buildHero();
  guideArrow = new THREE.Mesh(cone(0.9, 2, 4), emiMat(0xffd23a, 1.6)); guideArrow.rotation.x = Math.PI; scene.add(guideArrow);
  resize();
}
export function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < h ? 44 : 34; camera.updateProjectionMatrix();
}

/* ---------- ground ---------- */
function hash(x, z) { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); }
function vnoise(x, z) { const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi; const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const a = hash(xi, zi), b = hash(xi + 1, zi), c = hash(xi, zi + 1), d = hash(xi + 1, zi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
function biomeAt(r) { for (let k = 1; k <= MAX_RING; k++) if (r < RINGS[k]) return k; return MAX_RING; }
function buildGround() {
  const N = 230, S = 470, geo = new THREE.PlaneGeometry(S, S, N, N); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, cols = new Float32Array(pos.count * 3);
  const ca = new C3(), cb = new C3(), cc = new C3(), road = new C3(0xc9a26b), roadE = new C3(0xa8824f), stone = new C3(0xbdb5a6), stone2 = new C3(0xa59d8f);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), r = Math.hypot(x, z);
    const k = biomeAt(r), B = BIOMES[k];
    const n = vnoise(x * 0.09, z * 0.09) * 0.65 + vnoise(x * 0.35, z * 0.35) * 0.35;
    ca.set(B.c1); cb.set(B.c2); ca.lerp(cb, n);
    // blend to the next biome near ring boundaries
    if (k < MAX_RING) { const edge = RINGS[k] - r; if (edge < 5) { cc.set(BIOMES[k + 1].c1).lerp(new C3(BIOMES[k + 1].c2), n); ca.lerp(cc, (1 - edge / 5) * 0.5); } }
    if (k > 1) { const edge = r - RINGS[k - 1]; if (edge < 5) { cc.set(BIOMES[k - 1].c1).lerp(new C3(BIOMES[k - 1].c2), n); ca.lerp(cc, (1 - edge / 5) * 0.5); } }
    if (r < 15) { ca.copy(stone).lerp(stone2, (Math.floor(x / 2.2) + Math.floor(z / 2.2)) & 1 ? 0.15 : 0.85 * n); if (r > 14) ca.multiplyScalar(0.85); }
    else if (onRoad(x, z, 3.3)) { ca.copy(onRoad(x, z, 2.5) ? road : roadE).lerp(roadE, n * 0.4); }
    let y = 0; if (r > 160) { y = (r - 160) * 0.35 * (0.5 + vnoise(x * 0.05, z * 0.05)); ca.multiplyScalar(0.85); }
    pos.setY(i, y);
    cols[i * 3] = ca.r; cols[i * 3 + 1] = ca.g; cols[i * 3 + 2] = ca.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3)); geo.computeVertexNormals();
  ground = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 })); ground.receiveShadow = true; scene.add(ground);
}

/* ---------- decorations ---------- */
const DECO = {
  tree: () => new Mk().add(cyl(0.35, 0.5, 2.4, 6), 0x6b4423, 0, 1.2).add(sph(2, 0), 0x3f8f2a, 0, 3.6).add(sph(1.5, 0), 0x56ad36, 0.6, 4.4, 0.4).add(sph(1.1, 0), 0x6cc244, -0.6, 4.9, -0.3),
  bush: () => new Mk().add(sph(1.1, 0), 0x4f9e32, 0, 0.7).add(sph(0.8, 0), 0x63b740, 0.7, 0.6, 0.3),
  flowers: () => new Mk().add(sph(0.35, 0), 0xffe25a, 0, 0.3).add(sph(0.3, 0), 0xff7ab8, 0.8, 0.3, 0.4).add(sph(0.3, 0), 0xffffff, -0.6, 0.3, 0.5).add(sph(0.3, 0), 0x8fd0ff, 0.2, 0.3, -0.7),
  pine: () => new Mk().add(cyl(0.3, 0.4, 1.6, 6), 0x5a3a1e, 0, 0.8).add(cone(2, 3, 7), 0x2c6b3a, 0, 2.6).add(cone(1.6, 2.6, 7), 0x347a43, 0, 3.9).add(cone(1.1, 2.2, 7), 0x3d8a4c, 0, 5),
  mushroom: () => new Mk().add(cyl(0.3, 0.35, 1, 8), 0xf4ead2, 0, 0.5).add(sph(0.9, 1), 0xe0413a, 0, 1.1, 0, 0, 0, 0, 1, 0.55, 1).add(sph(0.15, 0), 0xffffff, 0.4, 1.45, 0.3).add(sph(0.15, 0), 0xffffff, -0.3, 1.5, -0.2),
  wheat: () => { const m = new Mk(); for (let i = 0; i < 7; i++) { const a = i * 0.9, r = 0.5 + (i % 3) * 0.3; m.add(cyl(0.06, 0.06, 1.6, 4), 0xd8b44a, Math.cos(a) * r, 0.8, Math.sin(a) * r).add(sph(0.18, 0), 0xe9c55a, Math.cos(a) * r, 1.7, Math.sin(a) * r, 0, 0, 0, 1, 2, 1); } return m; },
  hay: () => new Mk().add(cyl(1.1, 1.1, 1.4, 12), 0xe2c25e, 0, 1.1, 0, Math.PI / 2).add(cyl(1.12, 1.12, 0.15, 12), 0xb8953e, 0, 1.1, 0.4, Math.PI / 2),
  cactus: () => new Mk().add(cyl(0.45, 0.5, 3, 8), 0x4f9a3a, 0, 1.5).add(cyl(0.3, 0.3, 1.4, 8), 0x4f9a3a, 0.8, 2, 0).add(cyl(0.3, 0.3, 0.8, 8), 0x4f9a3a, 0.5, 1.4, 0, 0, 0, Math.PI / 2).add(sph(0.25, 0), 0xff6aa0, 0, 3.05),
  rock: () => new Mk().add(new THREE.DodecahedronGeometry(1.2, 0), 0x8d8a83, 0, 0.6, 0, 0.3, 0.5, 0, 1, 0.7, 1).add(new THREE.DodecahedronGeometry(0.7, 0), 0xa3a098, 0.9, 0.35, 0.4),
  bones: () => new Mk().add(cyl(0.12, 0.12, 1.6, 5), 0xf2ead8, 0, 0.2, 0, 0, 0.4, Math.PI / 2).add(sph(0.45, 0), 0xf2ead8, 0.9, 0.35, 0.3),
  snowpine: () => new Mk().add(cyl(0.3, 0.4, 1.4, 6), 0x5a3a1e, 0, 0.7).add(cone(2, 3, 7), 0x2a5e44, 0, 2.4).add(cone(1.5, 2.4, 7), 0x2f6a4c, 0, 3.7).add(cone(0.9, 1.4, 7), 0xffffff, 0, 4.7).add(cone(1.7, 0.6, 7), 0xffffff, 0, 3.0),
  iceRock: () => new Mk().add(new THREE.OctahedronGeometry(1.2, 0), 0xbfe8ff, 0, 1.1, 0, 0.2, 0.4, 0, 1, 1.6, 1).add(new THREE.OctahedronGeometry(0.7, 0), 0x9fd8ff, 0.9, 0.6, 0.3),
  deadtree: () => new Mk().add(cyl(0.3, 0.5, 3.4, 6), 0x4a3a2a, 0, 1.7, 0, 0.1).add(cyl(0.15, 0.2, 1.8, 5), 0x4a3a2a, 0.7, 2.8, 0, 0, 0, -0.9).add(cyl(0.12, 0.16, 1.4, 5), 0x4a3a2a, -0.5, 3, 0.2, 0, 0, 0.8),
  crystal: () => new Mk().add(new THREE.OctahedronGeometry(0.8, 0), 0xb58aff, 0, 1.6, 0, 0, 0, 0, 0.8, 2.2, 0.8).add(new THREE.OctahedronGeometry(0.5, 0), 0x8ae0ff, 0.8, 0.9, 0.3, 0.3, 0, 0.4, 0.8, 1.8, 0.8).add(new THREE.DodecahedronGeometry(0.8, 0), 0x55527a, 0, 0.3),
  lavaRock: () => new Mk().add(new THREE.DodecahedronGeometry(1.3, 0), 0x3a2b28, 0, 0.7, 0, 0, 0.6, 0, 1, 0.8, 1).add(sph(0.5, 0), 0xff5a1a, 1, 0.25, 0.6, 0, 0, 0, 1.3, 0.3, 1.3),
  mountain: () => new Mk().add(cone(14, 22, 6), 0x6f6a62, 0, 9).add(cone(6, 8, 6), 0xf4f6f8, 0, 18.2),
};
function buildDecor() {
  const list = buildDeco(); const by = {};
  for (const d of list) (by[d.k] = by[d.k] || []).push(d);
  for (let i = 0; i < 46; i++) { const a = i / 46 * Math.PI * 2 + Math.sin(i) * 0.05, r = 190 + (i % 3) * 14; (by.mountain = by.mountain || []).push({ x: Math.cos(a) * r, z: Math.sin(a) * r, s: 0.8 + (i * 37 % 10) / 15, rot: i }); }
  for (const k in by) {
    if (!DECO[k]) continue;
    const geo = DECO[k]().geo(), arr = by[k];
    const im = new THREE.InstancedMesh(geo, k === 'mushroom' || k === 'flowers' ? MAT_S : MAT, arr.length); im.castShadow = k !== 'flowers' && k !== 'mountain'; im.receiveShadow = true;
    arr.forEach((d, i) => { const y = Math.hypot(d.x, d.z) > 160 ? (Math.hypot(d.x, d.z) - 160) * 0.3 : 0; im.setMatrixAt(i, M(d.x, y, d.z, 0, d.rot, 0, d.s)); });
    scene.add(im);
  }
}

/* ---------- castle ---------- */
let castleGroup, castleFlags = [];
export function buildCastle() {
  if (castleGroup) scene.remove(castleGroup);
  castleGroup = new THREE.Group(); castleFlags = [];
  const lvl = G.pads.length ? lv('castle') : 0;
  const stone = 0xb7b2a8, dark = 0x8f8a80, roof = lvl >= 7 ? 0xe2b33a : 0x2f62d0, trim = lvl >= 4 ? 0xe2b33a : 0x9a958b;
  const m = new Mk();
  m.add(cyl(11, 11.5, 1, 24), dark, 0, 0.5);
  // walls (square)
  const W = 15, H = 5 + lvl * 0.25;
  for (const [x, z, ry] of [[0, -W / 2, 0], [0, W / 2, 0], [-W / 2, 0, Math.PI / 2], [W / 2, 0, Math.PI / 2]]) {
    m.add(box(W, H, 1.4), stone, x, H / 2 + 1, z, 0, ry);
    for (let i = -3; i <= 3; i++) m.add(box(1, 1, 1.5), stone, x + (ry ? 0 : i * 2.1), H + 1.5, z + (ry ? i * 2.1 : 0), 0, ry);
  }
  m.add(box(3.4, 3.6, 0.4), 0x4a3220, 0, 2.8, W / 2 + 0.6); // gate
  m.add(box(3.8, 0.5, 0.5), trim, 0, 4.8, W / 2 + 0.7);
  // keep
  const KH = 11 + lvl * 0.6;
  m.add(box(7, KH, 7), stone, 0, KH / 2 + 1).add(cone(5.6, 5, 4), roof, 0, KH + 3.5, 0, 0, Math.PI / 4);
  for (const [x, z] of [[-1.8, 3.55], [1.8, 3.55]]) m.add(box(0.8, 1.4, 0.2), 0xffd77a, x, KH - 2, z);
  m.add(box(7.3, 0.4, 7.3), trim, 0, KH + 1);
  // corner towers
  for (const [x, z] of [[-W / 2, -W / 2], [W / 2, -W / 2], [-W / 2, W / 2], [W / 2, W / 2]]) {
    const th = H + 4 + lvl * 0.3;
    m.add(cyl(2.1, 2.4, th, 12), stone, x, th / 2 + 1, z).add(cyl(2.4, 2.4, 0.6, 12), trim, x, th + 1.2, z).add(cone(2.8, 4, 12), roof, x, th + 3.4, z);
    const flag = new THREE.Mesh(box(0.08, 1.2, 1.8), new THREE.MeshStandardMaterial({ color: 0x2f62d0, roughness: 0.6 }));
    flag.position.set(x, th + 6.2, z + 0.9); const pole = new THREE.Mesh(cyl(0.06, 0.06, 2.6, 4), MAT); pole.position.set(x, th + 5.6, z);
    castleGroup.add(flag); castleGroup.add(pole); castleFlags.push(flag);
  }
  const mesh = m.mesh(); castleGroup.add(mesh);
  // banners
  const ban = new Mk(); for (const x of [-4, 4]) ban.add(box(1.6, 3.2, 0.1), 0x2f62d0, x, H - 0.5, W / 2 + 0.75).add(box(1.6, 0.3, 0.12), 0xffd23a, x, H + 1, W / 2 + 0.76);
  castleGroup.add(ban.mesh());
  // window glow (night)
  castleWin = new THREE.Mesh(box(0.9, 1.5, 0.2), emiMat(0xffc860, 0.2)); castleWin.position.set(0, KH - 2, 3.6); castleGroup.add(castleWin);
  scene.add(castleGroup);
}
let castleWin;

/* ---------- fog of war + clouds ---------- */
function buildFog() {
  fogMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false,
    uniforms: { R: { value: RINGS[1] }, T: { value: 0 }, night: { value: 0 } },
    vertexShader: 'varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform float R; uniform float T; uniform float night; varying vec2 vP;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
      void main(){ float d=length(vP); float nn=n(vP*0.05+vec2(T*0.03,T*0.02))*0.6+n(vP*0.13-vec2(T*0.05,0.))*0.4;
        float a=smoothstep(R+1.0+nn*6.0,R+14.0+nn*8.0,d); vec3 c=mix(vec3(0.62,0.70,0.84),vec3(0.06,0.08,0.16),night); c=mix(c,c*0.75,nn);
        gl_FragColor=vec4(c,a*0.94); }`,
  });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), fogMat); p.rotation.x = -Math.PI / 2; p.position.y = 9; p.renderOrder = 5; scene.add(p);
  // cloud puffs along frontier
  cloudIM = new THREE.InstancedMesh(sph(1, 1), new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 1, flatShading: true }), 90); cloudIM.castShadow = false; scene.add(cloudIM);
}
let fogR = RINGS[1];
function updateClouds(t) {
  for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 2 + t * 0.004, r = fogR + 6 + Math.sin(i * 7.3) * 3; const s = 3 + Math.abs(Math.sin(i * 3.1)) * 3 + Math.sin(t * 0.5 + i) * 0.3;
    cloudIM.setMatrixAt(i, M(Math.cos(a) * r, 3 + Math.abs(Math.sin(i * 1.7)) * 4, Math.sin(a) * r, 0, i, 0, s, s * 0.6, s)); }
  cloudIM.instanceMatrix.needsUpdate = true;
}

/* ---------- carrots & instanced systems ---------- */
const MAXE = 320;
let IM = {};
function carrotBodyGeo() {
  const pts = [[0, 0], [0.18, 0.1], [0.42, 0.55], [0.6, 1.15], [0.66, 1.6], [0.56, 1.92], [0.32, 2.06], [0, 2.1]].map(p => new THREE.Vector2(p[0], p[1]));
  const g = new THREE.LatheGeometry(pts, 14); g.translate(0, 0.35, 0);
  const m = new Mk(); m.g.push(cg(g, 0xffffff));
  for (const y of [0.95, 1.35]) m.add(new THREE.TorusGeometry(0.58 - (1.4 - y) * 0.3, 0.035, 4, 14), 0xbbbbbb, 0, y, 0, Math.PI / 2);
  return m.geo();
}
function carrotFaceGeo() {
  const m = new Mk();
  for (const s of [-1, 1]) {
    m.add(sph(0.19, 1), 0xffffff, 0.5, 1.72, s * 0.24).add(sph(0.09, 1), 0x111111, 0.66, 1.7, s * 0.22).add(sph(0.03, 0), 0xffffff, 0.72, 1.75, s * 0.2);
    m.add(box(0.08, 0.08, 0.36), 0x3a1200, 0.62, 1.98, s * 0.25, s * 0.5, 0, 0);
  }
  m.add(box(0.06, 0.07, 0.3), 0x3a1200, 0.62, 1.38, 0, 0, 0, 0);
  m.add(box(0.06, 0.06, 0.1), 0x3a1200, 0.6, 1.42, 0.17, 0, 0, 0).add(box(0.06, 0.06, 0.1), 0x3a1200, 0.6, 1.42, -0.17, 0, 0, 0);
  for (let i = -1; i <= 1; i++) m.add(cone(0.16, 0.95, 5), i === 0 ? 0x4cb02e : 0x3e9a28, 0, 2.75, i * 0.18, i * 0.45, 0, i * 0.2);
  return m.geo();
}
function makeIM(geo, mat, n, shadow = true) { const im = new THREE.InstancedMesh(geo, mat, n); im.count = 0; im.castShadow = shadow; im.frustumCulled = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(im); return im; }
function buildInstancing() {
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55 });
  IM.body = makeIM(carrotBodyGeo(), bodyMat, MAXE); IM.body.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MAXE * 3), 3);
  IM.face = makeIM(carrotFaceGeo(), MAT_S, MAXE, false);
  IM.leg = makeIM(new Mk().add(new THREE.CapsuleGeometry(0.1, 0.35, 2, 6), 0x8a3a0a, 0, -0.25, 0).geo(), MAT_S, MAXE * 2);
  IM.helmet = makeIM(new Mk().add(sph(0.62, 1), 0x8f9aa8, 0, 0, 0, 0, 0, 0, 1, 0.55, 1).add(cone(0.12, 0.5, 5), 0xd0d6de, 0, 0.45, 0).geo(), new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.6, roughness: 0.35, flatShading: true }), 120);
  IM.shield = makeIM(new Mk().add(sph(0.7, 1), 0xb8894a, 0, 0, 0, 0, 0, 0, 0.35, 1, 0.85).add(sph(0.1, 0), 0x6a4a1e, 0.22, 0.25, 0.2).add(sph(0.1, 0), 0x6a4a1e, 0.22, -0.2, -0.25).geo(), MAT, 120);
  IM.rotor = makeIM(new Mk().add(cyl(0.05, 0.05, 0.5, 4), 0x555555, 0, 0.25, 0).add(box(2.6, 0.06, 0.28), 0x5cc23a, 0, 0.52, 0).add(box(0.28, 0.06, 2.6), 0x5cc23a, 0, 0.52, 0).geo(), MAT, 120, false);
  IM.crown = makeIM((() => { const m = new Mk(); m.add(cyl(0.55, 0.5, 0.35, 10), 0xffd23a, 0, 0, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; m.add(cone(0.14, 0.45, 4), 0xffd23a, Math.cos(a) * 0.5, 0.35, Math.sin(a) * 0.5); } m.add(sph(0.12, 0), 0xe02020, 0.52, 0.05, 0); return m.geo(); })(), new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.8, roughness: 0.25, flatShading: true }), 20);
  IM.bomb = makeIM(new Mk().add(sph(0.45, 1), 0x222222, 0, 0, 0).add(cyl(0.04, 0.04, 0.35, 4), 0x8a6a3a, 0, 0.5, 0).geo(), MAT_S, 80);
  IM.mini = makeIM(carrotBodyGeo(), bodyMat, 160); IM.mini.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(160 * 3), 3);
  // HP bars
  const barGeo = new THREE.PlaneGeometry(1, 1);
  IM.barBg = makeIM(barGeo, new THREE.MeshBasicMaterial({ color: 0x111111, transparent: true, opacity: 0.75, depthWrite: false, toneMapped: false }), 400, false); IM.barBg.renderOrder = 8;
  IM.barFg = makeIM(barGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, depthWrite: false, toneMapped: false }), 400, false); IM.barFg.renderOrder = 9;
  IM.barFg.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(400 * 3), 3);
  // coins
  IM.coin = makeIM(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 14).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xffc83a, metalness: 0.85, roughness: 0.25, emissive: 0x5a3a00, emissiveIntensity: 0.6 }), 500);
  // projectiles
  IM.arrow = makeIM(new Mk().add(cyl(0.05, 0.05, 1.5, 4), 0xc9a66b, 0, 0, 0, 0, 0, Math.PI / 2).add(cone(0.12, 0.3, 4), 0xcccccc, 0.85, 0, 0, 0, 0, -Math.PI / 2).add(box(0.3, 0.02, 0.22), 0xffffff, -0.65, 0, 0).geo(), MAT, 400, false);
  IM.orb = makeIM(sph(1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), 600, false);
  IM.orb.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(600 * 3), 3);
  IM.shell = makeIM(sph(1, 1), new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.4, metalness: 0.5 }), 80);
  IM.rocket = makeIM(new Mk().add(cyl(0.18, 0.18, 1.2, 8), 0xdddddd, 0, 0, 0, 0, 0, Math.PI / 2).add(cone(0.18, 0.4, 8), 0xe03a2a, 0.8, 0, 0, 0, 0, -Math.PI / 2).add(box(0.3, 0.4, 0.04), 0xe03a2a, -0.5, 0, 0).add(box(0.3, 0.04, 0.4), 0xe03a2a, -0.5, 0, 0).geo(), MAT, 120, false);
  IM.seed = makeIM(sph(0.28, 1), new THREE.MeshStandardMaterial({ color: 0x7ad04a, emissive: 0x2a6a10, roughness: 0.4 }), 120, false);
  // particles
  IM.part = makeIM(box(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), 900, false);
  IM.part.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(900 * 3), 3);
  // rings (shockwaves)
  for (let i = 0; i < 24; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); r.visible = false; scene.add(r); ringPool.push({ m: r, life: 0 }); }
  for (let i = 0; i < 40; i++) { const b = new THREE.Mesh(cyl(1, 1, 1, 6).translate(0, 0.5, 0).rotateZ(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 1, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, fog: false })); b.visible = false; scene.add(b); beamPool.push({ m: b, life: 0 }); }
}
const ringPool = [], beamPool = [];

/* ---------- hero ---------- */
let heroG, heroLegs = [], heroAim, heroWeaponKey = '', heroMountKey = '', heroBody;
function buildHero() { heroG = new THREE.Group(); scene.add(heroG); rebuildHero(); }
function mountColors(st) {
  if (st >= 10) return { body: 0xf6d77a, mane: 0xffffff, legs: 0xf0c860, horn: true, armor: 0 };
  if (st >= 7) return { body: 0x5a3a22, mane: 0x2a1a0e, legs: 0x4a2e1a, armor: 0x9aa4b2 };
  if (st >= 4) return { body: 0xf2efe8, mane: 0xd8d2c4, legs: 0xe6e0d4 };
  return { body: 0x8b5a2b, mane: 0x2a1608, legs: 0x6b4423 };
}
function weaponGeo(tier) {
  const m = new Mk();
  switch (tier) {
    case 0: m.add(new THREE.TorusGeometry(0.9, 0.07, 4, 12, Math.PI), 0x7a4a1a, 0.2, 0, 0, Math.PI / 2, 0, -Math.PI / 2).add(cyl(0.015, 0.015, 1.8, 3), 0xeeeeee, 0.2, 0, 0, Math.PI / 2); break;
    case 1: m.add(box(1.4, 0.15, 0.15), 0x6a3a12, 0.5).add(box(0.1, 0.1, 1.4), 0x444444, 1.1).add(box(0.4, 0.25, 0.12), 0x6a3a12, -0.1, -0.15); break;
    case 2: m.add(cyl(0.07, 0.07, 2.2, 6), 0x333333, 0.9, 0.05, 0, 0, 0, Math.PI / 2).add(box(1.1, 0.2, 0.16), 0x6a3a12, -0.1); break;
    case 3: for (const s of [-0.35, 0.35]) m.add(box(0.7, 0.14, 0.12), 0x333333, 0.5, 0, s).add(box(0.18, 0.35, 0.12), 0x6a3a12, 0.15, -0.18, s); break;
    case 4: m.add(cyl(0.08, 0.08, 1.5, 6), 0x2a2a2a, 0.8, 0.05, 0.08, 0, 0, Math.PI / 2).add(cyl(0.08, 0.08, 1.5, 6), 0x2a2a2a, 0.8, 0.05, -0.08, 0, 0, Math.PI / 2).add(box(1, 0.24, 0.3), 0x7a4a1a, -0.1); break;
    case 5: { for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; m.add(cyl(0.05, 0.05, 1.6, 5), 0x3a3a3a, 0.9, Math.cos(a) * 0.16, Math.sin(a) * 0.16, 0, 0, Math.PI / 2); } m.add(cyl(0.3, 0.3, 0.8, 10), 0x555c66, 0, 0, 0, 0, 0, Math.PI / 2).add(box(0.4, 0.4, 0.4), 0xd0a03a, -0.3, -0.35); break; }
    case 6: m.add(cyl(0.28, 0.28, 2.2, 10), 0x4a6a3a, 0.4, 0, 0, 0, 0, Math.PI / 2).add(cyl(0.32, 0.32, 0.2, 10), 0x2a3a22, 1.5, 0, 0, 0, 0, Math.PI / 2).add(cone(0.15, 0.4, 6), 0xe03a2a, 1.6, 0, 0, 0, 0, -Math.PI / 2); break;
    default: m.add(box(1.8, 0.3, 0.3), 0xeaf6ff, 0.6).add(cyl(0.12, 0.12, 0.6, 8), 0x5ff6ff, 1.6, 0, 0, 0, 0, Math.PI / 2).add(box(0.6, 0.15, 0.35), 0x5ff6ff, 0.4, 0.2);
  }
  return m.geo();
}
function rebuildHero() {
  while (heroG.children.length) heroG.remove(heroG.children[0]);
  heroLegs = [];
  const st = G.pads.length ? lv('stable') : 0, c = mountColors(st);
  const horse = new Mk();
  horse.add(new THREE.CapsuleGeometry(0.85, 2.2, 4, 10), c.body, 0, 2.2, 0, 0, 0, Math.PI / 2);
  horse.add(box(0.7, 1.6, 0.75), c.body, 1.5, 3.2, 0, 0, 0, -0.5).add(box(1.3, 0.6, 0.6), c.body, 2.2, 3.9, 0, 0, 0, -0.25);
  horse.add(box(0.25, 1.5, 0.2), c.mane, 1.25, 3.4, 0, 0, 0, -0.5).add(box(0.25, 0.9, 0.25), c.mane, -1.8, 2.1, 0, 0, 0, 0.5);
  horse.add(sph(0.08, 0), 0x111111, 2.4, 4.05, 0.28).add(sph(0.08, 0), 0x111111, 2.4, 4.05, -0.28);
  horse.add(box(0.15, 0.35, 0.12), c.mane, 1.9, 4.3, 0.18).add(box(0.15, 0.35, 0.12), c.mane, 1.9, 4.3, -0.18);
  if (c.horn) horse.add(cone(0.12, 0.9, 6), 0xffffff, 2.45, 4.5, 0, 0, 0, -0.6);
  if (c.armor) horse.add(box(1.8, 1, 1.85), c.armor, 0.1, 2.5, 0).add(box(0.7, 0.5, 0.65), c.armor, 2.2, 4.0, 0, 0, 0, -0.25);
  horse.add(box(1.4, 0.3, 1.9), 0x1f47b8, 0, 3.1, 0).add(box(1.4, 0.08, 1.95), 0xffd23a, 0, 2.97, 0);
  // rider
  horse.add(box(0.7, 1.2, 0.8), 0x2f5fcf, 0, 3.9, 0).add(box(0.25, 1.1, 1.0), 0x16388f, -0.45, 3.8, 0);
  horse.add(sph(0.38, 1), 0xf0c8a0, 0.05, 4.8, 0).add(sph(0.42, 1), 0xc8ccd4, 0, 4.95, 0, 0, 0, 0, 1, 0.7, 1).add(box(0.5, 0.25, 0.12), 0x2f62d0, -0.2, 5.35, 0, 0, 0, 0.4);
  horse.add(box(0.3, 0.8, 0.25), 0x2f5fcf, 0.1, 3.2, 0.45).add(box(0.3, 0.8, 0.25), 0x2f5fcf, 0.1, 3.2, -0.45);
  heroBody = horse.mesh(); heroG.add(heroBody);
  const legGeo = new Mk().add(cyl(0.16, 0.13, 1.7, 6), c.legs, 0, -0.85, 0).add(cyl(0.18, 0.18, 0.2, 6), 0x2a1a0e, 0, -1.7, 0).geo();
  for (const [x, z] of [[1.1, 0.4], [1.1, -0.4], [-1.1, 0.4], [-1.1, -0.4]]) { const p = new THREE.Group(); p.position.set(x, 1.85, z); const l = new THREE.Mesh(legGeo, MAT); l.castShadow = true; p.add(l); heroG.add(p); heroLegs.push(p); }
  heroAim = new THREE.Group(); heroAim.position.set(0.2, 4.15, 0); heroG.add(heroAim);
  heroWeaponKey = ''; heroMountKey = 'm' + st;
}
function syncHeroWeapon() {
  const W = weapon(); const key = 'w' + W.tier;
  if (key !== heroWeaponKey) { heroWeaponKey = key; while (heroAim.children.length) heroAim.remove(heroAim.children[0]); const wm = new THREE.Mesh(weaponGeo(W.tier), W.tier === 7 ? MAT_S : MAT); wm.castShadow = true; heroAim.add(wm); }
}

/* ---------- soldiers ---------- */
const soldierMeshes = []; let soldierKey = '';
function soldierGeo(tier) {
  const T = ST[tier], m = new Mk();
  m.add(new THREE.CapsuleGeometry(0.42, 0.7, 3, 8), T.col, 0, 1.05, 0).add(box(0.9, 0.18, 0.9), 0x5a3a1a, 0, 0.85, 0);
  m.add(sph(0.34, 1), 0xf0c8a0, 0, 1.95, 0);
  if (tier === 2) m.add(sph(0.4, 1), 0xb8c0cc, 0, 2.05, 0, 0, 0, 0, 1, 0.9, 1).add(box(0.1, 0.9, 0.7), 0x8a9ab0, 0.3, 1.2, 0.5).add(box(1.2, 0.08, 0.08), 0xdddddd, 0.7, 1.3, -0.4);
  else if (tier === 0) m.add(cone(0.4, 0.45, 8), 0x9aa4b2, 0, 2.3, 0).add(cyl(0.04, 0.04, 2.6, 4), 0x7a4a1a, 0.4, 1.6, -0.4, 0, 0, -0.3).add(cone(0.1, 0.35, 4), 0xdddddd, 0.82, 2.8, -0.4, 0, 0, -0.3);
  else if (tier === 1) m.add(cone(0.42, 0.5, 8), 0x2e6a3a, 0, 2.3, 0).add(new THREE.TorusGeometry(0.55, 0.05, 3, 8, Math.PI), 0x7a4a1a, 0.5, 1.4, -0.3, Math.PI / 2, 0, -Math.PI / 2);
  else if (tier === 3) m.add(cyl(0.45, 0.45, 0.12, 10), 0x2a2a2a, 0, 2.2, 0).add(cyl(0.3, 0.3, 0.3, 10), 0x2a2a2a, 0, 2.35, 0).add(cyl(0.05, 0.05, 1.8, 5), 0x333333, 0.6, 1.4, -0.35, 0, 0, Math.PI / 2);
  else m.add(sph(0.38, 1), 0x3a4a3a, 0, 2.1, 0, 0, 0, 0, 1, 0.7, 1).add(box(1.6, 0.14, 0.14), 0x222222, 0.7, 1.4, -0.35);
  return m.geo();
}
function syncSoldiers(t) {
  const A = armyInfo(); const key = A.tier + ':' + G.soldiers.length;
  if (key !== soldierKey) { soldierKey = key; for (const s of soldierMeshes) scene.remove(s); soldierMeshes.length = 0; const geo = soldierGeo(A.tier); for (let i = 0; i < G.soldiers.length; i++) { const m = new THREE.Mesh(geo, MAT); m.castShadow = true; scene.add(m); soldierMeshes.push(m); } }
  G.soldiers.forEach((s, i) => { const m = soldierMeshes[i]; if (!m) return; m.visible = !s.dead; if (s.dead) return; const bob = s.moving ? Math.abs(Math.sin(s.anim * 12)) * 0.25 : 0; m.position.set(s.x, bob, s.z); m.scale.setScalar(1.3); m.rotation.set(0, -s.face, s.moving ? Math.sin(s.anim * 12) * 0.08 : (s.atk > 0 ? -0.25 : 0)); });
}

/* ---------- pads & buildings ---------- */
const padViews = new Map();
function padCanvasDraw(pv, p) {
  const c = pv.canvas, g = c.getContext('2d'), S = c.width; g.clearRect(0, 0, S, S);
  const max = p.l >= padMax(p), cost = padCost(p), afford = G.S.coins >= cost - p.paid && !max;
  const r = 22, pad = 10;
  g.beginPath(); g.roundRect(pad, pad, S - pad * 2, S - pad * 2, r);
  g.fillStyle = max ? 'rgba(80,60,10,.55)' : afford ? 'rgba(20,40,10,.62)' : 'rgba(15,18,28,.55)'; g.fill();
  g.lineWidth = 7; g.setLineDash(max ? [] : [26, 16]); g.strokeStyle = max ? '#ffd23a' : afford ? '#a6ff6a' : '#ffffff'; g.stroke(); g.setLineDash([]);
  if (p.paid > 0 && !max) { const f = p.paid / cost; g.fillStyle = 'rgba(255,210,60,.35)'; g.beginPath(); g.roundRect(pad, pad + (S - pad * 2) * (1 - f), S - pad * 2, (S - pad * 2) * f, r); g.fill(); }
  const icon = p.kind === 'tower' ? TT[p.tt].icon : PK[p.kind].icon;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '64px sans-serif'; g.fillText(icon, S / 2, S * 0.36);
  g.font = '900 46px system-ui,sans-serif'; g.lineWidth = 8; g.strokeStyle = 'rgba(0,0,0,.6)';
  const txt = max ? 'MAX' : p.kind === 'king' ? 'FIGHT' : fmt(cost - p.paid);
  g.fillStyle = max ? '#ffd23a' : '#ffffff'; g.strokeText(txt, S / 2 + (max || p.kind === 'king' ? 0 : 18), S * 0.72); g.fillText(txt, S / 2 + (max || p.kind === 'king' ? 0 : 18), S * 0.72);
  if (!max && p.kind !== 'king') { const w = g.measureText(txt).width; const cx = S / 2 + 18 - w / 2 - 26; g.fillStyle = '#ffc83a'; g.beginPath(); g.arc(cx, S * 0.72, 17, 0, 7); g.fill(); g.strokeStyle = '#8a5a05'; g.lineWidth = 3; g.stroke(); }
  if (p.l > 0 && p.kind !== 'expand') { g.font = '800 26px system-ui,sans-serif'; g.fillStyle = '#ffe27a'; g.textAlign = 'left'; g.fillText('Lv' + (p.kind === 'armory' ? p.l + 1 : p.l), pad + 14, pad + 24); }
  pv.tex.needsUpdate = true;
}
export function fmt(n) { n = Math.floor(n); if (n < 10000) return '' + n; if (n < 1e6) return (n / 1e3).toFixed(n < 1e5 ? 1 : 0) + 'K'; return (n / 1e6).toFixed(n < 1e7 ? 2 : 1) + 'M'; }
function getPadView(p) {
  let pv = padViews.get(p.id); if (pv) return pv;
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 192;
  const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const decal = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 6.6), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  decal.rotation.x = -Math.PI / 2; decal.position.set(p.dx, 0.08, p.dz); decal.renderOrder = 2; scene.add(decal);
  pv = { decal, canvas, tex, key: '', bkey: '', build: null, turret: null, extra: null };
  padViews.set(p.id, pv); return pv;
}
function towerModel(p) {
  const T = TT[p.tt], l = p.l, h = 5 + l * 0.35, gold = l >= 10, m = new Mk();
  const stone = l >= 7 ? 0xc9c4b8 : 0xb3ada2, trim = l >= 4 ? 0xe2b33a : 0x8f8a80;
  m.add(cyl(2.1, 2.6, h, 12), stone, 0, h / 2).add(cyl(2.45, 2.45, 0.5, 12), trim, 0, h + 0.1);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; m.add(box(0.7, 0.8, 0.7), stone, Math.cos(a) * 2.1, h + 0.75, Math.sin(a) * 2.1, 0, -a); }
  m.add(box(0.25, 0.9, 0.6), 0x2a2a2a, 0, h * 0.6, 2.15).add(box(0.25, 0.9, 0.6), 0x2a2a2a, 0, h * 0.35, -2.15, 0, Math.PI);
  if (l >= 4) m.add(box(0.12, 2.2, 1.4), T.col, 2.5, h * 0.62, 0).add(box(0.14, 0.2, 1.45), 0xffd23a, 2.52, h * 0.62 + 1.1, 0);
  if (l >= 7) m.add(cyl(2.7, 2.9, 0.7, 12), trim, 0, 0.35).add(box(0.12, 2.2, 1.4), T.col, -2.5, h * 0.62, 0);
  const base = m.mesh();
  const tur = new THREE.Group(); tur.position.y = h + 0.8; const tm = new Mk(); let glow = null;
  const accent = gold ? 0xffd23a : T.col;
  switch (p.tt) {
    case 'archer': tm.add(cyl(1.7, 1.7, 0.3, 10), 0x7a5a32, 0, 0.1).add(box(2.2, 0.25, 0.25), 0x6a3a12, 0.4, 0.8).add(new THREE.TorusGeometry(1, 0.08, 4, 10, Math.PI), 0x6a3a12, 1.1, 0.8, 0, Math.PI / 2, 0, -Math.PI / 2).add(cyl(0.1, 0.1, 2.2, 4), 0x6a3a12, 0, 1.6).add(cone(2.1, 1.8, 8), accent, 0, 3.4); break;
    case 'cannon': tm.add(box(1.8, 0.8, 1.6), 0x6a4a2a, 0, 0.4).add(cyl(0.45, 0.6, 2.6, 10), gold ? 0xd8a82a : 0x2b2f38, 1.1, 1.0, 0, 0, 0, Math.PI / 2 - 0.1).add(cyl(0.55, 0.55, 0.3, 10), 0x1a1a1a, 2.4, 1.1, 0, 0, 0, Math.PI / 2); break;
    case 'frost': glow = new THREE.Mesh(new THREE.OctahedronGeometry(1.2, 0), emiMat(0x7fe4ff, 1.2)); glow.scale.set(1, 1.7, 1); glow.position.y = 2.2; tm.add(cyl(1.2, 1.5, 0.5, 8), 0x8fb8d8, 0, 0.2); break;
    case 'flame': tm.add(cyl(1.4, 0.9, 1, 10), gold ? 0xd8a82a : 0x3a3a3a, 0, 0.5); glow = new THREE.Mesh(cone(1, 2.2, 7), emiMat(0xff6a1a, 2)); glow.position.y = 1.9; break;
    case 'tesla': for (let i = 0; i < 4; i++) tm.add(new THREE.TorusGeometry(0.75 - i * 0.1, 0.12, 5, 12), 0xc87a3a, 0, 0.4 + i * 0.5, 0, Math.PI / 2); tm.add(cyl(0.3, 0.3, 2.4, 8), 0x7a5a3a, 0, 1.2); glow = new THREE.Mesh(sph(0.7, 1), emiMat(0xfff27a, 2)); glow.position.y = 2.8; break;
    case 'mortar': tm.add(cyl(1.5, 1.7, 0.6, 10), 0x5a4a3a, 0, 0.3).add(cyl(0.9, 1.1, 1.8, 10), gold ? 0xd8a82a : 0x3a3a3a, 0.4, 1.3, 0, 0, 0, -0.5); break;
    case 'laser': tm.add(cyl(1.3, 1.5, 0.5, 8), 0xdadfe8, 0, 0.25).add(box(0.4, 1.4, 0.4), 0xdadfe8, 0, 1); glow = new THREE.Mesh(new THREE.OctahedronGeometry(0.9, 0), emiMat(0xff4ab8, 1.8)); glow.scale.set(1.6, 0.8, 0.8); glow.position.set(0.6, 1.9, 0); break;
    case 'missile': tm.add(box(1.6, 1.2, 1.8), gold ? 0xd8a82a : 0x8a94a4, 0.2, 0.8); for (const z of [-0.5, 0, 0.5]) tm.add(cyl(0.22, 0.22, 1.9, 8), 0x3a3f48, 0.6, 1.0, z, 0, 0, Math.PI / 2 - 0.3); break;
  }
  const tmesh = tm.g.length ? tm.mesh() : null; if (tmesh) tur.add(tmesh); if (glow) { glow.castShadow = true; tur.add(glow); }
  const g = new THREE.Group(); g.add(base); g.add(tur); g.position.set(p.x, 0, p.z);
  return { g, tur, glow };
}
function buildingModel(p) {
  const l = p.l, m = new Mk(); let glow = null, spin = null;
  switch (p.kind) {
    case 'mine': {
      m.add(new THREE.DodecahedronGeometry(3.2, 0), 0x8a857c, 0, 1.2, 0, 0, 0.3, 0, 1.3, 0.75, 1.1).add(box(2.4, 2.4, 0.4), 0x1a1612, 0, 1.3, 2.9).add(box(0.35, 2.8, 0.35), 0x6a4423, -1.3, 1.4, 3).add(box(0.35, 2.8, 0.35), 0x6a4423, 1.3, 1.4, 3).add(box(3, 0.35, 0.4), 0x6a4423, 0, 2.8, 3);
      m.add(box(1.4, 0.8, 1), 0x5a4a3a, 2.6, 0.7, 3.4).add(sph(0.6, 0), 0xffc83a, 2.6, 1.2, 3.4, 0, 0, 0, 1, 0.5, 0.8);
      for (let i = 0; i < Math.min(l, 10); i++) { const a = i * 1.7, r = 3.5 + (i % 2) * 0.6; m.add(sph(0.45 + i * 0.03, 0), 0xffc83a, Math.cos(a) * r, 0.3, Math.sin(a) * r * 0.6 - 1); }
      break; }
    case 'armory': m.add(box(6, 3.5, 4.5), 0xb39a7a, 0, 1.75).add(cone(4.6, 2.4, 4), 0xa8322a, 0, 4.7, 0, 0, Math.PI / 4, 0, 1, 1, 0.8).add(box(1.4, 2.2, 0.2), 0x4a3220, 0, 1.1, 2.3).add(box(2.2, 0.3, 0.3), 0x333333, 0, 3.0, 2.4, 0, 0, 0.6).add(box(2.2, 0.3, 0.3), 0x333333, 0, 3.0, 2.4, 0, 0, -0.6);
      if (l >= 10) m.add(box(6.2, 0.3, 4.7), 0xe2b33a, 0, 3.5); if (l >= 25) m.add(cyl(0.9, 1, 4, 8), 0x8f8a80, 3.4, 2, -1.6).add(cone(1.2, 1.6, 8), 0xa8322a, 3.4, 4.8, -1.6); break;
    case 'barracks': m.add(box(7, 3, 4), 0x9a6a3a, 0, 1.5).add(cone(4.8, 2.4, 4), 0x2f62d0, 0, 4.2, 0, 0, Math.PI / 4, 0, 1.05, 1, 0.62).add(box(1.4, 2, 0.2), 0x3a2414, 0, 1, 2.05);
      for (let i = 0; i < Math.min(5, Math.ceil(l / 6)); i++) m.add(cyl(0.06, 0.06, 4, 4), 0x5a3a1a, -3 + i * 1.5, 2, 2.6).add(box(0.05, 0.8, 1.1), 0x2f62d0, -3 + i * 1.5, 3.5, 3.15); break;
    case 'stable': m.add(box(6, 3.6, 4.5), 0xb0402e, 0, 1.8).add(cone(4.4, 2.2, 4), 0x5a3a2a, 0, 4.7, 0, 0, Math.PI / 4, 0, 1, 1, 0.8).add(box(2, 2.4, 0.2), 0xf2efe8, 0, 1.2, 2.3).add(box(2, 0.2, 0.22), 0xb0402e, 0, 1.2, 2.32, 0, 0, 0.8).add(box(2, 0.2, 0.22), 0xb0402e, 0, 1.2, 2.32, 0, 0, -0.8);
      for (let i = 0; i < 5; i++) m.add(box(0.2, 1.2, 0.2), 0x8a6a3a, -3.5 + i * 1.75, 0.6, 3.6); m.add(box(7, 0.15, 0.15), 0x8a6a3a, 0, 1, 3.6); break;
    case 'smith': m.add(box(5, 2.8, 4), 0x8a857c, 0, 1.4).add(box(5.4, 0.4, 4.4), 0x5a3a2a, 0, 3).add(cyl(0.7, 0.8, 3.5, 8), 0x6a655c, 1.6, 4.2, -1).add(box(1, 0.6, 0.6), 0x333333, -1.6, 0.8, 2.6).add(box(0.5, 0.6, 0.4), 0x333333, -1.6, 0.3, 2.6);
      glow = new THREE.Mesh(box(2, 1, 0.3), emiMat(0xff7a1a, 2)); glow.position.set(0.6, 1, 2.05); break;
    case 'shrine': m.add(cyl(2.4, 2.8, 0.8, 8), 0x8f8a80, 0, 0.4).add(cyl(1.6, 2, 0.6, 8), 0xa8a39a, 0, 1.1); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; m.add(box(0.5, 3 + l * 0.15, 0.5), 0x9a958b, Math.cos(a) * 1.8, 2.5, Math.sin(a) * 1.8); }
      spin = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), emiMat(0xb07aff, 1.4 + l * 0.1)); spin.position.y = 4.5 + l * 0.1; spin.scale.set(1, 1.6, 1); break;
  }
  const g = new THREE.Group(); if (m.g.length) g.add(m.mesh()); if (glow) g.add(glow); if (spin) { spin.castShadow = true; g.add(spin); }
  g.position.set(p.x, 0, p.z); g.rotation.y = p.kind === 'mine' ? Math.atan2(p.x, p.z) * 0 : 0;
  return { g, tur: null, glow: glow || spin, spin };
}
function flagModel(p) {
  const g = new THREE.Group(), m = new Mk();
  if (p.kind === 'king') { m.add(box(3, 1, 3), 0x5a2a2a, 0, 0.5).add(box(2.4, 3.4, 0.5), 0xc8302a, 0, 2.6, -1.2).add(box(2.4, 1.2, 2.4), 0xc8302a, 0, 1.6).add(cone(0.5, 1, 4), 0xffd23a, -1, 4.6, -1.2).add(cone(0.5, 1, 4), 0xffd23a, 1, 4.6, -1.2).add(cone(0.5, 1.2, 4), 0xffd23a, 0, 4.8, -1.2); g.add(m.mesh()); g.position.set(p.x, 0, p.z - 5); }
  else { m.add(cyl(0.12, 0.12, 7, 6), 0x7a5a3a, 0, 3.5).add(box(2.6, 1.6, 0.08), 0x2f62d0, 1.35, 6, 0).add(sph(0.25, 0), 0xffd23a, 0, 7.1); g.add(m.mesh()); g.position.set(p.x + 4, 0, p.z - 2); }
  return { g, tur: null };
}
function syncPads(t) {
  for (const p of G.pads) {
    const vis = padVisible(p); let pv = padViews.get(p.id);
    if (!vis && !pv) continue;
    pv = getPadView(p);
    const hasBuild = p.l > 0 || p.kind === 'expand' || p.kind === 'king';
    pv.decal.visible = vis && (p.l < padMax(p) || p.kind !== 'expand');
    // building
    const bkey = vis || p.l > 0 ? p.kind + p.l + (vis ? 'v' : '') : '';
    if (bkey !== pv.bkey) {
      pv.bkey = bkey; if (pv.build) { scene.remove(pv.build.g); pv.build = null; }
      if (hasBuild && (vis || p.l > 0) && !(p.kind === 'expand' && !vis) && !(p.kind === 'king' && !vis)) {
        pv.build = p.kind === 'tower' ? towerModel(p) : (p.kind === 'expand' || p.kind === 'king') ? flagModel(p) : buildingModel(p);
        scene.add(pv.build.g); pv.pop = 1;
      }
    }
    if (pv.build) {
      if (pv.pop > 0) { pv.pop = Math.max(0, pv.pop - 0.05); const s = 1 + Math.sin(pv.pop * Math.PI) * 0.25; pv.build.g.scale.set(s, 1 + Math.sin(pv.pop * Math.PI) * 0.35, s); }
      if (pv.build.tur && p.kind === 'tower') { pv.build.tur.rotation.y = -p.ang; }
      if (pv.build.glow) { const gl = pv.build.glow; if (p.tt === 'flame') gl.scale.setScalar(0.85 + Math.sin(t * 20 + p.id) * 0.1 + (p.fire > 0 ? 0.3 : 0)); else gl.rotation.y = t * 1.5; }
      if (pv.build.spin) pv.build.spin.position.y = 4.5 + p.l * 0.1 + Math.sin(t * 2) * 0.4;
    }
    if (!pv.decal.visible) continue;
    const max = p.l >= padMax(p), cost = padCost(p), afford = G.S.coins >= cost - p.paid;
    const key = p.l + ':' + cost + ':' + (afford ? 1 : 0) + ':' + Math.round(p.paid / Math.max(1, cost) * 20) + ':' + (max ? 1 : 0);
    if (key !== pv.key) { pv.key = key; padCanvasDraw(pv, p); }
    const on = G.curPad === p; const s = on ? 1.12 + Math.sin(t * 10) * 0.03 : (afford && !max ? 1 + Math.sin(t * 4 + p.id) * 0.04 : 1);
    pv.decal.scale.set(s, s, s);
  }
}
export function rebuildAll() {
  for (const [, pv] of padViews) { scene.remove(pv.decal); if (pv.build) scene.remove(pv.build.g); }
  padViews.clear(); soldierKey = ''; heroMountKey = ''; buildCastle(); fogR = RINGS[G.S.ring]; fogMat.uniforms.R.value = fogR; rebuildHero();
}

/* ---------- particles & fx ---------- */
const parts = []; const orbs = [];
function spawnPart(x, y, z, vx, vy, vz, col, size, life, grav = 22) { if (parts.length >= 900) parts.shift(); parts.push({ x, y, z, vx, vy, vz, col: new C3(col), size, life, max: life, grav, rot: Math.random() * 6 }); }
function burst(x, y, z, col, n, sp, size = 0.3, up = 6) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = sp * (0.3 + Math.random() * 0.7); spawnPart(x, y, z, Math.cos(a) * s, up + Math.random() * sp * 0.7, Math.sin(a) * s, col, size * (0.6 + Math.random() * 0.8), 0.4 + Math.random() * 0.5); } }
function confetti(x, y, z, n = 40) { const cols = [0xff4a4a, 0xffd23a, 0x4ad0ff, 0x7aff5a, 0xff7ae0, 0xffffff]; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 4 + Math.random() * 9; spawnPart(x, y, z, Math.cos(a) * s, 10 + Math.random() * 10, Math.sin(a) * s, cols[i % cols.length], 0.35, 1.2 + Math.random() * 0.6, 18); } }
function flash(x, y, z, col, r, life = 0.25) { orbs.push({ x, y, z, col: new C3(col), r, life, max: life }); }
function ringFx(x, z, r, col, life = 0.45, y = 0.3) { const it = ringPool.find(o => o.life <= 0) || ringPool[0]; it.life = life; it.max = life; it.r = r; it.m.material.color.set(col); it.m.position.set(x, y, z); it.m.visible = true; }
function beamFx(x1, y1, z1, x2, y2, z2, col, w, life = 0.09) { const it = beamPool.find(o => o.life <= 0) || beamPool[0]; it.life = life; it.max = life; const m = it.m; m.material.color.set(col); m.position.set(x1, y1, z1); const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1, L = Math.hypot(dx, dy, dz); m.scale.set(L, w, w); m.quaternion.setFromUnitVectors(XAX, tmpV.set(dx / L, dy / L, dz / L)); m.visible = true; }

export function handleEvents(evs) {
  for (const [t, d] of evs) {
    switch (t) {
      case 'kill': burst(d.x, d.y + d.sz, d.z, 0xff8a2a, d.boss ? 50 : 10, d.boss ? 16 : 9, d.boss ? 0.5 : 0.3); burst(d.x, d.y + d.sz * 2.2, d.z, 0x4cb02e, d.boss ? 20 : 4, 7, 0.25); if (d.boss) { flash(d.x, 3, d.z, 0xffb04a, 10, 0.5); ringFx(d.x, d.z, 18, 0xffd23a, 0.8); shake = 0.6; } break;
      case 'hit': burst(d.x, d.y, d.z, d.col, 2, 6, 0.18, 3); break;
      case 'explode': flash(d.x, 1.2, d.z, d.col, d.r * 0.6, d.small ? 0.15 : 0.28); ringFx(d.x, d.z, d.r, d.col, 0.4); burst(d.x, 0.8, d.z, d.col, d.small ? 4 : 12, d.r * 1.6, 0.35); if (!d.small) burst(d.x, 0.8, d.z, 0x555555, 6, d.r, 0.5, 4); break;
      case 'frost': ringFx(d.x, d.z, d.r, 0x9fe8ff, 0.35); burst(d.x, 1.5, d.z, 0xcff4ff, 6, 8, 0.25); break;
      case 'beam': { const ex = d.x1 + Math.cos(d.a) * d.len, ez = d.z1 + Math.sin(d.a) * d.len; beamFx(d.x1, d.y, d.z1, ex, d.y - 1.2, ez, d.col, d.w); break; }
      case 'bolt': { const P = d.pts; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], mx = (a[0] + b[0]) / 2 + (Math.random() - 0.5) * 2, my = (a[1] + b[1]) / 2 + Math.random() * 2, mz = (a[2] + b[2]) / 2 + (Math.random() - 0.5) * 2; beamFx(a[0], a[1], a[2], mx, my, mz, 0xfff27a, 0.18, 0.14); beamFx(mx, my, mz, b[0], b[1], b[2], 0xfff27a, 0.18, 0.14); flash(b[0], b[1], b[2], 0xfff27a, 1, 0.12); } break; }
      case 'heal': ringFx(d.x, d.z, 9, 0xc08aff, 0.6); break;
      case 'levelup': { const p = d.pad; const x = p.kind === 'expand' || p.kind === 'king' ? p.dx : p.x, z = p.kind === 'expand' || p.kind === 'king' ? p.dz : p.z; confetti(x, 4, z, p.kind === 'expand' ? 90 : 45); ringFx(p.dx, p.dz, 7, 0xffd23a, 0.6); flash(p.dx, 1, p.dz, 0xffe27a, 2.2, 0.25);
        if (p.kind === 'stable') rebuildHero(); if (p.kind === 'castle') buildCastle(); break; }
      case 'coin': coinPulse = 0.15; break;
      case 'chest': confetti(d.x, 2, d.z, 30); flash(d.x, 1.5, d.z, 0xffe27a, 3, 0.3); ringFx(d.x, d.z, 6, 0xffd23a, 0.5); break;
      case 'storm': ringFx(d.x, d.z, 20, 0x9fd8ff, 0.7); break;
      case 'castleHurt': shake = Math.max(shake, 0.25); break;
      case 'heroHurt': flash(G.hero.x, 3, G.hero.z, 0xff3a3a, 1.5, 0.12); break;
      case 'heroDown': burst(G.hero.x, 2, G.hero.z, 0xff3a3a, 20, 10); break;
      case 'soldierDown': burst(d.x, 1, d.z, 0x8a9ab0, 8, 6); break;
      case 'expand': expandAnim = 1; break;
      case 'shoot': if (d.k === 'cannon' || d.k === 'rocket' || d.k === 'musket') burst(d.x, 6, d.z, 0xdddddd, 3, 3, 0.45, 3); break;
    }
  }
}
let shake = 0, coinPulse = 0, expandAnim = 0;

/* ---------- per-frame sync ---------- */
let nightV = 0, camX = 0, camZ = 30, titleAng = 0;
const dayBg = new C3(0x9ecff0), nightBg = new C3(0x141c38), dayFog = new C3(0x9ecff0);
function setIM(im, i, x, y, z, ry, s, sy) { tmpQ.setFromEuler(tmpE.set(0, ry, 0)); tmpS.set(s, sy === undefined ? s : sy, s); tmpM.compose(tmpV.set(x, y, z), tmpQ, tmpS); im.setMatrixAt(i, tmpM); }
function setIMq(im, i, x, y, z, q, sx, sy, sz) { tmpS.set(sx, sy, sz); tmpM.compose(tmpV.set(x, y, z), q, tmpS); im.setMatrixAt(i, tmpM); }
const qTmp = new THREE.Quaternion(), dirV = new V();
function qFromDir(dx, dy, dz) { const L = Math.hypot(dx, dy, dz) || 1; return qTmp.setFromUnitVectors(XAX, dirV.set(dx / L, dy / L, dz / L)); }

export function render(dt, t, mode) {
  const h = G.hero;
  // ---- day / night
  const wantNight = (G.raid || (G.raidT < 12 && !G.over)) ? 1 : 0;
  nightV += (wantNight - nightV) * Math.min(1, dt * 0.6);
  sun.intensity = 2.5 - nightV * 1.9; hemi.intensity = 1.15 - nightV * 0.7;
  sun.color.setRGB(1, 0.94 - nightV * 0.2, 0.84 + nightV * 0.1);
  scene.background.copy(dayBg).lerp(nightBg, nightV); scene.fog.color.copy(scene.background);
  fogMat.uniforms.night.value = nightV; fogMat.uniforms.T.value = t;
  if (castleWin) castleWin.material.emissiveIntensity = 0.2 + nightV * 2.5;
  // ---- fog radius anim
  const targetR = RINGS[G.S.ring]; fogR += (targetR - fogR) * Math.min(1, dt * 1.2); fogMat.uniforms.R.value = fogR; updateClouds(t);
  // ---- camera
  const portrait = window.innerWidth < window.innerHeight;
  let fx = h.x, fz = h.z;
  if (mode === 'title') { titleAng += dt * 0.08; fx = Math.cos(titleAng) * 22; fz = Math.sin(titleAng) * 22 + 8; }
  camX += (fx - camX) * Math.min(1, dt * 5); camZ += (fz - camZ) * Math.min(1, dt * 5);
  const dist = portrait ? 1.7 : 1.25; let sx = 0, sz = 0; if (shake > 0) { shake -= dt; sx = (Math.random() - 0.5) * shake * 2; sz = (Math.random() - 0.5) * shake * 2; }
  camera.position.set(camX + sx, 50 * dist, camZ + 34 * dist + sz); camera.lookAt(camX, 0, camZ - 4);
  sun.position.set(camX + 30, 70, camZ + 10); sun.target.position.set(camX, 0, camZ - 10);
  // ---- castle flags
  castleFlags.forEach((f, i) => { f.rotation.y = Math.sin(t * 3 + i) * 0.35; });
  // ---- hero
  if (heroMountKey !== 'm' + lv('stable')) rebuildHero();
  syncHeroWeapon();
  heroG.visible = !h.dead;
  const bob = h.moving ? Math.abs(Math.sin(h.anim * 13)) * 0.3 : Math.sin(t * 2) * 0.03;
  heroG.position.set(h.x, bob, h.z); heroG.rotation.y = -h.face; heroG.scale.setScalar(1.3);
  heroLegs.forEach((lg, i) => { lg.rotation.z = h.moving ? Math.sin(h.anim * 13 + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.6 : 0; });
  heroAim.rotation.y = -(h.aim - h.face);
  // ---- soldiers, pads
  syncSoldiers(t); syncPads(t);
  // ---- guide arrow
  const gp = G.guide && G.guide.pad;
  if (gp && mode === 'play' && G.S.coins >= G.guide.cost * 0.999 && G.curPad !== gp) { guideArrow.visible = true; guideArrow.position.set(gp.dx, 4.5 + Math.abs(Math.sin(t * 4)) * 1.5, gp.dz); guideArrow.rotation.y = t * 2; }
  else guideArrow.visible = false;
  // ---- enemies (instanced)
  let nb = 0, nl = 0, nh = 0, ns = 0, nr = 0, nc = 0, nbo = 0, nm = 0, bars = 0;
  const camQ = camera.quaternion; const right = tmpS.set(1, 0, 0).applyQuaternion(camQ).clone();
  for (const e of G.enemies) {
    if (nb >= MAXE) break;
    const s = e.sz * 1.35, hop = e.air ? Math.sin(e.anim * 3) * 0.4 : Math.abs(Math.sin(e.anim * 11)) * 0.22 * s;
    const y = (e.air ? 4.2 : 0) + hop, ry = -e.face;
    const sq = e.hitT > 0 ? 1 + e.hitT * 2 : 1, atk = e.atk > 0 ? e.atk * 1.6 : 0;
    tmpQ.setFromEuler(tmpE.set(0, ry, -atk * 0.6)); tmpS.set(s / Math.sqrt(sq), s * sq * (e.T.split ? 1 : 1), s / Math.sqrt(sq)); tmpM.compose(tmpV.set(e.x, y, e.z), tmpQ, tmpS);
    IM.body.setMatrixAt(nb, tmpM); IM.face.setMatrixAt(nb, tmpM);
    let c = tmpC.set(e.k === 'king' ? 0xc0300a : e.T.col);
    if (e.hitT > 0) c.setRGB(3, 3, 3); else if (e.slowT > 0) c.multiply(new C3(0.55, 0.85, 1.6)); else if (e.burnT > 0) c.multiply(new C3(1.2, 0.6, 0.4));
    IM.body.setColorAt(nb, c);
    // legs
    if (!e.air) for (const side of [-1, 1]) { const sw = Math.sin(e.anim * 11 + (side > 0 ? 0 : Math.PI)) * 0.7; const lx = Math.cos(e.face) * 0, lz = 0;
      tmpQ.setFromEuler(tmpE.set(0, ry, sw)); const ox = -Math.sin(-ry) * 0, px = e.x + Math.sin(e.face) * side * 0.28 * s * -1, pz = e.z + Math.cos(e.face) * side * 0.28 * s;
      tmpM.compose(tmpV.set(px, hop + 0.5 * s, pz), tmpQ, tmpS.set(s, s, s)); IM.leg.setMatrixAt(nl++, tmpM); }
    // accessories
    const fx2 = Math.cos(e.face), fz2 = Math.sin(e.face);
    if (e.T.helmet && nh < 120) setIM(IM.helmet, nh++, e.x, y + 2.15 * s, e.z, ry, s);
    if (e.T.armor && ns < 120) { tmpQ.setFromEuler(tmpE.set(0, ry, 0)); tmpM.compose(tmpV.set(e.x + fx2 * 0.75 * s, y + 1.2 * s, e.z + fz2 * 0.75 * s), tmpQ, tmpS.set(s, s, s)); IM.shield.setMatrixAt(ns++, tmpM); }
    if (e.air && nr < 120) setIM(IM.rotor, nr++, e.x, y + 2.9 * s, e.z, t * 25 + e.anim, s);
    if (e.T.boss && nc < 20) setIM(IM.crown, nc++, e.x, y + 2.3 * s, e.z, ry, s * (e.k === 'king' ? 1.3 : 1));
    if (e.T.bomb && nbo < 80) setIM(IM.bomb, nbo++, e.x, y + 2.6 * s, e.z, ry, s);
    if (e.T.split && nm < 158) for (const sd of [-1, 1]) { setIM(IM.mini, nm, e.x + Math.sin(e.face) * sd * 0.9 * s, y, e.z - Math.cos(e.face) * sd * 0.9 * s, ry, s * 0.55); IM.mini.setColorAt(nm, tmpC.set(0xffa64a)); nm++; }
    // hp bar
    if (e.hp < e.max && bars < 380) { const w = e.T.boss ? 6 : 1.8 * Math.max(0.8, s), by = y + (e.T.boss ? 3.4 : 3.1) * s + 0.4, f = Math.max(0, e.hp / e.max);
      setIMq(IM.barBg, bars, e.x, by, e.z, camQ, w + 0.15, 0.32, 1); setIMq(IM.barFg, bars, e.x - right.x * (1 - f) * w / 2, by + right.y * 0, e.z - right.z * (1 - f) * w / 2, camQ, w * f, 0.22, 1);
      IM.barFg.setColorAt(bars, tmpC.set(e.T.boss ? 0xff3a3a : f > 0.5 ? 0x7de05a : 0xffb23a)); bars++; }
    nb++;
  }
  // hero & soldier bars
  const hs = heroStats();
  if (!h.dead && h.hp < hs.maxhp) { const f = h.hp / hs.maxhp, w = 2.6; setIMq(IM.barBg, bars, h.x, 6.4, h.z, camQ, w + 0.15, 0.36, 1); setIMq(IM.barFg, bars, h.x - right.x * (1 - f) * w / 2, 6.4, h.z - right.z * (1 - f) * w / 2, camQ, w * f, 0.26, 1); IM.barFg.setColorAt(bars, tmpC.set(0x4ad0ff)); bars++; }
  for (const s of G.soldiers) { if (s.dead || s.hp >= s.max || bars >= 398) continue; const f = s.hp / s.max, w = 1.3; setIMq(IM.barBg, bars, s.x, 3.1, s.z, camQ, w + 0.1, 0.24, 1); setIMq(IM.barFg, bars, s.x - right.x * (1 - f) * w / 2, 3.1, s.z - right.z * (1 - f) * w / 2, camQ, w * f, 0.16, 1); IM.barFg.setColorAt(bars, tmpC.set(0x4a8aff)); bars++; }
  const fin = (im, n) => { im.count = n; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; };
  fin(IM.body, nb); fin(IM.face, nb); fin(IM.leg, nl); fin(IM.helmet, nh); fin(IM.shield, ns); fin(IM.rotor, nr); fin(IM.crown, nc); fin(IM.bomb, nbo); fin(IM.mini, nm); fin(IM.barBg, bars); fin(IM.barFg, bars);
  // ---- coins
  let ncn = 0; for (const c of G.drops) { if (ncn >= 500) break; setIM(IM.coin, ncn++, c.x, c.y + 0.3, c.z, t * 5 + c.x, 1.1); } fin(IM.coin, ncn);
  // ---- chests
  syncChests(t);
  // ---- projectiles
  let na = 0, no = 0, nsh = 0, nro = 0, nse = 0;
  const orbC = (col, x, y, z, r) => { if (no >= 600) return; setIM(IM.orb, no, x, y, z, 0, r); IM.orb.setColorAt(no, tmpC.set(col)); no++; };
  for (const p of G.proj) {
    switch (p.k) {
      case 'arrow': case 'bolt': case 'tarrow': case 'carrow': if (na < 400) setIMq(IM.arrow, na++, p.x, p.y, p.z, qFromDir(p.vx || 1, p.vy || 0, p.vz || 0), p.k === 'bolt' ? 1.2 : 1, 1, 1); break;
      case 'sarrow': if (p.st === 1) { if (na < 400) setIMq(IM.arrow, na++, p.x, p.y, p.z, qFromDir(p.vx || 1, p.vy || 0, p.vz || 0), 0.8, 0.8, 0.8); } else orbC(0xffe08a, p.x, p.y, p.z, 0.16); break;
      case 'storm': if (p.delay <= 0 && na < 400) setIMq(IM.arrow, na++, p.x, p.y, p.z, qFromDir(0, -1, 0.001), 1.6, 1.6, 1.6); break;
      case 'bullet': orbC(0xffe27a, p.x, p.y, p.z, 0.18); break;
      case 'pellet': orbC(0xffc04a, p.x, p.y, p.z, 0.15); break;
      case 'ice': orbC(0x8fe8ff, p.x, p.y, p.z, 0.42); break;
      case 'flame': orbC(0xff7a1a, p.x, p.y, p.z, 0.55 + Math.random() * 0.2); break;
      case 'shell': if (nsh < 80) setIM(IM.shell, nsh++, p.x, p.y, p.z, 0, p.big ? 0.65 : 0.45); break;
      case 'rocket': case 'missile': if (nro < 120) { setIMq(IM.rocket, nro++, p.x, p.y, p.z, qFromDir(p.vx || 1, p.vy || 0, p.vz || 0), 1, 1, 1); orbC(0xffa03a, p.x - (p.vx || 0) * 0.03, p.y - (p.vy || 0) * 0.03, p.z - (p.vz || 0) * 0.03, 0.35); if (Math.random() < 0.5) spawnPart(p.x, p.y, p.z, 0, 1, 0, 0xbbbbbb, 0.4, 0.5, -2); } break;
    }
  }
  for (const s of G.eproj) if (nse < 120) setIM(IM.seed, nse++, s.x, s.y, s.z, 0, 1);
  // flashes
  for (let i = orbs.length - 1; i >= 0; i--) { const o = orbs[i]; o.life -= dt; if (o.life <= 0) { orbs.splice(i, 1); continue; } const f = o.life / o.max; orbC(tmpC.copy(o.col).multiplyScalar(f).getHex(), o.x, o.y, o.z, o.r * (1.2 - f * 0.4)); }
  fin(IM.arrow, na); fin(IM.orb, no); fin(IM.shell, nsh); fin(IM.rocket, nro); fin(IM.seed, nse);
  // ---- particles
  let np = 0;
  for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.life -= dt; if (p.life <= 0) { parts.splice(i, 1); continue; } p.vy -= p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < 0.1) { p.y = 0.1; p.vy *= -0.3; p.vx *= 0.7; p.vz *= 0.7; } p.rot += dt * 8;
    const s = p.size * Math.min(1, p.life / p.max * 2); tmpQ.setFromEuler(tmpE.set(p.rot, p.rot * 0.7, 0)); tmpM.compose(tmpV.set(p.x, p.y, p.z), tmpQ, tmpS.set(s, s, s)); IM.part.setMatrixAt(np, tmpM); IM.part.setColorAt(np, p.col); np++; }
  fin(IM.part, np);
  for (const r of ringPool) { if (r.life <= 0) { r.m.visible = false; continue; } r.life -= dt; const f = Math.max(0, r.life / r.max); const s = r.r * (1.15 - f * 0.6); r.m.scale.set(s, 1, s); r.m.material.opacity = f * 0.9; }
  for (const b of beamPool) { if (b.life <= 0) { b.m.visible = false; continue; } b.life -= dt; b.m.material.opacity = Math.max(0, b.life / b.max); }
  renderer.render(scene, camera);
}

/* ---------- chests ---------- */
const chestViews = [];
const chestGeo = new Mk().add(box(2, 1.2, 1.4), 0x8a5a2a, 0, 0.6).add(box(2.05, 0.6, 1.45), 0x9a6a3a, 0, 1.45, 0, 0, 0, 0).add(box(0.25, 1.9, 1.5), 0xffd23a, -0.6, 1, 0).add(box(0.25, 1.9, 1.5), 0xffd23a, 0.6, 1, 0).add(box(0.35, 0.4, 0.1), 0xffe27a, 0, 1.1, 0.75);
const chestGoldGeo = new Mk().add(box(2, 1.2, 1.4), 0xe2b33a, 0, 0.6).add(box(2.05, 0.6, 1.45), 0xf2c84a, 0, 1.45).add(box(0.25, 1.9, 1.5), 0xffffff, -0.6, 1, 0).add(box(0.25, 1.9, 1.5), 0xffffff, 0.6, 1, 0).add(box(0.35, 0.4, 0.1), 0x4ad0ff, 0, 1.1, 0.75);
let chestG1, chestG2;
function syncChests(t) {
  if (!chestG1) { chestG1 = chestGeo.geo(); chestG2 = chestGoldGeo.geo(); }
  while (chestViews.length < G.chests.length) { const m = new THREE.Mesh(chestG1, MAT); m.castShadow = true; const beam = new THREE.Mesh(cyl(0.9, 0.9, 30, 10, true), new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); beam.position.y = 15; m.add(beam); scene.add(m); chestViews.push(m); }
  chestViews.forEach((m, i) => { const c = G.chests[i]; m.visible = !!c; if (!c) return; m.geometry = c.gold ? chestG2 : chestG1; m.position.set(c.x, Math.abs(Math.sin(t * 3)) * 0.4, c.z); m.rotation.y = t * 0.8; });
}

/* ---------- projection helper for UI ---------- */
const projV = new V();
export function toScreen(x, y, z) { projV.set(x, y, z).project(camera); return { x: (projV.x + 1) / 2 * window.innerWidth, y: (1 - projV.y) / 2 * window.innerHeight, behind: projV.z > 1 }; }
export function getCoinPulse() { const v = coinPulse; coinPulse = 0; return v; }
