// ===== Angry Carrots: 3D renderer (Three.js) v3 =====
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RINGS, MAX_RING, BIOMES, ET, TT, WEAP, ST, PK, RARITY, BOSSES, WORLD_R, FENCE_R, CASTLE_R } from './data.js';
import * as DF from './defense.js';
import { buildLandmarks, updateLandmarks } from './landmarks.js';
import { G, padVisible, padCost, padMax, weapon, armyInfo, heroStats, lv, buildDeco } from './logic.js';
import { buildTextures, TEX, triMat, updateMatTime } from './textures.js';
import { initEnv, updateEnv, envRender, envResize, setGrassHoles, setGroundVisible, ENV } from './env.js';
import { WATER, WMAP } from './world.js';
import { initExtras, syncExtras, mountBody, makeWing, setFogCenter } from './extras.js';
import { SKINS, TSKINS, MOUNTS } from './data2.js';
import * as CI from './castlein.js';

const V = THREE.Vector3, C3 = THREE.Color;
export let renderer, scene, camera, QUAL;
let sun, hemi, guideArrow;
const tmpC2 = new THREE.Color(), tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpV = new V(), tmpS = new V(), tmpE = new THREE.Euler(), tmpC = new C3();
const XAX = new V(1, 0, 0);

/* ---------- materials & builders ---------- */
const MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0.04, flatShading: true });
const MAT_S = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.02 });
const MAT_METAL = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.32, metalness: 0.75, flatShading: true });
const MAT_GLASS = new THREE.MeshStandardMaterial({ color: 0xffc860, emissive: 0xffa040, emissiveIntensity: 0.1, roughness: 0.3 });
const MAT_CRYS = new THREE.MeshStandardMaterial({ vertexColors: true, emissive: 0x6a3aff, emissiveIntensity: 0.55, roughness: 0.2, metalness: 0.1, flatShading: true });
const MAT_LAVA = new THREE.MeshStandardMaterial({ color: 0xff5a10, emissive: 0xff4a00, emissiveIntensity: 1.6, roughness: 0.5 });
let MM = {}; const timeMats = [];
function makeMats() {
  MM = { plain: MAT, smooth: MAT_S, metal: MAT_METAL, crys: MAT_CRYS, glass: MAT_GLASS, lava: MAT_LAVA,
    stone: triMat(TEX.stone, { scale: 0.33 }), wood: triMat(TEX.wood, { scale: 0.42 }), roof: triMat(TEX.roof, { scale: 0.5 }),
    bark: triMat(TEX.bark, { scale: 0.7, wind: 1 }), leaf: triMat(TEX.leaf, { scale: 0.45, wind: 1 }), rock: triMat(TEX.rock, { scale: 0.32, flat: false, strength: 1.3 }),
    rockF: triMat(TEX.rock, { scale: 0.32, flat: true, strength: 1.3 }) };
  timeMats.push(MM.bark, MM.leaf);
}
function M(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) { return new THREE.Matrix4().compose(new V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V(sx, sy, sz)); }
function cg(geo, color, m) {
  let g = geo.index ? geo.toNonIndexed() : geo.clone(); if (m) g.applyMatrix4(m);
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  const c = new C3(color), n = g.attributes.position.count, arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3)); return g;
}
class MkM {
  constructor() { this.g = {}; }
  add(mat, geo, col, ...m) { (this.g[mat] = this.g[mat] || []).push(cg(geo, col, M(...m))); return this; }
  geos() { const out = {}; for (const k in this.g) { out[k] = mergeGeometries(this.g[k]); out[k].computeBoundingSphere(); } return out; }
  group(shadow = true) { const gr = new THREE.Group(); const gs = this.geos(); for (const k in gs) { const m = new THREE.Mesh(gs[k], MM[k]); m.castShadow = shadow; m.receiveShadow = true; gr.add(m); } return gr; }
}
class Mk { constructor() { this.g = []; } add(geo, col, ...m) { this.g.push(cg(geo, col, M(...m))); return this; } geo() { const g = mergeGeometries(this.g); g.computeBoundingSphere(); return g; } mesh(mat = MAT) { const m = new THREE.Mesh(this.geo(), mat); m.castShadow = true; m.receiveShadow = true; return m; } }
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, s = 10, open = false) => new THREE.CylinderGeometry(rt, rb, h, s, 1, open);
const cone = (r, h, s = 10) => new THREE.ConeGeometry(r, h, s);
const sph = (r, d = 1) => new THREE.IcosahedronGeometry(r, d);
const emiMat = (col, ei = 1.4) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: ei, roughness: 0.3, flatShading: true });
function blob(r, detail, amp, seed, sy = 1) { const g = new THREE.IcosahedronGeometry(r, detail); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const n = Math.sin(x * 2.1 + seed) * Math.sin(y * 2.7 + seed * 1.3) * Math.sin(z * 2.3 + seed * 0.7) + 0.5 * Math.sin(x * 5.3 + y * 4.1 + seed); const k = 1 + n * amp; p.setXYZ(i, x * k, y * k * sy, z * k); } g.computeVertexNormals(); return g; }
const rr = (s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; })(12345);
const pick = a => a[Math.floor(rr() * a.length)];

/* ---------- init ---------- */
export function initRender(canvas, quality) {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  scene = new THREE.Scene(); scene.fog = new THREE.Fog(0x9ecff0, 150, 330);
  camera = new THREE.PerspectiveCamera(40, 1, 1, 1200);
  hemi = new THREE.HemisphereLight(0xe2f2ff, 0x56783a, 1.1); scene.add(hemi);
  sun = new THREE.DirectionalLight(0xfff0d6, 2.5); sun.castShadow = true;
  const sc = sun.shadow.camera; sc.left = -64; sc.right = 64; sc.top = 64; sc.bottom = -64; sc.near = 1; sc.far = 220;
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05; scene.add(sun); scene.add(sun.target);
  buildTextures(quality); makeMats();
  QUAL = initEnv(scene, renderer, camera, quality, { sun, hemi });
  buildDecor(); buildBridges(); buildCastle(); buildInstancing(); buildHero(); buildTelegraphs(); initExtras(scene); buildLandmarks(scene, R3); buildDefenseViews();
  guideArrow = new THREE.Mesh(cone(0.9, 2, 4), emiMat(0xffd23a, 1.6)); guideArrow.rotation.x = Math.PI; scene.add(guideArrow);
  resize();
}
export function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < h ? 44 : 34; camera.updateProjectionMatrix(); envResize(w, h);
}

/* ---------- decorations ---------- */
const LEAF = [0x3f8a2a, 0x4f9a32, 0x5aa83a, 0x3a7a28, 0x68b040], AUT = [0xd06a1a, 0xe08a2a, 0xc04a1a, 0xe0b03a];
function decoVariant(k, i) {
  const m = new MkM();
  switch (k) {
    case 'tree': case 'autumn': {
      const lean = (rr() - 0.5) * 0.15, h = 3 + rr() * 1.5;
      m.add('bark', cyl(0.28, 0.5, h, 7), 0x7a5a3a, 0, h / 2, 0, lean, 0, lean);
      m.add('bark', cyl(0.12, 0.2, 2, 5), 0x7a5a3a, 0.6, h - 0.4, 0.2, 0, 0, -0.8).add('bark', cyl(0.1, 0.18, 1.8, 5), 0x7a5a3a, -0.5, h - 0.2, -0.3, 0.4, 0, 0.7);
      const cols = k === 'autumn' ? AUT : LEAF;
      for (let j = 0; j < 7; j++) { const a = j / 7 * 6.28 + rr(), r = j ? 1.2 + rr() * 0.6 : 0; m.add('leaf', blob(1.25 + rr() * 0.6, 1, 0.22, j * 3 + i, 0.85), pick(cols), Math.cos(a) * r, h + 1 + rr() * 1.4 + (j ? 0 : 0.9), Math.sin(a) * r); }
      break; }
    case 'bush': for (let j = 0; j < 4; j++) m.add('leaf', blob(0.8 + rr() * 0.4, 1, 0.25, j + i * 5, 0.8), pick(LEAF), (rr() - 0.5) * 1.6, 0.6, (rr() - 0.5) * 1.6); break;
    case 'flowers': for (let j = 0; j < 7; j++) { const x = (rr() - 0.5) * 2.4, z = (rr() - 0.5) * 2.4, h = 0.4 + rr() * 0.4, c = pick([0xffe25a, 0xff7ab8, 0xffffff, 0x8fd0ff, 0xff5a5a, 0xc08aff]);
      m.add('plain', cyl(0.025, 0.03, h, 4), 0x4a8a2a, x, h / 2, z); for (let p = 0; p < 5; p++) { const a = p / 5 * 6.28; m.add('smooth', sph(0.09, 0), c, x + Math.cos(a) * 0.1, h, z + Math.sin(a) * 0.1, 0, 0, 0, 1, 0.5, 1); } m.add('smooth', sph(0.06, 0), 0xffd23a, x, h + 0.02, z); m.add('leaf', blob(0.22, 0, 0.2, j), 0x4a9a2a, x + 0.12, 0.12, z, 0, 0, 0, 1, 0.4, 1); } break;
    case 'pine': case 'snowpine': {
      const h = 1.6 + rr() * 0.6; m.add('bark', cyl(0.25, 0.4, h + 2, 6), 0x5a3a22, 0, (h + 2) / 2);
      const cols = [0x22553a, 0x2a6644, 0x30744c]; for (let j = 0; j < 4; j++) { const r = 2.1 - j * 0.42, y = h + j * 1.15; m.add('leaf', cone(r, 2.2, 8), pick(cols), 0, y + 1, 0, 0, rr(), 0); if (k === 'snowpine') m.add('smooth', cone(r * 0.75, 0.55, 8), 0xf4f8fc, 0, y + 1.75, 0); }
      break; }
    case 'mushroom': m.add('smooth', cyl(0.25, 0.32, 1, 8), 0xf4ead2, 0, 0.5).add('smooth', sph(0.85, 1), 0xd8302a, 0, 1.1, 0, 0, 0, 0, 1, 0.55, 1); for (let j = 0; j < 5; j++) { const a = j * 1.3; m.add('smooth', sph(0.12, 0), 0xffffff, Math.cos(a) * 0.5, 1.35, Math.sin(a) * 0.5); } m.add('smooth', cyl(0.15, 0.2, 0.6, 6), 0xf4ead2, 0.8, 0.3, 0.4).add('smooth', sph(0.4, 1), 0xd8302a, 0.8, 0.6, 0.4, 0, 0, 0, 1, 0.5, 1); break;
    case 'wheat': for (let j = 0; j < 14; j++) { const a = rr() * 6.28, r = rr() * 1.2, h = 1.2 + rr() * 0.5; m.add('plain', cyl(0.03, 0.04, h, 4), 0xd2b04a, Math.cos(a) * r, h / 2, Math.sin(a) * r, (rr() - 0.5) * 0.2, 0, (rr() - 0.5) * 0.2).add('plain', cyl(0.07, 0.04, 0.45, 5), 0xe6c55a, Math.cos(a) * r, h + 0.2, Math.sin(a) * r); } break;
    case 'hay': m.add('wood', cyl(1.1, 1.1, 1.5, 14), 0xe8c86a, 0, 1.1, 0, Math.PI / 2, rr()).add('plain', cyl(1.12, 1.12, 0.12, 14), 0xa8853a, 0, 1.1, 0.35, Math.PI / 2); break;
    case 'cactus': { const h = 2.6 + rr(); m.add('leaf', cyl(0.42, 0.48, h, 10), 0x4a8a34, 0, h / 2).add('leaf', sph(0.42, 1), 0x4a8a34, 0, h, 0, 0, 0, 0, 1, 0.6, 1); m.add('leaf', cyl(0.28, 0.28, 1.3, 8), 0x4a8a34, 0.75, h * 0.6 + 0.4, 0).add('leaf', cyl(0.26, 0.26, 0.8, 8), 0x4a8a34, 0.45, h * 0.55, 0, 0, 0, Math.PI / 2); if (rr() < 0.6) m.add('smooth', sph(0.2, 0), 0xff6aa0, 0, h + 0.4, 0); break; }
    case 'rock': case 'iceRock': { const ice = k === 'iceRock'; m.add(ice ? 'crys' : 'rock', blob(1.2, 2, 0.28, i * 7.1, 0.7), ice ? 0xbfe8ff : pick([0x8d8a83, 0x9a968c, 0x7e7a72]), 0, 0.55, 0); m.add(ice ? 'crys' : 'rock', blob(0.6, 1, 0.3, i * 3.3, 0.8), ice ? 0x9fd8ff : 0x8a867e, 1.0, 0.3, 0.4); if (!ice && rr() < 0.5) m.add('leaf', blob(0.35, 0, 0.3, i), 0x5a8a3a, -0.5, 1.0, 0.2, 0, 0, 0, 1.2, 0.35, 1.2); break; }
    case 'bones': m.add('smooth', cyl(0.1, 0.1, 1.6, 5), 0xf2ead8, 0, 0.15, 0, 0, 0.4, Math.PI / 2).add('smooth', sph(0.45, 1), 0xf2ead8, 0.9, 0.35, 0.3).add('rock', blob(0.5, 1, 0.3, i), 0xb8a88a, -0.6, 0.2, -0.4); break;
    case 'deadtree': m.add('bark', cyl(0.3, 0.5, 3.6, 6), 0x4a3a2a, 0, 1.8, 0, 0.1).add('bark', cyl(0.12, 0.2, 1.9, 5), 0x4a3a2a, 0.7, 3, 0, 0, 0, -0.9).add('bark', cyl(0.1, 0.15, 1.5, 5), 0x4a3a2a, -0.5, 3.2, 0.2, 0, 0, 0.8).add('leaf', blob(0.5, 0, 0.3, i), 0x5a6a3a, 1.3, 3.6, 0, 0, 0, 0, 1, 0.5, 1); break;
    case 'crystal': for (let j = 0; j < 4; j++) { const a = j * 1.6 + rr(), h = 1.4 + rr() * 1.8; m.add('crys', new THREE.OctahedronGeometry(0.55, 0), pick([0xb58aff, 0x8ae0ff, 0xff8ae0]), Math.cos(a) * 0.6, h * 0.6, Math.sin(a) * 0.6, (rr() - 0.5) * 0.5, rr(), (rr() - 0.5) * 0.5, 0.8, h, 0.8); } m.add('rock', blob(0.9, 1, 0.3, i), 0x55527a, 0, 0.3, 0, 0, 0, 0, 1, 0.5, 1); break;
    case 'lavaRock': m.add('rockF', blob(1.4, 1, 0.3, i * 2.2, 0.75), 0x3a2b28, 0, 0.7, 0).add('lava', blob(0.55, 1, 0.2, i), 0xff5a1a, 1.2, 0.15, 0.7, 0, 0, 0, 1.4, 0.3, 1.4); break;
    case 'mountain': m.add('rockF', blob(14, 1, 0.18, i, 1.5), pick([0x6f6a62, 0x7a756c, 0x655f58]), 0, 6).add('smooth', blob(6, 1, 0.15, i + 3, 0.8), 0xf4f6f8, 0, 19.5); break;
    case 'birch': { const h = 4 + rr() * 2; m.add('bark', cyl(0.2, 0.3, h, 7), 0xeae6dc, 0, h / 2); for (let j = 0; j < 5; j++) m.add('plain', box(0.42, 0.08, 0.1), 0x2a2a2a, 0, 0.8 + j * h / 6, 0.22, 0, j, 0); for (let j = 0; j < 5; j++) { const a = j * 1.3 + rr(), r = j ? 0.9 : 0; m.add('leaf', blob(1.0 + rr() * 0.4, 1, 0.22, j + i * 3, 0.9), pick([0x8ac84a, 0x9ad25a, 0x7ab83a]), Math.cos(a) * r, h + 0.4 + rr() * 1.2, Math.sin(a) * r); } break; }
    case 'log': m.add('bark', cyl(0.55, 0.6, 4.4, 9), 0x6a4a2e, 0, 0.5, 0, 0, 0, Math.PI / 2).add('wood', cyl(0.5, 0.5, 0.05, 9), 0xc8a070, 2.21, 0.5, 0, 0, 0, Math.PI / 2); for (let j = 0; j < 3; j++) m.add('smooth', sph(0.22, 0), 0xd8402a, -1 + j * 0.8, 1.05, 0.2, 0, 0, 0, 1, 0.5, 1); m.add('leaf', blob(0.5, 0, 0.3, i), 0x4a8a2a, 1.4, 0.95, -0.3, 0, 0, 0, 1, 0.4, 1); break;
    case 'fern': for (let j = 0; j < 8; j++) { const a = j / 8 * 6.28 + rr() * 0.3; m.add('leaf', box(1.7, 0.05, 0.42), pick([0x3a8a2a, 0x4a9a32]), Math.cos(a) * 0.8, 0.55, Math.sin(a) * 0.8, 0, -a, 0.45); } break;
    case 'pumpkin': for (let j = 0; j < 3; j++) { const x = (rr() - 0.5) * 2.4, z = (rr() - 0.5) * 2.4, s = 0.5 + rr() * 0.4; m.add('smooth', sph(s, 1), 0xf08a1a, x, s * 0.75, z, 0, 0, 0, 1.15, 0.8, 1.15).add('leaf', cyl(0.07, 0.09, 0.35, 5), 0x4a7a2a, x, s * 1.45, z); } m.add('leaf', blob(0.4, 0, 0.3, i), 0x3a8a2a, 0.4, 0.2, -0.6, 0, 0, 0, 1.4, 0.3, 1.4); break;
    case 'palm': { const h = 5 + rr() * 2, lean = (rr() - 0.5) * 0.35; m.add('bark', cyl(0.24, 0.38, h, 7), 0x8a6a42, 0, h / 2, 0, lean, 0, lean); for (let j = 0; j < 7; j++) { const a = j / 7 * 6.28; m.add('leaf', box(3, 0.08, 0.75), 0x3a9a3a, Math.cos(a) * 1.4 + lean * h * 0.5, h - 0.2, Math.sin(a) * 1.4 - lean * h * 0.5, 0, -a, -0.35); } m.add('smooth', sph(0.28, 0), 0x6a4a22, lean * h * 0.5, h - 0.2, -lean * h * 0.5); break; }
    case 'stump': m.add('bark', cyl(0.6, 0.75, 0.9, 9), 0x5a3a22, 0, 0.45).add('wood', cyl(0.58, 0.58, 0.05, 9), 0xc8a070, 0, 0.92).add('smooth', cyl(0.62, 0.66, 0.25, 9), 0xf4f8fc, 0, 1.02); break;
    case 'reeds': for (let j = 0; j < 12; j++) { const x = (rr() - 0.5) * 1.8, z = (rr() - 0.5) * 1.8, h = 1.4 + rr() * 1.2; m.add('leaf', cyl(0.04, 0.05, h, 4), 0x5a7a3a, x, h / 2, z, (rr() - 0.5) * 0.25, 0, (rr() - 0.5) * 0.25); if (j % 3 === 0) m.add('plain', cyl(0.11, 0.11, 0.45, 6), 0x5a3a22, x, h + 0.1, z); } break;
    case 'obsidian': for (let j = 0; j < 4; j++) { const a = j * 1.7 + rr(), h = 1.2 + rr() * 2.4; m.add('metal', cone(0.45, h, 5), 0x1e1826, Math.cos(a) * 0.6, h / 2, Math.sin(a) * 0.6, (rr() - 0.5) * 0.5, rr(), (rr() - 0.5) * 0.5); } break;
    default: m.add('rock', blob(1, 1, 0.3, i), 0x8d8a83, 0, 0.5, 0);
  }
  return m.geos();
}
const DECO = { groups: [], cell: 40, lx: 1e9, lz: 1e9 };
const decoKey = (gx, gz) => (gx + 512) * 1024 + (gz + 512);
export function edgeH(x, z) { const r = Math.hypot(x, z); if (r <= WORLD_R) return 0; const sm = Math.min(1, Math.max(0, (r - WORLD_R) / 30)), s2 = sm * sm * (3 - 2 * sm); return (r - WORLD_R) * 0.55 * (0.7 + 0.3 * Math.sin(x * 0.031) * Math.cos(z * 0.027)) + 2.5 * Math.sin(x * 0.11) * Math.sin(z * 0.13) * s2; }
export function wetAt(x, z) { const W = WMAP; if (!W.data) return 0; const i = Math.floor((x / W.span + 0.5) * W.size), j = Math.floor((z / W.span + 0.5) * W.size); if (i < 0 || j < 0 || i >= W.size || j >= W.size) return 0; return W.data[j * W.size + i] / 255; }
function buildDecor() {
  const list = buildDeco(); const by = {};
  for (const d of list) (by[d.k] = by[d.k] || []).push(d);
  for (const d of list) if ((d.ring === 1 || d.ring === 2) && rr() < 0.35) (by.flowers = by.flowers || []).push({ x: d.x + (rr() - 0.5) * 8, z: d.z + (rr() - 0.5) * 8, s: 0.8 + rr() * 0.5, rot: rr() * 6 });
  for (let i = 0; i < 200; i++) { const a = i / 200 * Math.PI * 2 + Math.sin(i) * 0.03, r = WORLD_R + 40 + (i % 3) * 15; (by.mountain = by.mountain || []).push({ x: Math.cos(a) * r, z: Math.sin(a) * r, s: 1.1 + (i * 37 % 10) / 10, rot: i }); }
  for (const k in by) {
    const arr = by[k], NV = 3;
    for (let v = 0; v < NV; v++) {
      const items = arr.filter((_, i) => i % NV === v); if (!items.length) continue;
      const gs = decoVariant(k, v), all = k === 'mountain', cap = all ? items.length : Math.min(items.length, 1600);
      const mats = new Float32Array(items.length * 16), cells = new Map();
      items.forEach((d, i) => { M(d.x, edgeH(d.x, d.z) - (all ? 3 : 0.05), d.z, 0, d.rot, 0, d.s).toArray(mats, i * 16); const key = decoKey(Math.floor(d.x / DECO.cell), Math.floor(d.z / DECO.cell)); let c = cells.get(key); if (!c) cells.set(key, c = []); c.push(i); });
      const meshes = [];
      for (const mk in gs) { const im = new THREE.InstancedMesh(gs[mk], MM[mk], cap); im.count = 0; im.frustumCulled = false; im.castShadow = k !== 'flowers' && k !== 'mountain' && k !== 'reeds' && k !== 'fern' && QUAL.shadow > 0; im.receiveShadow = true; scene.add(im); meshes.push(im); }
      DECO.groups.push({ meshes, cells, mats, cap, all, n: items.length });
    }
  }
}
function syncDecor(cx, cz) {
  if (Math.abs(cx - DECO.lx) < 8 && Math.abs(cz - DECO.lz) < 8) return; DECO.lx = cx; DECO.lz = cz;
  const C = DECO.cell, x0 = Math.floor((cx - 200) / C), x1 = Math.floor((cx + 200) / C), z0 = Math.floor((cz - 280) / C), z1 = Math.floor((cz + 130) / C);
  for (const g of DECO.groups) {
    if (g.all) { if (!g.done) { g.done = true; for (const im of g.meshes) { im.instanceMatrix.array.set(g.mats); im.count = g.n; im.instanceMatrix.needsUpdate = true; } } continue; }
    let n = 0; const dst = g.meshes.map(im => im.instanceMatrix.array);
    for (let gx = x0; gx <= x1; gx++) for (let gz = z0; gz <= z1; gz++) {
      const c = g.cells.get(decoKey(gx, gz)); if (!c) continue;
      for (const i of c) { if (n >= g.cap) break; const src = g.mats.subarray(i * 16, i * 16 + 16); for (const a of dst) a.set(src, n * 16); n++; }
    }
    for (const im of g.meshes) { im.count = n; im.instanceMatrix.needsUpdate = true; }
  }
}
function buildBridges() {
  for (const b of WATER.bridges) {
    const m = new MkM(); m.add('wood', box(14, 0.4, 6.5), 0xa07a4a, 0, 0.25, 0);
    for (const s of [-1, 1]) { m.add('wood', box(14, 0.3, 0.3), 0x8a6a3a, 0, 1.3, s * 3.1); for (let i = -3; i <= 3; i++) m.add('wood', box(0.3, 1.3, 0.3), 0x7a5a32, i * 2.2, 0.75, s * 3.1); }
    m.add('stone', box(1.4, 2, 7), 0x9a958b, -7, -0.5, 0).add('stone', box(1.4, 2, 7), 0x9a958b, 7, -0.5, 0);
    const g = m.group(); g.position.set(b.x, 0, b.z); g.rotation.y = -b.ang; scene.add(g);
  }
}

/* ---------- castle ---------- */
let castleGroup, castleFlags = [];
export function buildCastle() {
  return buildCastle5();
  if (castleGroup) scene.remove(castleGroup);
  castleGroup = new THREE.Group(); castleFlags = [];
  const lvl = G.pads.length ? lv('castle') : 0;
  const stone = 0xc4bdb0, roof = lvl >= 7 ? 0xd8a83a : 0x3a62c0, trim = lvl >= 4 ? 0xd8a83a : 0x9a958b;
  const m = new MkM();
  m.add('stone', cyl(11.5, 12, 1.2, 28), 0x9a948a, 0, 0.6);
  const W = 15, H = 5.5 + lvl * 0.25;
  for (const [x, z, ry] of [[0, -W / 2, 0], [0, W / 2, 0], [-W / 2, 0, Math.PI / 2], [W / 2, 0, Math.PI / 2]]) {
    m.add('stone', box(W, H, 1.5), stone, x, H / 2 + 1, z, 0, ry);
    for (let i = -3; i <= 3; i++) m.add('stone', box(1, 1.1, 1.6), stone, x + (ry ? 0 : i * 2.1), H + 1.55, z + (ry ? i * 2.1 : 0), 0, ry);
    m.add('plain', box(W, 0.3, 1.7), trim, x, H + 0.95, z, 0, ry);
  }
  m.add('wood', box(3.6, 3.8, 0.45), 0x6a4a2a, 0, 2.9, W / 2 + 0.6);
  m.add('metal', box(3.4, 0.15, 0.1), 0x444444, 0, 2, W / 2 + 0.86).add('metal', box(3.4, 0.15, 0.1), 0x444444, 0, 3.6, W / 2 + 0.86);
  const KH = 12 + lvl * 0.6;
  m.add('stone', box(7.2, KH, 7.2), 0xd0c9bc, 0, KH / 2 + 1).add('roof', cone(5.8, 5.5, 4), roof, 0, KH + 3.75, 0, 0, Math.PI / 4).add('plain', box(7.5, 0.4, 7.5), trim, 0, KH + 1);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; m.add('stone', box(1.2, 1.2, 1.2), 0xd0c9bc, Math.cos(a) * 3.6, KH + 1.6, Math.sin(a) * 3.6); }
  for (const [x, z] of [[-W / 2, -W / 2], [W / 2, -W / 2], [-W / 2, W / 2], [W / 2, W / 2]]) {
    const th = H + 4.5 + lvl * 0.3;
    m.add('stone', cyl(2.2, 2.5, th, 14), stone, x, th / 2 + 1, z).add('plain', cyl(2.55, 2.55, 0.5, 14), trim, x, th + 1.2, z).add('roof', cone(2.9, 4.4, 14), roof, x, th + 3.6, z);
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; m.add('stone', box(0.7, 0.8, 0.7), stone, x + Math.cos(a) * 2.3, th + 1.75, z + Math.sin(a) * 2.3); }
    const flag = new THREE.Mesh(box(0.08, 1.3, 2), new THREE.MeshStandardMaterial({ color: 0x2f62d0, roughness: 0.6 })); flag.position.set(x, th + 6.6, z + 1); flag.castShadow = true;
    const pole = new THREE.Mesh(cyl(0.06, 0.06, 2.6, 4), MAT); pole.position.set(x, th + 6.1, z); castleGroup.add(flag); castleGroup.add(pole); castleFlags.push(flag);
  }
  for (const x of [-4.2, 4.2]) m.add('plain', box(1.7, 3.4, 0.12), 0x2f62d0, x, H - 0.4, W / 2 + 0.8).add('plain', box(1.7, 0.3, 0.14), 0xffd23a, x, H + 1.2, W / 2 + 0.81);
  castleGroup.add(m.group());
  for (const [x, y, z, ry] of [[-1.8, KH - 2, 3.62, 0], [1.8, KH - 2, 3.62, 0], [-1.8, KH - 5, 3.62, 0], [1.8, KH - 5, 3.62, 0], [3.62, KH - 3, 0, Math.PI / 2], [-3.62, KH - 3, 0, Math.PI / 2]]) { const w = new THREE.Mesh(box(0.8, 1.4, 0.1), MAT_GLASS); w.position.set(x, y, z); w.rotation.y = ry; castleGroup.add(w); }
  scene.add(castleGroup);
}

