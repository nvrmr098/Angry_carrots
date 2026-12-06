// ===== Angry Carrots: game data tables =====
// World units are roughly meters. Castle sits at (0,0).

// v4: lands are huge now. Each unlock opens a wide new region around the kingdom.
// v5: every land is much bigger (about 2.5x the old kingdom area)
export const RINGS = [0, 118, 200, 285, 375, 470, 570, 675, 790];
export const MAX_RING = 8;
export const WORLD_R = 790;   // edge of the last land
export const CASTLE_R = 17;   // stone plaza around the keep
export const FENCE_R = 64;    // inner city wall: keep, buildings and villager huts live inside
export const WALL_LAST = 7;   // land borders 1..7 get walls, the last land stays open (giants guard it)

export const BIOMES = [null,
  { name: 'Royal Meadow',     c1: 0x7cc04e, c2: 0x5fa83c, deco: ['tree', 'tree', 'bush', 'flowers', 'birch', 'rock'] },
  { name: 'Whispering Woods', c1: 0x4f9a40, c2: 0x3d8232, deco: ['pine', 'pine', 'tree', 'mushroom', 'log', 'fern', 'pine'] },
  { name: 'Golden Fields',    c1: 0xd6c05c, c2: 0xbfa546, deco: ['wheat', 'hay', 'tree', 'wheat', 'pumpkin', 'autumn'] },
  { name: 'Sunscorch Dunes',  c1: 0xe9c98a, c2: 0xd5ad69, deco: ['cactus', 'rock', 'cactus', 'bones', 'palm'] },
  { name: 'Frostpeak Tundra', c1: 0xe8f0f7, c2: 0xc9d8e6, deco: ['snowpine', 'snowpine', 'iceRock', 'snowpine', 'stump'] },
  { name: 'Murkroot Swamp',   c1: 0x627a4a, c2: 0x4b5f39, deco: ['deadtree', 'mushroom', 'bush', 'deadtree', 'reeds', 'reeds'] },
  { name: 'Crystal Caverns',  c1: 0x6d6aa8, c2: 0x56538c, deco: ['crystal', 'rock', 'crystal', 'obsidian'] },
  { name: 'Carrot Volcano',   c1: 0x5f4a42, c2: 0x463530, deco: ['lavaRock', 'rock', 'lavaRock', 'obsidian'] },
];

