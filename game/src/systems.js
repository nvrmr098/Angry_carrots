// ===== Meta systems: gear/loot, skills, daily, spin, shop, offline =====
import { RARITY, SLOTS, AFFIX, SKILLS, DAILY, SPIN, SHOP } from './data.js';
import { G, earnRate } from './logic.js';
import { contentBonus } from './content.js';

const AFX = Object.keys(AFFIX);
const rnd = (a, b) => a + Math.random() * (b - a);
const emit = (t, d) => G.events.push([t, d]);

/* ---------- items ---------- */
export function rollRarity(minR = 0, luck = 0) {
  const w = RARITY.map((r, i) => i < minR ? 0 : r.w * (i >= 2 ? 1 + luck / 100 : 1));
  let t = w.reduce((a, b) => a + b, 0), x = Math.random() * t; for (let i = 0; i < w.length; i++) { x -= w[i]; if (x <= 0) return i; } return 0;
}
let uid = 1;
export function makeItem(rarity, ilvl) {
  const S = SLOTS[Math.floor(Math.random() * SLOTS.length)], R = RARITY[rarity];
  const lvl = Math.max(1, ilvl || G.S.ring);
  const scale = R.mult * (1 + (lvl - 1) * 0.35);
  const keys = AFX.slice().sort(() => Math.random() - 0.5).slice(0, R.affixes);
  const st = {}; for (const k of keys) st[k] = Math.round(AFFIX[k].v * scale * rnd(0.8, 1.2) * 10) / 10;
  const base = S.bases[Math.min(S.bases.length - 1, Math.floor((lvl - 1) / 2.2) + (Math.random() < 0.3 ? 1 : 0))];
  const name = (rarity >= 3 ? ['Mythic', 'Ancient', 'Royal', 'Blazing', 'Storm'][Math.floor(Math.random() * 5)] + ' ' : '') + base + ' ' + AFFIX[keys[0]].suffix;
  return { id: Date.now().toString(36) + (uid++), slot: S.id, r: rarity, lvl, name, st };
}
export function itemScore(it) { if (!it) return 0; let s = 0; for (const k in it.st) s += it.st[k] / AFFIX[k].v; return s; }
export function addItem(it, silent) {
  const S = G.S; S.inv = S.inv || [];
  if (S.inv.length >= 60) { const v = salvageValue(it); S.coins += v; if (!silent) emit('toast', { text: '🎒 Bag full: auto-salvaged ' + it.name }); return; }
  S.inv.push(it); S.st.loot = (S.st.loot || 0) + 1; S.st['loot' + it.r] = (S.st['loot' + it.r] || 0) + 1;
  const cur = S.eq[it.slot] && S.inv.find(x => x.id === S.eq[it.slot]);
  if (S.set.autoEquip !== false && itemScore(it) > itemScore(cur)) { S.eq[it.slot] = it.id; recalcBonus(); if (!silent) emit('equip', { it }); }
  if (!silent) emit('loot', { it });
}
export function equip(id) { const it = G.S.inv.find(x => x.id === id); if (!it) return; G.S.eq[it.slot] = it.id; recalcBonus(); }
export function salvageValue(it) { return Math.round(earnRate() * (10 + 25 * it.r) * (1 + it.r)); }
export function salvage(id) { const S = G.S, i = S.inv.findIndex(x => x.id === id); if (i < 0) return 0; const it = S.inv[i]; if (S.eq[it.slot] === id) delete S.eq[it.slot]; S.inv.splice(i, 1); const v = salvageValue(it); S.coins += v; if (it.r >= 3) S.gems += it.r * 3; recalcBonus(); return v; }
export function salvageJunk() { let n = 0, v = 0; for (const it of G.S.inv.slice()) { if (it.r <= 1 && G.S.eq[it.slot] !== it.id) { v += salvage(it.id); n++; } } return { n, v }; }

/* ---------- bonus aggregation (gear + skills + buffs) ---------- */
export function recalcBonus() {
  const S = G.S, B = { dmg: 0, rate: 0, crit: 5, critD: 50, hp: 0, spd: 0, coin: 0, mag: 0, tdmg: 0, army: 0, xp: 0, cdr: 0, multi: 0, vamp: 0, chargeD: 0, slamD: 0, cryT: 0, luck: 0 };
  for (const slot in S.eq) { const it = (S.inv || []).find(x => x.id === S.eq[slot]); if (it) for (const k in it.st) B[k] = (B[k] || 0) + it.st[k]; }
  for (const sk of SKILLS) { const r = (S.skills || {})[sk.id] || 0; if (r) for (const k in sk.st) B[k] = (B[k] || 0) + sk.st[k] * r; }
  contentBonus(B);
  B.cdr = Math.min(60, B.cdr); B.crit = Math.min(75, B.crit);
  G.B = B; return B;
}
export function gearPower() { let s = 0; for (const slot in G.S.eq) s += itemScore(G.S.inv.find(x => x.id === G.S.eq[slot])); return Math.round(s * 10); }

