// ===== v5: daytime activities. Nights are for defending, days are for adventures =====
import { RINGS, FENCE_R, isNightTod } from './data.js';
import { G, emit, spawnEnemy, pickType, rand, earnRate } from './logic.js';

const d2 = (ax, az, bx, bz) => (ax - bx) * (ax - bx) + (az - bz) * (az - bz);
const POOL = [
  r => ({ t: 'nests', n: 2, txt: 'Destroy {n} carrot nests', gems: 10 }),
  r => ({ t: 'rescued', n: 2, txt: 'Rescue {n} lost villagers', gems: 10 }),
  r => ({ t: 'bounties', n: 1, txt: 'Hunt down today\'s Bounty Carrot', gems: 12 }),
  r => ({ t: 'kills', n: 120 + 40 * r, txt: 'Smash {n} carrots before night', gems: 8 }),
  r => ({ t: 'chests', n: 3, txt: 'Open {n} treasure chests', gems: 8 }),
  r => ({ t: 'golden', n: 1, txt: 'Catch a Golden Carrot', gems: 10 }),
  r => ({ t: 'treasures', n: 1, txt: 'Dig up a buried treasure', gems: 8 }),
  r => ({ t: 'upgrades', n: 6 + r, txt: 'Build or upgrade {n} times', gems: 8 }),
];
const stat = t => G.S.st[t] || 0;
function makeContracts() {
  const r = G.S.ring, picks = POOL.slice().sort(() => Math.random() - 0.5).slice(0, 3);
  G.S.contracts = { day: G.S.day || 0, list: picks.map(f => { const c = f(r); c.base = stat(c.t); c.txt = c.txt.replace('{n}', c.n); c.coins = Math.round(earnRate() * 90 / 5) * 5; c.done = false; return c; }) };
}
export function contracts() { const S = G.S; if (!S.contracts || S.contracts.day !== (S.day || 0)) makeContracts(); return S.contracts.list; }
export const contractProgress = c => Math.min(c.n, stat(c.t) - c.base);

function spot(minR) {
  const R = RINGS[G.S.ring] - 10;
  for (let i = 0; i < 30; i++) { const a = rand(0, 6.28), r = rand(minR, R), x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (G.pads.some(p => d2(p.x, p.z, x, z) < 14 * 14)) continue; return { x, z }; }
  return { x: 0, z: FENCE_R + 30 };
}
export function initDay() { G.lost = []; G.lostT = 20; G.nestT = 8; G.bountyT = rand(60, 200); G.bountyDay = -1; }
export function updateDay(dt) {
  if (G.dungeon || G.kingActive) return;
  const S = G.S, h = G.hero, night = isNightTod(G.tod);
  // contracts
  for (const c of contracts()) if (!c.done && contractProgress(c) >= c.n) { c.done = true; S.gems += c.gems; S.coins += c.coins; emit('contract', { c }); }
  if (night) return;
  // carrot nests: a few appear across your lands every day
  G.nestT -= dt;
  if (G.nestT <= 0) { G.nestT = 50; const have = G.enemies.filter(e => e.T.nest && !e.dead).length, want = Math.min(6, 2 + Math.floor(S.ring / 2));
    if (have < want) { const p = spot(FENCE_R + 30); spawnEnemy('nest', 0, { x: p.x, z: p.z, nestE: true, emT: 1 }); if (have === 0) emit('toast', { text: '🕳️ Carrot nests popped up in your lands. Destroy them!' }); } }
  // lost villagers waiting for rescue
  G.lostT -= dt;
  if (G.lostT <= 0) { G.lostT = rand(70, 120);
    if (G.lost.length < 2) { const p = spot(FENCE_R + 25); G.lost.push({ x: p.x, z: p.z, t: 0, v: Math.floor(rand(0, 5)) });
      for (let i = 0; i < 4 + S.ring; i++) { const a = rand(0, 6.28), d = rand(5, 10); spawnEnemy(pickType(), 0, { x: p.x + Math.cos(a) * d, z: p.z + Math.sin(a) * d, wild: true, home: { x: p.x, z: p.z }, emT: 0.5 }); }
      emit('toast', { text: '🆘 A villager is lost in the wild! Find them (see the map)' }); } }
  for (const l of G.lost) { l.t += dt; if (!h.dead && d2(l.x, l.z, h.x, h.z) < 4.5 * 4.5) { l.done = true; S.st.rescued = (S.st.rescued || 0) + 1; S.gems += 4; S.coins += Math.round(earnRate() * 30);
    emit('rescue', { x: l.x, z: l.z }); emit('banner', { icon: '🧑‍🌾', title: 'Villager rescued!', sub: '+4 💎. They head home to the city', small: true }); } }
  G.lost = G.lost.filter(l => !l.done);
  // one bounty carrot per day
  if (G.bountyDay !== (S.day || 0)) { G.bountyT -= dt; if (G.bountyT <= 0) { G.bountyDay = S.day || 0; G.bountyT = rand(60, 200); const p = spot(FENCE_R + 40);
    spawnEnemy('bounty', 0, { x: p.x, z: p.z, wild: true, home: { x: p.x, z: p.z }, emT: 1 }); emit('banner', { icon: '🎯', title: 'BOUNTY!', sub: 'A huge Bounty Carrot is loose. Catch it for 15 💎 (marked on the map)', small: true }); } }
}
