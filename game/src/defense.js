// ===== v4: palisade walls, spring traps, bomb field, tower health, siege helpers and the raid director =====
import { FENCE_R, CASTLE_R, RINGS, BOSSES, DAY_LEN, DUSK } from './data.js';
import { G, emit, query, damage, spawnEnemy, threat, progress, lv, padOf, padVisible, rand, pickType, spawnChest } from './logic.js';

export const NSEG = 28, SEG_A = Math.PI * 2 / NSEG, GATES = [0, 7, 14, 21];
const SEG_RE = 30, TOWER_RE = 40;
const d2 = (ax, az, bx, bz) => (ax - bx) * (ax - bx) + (az - bz) * (az - bz);
const pf = () => 1 + 0.35 * (G.S.prestige || 0);

/* ---------- stats ---------- */
export function fenceLvl() { const p = padOf('fence'); return p ? p.l : 0; }
export function segMax() { const l = Math.max(1, fenceLvl()); return Math.round(140 * (1 + 0.7 * (l - 1)) * (1 + 0.3 * (G.S.ring - 1)) * (1 + 4 * progress()) * pf()); }
export function trapStats() { const l = lv('traps'), th = threat().hp; return { n: l ? Math.min(28, 8 + 2 * l) : 0, dmg: 20 * th * (0.6 + 0.25 * Math.max(0, l - 1)), cd: Math.max(3.5, 7.5 - 0.35 * l), r: 3.4 }; }
export function bombStats() { const l = lv('bombs'), th = threat().hp; return { n: l ? Math.min(14, 4 + l) : 0, dmg: 20 * th * (2 + 0.6 * Math.max(0, l - 1)), r: 6.5 + 0.35 * l, re: Math.max(10, 26 - 1.4 * l) }; }
export function towerMax(p) { return Math.round(400 * (1 + 0.5 * Math.max(0, p.l - 1)) * Math.pow(1.45, Math.max(p.ring, G.S.ring - 1) - 1) * (1 + 3 * progress()) * pf()); }

/* ---------- state (rebuilt on every load, not saved) ---------- */
export function initDefense() {
  const D = G.def = { segs: [], traps: [], bombs: [], t: 0 };
  for (let i = 0; i < NSEG; i++) D.segs.push({ i, a: i * SEG_A, x: Math.cos(i * SEG_A) * FENCE_R, z: Math.sin(i * SEG_A) * FENCE_R, hp: 1, max: 1, dead: false, reT: 0, hitT: 9, gate: GATES.includes(i) });
  const near = G.pads.filter(p => Math.hypot(p.x, p.z) < FENCE_R + 8 || Math.hypot(p.dx, p.dz) < FENCE_R + 8);
  const free = (x, z, m) => !near.some(p => Math.hypot(p.x - x, p.z - z) < m + 4 || Math.hypot(p.dx - x, p.dz - z) < m + 3.5) && Math.hypot(x - 5.5, z - 18.5) > 3;
  // traps: a ring just inside the wall. bombs: a second line closer to the keep.
  const order = n => { const o = []; for (let s = 1; s < n; s *= 2) for (let i = 0; i < n; i += s) if (!o.includes(i)) o.push(i); for (let i = 0; i < n; i++) if (!o.includes(i)) o.push(i); return o; };
  const tc = []; for (let i = 0; i < 40; i++) { const a = (i + 0.5) / 40 * Math.PI * 2, r = FENCE_R - 4.2, x = Math.cos(a) * r, z = Math.sin(a) * r; if (free(x, z, 1.6)) tc.push({ x, z }); }
  order(tc.length).forEach(i => D.traps.push(Object.assign(tc[i], { cd: 0, pop: 0 })));
  const bc = []; for (let i = 0; i < 20; i++) { const a = (i + 0.25) / 20 * Math.PI * 2, r = FENCE_R - 10.5, x = Math.cos(a) * r, z = Math.sin(a) * r; if (free(x, z, 1.6)) bc.push({ x, z }); }
  order(bc.length).forEach(i => D.bombs.push(Object.assign(bc[i], { armed: true, reT: 0 })));
  refreshDefense(true);
}
export function refreshDefense(full) {
  const D = G.def; if (!D) return; const m = segMax();
  for (const s of D.segs) { const f = s.max > 1 ? s.hp / s.max : 1; s.max = m; s.hp = full || s.dead ? (s.dead ? 0 : m) : Math.max(1, f * m); }
  for (const p of G.pads) if (p.kind === 'tower') { const mx = towerMax(p), f = p.hpMax ? p.hp / p.hpMax : 1; p.hpMax = mx; if (full || p.hp === undefined) { p.hp = mx; p.down = false; p.reT = 0; } else if (!p.down) p.hp = Math.max(1, f * mx); }
}
export const fenceUp = () => fenceLvl() > 0;
export const segAt = (x, z) => { const a = Math.atan2(z, x); return ((Math.round(a / SEG_A) % NSEG) + NSEG) % NSEG; };
export const segAlive = i => fenceUp() && !G.def.segs[i].dead;

