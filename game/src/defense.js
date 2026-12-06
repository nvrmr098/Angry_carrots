// ===== v5: layered city walls, destructible buildings, villager huts, traps, bombs, city lights, giants and the raid director =====
import { FENCE_R, RINGS, BOSSES, DUSK, WALL_LAST, MAX_RING, NIGHT_B, todSecsTo, isNightTod, WORLD_R } from './data.js';
import * as CI from './castlein.js';
import { G, emit, query, damage, spawnEnemy, threat, progress, lv, padOf, padVisible, rand, pickType, spawnChest, recalcIncome, ROAD_ANG, roadOffset, onRoad } from './logic.js';

export const WALL_RE = 180, BUILD_RE = 60;   // free automatic rebuilds: walls 3 min, buildings 1 min
const d2 = (ax, az, bx, bz) => (ax - bx) * (ax - bx) + (az - bz) * (az - bz);
const pf = () => 1 + 0.35 * (G.S.prestige || 0);
const TAU = Math.PI * 2;

/* ---------- stats ---------- */
export function fenceLvl() { const p = padOf('fence'); return p ? p.l : 0; }
// base wall hp. Kept fairly low on purpose: a big horde breaks an unwatched wall in seconds.
function wallBase() { const l = Math.max(1, fenceLvl()); return 160 * (1 + 0.7 * (l - 1)) * (1 + 0.3 * (G.S.ring - 1)) * (1 + 4 * progress()) * pf(); }
export function segMax(L) { return Math.round(wallBase() * (L ? L.hpMul : 1)); }
export function trapStats() { const l = lv('traps'), th = threat().hp; return { n: l ? Math.min(40, 10 + 3 * l) : 0, dmg: 20 * th * (0.6 + 0.25 * Math.max(0, l - 1)), r: 2.4, cd: Math.max(1.6, 4.2 - 0.25 * l) }; }
export function bombStats() { const l = lv('bombs'), th = threat().hp; return { n: l ? Math.min(20, 5 + l) : 0, dmg: 20 * th * (2 + 0.6 * Math.max(0, l - 1)), r: 6 + 0.25 * l, re: Math.max(14, 34 - 2 * l) }; }
export function towerMax(p) { return Math.round(400 * (1 + 0.5 * Math.max(0, p.l - 1)) * Math.pow(1.45, Math.max(p.ring, G.S.ring - 1) - 1) * (1 + 3 * progress()) * pf()); }
function mineMax(p) { return Math.round(towerMax(p) * 0.7); }
function hutMax() { return Math.round(160 * Math.pow(1.4, G.S.ring - 1) * (1 + 3 * progress()) * pf()); }

/* ---------- wall layers ---------- */
// layer 0: inner city wall. Then one wall at every owned land border up to land 7. The last land has no wall: giants guard it.
function layerSpecs() {
  const last = Math.min(G.S.ring, WALL_LAST), out = [{ k: 0, R: FENCE_R, segLen: 10 }];
  for (let k = 1; k <= last; k++) out.push({ k, R: RINGS[k] - 3, segLen: k === WALL_LAST ? 15 : 13 });
  return out.map((o, i) => { const huge = o.k === WALL_LAST, outer = i === out.length - 1 && o.k > 0;
    return Object.assign(o, { sc: huge ? 2.3 : outer ? 1.45 : o.k ? 1.15 : 1, hpMul: huge ? 5 : outer ? 2 : o.k ? 1.35 : 1, th: huge ? 4.2 : outer ? 2.6 : 1.9 }); });
}
export function buildLayers() {
  const D = G.def, old = new Map((D.layers || []).map(L => [L.k, L]));
  D.layers = layerSpecs().map(sp => {
    const n = Math.max(24, Math.round(TAU * sp.R / sp.segLen)), A = TAU / n, prev = old.get(sp.k);
    const L = Object.assign(sp, { n, A, len: TAU * sp.R / n, segs: [] });
    const gates = new Set(ROAD_ANG.map(a => ((Math.round(a / A) % n) + n) % n));
    for (let i = 0; i < n; i++) { const a = i * A, ps = prev && prev.n === n ? prev.segs[i] : null;
      L.segs.push(ps ? Object.assign(ps, { L }) : { L, i, a, x: Math.cos(a) * sp.R, z: Math.sin(a) * sp.R, hp: 1, max: 1, dead: false, reT: 0, hitT: 9, gate: gates.has(i) }); }
    return L;
  });
  D.segs = []; for (const L of D.layers) for (const s of L.segs) D.segs.push(s);
  buildLamps(); refreshDefense(false); D.ver = (D.ver || 0) + 1;
}

