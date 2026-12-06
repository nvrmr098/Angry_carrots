// ===== v4 landmarks: big set pieces that give each land its identity =====
import * as THREE from 'three';
import { LANDMARKS } from './world.js';

let R3, anim = [];
function rnd(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }

function build(L) {
  const { MkM, box, cyl, cone, sph, emiMat, house } = R3, m = new MkM(), r = rnd(L.seed + 7), extra = [];
  const blobG = (rad, d, amp, seed, sy = 1) => { const g = new THREE.IcosahedronGeometry(rad, d); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const n = Math.sin(x * 2.1 / rad + seed) * Math.sin(y * 2.7 / rad + seed * 1.3) * Math.sin(z * 2.3 / rad + seed * 0.7); const k = 1 + n * amp; p.setXYZ(i, x * k, y * k * sy, z * k); } g.computeVertexNormals(); return g; };
  const palm = (x, z, h) => { const lean = (r() - 0.5) * 0.3; m.add('bark', cyl(0.25, 0.4, h, 7), 0x8a6a42, x, h / 2, z, lean, 0, lean); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; m.add('leaf', box(3.2, 0.08, 0.8), 0x3a9a3a, x + Math.cos(a) * 1.5, h + 0.2 - 0.25, z + Math.sin(a) * 1.5, 0, -a, -0.35); } m.add('smooth', sph(0.3, 0), 0x6a4a22, x, h - 0.1, z); };
  switch (L.kind) {
    case 'windmill': {
      m.add('stone', cyl(2.3, 3.2, 8, 12), 0xd8d0c0, 0, 4).add('roof', cone(3.1, 3.2, 12), 0x8a3a2a, 0, 9.6).add('wood', box(1.3, 2.2, 0.3), 0x5a3a22, 0, 1.1, 3.1);
      for (const y of [3.5, 6]) m.add('plain', box(0.9, 0.9, 0.2), 0x2a2a3a, 0, y, 2.85 - (y - 3.5) * 0.25);
      const blades = new MkM(); blades.add('wood', cyl(0.25, 0.25, 0.8, 8), 0x5a3a22, 0, 0, 0, Math.PI / 2);
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; blades.add('wood', box(0.25, 6, 0.12), 0x7a5a3a, Math.cos(a) * 3, Math.sin(a) * 3, 0, 0, 0, a - Math.PI / 2).add('plain', box(1.4, 5, 0.06), 0xf2ead8, Math.cos(a) * 3 + Math.cos(a + 1.57) * 0.75, Math.sin(a) * 3 + Math.sin(a + 1.57) * 0.75, 0, 0, 0, a - Math.PI / 2); }
      const bg = blades.group(); bg.position.set(0, 8.2, 3.4); extra.push(bg); anim.push({ o: bg, k: 'spin', s: 0.6 + r() * 0.4 });
      for (let i = 0; i < 6; i++) m.add('wood', box(0.2, 1.1, 0.2), 0x8a6a3a, -6 + i * 1.6, 0.55, 5).add('wood', box(1.7, 0.15, 0.15), 0x8a6a3a, -5.2 + i * 1.6, 0.9, 5);
      break; }
    case 'farm': {
      house(m, 6, 5, 3.6, 0xeadcc0, 0x9a3a2a); m.add('stone', cyl(0.45, 0.5, 2.2, 6), 0x8a857c, 2, 5.6, -1.2);
      for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28; m.add('wood', box(0.22, 1.2, 0.22), 0x7a5a3a, 9 + Math.cos(a) * 5, 0.6, Math.sin(a) * 5).add('wood', box(3.2, 0.14, 0.14), 0x8a6a3a, 9 + Math.cos(a + 0.31) * 4.85, 0.9, Math.sin(a + 0.31) * 4.85, 0, -a - 0.31 - Math.PI / 2); }
      for (let i = 0; i < 3; i++) m.add('wood', cyl(0.9, 0.9, 1.3, 12), 0xe8c86a, -5 + i * 1.9, 0.9, 4.5, Math.PI / 2, 0.3 * i);
      m.add('wood', box(2.8, 0.9, 1.6), 0x8a5a2a, 4, 1.1, 4.5).add('wood', cyl(0.6, 0.6, 0.2, 10), 0x4a3220, 3, 0.6, 5.4, Math.PI / 2).add('wood', cyl(0.6, 0.6, 0.2, 10), 0x4a3220, 5, 0.6, 5.4, Math.PI / 2);
      break; }
    case 'well': m.add('stone', cyl(1.6, 1.7, 1.2, 14), 0xa8a196, 0, 0.6).add('plain', cyl(1.25, 1.25, 0.1, 14), 0x1a3a5a, 0, 1.0); for (const s of [-1, 1]) m.add('wood', box(0.22, 2.8, 0.22), 0x6a4a2a, s * 1.4, 2.1, 0); m.add('roof', cone(2.2, 1.4, 4), 0x9a3a2a, 0, 4.1, 0, 0, Math.PI / 4).add('wood', cyl(0.08, 0.08, 2.9, 5), 0x5a3a22, 0, 3.2, 0, 0, 0, Math.PI / 2).add('wood', cyl(0.3, 0.25, 0.4, 8), 0x7a5a3a, 0, 2.5, 0); break;
    case 'bigtree': {
      m.add('bark', cyl(1.6, 2.6, 11, 10), 0x6a4a2e, 0, 5.5);
      for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; m.add('bark', cyl(0.4, 0.9, 4, 6), 0x6a4a2e, Math.cos(a) * 2.2, 0.6, Math.sin(a) * 2.2, Math.sin(a) * 1.1, 0, -Math.cos(a) * 1.1); }
      for (let i = 0; i < 4; i++) { const a = i * 1.57 + 0.5; m.add('bark', cyl(0.35, 0.7, 6, 6), 0x6a4a2e, Math.cos(a) * 2.6, 10.5, Math.sin(a) * 2.6, Math.sin(a) * 0.8, 0, -Math.cos(a) * 0.8); }
      for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28 + r(), d = i ? 4 + r() * 2 : 0; m.add('leaf', blobG(3.8 + r() * 1.6, 1, 0.22, i + L.seed % 9, 0.8), [0x2f7a32, 0x3a8a3a, 0x2a6a2c][i % 3], Math.cos(a) * d, 13.5 + r() * 3 + (i ? 0 : 2), Math.sin(a) * d); }
      break; }
    case 'ruin': {
      const segs = [[-5, 0, 0, 7, 5.5], [0, -4.5, Math.PI / 2, 6, 3.5], [5.5, 1, 0.2, 5, 4.5]];
      for (const [x, z, ry, w, h] of segs) { m.add('stone', box(w, h, 1.2), 0xa8a296, x, h / 2, z, 0, ry); for (let i = 0; i < 4; i++) m.add('stone', box(1, 0.8 + r() * 1.4, 1.25), 0xa8a296, x + Math.cos(ry) * (i - 1.5) * w / 4.2, h + 0.3, z - Math.sin(ry) * (i - 1.5) * w / 4.2, 0, ry); }
      m.add('stone', cyl(0.7, 0.8, 6, 10), 0xc8c0b0, -2, 0.7, 4, 0, 0.4, Math.PI / 2).add('stone', cyl(0.7, 0.8, 4.5, 10), 0xc8c0b0, 2.5, 2.25, 4.5).add('stone', box(1.8, 0.5, 1.8), 0xb8b0a0, 2.5, 4.75, 4.5);
      for (let i = 0; i < 8; i++) m.add('rock', blobG(0.6 + r() * 0.6, 0, 0.3, i), 0x9a958b, (r() - 0.5) * 12, 0.3, (r() - 0.5) * 10);
      m.add('leaf', blobG(1.2, 1, 0.3, 3, 0.6), 0x3a7a2a, -5, 5.8, 0.4);
      break; }
    case 'mushring': for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, d = 4.5, h = 1.5 + r() * 2.5, cr = 0.9 + r() * 1.1; m.add('smooth', cyl(0.28, 0.38, h, 8), 0xf4ead2, Math.cos(a) * d, h / 2, Math.sin(a) * d).add('smooth', sph(cr, 1), [0xd8302a, 0x8a3ad8, 0xe09a2a][i % 3], Math.cos(a) * d, h + 0.1, Math.sin(a) * d, 0, 0, 0, 1, 0.5, 1); for (let j = 0; j < 4; j++) { const b = j * 1.6; m.add('smooth', sph(0.13, 0), 0xffffff, Math.cos(a) * d + Math.cos(b) * cr * 0.6, h + cr * 0.35, Math.sin(a) * d + Math.sin(b) * cr * 0.6); } } { const g = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 0.05, 32), new THREE.MeshBasicMaterial({ color: 0x9a7aff, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false })); g.position.y = 0.1; extra.push(g); anim.push({ o: g, k: 'pulse' }); } break;
    case 'barn': {
      m.add('wood', box(8, 5, 6), 0xa8322a, 0, 2.5).add('roof', box(8.6, 0.3, 4), 0x5a3a2a, 0, 6.2, 1.6, 0.75).add('roof', box(8.6, 0.3, 4), 0x5a3a2a, 0, 6.2, -1.6, -0.75);
      m.add('wood', box(7.6, 2.6, 0.1), 0x8a2a22, 0, 6, 3).add('wood', box(7.6, 2.6, 0.1), 0x8a2a22, 0, 6, -3);
      m.add('plain', box(3, 3.6, 0.15), 0xf2efe8, 0, 1.8, 3.02).add('plain', box(3, 0.2, 0.2), 0xa8322a, 0, 1.8, 3.08, 0, 0, 0.85).add('plain', box(3, 0.2, 0.2), 0xa8322a, 0, 1.8, 3.08, 0, 0, -0.85);
      m.add('metal', cyl(1.8, 1.8, 9, 14), 0xc8ccd4, 6.5, 4.5, -1).add('metal', sph(1.85, 1), 0xb8bcc4, 6.5, 9, -1, 0, 0, 0, 1, 0.6, 1);
      break; }
    case 'scarecrow': m.add('wood', box(0.2, 3.6, 0.2), 0x7a5a3a, 0, 1.8).add('wood', box(2.6, 0.18, 0.18), 0x7a5a3a, 0, 2.7).add('plain', box(1, 1.2, 0.5), 0x4a6aa8, 0, 2.5).add('plain', sph(0.45, 1), 0xd8c08a, 0, 3.45).add('plain', cone(0.7, 0.8, 8), 0x6a4a2a, 0, 4.05).add('plain', cyl(0.75, 0.75, 0.08, 10), 0x6a4a2a, 0, 3.75); for (const s of [-1, 1]) m.add('plain', cone(0.18, 0.5, 5), 0xe8c86a, s * 1.35, 2.6, 0, 0, 0, s * 1.6); for (let i = 0; i < 8; i++) { const a = r() * 6.28, d = 2 + r() * 3; m.add('plain', cyl(0.5, 0.6, 0.9, 7), 0xf09a2a, Math.cos(a) * d, 0.4, Math.sin(a) * d).add('leaf', cone(0.12, 0.4, 4), 0x3a8a2a, Math.cos(a) * d, 0.95, Math.sin(a) * d); } break;
    case 'pyramid': { const S = L.rad * 1.1; for (let i = 0; i < 6; i++) { const w = S * (1 - i / 6.5), h = S * 0.13; m.add('stone', box(w, h, w), 0xdcc28a, 0, h / 2 + i * h, 0); } m.add('metal', cone(S * 0.12, S * 0.18, 4), 0xffd23a, 0, S * 0.13 * 6 + S * 0.09, 0, 0, Math.PI / 4); m.add('plain', box(2.4, 3.2, 0.3), 0x2a1a10, 0, 1.6, S / 2 + 0.05); break; }
    case 'obelisk': m.add('stone', box(3, 0.8, 3), 0xc8b088, 0, 0.4).add('stone', box(1.3, 10, 1.3), 0xd8c49a, 0, 5.8, 0, 0, 0, 0, 1, 1, 1).add('metal', cone(0.95, 1.4, 4), 0xffd23a, 0, 11.5, 0, 0, Math.PI / 4); for (let i = 0; i < 5; i++) m.add('plain', box(0.5, 0.5, 0.05), 0x8a6a3a, 0, 2.5 + i * 1.6, 0.67); break;
    case 'oasis': { const pool = new THREE.Mesh(new THREE.CircleGeometry(6, 32).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x2a8ab0, roughness: 0.1, metalness: 0.2 })); pool.position.y = 0.08; extra.push(pool); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28 + r() * 0.4, d = 7 + r() * 3; palm(Math.cos(a) * d, Math.sin(a) * d, 5 + r() * 3); } for (let i = 0; i < 10; i++) { const a = r() * 6.28; m.add('leaf', blobG(0.6, 0, 0.3, i, 0.7), 0x4a9a3a, Math.cos(a) * 6.4, 0.3, Math.sin(a) * 6.4); } break; }
    case 'icespire': for (let i = 0; i < 6; i++) { const a = i * 1.1 + r(), d = i ? 2 + r() * 2.5 : 0, h = i ? 3 + r() * 5 : 12; m.add('crys', new THREE.OctahedronGeometry(1, 0), 0xbfe8ff, Math.cos(a) * d, h * 0.5, Math.sin(a) * d, (r() - 0.5) * 0.4, r(), (r() - 0.5) * 0.4, i ? 0.9 : 1.6, h * 0.55, i ? 0.9 : 1.6); } m.add('smooth', blobG(3.5, 1, 0.2, 2, 0.35), 0xf4f8fc, 0, 0.3, 0); break;
    case 'igloo': { m.add('smooth', new THREE.SphereGeometry(3.2, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0xf2f6fa, 0, 0, 0).add('smooth', new THREE.CylinderGeometry(1.1, 1.1, 2.4, 12, 1, false, 0, Math.PI), 0xf2f6fa, 0, 0.6, 3.2, Math.PI / 2, 0, Math.PI / 2).add('plain', box(1.3, 1.3, 0.1), 0x2a3a4a, 0, 0.65, 4.35); for (let i = 1; i < 4; i++) m.add('plain', new THREE.TorusGeometry(Math.cos(i * 0.38) * 3.22, 0.05, 4, 24), 0xc8d8e8, 0, Math.sin(i * 0.38) * 3.2, 0, Math.PI / 2); break; }
    case 'frozenstatue': m.add('stone', box(2.4, 1, 2.4), 0x9a9aa4, 0, 0.5).add('stone', cyl(0.6, 0.75, 2.2, 8), 0x9aa0aa, 0, 2.1).add('stone', sph(0.55, 1), 0x9aa0aa, 0, 3.6).add('stone', box(0.2, 3, 0.2), 0x8a909a, 0.8, 3, 0).add('crys', box(2.6, 4.6, 2.6), 0xcfeeff, 0, 2.9, 0, 0, 0.3); break;
    case 'hut': { for (const [x, z] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) m.add('wood', cyl(0.2, 0.25, 4, 6), 0x4a3a2a, x, 2, z, (r() - 0.5) * 0.15); m.add('wood', box(5, 0.3, 5), 0x5a4a32, 0, 4).add('wood', box(4.2, 3, 4), 0x6a5a3a, 0, 5.6, 0, 0, 0.05).add('roof', cone(3.8, 3.6, 5), 0x3a4a2a, 0, 8.6, 0, 0.12, 0.3, 0.1).add('plain', box(1, 1.6, 0.1), 0x1a1a12, 0, 5.2, 2.03).add('wood', box(1, 0.12, 4), 0x5a4a32, 0, 2.2, 4, -0.6);
      const lamp = new THREE.Mesh(sph(0.3, 1), emiMat(0x7aff4a, 2)); lamp.position.set(2.2, 6.6, 2.2); extra.push(lamp); anim.push({ o: lamp, k: 'flick' }); break; }
    case 'totem': { const cols = [0x8a5a2a, 0x6a8a3a, 0xa83a2a]; for (let i = 0; i < 3; i++) { m.add('wood', box(1.4, 1.5, 1.4), cols[i], 0, 0.75 + i * 1.5).add('plain', box(0.3, 0.3, 0.1), 0x111111, -0.3, 1.0 + i * 1.5, 0.71).add('plain', box(0.3, 0.3, 0.1), 0x111111, 0.3, 1.0 + i * 1.5, 0.71).add('plain', box(0.8, 0.2, 0.1), 0xf2efe8, 0, 0.5 + i * 1.5, 0.71); } m.add('smooth', sph(0.6, 1), 0xf2efe8, 0, 5.1).add('plain', box(1.8, 0.2, 0.3), 0x8a5a2a, 0, 4.4); break; }
    case 'bogtree': { m.add('bark', cyl(0.9, 1.6, 8, 7), 0x3a3428, 0, 4, 0, 0.12, 0, 0.08); for (let i = 0; i < 5; i++) { const a = i * 1.26 + r(); m.add('bark', cyl(0.25, 0.5, 5, 5), 0x3a3428, Math.cos(a) * 1.6, 8.5, Math.sin(a) * 1.6, Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9); for (let j = 0; j < 3; j++) m.add('leaf', box(0.15, 2 + r() * 2, 0.15), 0x5a7a3a, Math.cos(a) * (3 + j * 0.6), 8.2 - j * 0.5, Math.sin(a) * (3 + j * 0.6)); } for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; m.add('bark', cyl(0.2, 0.5, 3, 5), 0x3a3428, Math.cos(a) * 1.8, 0.4, Math.sin(a) * 1.8, Math.sin(a) * 1.2, 0, -Math.cos(a) * 1.2); } break; }
    case 'crystalspire': for (let i = 0; i < 8; i++) { const a = i * 0.9 + r(), d = i ? 2.5 + r() * 3 : 0, h = i ? 3 + r() * 6 : 16; m.add('crys', new THREE.OctahedronGeometry(1, 0), [0xb58aff, 0x8ae0ff, 0xff8ae0][i % 3], Math.cos(a) * d, h * 0.5, Math.sin(a) * d, (r() - 0.5) * 0.5, r(), (r() - 0.5) * 0.5, i ? 1 : 2, h * 0.55, i ? 1 : 2); } m.add('rock', blobG(3, 1, 0.25, 5, 0.4), 0x55527a, 0, 0.2, 0); break;
    case 'arch': m.add('rock', blobG(2.2, 1, 0.25, 1, 2.6), 0x6a6688, -5, 4.5, 0).add('rock', blobG(2.2, 1, 0.25, 4, 2.6), 0x6a6688, 5, 4.5, 0).add('rock', new THREE.TorusGeometry(5, 1.6, 8, 16, Math.PI), 0x6a6688, 0, 7, 0); for (let i = 0; i < 5; i++) m.add('crys', new THREE.OctahedronGeometry(0.5, 0), 0x8ae0ff, -4 + i * 2, 12.3, 0, 0, i, 0, 0.6, 1.4, 0.6); break;
    case 'geode': { m.add('rock', new THREE.SphereGeometry(4.2, 12, 8, 0, Math.PI * 1.4, 0, Math.PI / 2), 0x5a5670, 0, 0, 0, 0, 0.5); for (let i = 0; i < 12; i++) { const a = r() * 6.28, d = r() * 2.8; m.add('crys', new THREE.OctahedronGeometry(0.45, 0), [0xb58aff, 0xff8ae0, 0x8ae0ff][i % 3], Math.cos(a) * d, 0.6 + r(), Math.sin(a) * d, r(), r(), r(), 0.8, 1.6 + r() * 1.5, 0.8); } break; }
    case 'volcano': { const H = 26, Rb = L.rad; m.add('rockF', new THREE.CylinderGeometry(7, Rb, H, 18, 4), 0x3e2e2a, 0, H / 2); m.add('rockF', new THREE.TorusGeometry(6.6, 1.4, 6, 18), 0x2e2220, 0, H, 0, Math.PI / 2);
      for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28 + 0.4; m.add('lava', box(1.3, 0.3, Rb * 0.95), 0xff5a10, Math.cos(a) * Rb * 0.5, H * 0.48, Math.sin(a) * Rb * 0.5, 0, -a + Math.PI / 2, 0); }
      const crater = new THREE.Mesh(new THREE.CircleGeometry(5.8, 24).rotateX(-Math.PI / 2), emiMat(0xff4a10, 2.2)); crater.position.y = H - 0.6; extra.push(crater); anim.push({ o: crater, k: 'lava', smoke: { x: L.x, y: H, z: L.z } }); break; }
    case 'obsidianspire': for (let i = 0; i < 6; i++) { const a = i * 1.1 + r(), d = i ? 1.5 + r() * 2 : 0, h = i ? 2 + r() * 4 : 9; m.add('metal', cone(i ? 0.6 : 1.2, h, 5), 0x1a1420, Math.cos(a) * d, h / 2, Math.sin(a) * d, (r() - 0.5) * 0.3, r(), (r() - 0.5) * 0.3); } m.add('lava', blobG(0.9, 0, 0.3, 2, 0.3), 0xff5a10, 1.8, 0.1, 1.2); break;
    case 'lavapool': { const pool = new THREE.Mesh(new THREE.CircleGeometry(7, 28).rotateX(-Math.PI / 2), emiMat(0xff5a10, 2)); pool.position.y = 0.12; extra.push(pool); anim.push({ o: pool, k: 'lava' }); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28 + r() * 0.3; m.add('rockF', blobG(1.2 + r(), 0, 0.3, i, 0.6), 0x2e2422, Math.cos(a) * 7.6, 0.4, Math.sin(a) * 7.6); } break; }
  }
  const g = m.group(true); for (const e of extra) g.add(e);
  g.position.set(L.x, 0, L.z); g.rotation.y = L.rot; return g;
}
export function buildLandmarks(scene, r3) {
  R3 = r3; anim = [];
  for (const L of LANDMARKS) { const g = build(L); scene.add(g); L.g = g; }
}
export function updateLandmarks(t, camX, camZ, puff) {
  for (const a of anim) {
    if (a.k === 'spin') a.o.rotation.z = t * a.s;
    else if (a.k === 'pulse') a.o.material.opacity = 0.18 + Math.sin(t * 2) * 0.08;
    else if (a.k === 'flick') a.o.scale.setScalar(0.85 + Math.sin(t * 13) * 0.1 + Math.sin(t * 7.1) * 0.05);
    else if (a.k === 'lava') { a.o.material.emissiveIntensity = 1.8 + Math.sin(t * 2.3) * 0.5; if (a.smoke && puff && Math.abs(a.smoke.x - camX) < 160 && Math.abs(a.smoke.z - camZ) < 200 && Math.random() < 0.3) puff(a.smoke.x + (Math.random() - 0.5) * 6, a.smoke.y, a.smoke.z + (Math.random() - 0.5) * 6); }
  }
}
