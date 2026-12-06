// ===== Angry Carrots: game logic (no rendering, no DOM) =====
import { RINGS, MAX_RING, BIOMES, ET, ETYPES, TT, TORD, WEAP, ST, PK, EXPAND_COST, PERKS, perkCost, CODES, DAY_LEN, DUSK, BOSSES, ABIL, FENCE_R, CASTLE_R, WORLD_R, todRate, isNightTod, LIVES, CONTINUE_GEMS } from './data.js';
import { MOUNTS } from './data2.js';
import { initWater, waterAt, initLandmarks, nearLandmark } from './world.js';
import * as DF from './defense.js';
import { migratePads } from './migrate.js';
import { recalcBonus, addXP, rollRarity, makeItem, addItem } from './systems.js';
import { contentUpdate, ensureState, resetEvIdx } from './content.js';
import { initDay, updateDay } from './dayevents.js';
import * as CI from './castlein.js';

export const rand = (a, b) => a + Math.random() * (b - a);
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const d2 = (ax, az, bx, bz) => (ax - bx) * (ax - bx) + (az - bz) * (az - bz);
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

export const G = {
  S: null, pads: [], hero: null, castle: null, enemies: [], soldiers: [], proj: [], eproj: [], drops: [], chests: [],
  events: [], time: 0, over: false, raid: null, raidT: 150, spawnT: 2, chestT: 30, mineT: 0, questT: 0,
  stormCd: 0, kingActive: false, padT: 0, curPad: null, totalMax: 0, guide: null, joy: { x: 0, z: 0 }, aimStick: { x: 0, z: 0 }, income: 0,
  tod: 0.3, combo: { n: 0, t: 0 }, ab: { charge: 0, slam: 0, cry: 0 }, cryT: 0, tele: [], loot: [], B: {},
};
export const emit = (t, d) => { if (G.events.length < 600) G.events.push([t, d]); };

/* ---------------- save / load ---------------- */
export function newSave() {
  return { v: 4, coins: 60, gems: 0, ring: 1, pl: [], perks: {}, time: 0, codes: {}, kingBeaten: false, finished: false,
    st: { kills: 0, kt: {}, upgrades: 0, towerUps: 0, coinsEarned: 0, raids: 0, chests: 0, bosses: 0, bestCombo: 0 }, quests: [], tut: 0, saved: 0,
    xp: 0, hlvl: 1, sp: 0, skills: {}, inv: [], eq: {}, daily: null, spin: { tokens: 1, lastFree: 0 }, shop: {}, lastSeen: 0, noAds: false, tod: 0.3,
    set: { quality: 'high', music: 0.5, sfx: 0.8, manualAim: false, autoEquip: true } };
}
export function serialize() { syncPads(); G.S.saved = Date.now(); G.S.lastSeen = Date.now(); return JSON.stringify(G.S); }
function refreshCostMul() { G.costMul = 1 + 9 * Math.pow(progress(), 1.1); }
function syncPads() { G.S.pl = G.pads.map(p => [p.l, Math.round(p.paid)]); }

/* ---------------- world layout ---------------- */
function pol(r, deg) { const a = deg * Math.PI / 180; return [Math.cos(a) * r, Math.sin(a) * r]; }
export function buildPads() {
  const rnd = mulberry(424242); const pads = []; let id = 0;
  const add = (kind, ring, x, z, ex) => { const p = Object.assign({ id: id++, kind, ring, x, z, l: 0, paid: 0, cd: 0, ang: 0, tgt: null }, ex || {});
    // the pad you stand on sits in front (towards the camera, +z) of the building
    if (kind === 'expand' || kind === 'king') { p.dx = x; p.dz = z; } else { p.dx = x; p.dz = z + 6; }
    pads.push(p); return p; };
  // core (ring 1)
  add('armory', 1, ...pol(24, 205)); add('barracks', 1, ...pol(24, 335)); add('smith', 1, ...pol(25, 150)); add('stable', 1, ...pol(25, 30));
  add('castle', 1, ...pol(21, 90)); add('shrine', 1, ...pol(24, 255));
  add('fence', 1, ...pol(23, 60)); add('traps', 1, ...pol(23, 120)); add('bombs', 1, ...pol(22, 298));
  add('tower', 1, ...pol(43, 180), { tt: 'archer' }); add('tower', 1, ...pol(43, 0), { tt: 'archer' }); add('tower', 1, ...pol(44, 120), { tt: 'archer' }); add('tower', 1, ...pol(44, 240), { tt: 'archer' }); add('tower', 1, ...pol(46, 300), { tt: 'archer' });
  add('mine', 1, ...pol(48, 60)); add('mine', 1, ...pol(56, 210));
  add('expand', 1, ...pol(RINGS[1] - 6, 280));
  for (let k = 2; k <= MAX_RING; k++) {
    const nT = 3 + k, items = [];
    for (let i = 0; i < nT; i++) items.push('tower');
    for (let i = 0; i < 1 + Math.floor(k / 2); i++) items.push('mine');
    const avail = TORD.slice(0, k);
    const expAng = k < MAX_RING ? 280 + k * 47 : null;
    if (k < MAX_RING) add('expand', k, ...pol(RINGS[k] - 6, expAng));
    if (k === MAX_RING) add('king', k, ...pol(RINGS[k] - 7, 270));
    const off = rnd() * 360; let ti = 0;
    items.forEach((kind, i) => {
      let tries = 0, x, z;
      do {
        const ang = off + i * 360 / items.length + (rnd() - 0.5) * 20 + tries * 7;
        const r = RINGS[k - 1] + 9 + rnd() * (RINGS[k] - RINGS[k - 1] - 22);
        [x, z] = pol(r, ang); tries++;
      } while (tries < 60 && pads.some(q => d2(q.x, q.z, x, z) < 18 * 18 || d2(q.dx, q.dz, x, z + 6) < 14 * 14));
      if (kind === 'tower') { const tt = ti === 0 ? TORD[k - 1] : avail[Math.floor(rnd() * avail.length)]; ti++; add('tower', k, x, z, { tt }); }
      else add('mine', k, x, z);
    });
  }
  return pads;
}
export function buildDeco() {
  const rnd = mulberry(99173); const out = [];
  const near = (x, z) => G.pads.some(p => d2(p.x, p.z, x, z) < 8 * 8 || d2(p.dx, p.dz, x, z) < 6 * 6);
  const ok = (x, z) => !near(x, z) && !onRoad(x, z, 4) && waterAt(x, z) <= 0 && !nearLandmark(x, z, 3);
  for (let k = 1; k <= MAX_RING; k++) {
    const r0 = k === 1 ? FENCE_R + 9 : RINGS[k - 1], r1 = RINGS[k], area = Math.PI * (r1 * r1 - r0 * r0);
    const n = Math.round(area / 150), nc = Math.max(5, Math.round(n / 10)), cs = [];
    for (let c = 0; c < nc; c++) { const a = rnd() * Math.PI * 2, r = r0 + 4 + rnd() * (r1 - r0 - 8); cs.push([Math.cos(a) * r, Math.sin(a) * r, 6 + rnd() * 16]); }
    const list = BIOMES[k].deco;
    for (let i = 0; i < n; i++) {
      let x, z; if (rnd() < 0.68) { const c = cs[Math.floor(rnd() * nc)], a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * c[2]; x = c[0] + Math.cos(a) * d; z = c[1] + Math.sin(a) * d; }
      else { const a = rnd() * Math.PI * 2, r = r0 + 2 + rnd() * (r1 - r0 - 4); x = Math.cos(a) * r; z = Math.sin(a) * r; }
      const r = Math.hypot(x, z); if (r < r0 + 1 || r > r1 - 1 || !ok(x, z)) continue;
      out.push({ x, z, k: list[Math.floor(rnd() * list.length)], s: 0.7 + rnd() * 0.7, rot: rnd() * 6.28, ring: k });
    }
  }
  for (let i = 0; i < 900; i++) { const a = rnd() * Math.PI * 2, r = WORLD_R + 3 + rnd() * 46, x = Math.cos(a) * r, z = Math.sin(a) * r; if (waterAt(x, z) > 0) continue; out.push({ x, z, k: rnd() < 0.55 ? 'lavaRock' : 'rock', s: 0.9 + rnd() * 1.1, rot: rnd() * 6.28, ring: 8 }); }
  return out;
}
export const ROAD_ANG = [Math.PI * 0.5, Math.PI * 1.5, 0, Math.PI];
export function roadOffset(r, i) { return Math.sin(r * 0.06 + i * 2) * 5; }
export function onRoad(x, z, w) {
  const r = Math.hypot(x, z); if (r < 16) return false;
  for (let i = 0; i < 4; i++) { const a = ROAD_ANG[i], px = -Math.sin(a), pz = Math.cos(a); // perpendicular
    const along = x * Math.cos(a) + z * Math.sin(a); if (along < 0) continue;
    const across = x * px + z * pz - roadOffset(along, i); if (Math.abs(across) < w) return true; }
  return false;
}

/* ---------------- helpers on state ---------------- */
export const padOf = kind => G.pads.find(p => p.kind === kind);
export const lv = kind => padOf(kind).l;
export const perk = id => G.S.perks[id] || 0;
export function padVisible(p) {
  if (p.ring > G.S.ring) return false;
  if (p.kind === 'expand') return p.ring === G.S.ring && G.S.ring < MAX_RING;
  if (p.kind === 'king') return G.S.ring >= MAX_RING && !G.S.kingBeaten && !G.kingActive;
  return true;
}
export function padMax(p) { return PK[p.kind].max; }
export function padCost(p) {
  if (p.kind === 'expand') return Math.round(EXPAND_COST[p.ring + 1] * (1 + 3 * progress()));
  if (p.kind === 'king') return 0;
  const K = PK[p.kind]; let c = K.base * Math.pow(K.g, p.l);
  if (p.kind === 'tower' || p.kind === 'mine') c *= Math.pow(2.35, p.ring - 1);
  c *= G.costMul || 1;
  return Math.round(c);
}
export function progress() { let s = 0; for (const p of G.pads) s += p.l; return s / G.totalMax; }