/* ---------- state (rebuilt on every load, not saved) ---------- */
export function initDefense() {
  const D = G.def = { layers: [], segs: [], traps: [], bombs: [], huts: [], lamps: [], t: 0, blackT: 0, outerT: 0, ver: 0 };
  const near = G.pads.filter(p => Math.hypot(p.x, p.z) < FENCE_R + 8 || Math.hypot(p.dx, p.dz) < FENCE_R + 8);
  const free = (x, z, m) => !near.some(p => Math.hypot(p.x - x, p.z - z) < m + 4.5 || Math.hypot(p.dx - x, p.dz - z) < m + 3.5) && !onRoad(x, z, 3.5) && Math.hypot(x, z) > 18;
  // traps: a ring just inside the wall. bombs: a second line closer to the keep.
  const order = n => { const o = []; for (let s = 1; s < n; s *= 2) for (let i = 0; i < n; i += s) if (!o.includes(i)) o.push(i); for (let i = 0; i < n; i++) if (!o.includes(i)) o.push(i); return o; };
  const tc = []; for (let i = 0; i < 56; i++) { const a = (i + 0.5) / 56 * TAU, r = FENCE_R - 4.5, x = Math.cos(a) * r, z = Math.sin(a) * r; if (free(x, z, 1.5)) tc.push({ x, z }); }
  order(tc.length).forEach(i => D.traps.push(Object.assign(tc[i], { cd: 0, pop: 0 })));
  const bc = []; for (let i = 0; i < 26; i++) { const a = (i + 0.25) / 26 * TAU, r = FENCE_R - 11, x = Math.cos(a) * r, z = Math.sin(a) * r; if (free(x, z, 2)) bc.push({ x, z }); }
  order(bc.length).forEach(i => D.bombs.push(Object.assign(bc[i], { armed: true, reT: 0 })));
  // villager huts fill the inner city between the keep district and the wall
  const taken = D.traps.concat(D.bombs);
  for (const [r, n] of [[31, 14], [38, 18], [50, 22]]) for (let i = 0; i < n; i++) { const a = (i + (r % 3) * 0.33) / n * TAU, x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (!free(x, z, 3) || taken.some(t => d2(t.x, t.z, x, z) < 25) || D.huts.some(h => d2(h.x, h.z, x, z) < 49)) continue;
    D.huts.push({ kind: 'hut', i: D.huts.length, x, z, ry: -a + Math.PI / 2, l: 1, hp: 1, hpMax: 1, down: false, reT: 0, hitT: 9, v: (i * 7 + r) % 5 }); }
  buildLayers(); refreshDefense(true);
}
export function refreshDefense(full) {
  const D = G.def; if (!D) return;
  for (const L of D.layers) { const m = segMax(L); for (const s of L.segs) { const f = s.max > 1 ? s.hp / s.max : 1; s.max = m; s.hp = full || s.dead ? (s.dead ? 0 : m) : Math.max(1, f * m); } }
  const fix = (p, mx) => { const f = p.hpMax > 1 ? p.hp / p.hpMax : 1; p.hpMax = mx; if (full || p.hp === undefined) { p.hp = mx; p.down = false; } else if (!p.down) p.hp = Math.max(1, f * mx); };
  for (const p of G.pads) { if (p.kind === 'tower') fix(p, towerMax(p)); else if (p.kind === 'mine') fix(p, mineMax(p)); }
  const hm = hutMax(); for (const h of D.huts) fix(h, hm);
}
export const fenceUp = () => fenceLvl() > 0;
const segIdx = (L, x, z) => ((Math.round(Math.atan2(z, x) / L.A) % L.n) + L.n) % L.n;
export const segAt = (x, z) => { const L = G.def.layers[0]; return L.segs[segIdx(L, x, z)]; };
export const layerOf = k => G.def.layers.find(L => L.k === k);