/* ---------- instancing ---------- */
const MAXE = 640; let IM = {};
function carrotBodyGeo() {
  const pts = [[0, 0], [0.18, 0.1], [0.42, 0.55], [0.6, 1.15], [0.66, 1.6], [0.56, 1.92], [0.32, 2.06], [0, 2.1]].map(p => new THREE.Vector2(p[0], p[1]));
  const g = new THREE.LatheGeometry(pts, 16); g.translate(0, 0.35, 0);
  const m = new Mk(); m.g.push(cg(g, 0xffffff));
  for (const y of [0.8, 1.1, 1.45]) m.add(new THREE.TorusGeometry(0.6 - (1.5 - y) * 0.28, 0.03, 4, 16), 0xb0b0b0, 0, y, 0, Math.PI / 2);
  return m.geo();
}
function carrotFaceGeo() {
  const m = new Mk();
  for (const s of [-1, 1]) { m.add(sph(0.2, 1), 0xffffff, 0.5, 1.72, s * 0.24).add(sph(0.1, 1), 0x111111, 0.67, 1.7, s * 0.22).add(sph(0.035, 0), 0xffffff, 0.74, 1.76, s * 0.19).add(box(0.09, 0.09, 0.4), 0x3a1200, 0.62, 1.99, s * 0.25, s * 0.55, 0, 0); }
  m.add(new THREE.TorusGeometry(0.17, 0.035, 4, 10, Math.PI), 0x3a1200, 0.62, 1.3, 0, 0, Math.PI / 2, 0);
  for (let i = -1; i <= 1; i++) m.add(cone(0.17, 1.0, 5), i === 0 ? 0x4cb02e : 0x3e9a28, 0, 2.75, i * 0.18, i * 0.45, 0, i * 0.2);
  return m.geo();
}
function makeIM(geo, mat, n, shadow = true) { const im = new THREE.InstancedMesh(geo, mat, n); im.count = 0; im.castShadow = shadow && QUAL.shadow > 0; im.frustumCulled = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(im); return im; }
function withColor(im, n) { im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); return im; }
const ringPool = [], beamPool = [];
function buildInstancing() {
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
  IM.body = withColor(makeIM(carrotBodyGeo(), bodyMat, MAXE), MAXE);
  IM.face = makeIM(carrotFaceGeo(), MAT_S, MAXE, false);
  IM.leg = makeIM(new Mk().add(new THREE.CapsuleGeometry(0.1, 0.35, 2, 6), 0x8a3a0a, 0, -0.25, 0).geo(), MAT_S, MAXE * 2);
  IM.helmet = makeIM(new Mk().add(sph(0.62, 1), 0x8f9aa8, 0, 0, 0, 0, 0, 0, 1, 0.55, 1).add(cone(0.12, 0.5, 5), 0xd0d6de, 0, 0.45, 0).geo(), MAT_METAL, 120);
  IM.shield = makeIM(new Mk().add(sph(0.7, 1), 0xb8894a, 0, 0, 0, 0, 0, 0, 0.35, 1, 0.85).add(sph(0.1, 0), 0x6a4a1e, 0.22, 0.25, 0.2).add(sph(0.1, 0), 0x6a4a1e, 0.22, -0.2, -0.25).geo(), MAT, 120);
  IM.rotor = makeIM(new Mk().add(cyl(0.05, 0.05, 0.5, 4), 0x555555, 0, 0.25, 0).add(box(2.6, 0.06, 0.28), 0x5cc23a, 0, 0.52, 0).add(box(0.28, 0.06, 2.6), 0x5cc23a, 0, 0.52, 0).geo(), MAT, 120, false);
  IM.crown = makeIM((() => { const m = new Mk(); m.add(cyl(0.55, 0.5, 0.35, 10), 0xffd23a, 0, 0, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; m.add(cone(0.14, 0.45, 4), 0xffd23a, Math.cos(a) * 0.5, 0.35, Math.sin(a) * 0.5); } m.add(sph(0.12, 0), 0xe02020, 0.52, 0.05, 0); return m.geo(); })(), MAT_METAL, 20);
  IM.bomb = makeIM(new Mk().add(sph(0.45, 1), 0x222222, 0, 0, 0).add(cyl(0.04, 0.04, 0.35, 4), 0x8a6a3a, 0, 0.5, 0).geo(), MAT_S, 80);
  IM.mini = withColor(makeIM(carrotBodyGeo(), bodyMat, 160), 160);
  IM.ram = makeIM(new Mk().add(cyl(0.32, 0.36, 3.2, 8), 0x6a4a2a, 0, 0, 0, 0, 0, Math.PI / 2).add(cyl(0.4, 0.4, 0.35, 8), 0x3a3a40, 1.55, 0, 0, 0, 0, Math.PI / 2).add(box(0.2, 0.9, 0.2), 0x5a3a22, -0.6, -0.5, 0.3).add(box(0.2, 0.9, 0.2), 0x5a3a22, -0.6, -0.5, -0.3).geo(), MAT, 60);
  const barGeo = new THREE.PlaneGeometry(1, 1);
  IM.barBg = makeIM(barGeo, new THREE.MeshBasicMaterial({ color: 0x111111, transparent: true, opacity: 0.75, depthWrite: false, toneMapped: false }), 720, false); IM.barBg.renderOrder = 8;
  IM.barFg = withColor(makeIM(barGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, depthWrite: false, toneMapped: false }), 720, false), 720); IM.barFg.renderOrder = 9;
  IM.coin = makeIM(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 16).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xffc83a, metalness: 0.9, roughness: 0.22, emissive: 0x6a4000, emissiveIntensity: 0.7 }), 500);
  IM.arrow = makeIM(new Mk().add(cyl(0.05, 0.05, 1.5, 4), 0xc9a66b, 0, 0, 0, 0, 0, Math.PI / 2).add(cone(0.12, 0.3, 4), 0xcccccc, 0.85, 0, 0, 0, 0, -Math.PI / 2).add(box(0.3, 0.02, 0.22), 0xffffff, -0.65, 0, 0).geo(), MAT, 400, false);
  IM.orb = withColor(makeIM(sph(1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), 700, false), 700);
  IM.shell = makeIM(sph(1, 1), new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.4, metalness: 0.5 }), 80);
  IM.rocket = makeIM(new Mk().add(cyl(0.18, 0.18, 1.2, 8), 0xdddddd, 0, 0, 0, 0, 0, Math.PI / 2).add(cone(0.18, 0.4, 8), 0xe03a2a, 0.8, 0, 0, 0, 0, -Math.PI / 2).add(box(0.3, 0.4, 0.04), 0xe03a2a, -0.5, 0, 0).add(box(0.3, 0.04, 0.4), 0xe03a2a, -0.5, 0, 0).geo(), MAT, 120, false);
  IM.seed = makeIM(sph(0.3, 1), new THREE.MeshStandardMaterial({ color: 0x7ad04a, emissive: 0x2a8a10, emissiveIntensity: 0.8, roughness: 0.4 }), 200, false);
  IM.part = withColor(makeIM(box(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), 1000, false), 1000);
  IM.chunk = withColor(makeIM(new THREE.CylinderGeometry(0.35, 0.28, 0.5, 7), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 }), 360), 360);
  IM.splat = withColor(makeIM(new THREE.CircleGeometry(1, 12).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), 220, false), 220); IM.splat.renderOrder = 3;
  for (let i = 0; i < 28; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); r.visible = false; scene.add(r); ringPool.push({ m: r, life: 0 }); }
  buildEnemyExtras5();
  for (let i = 0; i < 40; i++) { const b = new THREE.Mesh(cyl(1, 1, 1, 6).translate(0, 0.5, 0).rotateZ(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 1, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, fog: false })); b.visible = false; scene.add(b); beamPool.push({ m: b, life: 0 }); }
}

/* ---------- boss telegraphs ---------- */
const telePool = [];
function buildTelegraphs() {
  for (let i = 0; i < 24; i++) {
    const g = new THREE.Group();
    const outer = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff2a2a, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false }));
    const fill = new THREE.Mesh(new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff3a2a, transparent: true, opacity: 0.32, depthWrite: false, toneMapped: false }));
    const line = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0.5, 0, 0), new THREE.MeshBasicMaterial({ color: 0xff2a2a, transparent: true, opacity: 0.35, depthWrite: false, toneMapped: false }));
    g.add(outer, fill, line); g.visible = false; scene.add(g); telePool.push({ g, outer, fill, line });
  }
}
function syncTele() {
  let i = 0;
  for (const t of G.tele) { if (i >= telePool.length) break; const p = telePool[i++], f = Math.max(0, Math.min(1, t.t / t.T)); p.g.visible = true; p.g.position.set(t.x, 0.14, t.z);
    if (t.k === 'line') { p.outer.visible = p.fill.visible = false; p.line.visible = true; p.g.rotation.y = -t.a; p.line.scale.set(t.len, 1, t.w); p.line.material.opacity = 0.2 + f * 0.4; }
    else { p.line.visible = false; p.outer.visible = p.fill.visible = true; p.g.rotation.y = 0; p.outer.scale.setScalar(t.r); p.fill.scale.setScalar(Math.max(0.01, t.r * f)); p.fill.material.opacity = 0.25 + f * 0.25; } }
  for (; i < telePool.length; i++) telePool[i].g.visible = false;
}

/* ---------- loot ---------- */
const lootViews = []; let lootGeo;
function syncLoot(t) {
  if (!lootGeo) lootGeo = new THREE.OctahedronGeometry(0.7, 0);
  while (lootViews.length < G.loot.length) { const g = new THREE.Group(); const gem = new THREE.Mesh(lootGeo, emiMat(0xffffff, 1.2)); gem.castShadow = true; const beam = new THREE.Mesh(cyl(0.5, 0.7, 16, 10, true), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); beam.position.y = 8; g.add(gem, beam); g.userData = { gem, beam }; scene.add(g); lootViews.push(g); }
  lootViews.forEach((g, i) => { const l = G.loot[i]; g.visible = !!l; if (!l) return; const col = RARITY[l.it.r].hex; g.userData.gem.material.color.set(col); g.userData.gem.material.emissive.set(col); g.userData.beam.material.color.set(col); g.userData.beam.visible = l.it.r >= 1;
    g.position.set(l.x, 1.3 + Math.sin(t * 3 + i) * 0.3, l.z); g.userData.gem.rotation.y = t * 2; g.userData.beam.scale.set(1, l.it.r >= 3 ? 1.4 : 0.8, 1); });
}