/* ---------- hero XP & skills ---------- */
export const xpNeed = l => Math.round(60 * Math.pow(l, 1.65));
export function addXP(v) {
  const S = G.S; S.xp += v * (1 + (G.B.xp || 0) / 100);
  let ups = 0; while (S.xp >= xpNeed(S.hlvl)) { S.xp -= xpNeed(S.hlvl); S.hlvl++; S.sp++; ups++; }
  if (ups) { emit('hlevel', { lvl: S.hlvl }); G.hero.hp = Math.max(G.hero.hp, 1); }
}
export function skillRank(id) { return (G.S.skills || {})[id] || 0; }
export function treePoints(tree) { return SKILLS.filter(s => s.tree === tree).reduce((a, s) => a + skillRank(s.id), 0); }
export function canLearn(sk) { return G.S.sp > 0 && skillRank(sk.id) < sk.max && (!sk.req || treePoints(sk.tree) >= sk.req); }
export function learn(id) { const sk = SKILLS.find(s => s.id === id); if (!sk || !canLearn(sk)) return false; G.S.skills[id] = skillRank(id) + 1; G.S.sp--; recalcBonus(); return true; }
export function resetSkills() { let n = 0; for (const k in G.S.skills) n += G.S.skills[k]; G.S.skills = {}; G.S.sp += n; recalcBonus(); }

/* ---------- daily login ---------- */
const dayKey = d => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
export function dailyState() {
  const S = G.S, today = dayKey(new Date()), y = new Date(); y.setDate(y.getDate() - 1);
  const D = S.daily || (S.daily = { last: 0, streak: 0 });
  const claimed = D.last === today; let next = D.streak % 7;
  if (!claimed && D.last !== dayKey(y)) next = 0; // streak broken
  return { claimed, day: claimed ? (D.streak - 1) % 7 : next, today };
}
export function claimDaily() {
  const st = dailyState(); if (st.claimed) return null; const S = G.S, D = S.daily, R = DAILY[st.day];
  D.streak = st.day + 1; D.last = st.today;
  const got = grant(R); return { day: st.day, got };
}
function grant(R) {
  const S = G.S, got = [];
  if (R.coins) { const v = Math.round(earnRate() * 60 * R.coins); S.coins += v; got.push('+' + v + ' 🪙'); }
  if (R.coinMin) { const v = Math.round(earnRate() * 60 * R.coinMin); S.coins += v; got.push('+' + v + ' 🪙'); }
  if (R.gems) { S.gems += R.gems; got.push('+' + R.gems + ' 💎'); }
  if (R.spins) { S.spin.tokens += R.spins; got.push('+' + R.spins + ' spins'); }
  if (R.item !== undefined) { const it = makeItem(R.item); addItem(it); got.push(it.name); }
  if (R.noads) { S.noAds = true; got.push('No ads'); }
  return got;
}

/* ---------- spin wheel ---------- */
export function spinAvailable() { const S = G.S, today = dayKey(new Date()); return S.spin.lastFree !== today || S.spin.tokens > 0; }
export function doSpin() {
  const S = G.S, today = dayKey(new Date()); if (S.spin.lastFree !== today) S.spin.lastFree = today; else if (S.spin.tokens > 0) S.spin.tokens--; else return null;
  const w = SPIN.map(s => s.w || 1), tot = w.reduce((a, b) => a + b, 0); let x = Math.random() * tot, idx = 0; for (let i = 0; i < w.length; i++) { x -= w[i]; if (x <= 0) { idx = i; break; } }
  const s = SPIN[idx]; let got;
  if (s.t === 'coins') { const v = Math.round(earnRate() * 60 * s.m); S.coins += v; got = '+' + v.toLocaleString('en') + ' coins'; }
  else if (s.t === 'gems') { S.gems += s.v; got = '+' + s.v + ' gems'; }
  else if (s.t === 'spins') { S.spin.tokens += s.v; got = '+' + s.v + ' free spins'; }
  else if (s.t === 'buff') { if (!S.buffs) S.buffs = {}; S.buffs.dmg = { v: 0.25, t: 300, icon: '🍗' }; S.buffs.coin = { v: 0.25, t: 300, icon: '🍰' }; got = 'Royal Feast: +25% damage and gold for 5 min'; }
  else if (s.t === 'gems' && s.v >= 150) { got = 'JACKPOT! +' + s.v + ' gems'; }
  else { const it = makeItem(s.v); addItem(it); got = it.name; }
  S.st.spins = (S.st.spins || 0) + 1;
  return { idx, got };
}

/* ---------- shop ---------- */
export function shopDealsReset() { const p = 6 * 3600 * 1000; return p - (Date.now() % p); }
export function shopBuy(id) {
  const S = G.S, it = SHOP.find(x => x.id === id); if (!it) return null;
  S.shop = S.shop || {};
  if (it.once && S.shop[id]) return { ok: false, msg: 'Already owned' };
  if (it.timed) { const win = Math.floor(Date.now() / (6 * 3600 * 1000)); if (S.shop[id] === win) return { ok: false, msg: 'Come back when the deal refreshes' }; S.shop[id] = win; }
  if (it.gemCost) { if (S.gems < it.gemCost) return { ok: false, msg: 'Not enough gems' }; S.gems -= it.gemCost; }
  if (it.once) S.shop[id] = true;
  const got = grant(it); return { ok: true, msg: got.join(', ') };
}

/* ---------- offline earnings ---------- */
export function offlineEarnings() {
  const S = G.S; if (!S.lastSeen) return null; const away = Math.min(12 * 3600, (Date.now() - S.lastSeen) / 1000);
  if (away < 120 || G.income <= 0) return null;
  return { secs: away, coins: Math.round(G.income * away * 0.5) };
}