// Enemy types. sz = model scale, r = collision radius.
export const ET = {
  grunt:    { name: 'Carrot',          hp: 20,   spd: 5.2,  dmg: 4,  coin: 3,   sz: 1.0, ring: 1, w: 8,   col: 0xff8a2a },
  runner:   { name: 'Baby Carrot',     hp: 11,   spd: 9.5,  dmg: 3,  coin: 2,   sz: 0.75, ring: 1, w: 4,  col: 0xffa040 },
  brute:    { name: 'Giant Carrot',    hp: 110,  spd: 3.4,  dmg: 12, coin: 12,  sz: 1.7, ring: 2, w: 1.5, col: 0xf06a1a, helmet: true },
  spitter:  { name: 'Seed Spitter',    hp: 26,   spd: 4.6,  dmg: 5,  coin: 6,   sz: 1.0, ring: 3, w: 2,   col: 0xe88a3a, ranged: 18 },
  flyer:    { name: 'Copter Carrot',   hp: 18,   spd: 7,    dmg: 4,  coin: 5,   sz: 0.9, ring: 3, w: 2,   col: 0xffb24a, air: true },
  shield:   { name: 'Potato Guard',    hp: 50,   spd: 4.4,  dmg: 6,  coin: 7,   sz: 1.15, ring: 4, w: 2,  col: 0xd8701e, armor: 0.5 },
  healer:   { name: 'Purple Healer',   hp: 36,   spd: 4.6,  dmg: 3,  coin: 9,   sz: 1.0, ring: 5, w: 1,   col: 0xa65ad6, heal: true },
  bomber:   { name: 'Bomb Carrot',     hp: 30,   spd: 6.6,  dmg: 20, coin: 8,   sz: 1.05, ring: 5, w: 1.5, col: 0xff5a3a, bomb: true },
  splitter: { name: 'Carrot Bunch',    hp: 60,   spd: 4.2,  dmg: 6,  coin: 8,   sz: 1.3, ring: 6, w: 1.2, col: 0xff9a3a, split: true },
  ram:      { name: 'Ram Carrot',      hp: 160,  spd: 3.3,  dmg: 14, coin: 14,  sz: 1.5, ring: 2, w: 0.9, col: 0xc0561a, helmet: true, siege: 3 },
  golem:    { name: 'Root Golem',      hp: 400,  spd: 2.6,  dmg: 30, coin: 40,  sz: 2.4, ring: 7, w: 0.4, col: 0xb8501a, helmet: true, siege: 2 },
  boss:     { name: 'Raid Boss',       hp: 1500, spd: 2.8,  dmg: 40, coin: 250, sz: 3.2, ring: 99, w: 0, col: 0xe0401a, boss: true, siege: 3 },
  catapult: { name: 'Catapult Carrot', hp: 70,   spd: 3.0,  dmg: 22, coin: 12,  sz: 1.35, ring: 3, w: 0.7, col: 0xd06a20, ranged: 30, lob: true, siege: 3 },
  golden:   { name: 'Golden Carrot',   hp: 90,   spd: 8.5,  dmg: 3,  coin: 60,  sz: 1.0, ring: 1, w: 0, col: 0xffd23a, golden: true },
  saboteur: { name: 'Spark Saboteur',  hp: 40,   spd: 9,    dmg: 2,  coin: 10,  sz: 0.85, ring: 1, w: 0, col: 0x5ad0ff, air: true },
  nest:     { name: 'Carrot Nest',     hp: 600,  spd: 0,    dmg: 0,  coin: 90,  sz: 2.6, ring: 1, w: 0, col: 0x8a5a2a, nest: true },
  bounty:   { name: 'Bounty Carrot',   hp: 700,  spd: 8,    dmg: 10, coin: 150, sz: 1.6, ring: 1, w: 0, col: 0xff3a6a, helmet: true },
  king:     { name: 'The Carrot King', hp: 30000, spd: 2.0, dmg: 80, coin: 5000, sz: 4.8, ring: 99, w: 0, col: 0xc0300a, boss: true, king: true },
};
export const ETYPES = Object.keys(ET);

// Towers. Built on tower pads, levels 1..10.
export const TT = {
  archer:  { name: 'Archer Tower',    icon: '🏹', dmg: 8,  rate: 1.5,  range: 23, ring: 1, col: 0x3a7bff, air: true },
  cannon:  { name: 'Cannon Tower',    icon: '💣', dmg: 30, rate: 0.6,  range: 22, ring: 2, col: 0x5a6170, splash: 7 },
  frost:   { name: 'Frost Spire',     icon: '❄️', dmg: 6,  rate: 1.2,  range: 20, ring: 3, col: 0x5fd3ff, air: true, slow: 0.5, splash: 6 },
  flame:   { name: 'Flame Tower',     icon: '🔥', dmg: 5,  rate: 8,    range: 16, ring: 4, col: 0xff6a2a, air: true, burn: 6 },
  tesla:   { name: 'Tesla Coil',      icon: '⚡', dmg: 28, rate: 1,    range: 22, ring: 5, col: 0xffe14a, air: true, chain: 4 },
  mortar:  { name: 'Mortar',          icon: '🎆', dmg: 90, rate: 0.35, range: 38, ring: 6, col: 0x8a6a4a, splash: 11 },
  laser:   { name: 'Laser Tower',     icon: '🔆', dmg: 45, rate: 3,    range: 28, ring: 7, col: 0xff3aa8, air: true },
  missile: { name: 'Missile Battery', icon: '🚀', dmg: 70, rate: 1.2,  range: 36, ring: 8, col: 0xd0d8e8, air: true, splash: 8, multi: 3 },
};
export const TORD = ['archer', 'cannon', 'frost', 'flame', 'tesla', 'mortar', 'laser', 'missile'];