/* ---------- hero ---------- */
let heroG, heroLegs = [], heroAim, heroWeaponKey = '', heroMountKey = '', heroAura;
function buildHero() { heroG = new THREE.Group(); scene.add(heroG); rebuildHero(); heroAura = new THREE.Mesh(new THREE.RingGeometry(2.2, 3, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff6a2a, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); heroAura.visible = false; scene.add(heroAura); }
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
let heroWings = [], heroFly = false;
const heroKey = () => 'm' + lv('stable') + (G.S.mount || 'horse') + (G.S.skin || 'blue') + JSON.stringify(G.S.look || 0);
function rebuildHero() {
  while (heroG.children.length) heroG.remove(heroG.children[0]);
  heroLegs = []; heroWings = []; heroFly = false;
  const st = G.pads.length ? lv('stable') : 0, sk = SKINS[G.S.skin] || SKINS.blue, mt = G.S.mount || 'horse';
  const body = new Mk(); let dy = 0, legs;
  if (mt === 'horse') {
    const c = mountColors(st);
    body.add(new THREE.CapsuleGeometry(0.85, 2.2, 6, 12), c.body, 0, 2.2, 0, 0, 0, Math.PI / 2);
    body.add(new THREE.CapsuleGeometry(0.4, 1.2, 4, 8), c.body, 1.55, 3.2, 0, 0, 0, -0.55).add(new THREE.CapsuleGeometry(0.33, 0.9, 4, 8), c.body, 2.3, 3.95, 0, 0, 0, -1.3);
    body.add(box(0.22, 1.5, 0.18), c.mane, 1.3, 3.45, 0, 0, 0, -0.55).add(new THREE.CapsuleGeometry(0.15, 0.9, 3, 6), c.mane, -1.85, 2.2, 0, 0, 0, 0.6);
    body.add(sph(0.08, 0), 0x111111, 2.45, 4.1, 0.28).add(sph(0.08, 0), 0x111111, 2.45, 4.1, -0.28).add(cone(0.1, 0.35, 4), c.mane, 2.05, 4.45, 0.18).add(cone(0.1, 0.35, 4), c.mane, 2.05, 4.45, -0.18);
    if (c.horn) body.add(cone(0.12, 0.9, 6), 0xffffff, 2.5, 4.55, 0, 0, 0, -0.6);
    if (c.armor) body.add(box(1.8, 1, 1.85), c.armor, 0.1, 2.5, 0).add(box(0.7, 0.5, 0.65), c.armor, 2.25, 4.0, 0, 0, 0, -0.25);
    body.add(box(1.4, 0.3, 1.9), sk.cape, 0, 3.1, 0).add(box(1.4, 0.08, 1.95), 0xffd23a, 0, 2.97, 0);
    legs = { c: c.legs, len: 1.7, pos: [[1.1, 0.4], [1.1, -0.4], [-1.1, 0.4], [-1.1, -0.4]], y: 1.85 };
  } else { const r = mountBody(mt, body); dy = r.dy; legs = r.legs; if (r.wings) { heroWings = [makeWing(r.wings, 1), makeWing(r.wings, -1)]; } heroFly = !!r.fly; }
  addRider(body, lookOf(), sk, dy, G.S.skin === 'golden' || sk.golden);
  heroG.add(body.mesh(MAT_S));
  const lr = legs.r || 0.16, legGeo = new Mk().add(cyl(lr, lr * 0.75, legs.len, 7), legs.c, 0, -legs.len / 2, 0).add(cyl(lr + 0.01, lr + 0.02, 0.22, 7), 0x2a1a0e, 0, -legs.len, 0).geo();
  for (const [x, z] of legs.pos) { const p = new THREE.Group(); p.position.set(x, legs.y, z); const l = new THREE.Mesh(legGeo, MAT_S); l.castShadow = true; p.add(l); heroG.add(p); heroLegs.push(p); }
  for (const w of heroWings) heroG.add(w);
  heroAim = new THREE.Group(); heroAim.position.set(0.2, 4.15 + dy, 0); heroG.add(heroAim);
  heroWeaponKey = ''; heroMountKey = heroKey();
}
function syncHeroWeapon() { const W = weapon(); const key = 'w' + W.tier; if (key !== heroWeaponKey) { heroWeaponKey = key; while (heroAim.children.length) heroAim.remove(heroAim.children[0]); const wm = new THREE.Mesh(weaponGeo(W.tier), W.tier === 7 ? MAT_S : MAT); wm.castShadow = true; heroAim.add(wm); } }

/* ---------- soldiers ---------- */
const soldierMeshes = []; let soldierKey = '';
function soldierGeo(tier) { const m = new Mk(); soldierBody(m, tier, ST[tier].col); return m.geo(); }
let solIM = null;
function syncSoldiers() {
  const A = armyInfo(); const key = A.tier + ':' + QUAL.shadow;
  if (key !== soldierKey) { soldierKey = key; if (solIM) scene.remove(solIM); solIM = makeIM(soldierGeo(A.tier), MAT_S, 130, QUAL.shadow > 0); }
  let n = 0; for (const s of G.soldiers) { if (s.dead || n >= 130) continue; const bob = s.moving ? Math.abs(Math.sin(s.anim * 12)) * 0.25 : 0;
    tmpQ.setFromEuler(tmpE.set(0, -s.face, s.moving ? Math.sin(s.anim * 12) * 0.08 : (s.atk > 0 ? -0.25 : 0))); tmpM.compose(tmpV.set(s.x, bob - wetAt(s.x, s.z) * 1.1, s.z), tmpQ, tmpS.set(1.25, 1.25, 1.25)); solIM.setMatrixAt(n++, tmpM); }
  fin(solIM, n);
}

/* ---------- castle defences: palisade walls, spring traps, bomb field ---------- */
let DV = null;
const fenceStyle = l => l >= 10 ? 3 : l >= 7 ? 2 : l >= 4 ? 1 : 0;
function segGeos(style, gate) {
  const m = new MkM(), L = 10;
  const col = style === 3 ? 0xf2ead8 : style ? 0xb8b0a2 : 0x8a6a42, tw = style ? 'stone' : 'wood', roofC = style === 3 ? 0xe8b83a : 0x3a62c0;
  if (gate) {
    for (const sd of [-1, 1]) m.add(tw, cyl(1.5, 1.75, 6.6, 10), col, sd * 3, 3.3, 0).add('roof', cone(2, 2.5, 10), roofC, sd * 3, 7.85, 0).add('plain', cyl(1.6, 1.6, 0.3, 10), style === 3 ? 0xe8b83a : 0x8a857c, sd * 3, 6.6, 0);
    m.add(tw, box(4.6, 1.8, 1.8), col, 0, 5.5, 0).add('wood', box(1.75, 4.6, 0.3), 0x5a3a22, -0.92, 2.3, 0.25).add('wood', box(1.75, 4.6, 0.3), 0x5a3a22, 0.92, 2.3, 0.25).add('metal', box(3.7, 0.2, 0.4), 0x3a3a40, 0, 1.4, 0.25).add('metal', box(3.7, 0.2, 0.4), 0x3a3a40, 0, 3.4, 0.25);
    if (style === 3) m.add('plain', box(1.2, 1.7, 0.1), 0x2f62d0, 0, 5.4, 0.92).add('plain', box(1.2, 0.25, 0.12), 0xe8b83a, 0, 6.3, 0.93);
    return m.geos();
  }
  if (style === 0) { const n = 9; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (L / n), h = 3.5 + ((i * 7) % 3) * 0.35; m.add('wood', cyl(0.4, 0.44, h, 7), 0x8a6a42, x, h / 2, 0).add('wood', cone(0.4, 0.85, 7), 0x7a5a36, x, h + 0.42, 0); } m.add('wood', box(L, 0.32, 0.3), 0x6a4a2a, 0, 1.2, -0.48).add('wood', box(L, 0.32, 0.3), 0x6a4a2a, 0, 2.8, -0.48); }
  else { m.add('stone', box(L, 4.2, 1.7), col, 0, 2.1, 0); for (let i = 0; i < 4; i++) m.add('stone', box(1.15, 1.0, 1.8), col, (i - 1.5) * L / 4, 4.7, 0);
    m.add('plain', box(L, 0.25, 1.85), style === 3 ? 0xe8b83a : 0x8a857c, 0, 4.2, 0);
    if (style >= 2) { for (let i = 0; i < 7; i++) m.add('metal', cone(0.17, 1.0, 5), 0x4a4a52, (i - 3) * L / 7, 1.7, 1.3, Math.PI / 2, 0, 0); m.add('metal', box(L, 0.28, 0.1), 0x4a4a52, 0, 3.2, 0.88).add('metal', box(L, 0.28, 0.1), 0x4a4a52, 0, 1.0, 0.88); }
    if (style === 3) m.add('plain', box(1.2, 2, 0.08), 0x2f62d0, 0, 2.6, 0.9).add('plain', box(1.2, 0.25, 0.09), 0xe8b83a, 0, 3.55, 0.91); }
  return m.geos();
}
function buildDefenseViews() {
  DV = { style: -1, wall: [], gate: [], segM: [] };
  for (const sg of (G.def ? G.def.segs : [])) DV.segM.push(M(sg.x, 0, sg.z, 0, Math.PI / 2 - sg.a, 0, 1));
  const rub = new MkM(); for (let i = 0; i < 7; i++) rub.add('rockF', blob(0.7 + rr() * 0.6, 0, 0.3, i), 0x8a857c, (rr() - 0.5) * 6, 0.25, (rr() - 0.5) * 1.6); rub.add('wood', cyl(0.3, 0.35, 3.4, 6), 0x6a4a2a, -1, 0.35, 0.6, 0, 0.4, Math.PI / 2).add('wood', cyl(0.3, 0.35, 2.6, 6), 0x6a4a2a, 1.6, 0.35, -0.5, 0, -0.7, Math.PI / 2);
  DV.rubble = Object.entries(rub.geos()).map(([k, g]) => makeIM(g, MM[k], 28));
  const tb = new MkM(); tb.add('wood', box(2.5, 0.22, 2.5), 0x5a3a22, 0, 0.08, 0).add('metal', box(0.3, 0.26, 0.3), 0x3a3a40, 1.1, 0.1, 1.1).add('metal', box(0.3, 0.26, 0.3), 0x3a3a40, -1.1, 0.1, 1.1).add('metal', box(0.3, 0.26, 0.3), 0x3a3a40, 1.1, 0.1, -1.1).add('metal', box(0.3, 0.26, 0.3), 0x3a3a40, -1.1, 0.1, -1.1);
  DV.trapBase = Object.entries(tb.geos()).map(([k, g]) => makeIM(g, MM[k], 40, false));
  DV.trapPlate = makeIM(new Mk().add(box(2.0, 0.16, 2.0), 0x9a7a4a, 0, 0, 0).add(box(1.6, 0.05, 0.12), 0xd8b84a, 0, 0.1, 0).add(box(0.12, 0.05, 1.6), 0xd8b84a, 0, 0.1, 0).geo(), MAT, 40);
  const coil = new Mk(); for (let i = 0; i < 5; i++) coil.add(new THREE.TorusGeometry(0.42, 0.06, 5, 12), 0xb8bcc4, 0, i * 0.2, 0, Math.PI / 2); DV.trapCoil = makeIM(coil.geo(), MAT_METAL, 40, false);
  DV.bomb = makeIM(new Mk().add(new THREE.SphereGeometry(0.75, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0x2a2a30, 0, 0, 0).add(new THREE.TorusGeometry(0.72, 0.07, 5, 16), 0x6a6a70, 0, 0.05, 0, Math.PI / 2).add(cyl(0.08, 0.08, 0.3, 5), 0x8a6a3a, 0, 0.8, 0).geo(), MAT_METAL, 20, false);
  DV.bombLight = makeIM(sph(0.13, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 0.4, 0.2), toneMapped: false }), 20, false);
  DV.crater = makeIM(new THREE.CircleGeometry(1.6, 14).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1a1410, transparent: true, opacity: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), 20, false);
}
function setStyle(st) {
  for (const im of DV.wall.concat(DV.gate)) scene.remove(im); DV.wall = []; DV.gate = []; DV.style = st;
  if (st < 0) return;
  DV.wall = Object.entries(segGeos(st, false)).map(([k, g]) => makeIM(g, MM[k], 28)); DV.gate = Object.entries(segGeos(st, true)).map(([k, g]) => makeIM(g, MM[k], 6));
}
function syncDefense(t) {
  if (!DV || !G.def) return;
  const TS = DF.trapStats(), tr = G.def.traps; let nt = 0;
  for (let k = 0; k < Math.min(TS.n, tr.length); k++) { const tp = tr[k], f = tp.pop > 0 ? Math.sin(Math.min(1, (0.6 - tp.pop) / 0.6) * Math.PI) : 0;
    for (const im of DV.trapBase) setIM(im, nt, tp.x, 0, tp.z, k, 1); setIM(DV.trapPlate, nt, tp.x, 0.25 + f * 1.9, tp.z, k + f * 2, 1); setIM(DV.trapCoil, nt, tp.x, 0.15, tp.z, 0, 1, 0.35 + f * 9); nt++; }
  for (const im of DV.trapBase) fin(im, nt); fin(DV.trapPlate, nt); fin(DV.trapCoil, nt);
  const BS = DF.bombStats(), bo = G.def.bombs; let nb = 0, nl = 0, ncr = 0;
  for (let k = 0; k < Math.min(BS.n, bo.length); k++) { const b = bo[k]; if (b.armed) { setIM(DV.bomb, nb++, b.x, 0, b.z, k, 1); if (Math.sin(t * 6 + k) > 0.2) setIM(DV.bombLight, nl++, b.x, 0.95, b.z, 0, 1); } else setIM(DV.crater, ncr++, b.x, 0.06, b.z, k, 1); }
  fin(DV.bomb, nb); fin(DV.bombLight, nl); fin(DV.crater, ncr);
}
function ruinModel(p) {
  const T = TT[p.tt] || { col: 0x8a857c }, m = new MkM();
  m.add('stone', cyl(2.6, 3, 1, 12), 0x8a857c, 0, 0.5).add('stone', cyl(2.05, 2.45, 2.2, 12), 0x9a948a, 0, 2);
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; m.add('stone', box(0.9, 0.6 + (i % 3) * 0.7, 0.8), 0x9a948a, Math.cos(a) * 1.9, 3.2, Math.sin(a) * 1.9, 0, -a); }
  for (let i = 0; i < 8; i++) { const a = i * 0.8 + 0.3, d = 3.4 + (i % 3) * 0.8; m.add('rockF', blob(0.5 + (i % 3) * 0.25, 0, 0.3, i), 0x9a948a, Math.cos(a) * d, 0.3, Math.sin(a) * d); }
  m.add('roof', cone(2.2, 2, 8), T.col, 3.2, 0.7, -1.5, 0.9, 0.4, 0.5).add('wood', box(3, 0.25, 0.3), 0x4a3220, -2.5, 0.25, 2.2, 0, 0.6);
  const g = m.group(); g.position.set(p.x, 0, p.z); return { g, tur: null, ruin: true };
}
/* ---------- pads & buildings ---------- */
const padViews = new Map();
export function fmt(n) { n = Math.floor(n); if (n < 10000) return '' + n; if (n < 1e6) return (n / 1e3).toFixed(n < 1e5 ? 1 : 0) + 'K'; if (n < 1e9) return (n / 1e6).toFixed(n < 1e7 ? 2 : 1) + 'M'; return (n / 1e9).toFixed(2) + 'B'; }
function padCanvasDraw(pv, p) {
  const c = pv.canvas, g = c.getContext('2d'), S = c.width; g.clearRect(0, 0, S, S);
  const max = p.l >= padMax(p), cost = padCost(p), afford = G.S.coins >= cost - p.paid && !max, r = 26, pad = 10;
  const grd = g.createLinearGradient(0, 0, 0, S); grd.addColorStop(0, max ? 'rgba(110,80,10,.7)' : afford ? 'rgba(30,70,20,.72)' : 'rgba(14,18,30,.66)'); grd.addColorStop(1, max ? 'rgba(60,40,0,.7)' : afford ? 'rgba(10,40,8,.72)' : 'rgba(6,8,16,.66)');
  g.beginPath(); g.roundRect(pad, pad, S - pad * 2, S - pad * 2, r); g.fillStyle = grd; g.fill();
  g.lineWidth = 7; g.setLineDash(max ? [] : [26, 14]); g.strokeStyle = max ? '#ffd23a' : afford ? '#a6ff6a' : 'rgba(255,255,255,.85)'; g.stroke(); g.setLineDash([]);
  if (p.paid > 0 && !max) { const f = p.paid / cost; g.save(); g.beginPath(); g.roundRect(pad, pad, S - pad * 2, S - pad * 2, r); g.clip(); g.fillStyle = 'rgba(255,210,60,.38)'; g.fillRect(pad, pad + (S - pad * 2) * (1 - f), S, S); g.restore(); }
  const icon = p.kind === 'tower' ? TT[p.tt].icon : PK[p.kind].icon;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '66px sans-serif'; g.fillText(icon, S / 2, S * 0.36);
  g.font = '900 46px system-ui,sans-serif'; g.lineWidth = 8; g.strokeStyle = 'rgba(0,0,0,.65)';
  const txt = max ? 'MAX' : p.kind === 'king' ? 'FIGHT' : fmt(cost - p.paid), coinOn = !max && p.kind !== 'king';
  g.fillStyle = max ? '#ffd23a' : '#ffffff'; g.strokeText(txt, S / 2 + (coinOn ? 18 : 0), S * 0.72); g.fillText(txt, S / 2 + (coinOn ? 18 : 0), S * 0.72);
  if (coinOn) { const w = g.measureText(txt).width, cx = S / 2 + 18 - w / 2 - 26; const cg2 = g.createRadialGradient(cx - 5, S * 0.72 - 5, 2, cx, S * 0.72, 18); cg2.addColorStop(0, '#fff3a8'); cg2.addColorStop(1, '#e8a01a'); g.fillStyle = cg2; g.beginPath(); g.arc(cx, S * 0.72, 17, 0, 7); g.fill(); g.strokeStyle = '#8a5a05'; g.lineWidth = 3; g.stroke(); }
  if (p.l > 0 && p.kind !== 'expand') { g.font = '800 26px system-ui,sans-serif'; g.fillStyle = '#ffe27a'; g.textAlign = 'left'; g.fillText('Lv' + (p.kind === 'armory' ? p.l + 1 : p.l), pad + 14, pad + 24); }
  pv.tex.needsUpdate = true;
}
function getPadView(p) {
  let pv = padViews.get(p.id); if (pv) return pv;
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 192;
  const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const decal = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 6.6), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  decal.rotation.x = -Math.PI / 2; decal.position.set(p.dx, 0.1, p.dz); decal.renderOrder = 2; scene.add(decal);
  pv = { decal, canvas, tex, key: '', bkey: '', build: null }; padViews.set(p.id, pv); return pv;
}
function towerModel(p) {
  const T = TT[p.tt], l = p.l, h = 5.2 + l * 0.35, gold = l >= 10, m = new MkM();
  const TS = TSKINS[G.S.tskin] || TSKINS.classic, stone = G.S.tskin === 'dark' ? 0x6a6470 : l >= 7 ? 0xd2ccbf : 0xbab3a6, trim = l >= 4 ? 0xd8a83a : 0x8f8a80, roofC = TS.roof || (gold ? 0xe8b83a : T.col);
  m.add('stone', cyl(2.6, 3, 1, 12), 0x9a948a, 0, 0.5).add('stone', cyl(2.05, 2.45, h, 14), stone, 0, h / 2 + 0.5).add('plain', cyl(2.5, 2.5, 0.35, 14), trim, 0, h + 0.6);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; m.add('stone', box(0.75, 0.85, 0.7), stone, Math.cos(a) * 2.15, h + 1.2, Math.sin(a) * 2.15, 0, -a); }
  m.add('wood', box(0.3, 1.1, 0.8), 0x4a3220, 0, 1.05, 2.25).add('plain', box(0.22, 0.8, 0.5), 0x1a1612, 0, h * 0.62, 2.07).add('plain', box(0.22, 0.8, 0.5), 0x1a1612, 0, h * 0.62, -2.07);
  if (l >= 4) m.add('plain', box(0.1, 2.2, 1.4), T.col, 2.45, h * 0.6, 0).add('plain', box(0.12, 0.2, 1.45), 0xffd23a, 2.47, h * 0.6 + 1.1, 0);
  if (l >= 7) { m.add('stone', cyl(3, 3.2, 0.8, 14), trim, 0, 1.3).add('plain', box(0.1, 2.2, 1.4), T.col, -2.45, h * 0.6, 0); }
  const base = m.group();
  const tur = new THREE.Group(); tur.position.y = h + 1.2; const tm = new MkM(); let glow = null;
  switch (p.tt) {
    case 'archer': tm.add('wood', cyl(1.8, 1.8, 0.35, 12), 0x8a6a42, 0, 0.1).add('wood', box(2.2, 0.25, 0.25), 0x6a3a12, 0.4, 0.8).add('plain', new THREE.TorusGeometry(1, 0.08, 4, 12, Math.PI), 0x5a2a0a, 1.1, 0.8, 0, Math.PI / 2, 0, -Math.PI / 2); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.78; tm.add('wood', cyl(0.1, 0.1, 2.2, 5), 0x6a4a2a, Math.cos(a) * 1.5, 1.2, Math.sin(a) * 1.5); } tm.add('roof', cone(2.4, 2.2, 8), roofC, 0, 3.3); break;
    case 'cannon': tm.add('wood', box(1.9, 0.8, 1.7), 0x6a4a2a, 0, 0.4).add('metal', cyl(0.45, 0.62, 2.7, 12), gold ? 0xd8a82a : 0x2b2f38, 1.1, 1.0, 0, 0, 0, Math.PI / 2 - 0.1).add('metal', cyl(0.56, 0.56, 0.3, 12), 0x1a1a1a, 2.45, 1.12, 0, 0, 0, Math.PI / 2); break;
    case 'frost': glow = new THREE.Mesh(new THREE.OctahedronGeometry(1.2, 0), emiMat(0x7fe4ff, 1.2)); glow.scale.set(1, 1.7, 1); glow.position.y = 2.2; tm.add('stone', cyl(1.2, 1.5, 0.5, 8), 0x9fc0dc, 0, 0.2); for (let i = 0; i < 4; i++) { const a = i * 1.57; tm.add('crys', new THREE.OctahedronGeometry(0.35, 0), 0x9fe8ff, Math.cos(a) * 1.2, 0.8, Math.sin(a) * 1.2, 0, 0, 0, 0.7, 1.5, 0.7); } break;
    case 'flame': tm.add('metal', cyl(1.4, 0.9, 1, 12), gold ? 0xd8a82a : 0x3a3a3a, 0, 0.5); glow = new THREE.Mesh(cone(1, 2.2, 8), emiMat(0xff6a1a, 2)); glow.position.y = 1.9; break;
    case 'tesla': for (let i = 0; i < 4; i++) tm.add('metal', new THREE.TorusGeometry(0.75 - i * 0.1, 0.12, 6, 14), 0xc87a3a, 0, 0.4 + i * 0.5, 0, Math.PI / 2); tm.add('wood', cyl(0.3, 0.3, 2.4, 8), 0x7a5a3a, 0, 1.2); glow = new THREE.Mesh(sph(0.7, 1), emiMat(0xfff27a, 2)); glow.position.y = 2.8; break;
    case 'mortar': tm.add('wood', cyl(1.5, 1.7, 0.6, 10), 0x5a4a3a, 0, 0.3).add('metal', cyl(0.9, 1.1, 1.8, 12), gold ? 0xd8a82a : 0x3a3a3a, 0.4, 1.3, 0, 0, 0, -0.5); break;
    case 'laser': tm.add('metal', cyl(1.3, 1.5, 0.5, 10), 0xdadfe8, 0, 0.25).add('metal', box(0.4, 1.4, 0.4), 0xdadfe8, 0, 1); glow = new THREE.Mesh(new THREE.OctahedronGeometry(0.9, 0), emiMat(0xff4ab8, 1.8)); glow.scale.set(1.6, 0.8, 0.8); glow.position.set(0.6, 1.9, 0); break;
    case 'missile': tm.add('metal', box(1.6, 1.2, 1.8), gold ? 0xd8a82a : 0x8a94a4, 0.2, 0.8); for (const z of [-0.5, 0, 0.5]) tm.add('metal', cyl(0.22, 0.22, 1.9, 8), 0x3a3f48, 0.6, 1.0, z, 0, 0, Math.PI / 2 - 0.3); break;
  }
  if (Object.keys(tm.g).length) tur.add(tm.group()); if (glow) { glow.castShadow = true; tur.add(glow); }
  const g = new THREE.Group(); g.add(base); g.add(tur); g.position.set(p.x, 0, p.z);
  return { g, tur, glow };
}
function house(m, w, d, h, wall, roofC, x = 0, z = 0) {
  m.add('stone', box(w, 1.2, d), 0xa8a196, x, 0.6, z).add('plain', box(w - 0.1, h - 1.2, d - 0.1), wall, x, 1.2 + (h - 1.2) / 2, z);
  for (const sx of [-1, 1]) { m.add('wood', box(0.25, h - 1.2, 0.25), 0x5a3a22, x + sx * (w / 2 - 0.05), 1.2 + (h - 1.2) / 2, z + d / 2); m.add('wood', box(0.25, h - 1.2, 0.25), 0x5a3a22, x + sx * (w / 2 - 0.05), 1.2 + (h - 1.2) / 2, z - d / 2); }
  m.add('wood', box(w + 0.1, 0.25, d + 0.1), 0x5a3a22, x, h, z).add('wood', box(w + 0.1, 0.22, 0.22), 0x5a3a22, x, 1.25, z + d / 2 + 0.02);
  m.add('roof', cone(Math.max(w, d) * 0.78, 2.6, 4), roofC, x, h + 1.3, z, 0, Math.PI / 4, 0, w / Math.max(w, d) * 1.05, 1, d / Math.max(w, d) * 1.05);
}
function windows(g, list) { for (const [x, y, z] of list) { const w = new THREE.Mesh(box(0.7, 0.9, 0.08), MAT_GLASS); w.position.set(x, y, z); g.add(w); } }
function buildingModel(p) {
  const l = p.l, m = new MkM(); let glow = null, spin = null; const wins = [];
  switch (p.kind) {
    case 'mine': {
      m.add('rockF', blob(3.4, 1, 0.22, 3, 0.7), 0x8a857c, 0, 1.2, -0.5).add('plain', box(2.4, 2.4, 0.4), 0x1a1612, 0, 1.3, 2.6);
      m.add('wood', box(0.35, 2.9, 0.35), 0x6a4423, -1.35, 1.45, 2.8).add('wood', box(0.35, 2.9, 0.35), 0x6a4423, 1.35, 1.45, 2.8).add('wood', box(3.2, 0.38, 0.45), 0x6a4423, 0, 2.9, 2.8);
      m.add('metal', box(0.12, 0.08, 4), 0x6a6a6a, -0.5, 0.05, 4.2).add('metal', box(0.12, 0.08, 4), 0x6a6a6a, 0.5, 0.05, 4.2).add('wood', box(1.5, 0.9, 1.1), 0x5a4a3a, 0, 0.75, 4.6).add('metal', sph(0.65, 0), 0xffc83a, 0, 1.25, 4.6, 0, 0, 0, 1, 0.5, 0.8);
      for (let i = 0; i < Math.min(l, 10); i++) { const a = i * 1.7, r = 3.6 + (i % 2) * 0.6; m.add('metal', sph(0.42 + i * 0.03, 0), 0xffc83a, Math.cos(a) * r, 0.3, Math.sin(a) * r * 0.6 - 0.5); }
      break; }
    case 'armory': house(m, 6, 4.6, 4, 0xe8dcc0, 0xa8322a); m.add('wood', box(1.4, 2.2, 0.15), 0x4a3220, 0, 2.3, 2.35); m.add('metal', box(2.2, 0.28, 0.28), 0x333333, 0, 3.4, 2.45, 0, 0, 0.6).add('metal', box(2.2, 0.28, 0.28), 0x333333, 0, 3.4, 2.45, 0, 0, -0.6);
      wins.push([-2, 2.6, 2.33], [2, 2.6, 2.33]); if (l >= 10) m.add('plain', box(6.3, 0.25, 4.9), 0xe2b33a, 0, 4.05); if (l >= 25) house(m, 2.6, 2.6, 5.5, 0xe8dcc0, 0xa8322a, 3.6, -1.6); break;
    case 'barracks': house(m, 7.5, 4.2, 3.6, 0xd8c8a8, 0x3a62c0); m.add('wood', box(1.4, 2, 0.15), 0x3a2414, 0, 2.2, 2.15); wins.push([-2.4, 2.4, 2.13], [2.4, 2.4, 2.13]);
      for (let i = 0; i < Math.min(5, Math.ceil(l / 6)); i++) m.add('wood', cyl(0.06, 0.06, 4, 4), 0x5a3a1a, -3 + i * 1.5, 2, 2.8).add('plain', box(0.05, 0.8, 1.1), 0x2f62d0, -3 + i * 1.5, 3.5, 3.35); break;
    case 'stable': m.add('wood', box(6.4, 3.8, 4.6), 0xa8402e, 0, 1.9).add('roof', cone(4.6, 2.4, 4), 0x5a3a2a, 0, 4.9, 0, 0, Math.PI / 4, 0, 1, 1, 0.8);
      m.add('plain', box(2.2, 2.6, 0.15), 0xf2efe8, 0, 1.3, 2.32).add('plain', box(2.2, 0.2, 0.2), 0xa8402e, 0, 1.3, 2.36, 0, 0, 0.85).add('plain', box(2.2, 0.2, 0.2), 0xa8402e, 0, 1.3, 2.36, 0, 0, -0.85);
      for (let i = 0; i < 6; i++) m.add('wood', box(0.2, 1.2, 0.2), 0x8a6a3a, -3.6 + i * 1.45, 0.6, 3.8); m.add('wood', box(7.5, 0.15, 0.15), 0x8a6a3a, 0, 1, 3.8); break;
    case 'smith': m.add('stone', box(5.2, 3, 4.2), 0x9a948a, 0, 1.5).add('wood', box(5.6, 0.4, 4.6), 0x5a3a2a, 0, 3.1).add('roof', cone(3.9, 1.8, 4), 0x6a6a6a, 0, 4.2, 0, 0, Math.PI / 4, 0, 1, 1, 0.8);
      m.add('stone', cyl(0.7, 0.85, 4, 10), 0x7a756c, 1.7, 4.6, -1.1).add('metal', box(1.1, 0.6, 0.6), 0x333333, -1.7, 0.85, 2.7).add('metal', box(0.5, 0.6, 0.4), 0x333333, -1.7, 0.3, 2.7);
      glow = new THREE.Mesh(box(2, 1, 0.3), emiMat(0xff7a1a, 2)); glow.position.set(0.6, 1.1, 2.12); break;
    case 'shrine': m.add('stone', cyl(2.6, 3, 0.8, 10), 0x8f8a80, 0, 0.4).add('stone', cyl(1.8, 2.2, 0.6, 10), 0xa8a39a, 0, 1.1);
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.78; m.add('stone', box(0.55, 3.4 + l * 0.15, 0.55), 0x9a958b, Math.cos(a) * 2, 2.6, Math.sin(a) * 2).add('crys', new THREE.OctahedronGeometry(0.3, 0), 0xb07aff, Math.cos(a) * 2, 4.5 + l * 0.15, Math.sin(a) * 2); }
      spin = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), emiMat(0xb07aff, 1.4 + l * 0.1)); spin.position.y = 4.5 + l * 0.1; spin.scale.set(1, 1.6, 1); break;
  }
  const g = new THREE.Group(); if (Object.keys(m.g).length) g.add(m.group()); if (glow) g.add(glow); if (spin) { spin.castShadow = true; g.add(spin); } windows(g, wins);
  g.position.set(p.x, 0, p.z);
  return { g, tur: null, glow: glow || spin, spin };
}
function flagModel(p) {
  const g = new THREE.Group(), m = new MkM();
  if (p.kind === 'king') { m.add('stone', box(3.4, 1, 3.4), 0x5a2a2a, 0, 0.5).add('plain', box(2.4, 3.6, 0.5), 0xc8302a, 0, 2.8, -1.2).add('plain', box(2.4, 1.2, 2.4), 0xc8302a, 0, 1.6).add('metal', cone(0.5, 1, 4), 0xffd23a, -1, 4.8, -1.2).add('metal', cone(0.5, 1, 4), 0xffd23a, 1, 4.8, -1.2).add('metal', cone(0.5, 1.2, 4), 0xffd23a, 0, 5, -1.2); g.add(m.group()); g.position.set(p.x, 0, p.z - 5); }
  else { m.add('wood', cyl(0.13, 0.13, 7, 6), 0x7a5a3a, 0, 3.5).add('plain', box(2.6, 1.6, 0.08), 0x2f62d0, 1.35, 6, 0).add('plain', box(2.6, 0.2, 0.1), 0xffd23a, 1.35, 5.2, 0).add('metal', sph(0.25, 0), 0xffd23a, 0, 7.1).add('rockF', blob(0.8, 0, 0.3, 2), 0x8a857c, 0, 0.3); g.add(m.group()); g.position.set(p.x + 4, 0, p.z - 2); }
  return { g, tur: null };
}
let holesKey = '';
function syncPads(t) {
  const holes = [];
  for (const p of G.pads) {
    const vis = padVisible(p); let pv = padViews.get(p.id);
    if (vis || p.l > 0) { holes.push([p.dx, p.dz]); if (p.kind !== 'expand' && p.kind !== 'king') holes.push([p.x, p.z]); }
    if (!vis && !pv) continue;
    pv = getPadView(p);
    const hasBuild = p.l > 0 || p.kind === 'expand' || p.kind === 'king';
    pv.decal.visible = vis && (p.l < padMax(p) || p.kind !== 'expand');
    const bkey = vis || p.l > 0 ? p.kind + p.l + (vis ? 'v' : '') + (p.down ? 'd' : '') : '';
    if (bkey !== pv.bkey) {
      pv.bkey = bkey; if (pv.build) { scene.remove(pv.build.g); pv.build = null; }
      if (hasBuild && (vis || p.l > 0) && !(p.kind === 'expand' && !vis) && !(p.kind === 'king' && !vis)) { pv.build = p.down ? ruinModel(p) : p.kind === 'tower' ? towerModel(p) : (p.kind === 'expand' || p.kind === 'king') ? flagModel(p) : buildingModel(p); scene.add(pv.build.g); pv.pop = 1; }
    }
    if (pv.build) {
      if (pv.build.ruin && Math.random() < 0.15 && Math.abs(p.x - camX) < 80 && Math.abs(p.z - camZ) < 100) spawnPart(p.x + (Math.random() - 0.5) * 3, 3, p.z + (Math.random() - 0.5) * 3, 0, 3, 0, 0x6a6a6a, 0.9, 1.6, -1.5);
      if (pv.pop > 0) { pv.pop = Math.max(0, pv.pop - 0.05); const s = 1 + Math.sin(pv.pop * Math.PI) * 0.25; pv.build.g.scale.set(s, 1 + Math.sin(pv.pop * Math.PI) * 0.35, s); }
      if (pv.build.tur && p.kind === 'tower') pv.build.tur.rotation.y = -p.ang;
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
  const hk = holes.length + ':' + G.S.ring + ':' + Math.round(camX / 20) + ':' + Math.round(camZ / 20); if (hk !== holesKey) { holesKey = hk; holes.sort((a, b) => ((a[0] - camX) ** 2 + (a[1] - camZ) ** 2) - ((b[0] - camX) ** 2 + (b[1] - camZ) ** 2)); setGrassHoles(holes.slice(0, 96)); }
}
export function rebuildAll() {
  for (const [, pv] of padViews) { scene.remove(pv.decal); if (pv.build) scene.remove(pv.build.g); }
  padViews.clear(); soldierKey = ''; heroMountKey = ''; holesKey = ''; buildCastle(); fogR = RINGS[G.S.ring]; rebuildHero(); if (G.def) buildWalls5();
}

/* ---------- particles, chunks, splats, fx ---------- */
const parts = [], orbs = [], chunks = [], splats = [];
function spawnPart(x, y, z, vx, vy, vz, col, size, life, grav = 22) { if (parts.length >= 1000) parts.shift(); parts.push({ x, y, z, vx, vy, vz, col: new C3(col), size, life, max: life, grav, rot: Math.random() * 6 }); }
function burst(x, y, z, col, n, sp, size = 0.3, up = 6) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = sp * (0.3 + Math.random() * 0.7); spawnPart(x, y, z, Math.cos(a) * s, up + Math.random() * sp * 0.7, Math.sin(a) * s, col, size * (0.6 + Math.random() * 0.8), 0.4 + Math.random() * 0.5); } }
function confetti(x, y, z, n = 40) { const cols = [0xff4a4a, 0xffd23a, 0x4ad0ff, 0x7aff5a, 0xff7ae0, 0xffffff]; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 4 + Math.random() * 9; spawnPart(x, y, z, Math.cos(a) * s, 10 + Math.random() * 10, Math.sin(a) * s, cols[i % cols.length], 0.35, 1.2 + Math.random() * 0.6, 18); } }
function flash(x, y, z, col, r, life = 0.25) { orbs.push({ x, y, z, col: new C3(col), r, life, max: life }); }
function ringFx(x, z, r, col, life = 0.45, y = 0.3) { const it = ringPool.find(o => o.life <= 0) || ringPool[0]; it.life = life; it.max = life; it.r = r; it.m.material.color.set(col); it.m.position.set(x, y, z); it.m.visible = true; }
function beamFx(x1, y1, z1, x2, y2, z2, col, w, life = 0.09) { const it = beamPool.find(o => o.life <= 0) || beamPool[0]; it.life = life; it.max = life; const m = it.m; m.material.color.set(col); m.position.set(x1, y1, z1); const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1, L = Math.hypot(dx, dy, dz); m.scale.set(L, w, w); m.quaternion.setFromUnitVectors(XAX, tmpV.set(dx / L, dy / L, dz / L)); m.visible = true; }
function carrotSplat(d) {
  const s = d.sz * 1.35, n = d.boss ? 14 : 4 + Math.floor(Math.random() * 3), col = new C3(d.col);
  for (let i = 0; i < n; i++) { if (chunks.length > 340) chunks.shift(); const a = Math.random() * 6.28, sp = 4 + Math.random() * 6; chunks.push({ x: d.x, y: d.y + s * (0.6 + Math.random() * 1.4), z: d.z, vx: Math.cos(a) * sp, vy: 7 + Math.random() * 7, vz: Math.sin(a) * sp, rx: Math.random() * 6, ry: Math.random() * 6, wr: (Math.random() - 0.5) * 18, s: s * (0.5 + Math.random() * 0.6), life: 1.6 + Math.random() * 0.6, col: i % 4 === 3 ? new C3(0x4cb02e) : col.clone().multiplyScalar(0.8 + Math.random() * 0.3) }); }
  if (splats.length > 200) splats.shift(); splats.push({ x: d.x + (Math.random() - 0.5), z: d.z + (Math.random() - 0.5), r: s * (1.1 + Math.random() * 0.6) * (d.boss ? 2.5 : 1), life: 5, col: new C3(0xe0601a).multiplyScalar(0.7 + Math.random() * 0.2), rot: Math.random() * 6 });
  burst(d.x, d.y + s, d.z, 0xffa040, 6, 8, 0.18, 6);
}
let shake = 0, coinPulse = 0;
export function handleEvents(evs) {
  handleEvents5(evs);
  for (const [t, d] of evs) {
    switch (t) {
      case 'kill': carrotSplat(d); burst(d.x, d.y + d.sz * 2.4, d.z, 0x4cb02e, d.boss ? 20 : 3, 7, 0.22); if (d.boss) { flash(d.x, 3, d.z, 0xffb04a, 10, 0.5); ringFx(d.x, d.z, 18, 0xffd23a, 0.8); shake = 0.6; } break;
      case 'hit': burst(d.x, d.y, d.z, d.col, 2, 6, 0.18, 3); break;
      case 'explode': flash(d.x, 1.2, d.z, d.col, d.r * 0.6, d.small ? 0.15 : 0.28); ringFx(d.x, d.z, d.r, d.col, 0.4); burst(d.x, 0.8, d.z, d.col, d.small ? 4 : 12, d.r * 1.6, 0.35); if (!d.small) burst(d.x, 0.8, d.z, 0x555555, 6, d.r, 0.5, 4); break;
      case 'frost': ringFx(d.x, d.z, d.r, 0x9fe8ff, 0.35); burst(d.x, 1.5, d.z, 0xcff4ff, 6, 8, 0.25); break;
      case 'beam': { const ex = d.x1 + Math.cos(d.a) * d.len, ez = d.z1 + Math.sin(d.a) * d.len; beamFx(d.x1, d.y, d.z1, ex, d.y - 1.2, ez, d.col, d.w); break; }
      case 'bolt': { const P = d.pts; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], mx = (a[0] + b[0]) / 2 + (Math.random() - 0.5) * 2, my = (a[1] + b[1]) / 2 + Math.random() * 2, mz = (a[2] + b[2]) / 2 + (Math.random() - 0.5) * 2; beamFx(a[0], a[1], a[2], mx, my, mz, 0xfff27a, 0.18, 0.14); beamFx(mx, my, mz, b[0], b[1], b[2], 0xfff27a, 0.18, 0.14); flash(b[0], b[1], b[2], 0xfff27a, 1, 0.12); } break; }
      case 'heal': ringFx(d.x, d.z, 9, 0xc08aff, 0.6); break;
      case 'levelup': { const p = d.pad; const x = p.kind === 'expand' || p.kind === 'king' ? p.dx : p.x, z = p.kind === 'expand' || p.kind === 'king' ? p.dz : p.z; confetti(x, 4, z, p.kind === 'expand' ? 90 : 45); ringFx(p.dx, p.dz, 7, 0xffd23a, 0.6); flash(p.dx, 1, p.dz, 0xffe27a, 2.2, 0.25); if (p.kind === 'stable') rebuildHero(); if (p.kind === 'castle') buildCastle(); break; }
      case 'coin': coinPulse = 0.15; break;
      case 'chest': confetti(d.x, 2, d.z, 30); flash(d.x, 1.5, d.z, 0xffe27a, 3, 0.3); ringFx(d.x, d.z, 6, 0xffd23a, 0.5); break;
      case 'storm': ringFx(d.x, d.z, 20, 0x9fd8ff, 0.7); break;
      case 'castleHurt': shake = Math.max(shake, 0.25); break;
      case 'heroHurt': flash(G.hero.x, 3, G.hero.z, 0xff3a3a, 1.5, 0.12); break;
      case 'heroDown': burst(G.hero.x, 2, G.hero.z, 0xff3a3a, 20, 10); break;
      case 'soldierDown': burst(d.x, 1, d.z, 0x8a9ab0, 8, 6); break;
      case 'shoot': if (d.k === 'cannon' || d.k === 'rocket' || d.k === 'musket') burst(d.x, 6, d.z, 0xdddddd, 3, 3, 0.45, 3); break;
      case 'charge': ringFx(G.hero.x, G.hero.z, 4, 0xffd23a, 0.3); break;
      case 'slam': ringFx(d.x, d.z, d.r, 0xffb04a, 0.55); ringFx(d.x, d.z, d.r * 0.6, 0xffffff, 0.35); flash(d.x, 1, d.z, 0xffc07a, d.r * 0.5, 0.25); burst(d.x, 0.5, d.z, 0x9a8a6a, 26, 14, 0.45, 8); shake = Math.max(shake, 0.35); break;
      case 'cry': ringFx(d.x, d.z, 14, 0xff6a2a, 0.7); ringFx(d.x, d.z, 22, 0xffd23a, 0.9); break;
      case 'bossFan': ringFx(d.x, d.z, 10, 0x7aff4a, 0.4); break;
      case 'summon': ringFx(d.x, d.z, 6, 0xc08aff, 0.5); burst(d.x, 1, d.z, 0x8a5a2a, 14, 8, 0.4); break;
      case 'loot': flash(G.hero.x, 3, G.hero.z, RARITY[d.it.r].hex, 2.2, 0.3); break;
      case 'look': rebuildAll(); break;
      case 'dungeonIn': case 'dungeonOut': camX = G.hero.x; camZ = G.hero.z; break;
      case 'treasure': confetti(d.x, 1, d.z, 40); burst(d.x, 0.5, d.z, 0x8a6a3a, 20, 8, 0.4); break;
      case 'hlevel': confetti(G.hero.x, 6, G.hero.z, 60); ringFx(G.hero.x, G.hero.z, 10, 0x4ad0ff, 0.8); break;
      case 'towerDown': { const p = d.pad; burst(p.x, 4, p.z, 0xb8b0a2, 30, 12, 0.6, 10); burst(p.x, 2, p.z, 0x6a6a6a, 18, 6, 0.9, 3); flash(p.x, 4, p.z, 0xffb04a, 6, 0.35); ringFx(p.x, p.z, 9, 0xffa04a, 0.5); shake = Math.max(shake, 0.45); break; }
      case 'towerUp': { const p = d.pad; ringFx(p.x, p.z, 7, 0x7aff8a, 0.6); confetti(p.x, 6, p.z, 25); break; }
      case 'spring': ringFx(d.x, d.z, 4, 0xffe27a, 0.35); burst(d.x, 0.6, d.z, 0xc8a060, 10, 8, 0.28, 9); break;
      case 'bombBoom': if (splats.length < 200) splats.push({ x: d.x, z: d.z, r: 2.6, life: 5, col: new C3(0x2a2018), rot: Math.random() * 6 }); shake = Math.max(shake, 0.35); break;
      case 'bombUp': { const b = G.def.bombs[d.k]; if (b) burst(b.x, 0.6, b.z, 0x8a7a5a, 6, 4, 0.25); break; }
      case 'ambush': shake = Math.max(shake, 0.3); break;
    }
  }
}

