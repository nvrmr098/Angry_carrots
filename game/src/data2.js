// ===== Release B data: story, pets, mounts, skins, achievements, royal pass =====
// Story missions told by King Reginald. c(G) returns true when done.
export const STORY = [
  { t: 'Build your first tower', d: "Welcome, brave knight! The angry carrots are coming. Ride onto a glowing pad and build an Archer Tower!", c: G => G.pads.some(p => p.kind === 'tower' && p.l > 0), r: { gems: 10 } },
  { t: 'Smash 25 carrots', d: "Splendid tower! Now show those carrots your bow. Smash 25 of them!", c: G => G.S.st.kills >= 25, r: { gems: 10 } },
  { t: 'Open the Gold Mine', d: "Our treasury is empty. Open the Gold Mine so coins flow in even while you fight.", c: G => G.pads.some(p => p.kind === 'mine' && p.l > 0), r: { gems: 10 } },
  { t: 'Upgrade the Armory', d: "A knight needs a better weapon. Visit the Armory and upgrade your bow.", c: G => G.pads.find(p => p.kind === 'armory').l >= 1, r: { gems: 15 } },
  { t: 'Recruit an army', d: "You can't win this war alone! Build the Barracks and soldiers will ride with you.", c: G => G.pads.find(p => p.kind === 'barracks').l >= 1, r: { gems: 15 } },
  { t: 'Use the Charge ability', d: "Tap the Charge button to trample carrots with your horse. They hate that!", c: G => (G.S.st.abil || 0) >= 1, r: { gems: 10 } },
  { t: 'Survive a night raid', d: "When night falls, the carrots attack in force. Defend the castle until sunrise!", c: G => G.S.st.raids >= 1, r: { gems: 20 } },
  { t: 'Build the Palisade', d: "The carrots keep reaching our castle! Build the Palisade Walls (the 🧱 pad near the keep). Carrots must break the walls before they can touch the castle.", c: G => G.pads.find(p => p.kind === 'fence').l >= 1, r: { gems: 20 } },
  { t: 'Expand to Whispering Woods', d: "Our kingdom must grow. Find the blue flag at the border and expand into the woods.", c: G => G.S.ring >= 2, r: { gems: 25 } },
  { t: 'Arm the castle traps', d: "Walls alone won't hold forever. Build Spring Traps and the Bomb Field inside the walls. Whoever breaks in will fly!", c: G => G.pads.find(p => p.kind === 'traps').l >= 1 && G.pads.find(p => p.kind === 'bombs').l >= 1, r: { gems: 25 } },
  { t: 'Enter a dungeon portal', d: "Strange purple portals appear in our lands. Ride in, defeat the carrots inside and claim their treasure!", c: G => (G.S.st.dungeons || 0) >= 1, r: { gems: 25 } },
  { t: 'Adopt a pet', d: "A little fox has been following you around. Take him! Open Collection and choose him as your pet.", c: G => !!G.S.pet, r: { gems: 20 }, gift: 'pet:fox' },
  { t: 'Reach hero level 10', d: "You grow stronger every day. Reach hero level 10 and spend your skill points.", c: G => G.S.hlvl >= 10, r: { gems: 25 } },
  { t: 'Expand to Golden Fields', d: "The fields beyond the woods feed our people. Win them back!", c: G => G.S.ring >= 3, r: { gems: 30 } },
  { t: 'Dig up a buried treasure', d: "Sparkling spots on the ground hide buried treasure. Stand on one to dig!", c: G => (G.S.st.treasures || 0) >= 1, r: { gems: 20 } },
  { t: 'Find an Epic item', d: "Legends speak of purple-glowing gear. Find an Epic item or better.", c: G => (G.S.st.loot3 || 0) + (G.S.st.loot4 || 0) >= 1, r: { gems: 30 } },
  { t: 'Defeat a land boss', d: "Each land has a terrible boss. Watch the red circles and strike it down!", c: G => G.S.st.bosses >= 1, r: { gems: 30 } },
  { t: 'Expand to Sunscorch Dunes', d: "The desert is hot, and so are the carrots there. Onward!", c: G => G.S.ring >= 4, r: { gems: 35 } },
  { t: 'Clear 3 dungeons', d: "The portals keep coming. Clear three dungeons to seal their power.", c: G => (G.S.st.dungeons || 0) >= 3, r: { gems: 35 } },
  { t: 'Ride a new mount', d: "A horse is fine, but a knight deserves more. Unlock a new mount in Collection.", c: G => (G.S.mounts || []).length >= 2, r: { gems: 40 } },
  { t: 'Expand to Frostpeak Tundra', d: "Bring warm clothes. The frost carrots await.", c: G => G.S.ring >= 5, r: { gems: 40 } },
  { t: 'Reach a 100 combo', d: "Strike so fast the carrots can't count. Reach a 100 combo!", c: G => G.S.st.bestCombo >= 100, r: { gems: 40 } },
  { t: 'Expand to Murkroot Swamp', d: "The swamp stinks of rotten carrots. Clear it!", c: G => G.S.ring >= 6, r: { gems: 45 } },
  { t: 'Defeat 10 bosses', d: "Our people tell stories of your victories. Defeat ten bosses!", c: G => G.S.st.bosses >= 10, r: { gems: 50 } },
  { t: 'Expand to Crystal Caverns', d: "Crystals glow in the caverns. The carrots want them for their king.", c: G => G.S.ring >= 7, r: { gems: 50 } },
  { t: 'Expand to Carrot Volcano', d: "The Carrot King hides in his volcano. We are close now!", c: G => G.S.ring >= 8, r: { gems: 60 } },
  { t: 'Defeat the Carrot King', d: "Sit on his throne pad to summon him. End this war, knight!", c: G => G.S.kingBeaten, r: { gems: 150 } },
  { t: 'Ascend your kingdom', d: "Peace at last! But legends never rest. Ascend the kingdom to rebuild it stronger, with royal Crowns.", c: G => (G.S.prestige || 0) >= 1, r: { gems: 200 } },
];
export const PETS = {
  fox:    { name: 'Fox',          icon: '🦊', cost: 0,    desc: '+30% coin magnet, bites carrots', st: { mag: 30 }, dmg: 1, col: 0xe0702a },
  wolf:   { name: 'Wolf',         icon: '🐺', cost: 300,  desc: '+10% damage, fierce bites', st: { dmg: 10 }, dmg: 2, col: 0x8a8f98 },
  owl:    { name: 'Owl',          icon: '🦉', cost: 600,  desc: '+40% loot luck, flies', st: { luck: 40 }, dmg: 1, col: 0xb08a5a, fly: true },
  cat:    { name: 'Golden Cat',   icon: '🐈', cost: 1000, desc: '+20% coins', st: { coin: 20 }, dmg: 1.5, col: 0xffc83a },
  dragon: { name: 'Baby Dragon',  icon: '🐲', cost: 2500, desc: '+15% damage, breathes fire', st: { dmg: 15 }, dmg: 5, col: 0x3ac05a, fly: true, fire: true },
  phoenix: { name: 'Phoenix Chick', icon: '🐤', cost: -1, desc: 'Royal Pass exclusive. +20% damage, +10% coins, rains fire', st: { dmg: 20, coin: 10 }, dmg: 7, col: 0xff7a1a, fly: true, fire: true, pass: true },
};
export const MOUNTS = {
  horse:   { name: 'Horse',        icon: '🐎', cost: 0,    desc: 'Loyal and fast. Upgrade it at the Stable', st: {} },
  wolf:    { name: 'Dire Wolf',    icon: '🐺', cost: 400,  desc: '+10% speed, +5% crit', st: { spd: 10, crit: 5 } },
  bear:    { name: 'War Bear',     icon: '🐻', cost: 800,  desc: '+40% health, +10% damage', st: { hp: 40, dmg: 10 } },
  griffin: { name: 'Griffin',      icon: '🦅', cost: 2000, desc: 'Flies! +20% speed, +15% damage', st: { spd: 20, dmg: 15 }, fly: true },
  dragon:  { name: 'Dragon',       icon: '🐉', cost: 5000, desc: 'Flies and burns everything! +30% speed, +30% damage', st: { spd: 30, dmg: 30 }, fly: true },
  pegasus: { name: 'Royal Pegasus', icon: '🦄', cost: -1, desc: 'Royal Pass exclusive. Flies! +35% speed, +25% damage', st: { spd: 35, dmg: 25 }, fly: true, pass: true },
  phoenix: { name: 'Phoenix',       icon: '🔥', cost: -1, desc: 'Royal Pass exclusive. Wings of fire! +40% speed, +40% damage, +10% crit', st: { spd: 40, dmg: 40, crit: 10 }, fly: true, pass: true },
};
export const SKINS = {
  blue:    { name: 'Royal Blue',  cost: 0,    body: 0x2f5fcf, cape: 0x16388f },
  crimson: { name: 'Crimson',     cost: 150,  body: 0xc0302a, cape: 0x6a1010 },
  emerald: { name: 'Emerald',     cost: 150,  body: 0x2a9a5a, cape: 0x0f4a2a },
  shadow:  { name: 'Shadow',      cost: 400,  body: 0x2a2a34, cape: 0x6a2aa8 },
  golden:  { name: 'Golden King', cost: 1200, body: 0xe2b33a, cape: 0xffffff },
  pass:    { name: 'Pass Champion', cost: -1, body: 0x4ad0ff, cape: 0xff4ab8, pass: true },
  paladin: { name: 'Shadow Paladin', cost: -1, body: 0x22222e, cape: 0x8a2aff, pass: true },
  inferno: { name: 'Inferno King',  cost: -1, body: 0xc8301a, cape: 0xffb02a, pass: true, golden: true },
};
export const TSKINS = {
  classic: { name: 'Classic',      cost: 0,   roof: null },
  gold:    { name: 'Golden Roofs', cost: 500, roof: 0xe8b83a },
  dark:    { name: 'Dark Fortress',cost: 800, roof: 0x3a2a4a },
  season:  { name: 'Season Banners', cost: -1, roof: 0xc0302a },
  celestial: { name: 'Celestial Spires', cost: -1, roof: 0x7ad8ff },
};
// Achievements are generated from stat tiers
const TIER_GEMS = [5, 10, 20, 40, 80, 150];
const A_DEF = [
  ['kills', '🥕', 'Carrot Smasher', 'Smash {n} carrots', [100, 1000, 10000, 50000, 100000, 250000]],
  ['coinsEarned', '🪙', 'Treasurer', 'Earn {n} coins', [1000, 100000, 1e6, 1e7, 1e8, 1e9]],
  ['upgrades', '🔨', 'Master Builder', 'Make {n} upgrades', [10, 50, 100, 250, 400, 550]],
  ['bosses', '💀', 'Boss Slayer', 'Defeat {n} bosses', [1, 5, 10, 25, 50, 100]],
  ['raids', '🌙', 'Night Watch', 'Survive {n} raids', [1, 5, 10, 25, 50, 100]],
  ['chests', '🎁', 'Treasure Hunter', 'Open {n} chests', [5, 25, 100, 250, 500]],
  ['loot', '◆', 'Collector', 'Find {n} items', [10, 50, 200, 500]],
  ['loot4', '🌟', 'Legendary', 'Find {n} legendary items', [1, 5, 10, 25]],
  ['hlvl', '⭐', 'Veteran', 'Reach hero level {n}', [5, 10, 20, 30, 50, 75]],
  ['bestCombo', '🔥', 'Combo King', 'Reach a {n} combo', [10, 50, 100, 200, 300]],
  ['dungeons', '🌀', 'Portal Breaker', 'Clear {n} dungeons', [1, 5, 10, 25, 50]],
  ['treasures', '⛏️', 'Digger', 'Dig up {n} treasures', [1, 10, 25, 50]],
  ['ring', '🚩', 'Explorer', 'Unlock {n} lands', [2, 3, 4, 5, 6, 7, 8]],
  ['prestige', '👑', 'Ascended', 'Ascend {n} times', [1, 3, 5, 10]],
  ['pets', '🐾', 'Pet Lover', 'Own {n} pets', [1, 3, 5]],
  ['mounts', '🐉', 'Rider', 'Own {n} mounts', [2, 3, 5]],
  ['spins', '🎡', 'Lucky', 'Spin the wheel {n} times', [1, 10, 50]],
  ['abil', '⚡', 'Skillful', 'Use abilities {n} times', [10, 100, 1000, 5000]],
  ['kingBeaten', '🤴', 'Kingslayer', 'Defeat the Carrot King', [1]],
];
export const ACH = [];
for (const [stat, icon, name, desc, tiers] of A_DEF) tiers.forEach((n, i) => ACH.push({ id: stat + '_' + i, stat, icon, name: name + (tiers.length > 1 ? ' ' + ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][i] : ''), desc: desc.replace('{n}', n >= 1e6 ? (n / 1e6) + 'M' : n.toLocaleString('en')), n, gems: TIER_GEMS[Math.min(i, 5)] * (stat === 'kingBeaten' ? 10 : 1) }));
// Royal Pass: a 30-day season, 50 tiers. The free track is modest; premium is where the exclusives live.
export const PASS_TIERS = 50, PASS_XP = 500, PASS_DAYS = 30;
export const PASS = Array.from({ length: PASS_TIERS }, (_, i) => {
  const t = i + 1;
  const free = t === 50 ? { item: 3, gems: 200 } : t === 35 ? { skin: 'pass' } : t === 25 ? { tskin: 'season' } : t % 10 === 0 ? { item: t >= 30 ? 3 : 2 } : t % 5 === 0 ? { spins: 2, coinMin: 6 + t * 0.4 } : t % 3 === 0 ? { gems: 15 + t } : { coinMin: 4 + t * 0.5 };
  const PREM = { 1: { gems: 300, item: 3, star: 'Instant reward' }, 5: { pet: 'phoenix' }, 10: { item: 4, gems: 150 }, 15: { skin: 'paladin' }, 20: { item: 4, gems: 500 }, 25: { tskin: 'celestial' },
    30: { mount: 'pegasus' }, 35: { item: 4, gems: 250 }, 40: { skin: 'inferno' }, 45: { item: 4, item2: 4, gems: 300 }, 50: { mount: 'phoenix', gems: 2000 } };
  const prem = PREM[t] || (t % 2 ? { gems: 40 + t * 2, coinMin: 20 + t } : t % 4 === 0 ? { item: 3, gems: 60 + t * 2 } : { gems: 60 + t * 3, spins: 3 });
  return { t, free, prem };
});
// mission pools: daily (3 a day) and weekly (4 a week) give pass XP
export const PASS_DAILY = [
  { t: 'kills', n: r => 150 + 50 * r, xp: 250, txt: 'Smash {n} carrots' },
  { t: 'raids', n: () => 2, xp: 300, txt: 'Survive {n} raids' },
  { t: 'upgrades', n: r => 8 + r, xp: 220, txt: 'Make {n} upgrades' },
  { t: 'chests', n: () => 3, xp: 200, txt: 'Open {n} chests' },
  { t: 'abil', n: () => 15, xp: 160, txt: 'Use abilities {n} times' },
  { t: 'bosses', n: () => 1, xp: 300, txt: 'Defeat a boss', min: 2 },
  { t: 'treasures', n: () => 1, xp: 220, txt: 'Dig up a treasure' },
  { t: 'dungeons', n: () => 1, xp: 300, txt: 'Clear a dungeon' },
];
export const PASS_WEEKLY = [
  { t: 'kills', n: r => 2000 + 400 * r, xp: 1300, txt: 'Smash {n} carrots' },
  { t: 'nightRaids', n: () => 5, xp: 1500, txt: 'Survive {n} night raids' },
  { t: 'upgrades', n: r => 50 + 5 * r, xp: 1100, txt: 'Make {n} upgrades' },
  { t: 'bosses', n: () => 5, xp: 1300, txt: 'Defeat {n} bosses' },
  { t: 'dungeons', n: () => 4, xp: 1300, txt: 'Clear {n} dungeons' },
  { t: 'loot', n: () => 25, xp: 1000, txt: 'Find {n} items' },
];