/* ---------- siege helpers used by the enemy AI ---------- */
// returns the segment index if moving (e.x,e.z)->(nx,nz) runs into a standing wall
export function fenceBlock(e, nx, nz) {
  if (!fenceUp()) return -1;
  const r0 = Math.hypot(e.x, e.z), r1 = Math.hypot(nx, nz), m = e.r + 1.1;
  if (r0 >= FENCE_R) { if (r1 < r0 && r1 < FENCE_R + m) { const i = segAt(nx, nz); if (!G.def.segs[i].dead) return i; } }
  else if (r1 > r0 && r1 > FENCE_R - m) { const i = segAt(nx, nz); if (!G.def.segs[i].dead) return i; }
  return -1;
}
// a broken neighbour lets carrots flow through the breach
export function breachNear(i) { const S = G.def.segs; for (const k of [1, -1, 2, -2]) { const j = (i + k + NSEG) % NSEG; if (S[j].dead) return j; } return -1; }
export function towerNear(e) {
  let best = null, bd = 11 * 11;
  for (const p of G.pads) { if (p.kind !== 'tower' || !p.l || p.down || !padVisible(p)) continue; const d = d2(e.x, e.z, p.x, p.z); if (d < bd) { bd = d; best = p; } }
  return best;
}
export function hitSeg(i, dmg) {
  const s = G.def.segs[i]; if (s.dead) return; s.hp -= dmg; s.hitT = 0;
  if (Math.random() < 0.35) emit('segHit', { i });
  if (G.time - (G.wallWarnT || -99) > 25 && Math.hypot(G.hero.x, G.hero.z) > 70) { G.wallWarnT = G.time; emit('toast', { text: '🏰 The castle walls are under attack!' }); }
  if (s.hp <= 0) { s.hp = 0; s.dead = true; s.reT = SEG_RE; emit('segDown', { i }); emit('toast', { text: '🧱 A wall section broke! Rebuilding in ' + SEG_RE + 's' }); }
}
export function hitTower(p, dmg) {
  if (p.down) return; p.hp -= dmg; p.hitT = 0;
  if (p.hp <= 0) { p.hp = 0; p.down = true; p.reT = TOWER_RE; p.tgt = null; emit('towerDown', { pad: p }); emit('toast', { text: '🗼 A tower was destroyed! Rebuilding in ' + TOWER_RE + 's' }); }
}

/* ---------- per frame: rebuild timers, traps, bombs ---------- */
export function updateDefense(dt) {
  const D = G.def; if (!D) return; D.t += dt;
  for (const s of D.segs) { s.hitT += dt; if (s.dead) { s.reT -= dt; if (s.reT <= 0) { s.dead = false; s.hp = s.max; emit('segUp', { i: s.i }); } } }
  for (const p of G.pads) if (p.kind === 'tower' && p.down) { p.reT -= dt; if (p.reT <= 0) { p.down = false; p.hp = p.hpMax = towerMax(p); emit('towerUp', { pad: p }); } }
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
}

