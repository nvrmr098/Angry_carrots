// ===== Angry Carrots: game data tables =====
// World units are roughly meters. Castle sits at (0,0).

export const RINGS = [0, 46, 62, 78, 94, 110, 126, 140, 152];
export const MAX_RING = 8;

export const BIOMES = [null,
  { name: 'Royal Meadow',     c1: 0x7cc04e, c2: 0x5fa83c, deco: ['tree', 'tree', 'bush', 'flowers'] },
  { name: 'Whispering Woods', c1: 0x4f9a40, c2: 0x3d8232, deco: ['pine', 'pine', 'tree', 'mushroom'] },
  { name: 'Golden Fields',    c1: 0xd6c05c, c2: 0xbfa546, deco: ['wheat', 'hay', 'tree', 'wheat'] },
  { name: 'Sunscorch Dunes',  c1: 0xe9c98a, c2: 0xd5ad69, deco: ['cactus', 'rock', 'cactus', 'bones'] },
  { name: 'Frostpeak Tundra', c1: 0xe8f0f7, c2: 0xc9d8e6, deco: ['snowpine', 'snowpine', 'iceRock'] },
  { name: 'Murkroot Swamp',   c1: 0x627a4a, c2: 0x4b5f39, deco: ['deadtree', 'mushroom', 'bush', 'deadtree'] },
  { name: 'Crystal Caverns',  c1: 0x6d6aa8, c2: 0x56538c, deco: ['crystal', 'rock', 'crystal'] },
  { name: 'Carrot Volcano',   c1: 0x5f4a42, c2: 0x463530, deco: ['lavaRock', 'rock', 'lavaRock'] },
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
  golem:    { name: 'Root Golem',      hp: 400,  spd: 2.6,  dmg: 30, coin: 40,  sz: 2.4, ring: 7, w: 0.4, col: 0xb8501a, helmet: true },
  boss:     { name: 'Raid Boss',       hp: 1500, spd: 2.8,  dmg: 40, coin: 250, sz: 3.2, ring: 99, w: 0, col: 0xe0401a, boss: true },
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
  castle:   { max: 10, base: 120, g: 1.8, name: 'Castle Walls', icon: '🏰' },
  shrine:   { max: 10, base: 150, g: 1.75,  name: 'Storm Shrine', icon: '⚡' },
  expand:   { max: 1, name: 'Expand Kingdom', icon: '🚩' },
  king:     { max: 1, name: "Carrot King's Throne", icon: '👑' },
};
export const EXPAND_COST = [0, 0, 600, 3200, 11000, 28000, 60000, 115000, 200000];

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
  xylof: { coins: 100000000, msg: '+100,000,000 coins!' },
  plof:  { gems: 5000,   msg: '+5,000 gems!' },
  gamer: { coins: 1000000, msg: '+1,000,000 coins!' },
};