export function weapon() {
  const l = lv('armory'), tier = Math.min(7, Math.floor(l / 5)), sub = l % 5 + (tier === 7 && l >= 35 ? 0 : 0);
  const W = WEAP[tier];
  const B = G.B || {}, cry = G.cryT > 0;
  return { ...W, tier, sub, lvl: l + 1, range: Math.min(16, W.range * 0.55), dmg: CI.mul('dmg') * 2.4 * W.dmg * (1 + 0.04 * (G.S.hlvl - 1)) * (1 + 0.3 * sub) * (1 + 0.1 * perk('hdmg')) * (1 + (B.dmg || 0) / 100) * (cry ? 1.5 : 1), rate: W.rate * (1 + (B.rate || 0) / 100) * (cry ? 1.3 : 1) };
}
export function heroStats() {
  const st = lv('stable'), sm = lv('smith');
  const B = G.B || {};
  return { spd: CI.mul('spd') * 19 * (1 + 0.07 * st) * (1 + 0.05 * perk('spd')) * (1 + (B.spd || 0) / 100), mag: (9 + 1.5 * st) * (1 + 0.2 * perk('mag')) * (1 + (B.mag || 0) / 100),
    maxhp: Math.round(CI.mul('hp') * 240 * (1 + 0.4 * sm) * (1 + (B.hp || 0) / 100) * (1 + 0.04 * (G.S.hlvl - 1))), armor: Math.min(0.6, 0.1 + 0.035 * sm) };
}
// from castle level 5 the castle fights with its own war machines, more every 5 levels
export const CASTLE_ARMS = [
  { lv: 5, name: 'Ballistas', icon: '🏹' }, { lv: 10, name: 'Cannons', icon: '💣' }, { lv: 15, name: 'Fire mortars', icon: '🔥' },
  { lv: 20, name: 'Lightning spire', icon: '⚡' }, { lv: 25, name: 'Holy sunbeam', icon: '☀️' },
];
function castleWeapons(dt, cs) {
  const c = cs.lvl, W = G.castleW || (G.castleW = [0, 0, 0, 0, 0]); if (c < 5 || G.dungeon) return;
  for (let i = 0; i < 5; i++) { if (c < CASTLE_ARMS[i].lv) break; W[i] -= dt; if (W[i] > 0) continue;
    const range = cs.range + 8 + i * 4, tg = nearest(0, 0, range); if (!tg) { W[i] = 0.3; continue; }
    const base = cs.dmg;
    if (i === 0) { W[i] = 1.6; for (const sx of [-8, 8]) G.proj.push({ k: 'tarrow', x: sx, z: sx > 0 ? -8 : 8, y: 16, tg, spd: 70, dmg: base * 3.5, life: 2 }); emit('shoot', { k: 'ballista', x: 0, z: 0 }); }
    else if (i === 1) { W[i] = 2.4; for (const sx of [-8, 8]) { const t2 = nearest(sx * 2, 0, range) || tg; G.proj.push({ k: 'shell', sx, sz: 8, x: sx, z: 8, y: 12, tx: t2.x, tz: t2.z, t: 0, T: 0.9, h: 10, splash: 6, dmg: base * 4, life: 3 }); } emit('shoot', { k: 'cannon', x: 0, z: 8 }); }
    else if (i === 2) { W[i] = 3.6; G.proj.push({ k: 'shell', sx: 0, sz: -1, x: 0, z: -1, y: 20, tx: tg.x, tz: tg.z, t: 0, T: 1.4, h: 22, splash: 9, dmg: base * 7, life: 3, fire: true }); emit('shoot', { k: 'mortar', x: 0, z: -1 }); }
    else if (i === 3) { W[i] = 3; const hits = []; query(0, 0, range, e => { if (!e.dead && hits.length < 6 && e.x * e.x + e.z * e.z < range * range) hits.push(e); }); for (const e of hits) damage(e, base * 6, true); emit('castleZap', { pts: hits.map(e => [e.x, e.z]) }); }
    else { W[i] = 3.2; let best = null; query(0, 0, range, e => { if (!e.dead && (!best || e.max > best.max)) best = e; }); if (best) { splashAt(best.x, best.z, 7, base * 14, true, false); emit('sunbeam', { x: best.x, z: best.z }); } }
  }
}
export function castleStats() {
  const c = lv('castle');
  const r = G.S.ring, P = G.totalMax ? progress() : 0;
  return { maxhp: Math.round(CI.mul('castle') * 220 * (1 + 0.45 * c) * (1 + 0.15 * perk('fort')) * (1 + 0.45 * (r - 1)) * (1 + 2.5 * P)), dmg: 5 * (1 + 0.4 * c) * (1 + 0.3 * (r - 1)) * (1 + 4 * P), rate: 1.2 + 0.05 * c, range: 40, lvl: c };
}
export function towerStats(p) {
  const T = TT[p.tt], l = Math.max(1, p.l);
  return { dmg: T.dmg * (1 + 0.5 * (l - 1)) * Math.pow(1.6, Math.max(p.ring, G.S.ring - 1) - 1) * (1 + 0.1 * perk('tdmg')) * (1 + ((G.B && G.B.tdmg) || 0) / 100), range: T.range * (1 + 0.03 * (l - 1)), rate: T.rate * (1 + 0.05 * (l - 1)) };
}
export function mineRate(p) { return p.l * 0.35 * (1 + 0.5 * (p.ring - 1)) * (1 + 0.1 * perk('gold')) * (1 + ((G.B && G.B.coin) || 0) / 100); }
export function armyInfo() {
  const l = lv('barracks'); if (!l) return { count: 0, tier: 0, mul: 1 };
  const tier = Math.min(4, Math.floor((l - 1) / 6)), sub = (l - 1) % 6;
  return { count: 5 * Math.min(24, 1 + Math.ceil(l * 0.77)), tier, mul: (1 + 0.22 * sub) * (1 + 0.1 * perk('army')) * (1 + ((G.B && G.B.army) || 0) / 100) * (G.cryT > 0 ? 1.5 : 1) };
}
export function stormStats() {
  const s = lv('shrine'), W = weapon();
  return { cd: 28 * (1 - 0.045 * s) * (1 - 0.06 * perk('storm')), n: 16 + 4 * s, dmg: W.dmg * W.rate * (W.pellets || 1) * 0.8 * (1 + 0.15 * s) };
}
export function threat() { const P = progress(), r = G.S.ring; return { hp: 1.25 * (1 + 0.3 * (r - 1)) * (1 + 20 * Math.pow(P, 1.5)) * (1 + 0.35 * (G.S.prestige || 0)), dmg: 1.4 * (1 + 0.25 * (r - 1)) * (1 + 5 * P) }; }
function totalIncome() { let s = 0; for (const p of G.pads) if (p.kind === 'mine' && p.l > 0 && !p.down && padVisible(p)) s += mineRate(p); return s * CI.mul('coin'); }
export function recalcIncome() { G.income = totalIncome(); }
export function earnRate() { return Math.max(2, G.S.ern || 2); }
export function minRemaining() {
  let best = null, bc = 1e18;
  for (const p of G.pads) { if (!padVisible(p) || p.l >= padMax(p) || p.kind === 'king') continue; const c = padCost(p) - p.paid; if (c < bc) { bc = c; best = p; } }
  return { pad: best, cost: best ? bc : 0 };
}

/* ---------------- init ---------------- */
export function initGame(save) {
  G.S = Object.assign(newSave(), save || {});
  G.S.st = Object.assign(newSave().st, G.S.st || {});
  G.S.set = Object.assign(newSave().set, G.S.set || {}); G.S.spin = Object.assign(newSave().spin, G.S.spin || {}); G.S.inv = G.S.inv || []; G.S.eq = G.S.eq || {}; G.S.skills = G.S.skills || {};
  recalcBonus();
  G.pads = buildPads();
  if (save) migratePads(G.S, G.pads);
  initWater(G.pads, onRoad); initLandmarks(G.pads, onRoad);
  G.totalMax = G.pads.reduce((a, p) => a + padMax(p), 0);
  (G.S.pl || []).forEach((v, i) => { if (G.pads[i]) { G.pads[i].l = Math.min(v[0], padMax(G.pads[i])); G.pads[i].paid = v[1] || 0; } });
  const hs = heroStats();
  G.hero = { x: 0, z: 16, face: 0, aim: 0, hp: hs.maxhp, dead: false, respT: 0, cd: 0, moving: false, anim: 0, hurtT: 9 };
  const cs = castleStats();
  G.castle = { x: 0, z: 0, hp: cs.maxhp, cd: 0, hurtT: 9 };
  G.enemies = []; G.soldiers = []; G.proj = []; G.eproj = []; G.drops = []; G.chests = [];
  G.events = []; G.time = 0; G.over = false; G.chestT = 25; G.stormCd = 0; G.kingActive = false;
  G.padT = 0; G.curPad = null; G.tod = G.S.tod || 0.3; G.combo = { n: 0, t: 0 }; G.ab = { charge: 0, slam: 0, cry: 0 }; G.cryT = 0; G.tele = []; G.loot = [];
  DF.initDirector(); DF.initDefense(); initDay(); G.inCastle = false; G.giants = []; G.lostHero = G.lostCastle = false; if (!G.S.lives) G.S.lives = { hero: LIVES, castle: LIVES };
  refreshCostMul();
  ensureState(); recalcBonus(); resetEvIdx();
  rebuildArmy(true);
  if (!G.S.quests || !G.S.quests.length) { G.S.quests = []; for (let i = 0; i < 3; i++) G.S.quests.push(makeQuest(i)); }
  G.income = totalIncome();
}

/* ---------------- army ---------------- */
function rebuildArmy(fresh) {
  const A = armyInfo(), T = ST[A.tier];
  while (G.soldiers.length > A.count) G.soldiers.pop();
  for (const s of G.soldiers) { if (s.tier !== A.tier) { s.tier = A.tier; s.dead = false; } s.max = Math.round(T.hp * A.mul); s.hp = s.max; }
  while (G.soldiers.length < A.count) {
    const i = G.soldiers.length;
    G.soldiers.push({ i, tier: A.tier, x: fresh ? G.hero.x + rand(-3, 3) : rand(-4, 4), z: fresh ? G.hero.z + rand(2, 5) : 10, hp: Math.round(T.hp * A.mul), max: Math.round(T.hp * A.mul), dead: false, respT: 0, cd: rand(0, 1), tgt: null, retT: 0, face: 0, anim: rand(0, 6), moving: false });
  }
}
function slotPos(i) { let ring = 0, cap = 8, j = i; while (j >= cap) { j -= cap; ring++; cap = 8 + ring * 6; } const a = j / cap * Math.PI * 2 + ring * 0.4, r = 4 + ring * 2.1; return [G.hero.x + Math.cos(a) * r, G.hero.z + Math.sin(a) * r]; }

/* ---------------- spatial grid ---------------- */
const CELL = 10; const grid = new Map();
function gridBuild() { grid.clear(); for (const e of G.enemies) { if (e.dead) continue; const k = (((e.x + 1000) / CELL) | 0) * 4096 + (((e.z + 1000) / CELL) | 0); let a = grid.get(k); if (!a) { a = []; grid.set(k, a); } a.push(e); } }
export function query(x, z, r, cb) {
  const x0 = ((x - r + 1000) / CELL) | 0, x1 = ((x + r + 1000) / CELL) | 0, z0 = ((z - r + 1000) / CELL) | 0, z1 = ((z + r + 1000) / CELL) | 0;
  for (let gx = x0; gx <= x1; gx++) for (let gz = z0; gz <= z1; gz++) { const a = grid.get(gx * 4096 + gz); if (a) for (const e of a) if (!e.dead && cb(e) === true) return; }
}
function nearest(x, z, range, airOk = true) { let best = null, bd = range * range; query(x, z, range, e => { if (e.air && !airOk) return; const d = d2(x, z, e.x, e.z); if (d < bd) { bd = d; best = e; } }); return best; }
function mostDangerous(x, z, range, airOk) { let best = null, bd = 1e12; const r2 = range * range; query(x, z, range, e => { if (e.air && !airOk) return; if (d2(x, z, e.x, e.z) > r2) return; const dc = e.x * e.x + e.z * e.z; if (dc < bd) { bd = dc; best = e; } }); return best; }