/* ---------- per-frame sync ---------- */
let camX = 0, camZ = 30, titleAng = 0, fogR = RINGS[1];
function setIM(im, i, x, y, z, ry, s, sy) { tmpQ.setFromEuler(tmpE.set(0, ry, 0)); tmpS.set(s, sy === undefined ? s : sy, s); tmpM.compose(tmpV.set(x, y, z), tmpQ, tmpS); im.setMatrixAt(i, tmpM); }
function setIMq(im, i, x, y, z, q, sx, sy, sz) { tmpS.set(sx, sy, sz); tmpM.compose(tmpV.set(x, y, z), q, tmpS); im.setMatrixAt(i, tmpM); }
const qTmp = new THREE.Quaternion(), dirV = new V();
function qFromDir(dx, dy, dz) { const L = Math.hypot(dx, dy, dz) || 1; return qTmp.setFromUnitVectors(XAX, dirV.set(dx / L, dy / L, dz / L)); }
const fin = (im, n) => { im.count = n; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; };
export let camZoom = 1, camMode = 'normal', photoAng = Math.PI / 2;
export function setCamMode(m) { camMode = m; }
export function rotatePhoto(d) { photoAng += d; }
export function setZoom(z) { camZoom = z; }
function ringAt(x, z) { const r = Math.hypot(x, z); for (let k = 1; k <= MAX_RING; k++) if (r < RINGS[k]) return k; return MAX_RING; }

export function render(dt, t, mode) {
  const h = G.hero;
  const targetR = RINGS[G.S.ring]; fogR += (targetR - fogR) * Math.min(1, dt * 1.2);
  const portrait = window.innerWidth < window.innerHeight;
  let fx = h.x, fz = h.z;
  if (mode === 'title') { titleAng += dt * 0.07; fx = Math.cos(titleAng) * 26; fz = Math.sin(titleAng) * 26 + 6; }
  camX += (fx - camX) * Math.min(1, dt * 5); camZ += (fz - camZ) * Math.min(1, dt * 5);
  const dist = (portrait ? 1.7 : 1.25) * camZoom * (mode === 'title' ? 0.85 : 1); let sx = 0, sz = 0; if (shake > 0) { shake -= dt; sx = (Math.random() - 0.5) * shake * 2; sz = (Math.random() - 0.5) * shake * 2; }
  if (camMode === 'creator') { const f = h.face + 0.42, d = portrait ? 7.4 : 6; camera.position.set(h.x + Math.cos(f) * d, 8.4, h.z + Math.sin(f) * d); camera.lookAt(h.x, portrait ? 4.6 : 5.6, h.z); }
  else if (camMode === 'photo') { const d = 60 * camZoom, el = 0.35 + 0.5 * Math.min(1, camZoom); camera.position.set(camX + Math.cos(photoAng) * d * Math.cos(el), Math.max(3, d * Math.sin(el)), camZ + Math.sin(photoAng) * d * Math.cos(el)); camera.lookAt(camX, 3, camZ); }
  else { const zk = Math.min(1, Math.max(0, (camZoom - 0.3) / 0.7)); camera.position.set(camX + sx, 50 * dist * (0.5 + 0.5 * zk), camZ + 34 * dist * (1.3 - 0.3 * zk) + sz); camera.lookAt(camX, (1 - zk) * 3, camZ - 4 * zk); }
  const env = updateEnv(dt, t, camX, camZ, G.tod, ringAt(h.x, h.z), fogR, !!G.raid);
  setGroundVisible(!G.dungeon && !G.inCastle); syncDecor(camX, camZ); syncDefense(t); setFogCenter(camX, camZ);
  updateLandmarks(t, camX, camZ, (x, y, z) => spawnPart(x, y, z, (Math.random() - 0.5) * 2, 5 + Math.random() * 3, (Math.random() - 0.5) * 2, 0x4a4040, 2.2, 3.5, -0.6));
  updateMatTime(timeMats, t);
  MAT_GLASS.emissiveIntensity = (0.1 + Math.min(1, Math.max(0, (env.night - 0.1) * 5)) * 2.2) * (G.def && G.def.blackT > 0 ? 0.08 : 1);
  frame5(dt, t, env.night);
  castleFlags.forEach((f, i) => { f.rotation.y = Math.sin(t * 3 + i) * 0.35; });
  if (heroMountKey !== heroKey()) rebuildHero();
  syncHeroWeapon();
  heroG.visible = !h.dead;
  const bob = h.moving ? Math.abs(Math.sin(h.anim * 13)) * 0.3 : Math.sin(t * 2) * 0.03;
  heroG.position.set(h.x, bob + (h.jy || 0) + (h.vy || 0) + (heroFly ? 3.2 + wallLift(h.x, h.z) + Math.sin(t * 2) * 0.4 : -wetAt(h.x, h.z) * 1.1), h.z); heroG.rotation.y = -h.face; heroG.scale.setScalar(1.3);
  heroWings.forEach(w => { w.rotation.x = w.userData.side * (Math.sin(t * (h.moving ? 9 : 4)) * 0.6); });
  heroG.rotation.z = h.dashT > 0 ? -0.15 : 0;
  heroLegs.forEach((lg, i) => { lg.rotation.z = heroFly ? 0.5 : h.moving ? Math.sin(h.anim * 13 + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.6 : 0; });
  heroAim.rotation.y = -(h.aim - h.face);
  heroAura.visible = G.cryT > 0 && !h.dead; if (heroAura.visible) { heroAura.position.set(h.x, 0.3, h.z); heroAura.rotation.y = t * 2; heroAura.material.opacity = 0.35 + Math.sin(t * 8) * 0.15; }
  if (h.dashT > 0) for (let i = 0; i < 3; i++) spawnPart(h.x + (Math.random() - 0.5) * 2, 0.6, h.z + (Math.random() - 0.5) * 2, 0, 3, 0, 0xc8b48a, 0.5, 0.5, 2);
  syncSoldiers(); syncPads(t); syncTele(); syncLoot(t);
  const gp = G.guide && G.guide.pad;
  if (gp && mode === 'play' && G.S.coins >= G.guide.cost * 0.999 && G.curPad !== gp) { guideArrow.visible = true; guideArrow.position.set(gp.dx, 4.5 + Math.abs(Math.sin(t * 4)) * 1.5, gp.dz); guideArrow.rotation.y = t * 2; } else guideArrow.visible = false;
  let nb = 0, nl = 0, nh = 0, ns = 0, nr = 0, nc = 0, nbo = 0, nm = 0, bars = 0, nram = 0, nn = 0; const cnt = { hm: 0, ca: 0, bd: 0, w: [0, 0, 0, 0, 0, 0] };
  const camQ = camera.quaternion; const right = new V(1, 0, 0).applyQuaternion(camQ);
  for (const e of G.enemies) {
    if (nb >= MAXE) break;
    const s = e.sz * 1.35, hop = e.air ? Math.sin(e.anim * 3) * 0.4 : (e.stunT > 0 || e.emT > 0 ? 0 : Math.abs(Math.sin(e.anim * 11)) * 0.22 * s);
    const em = e.emT > 0 ? Math.min(1, e.emT / 0.55) : 0, lf = e.launch ? Math.min(1, e.launch.t / e.launch.T) : 0, wet = e.air ? 0 : wetAt(e.x, e.z);
    if (em > 0 && Math.random() < 0.35) spawnPart(e.x + (Math.random() - 0.5) * 1.6, 0.3, e.z + (Math.random() - 0.5) * 1.6, (Math.random() - 0.5) * 4, 4 + Math.random() * 3, (Math.random() - 0.5) * 4, 0x6a4a2e, 0.28, 0.5);
    const y = (e.air ? 4.2 : 0) + hop - em * 2.7 * s + (lf ? Math.sin(lf * Math.PI) * e.launch.h : 0) - wet * 1.1, ry = -e.face;
    if (e.T.nest) { if (nn < 12) { const pu = 1 + Math.sin(t * 3 + e.x) * 0.04 + (e.hitT > 0 ? 0.1 : 0); setIM(IM.nest, nn++, e.x, -em * 2, e.z, e.anim * 0.1, e.sz * pu, e.sz * pu); }
      if (e.hp < e.max && bars < 700) { const f = e.hp / e.max, w = 5, by = 4.5; setIMq(IM.barBg, bars, e.x, by, e.z, camQ, w + 0.15, 0.4, 1); setIMq(IM.barFg, bars, e.x - right.x * (1 - f) * w / 2, by, e.z - right.z * (1 - f) * w / 2, camQ, w * f, 0.3, 1); IM.barFg.setColorAt(bars, tmpC.set(0xc08a4a)); bars++; } continue; }
    const sq = e.hitT > 0 ? 1 + e.hitT * 2 : 1, atk = e.atk > 0 ? e.atk * 1.6 : 0, wob = e.stunT > 0 ? Math.sin(t * 20) * 0.25 : 0;
    tmpQ.setFromEuler(tmpE.set(wob + lf * 9.5, ry, -atk * 0.6 + (e.windT > 0 ? -0.3 : 0))); tmpS.set(s / Math.sqrt(sq), s * sq, s / Math.sqrt(sq)); tmpM.compose(tmpV.set(e.x, y, e.z), tmpQ, tmpS);
    IM.body.setMatrixAt(nb, tmpM); IM.face.setMatrixAt(nb, tmpM);
    const c = tmpC.set(e.col || e.T.col);
    if (e.blood) c.lerp(tmpC2.set(0xd01a1a), 0.45);
    if (e.hitT > 0) c.setRGB(3, 3, 3); else if (e.stunT > 0) c.lerp(new C3(0xffff80), 0.35); else if (e.slowT > 0) c.multiply(new C3(0.55, 0.85, 1.6)); else if (e.burnT > 0) c.multiply(new C3(1.2, 0.6, 0.4));
    IM.body.setColorAt(nb, c);
    if (!e.air) for (const side of [-1, 1]) { const sw = e.stunT > 0 ? 0 : Math.sin(e.anim * 11 + (side > 0 ? 0 : Math.PI)) * 0.7; tmpQ.setFromEuler(tmpE.set(0, ry, sw)); tmpM.compose(tmpV.set(e.x - Math.sin(e.face) * side * 0.28 * s, y + 0.5 * s - (e.air ? 4.2 : 0), e.z + Math.cos(e.face) * side * 0.28 * s), tmpQ, tmpS.set(s, s, s)); IM.leg.setMatrixAt(nl++, tmpM); }
    const fx2 = Math.cos(e.face), fz2 = Math.sin(e.face);
    if (e.T.helmet && nh < 120) setIM(IM.helmet, nh++, e.x, y + 2.15 * s, e.z, ry, s);
    if (e.T.armor && ns < 120) { tmpQ.setFromEuler(tmpE.set(0, ry, 0)); tmpM.compose(tmpV.set(e.x + fx2 * 0.75 * s, y + 1.2 * s, e.z + fz2 * 0.75 * s), tmpQ, tmpS.set(s, s, s)); IM.shield.setMatrixAt(ns++, tmpM); }
    if (e.air && nr < 120) setIM(IM.rotor, nr++, e.x, y + 2.9 * s, e.z, t * 25 + e.anim, s);
    if (e.T.boss && nc < 20) setIM(IM.crown, nc++, e.x, y + 2.3 * s, e.z, ry, s * (e.k === 'king' ? 1.3 : 1));
    if (e.T.bomb && nbo < 80) setIM(IM.bomb, nbo++, e.x, y + 2.6 * s, e.z, ry, s);
    if (e.k === 'ram' && nram < 60) setIM(IM.ram, nram++, e.x + Math.cos(e.face) * 0.9 * s, y + 1.0 * s - (e.atk > 0 ? 0 : 0), e.z + Math.sin(e.face) * 0.9 * s, ry, s * (e.atk > 0 ? 1.1 : 1));
    if (e.T.split && nm < 158) for (const sd of [-1, 1]) { setIM(IM.mini, nm, e.x + Math.sin(e.face) * sd * 0.9 * s, y, e.z - Math.cos(e.face) * sd * 0.9 * s, ry, s * 0.55); IM.mini.setColorAt(nm, tmpC.set(0xffa64a)); nm++; }
    enemyExtras5(e, y, ry, s, t, cnt);
    if (e.hp < e.max && bars < 600) { const w = e.T.boss ? 6 : 1.8 * Math.max(0.8, s), by = y + (e.T.boss ? 3.4 : 3.1) * s + 0.4, f = Math.max(0, e.hp / e.max);
      setIMq(IM.barBg, bars, e.x, by, e.z, camQ, w + 0.15, 0.32, 1); setIMq(IM.barFg, bars, e.x - right.x * (1 - f) * w / 2, by, e.z - right.z * (1 - f) * w / 2, camQ, w * f, 0.22, 1);
      IM.barFg.setColorAt(bars, tmpC.set(e.T.boss ? 0xff3a3a : f > 0.5 ? 0x7de05a : 0xffb23a)); bars++; }
    nb++;
  }
  const hs = heroStats();
  if (!h.dead && h.hp < hs.maxhp) { const f = h.hp / hs.maxhp, w = 2.6; setIMq(IM.barBg, bars, h.x, 7.6, h.z, camQ, w + 0.15, 0.36, 1); setIMq(IM.barFg, bars, h.x - right.x * (1 - f) * w / 2, 7.6, h.z - right.z * (1 - f) * w / 2, camQ, w * f, 0.26, 1); IM.barFg.setColorAt(bars, tmpC.set(0x4ad0ff)); bars++; }
  for (const s of G.soldiers) { if (s.dead || s.hp >= s.max || bars >= 698) continue; const f = s.hp / s.max, w = 1.3; setIMq(IM.barBg, bars, s.x, 3.6, s.z, camQ, w + 0.1, 0.24, 1); setIMq(IM.barFg, bars, s.x - right.x * (1 - f) * w / 2, 3.6, s.z - right.z * (1 - f) * w / 2, camQ, w * f, 0.16, 1); IM.barFg.setColorAt(bars, tmpC.set(0x4a8aff)); bars++; }
  if (G.def && DF.fenceUp()) for (const sg of G.def.segs) { if (sg.dead || sg.hp >= sg.max || bars >= 690 || Math.abs(sg.x - camX) > 80 || Math.abs(sg.z - camZ) > 100) continue; const f = sg.hp / sg.max, w = 3.4; setIMq(IM.barBg, bars, sg.x, 6.8, sg.z, camQ, w + 0.15, 0.36, 1); setIMq(IM.barFg, bars, sg.x - right.x * (1 - f) * w / 2, 6.8, sg.z - right.z * (1 - f) * w / 2, camQ, w * f, 0.26, 1); IM.barFg.setColorAt(bars, tmpC.set(f > 0.5 ? 0xe8c860 : 0xff6a3a)); bars++; }
  for (const p of G.pads) { if ((p.kind !== 'tower' && p.kind !== 'mine') || !p.l || p.down || !p.hpMax || p.hp >= p.hpMax || bars >= 690) continue; const f = p.hp / p.hpMax, w = 3.8, by = 11.5 + p.l * 0.35; setIMq(IM.barBg, bars, p.x, by, p.z, camQ, w + 0.15, 0.38, 1); setIMq(IM.barFg, bars, p.x - right.x * (1 - f) * w / 2, by, p.z - right.z * (1 - f) * w / 2, camQ, w * f, 0.28, 1); IM.barFg.setColorAt(bars, tmpC.set(f > 0.5 ? 0x6ad0ff : 0xff6a3a)); bars++; }
  fin(IM.nest, nn); fin(IM.hammer, cnt.hm); fin(IM.cata, cnt.ca); fin(IM.cataArm, cnt.ca); fin(IM.bandana, cnt.bd); IM.wpn.forEach((im, k) => fin(im, cnt.w[k]));
  bars = extraBars5(bars, camQ, right);
  fin(IM.body, nb); fin(IM.face, nb); fin(IM.ram, nram); fin(IM.leg, nl); fin(IM.helmet, nh); fin(IM.shield, ns); fin(IM.rotor, nr); fin(IM.crown, nc); fin(IM.bomb, nbo); fin(IM.mini, nm); fin(IM.barBg, bars); fin(IM.barFg, bars);
  let ncn = 0; for (const c of G.drops) { if (ncn >= 500) break; setIM(IM.coin, ncn++, c.x, c.y + 0.3, c.z, t * 5 + c.x, 1.1); } fin(IM.coin, ncn);
  syncChests(t);
  let na = 0, no = 0, nsh = 0, nro = 0, nse = 0;
  const orbC = (col, x, y, z, r) => { if (no >= 700) return; setIM(IM.orb, no, x, y, z, 0, r); IM.orb.setColorAt(no, tmpC.set(col)); no++; };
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
  for (const s of G.eproj) if (nse < 200) setIM(IM.seed, nse++, s.x, s.y, s.z, 0, s.big ? 1.6 : 1);
  for (let i = orbs.length - 1; i >= 0; i--) { const o = orbs[i]; o.life -= dt; if (o.life <= 0) { orbs.splice(i, 1); continue; } const f = o.life / o.max; orbC(tmpC.copy(o.col).multiplyScalar(f).getHex(), o.x, o.y, o.z, o.r * (1.2 - f * 0.4)); }
  fin(IM.arrow, na); fin(IM.orb, no); fin(IM.shell, nsh); fin(IM.rocket, nro); fin(IM.seed, nse);
  let np = 0;
  for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.life -= dt; if (p.life <= 0) { parts.splice(i, 1); continue; } p.vy -= p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < 0.1) { p.y = 0.1; p.vy *= -0.3; p.vx *= 0.7; p.vz *= 0.7; } p.rot += dt * 8;
    const s = p.size * Math.min(1, p.life / p.max * 2); tmpQ.setFromEuler(tmpE.set(p.rot, p.rot * 0.7, 0)); tmpM.compose(tmpV.set(p.x, p.y, p.z), tmpQ, tmpS.set(s, s, s)); IM.part.setMatrixAt(np, tmpM); IM.part.setColorAt(np, p.col); np++; }
  fin(IM.part, np);
  let nk = 0;
  for (let i = chunks.length - 1; i >= 0; i--) { const c = chunks[i]; c.life -= dt; if (c.life <= 0) { chunks.splice(i, 1); continue; } c.vy -= 30 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt; c.rx += c.wr * dt; c.ry += c.wr * 0.7 * dt;
    if (c.y < 0.2) { c.y = 0.2; c.vy = Math.abs(c.vy) * 0.35; c.vx *= 0.6; c.vz *= 0.6; c.wr *= 0.6; }
    const s = c.s * Math.min(1, c.life * 2); tmpQ.setFromEuler(tmpE.set(c.rx, c.ry, 0)); tmpM.compose(tmpV.set(c.x, c.y, c.z), tmpQ, tmpS.set(s, s, s)); IM.chunk.setMatrixAt(nk, tmpM); IM.chunk.setColorAt(nk, c.col); nk++; }
  fin(IM.chunk, nk);
  let nsp = 0;
  for (let i = splats.length - 1; i >= 0; i--) { const s = splats[i]; s.life -= dt; if (s.life <= 0) { splats.splice(i, 1); continue; } const r = s.r * Math.min(1, s.life / 1.5) * Math.min(1, (5 - s.life) * 8 + 0.3); setIM(IM.splat, nsp, s.x, 0.07, s.z, s.rot, r, 1); IM.splat.setColorAt(nsp, s.col); nsp++; }
  fin(IM.splat, nsp);
  for (const r of ringPool) { if (r.life <= 0) { r.m.visible = false; continue; } r.life -= dt; const f = Math.max(0, r.life / r.max); const s = r.r * (1.15 - f * 0.6); r.m.scale.set(s, 1, s); r.m.material.opacity = f * 0.9; }
  for (const b of beamPool) { if (b.life <= 0) { b.m.visible = false; continue; } b.life -= dt; b.m.material.opacity = Math.max(0, b.life / b.max); }
  syncExtras(dt, t, fogR, env.night);
  envRender();
}

/* ---------- chests ---------- */
const chestViews = []; let chestG1, chestG2;
function syncChests(t) {
  if (!chestG1) { chestG1 = new Mk().add(box(2, 1.2, 1.4), 0x8a5a2a, 0, 0.6).add(box(2.05, 0.6, 1.45), 0x9a6a3a, 0, 1.45).add(box(0.25, 1.9, 1.5), 0xffd23a, -0.6, 1, 0).add(box(0.25, 1.9, 1.5), 0xffd23a, 0.6, 1, 0).add(box(0.35, 0.4, 0.1), 0xffe27a, 0, 1.1, 0.75).geo();
    chestG2 = new Mk().add(box(2, 1.2, 1.4), 0xe2b33a, 0, 0.6).add(box(2.05, 0.6, 1.45), 0xf2c84a, 0, 1.45).add(box(0.25, 1.9, 1.5), 0xffffff, -0.6, 1, 0).add(box(0.25, 1.9, 1.5), 0xffffff, 0.6, 1, 0).add(box(0.35, 0.4, 0.1), 0x4ad0ff, 0, 1.1, 0.75).geo(); }
  while (chestViews.length < G.chests.length) { const m = new THREE.Mesh(chestG1, MAT_METAL); m.castShadow = true; const beam = new THREE.Mesh(cyl(0.9, 0.9, 30, 10, true), new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); beam.position.y = 15; m.add(beam); scene.add(m); chestViews.push(m); }
  chestViews.forEach((m, i) => { const c = G.chests[i]; m.visible = !!c; if (!c) return; m.geometry = c.gold ? chestG2 : chestG1; m.position.set(c.x, Math.abs(Math.sin(t * 3)) * 0.4, c.z); m.rotation.y = t * 0.8; });
}

/* ---------- helpers for UI ---------- */
const projV = new V();
export function toScreen(x, y, z) { projV.set(x, y, z).project(camera); return { x: (projV.x + 1) / 2 * window.innerWidth, y: (1 - projV.y) / 2 * window.innerHeight, behind: projV.z > 1 }; }
export function getCoinPulse() { const v = coinPulse; coinPulse = 0; return v; }
export { ENV };

export const R3 = { MkM, Mk, box, cyl, cone, sph, emiMat, MAT_S, house };

/* =====================================================================
   v5 visuals: city walls in layers, huts, lights, builders, castle,
   giants, characters with faces, carrot weapons, day events, fx
   ===================================================================== */
export const LOOK_OPTS = {
  skin: [0xf6d5b8, 0xeac09a, 0xd29a6c, 0xa86c44, 0x7c4c2c, 0x4e301c],
  hairC: [0x1a120c, 0x4a2e1a, 0x8a5a2e, 0xd8b060, 0xe8e0d0, 0xb0361e, 0x2a4ab0, 0x7a2a9a],
  eyes: [0x4a2e18, 0x2a6ad0, 0x2a8a4a, 0x7a8090, 0xc07a1a, 0x9a3ae0],
  hair: ['Short', 'Long', 'Ponytail', 'Bun', 'Mohawk', 'Bald', 'Braids'],
  beard: ['None', 'Stubble', 'Full beard', 'Goatee', 'Moustache'],
  paint: ['None', 'War paint', 'Scar', 'Freckles'],
};
export const LOOK_DEF = { g: 'm', skin: 1, hair: 0, hairC: 1, eyes: 0, beard: 2, paint: 0 };
export const lookOf = () => Object.assign({}, LOOK_DEF, G.S.look || {});