// Hero weapons: 5 armory levels per weapon.
export const WEAP = [
  { name: 'Longbow',         icon: '🏹', dmg: 7,   rate: 2.2, k: 'arrow',  spd: 60,  range: 26 },
  { name: 'Crossbow',        icon: '🎯', dmg: 14,  rate: 2.0, k: 'bolt',   spd: 75,  range: 28, pierce: 1 },
  { name: 'Musket',          icon: '🔫', dmg: 42,  rate: 1.2, k: 'bullet', spd: 95,  range: 30 },
  { name: 'Twin Pistols',    icon: '🔫', dmg: 22,  rate: 5,   k: 'bullet', spd: 95,  range: 28 },
  { name: 'Shotgun',         icon: '💥', dmg: 15,  rate: 1.7, k: 'pellet', spd: 80,  range: 22, pellets: 7 },
  { name: 'Minigun',         icon: '⚙️', dmg: 14,  rate: 14,  k: 'bullet', spd: 100, range: 30 },
  { name: 'Rocket Launcher', icon: '🚀', dmg: 120, rate: 1.1, k: 'rocket', spd: 42,  range: 34, splash: 8 },
  { name: 'Plasma Laser',    icon: '🔆', dmg: 60,  rate: 6,   k: 'laser',  range: 38 },
];

// Army tiers: 6 barracks levels per tier.
export const ST = [
  { name: 'Spearmen',   hp: 60,  dmg: 7,  rate: 1.2, range: 0,  col: 0x3a6ad8, weapon: 'spear' },
  { name: 'Archers',    hp: 55,  dmg: 9,  rate: 1.1, range: 21, col: 0x2e9a5a, weapon: 'bow' },
  { name: 'Knights',    hp: 180, dmg: 26, rate: 1.1, range: 0,  col: 0x8a9ab0, weapon: 'sword' },
  { name: 'Musketeers', hp: 140, dmg: 40, rate: 0.9, range: 25, col: 0xb03a3a, weapon: 'musket' },
  { name: 'Riflemen',   hp: 220, dmg: 30, rate: 2.5, range: 28, col: 0x4a4a5a, weapon: 'rifle' },
];

// Pad kinds. Levels start at 0.
export const PK = {
  tower:    { max: 10, base: 40,  g: 1.40 },
  mine:     { max: 10, base: 70,  g: 1.42, name: 'Gold Mine',    icon: '⛏️' },
  armory:   { max: 39, base: 45,  g: 1.235, name: 'Armory',       icon: '🔫' },
  barracks: { max: 30, base: 60,  g: 1.29, name: 'Barracks',     icon: '⚔️' },
  stable:   { max: 10, base: 90,  g: 1.8, name: 'Royal Stable', icon: '🐎' },
  smith:    { max: 15, base: 70,  g: 1.52, name: 'Blacksmith',   icon: '🛡️' },
  castle:   { max: 30, base: 120, g: 1.5, name: 'Castle', icon: '🏰' },
  shrine:   { max: 10, base: 150, g: 1.75,  name: 'Storm Shrine', icon: '⚡' },
  fence:    { max: 10, base: 100, g: 1.55, name: 'Palisade Walls', icon: '🧱' },
  traps:    { max: 10, base: 90,  g: 1.6,  name: 'Spring Traps',   icon: '🪤' },
  bombs:    { max: 10, base: 130, g: 1.62, name: 'Bomb Field',     icon: '💣' },
  expand:   { max: 1, name: 'Expand Kingdom', icon: '🚩' },
  king:     { max: 1, name: "Carrot King's Throne", icon: '👑' },
};
export const EXPAND_COST = [0, 0, 900, 4800, 16000, 40000, 85000, 160000, 280000];