/* ---------------- spawning ---------------- */
export function pickType() {
  const pool = []; let tw = 0;
  for (const k of ETYPES) { const T = ET[k]; if (T.ring <= G.S.ring && T.w > 0) { pool.push(k); tw += T.w; } }
  let r = Math.random() * tw; for (const k of pool) { r -= ET[k].w; if (r <= 0) return k; } return 'grunt';
}
// carrots arm themselves better as your defences grow: club, axe, sword, spear, battle axe, flaming blade
export function carrotArms() { const s = DF.fenceLvl() + lv('traps') + lv('bombs') + (G.S.ring - 1) * 2; return Math.min(5, Math.floor(s / 6)); }
export function spawnEnemy(k, ang, extra) {
  const T = ET[k], th = threat(), R = RINGS[G.S.ring] + 8;
  let hp = T.hp * th.hp; if (k === 'king') hp = T.hp * (1 + 3 * progress());
  const e = { k, T, x: Math.cos(ang) * R, z: Math.sin(ang) * R, hp, max: hp, spd: T.spd * rand(0.9, 1.1), dmg: T.dmg * th.dmg, sz: T.sz, r: T.sz * 0.9,
    air: !!T.air, face: ang + Math.PI, tgt: null, retT: 0, acd: rand(0.3, 1), slowT: 0, slowA: 0, burnT: 0, burn: 0, hitT: 0, anim: rand(0, 6), dead: false, healT: 2, raid: false };
  Object.assign(e, extra || {});
  if (!(T.air || T.nest || T.golden || T.bomb || T.split || k === 'ram' || k === 'catapult' || k === 'king')) { const ct = carrotArms(); e.wt = Math.max(0, ct - (!T.boss && Math.random() < 0.4 ? 1 : 0)); e.dmg *= 1 + 0.12 * e.wt; }
  if (e.rboost) { const m = G.raid && G.raid.blood ? 1.35 : 1; e.hp = e.max = e.hp * 1.25 * m; e.dmg *= 1.5 * m; e.blood = G.raid && G.raid.blood; }
  if (T.nest) { e.hp = e.max = T.hp * th.hp * (1 + 0.4 * (G.S.ring - 1)); e.spawnT = 2; }
  G.enemies.push(e); return e;
}
/* ---------------- combat ---------------- */
export function damage(e, amt, magic, src) {
  if (e.dead) return;
  if (e.T.armor && !magic) amt *= 1 - e.T.armor;
  let crit = false; if (src === 'hero' && Math.random() < (G.B.crit || 0) / 100) { crit = true; amt *= 1 + (G.B.critD || 50) / 100; }
  e.hp -= amt; e.hitT = 0.12;
  if (src === 'hero' && (crit || Math.random() < 0.2)) emit('dmg', { x: e.x, z: e.z, y: e.sz * 2.4 + (e.air ? 4 : 0), v: Math.round(amt), crit });
  if (e.hp <= 0) kill(e);
}
export function comboMul() { return 1 + Math.min(G.combo.n, 150) * 0.02; }
export function comboCoinMul() { return 1 + Math.min(G.combo.n, 100) * 0.004; }
function kill(e) {
  e.dead = true; const S = G.S; S.st.kills++; S.st.kt[e.k] = (S.st.kt[e.k] || 0) + 1;
  G.combo.n++; G.combo.t = 2.6; if (G.combo.n > S.st.bestCombo) S.st.bestCombo = G.combo.n;
  if ([10, 25, 50, 100, 200, 300, 500].includes(G.combo.n)) { emit('combo', { n: G.combo.n }); S.coins += Math.round(earnRate() * G.combo.n * 0.25); }
  addXP((e.T.coin * 2 + 2) * (1 + 0.5 * (S.ring - 1)) * comboMul());
  if (G.B.vamp && !G.hero.dead) G.hero.hp = Math.min(heroStats().maxhp, G.hero.hp + heroStats().maxhp * G.B.vamp / 100);
  const lootCh = e.T.boss ? 1 : 0.012 * (1 + (G.B.luck || 0) / 100);
  if (Math.random() < lootCh) { const r = rollRarity(e.k === 'king' ? 4 : e.T.boss ? 3 : 0, G.B.luck || 0); G.loot.push({ it: makeItem(r), x: e.x, z: e.z, t: 0 }); if (e.T.boss) G.loot.push({ it: makeItem(rollRarity(2, G.B.luck || 0)), x: e.x + 2, z: e.z + 1, t: 0 }); }
  const th = threat(); let val = e.T.coin * Math.pow(th.hp, 0.35) * (1 + 0.1 * perk('gold')) * (1 + (G.B.coin || 0) / 100) * comboCoinMul(); if (e.k === 'king') val = e.T.coin;
  val = Math.max(1, Math.round(val));
  if (e.loot) { val += Math.round(e.loot); emit('toast', { text: '💰 Got back ' + Math.round(e.loot) + ' stolen coins!' }); }
  const pieces = Math.min(e.T.boss ? 24 : val > 30 ? 4 : val > 6 ? 3 : val > 2 ? 2 : 1, val);
  for (let i = 0; i < pieces; i++) { const a = Math.random() * 6.28, s = rand(3, 9); G.drops.push({ x: e.x, z: e.z, y: 1 + (e.air ? 4 : 0), vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: rand(6, 11), v: Math.floor(val / pieces) + (i < val % pieces ? 1 : 0), t: 0 }); }
  emit('kill', { x: e.x, z: e.z, y: e.air ? 4 : 0, sz: e.sz, col: e.col || e.T.col, boss: !!e.T.boss, face: e.face });
  if (e.T.boss) { S.st.bosses++; S.gems += e.k === 'king' ? 300 : 20; spawnChest(e.x, e.z, true);
    if (e.k === 'king') { S.kingBeaten = true; G.kingActive = false; emit('victory', {}); emit('checkpoint', { auto: true }); } else emit('banner', { icon: '💀', title: 'Boss defeated!', sub: '+20 💎 and a golden chest' }); }
  if (e.T.golden) { S.gems += 12; S.st.golden = (S.st.golden || 0) + 1; emit('banner', { icon: '🥕', title: 'Golden Carrot caught!', sub: '+12 💎 and a pile of gold', small: true }); }
  if (e.T.nest) { S.gems += 6; S.st.nests = (S.st.nests || 0) + 1; spawnChest(e.x, e.z, Math.random() < 0.4); emit('banner', { icon: '🕳️', title: 'Carrot nest destroyed!', sub: '+6 💎 and a chest', small: true }); }
  if (e.k === 'bounty') { S.gems += 15; S.st.bounties = (S.st.bounties || 0) + 1; emit('banner', { icon: '🎯', title: 'Bounty collected!', sub: '+15 💎', small: true }); }
  if (e.T.split) for (let i = 0; i < 3; i++) spawnEnemy('runner', 0, { x: e.x + rand(-2, 2), z: e.z + rand(-2, 2), raid: e.raid, wild: e.wild, home: e.home, hp: ET.runner.hp * threat().hp * 1.4, max: ET.runner.hp * threat().hp * 1.4 });
  if (e.T.bomb) explodeBomb(e);
}
function explodeBomb(e) {
  emit('explode', { x: e.x, z: e.z, r: 6, col: 0xff7a2a });
  const r2 = 36; const h = G.hero;
  if (!h.dead && d2(h.x, h.z, e.x, e.z) < r2) hurtHero(e.dmg);
  for (const s of G.soldiers) if (!s.dead && d2(s.x, s.z, e.x, e.z) < r2) hurtSoldier(s, e.dmg);
  if (d2(0, 0, e.x, e.z) < (11 + 4) ** 2) hurtCastle(e.dmg);
  if (G.def && DF.fenceUp()) for (const sg of G.def.segs) if (!sg.dead && d2(sg.x, sg.z, e.x, e.z) < 80) DF.hitSeg(sg, e.dmg * 2.5);
  hitStructsAt(e.x, e.z, 8, e.dmg * 2.5);
}
function hitStructsAt(x, z, r, dmg) {
  for (const p of G.pads) if ((p.kind === 'tower' || p.kind === 'mine') && p.l && !p.down && d2(p.x, p.z, x, z) < r * r) DF.hitStru(p, dmg);
  if (G.def) for (const h of G.def.huts) if (!h.down && d2(h.x, h.z, x, z) < r * r) DF.hitStru(h, dmg);
}
/* ---------------- lives: 3 hero deaths or 3 castle falls ends the kingdom ---------------- */
function lives() { const S = G.S; if (!S.lives) S.lives = { hero: LIVES, castle: LIVES }; return S.lives; }
export function livesInfo() { return lives(); }
export function continueCost() { return CONTINUE_GEMS * G.S.ring; }
function gameOver(why) { G.over = true; G.overWhy = why; emit('gameOver', { why }); }
export function continueGame(free) {
  const c = continueCost(); if (!free && G.S.gems < c) return false; if (!free) G.S.gems -= c;
  G.S.lives = { hero: LIVES, castle: LIVES }; G.over = false; G.S.continues = (G.S.continues || 0) + 1;
  const h = G.hero, hs = heroStats(); h.dead = false; h.hp = hs.maxhp; h.x = 0; h.z = 14; h.inv = 3;
  G.castle.hp = castleStats().maxhp; DF.castleLastStand(); emit('continued', {}); return true;
}
// carrots that get past the inner wall raid the treasury: up to 20% of your coins per raid. Kill them to get it back.
function stealCoins(e) {
  const S = G.S; if (G.dungeon) return; if (!G.theft || G.time - G.theft.t > 240) G.theft = { t: G.time, cap: S.coins * 0.2, got: 0 };
  const T = G.theft, amt = Math.min(T.cap - T.got, Math.max(1, S.coins * 0.004 * (e.T.boss ? 5 : 1))); if (amt < 1) return;
  S.coins -= amt; T.got += amt; e.loot = (e.loot || 0) + amt; S.st.stolen = (S.st.stolen || 0) + amt;
  if (G.time - (G.theftWarnT || -99) > 15) { G.theftWarnT = G.time; emit('banner', { icon: '💰', title: 'THIEVES IN THE CASTLE!', sub: 'Carrots broke through and are stealing your gold. Kill them to win it back!', small: true }); emit('alarm', { x: 0, z: 0 }); }
  emit('steal', { x: e.x, z: e.z, v: amt });
}
function hurtHero(d) { const h = G.hero, hs = heroStats(); if (h.dead || h.inv > 0) return; h.hp -= d * (1 - hs.armor); h.hurtT = 0; emit('heroHurt', {}); if (h.hp <= 0) { h.hp = 0; h.dead = true; h.respT = 4; if (G.dungeon) { emit('heroDown', { left: lives().hero }); return; } const L = lives(); L.hero--; G.lostHero = true; emit('heroDown', { left: L.hero }); if (L.hero <= 0) gameOver('hero'); } }
function hurtSoldier(s, d) { s.hp -= d; if (s.hp <= 0) { s.dead = true; s.respT = 9; emit('soldierDown', { x: s.x, z: s.z }); } }
function hurtCastle(d) { const c = G.castle; if (c.fallT > 0) return; c.hp -= d; c.hurtT = 0; emit('castleHurt', {}); if (c.hp <= 0 && !G.over) { c.hp = 0; const L = lives(); L.castle--; G.lostCastle = true; c.fallT = 2; DF.castleLastStand(); c.hp = castleStats().maxhp * 0.6; emit('castleFall', { left: L.castle }); if (L.castle <= 0) gameOver('castle'); } }

