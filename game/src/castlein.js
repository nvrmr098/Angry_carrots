// ===== v5.1: visit the castle. A walkable castle courtyard with buildings to fund, people to meet, food to eat and games to play =====
import { G, emit, heroStats, earnRate, rand, recalcIncome } from './logic.js';

export const CIN = { x: 0, z: -2400, hw: 34, hd: 30 };   // centre and half size of the courtyard (far away from the world, like the dungeon arena)
export const CBUILD = [
  { id: 'kitchen',  name: 'Royal Kitchen',  icon: '🍗', x: -20, z: -4,  desc: 'Cook meals that heal and boost you. Better kitchen, better food' },
  { id: 'treasury', name: 'Treasury',       icon: '💰', x: 20,  z: -4,  desc: '+6% gold income per level', k: 'coin', per: 0.06 },
  { id: 'armory',   name: 'Royal Armory',   icon: '⚔️', x: -20, z: 10,  desc: '+5% hero damage per level', k: 'dmg', per: 0.05 },
  { id: 'chapel',   name: 'Chapel',         icon: '⛪', x: 20,  z: 10,  desc: '+8% hero health per level', k: 'hp', per: 0.08 },
  { id: 'yard',     name: 'Training Yard',  icon: '🥋', x: -11, z: 21,  desc: '+6% soldier damage per level', k: 'army', per: 0.06 },
  { id: 'library',  name: 'Library',        icon: '📚', x: 11,  z: 21,  desc: '+8% castle health per level', k: 'castle', per: 0.08 },
  { id: 'garden',   name: 'Royal Garden',   icon: '🌷', x: -24, z: -18, desc: '+2 💎 every dawn per level, and herbs for the kitchen' },
  { id: 'games',    name: 'Games Hall',     icon: '🎪', x: 24,  z: -18, desc: 'Unlocks a new mini game every level' },
];
export const CMAX = 5;
export const FOODS = [
  { id: 'bread',  name: 'Warm Bread',      icon: '🍞', req: 1, s: 15,  heal: 0.4, txt: 'Heals 40%' },
  { id: 'soup',   name: 'Carrot Soup',     icon: '🥣', req: 1, s: 30,  buff: ['spd', 0.15, 240], txt: '+15% speed for 4 min. Sweet revenge' },
  { id: 'roast',  name: 'Roast Chicken',   icon: '🍗', req: 2, s: 60,  heal: 1, buff: ['dmg', 0.15, 240], txt: 'Full heal, +15% damage for 4 min' },
  { id: 'cake',   name: 'Honey Cake',      icon: '🍰', req: 3, s: 90,  buff: ['coin', 0.25, 300], txt: '+25% gold for 5 min' },
  { id: 'chili',  name: 'Dragon Chili',    icon: '🌶️', req: 4, s: 120, buff: ['dmg', 0.35, 180], txt: '+35% damage for 3 min' },
  { id: 'apple',  name: 'Golden Apple',    icon: '🍎', req: 5, s: 200, heal: 1, buff: ['hp', 0.5, 360], txt: '+50% health and full heal for 6 min' },
];
export const NPCS = [
  { name: 'Martha', role: 'Cook', col: 0xe8e0d0, hat: 'chef', g: 'f', hi: ['Morning, Your Majesty! Something smells good, eh?', 'Hungry? My kitchen is always open!'], re: ['Bless you, Majesty! Take a fresh pie.', 'You look thin. Eat something!'] },
  { name: 'Sir Bram', role: 'Guard', col: 0x2f5fcf, hat: 'helm', g: 'm', hi: ['All quiet on the walls, Majesty!', 'The carrots won\'t get past me!'], re: ['Honored, Majesty! I found some coins on patrol.', 'For the crown!'] },
  { name: 'Lady Elin', role: 'Noble', col: 0xa83ac0, hat: 'tiara', g: 'f', hi: ['Your Majesty, what a lovely day for a stroll.', 'The court is buzzing about your victories!'], re: ['Charmed! Please accept a small donation.', 'Do visit my garden party sometime.'] },
  { name: 'Tobin', role: 'Stable boy', col: 0x8a5a2e, hat: 'cap', g: 'm', hi: ['Hi Majesty! Your horse is the fastest!', 'Can I ride with you one day?'], re: ['Wow, the king greeted me! Here, I found this!', 'Best day ever!'] },
  { name: 'Old Wynn', role: 'Bard', col: 0x3aa85a, hat: 'feather', g: 'm', hi: ['♪ Hail the hero, bane of roots! ♪', 'I\'m writing a ballad about you, Majesty!'], re: ['♪ A coin for the song, a song for the king! ♪', 'Inspiring! Simply inspiring.'] },
  { name: 'Greta', role: 'Smith', col: 0x5a4a3a, hat: 'none', g: 'f', hi: ['Need your blade sharpened, Majesty?', 'Steel and fire, Majesty. Steel and fire.'], re: ['Ha! Here, scrap coins from the forge.', 'Come by the armory, I\'ll fix you up.'] },
  { name: 'Brother Ansel', role: 'Monk', col: 0x8a6a4a, hat: 'hood', g: 'm', hi: ['Peace be with you, Majesty.', 'The chapel bells ring for your safety.'], re: ['May the light guide your arrows.', 'A blessing upon you.'] },
  { name: 'Pip', role: 'Child', col: 0xff8a5a, hat: 'none', g: 'f', kid: true, hi: ['The king! The king is here!', 'Are carrots really that angry?'], re: ['Yay! I drew you a picture! And found a coin!', 'When I grow up I\'ll be a knight!'] },
  { name: 'Mira', role: 'Merchant', col: 0xd8a83a, hat: 'scarf', g: 'f', hi: ['Gold makes the kingdom go round, Majesty!', 'Business is booming since you arrived!'], re: ['A pleasure! A little tax refund for you.', 'Let\'s make more gold together!'] },
  { name: 'Hugo', role: 'Gardener', col: 0x5aa83a, hat: 'straw', g: 'm', hi: ['The roses bloom for you, Majesty.', 'Carrots? Not in MY garden!'], re: ['Thank you kindly! Have some fresh herbs.', 'Smell the flowers, Majesty!'] },
  { name: 'Sage Orla', role: 'Librarian', col: 0x2a6ab0, hat: 'wizard', g: 'f', hi: ['The old scrolls speak of a Carrot King...', 'Knowledge is the sharpest weapon, Majesty.'], re: ['Wisdom for wisdom. And a few coins.', 'Read more, fight better!'] },
  { name: 'Dax', role: 'Jester', col: 0xff3a6a, hat: 'jester', g: 'm', hi: ['Why did the carrot cross the road? To ATTACK!', 'Majesty! Want to hear a joke?'], re: ['Hehe! You laughed! Here\'s your reward!', 'What do you call a sad carrot? A blue-root!'] },
];