/* ---------- siege helpers used by the enemy AI ---------- */
// returns the wall segment if moving (e.x,e.z)->(nx,nz) runs into a standing wall, else null
export function fenceBlock(e, nx, nz) {
  if (!fenceUp()) return null;
  const r0 = Math.hypot(e.x, e.z), r1 = Math.hypot(nx, nz), m = e.r + 1.1;
  for (const L of G.def.layers) {
    const wm = m + L.th * 0.5; if (Math.abs(r0 - L.R) > wm + 4) continue;
    if (r0 >= L.R) { if (r1 < r0 && r1 < L.R + wm) { const s = L.segs[segIdx(L, nx, nz)]; if (!s.dead) return s; } }
    else if (r1 > r0 && r1 > L.R - wm) { const s = L.segs[segIdx(L, nx, nz)]; if (!s.dead) return s; }
  }
  return null;
}
// a broken neighbour lets carrots flow through the breach
export function breachNear(s) { const L = s.L; for (const k of [1, -1, 2, -2, 3, -3]) { const j = (s.i + k + L.n) % L.n; if (L.segs[j].dead) return L.segs[j]; } return null; }
// nearest standing building an enemy wants to wreck: towers, gold mines, villager huts
export function struNear(e) {
  let best = null, bd = 12 * 12;
  for (const p of G.pads) { if ((p.kind !== 'tower' && p.kind !== 'mine') || !p.l || p.down || !padVisible(p)) continue; const d = d2(e.x, e.z, p.x, p.z); if (d < bd) { bd = d; best = p; } }
  if (Math.hypot(e.x, e.z) < FENCE_R + 6) for (const h of G.def.huts) { if (h.down) continue; const d = d2(e.x, e.z, h.x, h.z); if (d < bd) { bd = d; best = h; } }
  return best;
}
export const towerNear = struNear;
function wallWarn(x, z) {
  const h = G.hero; if (G.time - (G.wallWarnT || -99) > 25 && d2(h.x, h.z, x, z) > 70 * 70) { G.wallWarnT = G.time; emit('toast', { text: '🏰 The walls are under attack (' + dirName(Math.atan2(z, x)) + ')! Ride back!' }); emit('alarm', { x, z }); }
}
export function hitSeg(s, dmg) {
  if (typeof s === 'number') s = G.def.layers[0].segs[s];
  if (!s || s.dead) return; s.hp -= dmg; s.hitT = 0;
  if (Math.random() < 0.35) emit('segHit', { s });
  wallWarn(s.x, s.z);
  if (s.hp <= 0) { s.hp = 0; s.dead = true; s.reT = WALL_RE; s.reMax = WALL_RE; emit('segDown', { s }); if (G.time - (G.segToastT || -99) > 6) { G.segToastT = G.time; emit('toast', { text: '🧱 A wall section broke! It rebuilds by itself in 3 min' }); } }
}
export function hitStru(p, dmg) {
  if (p.down) return; p.hp -= dmg; p.hitT = 0;
  if (p.kind === 'hut') wallWarn(p.x, p.z);
  if (p.hp <= 0) { p.hp = 0; p.down = true; if (p.kind === 'hut') p.reMax = BUILD_RE; p.reT = p.kind === 'mine' ? WALL_RE : BUILD_RE; p.reMax = p.reT; p.tgt = null;
    if (p.kind === 'hut') { emit('hutDown', { hut: p }); }
    else { emit('towerDown', { pad: p }); if (p.kind === 'mine') recalcIncome(); emit('toast', { text: p.kind === 'mine' ? '⛏️ A gold mine was wrecked! No gold from it until it is rebuilt (3 min)' : '🗼 A tower was destroyed! Free rebuild in 1 min' }); } }
}
export const hitTower = hitStru;