function heroFire(dt) {
  const h = G.hero; if (h.dead) return;
  const W = weapon(); h.cd -= dt;
  const manual = G.S.set.manualAim && (G.aimStick.x || G.aimStick.z);
  const tg = manual ? (nearest(h.x, h.z, W.range) || { x: h.x + G.aimStick.x, z: h.z + G.aimStick.z }) : nearest(h.x, h.z, W.range);
  if (manual) { h.aim = Math.atan2(G.aimStick.z, G.aimStick.x); }
  else if (tg) { const lead = Math.hypot(tg.x - h.x, tg.z - h.z) / (W.spd || 999); h.aim = Math.atan2((tg.z + (tg.vz || 0) * lead) - h.z, (tg.x + (tg.vx || 0) * lead) - h.x); }
  else { if (h.cd < 0) h.cd = 0; return; }
  let guard = 0;
  while (h.cd <= 0 && guard++ < 4) {
    h.cd += 1 / W.rate;
    const y = 2.6, a = h.aim;
    if (W.k === 'laser') { laserBeam(h.x, h.z, a, W.range, W.dmg, 'hero'); emit('beam', { x1: h.x, z1: h.z, y, a, len: W.range, col: 0x7af0ff, w: 0.35 }); emit('shoot', { k: 'laser' }); continue; }
    const n = (W.pellets || 1) + (G.B.multi || 0);
    for (let i = 0; i < n; i++) {
      const aa = a + (n > 1 ? (i - (n - 1) / 2) * 0.08 + rand(-0.03, 0.03) : (W.k === 'bullet' && W.rate > 4 ? rand(-0.05, 0.05) : 0));
      G.proj.push({ k: W.k, src: 'hero', x: h.x + Math.cos(aa) * 1.5, z: h.z + Math.sin(aa) * 1.5, y, vx: Math.cos(aa) * W.spd, vz: Math.sin(aa) * W.spd, vy: 0,
        dmg: W.dmg, pierce: W.pierce || 0, hit: [], life: W.range / W.spd + 0.05, splash: W.splash || 0, tg: W.k === 'rocket' ? tg : null, spd: W.spd });
    }
    emit('shoot', { k: W.k, x: h.x, z: h.z, a });
  }
}
function laserBeam(x, z, a, len, dmg, src) {
  const ex = x + Math.cos(a) * len, ez = z + Math.sin(a) * len, dx = ex - x, dz = ez - z, L2 = dx * dx + dz * dz;
  const mx = (x + ex) / 2, mz = (z + ez) / 2;
  query(mx, mz, len / 2 + 3, e => { let t = ((e.x - x) * dx + (e.z - z) * dz) / L2; if (t < 0 || t > 1) return; const px = x + dx * t, pz = z + dz * t; if (d2(px, pz, e.x, e.z) < (e.r + 0.8) ** 2) damage(e, dmg, true, src); });
}
// riding into a wall: ground mounts leap over it automatically, flying mounts simply fly above
function vaultWalls(ox, oz) {
  const h = G.hero; if (G.dungeon || !G.def || !DF.fenceUp() || h.vaultT > 0) return;
  if ((MOUNTS[G.S.mount || 'horse'] || {}).fly) return;
  const r0 = Math.hypot(ox, oz), r1 = Math.hypot(h.x, h.z);
  for (const L of G.def.layers) { const band = L.th * 0.5 + 2.2;
    const into = (r0 > L.R + band && r1 <= L.R + band) || (r0 < L.R - band && r1 >= L.R - band); if (!into) continue;
    const a = Math.atan2(h.z, h.x), s = L.segs[((Math.round(a / L.A) % L.n) + L.n) % L.n]; if (s.dead || s.gate) continue;
    h.vaultT = h.vaultMax = 0.55; h.vaultH = 3 + 4.2 * L.sc; h.inv = Math.max(h.inv || 0, 0.6); emit('vault', { x: h.x, z: h.z }); return; }
}
// recall horn: blow it to ride back to the castle in an instant
export function useHorn() {
  const h = G.hero; if (h.dead || G.over || G.dungeon || (G.hornCd || 0) > 0) return false;
  G.hornCd = 75; emit('hornOut', { x: h.x, z: h.z }); h.x = 0; h.z = 14; h.inv = 1.5; for (const s of G.soldiers) { s.x = rand(-4, 4); s.z = 12 + rand(0, 4); } emit('hornIn', {}); return true;
}
export function useStorm() {
  if (G.stormCd > 0 || G.hero.dead || G.over) return false;
  const st = stormStats(); G.stormCd = st.cd; const h = G.hero;
  const near = []; query(h.x, h.z, 30, e => { near.push(e); });
  for (let i = 0; i < st.n; i++) {
    let x, z; if (near.length && Math.random() < 0.8) { const e = near[Math.floor(Math.random() * near.length)]; x = e.x + rand(-1.5, 1.5); z = e.z + rand(-1.5, 1.5); }
    else { const a = rand(0, 6.28), r = rand(0, 22); x = h.x + Math.cos(a) * r; z = h.z + Math.sin(a) * r; }
    G.proj.push({ k: 'storm', src: 'hero', x, z, y: rand(28, 40), vx: 0, vz: 0, vy: -55, delay: rand(0, 0.8), dmg: st.dmg, splash: 3.2, life: 4, hit: [] });
  }
  emit('storm', { x: h.x, z: h.z }); return true;
}

function towerFire(p, dt) {
  const T = TT[p.tt], st = towerStats(p); p.cd -= dt;
  if (p.retT === undefined || (p.retT -= dt) <= 0 || !p.tgt || p.tgt.dead) { p.retT = 0.2; p.tgt = mostDangerous(p.x, p.z, st.range, !!T.air); }
  const tg = p.tgt; if (!tg || tg.dead || d2(p.x, p.z, tg.x, tg.z) > st.range * st.range) { p.tgt = null; return; }
  p.ang = Math.atan2(tg.z - p.z, tg.x - p.x);
  if (p.cd > 0) return; p.cd += 1 / st.rate; if (p.cd < 0) p.cd = 0;
  const top = 7 + p.l * 0.25; const ty = tg.air ? 5 : tg.sz;
  p.fire = 0.15;
  switch (p.tt) {
    case 'archer': G.proj.push({ k: 'tarrow', x: p.x, z: p.z, y: top, tg, spd: 45, dmg: st.dmg, life: 2 }); if (p.l >= 5) { const t2 = nearest(p.x, p.z, st.range) || tg; G.proj.push({ k: 'tarrow', x: p.x, z: p.z, y: top, tg: t2, spd: 45, dmg: st.dmg * 0.7, life: 2 }); } break;
    case 'cannon': { const t = Math.hypot(tg.x - p.x, tg.z - p.z) / 30; G.proj.push({ k: 'shell', x: p.x, z: p.z, y: top, sx: p.x, sz: p.z, tx: tg.x + (tg.vx || 0) * t, tz: tg.z + (tg.vz || 0) * t, T: t, t: 0, h: 3, dmg: st.dmg, splash: T.splash * (1 + 0.05 * p.l), life: 5 }); emit('shoot', { k: 'cannon', x: p.x, z: p.z }); break; }
    case 'mortar': { const t = Math.hypot(tg.x - p.x, tg.z - p.z) / 18; G.proj.push({ k: 'shell', big: true, x: p.x, z: p.z, y: top, sx: p.x, sz: p.z, tx: tg.x + (tg.vx || 0) * t, tz: tg.z + (tg.vz || 0) * t, T: t, t: 0, h: 14, dmg: st.dmg, splash: T.splash, life: 6 }); emit('shoot', { k: 'cannon', x: p.x, z: p.z }); break; }
    case 'frost': G.proj.push({ k: 'ice', x: p.x, z: p.z, y: top, tg, spd: 38, dmg: st.dmg, slow: Math.min(0.75, T.slow + 0.025 * p.l), splash: T.splash, life: 2 }); break;
    case 'flame': G.proj.push({ k: 'flame', x: p.x, z: p.z, y: top - 1, tg, spd: 30, dmg: st.dmg, burn: T.burn * (1 + 0.5 * (p.l - 1)) * Math.pow(1.6, p.ring - 1), life: 1.2 }); break;
    case 'tesla': {
      const hit = [tg]; let cur = tg; const n = T.chain + Math.floor(p.l / 3);
      for (let i = 1; i < n; i++) { let nb = null, bd = 12 * 12; query(cur.x, cur.z, 12, e => { if (hit.includes(e)) return; const d = d2(cur.x, cur.z, e.x, e.z); if (d < bd) { bd = d; nb = e; } }); if (!nb) break; hit.push(nb); cur = nb; }
      const pts = [[p.x, top + 1, p.z]]; hit.forEach((e, i) => { pts.push([e.x, e.air ? 5 : e.sz * 1.2, e.z]); damage(e, st.dmg * Math.pow(0.85, i), true); });
      emit('bolt', { pts }); emit('shoot', { k: 'zap' }); break; }
    case 'laser': laserBeam(p.x, p.z, p.ang, st.range, st.dmg, 'tower'); emit('beam', { x1: p.x, z1: p.z, y: top + 0.5, a: p.ang, len: st.range, col: 0xff4ab8, w: 0.3 }); break;
    case 'missile': for (let i = 0; i < T.multi; i++) { const t2 = i === 0 ? tg : (nearest(p.x + rand(-8, 8), p.z + rand(-8, 8), st.range) || tg); G.proj.push({ k: 'missile', x: p.x + rand(-1, 1), z: p.z + rand(-1, 1), y: top, vx: rand(-6, 6), vz: rand(-6, 6), vy: 18, tg: t2, spd: 34, dmg: st.dmg, splash: T.splash, life: 4, hit: [] }); } emit('shoot', { k: 'rocket', x: p.x, z: p.z }); break;
  }
}
function splashAt(x, z, r, dmg, airToo, magic) { query(x, z, r + 3, e => { if (e.air && !airToo) return; if (d2(x, z, e.x, e.z) < (r + e.r) ** 2) damage(e, dmg, magic); }); emit('explode', { x, z, r, col: 0xffa04a }); }