const S = () => G.S;
export const cin = () => { const s = S(); if (!s.cin) s.cin = {}; return s.cin; };
export const blv = id => (G.S && G.S.cin && G.S.cin[id]) || 0;
export function buildCost(id) { const l = blv(id); if (l >= CMAX) return 0; return Math.max(150, Math.round(earnRate() * 60 * [4, 10, 24, 50, 100][l] / 10) * 10); }
export function upgrade(id) { const c = buildCost(id); if (!c || S().coins < c) return false; S().coins -= c; cin()[id] = blv(id) + 1; S().st.cinUps = (S().st.cinUps || 0) + 1; if (id === 'treasury') recalcIncome(); emit('cinBuild', { id, l: blv(id) }); return true; }
// buffs from food, ticking in game time
export function buffs() { const s = S(); if (!s.buffs) s.buffs = {}; return s.buffs; }
export function tickBuffs(dt) { const b = buffs(); for (const k in b) { b[k].t -= dt; if (b[k].t <= 0) { delete b[k]; emit('buffEnd', { k }); if (k === 'coin') recalcIncome(); } } }
// total multiplier for a stat: castle buildings plus food
export function mul(k) { let m = 1; for (const B of CBUILD) if (B.k === k) m += blv(B.id) * B.per; const b = (S() && S().buffs || {})[k]; if (b) m *= 1 + b.v; return m; }
export function foodCost(f) { return Math.max(40, Math.round(earnRate() * f.s / 5) * 5); }
export function eat(fid) {
  const f = FOODS.find(x => x.id === fid); if (!f || blv('kitchen') < f.req) return 'locked'; const c = foodCost(f); if (S().coins < c) return 'coins';
  S().coins -= c; const h = G.hero, hs = heroStats(); if (f.heal) h.hp = Math.min(hs.maxhp, h.hp + hs.maxhp * f.heal);
  if (f.buff) { const [k, v, t] = f.buff, b = buffs(); if (!b[k] || b[k].v <= v) b[k] = { v, t, icon: f.icon }; else b[k].t = Math.max(b[k].t, t); if (k === 'coin') recalcIncome(); }
  S().st.meals = (S().st.meals || 0) + 1; emit('eat', { f }); return 'ok';
}
/* ---- visiting ---- */
let npcs = [];
export const npcList = () => npcs;
export function enterCastle() {
  const h = G.hero; G.inCastle = true; G.cinBack = { x: h.x, z: h.z }; h.x = CIN.x; h.z = CIN.z + CIN.hd - 4; h.face = -Math.PI / 2; G.joy.x = G.joy.z = 0;
  if (!npcs.length) npcs = NPCS.map((n, i) => ({ ...n, i, x: CIN.x + rand(-16, 16), z: CIN.z + rand(-8, 14), tx: 0, tz: 0, wT: 0, face: 0, moving: false, anim: rand(0, 6), sayT: 0, say: '', hiT: -99, wave: 0 }));
  for (const n of npcs) { n.tx = n.x; n.tz = n.z; }
  emit('cinIn', {});
}
export function exitCastle() { const h = G.hero; G.inCastle = false; h.x = 0; h.z = 18; h.face = Math.PI / 2; G.joy.x = G.joy.z = 0; emit('cinOut', {}); }
const SOLID = [];
function solids() { if (SOLID.length) return SOLID; for (const B of CBUILD) SOLID.push([CIN.x + B.x, CIN.z + B.z, 4.2]); SOLID.push([CIN.x, CIN.z - 2, 3.2]); SOLID.push([CIN.x, CIN.z - CIN.hd + 5, 6]); return SOLID; }
export function nearSpot() {
  const h = G.hero; let best = null, bd = 7.5 * 7.5;
  for (const B of CBUILD) { const d = (h.x - CIN.x - B.x) ** 2 + (h.z - CIN.z - B.z) ** 2; if (d < bd) { bd = d; best = { t: 'b', B }; } }
  if ((h.x - CIN.x) ** 2 + (h.z - (CIN.z - CIN.hd + 7)) ** 2 < 8 * 8) best = { t: 'throne' };
  let nn = null, nd = 5.5 * 5.5; for (const n of npcs) { const d = (h.x - n.x) ** 2 + (h.z - n.z) ** 2; if (d < nd) { nd = d; nn = n; } }
  if (nn && (!best || nd < bd)) best = { t: 'npc', n: nn };
  return best;
}
export function greet(n) {
  const today = new Date().toDateString(), s = S(); if (!s.greets || s.greets.day !== today) s.greets = { day: today, who: {} };
  n.say = n.re[Math.floor(Math.random() * n.re.length)]; n.sayT = 4; n.wave = 1.2; n.face = Math.atan2(G.hero.z - n.z, G.hero.x - n.x);
  let gift = 0; if (!s.greets.who[n.name]) { s.greets.who[n.name] = 1; gift = Math.round(earnRate() * 20); s.coins += gift; s.st.friends = (s.st.friends || 0) + 1; }
  emit('greet', { n, gift }); return gift;
}
let clk = 0;
export function updateCastle(dt) {
  clk += dt;
  const h = G.hero, hs = heroStats(), j = G.joy, L = Math.hypot(j.x, j.z);
  h.moving = L > 0.08; if (h.moving) { const k = Math.min(1, L); h.x += j.x / L * k * hs.spd * 0.55 * dt; h.z += j.z / L * k * hs.spd * 0.55 * dt; h.face = Math.atan2(j.z, j.x); h.anim += dt; }
  h.x = Math.max(CIN.x - CIN.hw + 2, Math.min(CIN.x + CIN.hw - 2, h.x)); h.z = Math.max(CIN.z - CIN.hd + 9, Math.min(CIN.z + CIN.hd - 1.5, h.z));
  for (const [x, z, r] of solids()) { const dx = h.x - x, dz = h.z - z, d = Math.hypot(dx, dz); if (d < r + 1.2 && d > 0.01) { h.x = x + dx / d * (r + 1.2); h.z = z + dz / d * (r + 1.2); } }
  if (h.hp < hs.maxhp) h.hp = Math.min(hs.maxhp, h.hp + hs.maxhp * 0.05 * dt);
  for (const n of npcs) {
    n.anim += dt; if (n.sayT > 0) n.sayT -= dt; if (n.wave > 0) n.wave -= dt;
    const dh = Math.hypot(h.x - n.x, h.z - n.z);
    if (dh < 6.5) { n.moving = false; n.face = Math.atan2(h.z - n.z, h.x - n.x); if (clk - n.hiT > 25 && n.sayT <= 0) { n.hiT = clk; n.say = n.hi[Math.floor(Math.random() * n.hi.length)]; n.sayT = 3.5; n.wave = 1; emit('npcHi', { n }); } continue; }
    n.wT -= dt; if (n.wT <= 0) { n.wT = rand(3, 8); n.tx = CIN.x + rand(-CIN.hw + 6, CIN.hw - 6); n.tz = CIN.z + rand(-CIN.hd + 12, CIN.hd - 4); }
    const dx = n.tx - n.x, dz = n.tz - n.z, d = Math.hypot(dx, dz); n.moving = d > 0.5;
    if (n.moving) { const sp = (n.kid ? 3.2 : 2.2) * dt; n.x += dx / d * sp; n.z += dz / d * sp; n.face = Math.atan2(dz, dx);
      for (const [x, z, r] of solids()) { const ex = n.x - x, ez = n.z - z, e = Math.hypot(ex, ez); if (e < r + 0.8) { n.x = x + ex / e * (r + 0.8); n.z = z + ez / e * (r + 0.8); n.wT = 0; } } }
  }
}
// gems from the royal garden every dawn
export function onDawn() { const g = blv('garden'); if (g) { S().gems += 2 * g; emit('toast', { text: '🌷 The Royal Garden bloomed: +' + 2 * g + ' 💎' }); } }