// a head with a real face, facing +x. y0 = centre of the head
function addHead(m, L, x0, y0, s = 1, helm = null) {
  const skin = LOOK_OPTS.skin[L.skin] ?? LOOK_OPTS.skin[1], hc = LOOK_OPTS.hairC[L.hairC] ?? 0x4a2e1a, ec = LOOK_OPTS.eyes[L.eyes] ?? 0x4a2e18, fem = L.g === 'f';
  const P = (x, y, z) => [x0 + x * s, y0 + y * s, z * s];
  m.add(sph(0.3 * s, 2), skin, ...P(0, 0, 0), 0, 0, 0, fem ? 0.92 : 0.98, 1.08, fem ? 0.86 : 0.92);          // skull
  m.add(sph(0.2 * s, 1), skin, ...P(0.1, -0.17, 0), 0, 0, 0, 1, 0.8, fem ? 0.9 : 1.05);                        // jaw
  m.add(cone(0.055 * s, 0.16 * s, 5), skin, ...P(0.3, -0.02, 0), 0, 0, -Math.PI / 2);                         // nose
  for (const sd of [-1, 1]) {
    m.add(sph(0.05 * s, 1), 0xffffff, ...P(0.245, 0.06, sd * 0.1), 0, 0, 0, 0.7, 1, 1).add(sph(0.03 * s, 1), ec, ...P(0.272, 0.06, sd * 0.1)).add(sph(0.014 * s, 0), 0x050505, ...P(0.293, 0.06, sd * 0.1));
    m.add(box(0.04 * s, 0.03 * s, 0.13 * s), hc, ...P(0.27, 0.15, sd * 0.11), sd * 0.15, 0, 0);                  // brows
    m.add(sph(0.07 * s, 1), skin, ...P(-0.01, 0.0, sd * 0.29), 0, 0, 0, 0.5, 1, 0.5);                            // ears
    if (fem) m.add(sph(0.05 * s, 1), 0xe89a8a, ...P(0.22, -0.08, sd * 0.15), 0, 0, 0, 0.3, 0.6, 1);              // blush
  }
  m.add(box(0.03 * s, 0.035 * s, 0.12 * s), fem ? 0xc0505a : 0x8a4a3a, ...P(0.285, -0.17, 0));                  // mouth
  if (L.paint === 1) for (const sd of [-1, 1]) m.add(box(0.02 * s, 0.03 * s, 0.14 * s), 0x2a4ad0, ...P(0.255, -0.03, sd * 0.12), 0, 0, 0);
  if (L.paint === 2) m.add(box(0.02 * s, 0.22 * s, 0.025 * s), 0xb05a4a, ...P(0.27, 0.0, -0.11), 0, 0, 0.3);
  if (L.paint === 3) for (let i = 0; i < 6; i++) m.add(sph(0.012 * s, 0), 0xa0603a, ...P(0.265, -0.04 + (i % 2) * 0.03, (i - 2.5) * 0.045));
  if (!fem) { const b = L.beard | 0;
    if (b === 1) m.add(sph(0.205 * s, 1), hc, ...P(0.08, -0.19, 0), 0, 0, 0, 1.02, 0.72, 1.07);
    if (b === 2) m.add(sph(0.22 * s, 1), hc, ...P(0.12, -0.24, 0), 0, 0, 0, 1, 1.05, 1.06).add(box(0.06 * s, 0.05 * s, 0.2 * s), hc, ...P(0.29, -0.12, 0));
    if (b === 3) m.add(cone(0.08 * s, 0.2 * s, 6), hc, ...P(0.23, -0.33, 0), Math.PI, 0, 0);
    if (b >= 3) m.add(box(0.05 * s, 0.045 * s, 0.22 * s), hc, ...P(0.29, -0.11, 0), 0, 0, 0); }
  if (helm) { m.add(sph(0.33 * s, 1), helm, ...P(-0.02, 0.1, 0), 0, 0, 0, 1, 0.75, 0.98); return; }
  const hs = L.hair | 0;
  if (hs !== 5) m.add(sph(0.315 * s, 2), hc, ...P(-0.075, 0.075, 0), 0, 0, 0, 0.95, hs === 4 ? 0.75 : 0.98, 0.98);   // hair cap (sits behind the face)
  if (hs === 1) m.add(box(0.22 * s, 0.6 * s, 0.56 * s), hc, ...P(-0.2, -0.22, 0)).add(sph(0.2 * s, 1), hc, ...P(-0.15, -0.5, 0), 0, 0, 0, 1, 0.6, 1.4);
  if (hs === 2) m.add(new THREE.CapsuleGeometry(0.07 * s, 0.45 * s, 3, 6), hc, ...P(-0.36, -0.2, 0), 0, 0, 0.35).add(sph(0.08 * s, 1), 0xd8a83a, ...P(-0.33, 0.06, 0));
  if (hs === 3) m.add(sph(0.14 * s, 1), hc, ...P(-0.24, 0.24, 0));
  if (hs === 4) for (let i = 0; i < 6; i++) m.add(box(0.12 * s, 0.16 * s, 0.05 * s), hc, ...P(0.18 - i * 0.09, 0.33 - Math.abs(i - 2) * 0.02, 0), 0, 0, 0.2);
  if (hs === 6) for (const sd of [-1, 1]) m.add(new THREE.CapsuleGeometry(0.055 * s, 0.5 * s, 3, 6), hc, ...P(-0.08, -0.32, sd * 0.25), 0.15 * sd, 0, 0.1);
}
// a full human body on a mount (seated) or standing; facing +x
function addRider(m, L, sk, dy, crown) {
  const skin = LOOK_OPTS.skin[L.skin] ?? LOOK_OPTS.skin[1], fem = L.g === 'f', sw = fem ? 0.82 : 1, y = 3.15 + dy;
  const plate = sk.body, cloth = sk.cape, trim = 0xd8b04a;
  m.add(new THREE.CylinderGeometry(0.36 * sw, 0.3, 0.5, 12), 0x3a2a1e, 0, y + 0.1, 0);                     // hips and belt
  m.add(new THREE.CylinderGeometry(0.31 * sw + 0.08, 0.32, 0.12, 12), 0x5a3a1e, 0, y + 0.35, 0).add(box(0.1, 0.1, 0.1), trim, 0.32, y + 0.35, 0);
  m.add(new THREE.CylinderGeometry(0.46 * sw, 0.34, 0.85, 12), plate, 0.02, y + 0.82, 0);                  // breastplate
  if (fem) for (const sd of [-1, 1]) m.add(sph(0.15, 1), plate, 0.27, y + 0.92, sd * 0.13, 0, 0, 0, 0.8, 0.9, 1);
  m.add(box(0.06, 0.8, 0.4), cloth, 0.36, y + 0.55, 0).add(box(0.065, 0.1, 0.42), trim, 0.37, y + 0.95, 0); // tabard
  m.add(new THREE.CylinderGeometry(0.12, 0.14, 0.2, 8), skin, 0.02, y + 1.32, 0);                           // neck
  for (const sd of [-1, 1]) {
    m.add(sph(0.2 * sw + 0.03, 1), plate, 0, y + 1.17, sd * 0.47 * sw, 0, 0, 0, 1, 0.75, 1.1);               // pauldron
    m.add(new THREE.CapsuleGeometry(0.1, 0.36, 3, 8), plate, 0.12, y + 0.92, sd * 0.52 * sw, sd * 0.2, 0, -0.5); // upper arm
    m.add(new THREE.CapsuleGeometry(0.09, 0.34, 3, 8), 0x5a3a22, 0.42, y + 0.72, sd * 0.42 * sw, 0, 0, -1.25); // forearm (leather bracer)
    m.add(sph(0.085, 1), skin, 0.66, y + 0.66, sd * 0.36 * sw);                                               // hands on the reins
    m.add(new THREE.CapsuleGeometry(0.13, 0.5, 3, 8), 0x3a3a48, 0.3, y - 0.08, sd * 0.42, sd * -0.35, 0, -1.3); // thighs
    m.add(new THREE.CapsuleGeometry(0.11, 0.55, 3, 8), 0x3a3a48, 0.48, y - 0.55, sd * 0.56, sd * -0.15, 0, 0.1); // shins
    m.add(box(0.36, 0.18, 0.18), 0x3a2414, 0.58, y - 0.92, sd * 0.58);                                        // boots
  }
  m.add(box(0.12, 1.5, 1.0 * sw), cloth, -0.42, y + 0.55, 0, 0, 0, 0.18).add(box(0.13, 0.12, 1.02 * sw), trim, -0.37, y + 1.2, 0, 0, 0, 0.18); // cape
  addHead(m, L, 0.04, y + 1.66, 1);
  if (crown) { m.add(cyl(0.29, 0.31, 0.14, 12), 0xffd23a, 0.0, y + 1.93, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; m.add(cone(0.06, 0.18, 4), 0xffd23a, Math.cos(a) * 0.28, y + 2.06, Math.sin(a) * 0.28); } }
  else m.add(new THREE.TorusGeometry(0.29, 0.03, 4, 16), 0xd8b04a, -0.02, y + 1.82, 0, Math.PI / 2, 0, 0.2).add(sph(0.05, 0), 0x4ad0ff, 0.27, y + 1.84, 0); // circlet: the face stays visible
}
// standing humanoid for soldiers and villagers. weapon by tier: 0 spear, 1 bow, 2 knight, 3 musket, 4 rifle
function soldierBody(m, tier, col) {
  const skin = [0xf0c8a0, 0xd8a47a, 0xb07a52][tier % 3], L = { g: 'm', skin: [1, 2, 3][tier % 3], hair: 0, hairC: 1, eyes: 0, beard: tier % 2 ? 1 : 0 };
  const helmC = [0x9aa4b2, 0x2e6a3a, 0xb8c0cc, 0x2a2a2a, 0x3a4a3a][tier];
  for (const sd of [-1, 1]) { m.add(new THREE.CapsuleGeometry(0.12, 0.55, 3, 8), tier >= 3 ? 0x2a3a2a : 0x4a3a2a, 0, 0.55, sd * 0.16).add(box(0.32, 0.16, 0.18), 0x2a1a10, 0.06, 0.08, sd * 0.16); }
  m.add(new THREE.CylinderGeometry(0.3, 0.24, 0.32, 10), 0x4a3a2a, 0, 1.05, 0);
  m.add(new THREE.CylinderGeometry(0.34, 0.27, 0.72, 10), col, 0, 1.5, 0).add(box(0.05, 0.6, 0.3), tier === 2 ? 0xd8b04a : 0xe8e0d0, 0.27, 1.45, 0);
  if (tier === 2) m.add(new THREE.CylinderGeometry(0.36, 0.3, 0.6, 10), 0xb8c0cc, 0, 1.55, 0);
  for (const sd of [-1, 1]) m.add(sph(0.15, 1), tier === 2 ? 0xb8c0cc : col, 0, 1.82, sd * 0.36).add(new THREE.CapsuleGeometry(0.08, 0.45, 3, 6), col, 0.12, 1.45, sd * 0.4, 0, 0, -0.35).add(sph(0.075, 1), skin, 0.28, 1.18, sd * 0.4);
  m.add(new THREE.CylinderGeometry(0.09, 0.1, 0.15, 6), skin, 0, 1.92, 0);
  addHead(m, L, 0.02, 2.2, 0.85, tier === 1 ? null : helmC);
  if (tier === 1) m.add(cone(0.34, 0.32, 10), helmC, -0.02, 2.5, 0).add(box(0.02, 0.24, 0.05), 0xd03a2a, -0.08, 2.6, 0.1, 0, 0, 0.5);
  if (tier === 0) m.add(cyl(0.035, 0.035, 2.8, 5), 0x7a4a1a, 0.35, 1.6, 0.42).add(cone(0.08, 0.34, 4), 0xdddddd, 0.35, 3.15, 0.42);
  if (tier === 1) m.add(new THREE.TorusGeometry(0.62, 0.035, 4, 12, Math.PI), 0x7a4a1a, 0.38, 1.4, -0.42, 0, 0, -Math.PI / 2).add(cyl(0.18, 0.15, 0.6, 8), 0x6a4a2a, -0.3, 1.6, 0, 0, 0, 0.3);
  if (tier === 2) m.add(box(0.08, 0.9, 0.7), 0x8a9ab0, 0.3, 1.4, 0.45).add(sph(0.12, 0), 0xd8b04a, 0.35, 1.45, 0.45).add(box(1.1, 0.07, 0.07), 0xdddddd, 0.7, 1.3, -0.42).add(box(0.08, 0.08, 0.3), 0xd8b04a, 0.2, 1.3, -0.42);
  if (tier >= 3) m.add(cyl(0.04, 0.04, 1.4, 5), 0x222222, 0.55, 1.42, -0.32, 0, 0, Math.PI / 2 - 0.1).add(box(0.6, 0.12, 0.08), 0x6a3a12, 0.1, 1.38, -0.32);
}

/* ---------- city walls in layers ---------- */
const WALL_LB = 10;
function segGeos5(style, gate) {
  const m = new MkM(), L = WALL_LB + 0.35;
  const col = style === 3 ? 0xf2ead8 : style ? 0xb8b0a2 : 0x8a6a42, tw = style ? 'stone' : 'wood', roofC = style === 3 ? 0xe8b83a : 0x3a62c0;
  if (gate) {
    for (const sd of [-1, 1]) m.add(tw, cyl(1.5, 1.75, 6.6, 10), col, sd * 3.2, 3.3, 0).add('roof', cone(2, 2.5, 10), roofC, sd * 3.2, 7.85, 0).add('plain', cyl(1.6, 1.6, 0.3, 10), style === 3 ? 0xe8b83a : 0x8a857c, sd * 3.2, 6.6, 0);
    m.add(tw, box(5, 1.8, 1.8), col, 0, 5.5, 0).add('wood', box(1.75, 4.6, 0.3), 0x5a3a22, -0.92, 2.3, 0.25).add('wood', box(1.75, 4.6, 0.3), 0x5a3a22, 0.92, 2.3, 0.25).add('metal', box(3.7, 0.2, 0.4), 0x3a3a40, 0, 1.4, 0.25).add('metal', box(3.7, 0.2, 0.4), 0x3a3a40, 0, 3.4, 0.25);
    if (style) m.add('stone', box(1.6, 4.6, 1.7), col, -4.6, 2.3, 0).add('stone', box(1.6, 4.6, 1.7), col, 4.6, 2.3, 0);
    m.add('plain', box(1.2, 1.7, 0.1), 0x2f62d0, 0, 5.4, 0.92).add('plain', box(1.2, 0.25, 0.12), 0xe8b83a, 0, 6.3, 0.93);
    return m.geos();
  }
  if (style === 0) { const n = 11; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (L / n), h = 3.5 + ((i * 7) % 3) * 0.35; m.add('wood', cyl(0.42, 0.46, h, 7), 0x8a6a42, x, h / 2, 0).add('wood', cone(0.42, 0.85, 7), 0x7a5a36, x, h + 0.42, 0); }
    m.add('wood', box(L, 0.32, 0.3), 0x6a4a2a, 0, 1.2, -0.48).add('wood', box(L, 0.32, 0.3), 0x6a4a2a, 0, 2.6, -0.48); }
  else { m.add('stone', box(L, 4.2, 1.7), col, 0, 2.1, 0); for (let i = 0; i < 5; i++) m.add('stone', box(1.15, 1.0, 1.8), col, (i - 2) * L / 5, 4.7, 0);
    m.add('plain', box(L, 0.25, 1.85), style === 3 ? 0xe8b83a : 0x8a857c, 0, 4.2, 0).add('plain', box(0.4, 0.9, 0.06), 0x1a1612, -L / 4, 2.6, 0.86).add('plain', box(0.4, 0.9, 0.06), 0x1a1612, L / 4, 2.6, 0.86);
    if (style >= 2) { for (let i = 0; i < 8; i++) m.add('metal', cone(0.17, 1.0, 5), 0x4a4a52, (i - 3.5) * L / 8, 1.7, 1.3, Math.PI / 2, 0, 0); m.add('metal', box(L, 0.28, 0.1), 0x4a4a52, 0, 3.2, 0.88).add('metal', box(L, 0.28, 0.1), 0x4a4a52, 0, 1.0, 0.88); }
    if (style === 3) m.add('plain', box(1.2, 2, 0.08), 0x2f62d0, 0, 2.6, 0.9).add('plain', box(1.2, 0.25, 0.09), 0xe8b83a, 0, 3.55, 0.91); }
  return m.geos();
}
// a big round tower that crowns every 6th segment of the huge outermost wall
function bigTowerGeos(style) { const m = new MkM(), col = style === 3 ? 0xf2ead8 : style ? 0xb8b0a2 : 0x8a6a42, tw = style ? 'stone' : 'wood';
  m.add(tw, cyl(2.6, 3.0, 8, 12), col, 0, 4, 0).add('plain', cyl(3.1, 3.1, 0.4, 12), 0x8a857c, 0, 8.1, 0); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; m.add(tw, box(0.9, 1, 0.9), col, Math.cos(a) * 2.7, 8.8, Math.sin(a) * 2.7); }
  m.add('roof', cone(3.2, 3.6, 12), style === 3 ? 0xe8b83a : 0x3a62c0, 0, 10.6, 0); return m.geos(); }
let WV = null;
function buildWalls5() {
  if (WV) for (const im of WV.all) scene.remove(im);
  const D = G.def; WV = { ver: D.ver, style: -1, all: [], wall: [], gate: [], rub: [], big: [], segM: [] };
  const n = D.segs.length;
  for (const s of D.segs) { const L = s.L; WV.segM.push(M(s.x, 0, s.z, 0, Math.PI / 2 - s.a, 0, L.len / WALL_LB + 0.03, L.sc, L.th / 1.9)); }
  const fl = DF.fenceLvl(), st = fl ? fenceStyle(fl) : -1; WV.style = st; if (st < 0) return;
  const mk = (geos, cap) => Object.entries(geos).map(([k, g]) => { const im = makeIM(g, MM[k], cap); WV.all.push(im); return im; });
  WV.wall = mk(segGeos5(st, false), n); WV.gate = mk(segGeos5(st, true), 40); WV.big = mk(bigTowerGeos(st), 80);
  const rub = new MkM(); for (let i = 0; i < 7; i++) rub.add('rockF', blob(0.7 + rr() * 0.6, 0, 0.3, i), 0x8a857c, (rr() - 0.5) * 8, 0.25, (rr() - 0.5) * 1.6); rub.add('wood', cyl(0.3, 0.35, 3.4, 6), 0x6a4a2a, -1, 0.35, 0.6, 0, 0.4, Math.PI / 2).add('wood', box(0.2, 2.6, 0.2), 0x8a6a42, 2.5, 1.3, 0.9).add('wood', box(0.2, 2.6, 0.2), 0x8a6a42, -2.5, 1.3, 0.9).add('wood', box(5.2, 0.15, 0.2), 0x8a6a42, 0, 2.5, 0.9);
  WV.rub = mk(rub.geos(), n);
}
function syncWalls5(t) {
  const D = G.def; if (!D) return; const fl = DF.fenceLvl(), st = fl ? fenceStyle(fl) : -1;
  if (!WV || WV.ver !== D.ver || WV.style !== st) buildWalls5();
  if (st < 0) return;
  let nw = 0, ng = 0, nr = 0, nb = 0; const R2 = 320 * 320;
  for (let i = 0; i < D.segs.length; i++) { const sg = D.segs[i]; if ((sg.x - camX) ** 2 + (sg.z - camZ) ** 2 > R2) continue; const mtx = WV.segM[i];
    if (sg.dead) { for (const im of WV.rub) im.setMatrixAt(nr, mtx); nr++; continue; }
    tmpM.copy(mtx); if (sg.hitT < 0.15) tmpM.elements[12] += (Math.random() - 0.5) * 0.25;
    if (sg.gate) { for (const im of WV.gate) im.setMatrixAt(ng, tmpM); ng++; } else { for (const im of WV.wall) im.setMatrixAt(nw, tmpM); nw++; }
    if (sg.L.sc > 2 && sg.i % 6 === 3 && nb < 80) { const s = sg.L.sc * 0.8; for (const im of WV.big) setIM(im, nb, sg.x, 0, sg.z, 0, s); nb++; } }
  for (const im of WV.wall) fin(im, nw); for (const im of WV.gate) fin(im, ng); for (const im of WV.rub) fin(im, nr); for (const im of WV.big) fin(im, nb);
}

/* ---------- villager huts ---------- */
let HV = null;
function buildHuts5() {
  const roofs = [0xa8322a, 0x3a62c0, 0x6a4a2a, 0x2a8a5a, 0x8a3a8a], walls = [0xe8dcc0, 0xd8c8a8, 0xf0e8d8, 0xe0d0b0, 0xf2e2c8];
  HV = { v: [], rub: [] }; const cap = Math.max(1, G.def.huts.length);
  for (let v = 0; v < 5; v++) { const m = new MkM(); house(m, 3.6 + (v % 2) * 0.6, 3.2, 3, walls[v], roofs[v]);
    m.add('wood', box(0.08, 1.4, 0.8), 0x5a3a22, 0, 1.3, 1.62).add('glass', box(0.7, 0.6, 0.08), 0xffc860, -1.2, 2.0, 1.62).add('glass', box(0.7, 0.6, 0.08), 0xffc860, 1.2, 2.0, 1.62).add('glass', box(0.08, 0.6, 0.7), 0xffc860, 1.85 + (v % 2) * 0.3, 2.0, 0);
    if (v % 2) m.add('stone', cyl(0.3, 0.35, 1.8, 6), 0x8a857c, 1, 4.9, -0.6); if (v === 2) m.add('wood', box(1.4, 0.8, 1), 0x8a6a42, -2.6, 0.4, 0.8);
    HV.v.push(Object.entries(m.geos()).map(([k, g]) => makeIM(g, MM[k], cap))); }
  const r = new MkM(); for (let i = 0; i < 6; i++) r.add('rockF', blob(0.5 + rr() * 0.4, 0, 0.3, i + 9), 0xa8a196, (rr() - 0.5) * 3, 0.25, (rr() - 0.5) * 3); r.add('wood', box(3.2, 0.25, 0.25), 0x4a3220, 0, 0.3, 0.4, 0, 0.5, 0.2).add('roof', cone(1.6, 1.2, 4), 0x8a3a2a, 0.8, 0.5, -0.6, 0.6, 0, 0.4);
  HV.rub = Object.entries(r.geos()).map(([k, g]) => makeIM(g, MM[k], cap));
}
function syncHuts5() {
  if (!G.def) return; if (!HV) buildHuts5(); const cnt = [0, 0, 0, 0, 0]; let nr = 0;
  for (const h of G.def.huts) { if (h.down) { for (const im of HV.rub) setIM(im, nr, h.x, 0, h.z, h.ry, 1); nr++; continue; }
    const sh = h.hitT < 0.15 ? (Math.random() - 0.5) * 0.2 : 0; for (const im of HV.v[h.v]) setIM(im, cnt[h.v], h.x + sh, 0, h.z, h.ry, 1); cnt[h.v]++; }
  HV.v.forEach((ims, v) => ims.forEach(im => fin(im, cnt[v]))); for (const im of HV.rub) fin(im, nr);
}

/* ---------- city lights ---------- */
let LV = null, lampLights = [];
function glowTex() { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); return t; }
function buildLamps5() {
  const cap = 900, gt = glowTex();
  LV = {};
  LV.post = makeIM(new Mk().add(cyl(0.12, 0.16, 4, 6), 0x2a2a30, 0, 2, 0).add(cyl(0.3, 0.35, 0.3, 6), 0x2a2a30, 0, 0.15, 0).add(box(0.9, 0.08, 0.08), 0x2a2a30, 0.35, 3.9, 0).add(box(0.42, 0.1, 0.42), 0x2a2a30, 0.72, 3.62, 0).add(cone(0.32, 0.3, 4), 0x2a2a30, 0.72, 3.95, 0, 0, Math.PI / 4).geo(), MAT_METAL, cap, false);
  LV.bulb = withColor(makeIM(box(0.34, 0.42, 0.34), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), cap, false), cap);
  LV.pool = withColor(makeIM(new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: gt, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4 }), cap, false), cap); LV.pool.renderOrder = 4;
  LV.halo = withColor(makeIM(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: gt, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }), cap, false), cap); LV.halo.renderOrder = 6;
  if (QUAL.shadow > 0) for (let i = 0; i < 3; i++) { const l = new THREE.PointLight(0xffb060, 0, 26, 1.6); scene.add(l); lampLights.push(l); }
}
const warm = new C3(), cold = new C3(0x000000);
function syncLamps5(t, night) {
  if (!G.def) return; if (!LV) buildLamps5();
  const lamps = G.def.lamps, camQ = camera.quaternion; let n = 0, nb = 0; const on = night > 0.12, near = []; night = Math.min(1, Math.max(0, (night - 0.1) * 5));
  for (const l of lamps) { if (n >= 900) break; const dx = l.x - camX, dz = l.z - camZ; if (dx * dx + dz * dz > 320 * 320) continue;
    const hs = l.h / 4, ang = Math.atan2(-l.z, -l.x); setIM(LV.post, n, l.x, 0, l.z, -ang, 1, hs);
    const lit = on && DF.lampLit(l), fl = lit ? (0.85 + Math.sin(t * 9 + l.x) * 0.04 + (Math.random() < 0.003 ? -0.5 : 0)) * night : 0;
    const bx = l.x + Math.cos(ang) * 0.72, bz = l.z + Math.sin(ang) * 0.72, by = 3.4 * hs;
    if (lit) { warm.setRGB(3.2 * fl, 2.0 * fl, 0.9 * fl); setIM(LV.bulb, nb, bx, by, bz, -ang, 1); LV.bulb.setColorAt(nb, warm);
      setIM(LV.pool, nb, bx, 0.12, bz, 0, l.big ? 9 : 6.5); LV.pool.setColorAt(nb, warm.setRGB(0.55 * fl, 0.36 * fl, 0.16 * fl));
      setIMq(LV.halo, nb, bx, by, bz, camQ, 3.2, 3.2, 1); LV.halo.setColorAt(nb, warm.setRGB(0.9 * fl, 0.6 * fl, 0.25 * fl)); nb++; if (dx * dx + dz * dz < 70 * 70) near.push([dx * dx + dz * dz, bx, by, bz]); }
    n++; }
  fin(LV.post, n); fin(LV.bulb, nb); fin(LV.pool, nb); fin(LV.halo, nb);
  near.sort((a, b) => a[0] - b[0]); lampLights.forEach((L, i) => { const q = near[i]; if (q) { L.position.set(q[1], q[2], q[3]); L.intensity = 60 * night; } else L.intensity = 0; });
}