function updateProjectiles(dt) {
  for (const pr of G.proj) {
    pr.life -= dt; if (pr.life <= 0) { pr.done = true; continue; }
    switch (pr.k) {
      case 'arrow': case 'bolt': case 'bullet': case 'pellet': {
        pr.x += pr.vx * dt; pr.z += pr.vz * dt;
        query(pr.x, pr.z, 4, e => { if (pr.hit.includes(e)) return; if (d2(pr.x, pr.z, e.x, e.z) < (e.r + 0.6) ** 2) { pr.hit.push(e); damage(e, pr.dmg, false, 'hero'); emit('hit', { x: pr.x, z: pr.z, y: e.air ? 5 : e.sz, col: 0xfff0b0 }); if (pr.hit.length > pr.pierce) { pr.done = true; return true; } } });
        break; }
      case 'rocket': case 'missile': {
        if (pr.tg && !pr.tg.dead) { const dx = pr.tg.x - pr.x, dz = pr.tg.z - pr.z, dy = (pr.tg.air ? 5 : 1) - pr.y, d = Math.hypot(dx, dz, dy) || 1; const s = pr.spd || 40;
          const k = Math.min(1, dt * (pr.k === 'missile' ? 4 : 8)); pr.vx += (dx / d * s - pr.vx) * k; pr.vz += (dz / d * s - pr.vz) * k; pr.vy += (dy / d * s - pr.vy) * k; }
        else if (pr.k === 'missile') pr.vy -= 30 * dt;
        pr.x += pr.vx * dt; pr.z += pr.vz * dt; pr.y += (pr.vy || 0) * dt;
        let boom = pr.y <= 0.3; if (!boom) query(pr.x, pr.z, 4, e => { if (d2(pr.x, pr.z, e.x, e.z) < (e.r + 0.8) ** 2) { boom = true; return true; } });
        if (boom) { pr.done = true; splashAt(pr.x, pr.z, pr.splash, pr.dmg, true, false); }
        break; }
      case 'tarrow': case 'ice': case 'flame': {
        const tg = pr.tg; if (!tg || tg.dead) { pr.done = true; break; }
        const ty = tg.air ? 5 : tg.sz * 1.1, dx = tg.x - pr.x, dz = tg.z - pr.z, dy = ty - pr.y, d = Math.hypot(dx, dy, dz);
        const st = pr.spd * dt; if (d <= st + tg.r * 0.5) { pr.done = true;
          if (pr.k === 'tarrow') damage(tg, pr.dmg, false);
          else if (pr.k === 'ice') { query(tg.x, tg.z, pr.splash + 3, e => { if (d2(tg.x, tg.z, e.x, e.z) < (pr.splash + e.r) ** 2) { damage(e, pr.dmg, true); e.slowT = 2.2; e.slowA = Math.max(e.slowA, pr.slow); } }); emit('frost', { x: tg.x, z: tg.z, r: pr.splash }); }
          else { damage(tg, pr.dmg, true); tg.burnT = 3; tg.burn = Math.max(tg.burn, pr.burn); }
        } else { pr.vx = dx / d * pr.spd; pr.vy = dy / d * pr.spd; pr.vz = dz / d * pr.spd; pr.x += pr.vx * dt; pr.y += pr.vy * dt; pr.z += pr.vz * dt; }
        break; }
      case 'shell': {
        pr.t += dt; const f = Math.min(1, pr.t / pr.T); pr.x = pr.sx + (pr.tx - pr.sx) * f; pr.z = pr.sz + (pr.tz - pr.sz) * f; pr.y = 7 * (1 - f) + Math.sin(f * Math.PI) * pr.h;
        if (f >= 1) { pr.done = true; splashAt(pr.tx, pr.tz, pr.splash, pr.dmg, false, false); if (pr.fire) { query(pr.tx, pr.tz, pr.splash + 2, e => { e.burnT = 4; e.burn = Math.max(e.burn || 0, pr.dmg * 0.15); }); emit('explode', { x: pr.tx, z: pr.tz, r: pr.splash, col: 0xff5a1a }); } }
        break; }
      case 'storm': {
        if (pr.delay > 0) { pr.delay -= dt; break; }
        pr.y += pr.vy * dt; if (pr.y <= 0) { pr.done = true; query(pr.x, pr.z, pr.splash + 3, e => { if (d2(pr.x, pr.z, e.x, e.z) < (pr.splash + e.r) ** 2) damage(e, pr.dmg, true); }); emit('explode', { x: pr.x, z: pr.z, r: pr.splash, col: 0x9fd8ff, small: true }); }
        break; }
      case 'carrow': { // castle arrow
        const tg = pr.tg; if (!tg || tg.dead) { pr.done = true; break; }
        const ty = tg.air ? 5 : tg.sz, dx = tg.x - pr.x, dz = tg.z - pr.z, dy = ty - pr.y, d = Math.hypot(dx, dy, dz); const st = pr.spd * dt;
        if (d <= st + 0.5) { pr.done = true; damage(tg, pr.dmg, false); } else { pr.vx = dx / d * pr.spd; pr.vy = dy / d * pr.spd; pr.vz = dz / d * pr.spd; pr.x += pr.vx * dt; pr.y += pr.vy * dt; pr.z += pr.vz * dt; }
        break; }
      case 'sarrow': { // soldier projectile
        const tg = pr.tg; if (!tg || tg.dead) { pr.done = true; break; }
        const ty = tg.air ? 5 : tg.sz, dx = tg.x - pr.x, dz = tg.z - pr.z, dy = ty - pr.y, d = Math.hypot(dx, dy, dz); const st = pr.spd * dt;
        if (d <= st + 0.5) { pr.done = true; damage(tg, pr.dmg, false); } else { pr.vx = dx / d * pr.spd; pr.vy = dy / d * pr.spd; pr.vz = dz / d * pr.spd; pr.x += pr.vx * dt; pr.y += pr.vy * dt; pr.z += pr.vz * dt; }
        break; }
    }
  }
  G.proj = G.proj.filter(p => !p.done);
  // enemy seeds
  const h = G.hero;
  for (const s of G.eproj) {
    s.life -= dt; s.x += s.vx * dt; s.z += s.vz * dt; if (s.life <= 0) { s.done = true; continue; }
    if (!h.dead && d2(s.x, s.z, h.x, h.z) < 2.2) { s.done = true; hurtHero(s.dmg); continue; }
    for (const so of G.soldiers) if (!so.dead && d2(s.x, s.z, so.x, so.z) < 1.6) { s.done = true; hurtSoldier(so, s.dmg); break; }
    if (!s.done && s.fn && d2(s.x, s.z, s.tx, s.tz) < 2.4) { s.done = true; s.fn(); continue; }
    if (!s.done && !s.fn && s.x * s.x + s.z * s.z < 100) { s.done = true; hurtCastle(s.dmg); }
  }
  G.eproj = G.eproj.filter(s => !s.done);
}

function seedAt(e, tx, tz, dmg, fn) { const a = Math.atan2(tz - e.z, tx - e.x), sp = 22, L = Math.hypot(tx - e.x, tz - e.z); G.eproj.push({ x: e.x, z: e.z, y: 1.6, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, dmg, life: L / sp + 0.3, tx, tz, fn }); }
function updateEnemies(dt) {
  const h = G.hero, segs = G.def ? G.def.segs : null;
  for (const e of G.enemies) {
    if (e.dead) continue;
    if (e.gone) { e.dead = true; continue; }
    e.anim += dt; e.hitT -= dt;
    if (e.emT > 0) { e.emT -= dt; e.vx = e.vz = 0; continue; }                 // burrowing up out of the ground
    if (e.launch) { const Lc = e.launch; Lc.t += dt; e.x += Lc.vx * dt; e.z += Lc.vz * dt; if (Lc.t >= Lc.T) { e.launch = null; e.stunT = Math.max(e.stunT || 0, 0.6); } e.vx = e.vz = 0; continue; }
    if (e.slowT > 0) { e.slowT -= dt; if (e.slowT <= 0) e.slowA = 0; }
    if (e.burnT > 0) { e.burnT -= dt; e.hp -= e.burn * dt; if (e.hp <= 0) { kill(e); continue; } }
    if (e.stunT > 0) { e.stunT -= dt; e.vx = e.vz = 0; continue; }
    if (e.T.boss && bossAI(e, dt)) { e.vx = e.vz = 0; continue; }
    if (e.T.nest) { e.spawnT -= dt; if (e.spawnT <= 0) { e.spawnT = 5; if (d2(e.x, e.z, h.x, h.z) < 70 * 70 && G.enemies.length < 560) { for (let i = 0; i < 2 + Math.floor(G.S.ring / 3); i++) spawnEnemy(pickType(), 0, { x: e.x + rand(-4, 4), z: e.z + rand(-4, 4), wild: true, home: { x: e.x, z: e.z }, hunt: 6, emT: 0.4 }); emit('nestPuff', { x: e.x, z: e.z }); } } e.vx = e.vz = 0; continue; }
    if (e.T.golden || e.k === 'bounty') { const dh = d2(e.x, e.z, h.x, h.z); if (!h.dead && dh < 28 * 28) { const a = Math.atan2(e.z - h.z, e.x - h.x) + Math.sin(e.anim * 2) * 0.6, sp = e.spd * dt; const ox = e.x, oz = e.z; e.x += Math.cos(a) * sp; e.z += Math.sin(a) * sp; const R = RINGS[G.S.ring] - 4, rr = Math.hypot(e.x, e.z); if (rr > R) { e.x *= R / rr; e.z *= R / rr; } e.face = a; e.vx = (e.x - ox) / dt; e.vz = (e.z - oz) / dt; if (e.k === 'bounty' && dh < 9 * 9) { e.acd -= dt; if (e.acd <= 0) { e.acd = 1; hurtHero(e.dmg); } } continue; } }
    if (e.T.heal) { e.healT -= dt; if (e.healT <= 0) { e.healT = 2.4; emit('heal', { x: e.x, z: e.z }); query(e.x, e.z, 9, o => { if (o !== e && d2(o.x, o.z, e.x, e.z) < 81) o.hp = Math.min(o.max, o.hp + o.max * 0.1); }); } }
    // targeting: units nearby first, then defences in the way, then the castle
    e.retT -= dt;
    if (e.retT <= 0) {
      e.retT = 0.35; e.tgt = null; e.stru = null;
      if (!e.air && !e.T.king) {
        const ag = e.T.ranged ? 20 : e.hunt ? 70 : e.wild ? 16 : 8; let bd = ag * ag;
        if (!h.dead && !(e.wild && G.dungeon)) { const d = d2(e.x, e.z, h.x, h.z); if (d < bd) { bd = d; e.tgt = h; } }
        if (!e.hunt) for (const s of G.soldiers) { if (s.dead) continue; const d = d2(e.x, e.z, s.x, s.z); if (d < bd) { bd = d; e.tgt = s; } }
        if (G.giants && !e.wild) for (const g of G.giants) { if (g.dead) continue; const d = d2(e.x, e.z, g.x, g.z); if (d < Math.max(bd, 14 * 14)) { bd = d; e.tgt = g; } }
        if (!e.tgt && !e.wild) e.stru = DF.struNear(e);
        if (e.hunt && !e.tgt) e.hunt = 0;
      }
    }
    let tg = e.tgt; if (tg && tg.dead) { tg = e.tgt = null; }
    if (e.stru && (e.stru.down || !e.stru.l)) e.stru = null;
    if (e.k === 'saboteur' && !tg) { tg = null; }
    if (!tg && G.dungeon && !h.dead) tg = h;
    let tx, tz, reach, mode;
    if (tg) { tx = tg.x; tz = tg.z; reach = e.T.ranged ? e.T.ranged : e.r + 1.3; mode = 1; }
    else if (e.stru) { tx = e.stru.x; tz = e.stru.z; reach = e.T.ranged ? 13 : e.r + 3; mode = 2; }
    else if (e.wild && e.home) { e.wT = (e.wT || 0) - dt; if (e.wT <= 0 || e.wx === undefined) { e.wT = rand(2.5, 5.5); const a = rand(0, 6.28), dd = rand(2, 13); e.wx = e.home.x + Math.cos(a) * dd; e.wz = e.home.z + Math.sin(a) * dd; } tx = e.wx; tz = e.wz; reach = 0.8; mode = 4; }
    else { tx = 0; tz = 0; reach = e.T.ranged ? Math.max(e.T.ranged, 10 + e.r) : 9.5 + e.r; mode = 3; }
    const dx = tx - e.x, dz = tz - e.z, d = Math.hypot(dx, dz) || 1;
    const ox = e.x, oz = e.z; let seg = null;
    if (d > reach) {
      const sp = e.spd * (e.slowT > 0 ? 1 - e.slowA : 1) * (mode === 4 ? 0.45 : 1) * dt;
      let nx = e.x + dx / d * sp, nz = e.z + dz / d * sp;
      if (!e.air && segs) { seg = DF.fenceBlock(e, nx, nz);
        if (seg && mode === 4) { e.wT = 0; nx = e.x; nz = e.z; seg = null; }
        else if (seg) { const br = DF.breachNear(seg);
          if (br) { const cr = Math.hypot(e.x, e.z), ca = Math.atan2(e.z, e.x); let da = br.a - ca; da = Math.atan2(Math.sin(da), Math.cos(da)); const na = ca + Math.sign(da) * Math.min(Math.abs(da), sp / Math.max(cr, 1)); nx = Math.cos(na) * cr; nz = Math.sin(na) * cr; seg = null; }
          else { nx = e.x; nz = e.z; } } }
      e.x = nx; e.z = nz; e.face = Math.atan2(dz, dx);
    }
    if (seg || (d <= reach && mode !== 4)) {
      if (seg) { const out = Math.hypot(e.x, e.z) >= seg.L.R; e.face = out ? Math.atan2(-e.z, -e.x) : Math.atan2(e.z, e.x); } else e.face = Math.atan2(dz, dx);
      e.acd -= dt;
      if (e.acd <= 0) {
        e.acd = e.T.ranged ? 1.6 : 1.0; e.atk = 0.25;
        if (e.T.bomb) { e.hp = 0; kill(e); continue; }
        const sd = e.dmg * (e.T.siege || 1);
        if (seg) { const sg = seg; if (e.T.ranged) seedAt(e, sg.x, sg.z, 0, () => DF.hitSeg(sg, sd)); else DF.hitSeg(sg, sd); }
        else if (mode === 2) { const p = e.stru; if (e.T.ranged) seedAt(e, p.x, p.z, 0, () => DF.hitStru(p, sd)); else DF.hitStru(p, sd); }
        else if (e.T.ranged) { const a = Math.atan2(dz, dx); G.eproj.push({ x: e.x, z: e.z, y: 1.6, vx: Math.cos(a) * 22, vz: Math.sin(a) * 22, dmg: e.dmg, life: 1.4 }); }
        else if (mode === 3) { hurtCastle(e.dmg); stealCoins(e); }
        else if (tg === h) hurtHero(e.dmg);
        else if (tg.giant) DF.hurtGiant(tg, e.dmg * (e.T.siege || 1));
        else hurtSoldier(tg, e.dmg);
      }
    }
    if (e.atk > 0) e.atk -= dt;
    e.vx = (e.x - ox) / dt; e.vz = (e.z - oz) / dt;
  }
  // light separation
  if ((G.frame & 1) === 0) for (const e of G.enemies) { if (e.dead || e.T.boss || e.launch || e.emT > 0) continue; query(e.x, e.z, 3, o => { if (o === e || o.air !== e.air) return; const dx = e.x - o.x, dz = e.z - o.z, d = Math.hypot(dx, dz), m = (e.r + o.r) * 0.85; if (d > 0.01 && d < m) { const push = (m - d) * 0.25; e.x += dx / d * push; e.z += dz / d * push; } }); }
  G.enemies = G.enemies.filter(e => !e.dead);
}