/* ---------- city lights ---------- */
function buildLamps() {
  const D = G.def; D.lamps = [];
  if (fenceUp()) for (const L of D.layers) { const step = L.k === 0 ? 2 : 4; for (let i = 0; i < L.n; i += step) { const s = L.segs[i]; if (s.gate) continue; const a = s.a + L.A * 0.5, r = L.R - L.th * 0.5 - 1.3;
    D.lamps.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, inner: L.k === 0, h: 3.9 + 1.6 * L.sc, big: L.sc > 1.5, L: L.k }); } }
  // street lamps on the four roads inside the city, and a ring around the castle plaza
  for (let i = 0; i < 4; i++) { const a = ROAD_ANG[i], px = -Math.sin(a), pz = Math.cos(a);
    for (let r = 22; r < FENCE_R - 5; r += 9) for (const sd of [-1, 1]) { const off = roadOffset(r, i) + sd * 4.6; D.lamps.push({ x: Math.cos(a) * r + px * off, z: Math.sin(a) * r + pz * off, inner: true, h: 3.4, L: 0, street: true }); } }
  for (let i = 0; i < 10; i++) { const a = (i + 0.5) / 10 * TAU; D.lamps.push({ x: Math.cos(a) * 15.5, z: Math.sin(a) * 15.5, inner: true, h: 3.4, L: 0, street: true }); }
  // a few lamps out in every owned land along the roads
  for (let k = 1; k <= G.S.ring; k++) for (let i = 0; i < 4; i++) { const a = ROAD_ANG[i], px = -Math.sin(a), pz = Math.cos(a), r0 = k === 1 ? FENCE_R + 10 : RINGS[k - 1] + 6;
    for (let r = r0; r < RINGS[k] - 10; r += 24) { const off = roadOffset(r, i) + 4.8; D.lamps.push({ x: Math.cos(a) * r + px * off, z: Math.sin(a) * r + pz * off, inner: false, h: 3.4, L: k, street: true }); } }
}
// lamp state for the renderer: 1 = lit, 0 = dark (blackout)
export function lampLit(l) { const D = G.def; if (D.outerT > 0 && !l.inner) return 0; if (D.blackT > 0) return 0; return 1; }
export function blackout() {
  const D = G.def; if (D.blackT > 0 || D.outerT > 0) return;
  D.blackT = 15; D.outerT = BUILD_RE;
  emit('blackout', {}); emit('banner', { icon: '⚡', title: 'BLACKOUT!', sub: 'Spark Saboteurs cut the lamp lines! The inner city relights in 15 s', small: true });
  const n = 3 + Math.floor(G.S.ring / 2); for (let i = 0; i < n; i++) { const a = rand(0, TAU), r = FENCE_R + rand(8, 24); spawnEnemy('saboteur', 0, { x: Math.cos(a) * r, z: Math.sin(a) * r, raid: true, emT: 0.3 }); }
}

/* ---------- giants: guardians of the open last land ---------- */
function giantStats() { const th = threat(), night = isNight(); return { max: Math.round((night ? 1800 : 26000) * th.dmg), dmg: (night ? 0.3 : 1) * 700 * th.hp, r: night ? 6 : 9, spd: 4.2 }; }
export const isNight = () => isNightTod(G.tod) || !!(G.raid && G.raid.night);
function updateGiants(dt) {
  if (G.S.ring < MAX_RING || G.dungeon) { if (G.giants && G.giants.length) G.giants = []; return; }
  const R = RINGS[WALL_LAST] + 22, gs = giantStats();
  if (!G.giants || !G.giants.length) { G.giants = []; for (let i = 0; i < 4; i++) G.giants.push({ giant: true, i, a: i / 4 * TAU + 0.4, x: 0, z: 0, hp: gs.max, max: gs.max, dead: false, respT: 0, cd: 0, anim: rand(0, 6), face: 0, moving: false, r: 2.5, atk: 0 }); }
  for (const g of G.giants) {
    if (g.max !== gs.max) { const f = g.hp / g.max; g.max = gs.max; g.hp = Math.max(1, f * gs.max); }
    if (g.dead) { g.respT -= dt; if (g.respT <= 0 && !isNight()) { g.dead = false; g.hp = g.max; emit('toast', { text: '🗿 A guardian giant rose again!' }); } continue; }
    g.cd -= dt; g.anim += dt; if (g.atk > 0) g.atk -= dt;
    let tg = null, bd = 34 * 34; query(g.x, g.z, 34, e => { if (e.air) return; const d = d2(g.x, g.z, e.x, e.z); if (d < bd) { bd = d; tg = e; } });
    let tx, tz;
    if (tg) { tx = tg.x; tz = tg.z; } else { g.a += dt * gs.spd * 0.6 / R; tx = Math.cos(g.a) * R; tz = Math.sin(g.a) * R; }
    if (!g.x && !g.z) { g.x = Math.cos(g.a) * R; g.z = Math.sin(g.a) * R; }
    const dx = tx - g.x, dz = tz - g.z, d = Math.hypot(dx, dz) || 1;
    g.moving = d > (tg ? 5 : 1);
    if (g.moving) { const sp = gs.spd * dt; g.x += dx / d * sp; g.z += dz / d * sp; g.face = Math.atan2(dz, dx); }
    const gr = Math.hypot(g.x, g.z); if (gr < RINGS[WALL_LAST] + 8) { const k = (RINGS[WALL_LAST] + 8) / gr; g.x *= k; g.z *= k; } if (gr > WORLD_R - 6) { const k = (WORLD_R - 6) / gr; g.x *= k; g.z *= k; }
    if (tg && d < 8 && g.cd <= 0) { g.cd = 1.5; g.atk = 0.5; const sx = g.x + Math.cos(g.face) * 4, sz = g.z + Math.sin(g.face) * 4;
      emit('stomp', { x: sx, z: sz, r: gs.r }); query(sx, sz, gs.r + 3, e => { if (e.air) return; if (d2(sx, sz, e.x, e.z) < (gs.r + e.r) ** 2) { damage(e, gs.dmg, true); if (!e.dead && !e.T.boss) e.stunT = 1; } }); }
  }
}
export function hurtGiant(g, dmg) { if (g.dead) return; g.hp -= dmg; g.hitT = 0; if (g.hp <= 0) { g.hp = 0; g.dead = true; g.respT = 90; emit('giantDown', { x: g.x, z: g.z }); emit('toast', { text: '🗿 A guardian giant has fallen! It returns at daylight' }); } }