/* ---------- raid director: night raids, random raids, ambushes, peace ---------- */
const DIRS = ['East', 'South-East', 'South', 'South-West', 'West', 'North-West', 'North', 'North-East'];
export const dirName = a => DIRS[((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8];
export function initDirector() {
  G.peaceT = 0; G.raid = null; G.pending = null; G.raidIn = rand(60, 100); G.ambushT = rand(90, 140); G.spawnT = 2;
  G.raidT = ((((DUSK - G.tod) % 1) + 1) % 1) * DAY_LEN;
}
function raidRadius() { return Math.min(RINGS[G.S.ring] - 6, 92 + 9 * G.S.ring); }
function planRaid(night) {
  const r = G.S.ring, P = progress(), nd = night ? (r >= 5 ? 3 : 2) : (r >= 4 && Math.random() < 0.4 ? 2 : 1);
  const base = Math.random() * Math.PI * 2, angs = []; for (let i = 0; i < nd; i++) angs.push(base + i * Math.PI * 2 / nd + rand(-0.4, 0.4));
  const n = night ? Math.round((14 + 5 * r + 30 * P) * 1.5) : Math.round(8 + 3 * r + 15 * P);
  return { night, angs, n, warn: night ? 0 : 8 };
}
function startRaid(plan) {
  const per = Math.ceil(plan.n / plan.angs.length);
  G.raid = { night: plan.night, angs: plan.angs, q: plan.angs.map(() => per), t: 0, boss: plan.night && G.S.ring >= 2, total: per * plan.angs.length, R: raidRadius() };
  G.pending = null;
  emit('raidStart', { angs: plan.angs, n: G.raid.total, night: plan.night });
  emit('banner', plan.night ? { icon: '🌙', title: 'NIGHT RAID!', sub: G.raid.total + ' carrots from ' + plan.angs.map(dirName).join(', ') + '. Hold the walls!' } : { icon: '⚔️', title: 'RAID from the ' + dirName(plan.angs[0]) + '!', sub: G.raid.total + ' carrots are marching on the castle', small: true });
}
export function raidLeft() { const R = G.raid; if (!R) return 0; let n = R.q.reduce((a, b) => a + b, 0); for (const e of G.enemies) if (e.raid && !e.dead) n++; return n; }
export function updateDirector(dt) {
  const S = G.S, r = S.ring, P = progress(), h = G.hero;
  if (G.kingActive) { G.spawnT -= dt; if (G.spawnT <= 0) { G.spawnT = 0.6; if (G.enemies.length < 200) { const a = rand(-2.3, -0.8), d = rand(130, 160); spawnEnemy(pickType(), 0, { x: Math.cos(a) * d, z: Math.sin(a) * d, raid: true, emT: 0.5 }); } } return; }
  if (G.peaceT > 0) G.peaceT -= dt;
  const peace = G.peaceT > 0;
  // roaming carrots around the hero (and a few marchers heading for the castle)
  G.spawnT -= dt;
  if (G.spawnT <= 0) {
    G.spawnT = 1.0 / ((1 + 0.25 * (r - 1)) * (1 + 1.2 * P)) * rand(0.7, 1.3) * (G.raid ? 2.2 : 1);
    const roam = G.enemies.filter(e => e.wild).length;
    if (G.enemies.length < 280 && roam < 60 + 15 * r) {
      const lim = RINGS[r] - 3, minR = Math.min(lim - 4, peace ? 95 : FENCE_R + 12);
      let x = 0, z = 0;
      for (let tries = 0; tries < 8; tries++) {
        const a = rand(0, 6.28), d = rand(46, 80); x = h.x + Math.cos(a) * d; z = h.z + Math.sin(a) * d; let R = Math.hypot(x, z);
        if (R > lim) { const k = (lim - rand(0, 6)) / R; x *= k; z *= k; R = Math.hypot(x, z); }   // spill in from the misty border
        if (R < minR) { const k = (minR + rand(0, 8)) / Math.max(R, 0.1); x *= k; z *= k; }
        if (Math.hypot(x - h.x, z - h.z) > 34) break;
      }
      const march = !peace && Math.random() < 0.2;
      spawnEnemy(pickType(), 0, { x, z, wild: !march, home: { x, z }, emT: 0.55 });
    }
  }
  // drop roamers that got left far behind
  if ((G.frame & 31) === 0) for (const e of G.enemies) if (e.wild && !e.T.boss && d2(e.x, e.z, h.x, h.z) > 170 * 170) e.gone = true;
  // night raid at dusk
  const prev = G.raidT; G.raidT = ((((DUSK - G.tod) % 1) + 1) % 1) * DAY_LEN;
  if (!G.raid && !peace) {
    if (prev > 20 && G.raidT <= 20) emit('raidWarn', { night: true });
    if (prev < 4 && G.raidT > DAY_LEN - 4) startRaid(planRaid(true));
    // random raids between nights
    G.raidIn -= dt;
    if (!G.pending && G.raidIn <= 0 && G.raidT > 50) { G.pending = planRaid(false); emit('raidWarn', { angs: G.pending.angs, dir: dirName(G.pending.angs[0]) }); }
    if (G.pending) { G.pending.warn -= dt; if (G.pending.warn <= 0) startRaid(G.pending); }
    // ambushes out in the wild
    G.ambushT -= dt;
    if (G.ambushT <= 0) { G.ambushT = rand(80, 150);
      if (!h.dead && Math.hypot(h.x, h.z) > FENCE_R + 25 && !G.dungeon) { const n = 5 + 2 * r; for (let i = 0; i < n; i++) { const a = i / n * 6.28 + rand(-0.2, 0.2), d = rand(20, 27); const x = h.x + Math.cos(a) * d, z = h.z + Math.sin(a) * d; if (Math.hypot(x, z) > RINGS[r] - 2) continue; spawnEnemy(i === 0 && r >= 2 ? 'brute' : pickType(), 0, { x, z, wild: true, home: { x: h.x, z: h.z }, hunt: 8, emT: 0.5 + i * 0.04 }); }
        emit('banner', { icon: '🥕', title: 'AMBUSH!', sub: 'Carrots burst out of the ground around you!', small: true }); emit('ambush', {}); } }
  }
  if (G.raid) {
    const R = G.raid; R.t += dt;
    while (R.t > 0.1) { R.t -= 0.1; let any = false;
      R.q.forEach((q, i) => { if (q <= 0) return; any = true; R.q[i]--; const a = R.angs[i] + rand(-0.3, 0.3), d = R.R + rand(-6, 6); const k = G.S.ring >= 2 && Math.random() < 0.06 ? 'ram' : pickType(); spawnEnemy(k, 0, { x: Math.cos(a) * d, z: Math.sin(a) * d, raid: true, emT: 0.5 }); });
      if (!any) break; }
    const queued = R.q.some(q => q > 0);
    if (!queued && R.boss) { R.boss = false; const bk = Math.min(8, G.S.ring), a = R.angs[0]; spawnEnemy('boss', 0, { x: Math.cos(a) * R.R, z: Math.sin(a) * R.R, raid: true, bk, col: BOSSES[bk].col, bt: 4, emT: 0.8 });
      emit('banner', { icon: '💀', title: BOSSES[bk].name + ' leads the raid!', sub: 'Red circles show where it strikes. Dodge!', small: true }); }
    if (!queued && !R.boss && !G.enemies.some(e => e.raid && !e.dead)) {
      G.raid = null; S.st.raids++;
      if (R.night) { S.gems += 12; G.peaceT = Math.min(130, 90 + 5 * S.ring); spawnChest(rand(-6, 6), 12 + rand(0, 4), true); S.st.nightRaids = (S.st.nightRaids || 0) + 1; }
      else { S.gems += 3; G.peaceT = 25; G.raidIn = rand(60, 110); spawnChest(rand(-6, 6), 12 + rand(0, 4), false); }
      emit('raidEnd', { night: R.night, peace: G.peaceT }); emit('checkpoint', { auto: true });
    }
  }
}
