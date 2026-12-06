// ===== Release B visuals: fog of war, king NPC, town, villagers, pets, mounts, portal, dungeon arena, treasure =====
import * as THREE from 'three';
import { RINGS } from './data.js';
import { PETS } from './data2.js';
import { G, progress, onRoad } from './logic.js';
import { ARENA, currentStory } from './content.js';
import { R3 } from './render.js';

let scene, fogMat, fogPlane, kingG, kingMark, townHouses = [], villIM, villHead, vill = [], petG = null, petKey = '', portalG, arenaG, treasureViews = [];
const V = THREE.Vector3;

export function initExtras(_scene) {
  scene = _scene; const { MkM, Mk, box, cyl, cone, sph, emiMat, MAT_S, house } = R3;
  // fog of war over locked lands
  fogMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: { R: { value: RINGS[1] }, T: { value: 0 }, night: { value: 0 } },
    vertexShader: 'varying vec2 vP; void main(){ vP = (modelMatrix*vec4(position,1.0)).xz; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform float R; uniform float T; uniform float night; varying vec2 vP;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
      void main(){ if (vP.y < -600.0) discard; float d=length(vP); float nn=n(vP*0.05+vec2(T*0.03,T*0.02))*0.6+n(vP*0.13-vec2(T*0.05,0.))*0.4;
        float a=smoothstep(R+1.0+nn*6.0,R+15.0+nn*8.0,d); vec3 c=mix(vec3(0.66,0.72,0.86),vec3(0.05,0.07,0.15),night); c=mix(c,c*0.7,nn); gl_FragColor=vec4(c,a*0.9); }` });
  const fp = fogPlane = new THREE.Mesh(new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2), fogMat); fp.position.y = 9; fp.renderOrder = 6; fp.frustumCulled = false; scene.add(fp);
  // King Reginald in front of the castle
  const k = new Mk(); k.add(cone(0.9, 2.6, 10), 0xb02a2a, 0, 1.3).add(cyl(0.95, 0.95, 0.2, 10), 0xffd23a, 0, 0.1).add(sph(0.42, 1), 0xf0c8a0, 0, 2.85).add(cone(0.38, 0.7, 8), 0xffffff, 0.25, 2.55, 0, 0, 0, Math.PI / 2 + 1.2).add(cyl(0.42, 0.42, 0.3, 8), 0xffd23a, 0, 3.25);
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28; k.add(cone(0.08, 0.25, 4), 0xffd23a, Math.cos(a) * 0.38, 3.5, Math.sin(a) * 0.38); }
  k.add(cyl(0.05, 0.05, 2.6, 5), 0x8a6a3a, -0.7, 1.4, 0.3).add(sph(0.18, 0), 0x7aa0ff, -0.7, 2.8, 0.3);
  kingG = k.mesh(MAT_S); kingG.position.set(5.5, 0, 18.5); kingG.rotation.y = -Math.PI / 2; scene.add(kingG);
  kingMark = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), emiMat(0xffd23a, 1.8)); kingMark.scale.set(0.6, 1.4, 0.6); scene.add(kingMark);
  // town houses (appear as the kingdom grows)
  const spots = []; let tries = 0;
  while (spots.length < 0 && tries++ < 1500) { const a = Math.random() * 6.28, r = 19 + Math.random() * 7, x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (onRoad(x, z, 4.5) || (G.def && (G.def.traps.some(t => Math.hypot(t.x - x, t.z - z) < 3.5) || G.def.bombs.some(b => Math.hypot(b.x - x, b.z - z) < 3.5))) || G.pads.some(p => Math.hypot(p.x - x, p.z - z) < 8.5 || Math.hypot(p.dx - x, p.dz - z) < 6.5) || spots.some(s => Math.hypot(s.x - x, s.z - z) < 7) || Math.hypot(x - 5.5, z - 18.5) < 4) continue;
    spots.push({ x, z, ry: Math.atan2(-x, -z) }); }
  const roofs = [0xa8322a, 0x3a62c0, 0x6a4a2a, 0x2a8a5a, 0x8a3a8a], walls = [0xe8dcc0, 0xd8c8a8, 0xf0e8d8];
  spots.forEach((s, i) => { const m = new MkM(); house(m, 3.4 + (i % 3) * 0.5, 3, 3, walls[i % 3], roofs[i % 5]); if (i % 2) m.add('stone', cyl(0.35, 0.4, 1.8, 6), 0x8a857c, 1, 4.6, -0.6); const g = m.group(); g.position.set(s.x, 0, s.z); g.rotation.y = s.ry; g.visible = false; scene.add(g); townHouses.push(g); });
  // villagers
  const vb = new Mk().add(new THREE.CapsuleGeometry(0.32, 0.6, 3, 8), 0xffffff, 0, 0.75, 0); villIM = new THREE.InstancedMesh(vb.geo(), MAT_S, 60); villIM.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(180), 3);
  villHead = new THREE.InstancedMesh(new Mk().add(sph(0.26, 1), 0xf0c8a0, 0, 1.55, 0).add(cone(0.32, 0.3, 8), 0x8a6a3a, 0, 1.82, 0).add(sph(0.05, 0), 0x1a1a1a, 0.22, 1.6, 0.09).add(sph(0.05, 0), 0x1a1a1a, 0.22, 1.6, -0.09).add(new THREE.CapsuleGeometry(0.07, 0.3, 3, 6), 0xf0c8a0, 0.05, 0.85, 0.36, 0.3, 0, 0).add(new THREE.CapsuleGeometry(0.07, 0.3, 3, 6), 0xf0c8a0, 0.05, 0.85, -0.36, -0.3, 0, 0).add(new THREE.CapsuleGeometry(0.09, 0.3, 3, 6), 0x4a3a2a, 0, 0.2, 0.12).add(new THREE.CapsuleGeometry(0.09, 0.3, 3, 6), 0x4a3a2a, 0, 0.2, -0.12).geo(), MAT_S, 60);
  villIM.castShadow = true; villIM.count = villHead.count = 0; scene.add(villIM); scene.add(villHead);
  const shirts = [0xc04a3a, 0x3a7ad0, 0x5aa04a, 0xd0a03a, 0x8a5ad0, 0xe0e0e0];
  for (let i = 0; i < 60; i++) { const a = Math.random() * 6.28, r = 14 + Math.random() * 40; vill.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, tx: 0, tz: 0, w: 0, f: 0, ph: Math.random() * 6 }); villIM.setColorAt(i, new THREE.Color(shirts[i % shirts.length])); }
  // portal
  portalG = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.35, 10, 40), emiMat(0xb05aff, 2)); const core = new THREE.Mesh(new THREE.CircleGeometry(2.4, 40), new THREE.MeshBasicMaterial({ color: 0x7a2aff, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
  const swirl = new THREE.Mesh(new THREE.RingGeometry(0.6, 2.2, 40, 1, 0, 4.4), new THREE.MeshBasicMaterial({ color: 0xffb0ff, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
  ring.position.y = core.position.y = swirl.position.y = 3; portalG.add(ring, core, swirl); portalG.userData = { ring, core, swirl }; portalG.visible = false; scene.add(portalG);
  // dungeon arena
  arenaG = new THREE.Group(); const am = new MkM();
  am.add('stone', cyl(ARENA.r + 2, ARENA.r + 4, 3, 40), 0x5a5560, 0, -1.4).add('stone', cyl(ARENA.r + 30, ARENA.r + 30, 1, 40), 0x2a2630, 0, -3.5);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28, x = Math.cos(a) * (ARENA.r + 1), z = Math.sin(a) * (ARENA.r + 1); am.add('stone', box(1.6, 8, 1.6), 0x6a6570, x, 4, z).add('stone', box(2.2, 0.6, 2.2), 0x4a4550, x, 8.2, z); }
  arenaG.add(am.group()); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28, f = new THREE.Mesh(cone(0.6, 1.6, 6), emiMat(0x9a5aff, 2.5)); f.position.set(Math.cos(a) * (ARENA.r + 1), 9.3, Math.sin(a) * (ARENA.r + 1)); arenaG.add(f); }
  const rune = new THREE.Mesh(new THREE.RingGeometry(10, 11, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xb07aff, transparent: true, opacity: 0.5, toneMapped: false })); rune.position.y = 0.15; arenaG.add(rune);
  arenaG.position.set(ARENA.x, 0, ARENA.z); scene.add(arenaG);
}

/* ---------- mounts (used by the hero builder in render.js) ---------- */
// Builds the mount body into Mk m and returns rider height, legs and wings
export function mountBody(type, m) {
  const { box, cyl, cone, sph } = R3; const C = THREE.CapsuleGeometry;
  switch (type) {
    case 'wolf': m.add(new C(0.8, 2, 6, 10), 0x7a7f88, 0, 2, 0, 0, 0, Math.PI / 2).add(new C(0.45, 0.8, 4, 8), 0x7a7f88, 1.6, 2.8, 0, 0, 0, -1.1).add(cone(0.35, 1, 6), 0x5a5f68, 2.3, 2.6, 0, 0, 0, -Math.PI / 2).add(cone(0.18, 0.5, 4), 0x5a5f68, 1.6, 3.6, 0.25).add(cone(0.18, 0.5, 4), 0x5a5f68, 1.6, 3.6, -0.25).add(new C(0.2, 1.2, 3, 6), 0x9aa0a8, -1.9, 2.4, 0, 0, 0, 0.9).add(sph(0.08, 0), 0xffd23a, 2.05, 3.0, 0.22).add(sph(0.08, 0), 0xffd23a, 2.05, 3.0, -0.22);
      return { dy: -0.3, legs: { c: 0x6a6f78, len: 1.6, pos: [[1, 0.4], [1, -0.4], [-1, 0.4], [-1, -0.4]], y: 1.7 }, wings: null };
    case 'bear': m.add(new C(1.15, 1.8, 6, 12), 0x6a4426, 0, 2.3, 0, 0, 0, Math.PI / 2).add(sph(0.85, 1), 0x6a4426, 1.8, 2.9, 0).add(sph(0.4, 1), 0x8a6446, 2.5, 2.7, 0).add(sph(0.25, 0), 0x6a4426, 1.6, 3.7, 0.5).add(sph(0.25, 0), 0x6a4426, 1.6, 3.7, -0.5).add(sph(0.1, 0), 0x111111, 2.85, 2.8, 0).add(box(1.6, 0.25, 2.2), 0xa8322a, 0, 3.45, 0);
      return { dy: 0.3, legs: { c: 0x5a3a20, len: 1.4, pos: [[1, 0.6], [1, -0.6], [-1, 0.6], [-1, -0.6]], y: 1.5, r: 0.32 }, wings: null };
    case 'griffin': m.add(new C(0.8, 2, 6, 10), 0xd8b070, 0, 2.2, 0, 0, 0, Math.PI / 2).add(sph(0.6, 1), 0xf4f0e8, 1.6, 3.3, 0).add(cone(0.25, 0.7, 4), 0xffb02a, 2.2, 3.2, 0, 0, 0, -Math.PI / 2).add(new C(0.15, 1, 3, 6), 0xd8b070, -1.9, 2.5, 0, 0, 0, 0.8).add(sph(0.07, 0), 0x111111, 1.95, 3.45, 0.3).add(sph(0.07, 0), 0x111111, 1.95, 3.45, -0.3);
      return { dy: 0, legs: { c: 0xc8a060, len: 1.5, pos: [[1, 0.4], [1, -0.4], [-1, 0.4], [-1, -0.4]], y: 1.8 }, wings: { c: 0xf0e8d8, span: 4.2, y: 3.1 }, fly: true };
    case 'dragon': m.add(new C(1, 2.6, 6, 12), 0x2a9a4a, 0, 2.4, 0, 0, 0, Math.PI / 2).add(new C(0.45, 1.4, 4, 8), 0x2a9a4a, 1.9, 3.3, 0, 0, 0, -0.8).add(box(1.2, 0.6, 0.8), 0x2a9a4a, 2.8, 4, 0).add(cone(0.15, 0.6, 4), 0xf4e8c8, 2.6, 4.6, 0.3, -0.3).add(cone(0.15, 0.6, 4), 0xf4e8c8, 2.6, 4.6, -0.3, 0.3).add(sph(0.1, 0), 0xffe03a, 3.2, 4.15, 0.3).add(sph(0.1, 0), 0xffe03a, 3.2, 4.15, -0.3).add(new C(0.3, 2.4, 3, 8), 0x2a9a4a, -2.6, 2.2, 0, 0, 0, 1.2).add(cone(0.4, 0.8, 4), 0xc0302a, -3.8, 1.6, 0, 0, 0, Math.PI / 2 + 0.4);
      for (let i = 0; i < 5; i++) m.add(cone(0.2, 0.5, 4), 0xc0302a, -1 + i * 0.6, 3.5, 0);
      return { dy: 0.4, legs: { c: 0x1f7a3a, len: 1.6, pos: [[1.1, 0.5], [1.1, -0.5], [-1.1, 0.5], [-1.1, -0.5]], y: 1.8, r: 0.25 }, wings: { c: 0x3ab05a, span: 6, y: 3.4 }, fly: true };
    case 'pegasus': m.add(new C(0.85, 2.2, 6, 12), 0xf6f4f0, 0, 2.2, 0, 0, 0, Math.PI / 2).add(new C(0.4, 1.2, 4, 8), 0xf6f4f0, 1.55, 3.2, 0, 0, 0, -0.55).add(new C(0.33, 0.9, 4, 8), 0xf6f4f0, 2.3, 3.95, 0, 0, 0, -1.3).add(box(0.22, 1.5, 0.2), 0xffd23a, 1.3, 3.45, 0, 0, 0, -0.55).add(new C(0.16, 1.0, 3, 6), 0xffe9a0, -1.85, 2.2, 0, 0, 0, 0.6)
        .add(sph(0.08, 0), 0x2a4aaa, 2.45, 4.1, 0.28).add(sph(0.08, 0), 0x2a4aaa, 2.45, 4.1, -0.28).add(cone(0.1, 0.35, 4), 0xf6f4f0, 2.05, 4.45, 0.18).add(cone(0.1, 0.35, 4), 0xf6f4f0, 2.05, 4.45, -0.18).add(box(1.4, 0.3, 1.9), 0x2a4aaa, 0, 3.1, 0).add(box(1.42, 0.08, 1.95), 0xffd23a, 0, 2.97, 0).add(box(0.7, 0.45, 0.66), 0xffd23a, 2.25, 4.0, 0, 0, 0, -0.25);
      return { dy: 0, legs: { c: 0xeeeae2, len: 1.7, pos: [[1.1, 0.4], [1.1, -0.4], [-1.1, 0.4], [-1.1, -0.4]], y: 1.85 }, wings: { c: 0xffffff, tip: 0xffd23a, span: 6.6, y: 3.2 }, fly: true };
    case 'phoenix': m.add(new C(0.9, 1.8, 6, 12), 0xff6a1a, 0, 2.4, 0, 0, 0, Math.PI / 2).add(sph(0.7, 1), 0xffa02a, 1.6, 3.4, 0).add(cone(0.25, 0.8, 4), 0xffd23a, 2.3, 3.3, 0, 0, 0, -Math.PI / 2).add(sph(0.09, 0), 0x111111, 2.0, 3.6, 0.35).add(sph(0.09, 0), 0x111111, 2.0, 3.6, -0.35);
      for (let i = 0; i < 5; i++) m.add(cone(0.18, 1.0, 4), [0xffd23a, 0xff8a1a, 0xff4a1a][i % 3], 1.3 - i * 0.15, 4.1 + i * 0.12, 0, 0, 0, 0.6 + i * 0.25);
      for (let i = 0; i < 5; i++) m.add(cone(0.25, 2.4, 5), [0xffd23a, 0xff6a1a, 0xc82a0a][i % 3], -2.2 - i * 0.15, 2.4 + (i - 2) * 0.22, (i - 2) * 0.3, 0, 0, Math.PI / 2 + 0.3);
      return { dy: 0.2, legs: { c: 0xffb02a, len: 1.4, pos: [[0.4, 0.4], [0.4, -0.4]], y: 1.6, r: 0.12 }, wings: { c: 0xff7a1a, tip: 0xffe04a, span: 7, y: 3.2, emi: 0xff4a10 }, fly: true };
  }
  return null;
}
export function makeWing(spec, side) {
  const g = new THREE.Group(), span = spec.span / 2, emi = spec.emi || 0;
  const mat = new THREE.MeshStandardMaterial({ color: spec.c, roughness: 0.6, emissive: emi, emissiveIntensity: emi ? 0.9 : 0, side: THREE.DoubleSide, flatShading: true });
  const tipM = spec.tip ? new THREE.MeshStandardMaterial({ color: spec.tip, roughness: 0.5, emissive: emi ? spec.tip : 0, emissiveIntensity: emi ? 1.3 : 0, side: THREE.DoubleSide, flatShading: true }) : mat;
  const arm = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, span * 0.5), mat); arm.position.set(0.15, 0, side * span * 0.25); g.add(arm);
  for (let i = 0; i < 7; i++) { const L = span * (0.42 + i * 0.07), a = (i - 3) * 0.13, f = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, L), i >= 4 ? tipM : mat);
    f.position.set(0.55 - i * 0.24, 0.03 - i * 0.01, side * (span * 0.32 + L * 0.5)); f.rotation.y = side * a; g.add(f); }
  g.children.forEach(c => { c.castShadow = true; });
  g.position.set(0, spec.y, side * 0.6); g.userData.side = side; return g;
}
function _unusedOldWing(spec, side) { const g = new THREE.Group(); const w = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, spec.span / 2), new THREE.MeshStandardMaterial({ color: spec.c, roughness: 0.6, flatShading: true })); w.position.z = side * spec.span / 4; w.castShadow = true; g.add(w); g.position.set(0, spec.y, side * 0.6); g.userData.side = side; return g; }

/* ---------- pets ---------- */
function petModel(id) {
  const { Mk, box, cone, sph, MAT_S } = R3, T = PETS[id], m = new Mk(), C = THREE.CapsuleGeometry, c = T.col;
  if (id === 'phoenix') { m.add(sph(0.5, 1), c, 0, 0, 0, 0, 0, 0, 1.1, 1, 0.9).add(sph(0.32, 1), 0xffb02a, 0.45, 0.25, 0).add(cone(0.08, 0.22, 4), 0xffd23a, 0.78, 0.22, 0, 0, 0, -Math.PI / 2).add(sph(0.06, 0), 0x111111, 0.62, 0.32, 0.14).add(sph(0.06, 0), 0x111111, 0.62, 0.32, -0.14).add(box(0.5, 0.06, 2), 0xff5a1a, -0.1, 0.12, 0); for (let i = 0; i < 3; i++) m.add(cone(0.1, 0.9, 4), [0xffd23a, 0xff6a1a, 0xc8300a][i], -0.7, 0.1 + (i - 1) * 0.12, (i - 1) * 0.15, 0, 0, Math.PI / 2 + 0.3); for (let i = 0; i < 3; i++) m.add(cone(0.07, 0.35, 4), 0xffd23a, 0.3 - i * 0.12, 0.55, 0, 0, 0, 0.5 + i * 0.3); }
  else if (id === 'owl') m.add(sph(0.55, 1), c, 0, 0, 0, 0, 0, 0, 0.9, 1.1, 0.9).add(sph(0.16, 1), 0xffffff, 0.4, 0.2, 0.18).add(sph(0.16, 1), 0xffffff, 0.4, 0.2, -0.18).add(sph(0.07, 0), 0x111111, 0.52, 0.2, 0.18).add(sph(0.07, 0), 0x111111, 0.52, 0.2, -0.18).add(cone(0.08, 0.2, 4), 0xffb02a, 0.55, 0.05, 0, 0, 0, -Math.PI / 2).add(box(0.5, 0.06, 1.8), c, -0.1, 0.1, 0);
  else if (id === 'dragon') m.add(new C(0.35, 0.8, 4, 8), c, 0, 0, 0, 0, 0, Math.PI / 2).add(sph(0.35, 1), c, 0.65, 0.3, 0).add(cone(0.08, 0.3, 4), 0xffffff, 0.55, 0.65, 0.15).add(cone(0.08, 0.3, 4), 0xffffff, 0.55, 0.65, -0.15).add(box(0.4, 0.05, 1.8), 0x6ad07a, -0.1, 0.25, 0).add(new C(0.1, 0.7, 3, 6), c, -0.8, -0.1, 0, 0, 0, 1.2).add(sph(0.06, 0), 0xffe03a, 0.92, 0.38, 0.15).add(sph(0.06, 0), 0xffe03a, 0.92, 0.38, -0.15);
  else m.add(new C(0.32, 0.7, 4, 8), c, 0, 0.55, 0, 0, 0, Math.PI / 2).add(sph(0.3, 1), c, 0.6, 0.85, 0).add(cone(0.1, 0.3, 4), c, 0.55, 1.18, 0.14).add(cone(0.1, 0.3, 4), c, 0.55, 1.18, -0.14).add(cone(id === 'fox' ? 0.12 : 0.1, 0.35, 4), id === 'fox' ? 0xffffff : c, 0.92, 0.78, 0, 0, 0, -Math.PI / 2).add(new C(id === 'fox' ? 0.16 : 0.08, 0.6, 3, 6), id === 'fox' ? 0xffffff : c, -0.65, 0.75, 0, 0, 0, 0.9).add(sph(0.05, 0), 0x111111, 0.85, 0.92, 0.12).add(sph(0.05, 0), 0x111111, 0.85, 0.92, -0.12)
    .add(box(0.12, 0.45, 0.12), c, 0.3, 0.22, 0.15).add(box(0.12, 0.45, 0.12), c, 0.3, 0.22, -0.15).add(box(0.12, 0.45, 0.12), c, -0.3, 0.22, 0.15).add(box(0.12, 0.45, 0.12), c, -0.3, 0.22, -0.15);
  const mesh = m.mesh(MAT_S); mesh.scale.setScalar(1.3); return mesh;
}

/* ---------- per frame ---------- */
export function setFogCenter(x, z) { if (fogPlane) fogPlane.position.set(x, 9, z); }
export function syncExtras(dt, t, fogR, night) {
  fogMat.uniforms.R.value = fogR; fogMat.uniforms.T.value = t; fogMat.uniforms.night.value = night;
  // king
  const st = currentStory(); kingMark.visible = !!st && !G.dungeon; kingMark.position.set(5.5, 4.6 + Math.sin(t * 3) * 0.3, 18.5); kingMark.rotation.y = t * 2;
  kingG.rotation.z = Math.sin(t * 1.5) * 0.03;
  // town
  const nh = Math.min(townHouses.length, 2 + Math.floor(progress() * 16)); townHouses.forEach((g, i) => { if (i < nh && !g.visible) { g.visible = true; g.scale.setScalar(0.01); } if (g.visible && g.scale.x < 1) g.scale.setScalar(Math.min(1, g.scale.x + dt * 2)); });
  const nv = Math.min(60, 20 + Math.floor(progress() * 50)), M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S1 = new V(1, 1, 1);
  const danger = G.enemies.some(e => e.x * e.x + e.z * e.z < 66 * 66 && !e.wild);
  for (let i = 0; i < nv; i++) { const v = vill[i]; v.w -= dt;
    if (v.w <= 0 || Math.hypot(v.tx - v.x, v.tz - v.z) < 0.5) { const a = Math.random() * 6.28, r = danger ? 12.5 : 14 + Math.random() * 42; v.tx = Math.cos(a) * r; v.tz = Math.sin(a) * r; v.w = 4 + Math.random() * 6; }
    const dx = v.tx - v.x, dz = v.tz - v.z, d = Math.hypot(dx, dz), sp = (danger ? 7 : 2.2) * dt; if (d > 0.1) { v.x += dx / d * Math.min(sp, d); v.z += dz / d * Math.min(sp, d); v.f = Math.atan2(dz, dx); }
    const bob = Math.abs(Math.sin(t * 8 + v.ph)) * 0.15; Q.setFromEuler(E.set(0, -v.f, 0)); M4.compose(new V(v.x, bob, v.z), Q, S1); villIM.setMatrixAt(i, M4); villHead.setMatrixAt(i, M4); }
  villIM.count = villHead.count = G.dungeon ? 0 : nv; villIM.instanceMatrix.needsUpdate = villHead.instanceMatrix.needsUpdate = true;
  // pet
  const pk = G.S.pet || ''; if (pk !== petKey) { petKey = pk; if (petG) scene.remove(petG); petG = pk ? petModel(pk) : null; if (petG) scene.add(petG); }
  if (petG) { const P = G.petE, fly = PETS[pk].fly; petG.position.set(P.x, (fly ? 3.5 + Math.sin(t * 4) * 0.4 : (P.moving ? Math.abs(Math.sin(P.anim * 14)) * 0.3 : 0)), P.z); petG.rotation.y = -P.face; petG.rotation.z = P.atk > 0 ? -0.4 : 0; }
  // portal
  const p = G.portal; portalG.visible = !!p; if (p) { portalG.position.set(p.x, 0, p.z); const u = portalG.userData; u.ring.rotation.z = t; u.swirl.rotation.z = -t * 3; portalG.rotation.y = Math.sin(t * 0.5) * 0.3; u.core.material.opacity = 0.55 + Math.sin(t * 5) * 0.2; }
  // treasure spots
  while (treasureViews.length < G.treasures.length) { const g = new THREE.Group(); const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.35, 0), R3.emiMat(0xffe27a, 2)); gem.position.y = 0.6; const x = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.3, 4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0.6, toneMapped: false, depthWrite: false })); x.position.y = 0.12; g.add(gem, x); g.userData = { gem, x }; scene.add(g); treasureViews.push(g); }
  treasureViews.forEach((g, i) => { const tr = G.treasures[i]; g.visible = !!tr && !G.dungeon; if (!tr) return; g.position.set(tr.x, 0, tr.z); g.userData.gem.rotation.y = t * 3; g.userData.gem.position.y = 0.6 + Math.sin(t * 4 + i) * 0.2 + tr.dig; g.userData.x.rotation.y = t; g.userData.x.scale.setScalar(1 + tr.dig * 0.6); });
}