/* ---------- per frame: rebuild timers, traps, bombs, lights, giants ---------- */
export function updateDefense(dt) {
  const D = G.def; if (!D) return; D.t += dt;
  for (const s of D.segs) { s.hitT += dt; if (s.dead) { s.reT -= dt; if (s.reT <= 0) { s.dead = false; s.hp = s.max; emit('segUp', { s }); } } }
  for (const p of G.pads) if (p.down) { p.reT -= dt; if (p.reT <= 0) { p.down = false; p.hp = p.hpMax; emit('towerUp', { pad: p }); if (p.kind === 'mine') recalcIncome(); } }
  for (const h of D.huts) { h.hitT += dt; if (h.down) { h.reT -= dt; if (h.reT <= 0) { h.down = false; h.hp = h.hpMax; emit('hutUp', { hut: h }); } } }
  if (D.blackT > 0) { D.blackT -= dt; if (D.blackT <= 0) emit('toast', { text: '💡 The inner city lights are back!' }); }
  if (D.outerT > 0) { D.outerT -= dt; if (D.outerT <= 0) emit('toast', { text: '💡 Lamp lines repaired. All city lights are back' }); }
  const TS = trapStats();
  for (let k = 0; k < D.traps.length; k++) { const t = D.traps[k]; if (t.pop > 0) t.pop -= dt; if (k >= TS.n) continue; if (t.cd > 0) { t.cd -= dt; continue; }
    let hit = false; query(t.x, t.z, TS.r + 2, e => { if (!e.air && !e.launch && d2(t.x, t.z, e.x, e.z) < (TS.r + e.r * 0.5) ** 2) hit = true; });
    if (hit) { t.cd = TS.cd; t.pop = 0.6; emit('spring', { x: t.x, z: t.z });
      query(t.x, t.z, TS.r + 3, e => { if (e.air || e.launch || d2(t.x, t.z, e.x, e.z) > (TS.r + 1 + e.r) ** 2) return; damage(e, TS.dmg, true);
        if (!e.dead) { const big = e.T.boss || e.k === 'golem', a = Math.atan2(e.z, e.x), T = big ? 0.6 : 1.1; e.launch = { t: 0, T, h: big ? 2 : 7, vx: Math.cos(a) * (big ? 2 : 7) / T, vz: Math.sin(a) * (big ? 2 : 7) / T }; e.stunT = 0; } }); } }
  const BS = bombStats();
  for (let k = 0; k < D.bombs.length; k++) { const b = D.bombs[k]; if (k >= BS.n) continue; if (!b.armed) { b.reT -= dt; if (b.reT <= 0) { b.armed = true; emit('bombUp', { k }); } continue; }
    let hit = false; query(b.x, b.z, 6, e => { if (!e.air && d2(b.x, b.z, e.x, e.z) < (3.2 + e.r) ** 2) hit = true; });
    if (hit) { b.armed = false; b.reT = BS.re; emit('explode', { x: b.x, z: b.z, r: BS.r, col: 0xff8a2a }); emit('bombBoom', { x: b.x, z: b.z, k });
      query(b.x, b.z, BS.r + 3, e => { if (d2(b.x, b.z, e.x, e.z) < (BS.r + e.r) ** 2) { damage(e, BS.dmg, true); if (!e.dead && !e.T.boss) e.stunT = Math.max(e.stunT || 0, 1.2); } }); } }
  updateGiants(dt);
}