function updateSoldiers(dt) {
  const A = armyInfo(), T = ST[A.tier], h = G.hero, hs = heroStats();
  for (const s of G.soldiers) {
    if (s.dead) { s.respT -= dt; if (s.respT <= 0) { s.dead = false; s.hp = s.max; s.x = rand(-3, 3); s.z = 10; emit('soldierUp', {}); } continue; }
    s.anim += dt; s.cd -= dt; s.retT -= dt;
    if (s.retT <= 0) { s.retT = 0.3; const t = nearest(s.x, s.z, T.range ? T.range : 10); s.tgt = (t && d2(t.x, t.z, h.x, h.z) < 30 * 30) ? t : null; }
    let tx, tz, stop;
    if (s.tgt && !s.tgt.dead) { tx = s.tgt.x; tz = s.tgt.z; stop = T.range ? T.range * 0.9 : s.tgt.r + 1.0; }
    else { s.tgt = null; [tx, tz] = slotPos(s.i); stop = 0.6; }
    const dx = tx - s.x, dz = tz - s.z, d = Math.hypot(dx, dz) || 1;
    s.moving = d > stop;
    if (s.moving) { const sp = hs.spd * (d > 15 ? 1.35 : 1.05) * dt; const m = Math.min(sp, d - stop); s.x += dx / d * m; s.z += dz / d * m; s.face = Math.atan2(dz, dx); }
    else if (s.tgt) { s.face = Math.atan2(dz, dx);
      if (s.cd <= 0) { s.cd = 1 / T.rate; s.atk = 0.2; const dmg = CI.mul('army') * 0.6 * T.dmg * A.mul * Math.pow(1.25, G.S.ring - 1);
        if (T.range) { G.proj.push({ k: 'sarrow', st: A.tier, x: s.x, z: s.z, y: 1.6, tg: s.tgt, spd: 50, dmg, life: 2 }); if (A.tier >= 3) emit('shoot', { k: 'musket', x: s.x, z: s.z }); }
        else { damage(s.tgt, dmg, false); emit('hit', { x: s.tgt.x, z: s.tgt.z, y: 1, col: 0xffffff }); } } }
    else if (!s.moving) s.face = h.face;
    if (s.atk > 0) s.atk -= dt;
  }
}

/* ---------------- pads ---------------- */
function updatePads(dt) {
  const h = G.hero; let cur = null;
  if (!h.dead) for (const p of G.pads) { if (!padVisible(p)) continue; if (d2(p.dx, p.dz, h.x, h.z) < 3.4 * 3.4) { cur = p; break; } }
  if (cur !== G.curPad) { G.curPad = cur; G.padT = 0; }
  if (cur && cur.l < padMax(cur)) {
    G.padT += dt;
    if (G.padT > 0.25) {
      const cost = padCost(cur);
      if (cost === 0) { levelUp(cur); }
      else if (G.S.coins > 0) {
        const rate = Math.max(cost / 1.0, 30), pay = Math.min(rate * dt, G.S.coins, cost - cur.paid);
        G.S.coins -= pay; cur.paid += pay; G.paying = 0.15;
        if (cur.paid >= cost - 0.001) levelUp(cur);
      }
    }
  }
  if (G.paying > 0) G.paying -= dt;
  // towers & mines
  for (const p of G.pads) {
    if (!p.l || !padVisible(p)) continue;
    if (p.kind === 'tower' && !p.down) { towerFire(p, dt); if (p.fire > 0) p.fire -= dt; }
  }
}
export function levelUp(p) {
  const S = G.S, before = p.l; const oldW = p.kind === 'armory' ? weapon().tier : 0; const oldA = p.kind === 'barracks' ? armyInfo().tier : 0;
  p.l++; p.paid = 0; S.st.upgrades++; if (p.kind === 'tower') S.st.towerUps++;
  syncPads(); emit('levelup', { pad: p, before });
  switch (p.kind) {
    case 'expand': S.ring++; S.gems += 25; emit('banner', { icon: '🚩', title: 'New land: ' + BIOMES[S.ring].name, sub: 'New towers, mines and stronger carrots ahead! +25 💎' }); emit('expand', { ring: S.ring }); DF.buildLayers(); emit('checkpoint', { auto: true });
      if (S.ring === 6 || S.ring === 2 || S.ring === 4) {} break;
    case 'king': G.kingActive = true; spawnEnemy('king', -Math.PI / 2, { x: 0, z: -150, bk: 8, bt: 3, emT: 1 }); for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + rand(-0.5, 0.5); spawnEnemy('golem', 0, { x: Math.cos(a) * 160, z: Math.sin(a) * 160, emT: 0.8 }); } emit('banner', { icon: '👑', title: 'The Carrot King awakens!', sub: 'Defeat him to save the kingdom' }); break;
    case 'armory': { const W = weapon(); if (W.tier !== oldW) emit('banner', { icon: W.icon, title: 'NEW WEAPON: ' + W.name + '!', sub: 'Your knight is way stronger now' }); break; }
    case 'barracks': { rebuildArmy(false); const A = armyInfo(); if (before === 0) emit('banner', { icon: '⚔️', title: 'Your army joins you!', sub: 'Soldiers ride with you and fight' }); else if (A.tier !== oldA) emit('banner', { icon: '⚔️', title: 'Army upgraded: ' + ST[A.tier].name + '!', sub: A.count + ' soldiers fight by your side' }); break; }
    case 'smith': { const hs = heroStats(); G.hero.hp = hs.maxhp; break; }
    case 'castle': { const cs = castleStats(); G.castle.hp = cs.maxhp; break; }
    case 'stable': if (p.l === 4 || p.l === 7 || p.l === 10) emit('banner', { icon: '🐎', title: ['', '', '', '', 'White Stallion!', '', '', 'Armored Warhorse!', '', '', 'Golden Unicorn!'][p.l], sub: 'Faster riding, bigger coin magnet' }); break;
    case 'tower': p.down = false; p.reT = 0; p.hp = p.hpMax = DF.towerMax(p); if (before === 0) emit('banner', { icon: TT[p.tt].icon, title: TT[p.tt].name + ' built!', sub: 'Stand on its pad again to upgrade it', small: true }); else if (p.l === 10) emit('banner', { icon: '⭐', title: TT[p.tt].name + ' MAXED!', sub: '', small: true }); break;
    case 'mine': if (before === 0) emit('banner', { icon: '⛏️', title: 'Gold mine opened!', sub: 'Earns coins all the time', small: true }); break;
    case 'fence': if (before === 0) emit('banner', { icon: '🧱', title: 'Palisade built!', sub: 'Carrots must break the walls before they reach the castle' }); else if (p.l === 4) emit('banner', { icon: '🧱', title: 'Stone Walls!', sub: 'Much tougher walls', small: true }); else if (p.l === 7) emit('banner', { icon: '🧱', title: 'Iron Bastion!', sub: 'Spiked walls with iron plates', small: true }); else if (p.l === 10) emit('banner', { icon: '🏯', title: 'Golden Fortress!', sub: 'The strongest walls in the land', small: true });
      for (const sg of G.def.segs) { sg.dead = false; sg.reT = 0; } if (before === 0) DF.buildLayers(); DF.refreshDefense(true); break;
    case 'traps': if (before === 0) emit('banner', { icon: '🪤', title: 'Spring traps armed!', sub: 'Carrots that break in get launched into the sky' }); break;
    case 'bombs': if (before === 0) emit('banner', { icon: '💣', title: 'Bomb field planted!', sub: 'Hidden bombs blow up carrots inside the walls' }); break;
  }
  G.income = totalIncome(); refreshCostMul(); DF.refreshDefense(false);
  if (progress() >= 1 && S.kingBeaten && !S.finished) { S.finished = true; emit('finished', {}); }
}