// Gem shop perks
export const PERKS = [
  { id: 'hdmg',  name: 'Sharpshooter',    desc: '+10% hero damage',            max: 10, icon: '🎯' },
  { id: 'gold',  name: 'Golden Touch',    desc: '+10% coins from everything',  max: 10, icon: '🪙' },
  { id: 'tdmg',  name: 'Master Builders', desc: '+10% tower damage',           max: 10, icon: '🗼' },
  { id: 'army',  name: 'Veteran Army',    desc: '+10% army damage and health', max: 10, icon: '⚔️' },
  { id: 'spd',   name: 'Swift Saddle',    desc: '+5% riding speed',            max: 5,  icon: '🐎' },
  { id: 'fort',  name: 'Fortress',        desc: '+15% castle health',          max: 5,  icon: '🏰' },
  { id: 'mag',   name: 'Gem Magnet',      desc: '+20% coin pickup range',      max: 5,  icon: '🧲' },
  { id: 'storm', name: 'Storm Lord',      desc: '-6% storm cooldown',          max: 5,  icon: '🌩️' },
];
export const perkCost = l => Math.round(12 * Math.pow(1.45, l));

export const CODES = {
  xylof: { coins: 500000000, msg: '+500,000,000 coins!' },
  plof:  { gems: 5000,   msg: '+5,000 gems!' },
  gamer: { coins: 1000000, msg: '+1,000,000 coins!' },
};

/* ===== v3 additions ===== */
export const DAY_LEN = 900;      // a full day/night cycle every 15 minutes
export const DUSK = 0.645;       // time of day when the night raid starts (just after sunset)
export const DAY_SECS = 720;     // about 12 minutes of daylight ...
export const NIGHT_SECS = 180;   // ... and a short, brutal 3 minute night
export const NIGHT_A = 0.62, NIGHT_B = 0.97;   // tod span that counts as night (sunset to dawn)
// how fast the clock runs at a given time of day (day is slow, night is fast)
export function todRate(tod) { return (tod >= NIGHT_A && tod < NIGHT_B) ? (NIGHT_B - NIGHT_A) / NIGHT_SECS : (1 - (NIGHT_B - NIGHT_A)) / DAY_SECS; }
// seconds until the clock reaches a target time of day (walks the day and night segments)
export function todSecsTo(from, to) {
  let t = ((from % 1) + 1) % 1, rem = (((to - t) % 1) + 1) % 1, s = 0, guard = 0;
  while (rem > 1e-9 && guard++ < 8) { const night = t >= NIGHT_A && t < NIGHT_B; const end = night ? NIGHT_B : (t < NIGHT_A ? NIGHT_A : 1 + NIGHT_A);
    const st = Math.min(end - t, rem); s += st / todRate(t); t = (t + st) % 1; rem -= st; }
  return s;
}
export const isNightTod = tod => tod >= NIGHT_A + 0.04 && tod < NIGHT_B - 0.01;
export const LIVES = 3;          // 3 hero deaths or 3 castle falls ends the kingdom
export const CONTINUE_GEMS = 250; // x land number to keep playing