/* ---------- builders working on anything that was destroyed ---------- */
let BV = null;
function buildBuilders5() {
  BV = {};
  const b = new Mk(); for (const sd of [-1, 1]) b.add(new THREE.CapsuleGeometry(0.1, 0.4, 3, 6), 0x2a4a8a, 0, 0.4, sd * 0.13).add(box(0.24, 0.12, 0.16), 0x3a2414, 0.05, 0.06, sd * 0.13);
  b.add(new THREE.CylinderGeometry(0.26, 0.2, 0.55, 8), 0xff8a1a, 0, 1.0, 0).add(box(0.03, 0.08, 0.5), 0xe8e8e8, 0.2, 1.05, 0).add(sph(0.2, 1), 0xf0c8a0, 0.02, 1.45, 0).add(sph(0.22, 1), 0xffd21a, 0, 1.53, 0, 0, 0, 0, 1, 0.55, 1).add(box(0.1, 0.03, 0.44), 0xffd21a, 0.18, 1.5, 0);
  b.add(new THREE.CapsuleGeometry(0.07, 0.3, 3, 6), 0xff8a1a, 0.05, 1.0, -0.3, 0.3, 0, 0).add(box(0.7, 0.2, 0.06), 0xc8a060, 0.3, 0.9, -0.4);
  BV.body = makeIM(b.geo(), MAT_S, 160);
  const a = new Mk().add(new THREE.CapsuleGeometry(0.07, 0.32, 3, 6), 0xff8a1a, 0, -0.2, 0).add(cyl(0.025, 0.025, 0.55, 4), 0x6a4a2a, 0.2, -0.42, 0, 0, 0, Math.PI / 2).add(box(0.12, 0.2, 0.12), 0x5a5a62, 0.45, -0.42, 0);
  BV.arm = makeIM(a.geo(), MAT_S, 160);
  BV.scaf = makeIM(new Mk().add(box(0.12, 3, 0.12), 0x9a7a4a, -1, 1.5, -0.6).add(box(0.12, 3, 0.12), 0x9a7a4a, 1, 1.5, -0.6).add(box(0.12, 3, 0.12), 0x9a7a4a, -1, 1.5, 0.6).add(box(0.12, 3, 0.12), 0x9a7a4a, 1, 1.5, 0.6).add(box(2.3, 0.1, 1.4), 0x8a6a3a, 0, 1.6, 0).add(box(2.3, 0.1, 1.4), 0x8a6a3a, 0, 2.95, 0).geo(), MAT, 160);
}
const repairs = [];
function syncBuilders5(t) {
  if (!BV) buildBuilders5(); repairs.length = 0; const D = G.def; if (!D) return;
  const add = (x, z, fx, fz, f, by) => { if ((x - camX) ** 2 + (z - camZ) ** 2 < 200 * 200) repairs.push([x, z, fx, fz, f, by]); };
  for (const s of D.segs) if (s.dead) { const k = (s.L.R - s.L.th - 2) / s.L.R; add(s.x * k, s.z * k, s.x, s.z, 1 - s.reT / (s.reMax || 180), 5.5 * s.L.sc); }
  for (const p of G.pads) if (p.down) add(p.x + 3.2, p.z + 3.2, p.x, p.z, 1 - p.reT / (p.reMax || 60), 6);
  for (const h of D.huts) if (h.down) add(h.x + 2.4, h.z + 1.6, h.x, h.z, 1 - h.reT / (h.reMax || 60), 4);
  let n = 0; for (const [x, z, fx, fz, f] of repairs) { if (n >= 158) break; const face = Math.atan2(fz - z, fx - x), ry = -face, hop = Math.abs(Math.sin(t * 7 + x)) * 0.05;
    setIM(BV.body, n, x, hop, z, ry, 1.35);
    tmpQ.setFromEuler(tmpE.set(0, ry, -1.2 + Math.max(0, Math.sin(t * 8 + x)) * 1.8)); const sx = x + Math.sin(face) * 0.33 * 1.35, sz = z - Math.cos(face) * 0.33 * 1.35; tmpM.compose(tmpV.set(sx, 1.7 + hop, sz), tmpQ, tmpS.set(1.35, 1.35, 1.35)); BV.arm.setMatrixAt(n, tmpM);
    setIM(BV.scaf, n, (x + fx) / 2, 0, (z + fz) / 2, ry, 1);
    if (Math.random() < 0.04) { burst(x + Math.cos(face) * 0.9, 1.2, z + Math.sin(face) * 0.9, 0xffe07a, 2, 3, 0.1, 3); }
    n++; }
  fin(BV.body, n); fin(BV.arm, n); fin(BV.scaf, n);
}