/* ---------- raid director: night hordes, blood moons, random raids, ambushes, peace ---------- */
const DIRS = ['East', 'South-East', 'South', 'South-West', 'West', 'North-West', 'North', 'North-East'];
export const dirName = a => DIRS[((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8];
export function initDirector() {
  G.peaceT = 0; G.raid = null; G.pending = null; G.raidIn = rand(150, 240); G.ambushT = rand(120, 180); G.spawnT = 2; G.wasNight = isNightTod(G.tod);
  G.raidT = todSecsTo(G.tod, DUSK);
}
export const bloodMoonNext = () => ((G.S.day || 0) % 4) === 3;
// where a raid group burrows up: around the city, between two wall layers, or outside the outermost wall
function groupBand(kind) {
  const Ls = G.def.layers, last = fenceUp() ? Ls[Ls.length - 1] : null, lim = RINGS[G.S.ring] - 4;
  if (kind === 'outer' && last && last.k > 0) { if (G.S.ring >= MAX_RING) return [last.R + 30, WORLD_R - 10]; return [last.R + 10, last.R + 22]; }
  if (kind === 'mid' && Ls.length >= 3 && fenceUp()) { const j = 1 + Math.floor(Math.random() * (Ls.length - 2)); return [Ls[j].R + 8, Math.min(lim, Ls[j + 1].R - 8)]; }
  return [FENCE_R + 14, Math.min(lim, FENCE_R + 42)];
}
function planRaid(night) {
  const r = G.S.ring, P = progress(), blood = night && bloodMoonNext();
  const nd = night ? Math.min(6, 3 + Math.floor(r / 3)) : (r >= 4 && Math.random() < 0.4 ? 2 : 1);
  const base = Math.random() * TAU, angs = []; for (let i = 0; i < nd; i++) angs.push(base + i * TAU / nd + rand(-0.35, 0.35));
  const n = Math.round(night ? (70 + 28 * r + 160 * P) * (blood ? 1.5 : 1) * ((G.S.day || 0) < 1 ? 0.6 : 1) : 14 + 6 * r + 35 * P);
  const kinds = angs.map((_, i) => night ? (i < 2 ? 'city' : Math.random() < 0.6 ? 'city' : Math.random() < 0.5 ? 'mid' : 'outer') : (Math.random() < 0.7 ? 'city' : 'mid'));
  return { night, blood, angs, kinds, n, warn: night ? 0 : 8 };
}
function startRaid(plan) {
  const per = Math.ceil(plan.n / plan.angs.length);
  G.raid = { night: plan.night, blood: plan.blood, angs: plan.angs, bands: plan.kinds.map(groupBand), q: plan.angs.map(() => per), wave: 0, t: 0, boss: plan.night && G.S.ring >= 2, total: per * plan.angs.length,
    sabT: plan.night && Math.random() < 0.6 ? rand(15, 60) : -1, catas: plan.night && G.S.ring >= 3 ? 2 + G.S.ring : 0, el: 0 };
  G.pending = null; G.lostThisNight = false;
  emit('raidStart', { angs: plan.angs, n: G.raid.total, night: plan.night, blood: plan.blood });
  emit('banner', plan.night ? (plan.blood ? { icon: '🩸', title: 'BLOOD MOON RAID!', sub: G.raid.total + ' carrots from every side. Double rewards if you hold!' } : { icon: '🌙', title: 'NIGHT RAID!', sub: G.raid.total + ' carrots from ' + plan.angs.map(dirName).join(', ') + '. Stay near the castle!' })
    : { icon: '⚔️', title: 'RAID from the ' + dirName(plan.angs[0]) + '!', sub: G.raid.total + ' carrots are marching on the castle', small: true });
}
export function raidLeft() { const R = G.raid; if (!R) return 0; let n = R.q.reduce((a, b) => a + b, 0); for (const e of G.enemies) if (e.raid && !e.dead) n++; return n; }
function endRaid(R, won) {
  const S = G.S; G.raid = null;
  if (won) { S.st.raids++;
    if (R.night) { const g = R.blood ? 30 : 15; S.gems += g; G.peaceT = 40; spawnChest(rand(-6, 6), 12 + rand(0, 4), true); S.st.nightRaids = (S.st.nightRaids || 0) + 1; if (R.blood) S.st.bloodMoons = (S.st.bloodMoons || 0) + 1; }
    else { S.gems += 3; G.peaceT = 25; G.raidIn = rand(150, 240); spawnChest(rand(-6, 6), 12 + rand(0, 4), false); }
    emit('raidEnd', { night: R.night, peace: G.peaceT, blood: R.blood }); emit('checkpoint', { auto: true }); }
}
export function updateDirector(dt) {
  const S = G.S, r = S.ring, P = progress(), h = G.hero;
  if (G.kingActive) { G.spawnT -= dt; if (G.spawnT <= 0) { G.spawnT = 0.6; if (G.enemies.length < 200) { const a = rand(-2.3, -0.8), d = rand(130, 160); const kp = G.pads.find(p => p.kind === 'king'); spawnEnemy(pickType(), 0, { x: kp.x + Math.cos(a) * 60, z: kp.z + Math.sin(a) * 60, raid: true, emT: 0.5 }); } } return; }
  if (G.peaceT > 0) G.peaceT -= dt;
  const peace = G.peaceT > 0;
  // dawn and dusk
  const nightNow = isNightTod(G.tod);
  if (G.wasNight && !nightNow) { S.day = (S.day || 0) + 1; const Lv = S.lives; if (Lv) { if (!G.lostCastle && Lv.castle < 3) Lv.castle++; if (!G.lostHero && Lv.hero < 3) Lv.hero++; } G.lostCastle = G.lostHero = false; emit('dawn', { day: S.day }); CI.onDawn();
    if (G.raid && G.raid.night) { const R = G.raid; let n = 0; for (const e of G.enemies) if (e.raid && !e.dead && !e.T.boss) { e.gone = true; n++; } R.q = R.q.map(() => 0); R.boss = false; if (n) emit('toast', { text: '🌅 The sun rises. ' + n + ' carrots dig back underground!' }); endRaid(R, true); } }
  G.wasNight = nightNow;
  // roaming carrots around the hero (and a few marchers heading for the castle)
  G.spawnT -= dt;
  if (G.spawnT <= 0) {
    G.spawnT = 0.9 / ((1 + 0.25 * (r - 1)) * (1 + 1.2 * P)) * rand(0.7, 1.3) * (G.raid ? 2.2 : 1);
    let roam = 0; for (const e of G.enemies) if (e.wild) roam++;
    if (G.enemies.length < 560 && roam < 70 + 16 * r) {
      const lim = RINGS[r] - 3, minR = Math.min(lim - 4, peace ? FENCE_R + 30 : FENCE_R + 12);
      let x = 0, z = 0;
      for (let tries = 0; tries < 8; tries++) {
        const a = rand(0, 6.28), d = rand(46, 85); x = h.x + Math.cos(a) * d; z = h.z + Math.sin(a) * d; let R = Math.hypot(x, z);
        if (R > lim) { const k = (lim - rand(0, 6)) / R; x *= k; z *= k; R = Math.hypot(x, z); }   // spill in from the misty border
        if (R < minR) { const k = (minR + rand(0, 8)) / Math.max(R, 0.1); x *= k; z *= k; }
        if (Math.hypot(x - h.x, z - h.z) > 34) break;
      }
      const march = !peace && Math.random() < 0.15, gold = !nightNow && Math.random() < 0.006;
      spawnEnemy(gold ? 'golden' : pickType(), 0, { x, z, wild: !march, home: { x, z }, emT: 0.55 });
    }
  }
  // drop roamers that got left far behind
  if ((G.frame & 31) === 0) for (const e of G.enemies) if (e.wild && !e.T.boss && !e.T.nest && d2(e.x, e.z, h.x, h.z) > 190 * 190) e.gone = true;
  // night raid at dusk
  const prev = G.raidT; G.raidT = todSecsTo(G.tod, DUSK);
  if (!G.raid) {
    if (prev > 30 && G.raidT <= 30) emit('raidWarn', { night: true, blood: bloodMoonNext() });
    if (prev < 4 && G.raidT > 60) { G.peaceT = 0; G.pending = null; startRaid(planRaid(true)); }
    if (!peace) {
      // random raids during the day
      G.raidIn -= dt;
      if (!G.pending && G.raidIn <= 0 && G.raidT > 70 && !nightNow) { G.pending = planRaid(false); emit('raidWarn', { angs: G.pending.angs, dir: dirName(G.pending.angs[0]) }); }
      if (G.pending) { G.pending.warn -= dt; if (G.pending.warn <= 0) startRaid(G.pending); }
      // ambushes out in the wild
      G.ambushT -= dt;
      if (G.ambushT <= 0) { G.ambushT = rand(110, 180);
        if (!h.dead && Math.hypot(h.x, h.z) > FENCE_R + 25 && !G.dungeon) { const n = 7 + 3 * r; for (let i = 0; i < n; i++) { const a = i / n * 6.28 + rand(-0.2, 0.2), d = rand(20, 27); const x = h.x + Math.cos(a) * d, z = h.z + Math.sin(a) * d; if (Math.hypot(x, z) > RINGS[r] - 2) continue; spawnEnemy(i === 0 && r >= 2 ? 'brute' : pickType(), 0, { x, z, wild: true, home: { x: h.x, z: h.z }, hunt: 8, emT: 0.5 + i * 0.04 }); }
          emit('banner', { icon: '🥕', title: 'AMBUSH!', sub: 'Carrots burst out of the ground around you!', small: true }); emit('ambush', {}); } }
    }
  }
  if (G.raid) {
    const R = G.raid; R.t += dt; R.el += dt;
    // night hordes come in three big waves; each wave bursts out of the ground all at once
    const waveAt = R.night ? [0, 35, 70] : [0];
    while (R.wave < waveAt.length && R.el >= waveAt[R.wave]) { R.wave++; R.burst = R.night ? 1.6 : 99; if (R.wave > 1) emit('banner', { icon: '🥕', title: 'WAVE ' + R.wave + '!', sub: 'More carrots burst out of the ground', small: true }); }
    const share = R.night ? Math.min(1, R.wave / waveAt.length) : 1;
    while (R.t > 0.04) { R.t -= 0.04; let any = false;
      R.q.forEach((q, i) => { if (q <= 0) return; const allowed = Math.ceil(R.total / R.angs.length * share), spawned = Math.ceil(R.total / R.angs.length) - q; if (spawned >= allowed) return; if (G.enemies.length > 620) return;
        any = true; R.q[i]--; const [r0, r1] = R.bands[i], a = R.angs[i] + rand(-0.22, 0.22), d = rand(r0, r1);
        const k = G.S.ring >= 2 && Math.random() < 0.05 ? 'ram' : pickType(); spawnEnemy(k, 0, { x: Math.cos(a) * d, z: Math.sin(a) * d, raid: true, emT: 0.5, rboost: true }); });
      if (!any) break; }
    if (R.catas > 0 && R.el > 8) { R.catas--; const i = Math.floor(Math.random() * R.angs.length), [r0, r1] = R.bands[i], a = R.angs[i] + rand(-0.3, 0.3), d = rand(r0, r1) + 6; spawnEnemy('catapult', 0, { x: Math.cos(a) * d, z: Math.sin(a) * d, raid: true, emT: 0.8, rboost: true }); }
    if (R.sabT > 0) { R.sabT -= dt; if (R.sabT <= 0) blackout(); }
    const queued = R.q.some(q => q > 0);
    if (!queued && R.boss) { R.boss = false; const bk = Math.min(8, G.S.ring), a = R.angs[0], [r0] = R.bands[0]; spawnEnemy('boss', 0, { x: Math.cos(a) * r0, z: Math.sin(a) * r0, raid: true, bk, col: BOSSES[bk].col, bt: 4, emT: 0.8 });
      emit('banner', { icon: '💀', title: BOSSES[bk].name + ' leads the raid!', sub: 'Red circles show where it strikes. Dodge!', small: true }); }
    if (!queued && !R.boss && !G.enemies.some(e => e.raid && !e.dead)) endRaid(R, true);
  }
}
// called when the castle falls: the keep unleashes a last-stand blast and the raid is broken
export function castleLastStand() {
  let n = 0; for (const e of G.enemies) { if (e.dead) continue; if (Math.hypot(e.x, e.z) < FENCE_R + 60 || e.raid) { if (e.T.boss && !e.raid) continue; e.gone = true; n++; } }
  if (G.raid) { const R = G.raid; R.q = R.q.map(() => 0); R.boss = false; endRaid(R, false); }
  G.pending = null; G.peaceT = 75; emit('explode', { x: 0, z: 0, r: 40, col: 0xffe08a }); return n;
}
