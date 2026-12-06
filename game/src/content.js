// ===== Release B systems: story, dungeons, treasures, pets, mounts, skins, achievements, prestige, royal pass =====
import { STORY, PETS, MOUNTS, SKINS, TSKINS, ACH, PASS, PASS_TIERS, PASS_XP, PASS_DAYS, PASS_DAILY, PASS_WEEKLY } from './data2.js';
import { RINGS, BOSSES } from './data.js';
import { isNightTod } from './data.js';
import { G, earnRate, spawnEnemy, damage, progress, newSave, heroStats } from './logic.js';
const heroMax = () => heroStats().maxhp;
import { recalcBonus, makeItem, addItem, rollRarity } from './systems.js';

const emit = (t, d) => G.events.push([t, d]);
const rand = (a, b) => a + Math.random() * (b - a);
export const ARENA = { x: 0, z: -1500, r: 28 };

export function ensureState() {
  const S = G.S;
  const def = { pet: null, pets: [], petLv: {}, mount: 'horse', mounts: ['horse'], skin: 'blue', skins: ['blue'], tskin: 'classic', tskins: ['classic'], ach: {}, story: 0, gifted: {}, prestige: 0, crowns: 0, pass: null };
  for (const k in def) if (S[k] === undefined) S[k] = def[k];
  passState();
  G.portal = null; G.portalT = 110; G.dungeon = null; G.treasures = []; G.treasureT = 40; G.petE = { x: G.hero.x + 2, z: G.hero.z + 2, cd: 0, face: 0, anim: 0, atk: 0 };
}
/* ---------- bonuses from pets, mounts, crowns ---------- */
export function contentBonus(B) {
  const S = G.S; if (!S) return;
  if (S.pet && PETS[S.pet]) { const lv = S.petLv[S.pet] || 1; for (const k in PETS[S.pet].st) B[k] = (B[k] || 0) + PETS[S.pet].st[k] * (1 + 0.15 * (lv - 1)); }
  if (S.mount && MOUNTS[S.mount]) for (const k in MOUNTS[S.mount].st) B[k] = (B[k] || 0) + MOUNTS[S.mount].st[k];
  if (S.crowns) { B.coin = (B.coin || 0) + S.crowns * 5; B.dmg = (B.dmg || 0) + S.crowns * 5; B.tdmg = (B.tdmg || 0) + S.crowns * 5; B.army = (B.army || 0) + S.crowns * 5; }
}
/* ---------- story ---------- */
export function currentStory() { return STORY[G.S.story] || null; }
function updateStory() {
  const S = G.S, cur = STORY[S.story]; if (!cur) return;
  if (cur.gift && !S.gifted[S.story]) { S.gifted[S.story] = true; const [k, id] = cur.gift.split(':'); if (k === 'pet' && !S.pets.includes(id)) S.pets.push(id); }
  if (cur.c(G)) { S.gems += cur.r.gems || 0; S.story++; addPassXP(60); emit('storyDone', { m: cur, next: STORY[S.story] || null }); }
}
/* ---------- royal pass: 30-day seasons ---------- */
const DAYMS = 864e5, season = () => Math.floor(Date.now() / (PASS_DAYS * DAYMS));
const dayKey = () => Math.floor(Date.now() / DAYMS), weekKey = () => Math.floor((Date.now() / DAYMS + 3) / 7);
export const seasonNo = () => season() - 690;
export function passState() {
  const S = G.S, s = season();
  if (!S.pass || S.pass.season !== s) S.pass = { season: s, xp: 0, prem: false, cf: [], cp: [], dm: null, wm: null };
  const P = S.pass; if (!P.dm || P.dm.k !== dayKey()) P.dm = { k: dayKey(), list: pickMissions(PASS_DAILY, 3, dayKey()) }; if (!P.wm || P.wm.k !== weekKey()) P.wm = { k: weekKey(), list: pickMissions(PASS_WEEKLY, 4, weekKey() * 7 + 3) };
  return P;
}
function statNow(t) { return (G.S.st && G.S.st[t]) || 0; }
function pickMissions(pool, n, seed) { const r = G.S.ring || 1, opts = pool.filter(m => !m.min || r >= m.min), out = []; let x = seed;
  while (out.length < Math.min(n, opts.length)) { x = (x * 16807 + 11) % 2147483647; const m = opts[x % opts.length]; if (out.some(o => o.t === m.t)) continue; const nn = m.n(r); out.push({ t: m.t, n: nn, xp: m.xp, txt: m.txt.replace('{n}', nn.toLocaleString('en')), base: statNow(m.t), done: false }); }
  return out; }