/* ---------- castle: curtain walls, towers, gatehouse, keep with lit windows and people inside ---------- */
const winMat = new THREE.ShaderMaterial({ uniforms: { T: { value: 0 }, night: { value: 0 }, lit: { value: 1 } },
  vertexShader: `attribute float seed; varying vec2 vUv; varying float vS; void main(){ vUv = uv; vS = seed; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `uniform float T; uniform float night; uniform float lit; varying vec2 vUv; varying float vS;
    float person(vec2 p, float x, float h){ vec2 q = p - vec2(x, 0.0); vec2 b = abs(q - vec2(0.0, 0.26*h)) - vec2(0.075, 0.2*h);
      float body = 1.0 - smoothstep(0.0, 0.025, length(max(b, 0.0)) - 0.05); float head = 1.0 - smoothstep(0.065, 0.085, length(q - vec2(0.0, 0.58*h))); return max(body, head); }
    void main(){ vec2 p = vUv;
      vec3 room = mix(vec3(0.62,0.34,0.12), vec3(1.0,0.74,0.38), p.y*0.7+0.2);
      room *= 0.78 + 0.22*smoothstep(0.3, 0.32, p.y); room += vec3(0.25,0.12,0.0)*(1.0-smoothstep(0.0,0.35,length(p-vec2(0.8,0.45))));
      float s1 = fract(T*0.045*(0.6+fract(vS*7.13)) + vS); float x1 = mix(-0.25, 1.25, s1);
      float s2 = fract(-T*0.035*(0.5+fract(vS*3.31)) + vS*1.71); float x2 = mix(-0.25, 1.25, s2);
      float bob = abs(sin(T*7.0 + vS*20.0))*0.015;
      float sil = person(p - vec2(0.0, bob), x1, 1.0); if (fract(vS*5.3) > 0.35) sil = max(sil, person(p, x2, 0.85));
      vec3 c = mix(room, vec3(0.07,0.04,0.03), sil*0.93);
      float fr = step(p.x,0.07)+step(0.93,p.x)+step(p.y,0.05)+step(0.94,p.y)+(1.0-step(0.022,abs(p.x-0.5)))+(1.0-step(0.018,abs(p.y-0.64)));
      c *= mix(0.55, 1.9, night) * lit; c = mix(c, vec3(0.1,0.08,0.06), clamp(fr, 0.0, 1.0));
      gl_FragColor = vec4(c, 1.0); }` });
let castleWin = null, castleGuards = null, fountain = null;
function windowsGeo(list) { const gs = []; list.forEach(([x, y, z, ry, w, h], i) => { const g = new THREE.PlaneGeometry(w || 1.1, h || 1.6); g.rotateY(ry); g.translate(x, y, z); const n = g.attributes.position.count; g.setAttribute('seed', new THREE.BufferAttribute(new Float32Array(n).fill(((i * 0.618) % 1) + 0.05), 1)); gs.push(g); }); return mergeGeometries(gs); }
// 30 castle levels. Every level adds something you can see: wood fort, stone keep, walls, towers, war machines, gold, crystal, sky islands
export const CASTLE_STAGES = ['Wooden fort', 'Tall timber keep', 'Gate and watchtowers', 'Stone keep', 'Ballista towers', 'Stone curtain walls', 'Corner towers', 'Blue tower roofs', 'Stone gatehouse', 'Cannon battery',
  'Lit hall windows', 'Keep turrets', 'Great hall', 'Donjon tower', 'Fire mortar', 'Outer ring wall', 'Taller towers', 'Knight statues', 'Golden roofs', 'Lightning spire',
  'Rose window', 'Sky bridges', 'White marble', 'Crystal spires', 'Holy sun halo', 'Moat and waterfalls', 'Floating islands', 'Eternal flames', 'Dragon of the keep', 'Celestial palace'];
let castleAnim = [];
function buildCastle5() {
  if (castleGroup) scene.remove(castleGroup);
  castleGroup = new THREE.Group(); castleFlags = []; castleAnim = [];
  const L = Math.max(1, G.pads.length ? lv('castle') : 1), has = n => L >= n;
  const marble = has(23), stone = marble ? 0xf2eee6 : 0xc9c2b4, dark = marble ? 0xd8d0c4 : 0xa39c90, keepC = marble ? 0xfaf6ee : 0xd6cfc2;
  const roof = has(19) ? 0xe8b83a : 0x2f5ab8, trim = has(17) ? 0xe8b83a : 0x8f8a80, wood = 0x8a6a42;
  const m = new MkM(), W = 16, H = 5.5 + L * 0.12, T = 1.6, sc = 1 + L * 0.012, wins = [];
  const flag = (x, y, z, col = 0x2f62d0, big = 1) => { const f = new THREE.Mesh(box(0.08, 1.3 * big, 2.2 * big), new THREE.MeshStandardMaterial({ color: col, roughness: 0.6 })); f.position.set(x, y + 0.5, z + 1.1 * big); f.castShadow = true; const pole = new THREE.Mesh(cyl(0.06, 0.06, 2.6 * big, 4), MAT); pole.position.set(x, y, z); castleGroup.add(f, pole); castleFlags.push(f); };
  m.add('stone', cyl(12, 12.8, 1.2, 32), has(4) ? 0x9a948a : 0x7a6a4a, 0, 0.6).add('stone', cyl(12.9, 13.3, 0.4, 32), 0x8a857c, 0, 0.2);
  /* --- 1-3: timber fort --- */
  if (!has(6)) { for (let i = 0; i < 40; i++) { const a = i / 40 * 6.28; if (Math.abs(Math.sin(a) - 1) < 0.02) continue; if (a > 1.35 && a < 1.8) continue; m.add('wood', cyl(0.42, 0.46, 3.6 + (i % 3) * 0.3, 7), wood, Math.cos(a) * 10.5, 2.9, Math.sin(a) * 10.5).add('wood', cone(0.42, 0.8, 7), 0x7a5a36, Math.cos(a) * 10.5, 5.0 + (i % 3) * 0.3, Math.sin(a) * 10.5); } }
  if (!has(4)) { const kh = has(2) ? 10 : 7; m.add('wood', box(6, kh, 6), wood, 0, kh / 2 + 1.2, -1).add('wood', box(6.6, 0.4, 6.6), 0x6a4a2a, 0, kh + 1.2, -1).add('roof', cone(5, 3.4, 4), 0x8a3a2a, 0, kh + 3, -1, 0, Math.PI / 4);
    for (let f = 0; f < (has(2) ? 2 : 1); f++) for (const k of [-1.4, 1.4]) wins.push([k, 4 + f * 3.4, 2.03, 0, 1, 1.4]); flag(0, kh + 5.6, -1); }
  if (has(3) && !has(9)) { for (const sd of [-1, 1]) m.add('wood', box(2.2, 8, 2.2), wood, sd * 3.6, 5.2, 10.8).add('roof', cone(1.9, 2, 4), 0x8a3a2a, sd * 3.6, 10.2, 10.8, 0, Math.PI / 4); m.add('wood', box(5, 1, 1.2), 0x6a4a2a, 0, 7.5, 10.8).add('wood', box(3, 4.5, 0.4), 0x5a3a22, 0, 3.4, 10.8); }
  if (has(3) && !has(7)) for (const [x, z] of [[-9, -8], [9, -8]]) m.add('wood', box(2, 9, 2), wood, x, 5.7, z).add('wood', box(3, 0.4, 3), 0x6a4a2a, x, 10.2, z).add('roof', cone(2.2, 2, 4), 0x8a3a2a, x, 11.4, z, 0, Math.PI / 4);
  /* --- 6+: stone curtain walls --- */
  if (has(6)) for (const [x, z, ry] of [[0, -W / 2, 0], [0, W / 2, 0], [-W / 2, 0, Math.PI / 2], [W / 2, 0, Math.PI / 2]]) {
    const front = z > 0, segs = front ? [[-5.25, 5.5], [5.25, 5.5]] : [[0, W]];
    for (const [o, len] of segs) { const ox = ry ? 0 : o, oz = ry ? o : 0; m.add('stone', box(len, H, T), stone, x + ox, H / 2 + 1.2, z + oz, 0, ry).add('stone', box(len, 0.5, T + 0.5), dark, x + ox, 1.45, z + oz, 0, ry); }
    for (let i = -3; i <= 3; i++) { if (front && Math.abs(i) < 1) continue; m.add('stone', box(1, 1.1, T + 0.1), stone, x + (ry ? 0 : i * 2.1), H + 1.75, z + (ry ? i * 2.1 : 0), 0, ry); }
    m.add('plain', box(W, 0.3, T + 0.2), trim, x, H + 1.2, z, 0, ry);
  }
  /* --- 7+: corner towers, 8 roofs, 17 taller, 24 crystal spires --- */
  if (has(7)) for (const [x, z] of [[-W / 2, -W / 2], [W / 2, -W / 2], [-W / 2, W / 2], [W / 2, W / 2]]) {
    const th = H + 4 + (has(17) ? 5 : 0) + L * 0.15;
    m.add('stone', cyl(2.3, 2.7, th, 16), stone, x, th / 2 + 1.2, z).add('stone', cyl(2.9, 2.5, 0.9, 16), dark, x, th + 1.1, z).add('plain', cyl(2.95, 2.95, 0.25, 16), trim, x, th + 1.6, z);
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; m.add('stone', box(0.75, 0.9, 0.75), stone, x + Math.cos(a) * 2.6, th + 2.15, z + Math.sin(a) * 2.6); m.add('plain', box(0.12, 0.8, 0.3), 0x1a1612, x + Math.cos(a + 0.4) * 2.42, th * 0.55, z + Math.sin(a + 0.4) * 2.42, 0, -(a + 0.4)); }
    if (has(8)) { m.add('roof', cone(3.1, 5.4, 16), roof, x, th + 4.6, z); flag(x, th + 8.2, z, has(30) ? 0xff5ad8 : 0x2f62d0); }
    if (has(24)) { const cr = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: 0x8af0ff, emissive: 0x3ad0ff, emissiveIntensity: 1.6, roughness: 0.1, metalness: 0.3 })); cr.position.set(x, th + 9.3, z); cr.scale.set(0.6, 1.8, 0.6); castleGroup.add(cr); castleAnim.push(t => { cr.rotation.y = t; cr.position.y = th + 9.3 + Math.sin(t * 2 + x) * 0.3; }); }
    if (has(5) && (x > 0) === (z > 0)) { m.add('wood', box(2.6, 0.3, 0.4), 0x6a4a2a, x, th + 2.9, z, 0, 0.6).add('wood', box(0.3, 0.3, 3), 0x8a6a42, x, th + 3.0, z, 0, 0.6).add('metal', cone(0.18, 0.6, 4), 0x444448, x + 1.6, th + 3.0, z + 1.1, 0, 0, -Math.PI / 2); }
    if (has(14) && x < 0 && z < 0 && false) { }
  }
  if (has(5) && !has(7)) for (const [x, z] of [[-9, -8], [9, -8]]) m.add('wood', box(2.8, 0.3, 0.5), 0x6a4a2a, x, 11.9, z).add('wood', box(0.35, 0.35, 3.2), 0x8a6a42, x, 12.0, z).add('metal', cone(0.2, 0.7, 4), 0x444448, x, 12.0, z + 1.9, Math.PI / 2, 0, 0);
  /* --- 9+: stone gatehouse, portcullis, drawbridge --- */
  if (has(9)) { for (const sd of [-1, 1]) { const gx = sd * 2.6, gz = W / 2 + 0.6, gh = H + 3; m.add('stone', cyl(1.6, 1.8, gh, 14), stone, gx, gh / 2 + 1.2, gz).add('plain', cyl(1.85, 1.85, 0.25, 14), trim, gx, gh + 1.25, gz);
      for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; m.add('stone', box(0.6, 0.8, 0.6), stone, gx + Math.cos(a) * 1.65, gh + 1.75, gz + Math.sin(a) * 1.65); }
      m.add('plain', box(1.4, 3.2, 0.1), 0x2f62d0, gx + sd * 0.1, gh - 1.6, gz + 1.82).add('plain', box(1.4, 0.3, 0.12), 0xffd23a, gx + sd * 0.1, gh, gz + 1.83); }
    m.add('stone', box(3.6, 2.4, 2.2), stone, 0, H + 0.6, W / 2 + 0.4);
    for (let i = -3; i <= 3; i++) m.add('metal', box(0.09, 4.4, 0.09), 0x2a2a30, i * 0.45, 3.4, W / 2 + 1.35); for (let j = 0; j < 4; j++) m.add('metal', box(3.2, 0.09, 0.09), 0x2a2a30, 0, 1.8 + j * 1.05, W / 2 + 1.36);
    m.add('wood', box(3.2, 0.25, 4.5), 0x6a4a2a, 0, 1.25, W / 2 + 3.2); }
  /* --- 10+: cannon battery on the front wall --- */
  if (has(10)) for (const sd of [-1, 1]) m.add('metal', cyl(0.38, 0.48, 2.4, 10), 0x2a2a30, sd * 6, H + 1.9, W / 2 + 0.8, Math.PI / 2 - 0.25, 0, 0).add('wood', box(1.2, 0.6, 1.6), 0x5a3a22, sd * 6, H + 1.5, W / 2 - 0.1).add('metal', sph(0.3, 1), 0x1a1a1e, sd * 6 + 0.8, H + 1.6, W / 2 - 0.5);
  /* --- 4+: stone keep, taller each level, 12 turrets + roof, 11 windows --- */
  if (has(4)) { const KH = 9 + L * 0.45, KW = 7 + (has(10) ? 1 : 0);
    m.add('stone', box(KW + 1, 1.2, KW + 1), dark, 0, 1.8, -1).add('stone', box(KW, KH, KW), keepC, 0, KH / 2 + 1.2, -1).add('plain', box(KW + 0.5, 0.35, KW + 0.5), trim, 0, KH + 1.2, -1);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; for (let k = -1; k <= 1; k++) m.add('stone', box(0.9, 1, 0.9), keepC, Math.cos(a) * KW / 2 - Math.sin(a) * k * 2.4, KH + 1.9, -1 + Math.sin(a) * KW / 2 + Math.cos(a) * k * 2.4); }
    if (has(12)) { for (const [x, z] of [[-KW / 2, -1 - KW / 2], [KW / 2, -1 - KW / 2], [-KW / 2, -1 + KW / 2], [KW / 2, -1 + KW / 2]]) m.add('stone', cyl(0.9, 0.6, 2.6, 10), keepC, x, KH + 0.4, z).add('roof', cone(1.1, 2.4, 10), roof, x, KH + 2.9, z);
      m.add('roof', cone(KW * 0.68, 6.5, 4), roof, 0, KH + 4.6, -1, 0, Math.PI / 4).add('plain', cyl(0.08, 0.08, 3, 4), 0xd8b04a, 0, KH + 9, -1).add('plain', sph(0.3, 1), 0xffd23a, 0, KH + 10.4, -1); }
    else flag(0, KH + 3.2, -1, 0x2f62d0, 1.2);
    const floors = Math.min(4, 1 + Math.floor(KH / 5));
    for (const side of [0, 1, 2, 3]) { const a = side * Math.PI / 2, nx = Math.sin(a), nz = Math.cos(a); for (let fl = 0; fl < floors; fl++) for (const k of (has(11) ? [-1.6, 1.6] : [0])) {
      const y = 4.4 + fl * 3.6, px = nx * (KW / 2 + 0.03) + Math.cos(a) * k, pz = -1 + nz * (KW / 2 + 0.03) - Math.sin(a) * k; wins.push([px, y, pz, a, 1.2, 1.7]);
      m.add('stone', cyl(0.68, 0.68, 0.25, 10, false), dark, px + nx * 0.06, y + 0.85, pz + nz * 0.06, Math.PI / 2, a, 0, 1, 1, 0.5).add('stone', box(1.45, 0.18, 0.3), dark, px + nx * 0.1, y - 0.92, pz + nz * 0.1, 0, a); } }
    if (has(11)) for (const sd of [-1, 1]) m.add('plain', box(1.3, 4, 0.1), 0x2f62d0, sd * (KW / 2 - 0.9), KH - 1.5, -1 + KW / 2 + 0.06).add('plain', box(1.3, 0.35, 0.12), 0xffd23a, sd * (KW / 2 - 0.9), KH + 0.4, -1 + KW / 2 + 0.07);
    if (has(20)) { m.add('metal', cyl(0.12, 0.3, 7, 6), 0xd8b04a, 0, KH + 13, -1); const orb = new THREE.Mesh(sph(0.8, 2), new THREE.MeshStandardMaterial({ color: 0xbfe8ff, emissive: 0x6ac8ff, emissiveIntensity: 2.5 })); orb.position.set(0, KH + 17, -1); castleGroup.add(orb); castleAnim.push(t => { orb.scale.setScalar(1 + Math.sin(t * 8) * 0.12 + (Math.random() < 0.02 ? 0.4 : 0)); }); }
    if (has(21)) { const rw = new THREE.Mesh(new THREE.CircleGeometry(1.5, 24), new THREE.MeshStandardMaterial({ color: 0xff5ad8, emissive: 0xc04aff, emissiveIntensity: 1.2 })); rw.position.set(0, KH - 2.5, -1 + KW / 2 + 0.08); castleGroup.add(rw); m.add('stone', new THREE.TorusGeometry(1.55, 0.18, 6, 24), keepC, 0, KH - 2.5, -1 + KW / 2 + 0.1); }
    if (has(25)) { const halo = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.22, 8, 48), new THREE.MeshStandardMaterial({ color: 0xffe27a, emissive: 0xffc83a, emissiveIntensity: 2.2 })); halo.position.set(0, KH + 14 + (has(20) ? 5 : 0), -1); halo.rotation.x = Math.PI / 2; castleGroup.add(halo); castleAnim.push(t => { halo.rotation.z = t * 0.6; halo.position.y = KH + 14 + (has(20) ? 5 : 0) + Math.sin(t) * 0.4; }); }
    if (has(30)) { const cr = new Mk(); cr.add(cyl(2.2, 2.4, 1, 16), 0xffd23a, 0, 0, 0); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; cr.add(cone(0.4, 1.4, 4), 0xffd23a, Math.cos(a) * 2.2, 1.1, Math.sin(a) * 2.2).add(sph(0.22, 1), [0xff3a5a, 0x3ad0ff, 0x5aff7a][i % 3], Math.cos(a) * 2.25, 0.2, Math.sin(a) * 2.25); }
      const cm = new THREE.Mesh(cr.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.9, roughness: 0.2, emissive: 0x7a5a00, emissiveIntensity: 0.8 })); cm.position.set(0, KH + 11.5, -1); castleGroup.add(cm); castleAnim.push(t => { cm.rotation.y = t * 0.4; }); }
  }
  /* --- 13 great hall, 14 donjon, 15 fire mortar, 29 dragon --- */
  const DH = 14 + L * 0.5;
  if (has(13)) { m.add('stone', box(4.5, 5, 3.2), keepC, 4.2, 3.7, -5.2).add('roof', cone(3.6, 2.6, 4), has(19) ? 0xe8b83a : 0x8a3a2a, 4.2, 7.5, -5.2, 0, Math.PI / 4, 0, 0.9, 1, 0.65); for (const k of [-1.2, 1.2]) wins.push([4.2 + k, 3.8, -3.58, 0, 0.9, 1.4]); }
  if (has(14)) { m.add('stone', cyl(2.2, 2.5, DH, 16), keepC, -4.2, DH / 2 + 1.2, -5.5).add('plain', cyl(2.6, 2.6, 0.3, 16), trim, -4.2, DH + 1.3, -5.5);
    if (!has(15)) m.add('roof', cone(2.8, 6, 16), roof, -4.2, DH + 4.4, -5.5);
    for (let k = 0; k < 3; k++) wins.push([-4.2 + Math.sin(0.5) * 2.42, 6 + k * 5, -5.5 + Math.cos(0.5) * 2.42, 0.5, 0.8, 1.3]); }
  if (has(15)) { m.add('stone', cyl(2.6, 2.4, 1, 16), dark, -4.2, DH + 1.8, -5.5).add('metal', cyl(0.8, 1.1, 1.6, 10), 0x2a2a30, -4.2, DH + 2.9, -5.5, 0.4, 0, 0); const fire = new THREE.Mesh(sph(0.7, 1), new THREE.MeshBasicMaterial({ color: 0xff8a2a, toneMapped: false })); fire.position.set(-4.2, DH + 3.8, -5.2); castleGroup.add(fire); castleAnim.push(t => { fire.scale.setScalar(0.8 + Math.random() * 0.4); if (Math.random() < 0.3) spawnPart(-4.2, DH + 4, -5.2, (Math.random() - 0.5), 3, (Math.random() - 0.5), 0xff8a2a, 0.25, 0.6, -1); }); }
  if (has(29)) { const d = new Mk(); d.add(sph(1.1, 1), 0x2a8a4a, 0, 0, 0, 0, 0, 0, 1.6, 0.8, 0.9).add(cone(0.45, 1.6, 6), 0x2a8a4a, 1.9, 0.6, 0, 0, 0, -1.1).add(box(1.1, 0.5, 0.6), 0x2a8a4a, 2.6, 1.3, 0).add(sph(0.12, 0), 0xffd23a, 3.0, 1.45, 0.22).add(sph(0.12, 0), 0xffd23a, 3.0, 1.45, -0.22).add(cone(0.15, 0.6, 4), 0xe8e0d0, 2.4, 1.8, 0.2).add(cone(0.15, 0.6, 4), 0xe8e0d0, 2.4, 1.8, -0.2);
      for (const sd of [-1, 1]) d.add(box(2.2, 0.08, 2.8), 0x3aa85a, -0.2, 0.6, sd * 1.8, sd * 0.5, 0, 0.2); d.add(cone(0.4, 2.2, 6), 0x2a8a4a, -2.2, 0, 0, 0, 0, Math.PI / 2 + 0.3);
      const dm = new THREE.Mesh(d.geo(), MAT_S); dm.position.set(-4.2, DH + 4.2, -5.5); dm.scale.setScalar(1.3); dm.castShadow = true; castleGroup.add(dm); castleAnim.push(t => { dm.rotation.y = Math.sin(t * 0.3) * 1.2; if (Math.random() < 0.02) for (let i = 0; i < 12; i++) spawnPart(-4.2 + Math.cos(dm.rotation.y) * 4, DH + 5.6, -5.5 - Math.sin(dm.rotation.y) * 4, Math.cos(-dm.rotation.y) * 12, -1, Math.sin(-dm.rotation.y) * 12, 0xff7a1a, 0.4, 0.6, 0); }); }
  /* --- 16 outer ring wall --- */
  if (has(16)) for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28 + 0.2; if (Math.abs(a - Math.PI / 2) < 0.35) continue; const x = Math.cos(a) * 15, z = Math.sin(a) * 15; m.add('stone', box(5.4, 2.2, 0.9), stone, x, 1.1, z, 0, -a + Math.PI / 2); if (i % 2 === 0) m.add('stone', cyl(0.8, 0.9, 3.4, 10), stone, x, 1.7, z).add('roof', cone(1, 1.4, 10), roof, x, 4.1, z); }
  /* --- 18 knight statues, 27 eternal flames --- */
  if (has(18)) for (const sd of [-1, 1]) { const st = new Mk(); soldierBody(st, 2, 0xd8d0c4); const sm = new THREE.Mesh(st.geo(), new THREE.MeshStandardMaterial({ color: has(19) ? 0xffe8a0 : 0xd8d0c4, metalness: has(19) ? 0.8 : 0.1, roughness: 0.5 })); sm.position.set(sd * 5.4, 1.6, W / 2 + 4); sm.rotation.y = -Math.PI / 2; sm.scale.setScalar(1.6); castleGroup.add(sm); m.add('stone', box(1.8, 1.6, 1.8), dark, sd * 5.4, 0.8, W / 2 + 4); }
  if (has(28)) for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28 + 0.4, x = Math.cos(a) * 12.4, z = Math.sin(a) * 12.4; m.add('stone', box(0.9, 5, 0.9), dark, x, 2.5, z).add('plain', cyl(0.7, 0.5, 0.4, 8), 0xd8b04a, x, 5.2, z); castleAnim.push(t => { if (Math.random() < 0.25) spawnPart(x, 5.6, z, (Math.random() - 0.5) * 0.6, 2.5, (Math.random() - 0.5) * 0.6, i % 2 ? 0x7af0ff : 0xff9a2a, 0.3, 0.5, -1); }); }
  /* --- 22 sky bridges between the towers --- */
  if (has(22)) for (const [x0, z0, x1, z1] of [[-W / 2, -W / 2, W / 2, -W / 2], [-W / 2, W / 2, -W / 2, -W / 2]]) { const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, ry = Math.atan2(z1 - z0, x1 - x0); m.add('stone', box(W, 0.6, 1.4), stone, mx, H + 8, mz, 0, -ry).add('plain', box(W, 0.2, 1.5), trim, mx, H + 8.4, mz, 0, -ry); }
  /* --- 26 moat --- */
  if (has(26)) { const moat = new THREE.Mesh(new THREE.RingGeometry(12.9, 14.2, 48).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x4ab8ff, emissive: 0x1a6ab0, emissiveIntensity: 0.5, roughness: 0.1, transparent: true, opacity: 0.85 })); moat.position.y = 0.45; castleGroup.add(moat); castleAnim.push(t => { if (Math.random() < 0.4) { const a = Math.random() * 6.28; spawnPart(Math.cos(a) * 13.5, 0.6, Math.sin(a) * 13.5, 0, 1.5, 0, 0xbfe8ff, 0.15, 0.5, -2); } }); }
  /* --- 27 floating islands --- */
  if (has(27)) for (let i = 0; i < 3; i++) { const g = new THREE.Group(), is = new Mk(); is.add(cone(2.2, 3.4, 7), 0x7a6a5a, 0, -1.7, 0, Math.PI, 0, 0).add(cyl(2.2, 2.2, 0.6, 7), 0x5aa83a, 0, 0.3, 0).add(cyl(0.6, 0.7, 2.6, 8), stone, 0, 1.9, 0).add(cone(0.8, 1.4, 8), roof, 0, 3.9, 0);
    const im = new THREE.Mesh(is.geo(), MAT_S); im.castShadow = true; g.add(im); castleGroup.add(g); castleAnim.push(t => { const a = t * 0.15 + i * 2.09; g.position.set(Math.cos(a) * 17, 18 + Math.sin(t + i) * 1.2, Math.sin(a) * 17 - 1); }); }
  castleGroup.add(m.group());
  if (wins.length) { castleWin = new THREE.Mesh(windowsGeo(wins), winMat); castleGroup.add(castleWin); }
  const gm = new Mk(); soldierBody(gm, 0, 0x2f5fcf); castleGuards = has(6) ? { im: makeIM(gm.geo(), MAT_S, 8, false), W, H } : null; if (castleGuards) { scene.remove(castleGuards.im); castleGroup.add(castleGuards.im); }
  const f = new MkM(); f.add('stone', cyl(2.6, 2.8, 0.8, 20), 0xb8b0a2, 0, 0.4).add('stone', cyl(0.5, 0.7, 2.2, 10), 0xc8c0b2, 0, 1.4).add('stone', cyl(1.2, 0.8, 0.4, 14), 0xb8b0a2, 0, 2.5).add('plain', sph(0.3, 1), 0xd8b04a, 0, 3.0);
  fountain = f.group(); fountain.position.set(-10.5, 0, 8.5); const water = new THREE.Mesh(cyl(2.35, 2.35, 0.1, 20), new THREE.MeshStandardMaterial({ color: 0x5ad0ff, emissive: 0x2a9ad0, emissiveIntensity: 0.6, transparent: true, opacity: 0.8, roughness: 0.1 })); water.position.y = 0.72; fountain.add(water); castleGroup.add(fountain);
  castleGroup.scale.setScalar(Math.min(1.15, sc));
  scene.add(castleGroup);
}
function syncCastle5(t, night) {
  for (const f of castleAnim) f(t);
  winMat.uniforms.T.value = t; winMat.uniforms.night.value = Math.min(1, Math.max(0, (night - 0.1) * 5)); winMat.uniforms.lit.value = G.def && G.def.blackT > 0 ? 0.12 : 1;
  if (castleGuards) { const { im, W, H } = castleGuards, P = W * 4; for (let i = 0; i < 6; i++) { let d = ((t * 1.1 + i * P / 6) % P + P) % P, x, z, f; const s = Math.floor(d / W), u = d % W - W / 2;
      if (s === 0) { x = u; z = -W / 2; f = 0; } else if (s === 1) { x = W / 2; z = u; f = Math.PI / 2; } else if (s === 2) { x = -u; z = W / 2; f = Math.PI; } else { x = -W / 2; z = -u; f = -Math.PI / 2; }
      setIM(im, i, x, H + 1.2, z, -f, 0.9); } fin(im, 6); }
  if (fountain && Math.random() < 0.5) spawnPart(-10.5 + (Math.random() - 0.5) * 0.6, 3.1, 8.5 + (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 3, 4 + Math.random() * 2, (Math.random() - 0.5) * 3, 0x9ae8ff, 0.14, 0.7);
  if (G.healing > 0 && Math.random() < 0.5) spawnPart(G.hero.x + (Math.random() - 0.5) * 2, 1, G.hero.z + (Math.random() - 0.5) * 2, 0, 4, 0, 0x7aff9a, 0.22, 0.8, -2);
}

/* ---------- guardian giants of the last land ---------- */
const giantViews = [];
function giantModel() {
  const g = new THREE.Group(), skin = 0xc8a080, tunic = 0x4a6a8a, mk = () => new Mk();
  const body = mk().add(new THREE.CylinderGeometry(1.7, 1.3, 3.6, 12), tunic, 0, 7.4, 0).add(new THREE.CylinderGeometry(1.4, 1.6, 1.6, 12), 0x5a4a3a, 0, 5.4, 0).add(box(0.3, 0.4, 3.2), 0x3a2a1a, 0, 5.9, 0).add(box(0.35, 0.5, 0.5), 0xd8b04a, 1.45, 5.9, 0)
    .add(sph(0.9, 1), skin, 0, 9.4, 0).add(sph(1.2, 2), skin, 0.1, 10.5, 0, 0, 0, 0, 1, 1.08, 0.95).add(sph(1.0, 1), 0xd0d0d0, 0.45, 9.8, 0, 0, 0, 0, 1, 1.2, 1.05).add(box(0.3, 0.12, 0.5), 0xd0d0d0, 1.05, 10.3, 0)
    .add(cone(0.18, 0.5, 5), skin, 1.25, 10.55, 0, 0, 0, -Math.PI / 2).add(sph(1.22, 1), 0x7a5a3a, -0.15, 10.9, 0, 0, 0, 0, 0.95, 0.7, 0.98).add(box(0.9, 0.4, 2.6), 0x2f5fcf, 0, 8.6, 0, 0, 0, 0);
  for (const sd of [-1, 1]) body.add(sph(0.16, 1), 0xffffff, 1.08, 10.7, sd * 0.42).add(sph(0.09, 1), 0x2a6ad0, 1.2, 10.7, sd * 0.42).add(box(0.12, 0.12, 0.42), 0xd0d0d0, 1.15, 11.0, sd * 0.42).add(sph(0.65, 1), 0x8a8a92, 0, 8.9, sd * 1.75, 0, 0, 0, 1, 0.8, 1);
  const bm = new THREE.Mesh(body.geo(), MAT_S); bm.castShadow = true; g.add(bm);
  const legs = [], arms = [];
  for (const sd of [-1, 1]) { const p = new THREE.Group(); p.position.set(0, 5, sd * 0.8); const l = new THREE.Mesh(mk().add(new THREE.CapsuleGeometry(0.55, 3, 4, 8), 0x5a4a3a, 0, -2.2, 0).add(box(1.5, 0.6, 0.9), 0x3a2a1a, 0.3, -4.6, 0).geo(), MAT_S); l.castShadow = true; p.add(l); g.add(p); legs.push(p);
    const a = new THREE.Group(); a.position.set(0, 8.7, sd * 1.95); const am = mk().add(new THREE.CapsuleGeometry(0.5, 2.6, 4, 8), skin, 0, -1.7, 0).add(sph(0.6, 1), skin, 0, -3.3, 0);
    if (sd > 0) am.add(cyl(0.35, 0.55, 5.5, 8), 0x6a4a2a, 0.3, -3.6, 0, 0, 0, Math.PI / 2 - 0.2).add(sph(0.9, 1), 0x5a3a22, 2.9, -3.1, 0);
    const amm = new THREE.Mesh(am.geo(), MAT_S); amm.castShadow = true; a.add(amm); g.add(a); arms.push(a); }
  g.userData = { legs, arms }; scene.add(g); return g;
}
function syncGiants5(t) {
  const gs = G.giants || []; while (giantViews.length < gs.length) giantViews.push(giantModel());
  giantViews.forEach((v, i) => { const g = gs[i]; v.visible = !!g && !g.dead && !G.dungeon; if (!v.visible) return;
    v.position.set(g.x, 0, g.z); v.rotation.y = -g.face; const sw = g.moving ? Math.sin(g.anim * 3.2) * 0.45 : 0;
    v.userData.legs[0].rotation.z = sw; v.userData.legs[1].rotation.z = -sw; v.userData.arms[0].rotation.z = -sw * 0.6; v.userData.arms[1].rotation.z = g.atk > 0 ? -2.4 + (0.5 - g.atk) * 6 : sw * 0.5; });
}

/* ---------- carrot weapons by tier, catapults, nests, the king's golden hammer ---------- */
function weaponGeo5(k) { const m = new Mk();
  switch (k) {
    case 0: m.add(cyl(0.07, 0.12, 1.3, 6), 0x7a5a32, 0, 0.6, 0).add(sph(0.2, 0), 0x6a4a2a, 0, 1.25, 0); break;                                 // club
    case 1: m.add(cyl(0.05, 0.05, 1.3, 5), 0x6a4a2a, 0, 0.6, 0).add(box(0.5, 0.35, 0.08), 0x8a8a8a, 0.22, 1.1, 0); break;                        // stone axe
    case 2: m.add(box(0.12, 1.3, 0.05), 0xd8dde4, 0, 0.95, 0).add(box(0.42, 0.08, 0.1), 0x8a6a2a, 0, 0.28, 0).add(cyl(0.04, 0.04, 0.3, 5), 0x4a2a1a, 0, 0.1, 0); break; // sword
    case 3: m.add(cyl(0.035, 0.035, 2.2, 5), 0x7a4a1a, 0, 0.9, 0).add(cone(0.1, 0.4, 4), 0xdde2ea, 0, 2.1, 0).add(box(0.1, 0.12, 0.12), 0xd03a2a, 0, 1.75, 0); break; // spear
    case 4: m.add(cyl(0.05, 0.05, 1.6, 5), 0x4a3020, 0, 0.75, 0).add(box(0.55, 0.5, 0.08), 0xb8c0cc, 0.27, 1.35, 0).add(box(0.55, 0.5, 0.08), 0xb8c0cc, -0.27, 1.35, 0); break; // battle axe
    default: m.add(box(0.16, 1.7, 0.06), 0xff7a2a, 0, 1.15, 0).add(box(0.5, 0.1, 0.12), 0xd8b04a, 0, 0.3, 0).add(cyl(0.04, 0.04, 0.32, 5), 0x2a1a10, 0, 0.1, 0);       // flaming blade
  } return m.geo(); }
function buildEnemyExtras5() {
  IM.wpn = []; for (let k = 0; k < 6; k++) IM.wpn.push(makeIM(weaponGeo5(k), k === 5 ? new THREE.MeshStandardMaterial({ vertexColors: true, emissive: 0xff5a10, emissiveIntensity: 1.4, roughness: 0.4 }) : k >= 2 ? MAT_METAL : MAT, MAXE, false));
  IM.hammer = makeIM(new Mk().add(cyl(0.12, 0.12, 4.2, 8), 0x6a3a1a, 0, 2.1, 0).add(box(1.6, 1.0, 1.0), 0xffd23a, 0, 4.2, 0).add(box(1.7, 0.18, 1.1), 0xffe27a, 0, 4.2, 0).add(cyl(0.2, 0.2, 0.5, 8), 0xffd23a, 0, 0.2, 0).geo(),
    new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.9, roughness: 0.25, emissive: 0x8a6000, emissiveIntensity: 0.6 }), 4, true);
  IM.cata = makeIM(new Mk().add(box(2.2, 0.25, 1.3), 0x6a4a2a, 0, 0.5, 0).add(cyl(0.35, 0.35, 0.2, 10), 0x4a3a2a, 0.8, 0.35, 0.75, Math.PI / 2).add(cyl(0.35, 0.35, 0.2, 10), 0x4a3a2a, -0.8, 0.35, 0.75, Math.PI / 2).add(cyl(0.35, 0.35, 0.2, 10), 0x4a3a2a, 0.8, 0.35, -0.75, Math.PI / 2).add(cyl(0.35, 0.35, 0.2, 10), 0x4a3a2a, -0.8, 0.35, -0.75, Math.PI / 2).add(box(0.25, 1.3, 0.25), 0x6a4a2a, 0, 1.2, 0.45).add(box(0.25, 1.3, 0.25), 0x6a4a2a, 0, 1.2, -0.45).geo(), MAT, 60);
  IM.cataArm = makeIM(new Mk().add(box(2.4, 0.18, 0.2), 0x8a6a42, 1.0, 0, 0).add(sph(0.35, 0), 0x8a857c, 2.2, 0.3, 0).geo(), MAT, 60, false);
  IM.nest = makeIM(new Mk().add(sph(1, 2), 0x6a4a2a, 0, 0, 0, 0, 0, 0, 1.3, 0.55, 1.3).add(sph(0.35, 1), 0x1a120a, 0.9, 0.25, 0.3).add(sph(0.3, 1), 0x1a120a, -0.6, 0.3, 0.8).add(sph(0.3, 1), 0x1a120a, -0.4, 0.3, -0.9)
    .add(cone(0.12, 0.6, 5), 0x4cb02e, 0.2, 0.75, 0.1).add(cone(0.12, 0.6, 5), 0x3e9a28, -0.2, 0.7, -0.3, 0.4).add(cone(0.12, 0.6, 5), 0x4cb02e, 0.5, 0.55, -0.5, -0.4).add(cone(0.2, 0.5, 6), 0xff8a2a, 0.9, 0.5, -0.2, 0, 0, -0.9).geo(), MAT_S, 12);
  IM.bandana = makeIM(new Mk().add(cyl(0.62, 0.66, 0.22, 12), 0xd02a3a, 0, 0, 0).add(box(0.1, 0.4, 0.3), 0xd02a3a, -0.6, -0.15, 0, 0, 0, 0.4).add(box(0.25, 0.25, 0.05), 0x111111, 0.5, 0.25, 0.3).add(box(0.25, 0.25, 0.05), 0x111111, 0.5, 0.25, -0.3).geo(), MAT_S, 8, false);
}
// called once per enemy from the main loop. ry = -face, y = body base, s = size scale
function enemyExtras5(e, y, ry, s, t, cnt) {
  const fx = Math.cos(e.face), fz = Math.sin(e.face), sxv = -fz, szv = fx;
  if (e.k === 'king' && cnt.hm < 4) { const sw = e.windT > 0 ? 1.6 : e.atk > 0 ? -1.2 : Math.sin(t * 2) * 0.15; tmpQ.setFromEuler(tmpE.set(0, ry, -0.2 + sw)); tmpM.compose(tmpV.set(e.x + sxv * 1.1 * s, y + 1.1 * s, e.z + szv * 1.1 * s), tmpQ, tmpS.set(s * 0.55, s * 0.55, s * 0.55)); IM.hammer.setMatrixAt(cnt.hm++, tmpM); return; }
  if (e.k === 'catapult' && cnt.ca < 60) { setIM(IM.cata, cnt.ca, e.x - fx * 0.6 * s, y, e.z - fz * 0.6 * s, ry, s * 0.9); tmpQ.setFromEuler(tmpE.set(0, ry, e.atk > 0 ? 1.3 : 0.25)); tmpM.compose(tmpV.set(e.x - fx * 1.2 * s, y + 1.4 * s, e.z - fz * 1.2 * s), tmpQ, tmpS.set(s * 0.9, s * 0.9, s * 0.9)); IM.cataArm.setMatrixAt(cnt.ca, tmpM); cnt.ca++; }
  if (e.k === 'bounty' && cnt.bd < 8) setIM(IM.bandana, cnt.bd++, e.x, y + 1.85 * s, e.z, ry, s);
  if (e.wt !== undefined && cnt.w[e.wt] < MAXE) { const sw = e.atk > 0 ? -0.2 - (0.25 - Math.min(0.25, e.atk)) * 8 : -0.35 + Math.sin(e.anim * 11) * 0.1, ws = s * (e.T.boss ? 1.6 : 1);
    tmpQ.setFromEuler(tmpE.set(0, ry, sw)); tmpM.compose(tmpV.set(e.x + sxv * 0.78 * s, y + 0.95 * s, e.z + szv * 0.78 * s), tmpQ, tmpS.set(ws, ws, ws)); IM.wpn[e.wt].setMatrixAt(cnt.w[e.wt]++, tmpM);
    if (e.wt === 5 && Math.random() < 0.08) spawnPart(e.x + sxv * 0.78 * s, y + 2 * s, e.z + szv * 0.78 * s, 0, 3, 0, 0xff8a2a, 0.15, 0.4, -2); }
  if (e.T.golden && Math.random() < 0.15) spawnPart(e.x + (Math.random() - 0.5), y + 1.5 * s, e.z + (Math.random() - 0.5), 0, 2, 0, 0xffe27a, 0.14, 0.6, -1);
  if (e.k === 'saboteur' && Math.random() < 0.2) spawnPart(e.x, y + 1, e.z, (Math.random() - 0.5) * 5, 2, (Math.random() - 0.5) * 5, 0x8ae8ff, 0.1, 0.25, 0);
  if (e.blood && Math.random() < 0.03) spawnPart(e.x, y + 2 * s, e.z, 0, 1.5, 0, 0xff2a2a, 0.12, 0.6, -1);
}

/* ---------- lost villagers and beacons ---------- */
const beaconPool = []; let lostGeo = null;
function syncBeacons5(t) {
  if (!lostGeo) { const m = new Mk(); soldierBody(m, 1, 0xc07a3a); lostGeo = m.geo(); }
  const list = []; for (const l of G.lost || []) list.push({ x: l.x, z: l.z, col: 0x5aff7a, v: true });
  for (const e of G.enemies) if ((e.k === 'bounty' || e.T.nest) && !e.dead) list.push({ x: e.x, z: e.z, col: e.k === 'bounty' ? 0xff3a6a : 0xb07a3a });
  while (beaconPool.length < list.length) { const g = new THREE.Group(); const b = new THREE.Mesh(cyl(0.8, 1.2, 40, 10, true), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); b.position.y = 20; const v = new THREE.Mesh(lostGeo, MAT_S); v.scale.setScalar(1.3); v.castShadow = true; g.add(b, v); g.userData = { b, v }; scene.add(g); beaconPool.push(g); }
  beaconPool.forEach((g, i) => { const q = list[i]; g.visible = !!q && !G.dungeon; if (!g.visible) return; g.position.set(q.x, 0, q.z); g.userData.b.material.color.set(q.col); g.userData.b.material.opacity = 0.16 + Math.sin(t * 4) * 0.06; g.userData.v.visible = !!q.v; if (q.v) { g.userData.v.rotation.y = t * 0.5; g.userData.v.position.y = Math.abs(Math.sin(t * 6)) * 0.4; } });
}

/* ---------- fireworks after a won night ---------- */
const rockets = [];
function fireworks(n) { for (let i = 0; i < n; i++) rockets.push({ x: (Math.random() - 0.5) * 30, z: (Math.random() - 0.5) * 30, y: 2, vy: 26 + Math.random() * 10, d: i * 0.25, col: [0xff4a4a, 0xffd23a, 0x4ad0ff, 0x7aff5a, 0xff7ae0, 0xffffff][i % 6] }); }
function syncFireworks(dt) { for (let i = rockets.length - 1; i >= 0; i--) { const r = rockets[i]; if (r.d > 0) { r.d -= dt; continue; } r.y += r.vy * dt; r.vy -= 18 * dt; spawnPart(r.x, r.y, r.z, 0, -2, 0, 0xffe0a0, 0.12, 0.3, 0);
  if (r.vy < 2) { for (let k = 0; k < 40; k++) { const a = Math.random() * 6.28, b = Math.random() * 3.14, sp = 9 + Math.random() * 5; spawnPart(r.x, r.y, r.z, Math.cos(a) * Math.sin(b) * sp, Math.cos(b) * sp, Math.sin(a) * Math.sin(b) * sp, r.col, 0.3, 1.4, 6); } flash(r.x, r.y, r.z, r.col, 4, 0.3); rockets.splice(i, 1); } } }

/* ---------- v5 events ---------- */
export function handleEvents5(evs) {
  for (const [t, d] of evs) switch (t) {
    case 'segHit': if (d.s) burst(d.s.x, 2.5 * d.s.L.sc, d.s.z, DF.fenceLvl() >= 4 ? 0xb8b0a2 : 0x8a6a42, 3, 5, 0.25, 4); break;
    case 'segDown': if (d.s) { const s = d.s; burst(s.x, 2 * s.L.sc, s.z, DF.fenceLvl() >= 4 ? 0xb8b0a2 : 0x8a6a42, 22, 10, 0.5, 8); burst(s.x, 1, s.z, 0x9a8a6a, 14, 7, 0.7, 3); flash(s.x, 2, s.z, 0xffc07a, 3, 0.25); if ((s.x - camX) ** 2 + (s.z - camZ) ** 2 < 100 * 100) shake = Math.max(shake, 0.3); } break;
    case 'segUp': if (d.s) { ringFx(d.s.x, d.s.z, 5, 0x7aff8a, 0.5); burst(d.s.x, 3, d.s.z, 0xffe27a, 10, 5, 0.25); } break;
    case 'hutDown': { const h = d.hut; burst(h.x, 3, h.z, 0xe8dcc0, 18, 9, 0.4, 7); flash(h.x, 2, h.z, 0xffa04a, 3, 0.25); break; }
    case 'hutUp': { const h = d.hut; ringFx(h.x, h.z, 4, 0x7aff8a, 0.5); break; }
    case 'stomp': ringFx(d.x, d.z, d.r, 0xd8c8a0, 0.5); burst(d.x, 0.5, d.z, 0x9a8a6a, 16, 12, 0.5, 7); if ((d.x - camX) ** 2 + (d.z - camZ) ** 2 < 90 * 90) shake = Math.max(shake, 0.4); break;
    case 'giantDown': burst(d.x, 6, d.z, 0xc8a080, 30, 12, 0.6, 8); break;
    case 'vault': burst(d.x, 0.4, d.z, 0xc8b48a, 10, 5, 0.3, 3); break;
    case 'raidEnd': if (d.night) fireworks(d.blood ? 26 : 16); break;
    case 'castleFall': flash(0, 8, 0, 0xffe08a, 40, 0.8); ringFx(0, 0, 60, 0xffe08a, 1.2); for (let i = 0; i < 4; i++) burst(0, 10, 0, 0xb8b0a2, 20, 16, 0.6, 12); shake = 1.2; break;
    case 'steal': spawnPart(d.x, 2, d.z, 0, 6, 0, 0xffd23a, 0.3, 0.8, 6); break;
    case 'hornOut': ringFx(d.x, d.z, 6, 0xffd23a, 0.5); flash(d.x, 2, d.z, 0xffe27a, 3, 0.3); break;
    case 'hornIn': ringFx(0, 14, 7, 0xffd23a, 0.6); confetti(0, 3, 14, 30); camX = G.hero.x; camZ = G.hero.z; break;
    case 'blackout': for (const l of (G.def ? G.def.lamps : [])) if ((l.x - camX) ** 2 + (l.z - camZ) ** 2 < 120 * 120 && Math.random() < 0.5) burst(l.x, l.h, l.z, 0x8ae8ff, 4, 6, 0.12, 3); shake = Math.max(shake, 0.3); break;
    case 'rescue': confetti(d.x, 2, d.z, 40); ringFx(d.x, d.z, 6, 0x5aff7a, 0.6); break;
    case 'nestPuff': burst(d.x, 1, d.z, 0x6a4a2a, 10, 6, 0.4, 5); break;
    case 'expand': case 'continued': buildWalls5(); break;
    case 'cinIn': case 'cinOut': camX = G.hero.x; camZ = G.hero.z; break;
    case 'eat': for (let i = 0; i < 16; i++) spawnPart(G.hero.x, 5, G.hero.z, (Math.random() - 0.5) * 6, 4 + Math.random() * 3, (Math.random() - 0.5) * 6, [0xffd23a, 0xff8a5a, 0x7aff9a][i % 3], 0.25, 1, 6); ringFx(G.hero.x, G.hero.z, 4, 0x7aff9a, 0.5); break;
    case 'greet': confetti(d.n.x, 3, d.n.z, 14); break;
    case 'castleZap': for (const [x, z] of d.pts) { flash(x, 2, z, 0x9ae8ff, 3, 0.25); burst(x, 1.5, z, 0xbfe8ff, 8, 8, 0.15, 3); for (let k = 0; k < 10; k++) { const f = k / 10; spawnPart(x * f, 30 * (1 - f) + 2, -1 * (1 - f) + z * f, 0, 0, 0, 0xbfe8ff, 0.35, 0.25, 0); } } break;
    case 'sunbeam': flash(d.x, 3, d.z, 0xffe27a, 8, 0.4); ringFx(d.x, d.z, 7, 0xffd23a, 0.6); for (let k = 0; k < 20; k++) spawnPart(d.x + (Math.random() - 0.5) * 2, k * 1.6, d.z + (Math.random() - 0.5) * 2, 0, -3, 0, 0xfff0a0, 0.5, 0.4, 0); break;
  }
}
export function frame5(dt, t, night) {
  syncInterior(t); syncStoryGuide(t); syncWalls5(t); syncHuts5(); syncLamps5(t, night); syncBuilders5(t); syncCastle5(t, night); syncGiants5(t); syncBeacons5(t); syncFireworks(dt);
}
export function repairBars() { return repairs; }

function wallLift(x, z) { if (!G.def || !DF.fenceUp()) return 0; const r = Math.hypot(x, z); let best = 0; for (const L of G.def.layers) { const d = Math.abs(r - L.R); if (d < 10) best = Math.max(best, (4.2 * L.sc + 2) * (1 - d / 10)); } return best; }
function extraBars5(bars, camQ, right) {
  const bar = (x, y, z, f, w, col) => { if (bars >= 716) return; setIMq(IM.barBg, bars, x, y, z, camQ, w + 0.15, 0.36, 1); setIMq(IM.barFg, bars, x - right.x * (1 - f) * w / 2, y, z - right.z * (1 - f) * w / 2, camQ, w * Math.max(0.001, f), 0.26, 1); IM.barFg.setColorAt(bars, tmpC.set(col)); bars++; };
  if (G.def) for (const h of G.def.huts) if (!h.down && h.hp < h.hpMax && (h.x - camX) ** 2 + (h.z - camZ) ** 2 < 120 * 120) bar(h.x, 7, h.z, h.hp / h.hpMax, 2.6, 0xffb23a);
  for (const g of G.giants || []) if (!g.dead && g.hp < g.max) bar(g.x, 15, g.z, g.hp / g.max, 6, 0x4ad0ff);
  for (const r of repairs) bar(r[0] * 0.5 + r[2] * 0.5, r[5] + 1.5, r[1] * 0.5 + r[3] * 0.5, Math.max(0, Math.min(1, r[4])), 3.2, 0x5aff7a);
  return bars;
}
/* ---------- story / task guide: a cyan arrow at the target and glowing dots on the ground leading there ---------- */
let SG = null, sgT = null;
export function setStoryGuide(x, z) { sgT = x === null || x === undefined ? null : { x, z }; }
function syncStoryGuide(t) {
  if (!SG) { SG = { arrow: new THREE.Mesh(cone(1.1, 2.4, 4), emiMat(0x5bd0ff, 2)), dots: makeIM(new THREE.CircleGeometry(0.45, 10).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x7ae8ff, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false }), 40, false) }; SG.arrow.rotation.x = Math.PI; scene.add(SG.arrow); }
  if (!sgT || G.dungeon) { SG.arrow.visible = false; fin(SG.dots, 0); return; }
  SG.arrow.visible = true; SG.arrow.position.set(sgT.x, 6 + Math.abs(Math.sin(t * 4)) * 1.8, sgT.z); SG.arrow.rotation.y = t * 2;
  const h = G.hero, dx = sgT.x - h.x, dz = sgT.z - h.z, d = Math.hypot(dx, dz), n = Math.min(40, Math.floor(Math.min(d, 120) / 3)); let k = 0;
  for (let i = 1; i <= n; i++) { const f = (i * 3 + (t * 6) % 3) / d; if (f >= 1) break; setIM(SG.dots, k++, h.x + dx * f, 0.2, h.z + dz * f, 0, 1 - i / (n + 4)); } fin(SG.dots, k);
}

/* =====================================================================
   v5.1 castle interior: courtyard, throne hall, 8 buildings by level, townsfolk
   ===================================================================== */
let CINV = null;
function npcGeo(n) {
  const m = new Mk(), L = { g: n.g, skin: (n.i * 3) % 6, hair: n.g === 'f' ? [1, 2, 3, 6][n.i % 4] : [0, 0, 4, 5][n.i % 4], hairC: (n.i * 5) % 8, eyes: n.i % 6, beard: n.g === 'm' ? n.i % 5 : 0 };
  const k = n.kid ? 0.7 : 1, col = n.col;
  for (const sd of [-1, 1]) m.add(new THREE.CapsuleGeometry(0.12 * k, 0.55 * k, 3, 8), 0x3a2a1e, 0, 0.5 * k, sd * 0.15 * k).add(box(0.3 * k, 0.14, 0.17 * k), 0x2a1a10, 0.05, 0.07, sd * 0.15 * k);
  if (n.g === 'f') m.add(new THREE.CylinderGeometry(0.26 * k, 0.5 * k, 1.1 * k, 12), col, 0, 0.85 * k, 0); else m.add(new THREE.CylinderGeometry(0.3 * k, 0.26 * k, 0.5 * k, 10), 0x4a3a2a, 0, 1.0 * k, 0);
  m.add(new THREE.CylinderGeometry(0.32 * k, 0.27 * k, 0.7 * k, 10), col, 0, 1.55 * k, 0).add(box(0.05, 0.1 * k, 0.5 * k), 0xd8b04a, 0.25 * k, 1.25 * k, 0);
  for (const sd of [-1, 1]) m.add(new THREE.CapsuleGeometry(0.08 * k, 0.45 * k, 3, 6), col, 0.05, 1.5 * k, sd * 0.38 * k, sd * 0.15, 0, -0.2).add(sph(0.075 * k, 1), 0xf0c8a0, 0.14, 1.2 * k, sd * 0.42 * k);
  m.add(new THREE.CylinderGeometry(0.09 * k, 0.1 * k, 0.15, 6), 0xf0c8a0, 0, 1.95 * k, 0);
  addHead(m, L, 0.02, 2.22 * k, 0.85 * k);
  const y = 2.22 * k, hs = 0.85 * k;
  switch (n.hat) {
    case 'chef': m.add(cyl(0.26 * hs, 0.22 * hs, 0.4 * hs, 10), 0xffffff, -0.03, y + 0.38 * hs, 0).add(sph(0.3 * hs, 1), 0xffffff, -0.03, y + 0.62 * hs, 0); break;
    case 'helm': m.add(sph(0.33 * hs, 1), 0xb8c0cc, -0.03, y + 0.12 * hs, 0, 0, 0, 0, 1, 0.75, 1).add(box(0.04, 0.3 * hs, 0.06), 0xd03a2a, -0.05, y + 0.45 * hs, 0); break;
    case 'tiara': m.add(new THREE.TorusGeometry(0.27 * hs, 0.03, 4, 14), 0xffd23a, -0.04, y + 0.2 * hs, 0, Math.PI / 2, 0, 0.2).add(sph(0.05, 0), 0xff5ad8, 0.22 * hs, y + 0.24 * hs, 0); break;
    case 'cap': m.add(sph(0.3 * hs, 1), 0x3a6ab0, -0.04, y + 0.15 * hs, 0, 0, 0, 0, 1, 0.55, 1).add(box(0.25 * hs, 0.04, 0.3 * hs), 0x3a6ab0, 0.24 * hs, y + 0.12 * hs, 0); break;
    case 'feather': m.add(cone(0.38 * hs, 0.3 * hs, 10), 0x2a8a4a, -0.03, y + 0.32 * hs, 0).add(box(0.03, 0.5 * hs, 0.08), 0xff3a3a, -0.2, y + 0.55 * hs, 0.1, 0, 0, 0.5); break;
    case 'hood': m.add(sph(0.36 * hs, 1), col, -0.08, y + 0.05 * hs, 0, 0, 0, 0, 1, 1.05, 1); break;
    case 'scarf': m.add(new THREE.TorusGeometry(0.2 * hs, 0.08, 6, 14), 0xc03a3a, 0, y - 0.33 * hs, 0, Math.PI / 2, 0, 0); break;
    case 'straw': m.add(cyl(0.55 * hs, 0.55 * hs, 0.04, 14), 0xe8c86a, -0.03, y + 0.22 * hs, 0).add(cyl(0.25 * hs, 0.3 * hs, 0.25 * hs, 10), 0xe8c86a, -0.03, y + 0.35 * hs, 0); break;
    case 'wizard': m.add(cone(0.34 * hs, 0.9 * hs, 10), 0x2a4ab0, -0.05, y + 0.55 * hs, 0, 0, 0, 0.15).add(sph(0.06, 0), 0xffd23a, -0.15, y + 0.95 * hs, 0); break;
    case 'jester': for (const sd of [-1, 1]) m.add(cone(0.13 * hs, 0.55 * hs, 8), sd > 0 ? 0xff3a6a : 0xffd23a, -0.03, y + 0.4 * hs, sd * 0.2 * hs, sd * 0.7, 0, 0).add(sph(0.06, 0), 0xffd23a, -0.03, y + 0.62 * hs, sd * 0.42 * hs); break;
  }
  if (n.role === 'Smith') m.add(box(0.06, 0.7, 0.42), 0x3a2a1a, 0.28, 1.3, 0);
  if (n.role === 'Bard') m.add(sph(0.22, 1), 0xb07a3a, 0.3, 1.35, -0.3, 0, 0, 0, 1, 1.3, 0.5).add(box(0.5, 0.06, 0.06), 0x5a3a1a, 0.55, 1.6, -0.3, 0, 0, 0.5);
  return m.geo();
}
function plotModel(B, l) {
  const m = new MkM(), s = 0.75 + 0.1 * l, roof = l >= 5 ? 0xe8b83a : [0xa8322a, 0x3a62c0, 0x6a4a2a, 0x2a8a5a, 0x8a3a8a][B.id.length % 5];
  if (!l) { m.add('wood', box(7, 0.3, 7), 0x7a5a3a, 0, 0.15, 0).add('wood', cyl(0.1, 0.1, 1.8, 5), 0x6a4a2a, 2.8, 0.9, 2.8).add('wood', box(1.6, 1, 0.1), 0xc8a060, 2.8, 1.7, 2.86);
    for (const [x, z] of [[-3.3, -3.3], [3.3, -3.3], [-3.3, 3.3], [3.3, 3.3]]) m.add('wood', cyl(0.12, 0.12, 1, 5), 0x8a6a42, x, 0.5, z); return m.group(); }
  const H = 3 + l * 0.7, W = 5.5 * s, wall = B.id === 'chapel' || B.id === 'library' || B.id === 'treasury' ? 0xe8e0d0 : 0xd8c8a8;
  if (B.id === 'garden') { m.add('stone', box(8, 0.3, 8), 0x5a9a3a, 0, 0.15, 0); for (let i = 0; i < 4 + l * 2; i++) { const a = i / (4 + l * 2) * 6.28, r = 2.6 + (i % 2) * 0.8; m.add('leaf', sph(0.6, 1), 0x3a8a2a, Math.cos(a) * r, 0.7, Math.sin(a) * r).add('plain', sph(0.18, 0), [0xff5a7a, 0xffd23a, 0xff8ad8, 0xffffff][i % 4], Math.cos(a) * r, 1.25, Math.sin(a) * r); }
    if (l >= 2) m.add('bark', cyl(0.25, 0.35, 2.4, 6), 0x6a4a2a, 0, 1.2, 0).add('leaf', sph(1.4, 1), 0x4aa83a, 0, 3, 0); if (l >= 4) m.add('stone', cyl(1, 1.1, 0.5, 12), 0xb8b0a2, 2.5, 0.25, 2.5).add('plain', sph(0.25, 1), 0x6ad0ff, 2.5, 0.6, 2.5); if (l >= 5) m.add('plain', new THREE.TorusGeometry(2, 0.12, 6, 20, Math.PI), 0xe8b83a, 0, 0, -3, 0, 0, 0); return m.group(); }
  if (B.id === 'yard') { m.add('wood', box(8, 0.2, 8), 0xc8a870, 0, 0.1, 0); for (let i = 0; i < 1 + l; i++) { const x = -2.6 + (i % 3) * 2.6, z = -1.8 + Math.floor(i / 3) * 3.4; m.add('wood', cyl(0.12, 0.12, 2, 5), 0x6a4a2a, x, 1, z).add('wood', box(1.2, 0.15, 0.15), 0x6a4a2a, x, 1.5, z).add('plain', sph(0.32, 1), 0xe8c86a, x, 2.2, z).add('plain', new THREE.CircleGeometry(0.25, 10), 0xd03a2a, x + 0.01, 2.2, z + 0.31); }
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; m.add('wood', box(0.15, 1, 0.15), 0x6a4a2a, Math.cos(a) * 4, 0.5, Math.sin(a) * 4); } return m.group(); }
  if (B.id === 'games') { m.add('wood', box(7, 0.25, 7), 0x8a5a3a, 0, 0.12, 0); const tent = 0xff5a7a; m.add('roof', cone(3.8 * s, 3.5 + l * 0.6, 10), tent, 0, 2.5 + l * 0.3, 0).add('plain', cyl(3.6 * s, 3.6 * s, 2.4, 10, true), 0xffe0a0, 0, 1.2, 0); for (let i = 0; i < l + 2; i++) { const a = i / (l + 2) * 6.28; m.add('plain', box(0.06, 0.8, 0.6), [0xff3a5a, 0x3ad0ff, 0xffd23a, 0x5aff7a][i % 4], Math.cos(a) * 3.8 * s, 3.6 + l * 0.3, Math.sin(a) * 3.8 * s); } m.add('plain', sph(0.3, 1), 0xffd23a, 0, 4.4 + l * 0.9, 0); return m.group(); }
  m.add('stone', box(W + 0.6, 0.5, W + 0.6), 0x9a948a, 0, 0.25, 0).add('stone', box(W, H, W * 0.85), wall, 0, H / 2 + 0.5, 0);
  if (B.id === 'chapel') { m.add('roof', cone(W * 0.62, 3, 4), roof, 0, H + 2, 0, 0, Math.PI / 4).add('stone', box(1.6, 3 + l, 1.6), wall, 0, H + 2 + l * 0.5, W * 0.3).add('roof', cone(1.2, 2.4, 4), roof, 0, H + 4.7 + l, W * 0.3, 0, Math.PI / 4).add('plain', box(0.12, 1, 0.12), 0xffd23a, 0, H + 6.4 + l, W * 0.3).add('plain', box(0.6, 0.12, 0.12), 0xffd23a, 0, H + 6.6 + l, W * 0.3); }
  else if (B.id === 'treasury') { m.add('roof', sph(W * 0.42, 2), l >= 3 ? 0xe8b83a : 0x8a9ab0, 0, H + 0.5, 0, 0, 0, 0, 1, 0.75, 1); for (let i = 0; i < l * 3; i++) m.add('plain', cyl(0.35, 0.35, 0.18, 10), 0xffd23a, (i % 3 - 1) * 0.8 + 1.5, 0.6 + Math.floor(i / 3) * 0.2, W * 0.5 + 0.8); for (const sd of [-1, 1]) m.add('stone', cyl(0.3, 0.3, H, 10), 0xf2eee6, sd * W * 0.35, H / 2 + 0.5, W * 0.45); }
  else if (B.id === 'library') { m.add('roof', cone(W * 0.7, 2.6, 4), roof, 0, H + 1.8, 0, 0, Math.PI / 4); if (l >= 3) m.add('stone', cyl(1.2, 1.3, H + 4, 10), wall, W * 0.45, (H + 4) / 2 + 0.5, -W * 0.3).add('roof', cone(1.5, 3, 10), 0x2a4ab0, W * 0.45, H + 6, -W * 0.3); for (let i = 0; i < l + 1; i++) m.add('plain', box(0.3, 0.9, 0.6), [0xc03a3a, 0x3a6ab0, 0x3aa85a, 0xd8a83a][i % 4], -1.2 + i * 0.5, 1.2, W * 0.43 + 0.1); }
  else if (B.id === 'armory') { m.add('roof', cone(W * 0.7, 2.2, 4), roof, 0, H + 1.6, 0, 0, Math.PI / 4); for (let i = 0; i < l + 1; i++) m.add('metal', box(0.12, 1.8, 0.12), 0xc8d0d8, -1.5 + i * 0.7, 1.4, W * 0.43 + 0.2, 0, 0, 0.15).add('metal', box(0.5, 0.08, 0.12), 0x8a6a2a, -1.5 + i * 0.7, 0.9, W * 0.43 + 0.2); m.add('metal', cyl(0.6, 0.8, 0.9, 8), 0x3a3a40, W * 0.5 + 0.8, 0.45, 1); }
  else { /* kitchen */ m.add('roof', cone(W * 0.7, 2.2, 4), roof, 0, H + 1.6, 0, 0, Math.PI / 4).add('stone', box(0.9, 3, 0.9), 0x8a857c, W * 0.3, H + 2, -W * 0.2); for (let i = 0; i < Math.min(3, l); i++) { const tz = W * 0.55 + 1.6 + i * 2.2; m.add('wood', box(4, 0.15, 1.3), 0x8a5a3a, 0, 1.05, tz).add('wood', box(0.15, 1, 0.15), 0x6a4a2a, -1.7, 0.5, tz).add('wood', box(0.15, 1, 0.15), 0x6a4a2a, 1.7, 0.5, tz).add('plain', sph(0.22, 1), 0xd8873a, -1, 1.3, tz).add('plain', cyl(0.3, 0.3, 0.1, 10), 0xe8e0d0, 0.8, 1.15, tz).add('plain', sph(0.15, 1), 0xd03a3a, 0.8, 1.27, tz); } }
  m.add('glass', box(0.9, 0.9, 0.08), 0xffc860, -W * 0.25, H * 0.6 + 0.5, W * 0.425 + 0.02).add('glass', box(0.9, 0.9, 0.08), 0xffc860, W * 0.25, H * 0.6 + 0.5, W * 0.425 + 0.02).add('wood', box(1.2, 2, 0.1), 0x5a3a22, 0, 1.5, W * 0.425 + 0.03);
  if (l >= 3) m.add('plain', box(0.9, 1.8, 0.08), 0x2f62d0, -W * 0.45, H * 0.5, W * 0.43 + 0.06).add('plain', box(0.9, 1.8, 0.08), 0x2f62d0, W * 0.45, H * 0.5, W * 0.43 + 0.06);
  return m.group();
}
function buildInterior() {
  const g = new THREE.Group(), m = new MkM(), X = CI.CIN.x, Z = CI.CIN.z, hw = CI.CIN.hw, hd = CI.CIN.hd;
  m.add('stone', box(hw * 2 + 30, 1, hd * 2 + 30), 0x4a6a3a, 0, -0.5, 0).add('stone', box(hw * 2, 0.3, hd * 2), 0xb8b0a2, 0, 0.15, 0);
  m.add('plain', box(4, 0.05, hd * 2 - 8), 0xa8282a, 0, 0.32, 3).add('plain', box(4.4, 0.04, hd * 2 - 8), 0xe8b83a, 0, 0.31, 3);
  for (const [x, z, w, d, h] of [[0, -hd, hw * 2 + 4, 3, 11], [0, hd, hw * 2 + 4, 2, 1.6], [-hw, 0, 3, hd * 2, 11], [hw, 0, 3, hd * 2, 11]]) { m.add('stone', box(w, h, d), 0xc9c2b4, x, h / 2, z); }
  for (let i = -6; i <= 6; i++) m.add('stone', box(1.4, 1.4, 3.2), 0xc9c2b4, i * 5.2, 11.6, -hd);
  for (const [x, z] of [[-hw, -hd], [hw, -hd]]) m.add('stone', cyl(3.4, 3.8, 16, 14), 0xc9c2b4, x, 8, z).add('roof', cone(4.2, 6, 14), 0x2f5ab8, x, 19, z);
  for (let i = -5; i <= 5; i += 2) for (const zz of [-hd + 1.6]) m.add('plain', box(1.4, 4, 0.1), 0x2f62d0, i * 5.4, 7, zz * 1 + (zz < 0 ? 0.01 : -0.01)).add('plain', box(1.4, 0.4, 0.12), 0xffd23a, i * 5.4, 9, zz);
  // throne hall
  const tz = -hd + 5; m.add('stone', box(22, 14, 8), 0xd6cfc2, 0, 7, tz - 2).add('roof', cone(14, 6, 4), 0x2f5ab8, 0, 17, tz - 2, 0, Math.PI / 4, 0, 1, 1, 0.45).add('stone', box(10, 1, 6), 0xa39c90, 0, 0.8, tz + 2).add('stone', box(6, 1, 4), 0xa39c90, 0, 1.6, tz + 1.5);
  m.add('plain', box(2.2, 0.6, 1.6), 0xd8a83a, 0, 2.4, tz + 1.2).add('plain', box(2.2, 3.4, 0.4), 0xd8a83a, 0, 4, tz + 0.4).add('plain', box(1.6, 2.4, 0.1), 0xa8282a, 0, 4, tz + 0.62).add('plain', sph(0.3, 1), 0xff3a5a, 0, 5.9, tz + 0.5);
  for (const sd of [-1, 1]) m.add('stone', cyl(0.6, 0.7, 10, 12), 0xf2eee6, sd * 7, 5, tz + 2.4).add('plain', box(1.2, 6, 0.1), 0x2f62d0, sd * 4.5, 7, tz + 2.05);
  // central fountain
  m.add('stone', cyl(3.2, 3.4, 0.9, 24), 0xb8b0a2, 0, 0.6, -2).add('stone', cyl(0.5, 0.7, 2.6, 10), 0xc8c0b2, 0, 1.6, -2).add('stone', cyl(1.4, 0.8, 0.4, 14), 0xb8b0a2, 0, 2.9, -2).add('plain', sph(0.35, 1), 0xd8b04a, 0, 3.4, -2);
  // torches and market stalls
  for (let i = 0; i < 10; i++) { const x = -hw + 6 + i * (hw * 2 - 12) / 9; for (const zz of [hd - 2.2]) if (Math.abs(x) > 6) m.add('metal', cyl(0.1, 0.12, 3, 6), 0x2a2a30, x, 1.5, zz).add('metal', cyl(0.35, 0.2, 0.4, 8), 0x2a2a30, x, 3.1, zz); }
  for (const [x, z, c] of [[-8, 13, 0xd03a3a], [8, 13, 0x3a6ab0], [-30, 22, 0x3aa85a]]) m.add('wood', box(3, 1, 1.6), 0x8a5a3a, x, 0.8, z).add('plain', box(3.4, 0.1, 2.2), c, x, 2.6, z, 0.2, 0, 0).add('wood', box(0.1, 2.4, 0.1), 0x6a4a2a, x - 1.5, 1.4, z + 0.8).add('wood', box(0.1, 2.4, 0.1), 0x6a4a2a, x + 1.5, 1.4, z + 0.8).add('plain', sph(0.25, 1), 0xff8a2a, x - 0.6, 1.4, z).add('plain', sph(0.25, 1), 0x7ad03a, x + 0.3, 1.4, z).add('plain', sph(0.22, 1), 0xd03a3a, x + 0.9, 1.4, z);
  // the exit gate
  for (const sd of [-1, 1]) m.add('stone', cyl(0.8, 0.9, 3, 10), 0xc9c2b4, sd * 4, 1.5, hd).add('plain', sph(0.5, 1), 0xd8b04a, sd * 4, 3.4, hd);
  g.add(m.group());
  const water = new THREE.Mesh(cyl(2.9, 2.9, 0.1, 24), new THREE.MeshStandardMaterial({ color: 0x5ad0ff, emissive: 0x2a9ad0, emissiveIntensity: 0.6, transparent: true, opacity: 0.8 })); water.position.set(0, 1.0, -2); g.add(water);
  const flames = []; for (let i = 0; i < 10; i++) { const x = -hw + 6 + i * (hw * 2 - 12) / 9; if (Math.abs(x) <= 6) continue; const f = new THREE.Mesh(sph(0.3, 1), new THREE.MeshBasicMaterial({ color: 0xffa040, toneMapped: false })); f.position.set(x, 3.5, hd - 2.2); g.add(f); flames.push(f); }
  const king = new THREE.Group(); { const km = new Mk(); addRider(km, { g: 'm', skin: 0, hair: 0, hairC: 4, eyes: 1, beard: 2, paint: 0 }, { body: 0xa8282a, cape: 0x7a1a8a }, -1.6, true); const kk = new THREE.Mesh(km.geo(), MAT_S); king.add(kk); king.position.set(0, 1.9, tz + 1.4); king.rotation.y = -Math.PI / 2; g.add(king); }
  g.position.set(X, 0, Z); scene.add(g);
  const plots = CI.CBUILD.map(B => { const pg = new THREE.Group(); pg.position.set(X + B.x, 0.3, Z + B.z); pg.rotation.y = B.x > 0 ? -Math.PI / 2 * 0 : 0; scene.add(pg); return { B, g: pg, l: -1 }; });
  const ppl = CI.NPCS.map((n, i) => { const mesh = new THREE.Mesh(npcGeo({ ...n, i }), MAT_S); mesh.castShadow = QUAL.shadow > 0; scene.add(mesh); return mesh; });
  CINV = { g, plots, ppl, flames, king };
}
function syncInterior(t) {
  if (!G.inCastle) { if (CINV) { CINV.g.visible = false; CINV.plots.forEach(p => p.g.visible = false); CINV.ppl.forEach(p => p.visible = false); } return; }
  if (!CINV) buildInterior();
  CINV.g.visible = true;
  for (const p of CINV.plots) { p.g.visible = true; const l = CI.blv(p.B.id); if (l !== p.l) { p.l = l; p.g.clear(); p.g.add(plotModel(p.B, l)); if (p.l >= 0) { confetti(p.g.position.x, 4, p.g.position.z, 30); } } if (p.B.id === 'kitchen' && l && Math.random() < 0.2) spawnPart(p.g.position.x + 5.5 * (0.75 + 0.1 * l) * 0.3, 6 + l, p.g.position.z - 1, 0, 2, 0, 0xd8d8d8, 0.5, 1.4, -0.5); }
  CINV.flames.forEach((f, i) => f.scale.setScalar(0.8 + Math.random() * 0.4));
  CINV.king.position.y = 1.9 + Math.sin(t * 1.5) * 0.04;
  if (Math.random() < 0.6) spawnPart(CI.CIN.x + (Math.random() - 0.5) * 0.6, 3.6, CI.CIN.z - 2 + (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 3, 4, (Math.random() - 0.5) * 3, 0x9ae8ff, 0.14, 0.7);
  CI.npcList().forEach((n, i) => { const m = CINV.ppl[i]; if (!m) return; m.visible = true; const bob = n.moving ? Math.abs(Math.sin(n.anim * 9)) * 0.12 : 0, w = n.wave > 0 ? Math.abs(Math.sin(n.wave * 12)) * 0.35 : 0;
    m.position.set(n.x, bob + w, n.z); m.rotation.set(0, -n.face, n.moving ? Math.sin(n.anim * 9) * 0.06 : 0); m.scale.setScalar(1.3); });
}