/* ---------------- drops, chests ---------------- */
export function spawnChest(x, z, gold) {
  const mr = minRemaining().cost;
  let v = Math.max(60, earnRate() * 25); if (gold) v *= 2.5;
  G.chests.push({ x, z, v: Math.round(v * (1 + 0.1 * perk('gold'))), gold: !!gold, t: 0 });
}
function updateDrops(dt) {
  const h = G.hero, mag = heroStats().mag;
  for (const c of G.drops) {
    c.t += dt;
    c.vy -= 30 * dt; c.y += c.vy * dt; if (c.y < 0.4) { c.y = 0.4; c.vy = Math.abs(c.vy) * 0.35; c.vx *= 0.6; c.vz *= 0.6; }
    if (h.dead) { c.x += c.vx * dt; c.z += c.vz * dt; continue; }
    const dx = h.x - c.x, dz = h.z - c.z, d = Math.hypot(dx, dz) || 1;
    if (d < mag) { c.got = true; G.S.coins += c.v; G.S.st.coinsEarned += c.v; if (!c.bonus) G.baseEarned = (G.baseEarned || 0) + c.v; emit('coin', { v: c.v, x: c.x, z: c.z }); continue; }
    if (c.t > 8) { const s = c.t > 8 ? 60 : 40 + (mag - d) * 3; c.vx += dx / d * s * dt * 5; c.vz += dz / d * s * dt * 5; const sp = Math.hypot(c.vx, c.vz), mx = 55; if (sp > mx) { c.vx *= mx / sp; c.vz *= mx / sp; } }
    else { c.vx *= Math.pow(0.05, dt); c.vz *= Math.pow(0.05, dt); }
    c.x += c.vx * dt; c.z += c.vz * dt;
    if (d < 1.8 && c.t > 0.25) { c.got = true; G.S.coins += c.v; G.S.st.coinsEarned += c.v; if (!c.bonus) G.baseEarned = (G.baseEarned || 0) + c.v; emit('coin', { v: c.v }); }
  }
  G.drops = G.drops.filter(c => !c.got);
  G.chestT -= dt * (isNightTod(G.tod) ? 0.25 : 1);
  if (G.chestT <= 0) { G.chestT = rand(45, 75); if (G.chests.length < 3) { const h0 = G.hero; let cx = 0, cz = 0; for (let t = 0; t < 10; t++) { const a = rand(0, 6.28), r = rand(25, 70); cx = h0.x + Math.cos(a) * r; cz = h0.z + Math.sin(a) * r; const R0 = Math.hypot(cx, cz); if (R0 < RINGS[G.S.ring] - 6 && R0 > 20) break; const k = (RINGS[G.S.ring] - 8) / Math.max(1, R0); cx *= k; cz *= k; } spawnChest(cx, cz, Math.random() < 0.15); emit('toast', { text: '🎁 A treasure chest appeared!' }); } }
  for (const c of G.chests) {
    c.t += dt;
    if (!h.dead && d2(c.x, c.z, h.x, h.z) < 3.5 * 3.5) {
      c.done = true; G.S.st.chests++; if (c.gold) G.S.gems += 3;
      if (Math.random() < (c.gold ? 0.85 : 0.3)) G.loot.push({ it: makeItem(rollRarity(c.gold ? 2 : 0, G.B.luck || 0)), x: c.x + 1.5, z: c.z + 1.5, t: 0 });
      const n = Math.min(20, Math.max(4, Math.round(c.v / 15)));
      for (let i = 0; i < n; i++) { const a = rand(0, 6.28), s = rand(3, 9); G.drops.push({ bonus: true, x: c.x, z: c.z, y: 1.5, vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: rand(10, 16), v: Math.floor(c.v / n) + (i < c.v % n ? 1 : 0), t: 0 }); }
      emit('chest', { x: c.x, z: c.z, gold: c.gold, v: c.v });
    }
  }
  G.chests = G.chests.filter(c => !c.done);
  for (const l of G.loot) { l.t += dt; if (!h.dead && l.t > 0.4 && d2(l.x, l.z, h.x, h.z) < mag * mag) { l.done = true; addItem(l.it); } }
  G.loot = G.loot.filter(l => !l.done);
}

/* ---------------- quests ---------------- */
function statVal(t) { const st = G.S.st; if (t.startsWith('kt:')) return st.kt[t.slice(3)] || 0; return st[t] || 0; }
function makeQuest(seed) {
  const S = G.S, r = S.ring, mr = Math.max(80, minRemaining().cost);
  const types = ETYPES.filter(k => ET[k].ring <= r && k !== 'grunt' && ET[k].w > 0);
  const opts = [
    () => ({ t: 'kills', n: 25 + 8 * r, txt: 'Smash {n} carrots' }),
    () => ({ t: 'upgrades', n: 4 + r, txt: 'Upgrade anything {n} times' }),
    () => ({ t: 'towerUps', n: 3 + Math.ceil(r / 2), txt: 'Upgrade towers {n} times' }),
    () => ({ t: 'coinsEarned', n: Math.round(mr * 2.5 / 10) * 10, txt: 'Collect {n} coins' }),
    () => ({ t: 'chests', n: 2, txt: 'Open {n} treasure chests' }),
    () => ({ t: 'raids', n: 1, txt: 'Survive the next night raid' }),
  ];
  if (types.length) opts.push(() => { const k = types[Math.floor(Math.random() * types.length)]; return { t: 'kt:' + k, n: 6 + 2 * r, txt: 'Defeat {n} ' + ET[k].name + 's' }; });
  if (r >= 3) opts.push(() => ({ t: 'bosses', n: 1, txt: 'Defeat a raid boss' }));
  const used = (S.quests || []).map(q => q.t); let q, tries = 0;
  do { q = opts[Math.floor(Math.random() * opts.length)](); tries++; } while (used.includes(q.t) && tries < 20);
  q.base = statVal(q.t); q.txt = q.txt.replace('{n}', q.n.toLocaleString('en'));
  q.coins = Math.round(Math.max(80, earnRate() * 45) / 5) * 5; q.gems = 4 + r;
  return q;
}
export function questProgress(q) { return Math.min(q.n, statVal(q.t) - q.base); }
function updateQuests() {
  const S = G.S;
  S.quests.forEach((q, i) => {
    if (questProgress(q) >= q.n) {
      S.coins += q.coins; S.gems += q.gems; emit('quest', { q });
      S.quests[i] = makeQuest(i);
    }
  });
}

/* ---------------- tutorial ---------------- */
function updateTutorial() {
  const S = G.S;
  if (S.tut === 0 && G.time > 1) { S.tut = 1; emit('tip', { text: 'Drag anywhere to ride your horse. Your knight shoots by himself!' }); }
  else if (S.tut === 1 && G.time > 7) { S.tut = 2; emit('tip', { text: 'Ride onto a glowing pad to build. Follow the bouncing arrow!' }); }
  else if (S.tut === 2 && S.st.upgrades >= 1) { S.tut = 3; emit('tip', { text: 'Carrots drop coins. Smash them and keep building!' }); }
  else if (S.tut === 3 && S.st.upgrades >= 5) { S.tut = 4; emit('tip', { text: 'Tip: the Barracks gives you an army that rides with you.' }); }
  else if (S.tut === 4 && G.raidT < 25 && G.raidT > 20) { S.tut = 5; emit('tip', { text: 'Raids are coming! Build the Palisade, traps and bombs to protect the castle.' }); }
}

/* ---------------- main update ---------------- */
export function update(dt) {
  if (G.over) return;
  G.time += dt; G.S.time += dt; G.frame = (G.frame || 0) + 1;
  if (!G.dungeon) { G.tod = (G.tod + dt * todRate(G.tod)) % 1; G.S.tod = G.tod; }
  if (G.combo.n) { G.combo.t -= dt; if (G.combo.t <= 0) { G.combo.n = 0; } }
  if (G.cryT > 0) G.cryT -= dt;
  for (const k in G.ab) if (G.ab[k] > 0) G.ab[k] -= dt;
  const h = G.hero, hs = heroStats();
  if (h.inv > 0) h.inv -= dt;
  if (h.dashT > 0 || h.jumpT > 0) { moveSpecial(dt); }
  // hero
  if (G.castle.fallT > 0) G.castle.fallT -= dt;
  CI.tickBuffs(dt);
  if (h.dead) { h.respT -= dt; if (h.respT <= 0 && !G.over) { h.dead = false; h.hp = hs.maxhp; h.x = 0; h.z = 14; h.inv = 2; emit('heroUp', {}); } }
  else if (!(h.dashT > 0 || h.jumpT > 0)) {
    let mx = G.joy.x, mz = G.joy.z; const ml = Math.hypot(mx, mz); if (ml > 1) { mx /= ml; mz /= ml; }
    h.moving = ml > 0.1;
    if (h.moving) { const ox = h.x, oz = h.z; h.x += mx * hs.spd * dt; h.z += mz * hs.spd * dt; h.face = Math.atan2(mz, mx); h.anim += dt; vaultWalls(ox, oz); }
    if (!G.dungeon) { const R = RINGS[G.S.ring] - 1.5, hr = Math.hypot(h.x, h.z); if (hr > R) { h.x *= R / hr; h.z *= R / hr; }
    if (hr < 10.5) { const k = 10.5 / Math.max(hr, 0.01); h.x *= k; h.z *= k; } }
    h.hurtT += dt; if (h.hurtT > 4) h.hp = Math.min(hs.maxhp, h.hp + hs.maxhp * 0.06 * dt);
    // the healing fountain in the castle courtyard
    if (Math.hypot(h.x, h.z) < 16) { if (h.hp < hs.maxhp) { h.hp = Math.min(hs.maxhp, h.hp + hs.maxhp * 0.18 * dt); G.healing = 0.3; } for (const s of G.soldiers) if (!s.dead) s.hp = Math.min(s.max, s.hp + s.max * 0.2 * dt); }
  }
  if (G.healing > 0) G.healing -= dt;
  if (h.vaultT > 0) { h.vaultT -= dt; const f = 1 - Math.max(0, h.vaultT) / h.vaultMax; h.vy = Math.sin(f * Math.PI) * h.vaultH; if (h.vaultT <= 0) h.vy = 0; }
  if (G.hornCd > 0) G.hornCd -= dt;
  {
  }
  G.castle.hurtT += dt;
  gridBuild();
  heroFire(dt);
  if (G.stormCd > 0) G.stormCd -= dt;
  // castle defense
  const cs = castleStats(); G.castle.cd -= dt;
  if (G.castle.cd <= 0) { const tg = nearest(0, 0, cs.range); if (tg) { G.castle.cd = 1 / cs.rate; for (const sx of [-6, 6]) G.proj.push({ k: 'carrow', x: sx, z: -2, y: 12, tg, spd: 50, dmg: cs.dmg * (cs.lvl < 5 ? 0.6 : 1), life: 2 }); } }
  castleWeapons(dt, cs);
  if (G.castle.hurtT > 8) G.castle.hp = Math.min(cs.maxhp, G.castle.hp + cs.maxhp * (G.raid ? 0.003 : 0.02) * dt);
  if (!G.dungeon) updatePads(dt);
  updateSoldiers(dt);
  if (!G.dungeon) { DF.updateDirector(dt); DF.updateDefense(dt); }
  updateEnemies(dt);
  updateProjectiles(dt);
  updateDrops(dt);
  updateTele(dt);
  contentUpdate(dt);
  updateDay(dt);
  // mines
  G.mineT += dt; if (G.income > 0) { const g = G.income * dt; G.S.coins += g; G.S.st.coinsEarned += g; G.baseEarned = (G.baseEarned || 0) + g; }
  if (G.mineT > 4) { G.mineT = 0; for (const p of G.pads) if (p.kind === 'mine' && p.l && padVisible(p)) emit('mineTick', { pad: p, v: Math.round(mineRate(p) * 4) }); }
  G.ernT = (G.ernT || 0) + dt; if (G.ernT >= 5) { const e = G.baseEarned - (G.ernLast ?? G.baseEarned); G.ernLast = G.baseEarned; G.S.ern = (G.S.ern || 2) * 0.9 + (e / G.ernT) * 0.1; G.ernT = 0; }
  G.questT += dt; if (G.questT > 0.5) { G.questT = 0; updateQuests(); updateTutorial(); G.guide = minRemaining(); }
}