export function missionProgress(m) { return Math.min(m.n, statNow(m.t) - m.base); }
export function passTier() { return Math.min(PASS_TIERS, Math.floor(passState().xp / PASS_XP)); }
export function passMsLeft() { return (season() + 1) * PASS_DAYS * DAYMS - Date.now(); }
export function passDaysLeft() { return Math.ceil(passMsLeft() / DAYMS); }
export function addPassXP(v) { const P = passState(), before = passTier(); P.xp += Math.round(v * (P.prem ? 1.25 : 1)); if (passTier() > before) emit('passTier', { t: passTier() }); }
export function claimPass(t, prem) {
  const P = passState(), list = prem ? P.cp : P.cf; if (t > passTier() || list.includes(t) || (prem && !P.prem)) return null;
  list.push(t); return grantR((prem ? PASS[t - 1].prem : PASS[t - 1].free));
}
export function claimAllPass() { const P = passState(), got = []; for (let t = 1; t <= passTier(); t++) { const a = claimPass(t, false); if (a) got.push(...a); if (P.prem) { const b = claimPass(t, true); if (b) got.push(...b); } } return got; }
export function passUnclaimed() { const P = passState(), tier = passTier(); let n = 0; for (let t = 1; t <= tier; t++) { if (!P.cf.includes(t)) n++; if (P.prem && !P.cp.includes(t)) n++; } return n; }
function checkMissions() { const P = passState(); for (const m of P.dm.list.concat(P.wm.list)) if (!m.done && missionProgress(m) >= m.n) { m.done = true; addPassXP(m.xp); emit('passMission', { m }); } }
function grantR(R) {
  const S = G.S, got = [];
  if (R.coinMin) { const v = Math.round(earnRate() * 60 * R.coinMin); S.coins += v; got.push('+' + v.toLocaleString('en') + ' 🪙'); }
  if (R.gems) { S.gems += R.gems; got.push('+' + R.gems + ' 💎'); }
  if (R.spins) { S.spin.tokens += R.spins; got.push('+' + R.spins + ' spins'); }
  for (const k of ['item', 'item2']) if (R[k] !== undefined) { const it = makeItem(R[k]); addItem(it); got.push(it.name); }
  if (R.skin && !S.skins.includes(R.skin)) { S.skins.push(R.skin); got.push(SKINS[R.skin].name + ' armor'); }
  if (R.tskin && !S.tskins.includes(R.tskin)) { S.tskins.push(R.tskin); got.push(TSKINS[R.tskin].name + ' towers'); }
  if (R.pet && !S.pets.includes(R.pet)) { S.pets.push(R.pet); got.push(PETS[R.pet].name + ' pet'); }
  if (R.mount && !S.mounts.includes(R.mount)) { S.mounts.push(R.mount); got.push(MOUNTS[R.mount].name + ' mount'); }
  return got;
}
/* ---------- achievements ---------- */
export function achStat(stat) {
  const S = G.S; switch (stat) {
    case 'hlvl': return S.hlvl; case 'ring': return S.ring; case 'prestige': return S.prestige; case 'pets': return S.pets.length; case 'mounts': return S.mounts.length; case 'kingBeaten': return S.kingBeaten ? 1 : 0;
    default: return S.st[stat] || 0; }
}
export const achDone = a => achStat(a.stat) >= a.n;
export function achUnclaimed() { return ACH.filter(a => achDone(a) && !G.S.ach[a.id]).length; }
export function claimAch(id) { const a = ACH.find(x => x.id === id); if (!a || !achDone(a) || G.S.ach[id]) return false; G.S.ach[id] = 1; G.S.gems += a.gems; return true; }
let achSeen = null;
function checkAchNew() { const n = ACH.filter(achDone).length; if (achSeen === null) { achSeen = n; return; } if (n > achSeen) { const a = ACH.filter(achDone)[n - 1]; emit('ach', { a }); achSeen = n; } }
/* ---------- collection: pets, mounts, skins ---------- */
export function buyThing(kind, id) {
  const S = G.S; const T = kind === 'pet' ? PETS : kind === 'mount' ? MOUNTS : kind === 'skin' ? SKINS : TSKINS; const list = kind === 'pet' ? S.pets : kind === 'mount' ? S.mounts : kind === 'skin' ? S.skins : S.tskins;
  if (list.includes(id)) { if (kind === 'pet') S.pet = id; if (kind === 'mount') S.mount = id; if (kind === 'skin') S.skin = id; if (kind === 'tskin') S.tskin = id; recalcBonus(); emit('look', {}); return { ok: true, msg: 'Equipped' }; }
  const c = T[id].cost; if (c < 0) return { ok: false, msg: 'Unlock it in the Royal Pass' };
  if (S.gems < c) return { ok: false, msg: 'Not enough gems' };
  S.gems -= c; list.push(id); return buyThing(kind, id);
}
export const petLvCost = lv => Math.round(40 * Math.pow(lv, 1.6));
export function upgradePet() { const S = G.S; if (!S.pet) return false; const lv = S.petLv[S.pet] || 1; if (lv >= 10) return false; const c = petLvCost(lv); if (S.gems < c) return false; S.gems -= c; S.petLv[S.pet] = lv + 1; recalcBonus(); return true; }
/* ---------- prestige ---------- */
export function canPrestige() { return G.S.kingBeaten || progress() >= 0.85; }
export function crownGain() { return Math.floor(20 * Math.pow(progress(), 2) * (1 + 0.25 * G.S.prestige)) + (G.S.kingBeaten ? 10 : 0); }
export function prestigeSave() {
  const S = G.S, keep = ['gems', 'inv', 'eq', 'hlvl', 'xp', 'sp', 'skills', 'perks', 'pets', 'petLv', 'pet', 'mounts', 'mount', 'skins', 'skin', 'tskins', 'tskin', 'ach', 'story', 'gifted', 'pass', 'codes', 'set', 'st', 'daily', 'spin', 'shop', 'muted', 'tut', 'noAds', 'time'];
  const n = newSave(); for (const k of keep) n[k] = S[k]; n.crowns = S.crowns + crownGain(); n.prestige = S.prestige + 1; n.st = Object.assign({}, S.st); n.st.prestige = n.prestige; n.quests = []; n.coins = 500 * (1 + n.prestige);
  return n;
}
/* ---------- dungeons ---------- */
function startDungeon() {
  const h = G.hero; addPassXP(5);
  G.dungeon = { wave: 0, timer: 150, next: 1.5, saved: { enemies: G.enemies, proj: G.proj, eproj: G.eproj, drops: G.drops, tele: G.tele, loot: G.loot }, back: { x: G.portal.x, z: G.portal.z + 4 }, done: false, endT: 0 };
  G.enemies = []; G.proj = []; G.eproj = []; G.drops = []; G.tele = []; G.loot = []; G.portal = null; G.curPad = null;
  h.x = ARENA.x; h.z = ARENA.z + 18; for (const s of G.soldiers) { s.x = h.x + rand(-4, 4); s.z = h.z + rand(1, 5); }
  emit('dungeonIn', {}); emit('banner', { icon: '🌀', title: 'Dungeon!', sub: 'Defeat 3 waves and the guardian before time runs out', small: true });
}
function endDungeon(win) {
  const D = G.dungeon, h = G.hero, S = G.S;
  if (win) { const coins = Math.round(earnRate() * 90 * (1 + S.ring * 0.1)); S.coins += coins; const gems = 15 + S.ring * 3; S.gems += gems; addItem(makeItem(rollRarity(3, G.B.luck || 0))); S.st.dungeons = (S.st.dungeons || 0) + 1; addPassXP(150); emit('dungeonWin', { coins, gems }); }
  else emit('dungeonFail', {});
  G.enemies = D.saved.enemies; G.proj = D.saved.proj; G.eproj = D.saved.eproj; G.drops = D.saved.drops.concat(win ? G.drops : []); G.tele = D.saved.tele; G.loot = D.saved.loot.concat(G.loot);
  h.dead = false; h.hp = Math.max(h.hp, 1); h.x = D.back.x; h.z = D.back.z; h.respT = 0; for (const s of G.soldiers) { s.x = h.x + rand(-4, 4); s.z = h.z + rand(1, 5); }
  G.dungeon = null; emit('dungeonOut', {});
}
function updateDungeon(dt) {
  const D = G.dungeon, h = G.hero;
  if (h.dead) { endDungeon(false); return; }
  // keep hero in the arena
  const dx = h.x - ARENA.x, dz = h.z - ARENA.z, d = Math.hypot(dx, dz); if (d > ARENA.r - 1.5) { h.x = ARENA.x + dx / d * (ARENA.r - 1.5); h.z = ARENA.z + dz / d * (ARENA.r - 1.5); }
  if (D.done) { D.endT -= dt; if (D.endT <= 0) endDungeon(true); return; }
  D.timer -= dt; if (D.timer <= 0) { endDungeon(false); return; }
  if (G.enemies.length === 0) {
    D.next -= dt;
    if (D.next <= 0) {
      D.wave++; const r = G.S.ring;
      if (D.wave <= 3) { const n = 8 + r * 2 + D.wave * 3; const types = ['grunt', 'runner', 'brute', 'spitter', 'shield', 'bomber'].slice(0, 2 + Math.min(4, Math.floor(r / 2) + D.wave - 1));
        for (let i = 0; i < n; i++) { const a = rand(0, 6.28); const e = spawnEnemy(types[Math.floor(Math.random() * types.length)], 0, { x: ARENA.x + Math.cos(a) * 24, z: ARENA.z + Math.sin(a) * 24 }); e.dmg *= 0.35; }
        healHero(0.35);
        emit('banner', { icon: '⚔️', title: 'Wave ' + D.wave + ' / 3', sub: '', small: true }); }
      else if (D.wave === 4) { const bk = Math.min(8, r); const b = spawnEnemy('boss', 0, { x: ARENA.x, z: ARENA.z - 18, bk, col: BOSSES[bk].col, bt: 2, guardian: true }); b.hp = b.max = b.max * 0.7; b.dmg *= 0.5; healHero(0.5); emit('banner', { icon: '💀', title: 'Dungeon Guardian!', sub: BOSSES[bk].name, small: true }); }
      else { D.done = true; D.endT = 2.5; emit('banner', { icon: '🏆', title: 'Dungeon cleared!', sub: 'Epic loot, gems and coins', small: false }); }
      D.next = 2;
    }
  }
}
function nearHero(a0, a1) { const h = G.hero, lim = RINGS[G.S.ring] - 7; for (let i = 0; i < 12; i++) { const a = rand(0, 6.28), d = rand(a0, a1), x = h.x + Math.cos(a) * d, z = h.z + Math.sin(a) * d, r = Math.hypot(x, z); if (r < lim && r > 22) return [x, z]; } const a = rand(0, 6.28), r = rand(22, Math.max(23, Math.min(lim, 60))); return [Math.cos(a) * r, Math.sin(a) * r]; }
function healHero(f) { const h = G.hero, m = heroMax(); h.hp = Math.min(m, h.hp + m * f); }
/* ---------- treasure ---------- */
function updateTreasure(dt) {
  const h = G.hero; if (!isNightTod(G.tod)) G.treasureT -= dt * 1.4;
  if (G.treasureT <= 0) { G.treasureT = rand(100, 170); if (G.treasures.length < 2) { const p = nearHero(30, 80); G.treasures.push({ x: p[0], z: p[1], dig: 0 }); } }
  for (const t of G.treasures) {
    if (!h.dead && Math.hypot(t.x - h.x, t.z - h.z) < 2.6) { t.dig += dt; if (t.dig >= 1.2) { t.done = true; const S = G.S; const v = Math.round(earnRate() * 45); S.coins += v; S.st.treasures = (S.st.treasures || 0) + 1; let extra = ''; if (Math.random() < 0.35) { S.gems += 10; extra = ' +10 💎'; } if (Math.random() < 0.2) addItem(makeItem(rollRarity(2, G.B.luck || 0))); emit('treasure', { x: t.x, z: t.z, v, extra }); addPassXP(25); } }
    else t.dig = Math.max(0, t.dig - dt);
  }
  G.treasures = G.treasures.filter(t => !t.done);
}
/* ---------- pet AI ---------- */
function updatePet(dt) {
  const S = G.S, P = G.petE, h = G.hero; if (!S.pet) return; const T = PETS[S.pet]; P.anim += dt; P.cd -= dt; if (P.atk > 0) P.atk -= dt;
  let tg = null, bd = 13 * 13; for (const e of G.enemies) { if (e.dead) continue; const d = (e.x - h.x) ** 2 + (e.z - h.z) ** 2; if (d < bd) { bd = d; tg = e; } }
  let tx = h.x - Math.cos(h.face) * 3 + 1.5, tz = h.z - Math.sin(h.face) * 3 + 1.5;
  if (tg && !T.fire) { tx = tg.x; tz = tg.z; }
  const dx = tx - P.x, dz = tz - P.z, d = Math.hypot(dx, dz); P.moving = d > 1.2;
  if (P.moving) { const sp = Math.min(d, (d > 12 ? 30 : 16) * dt); P.x += dx / d * sp; P.z += dz / d * sp; P.face = Math.atan2(dz, dx); }
  if (tg && P.cd <= 0) { const lv = S.petLv[S.pet] || 1, dmg = (G.B ? 1 : 1) * T.dmg * 6 * (1 + 0.25 * (lv - 1)) * (1 + 0.6 * (S.ring - 1)) * (1 + (S.crowns || 0) * 0.05);
    if (T.fire) { P.cd = 0.25; P.face = Math.atan2(tg.z - P.z, tg.x - P.x); G.proj.push({ k: 'flame', x: P.x, z: P.z, y: 3, tg, spd: 32, dmg, burn: dmg, life: 1.2 }); }
    else if (Math.hypot(tg.x - P.x, tg.z - P.z) < tg.r + 1.6) { P.cd = 0.7; P.atk = 0.2; damage(tg, dmg, false); } }
}
/* ---------- portal spawning ---------- */
function updatePortal(dt) {
  if (G.dungeon) return;
  if (G.portal) { G.portal.t -= dt; if (G.portal.t <= 0) { G.portal = null; return; } const h = G.hero; if (!h.dead && !G.raid && Math.hypot(G.portal.x - h.x, G.portal.z - h.z) < 3) startDungeon(); return; }
  if (G.raid || isNightTod(G.tod)) return; G.portalT -= dt * 1.3;
  if (G.portalT <= 0) { G.portalT = rand(180, 260); const p = nearHero(35, 75); G.portal = { x: p[0], z: p[1], t: 100 }; emit('toast', { text: '🌀 A dungeon portal opened! Ride into it for epic loot' }); emit('portal', {}); }
}
/* ---------- per-frame hook (called from logic.update) ---------- */
let evIdx = 0, tick = 0;
export function contentUpdate(dt) {
  if (G.dungeon) updateDungeon(dt); else { updatePortal(dt); updateTreasure(dt); }
  updatePet(dt);
  // pass XP from events
  for (; evIdx < G.events.length; evIdx++) { const [t, d] = G.events[evIdx]; if (t === 'kill') addPassXP(d.boss ? 50 : 1); else if (t === 'quest') addPassXP(60); else if (t === 'raidEnd') addPassXP(d.night ? 200 : 100); }
  tick += dt; if (tick > 0.5) { tick = 0; updateStory(); checkAchNew(); checkMissions(); }
}
export function resetEvIdx() { evIdx = 0; }