export const RARITY = [
  { name: 'Common',    col: '#c8ccd4', hex: 0xc8ccd4, mult: 1,   affixes: 1, w: 60 },
  { name: 'Uncommon',  col: '#5fe36a', hex: 0x5fe36a, mult: 1.6, affixes: 2, w: 26 },
  { name: 'Rare',      col: '#4aa8ff', hex: 0x4aa8ff, mult: 2.5, affixes: 2, w: 10 },
  { name: 'Epic',      col: '#c070ff', hex: 0xc070ff, mult: 3.8, affixes: 3, w: 3.4 },
  { name: 'Legendary', col: '#ffa531', hex: 0xffa531, mult: 6,   affixes: 4, w: 0.6 },
];
export const SLOTS = [
  { id: 'helm',   name: 'Helmet',  icon: '⛑️', bases: ['Iron Helm', 'Knight Visor', 'War Crown', 'Dragon Helm'] },
  { id: 'armor',  name: 'Armor',   icon: '🛡️', bases: ['Chainmail', 'Plate Armor', 'Royal Cuirass', 'Dragonscale'] },
  { id: 'gloves', name: 'Gloves',  icon: '🧤', bases: ['Leather Gloves', 'Iron Gauntlets', 'Archer Bracers'] },
  { id: 'boots',  name: 'Boots',   icon: '👢', bases: ['Riding Boots', 'Steel Greaves', 'Wind Striders'] },
  { id: 'amulet', name: 'Amulet',  icon: '📿', bases: ['Amulet', 'Talisman', 'Pendant'] },
  { id: 'ring',   name: 'Ring',    icon: '💍', bases: ['Ring', 'Signet', 'Band'] },
];
// stat affixes: base value per rarity mult (percent unless noted)
export const AFFIX = {
  dmg:   { name: 'Damage',        v: 6,   suffix: 'of Fury' },
  rate:  { name: 'Fire rate',     v: 4,   suffix: 'of Haste' },
  crit:  { name: 'Crit chance',   v: 1.5, suffix: 'of Precision' },
  critD: { name: 'Crit damage',   v: 10,  suffix: 'of Ruin' },
  hp:    { name: 'Health',        v: 8,   suffix: 'of the Bear' },
  spd:   { name: 'Ride speed',    v: 3,   suffix: 'of the Wind' },
  coin:  { name: 'Coin bonus',    v: 5,   suffix: 'of Greed' },
  mag:   { name: 'Magnet range',  v: 6,   suffix: 'of Pull' },
  tdmg:  { name: 'Tower damage',  v: 6,   suffix: 'of the Builder' },
  army:  { name: 'Army damage',   v: 6,   suffix: 'of Command' },
  xp:    { name: 'XP gain',       v: 5,   suffix: 'of Wisdom' },
  cdr:   { name: 'Ability cooldown', v: 2.5, suffix: 'of Focus' },
};
export const SKILLS = [
  { id: 'sharp',  tree: 'Ranger',  name: 'Sharp Eye',     icon: '🎯', max: 5, desc: '+8% hero damage per rank', st: { dmg: 8 } },
  { id: 'quick',  tree: 'Ranger',  name: 'Quick Hands',   icon: '⚡', max: 5, desc: '+6% fire rate per rank', st: { rate: 6 } },
  { id: 'critc',  tree: 'Ranger',  name: 'Deadly Aim',    icon: '💥', max: 5, desc: '+3% crit chance per rank', st: { crit: 3 } },
  { id: 'critd',  tree: 'Ranger',  name: 'Executioner',   icon: '☠️', max: 5, desc: '+20% crit damage per rank', st: { critD: 20 } },
  { id: 'multi',  tree: 'Ranger',  name: 'Multishot',     icon: '🏹', max: 3, desc: '+1 extra projectile per rank', st: { multi: 1 }, req: 5 },
  { id: 'iron',   tree: 'Warrior', name: 'Iron Hide',     icon: '🛡️', max: 5, desc: '+12% health per rank', st: { hp: 12 } },
  { id: 'vamp',   tree: 'Warrior', name: 'Vampiric',      icon: '🩸', max: 5, desc: 'Heal 1% health per kill per rank', st: { vamp: 1 } },
  { id: 'chargeM',tree: 'Warrior', name: 'Lance Master',  icon: '🐎', max: 5, desc: '+30% Charge damage, -0.5s cooldown', st: { chargeD: 30 } },
  { id: 'slamM',  tree: 'Warrior', name: 'Earthshaker',   icon: '💢', max: 5, desc: '+30% Slam damage and bigger radius', st: { slamD: 30 } },
  { id: 'rage',   tree: 'Warrior', name: 'Battle Rage',   icon: '😤', max: 3, desc: 'War Cry lasts +3s per rank', st: { cryT: 3 }, req: 5 },
  { id: 'cmd',    tree: 'Lord',    name: 'Commander',     icon: '⚔️', max: 5, desc: '+10% army damage per rank', st: { army: 10 } },
  { id: 'arch',   tree: 'Lord',    name: 'Architect',     icon: '🗼', max: 5, desc: '+8% tower damage per rank', st: { tdmg: 8 } },
  { id: 'greed',  tree: 'Lord',    name: 'Greed',         icon: '🪙', max: 5, desc: '+8% coins per rank', st: { coin: 8 } },
  { id: 'lucky',  tree: 'Lord',    name: 'Lucky Star',    icon: '🍀', max: 5, desc: '+20% loot chance per rank', st: { luck: 20 } },
  { id: 'focus',  tree: 'Lord',    name: 'Focus',         icon: '🧘', max: 3, desc: '-8% ability cooldowns per rank', st: { cdr: 8 }, req: 5 },
];
// land bosses: each land has its own boss with special attacks
export const BOSSES = [null,
  { name: 'Big Bad Carrot',    col: 0xe0401a, atk: ['slam'] },
  { name: 'Root Warden',       col: 0x8a5a2a, atk: ['slam', 'summon'] },
  { name: 'Harvest Reaper',    col: 0xd8a02a, atk: ['charge', 'slam'] },
  { name: 'Dune Spitter',      col: 0xe8b060, atk: ['fan', 'charge'] },
  { name: 'Frost Carrot',      col: 0x7ac8ff, atk: ['fan', 'slam', 'summon'] },
  { name: 'Swamp Hag',         col: 0x7aa04a, atk: ['meteor', 'summon', 'fan'] },
  { name: 'Crystal Colossus',  col: 0xa07aff, atk: ['fan', 'charge', 'meteor'] },
  { name: 'Magma Carrot',      col: 0xff3a10, atk: ['meteor', 'slam', 'fan', 'charge'] },
];
export const ABIL = {
  charge: { name: 'Charge',     icon: '🐎', cd: 6,  desc: 'Dash forward, trample carrots' },
  slam:   { name: 'Leap Slam',  icon: '💥', cd: 10, desc: 'Jump and smash, stuns carrots' },
  cry:    { name: 'War Cry',    icon: '📯', cd: 28, desc: '+50% damage for you and your army' },
  storm:  { name: 'Arrow Storm',icon: '⚡', cd: 28, desc: 'Rain of arrows around you' },
};
export const DAILY = [
  { coins: 10, label: 'Coins' }, { gems: 25 }, { coins: 20, label: 'Coins' }, { spins: 2 }, { coins: 40 }, { gems: 75 }, { gems: 150, item: 3, label: 'Epic' },
];
export const SPIN = [
  { t: 'coins', m: 5,  label: 'Coins',     ic: '🪙', col: '#ffc83a' }, { t: 'gems', v: 10, label: '10 💎', ic: '💎', col: '#4ad0ff' },
  { t: 'spins', v: 2,  label: '+2 Spins',  ic: '🎡', col: '#ff7ae0' }, { t: 'item', v: 2, label: 'Rare', ic: '🛡️', col: '#4aa8ff' },
  { t: 'coins', m: 15, label: 'Big pile', ic: '💰', col: '#ff9a3a' }, { t: 'buff', v: 'feast', label: 'Feast', ic: '🍗', col: '#7ad85a' },
  { t: 'gems',  v: 40, label: '40 💎',   ic: '💎', col: '#5ae0c0' }, { t: 'item', v: 3, label: 'Epic', ic: '⚔️', col: '#c070ff' },
  { t: 'coins', m: 40, label: 'Huge pile', ic: '🏆', col: '#ffd23a' }, { t: 'gems', v: 150, label: 'JACKPOT', ic: '👑', col: '#ff3a5a', w: 0.25 },
  { t: 'item',  v: 4,  label: 'Legendary', ic: '🌟', col: '#ffa531', w: 0.3 }, { t: 'coins', m: 8, label: 'Coins', ic: '🪙', col: '#e8b83a' },
];
// coin packs use "minutes of your earnings" so they stay useful all game
export const SHOP = [
  { id: 'starter', tab: 'deals', name: 'Starter Pack', icon: '🎁', desc: '500 💎 + Epic gear + 30 min of coins', price: '€0.99', gems: 500, coinMin: 30, item: 3, once: true, tag: 'BEST VALUE' },
  { id: 'deal1', tab: 'deals', name: 'Knight Bundle', icon: '⚔️', desc: '1,200 💎 + Legendary gear', price: '€4.99', gems: 1200, item: 4, timed: true, tag: 'LIMITED' },
  { id: 'deal2', tab: 'deals', name: 'Gold Rush', icon: '💰', desc: '3 hours of coins + 5 spins', price: '€2.99', coinMin: 180, spins: 5, timed: true, tag: 'LIMITED' },
  { id: 'noads', tab: 'deals', name: 'No Ads', icon: '🚫', desc: 'Removes all ads forever', price: '€2.99', noads: true, once: true },
  { id: 'g1', tab: 'gems', name: 'Pouch of Gems',  icon: '💎', desc: '100 gems',    price: '€0.99',  gems: 100 },
  { id: 'g2', tab: 'gems', name: 'Bag of Gems',    icon: '💎', desc: '550 gems',    price: '€4.99',  gems: 550, tag: '+10%' },
  { id: 'g3', tab: 'gems', name: 'Box of Gems',    icon: '💎', desc: '1,200 gems',  price: '€9.99',  gems: 1200, tag: '+20%' },
  { id: 'g4', tab: 'gems', name: 'Chest of Gems',  icon: '💎', desc: '2,600 gems',  price: '€19.99', gems: 2600, tag: 'POPULAR' },
  { id: 'g5', tab: 'gems', name: 'Vault of Gems',  icon: '💎', desc: '7,000 gems',  price: '€49.99', gems: 7000, tag: '+40%' },
  { id: 'g6', tab: 'gems', name: 'Dragon Hoard',   icon: '🐉', desc: '15,000 gems', price: '€99.99', gems: 15000, tag: 'BEST' },
  { id: 'c1', tab: 'coins', name: 'Coin Stack',    icon: '🪙', desc: '10 min of earnings',  gemCost: 20,  coinMin: 10 },
  { id: 'c2', tab: 'coins', name: 'Coin Sack',     icon: '💰', desc: '1 hour of earnings',  gemCost: 100, coinMin: 60 },
  { id: 'c3', tab: 'coins', name: 'Coin Cart',     icon: '🛒', desc: '4 hours of earnings', gemCost: 350, coinMin: 240 },
  { id: 'c4', tab: 'coins', name: 'Royal Treasury',icon: '🏦', desc: '12 hours of earnings',gemCost: 900, coinMin: 720 },
  { id: 'i1', tab: 'items', name: 'Rare Gear Box', icon: '📦', desc: 'Random Rare gear',      gemCost: 60,  item: 2 },
  { id: 'i2', tab: 'items', name: 'Epic Gear Box', icon: '🎁', desc: 'Random Epic gear',      gemCost: 200, item: 3 },
  { id: 'i3', tab: 'items', name: 'Legendary Box', icon: '👑', desc: 'Random Legendary gear', gemCost: 650, item: 4 },
  { id: 's1', tab: 'items', name: 'Spin Tokens',   icon: '🎡', desc: '5 extra spins',         gemCost: 50,  spins: 5 },
];