/* ---------------- shop / codes ---------------- */
export function buyPerk(id) {
  const P = PERKS.find(p => p.id === id), l = perk(id); if (!P || l >= P.max) return false;
  const c = perkCost(l); if (G.S.gems < c) return false;
  G.S.gems -= c; G.S.perks[id] = l + 1; G.income = totalIncome();
  if (id === 'fort') G.castle.hp = castleStats().maxhp;
  if (id === 'army') rebuildArmy(false);
  return true;
}
export function redeem(code) {
  code = (code || '').trim().toLowerCase(); const C = CODES[code];
  if (!C) return { ok: false, msg: 'Unknown code' };
  if (G.S.codes[code]) return { ok: false, msg: 'Code already used on this save' };
  G.S.codes[code] = true; if (C.coins) G.S.coins += C.coins; if (C.gems) G.S.gems += C.gems;
  return { ok: true, msg: C.msg };
}

/* ===================== v3: abilities ===================== */
function heroDps() { const W = weapon(); return W.dmg * W.rate * (W.pellets || 1) * (1 + (G.B.multi || 0) * 0.6); }
const cdMul = () => 1 - (G.B.cdr || 0) / 100;
function moveDir() { const h = G.hero; const l = Math.hypot(G.joy.x, G.joy.z); return l > 0.15 ? Math.atan2(G.joy.z, G.joy.x) : h.face; }
export function abilityCd(k) { return k === 'storm' ? G.stormCd : G.ab[k]; }
export function abilityMax(k) { if (k === 'storm') return stormStats().cd; const sk = G.S.skills || {}; return (ABIL[k].cd - (k === 'charge' ? 0.5 * (sk.chargeM || 0) : 0)) * cdMul(); }
export function useAbility(k) {
  const h = G.hero; if (h.dead || G.over) return false;
  if (k === 'storm') { const ok = useStorm(); if (ok) G.S.st.abil = (G.S.st.abil || 0) + 1; return ok; }
  if (G.ab[k] > 0 || h.dashT > 0 || h.jumpT > 0) return false;
  G.ab[k] = abilityMax(k); G.S.st.abil = (G.S.st.abil || 0) + 1;
  if (k === 'charge') { h.dashT = 0.38; h.dashA = moveDir(); h.face = h.dashA; h.inv = 0.45; h.hitSet = []; emit('charge', {}); }
  else if (k === 'slam') { const a = moveDir(), d = 11; h.jumpT = 0.6; h.jumpMax = 0.6; h.jx0 = h.x; h.jz0 = h.z; h.jx1 = h.x + Math.cos(a) * d; h.jz1 = h.z + Math.sin(a) * d; h.inv = 0.7; h.face = a; emit('jump', {}); }
  else if (k === 'cry') { G.cryT = 8 + (G.B.cryT || 0); const hs = heroStats(); h.hp = Math.min(hs.maxhp, h.hp + hs.maxhp * 0.25); for (const s of G.soldiers) if (!s.dead) s.hp = Math.min(s.max, s.hp + s.max * 0.4); emit('cry', { x: h.x, z: h.z }); }
  return true;
}
function clampHero() { if (G.dungeon) return; const h = G.hero, R = RINGS[G.S.ring] - 1.5, hr = Math.hypot(h.x, h.z); if (hr > R) { h.x *= R / hr; h.z *= R / hr; } if (hr < 10.5) { const k = 10.5 / Math.max(hr, 0.01); h.x *= k; h.z *= k; } }
function moveSpecial(dt) {
  const h = G.hero;
  if (h.dashT > 0) {
    h.dashT -= dt; const sp = 55; h.x += Math.cos(h.dashA) * sp * dt; h.z += Math.sin(h.dashA) * sp * dt; h.anim += dt * 2; h.moving = true; clampHero();
    const dmg = heroDps() * 1.6 * (1 + (G.B.chargeD || 0) / 100);
    query(h.x, h.z, 5, e => { if (h.hitSet.includes(e) || e.air) return; if (d2(h.x, h.z, e.x, e.z) < (3 + e.r) ** 2) { h.hitSet.push(e); damage(e, dmg, false, 'hero'); if (!e.T.boss) { e.x += Math.cos(h.dashA) * 4 + Math.cos(h.dashA + Math.PI / 2) * (Math.random() - 0.5) * 6; e.z += Math.sin(h.dashA) * 4; e.stunT = 0.6; } } });
  } else if (h.jumpT > 0) {
    h.jumpT -= dt; const f = 1 - Math.max(0, h.jumpT) / h.jumpMax; h.x = h.jx0 + (h.jx1 - h.jx0) * f; h.z = h.jz0 + (h.jz1 - h.jz0) * f; h.jy = Math.sin(f * Math.PI) * 7; clampHero();
    if (h.jumpT <= 0) { h.jy = 0; const r = 7.5 * (1 + (G.B.slamD || 0) / 200), dmg = heroDps() * 2.6 * (1 + (G.B.slamD || 0) / 100);
      query(h.x, h.z, r + 3, e => { if (d2(h.x, h.z, e.x, e.z) < (r + e.r) ** 2) { damage(e, dmg, true, 'hero'); if (!e.T.boss) { e.stunT = 1.8; const a = Math.atan2(e.z - h.z, e.x - h.x); e.x += Math.cos(a) * 3; e.z += Math.sin(a) * 3; } else e.stunT = 0.5; } });
      emit('slam', { x: h.x, z: h.z, r }); }
  }
}
/* ===================== v3: boss attacks with telegraphs ===================== */
function bossAI(e, dt) {
  const h = G.hero; const B = BOSSES[e.bk || Math.min(8, G.S.ring)] || BOSSES[1];
  if (e.dashT > 0) { e.dashT -= dt; e.x += Math.cos(e.dashA) * 32 * dt; e.z += Math.sin(e.dashA) * 32 * dt; e.anim += dt * 3;
    if (!h.dead && d2(e.x, e.z, h.x, h.z) < (e.r + 2.5) ** 2 && !e.dashHit) { e.dashHit = true; hurtHero(e.dmg * 1.2); }
    for (const s of G.soldiers) if (!s.dead && d2(e.x, e.z, s.x, s.z) < (e.r + 1.5) ** 2) hurtSoldier(s, e.dmg); return true; }
  if (e.windT > 0) { e.windT -= dt; if (e.windT <= 0 && e.pending) { const p = e.pending; e.pending = null; if (p === 'charge') { e.dashT = 0.9; e.dashHit = false; } if (p === 'fan') { for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2 + e.anim; G.eproj.push({ x: e.x, z: e.z, y: 2, vx: Math.cos(a) * 18, vz: Math.sin(a) * 18, dmg: e.dmg * 0.5, life: 2.2, big: true }); } emit('bossFan', { x: e.x, z: e.z }); } } return true; }
  e.bt = (e.bt === undefined ? 3 : e.bt) - dt;
  if (e.bt > 0) return false;
  const near = !h.dead && d2(e.x, e.z, h.x, h.z) < 40 * 40;
  const list = e.k === 'king' ? ['slam', 'fan', 'summon', 'charge', 'meteor'] : B.atk;
  const a = list[Math.floor(Math.random() * list.length)];
  e.bt = (e.k === 'king' ? 3 : 4.5) + Math.random() * 2;
  if (a === 'slam') { G.tele.push({ k: 'circle', x: e.x, z: e.z, r: 8 + e.r, t: 0, T: 1.3, dmg: e.dmg * 1.4 }); e.windT = 1.3; }
  else if (a === 'summon') { for (let i = 0; i < 5; i++) spawnEnemy('runner', 0, { x: e.x + rand(-4, 4), z: e.z + rand(-4, 4), raid: e.raid }); emit('summon', { x: e.x, z: e.z }); }
  else if (a === 'fan') { e.windT = 0.8; e.pending = 'fan'; G.tele.push({ k: 'circle', x: e.x, z: e.z, r: e.r + 3, t: 0, T: 0.8, dmg: 0 }); }
  else if (a === 'charge' && near) { e.dashA = Math.atan2(h.z - e.z, h.x - e.x); e.face = e.dashA; e.windT = 1.0; e.pending = 'charge'; G.tele.push({ k: 'line', x: e.x, z: e.z, a: e.dashA, len: 30, w: e.r * 2 + 1, t: 0, T: 1.0, dmg: 0 }); }
  else if (a === 'meteor' && near) { for (let i = 0; i < 6; i++) G.tele.push({ k: 'circle', x: h.x + rand(-9, 9), z: h.z + rand(-9, 9), r: 4, t: -i * 0.15, T: 1.4, dmg: e.dmg * 0.9, meteor: true }); }
  else { G.tele.push({ k: 'circle', x: e.x, z: e.z, r: 8 + e.r, t: 0, T: 1.3, dmg: e.dmg * 1.4 }); e.windT = 1.3; }
  return true;
}
function updateTele(dt) {
  const h = G.hero;
  for (const t of G.tele) { t.t += dt; if (t.t < t.T) continue; t.done = true; if (t.k !== 'circle' || !t.dmg) continue;
    if (!h.dead && d2(h.x, h.z, t.x, t.z) < t.r * t.r) hurtHero(t.dmg);
    for (const s of G.soldiers) if (!s.dead && d2(s.x, s.z, t.x, t.z) < t.r * t.r) hurtSoldier(s, t.dmg);
    if (G.def && DF.fenceUp()) for (const sg of G.def.segs) if (!sg.dead && d2(sg.x, sg.z, t.x, t.z) < (t.r + 2) ** 2) DF.hitSeg(sg, t.dmg);
    hitStructsAt(t.x, t.z, t.r + 2, t.dmg);
    emit('explode', { x: t.x, z: t.z, r: t.r, col: t.meteor ? 0xff5a1a : 0xff8a4a }); }
  G.tele = G.tele.filter(t => !t.done);
}
