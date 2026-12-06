// ===== Angry Carrots v3: UI, input, audio, main loop =====
import { RINGS, BIOMES, TT, WEAP, ST, PERKS, perkCost, RARITY, SLOTS, AFFIX, SKILLS, ABIL, DAILY, SPIN, SHOP } from './data.js';
import * as L from './logic.js';
import { G } from './logic.js';
import * as SY from './systems.js';
import * as R from './render.js';
import { WATER } from './world.js';
import { initMusic, setVolumes, setMood, setNight, startMusic } from './music.js';
import { ENV } from './env.js';
import * as CT from './content.js';
import * as DF from './defense.js';
import { STORY, PETS, MOUNTS, SKINS, TSKINS, ACH, PASS, PASS_TIERS, PASS_XP } from './data2.js';
import { isNightTod, NIGHT_A, NIGHT_B, WALL_LAST, FENCE_R, LIVES } from './data.js';
import * as DE from './dayevents.js';
import * as CI from './castlein.js';
import * as MG from './minigames.js';
import { stopMusic } from './music.js';

const $ = id => document.getElementById(id);
const SAVE_KEY = 'angryCarrots3d_save', SET_KEY = 'angryCarrots3d_settings';
let mode = 'boot';
const fmt = n => R.fmt(n);

/* ---------------- settings (stored separately so quality applies before load) ---------------- */
let SET = { quality: 'high', music: 0.5, sfx: 0.8, manualAim: false, autoEquip: true, intro: true, zoom: 1, vib: true };
try { Object.assign(SET, JSON.parse(localStorage.getItem(SET_KEY) || '{}')); } catch (e) { }
function saveSet() { try { localStorage.setItem(SET_KEY, JSON.stringify(SET)); } catch (e) { } if (G.S) Object.assign(G.S.set, { manualAim: SET.manualAim, autoEquip: SET.autoEquip }); setVolumes(SET.music, SET.sfx); }

/* ---------------- audio ---------------- */
let AC = null, SFX = null; const lastSnd = {};
function initAudio() { if (AC) { if (AC.state === 'suspended') AC.resume(); return; } try { AC = new (window.AudioContext || window.webkitAudioContext)(); SFX = initMusic(AC, SET.music, SET.sfx).sfxGain; startMusic(); } catch (e) { AC = null; } }
function tone(f1, f2, d, type, v, delay = 0) { const now = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f1, now); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), now + d); g.gain.setValueAtTime(v, now); g.gain.exponentialRampToValueAtTime(0.0001, now + d); o.connect(g); g.connect(SFX); o.start(now); o.stop(now + d + 0.03); }
function noise(d, v, fq) { const n = AC.createBufferSource(), b = AC.createBuffer(1, AC.sampleRate * d, AC.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / x.length, 2); n.buffer = b; const f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = fq; const g = AC.createGain(); g.gain.value = v; n.connect(f); f.connect(g); g.connect(SFX); n.start(); }
function snd(n) {
  if (!AC || !SFX) return; const now = AC.currentTime; if (lastSnd[n] && now - lastSnd[n] < 0.07) return; lastSnd[n] = now;
  try { switch (n) {
    case 'arrow': tone(900, 500, 0.05, 'triangle', 0.03); break; case 'gun': tone(260, 70, 0.08, 'square', 0.03); noise(0.06, 0.05, 2000); break;
    case 'rocket': tone(200, 600, 0.25, 'sawtooth', 0.03); break; case 'laser': tone(1600, 400, 0.08, 'sawtooth', 0.025); break;
    case 'boom': tone(140, 40, 0.3, 'sawtooth', 0.05); noise(0.35, 0.12, 700); break; case 'zap': tone(1800, 300, 0.1, 'sawtooth', 0.025); break;
    case 'coin': tone(1300, 1900, 0.06, 'sine', 0.04); break; case 'pay': tone(700 + Math.random() * 200, 900, 0.04, 'sine', 0.03); break;
    case 'level': [523, 659, 784, 1047].forEach((f, i) => tone(f, f * 1.01, 0.18, 'triangle', 0.06, i * 0.07)); break;
    case 'big': [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f, 0.25, 'triangle', 0.07, i * 0.09)); break;
    case 'hurt': tone(160, 60, 0.3, 'square', 0.05); break; case 'horn': tone(220, 200, 0.9, 'sawtooth', 0.06); tone(165, 150, 0.9, 'sawtooth', 0.05, 0.05); break;
    case 'die': tone(500, 150, 0.08, 'triangle', 0.02); noise(0.08, 0.04, 1200); break; case 'quest': [659, 784, 988].forEach((f, i) => tone(f, f, 0.15, 'sine', 0.06, i * 0.08)); break;
    case 'storm': tone(300, 1200, 0.4, 'triangle', 0.06); break; case 'lose': tone(400, 80, 1, 'sawtooth', 0.07); break;
    case 'charge': tone(180, 420, 0.3, 'sawtooth', 0.05); noise(0.3, 0.08, 900); break; case 'slam': tone(120, 30, 0.45, 'square', 0.07); noise(0.5, 0.2, 500); break;
    case 'cry': [196, 247, 294].forEach((f, i) => tone(f, f * 1.02, 0.6, 'sawtooth', 0.05, i * 0.04)); break;
    case 'loot': [880, 1175, 1568].forEach((f, i) => tone(f, f, 0.2, 'sine', 0.06, i * 0.06)); break;
    case 'thunder': noise(1.6, 0.25, 300); break; case 'crash': tone(90, 40, 0.5, 'square', 0.06); noise(0.6, 0.22, 900); break; case 'spring': tone(200, 900, 0.18, 'square', 0.04); tone(900, 300, 0.25, 'triangle', 0.04, 0.12); break; case 'tick': tone(1200, 1100, 0.03, 'square', 0.02); break;
    case 'combo': [784, 988, 1319].forEach((f, i) => tone(f, f, 0.14, 'square', 0.035, i * 0.05)); break;
    case 'note0': case 'note1': case 'note2': case 'note3': { const f = [523, 659, 784, 1047][+k.slice(4)]; tone(f, f, 0.3, 'triangle', 0.08); break; }
    case 'nom': [0, 120, 240].forEach(d => setTimeout(() => noise(0.08, 0.06, 900), d)); tone(400, 300, 0.12, 'square', 0.03, 0.3); break;
    case 'greet': [659, 784, 988].forEach((f, i) => tone(f, f, 0.15, 'triangle', 0.05, i * 0.08)); break;
    case 'door': noise(0.5, 0.08, 400); tone(120, 80, 0.5, 'sawtooth', 0.04); break;
    case 'bell': [880, 660].forEach((f, i) => tone(f, f * 0.98, 0.9, 'sine', 0.07, i * 0.45)); tone(1760, 1700, 0.6, 'sine', 0.02); break;
    case 'streak': [392, 523, 784, 1047].forEach((f, i) => tone(f, f, 0.22, 'sawtooth', 0.05, i * 0.06)); noise(0.3, 0.06, 1500); break;
    case 'recall': [392, 523, 659].forEach((f, i) => tone(f, f * 1.01, 0.5, 'sawtooth', 0.05, i * 0.12)); break;
    case 'blackout': tone(600, 60, 0.7, 'sawtooth', 0.06); noise(0.4, 0.1, 3000); break;
    case 'firework': noise(0.5, 0.09, 1800); tone(1400, 300, 0.3, 'triangle', 0.02); break;
  } } catch (e) { }
}
ENV.onThunder = () => snd('thunder');
function vib(p) { if (!SET.vib) return; try { navigator.vibrate && navigator.vibrate(p); } catch (e) { } }

/* ---------------- saving ---------------- */
function loadSave() { try { const r = localStorage.getItem(SAVE_KEY); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
let saveAge = 0;
function checkpoint(manual) { try { localStorage.setItem(SAVE_KEY, L.serialize()); } catch (e) { toast('⚠ Could not save'); return false; } saveAge = 0; toast(manual ? '💾 Game saved! You continue from here if the castle falls.' : '💾 Checkpoint saved', !manual); return true; }
function safeToSave() { return G.S && !G.inCastle && !G.raid && !G.kingActive && G.castle.hp > L.castleStats().maxhp * 0.5 && !G.over; }

/* ---------------- toasts, banners, floats ---------------- */
function toast(text, small, col) { const t = document.createElement('div'); t.className = 'toast' + (small ? ' small' : ''); if (col) t.style.borderColor = col; t.innerHTML = text; $('toasts').appendChild(t); setTimeout(() => t.classList.add('out'), small ? 1800 : 2800); setTimeout(() => t.remove(), small ? 2300 : 3300); while ($('toasts').children.length > 4) $('toasts').firstChild.remove(); }
const bannerQ = []; let bannerT = 0;
function banner(icon, title, sub, small) { bannerQ.push({ icon, title, sub, small }); }
function tickBanner(dt) {
  if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) $('banner').classList.remove('show'); return; }
  const b = bannerQ.shift(); if (!b) return;
  $('bIcon').textContent = b.icon; $('bTitle').textContent = b.title; $('bSub').textContent = b.sub || '';
  const el = $('banner'); el.classList.toggle('small', !!b.small); el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); bannerT = b.small ? 1.8 : 3; snd(b.small ? 'level' : 'big');
}
let tipT = 0; function tip(text) { $('tip').textContent = text; $('tip').classList.add('show'); tipT = 6; }
const floats = [];
function floatText(x, y, z, text, cls) { if (floats.length > 45) { const f = floats.shift(); f.el.remove(); } const el = document.createElement('div'); el.className = 'float ' + (cls || ''); el.textContent = text; $('floats').appendChild(el); floats.push({ el, x, y, z, life: 1.1, max: 1.1 }); }
function tickFloats(dt) { for (let i = floats.length - 1; i >= 0; i--) { const f = floats[i]; f.life -= dt; if (f.life <= 0) { f.el.remove(); floats.splice(i, 1); continue; } const p = R.toScreen(f.x, f.y + (1 - f.life / f.max) * 3, f.z); f.el.style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-50%) scale(${0.8 + Math.min(1, (f.max - f.life) * 6) * 0.35})`; f.el.style.opacity = Math.min(1, f.life * 2.5); } }
let coinAgg = 0, coinAggT = 0;

/* ---------------- events ---------------- */
let raidAngs = [];
function uiEvents(evs) {
  for (const [t, d] of evs) switch (t) {
    case 'shoot': snd(d.k === 'arrow' || d.k === 'bolt' ? 'arrow' : d.k === 'rocket' ? 'rocket' : d.k === 'laser' ? 'laser' : d.k === 'zap' ? 'zap' : d.k === 'cannon' ? 'boom' : 'gun'); break;
    case 'kill': snd(d.boss ? 'boom' : 'die'); break;
    case 'explode': if (!d.small) { snd('boom'); if (Math.hypot(d.x - G.hero.x, d.z - G.hero.z) < 25) vib(40); } break;
    case 'coin': coinAgg += d.v; snd('coin'); break;
    case 'dmg': floatText(d.x, d.y, d.z, (d.crit ? '💥' : '') + fmt(d.v), d.crit ? 'crit' : 'dmg'); break;
    case 'levelup': { const p = d.pad; snd('level'); floatText(p.dx, 3, p.dz, p.kind === 'expand' ? 'NEW LAND!' : 'LEVEL UP!', 'lvl'); try { navigator.vibrate && navigator.vibrate(25); } catch (e) { } break; }
    case 'banner': banner(d.icon, d.title, d.sub, d.small); break;
    case 'toast': toast(d.text); break;
    case 'tip': tip(d.text); break;
    case 'mineTick': if (d.v > 0) floatText(d.pad.x, 6, d.pad.z, '+' + fmt(d.v), 'gold'); break;
    case 'quest': snd('quest'); toast(`✅ <b>Quest done:</b> ${d.q.txt} &nbsp;+${fmt(d.q.coins)}🪙 +${d.q.gems}💎`); break;
    case 'chest': toast(`🎁 ${d.gold ? 'Golden chest' : 'Chest'}: +${fmt(d.v)} coins${d.gold ? ' +3 💎' : ''}`, true); break;
    case 'raidWarn': snd('horn'); $('raidWarn').classList.add('show'); if (d.angs) raidAngs = d.angs; break;
    case 'raidStart': snd('horn'); $('raidWarn').classList.add('show'); raidAngs = d.angs || []; setMood('battle'); if (d.blood) vib([100, 50, 100]); break;
    case 'raidEnd': $('raidWarn').classList.remove('show'); raidAngs = []; setMood('calm'); if (d.night) { banner('🎆', d.blood ? 'BLOOD MOON SURVIVED!' : 'Night raid survived!', (d.blood ? '+30' : '+15') + ' 💎 and a golden chest'); for (let i = 0; i < 6; i++) setTimeout(() => snd('firework'), 600 + i * 400); } else toast('⚔ Raid beaten! +3 💎 and a chest by the castle'); break;
    case 'segDown': snd('crash'); break; case 'towerDown': snd('crash'); break; case 'spring': snd('spring'); break; case 'bombBoom': snd('boom'); break;
    case 'ambush': snd('horn'); break;
    case 'checkpoint': checkpoint(false); break;
    case 'heroHurt': snd('hurt'); vib(30); $('hurtFx').classList.remove('on'); void $('hurtFx').offsetWidth; $('hurtFx').classList.add('on'); break;
    case 'castleHurt': $('castleBarWrap').classList.add('hit'); setTimeout(() => $('castleBarWrap').classList.remove('hit'), 150); break;
    case 'heroDown': vib([60, 40, 120]); if (G.dungeon) { tip('Your knight fell! Back in 4 seconds…'); break; } if (d.left > 0) banner('💔', 'YOUR KNIGHT FELL!', d.left + ' heart' + (d.left > 1 ? 's' : '') + ' left. Lose all 3 and the kingdom is lost', true); break;
    case 'castleFall': snd('lose'); vib([200, 80, 300]); if (d.left > 0) banner('🏚️', 'THE CASTLE FELL!', 'The keep blasted the raiders away. ' + d.left + ' castle li' + (d.left > 1 ? 'ves' : 'fe') + ' left!'); break;
    case 'gameOver': snd('lose'); vib([300, 100, 500]); setTimeout(showGameOver, 1400); break;
    case 'continued': banner('💎', 'THE KINGDOM RISES AGAIN!', 'All lives restored. Defend it well!'); setMood('calm'); break;
    case 'eat': snd('nom'); vib(30); toast('😋 ' + d.f.icon + ' <b>' + d.f.name + '</b>: ' + d.f.txt); break;
    case 'greet': snd('greet'); if (d.gift) toast('👋 ' + d.n.name + ' is delighted! +' + fmt(d.gift) + ' 🪙'); break;
    case 'npcHi': snd('greet'); break;
    case 'cinBuild': snd('level'); vib(40); { const B = CI.CBUILD.find(b => b.id === d.id); banner(B.icon, B.name + (d.l === 1 ? ' built!' : ' level ' + d.l + '!'), B.desc, true); } break;
    case 'buffEnd': toast('⌛ A food boost wore off'); break;
    case 'contract': snd('quest'); toast(`☀️ <b>Day contract done:</b> ${d.c.txt} &nbsp;+${fmt(d.c.coins)}🪙 +${d.c.gems}💎`); break;
    case 'dawn': { const lv = L.livesInfo(); toast('🌅 <b>Day ' + (d.day + 1) + '</b> begins. New day contracts are ready!' + (lv.hero < LIVES || lv.castle < LIVES ? '' : '')); setMood('calm'); break; }
    case 'alarm': if (T - alarmT > 5) { alarmT = T; snd('bell'); vib([80, 60, 80]); } alarmOn = 4; break;
    case 'blackout': snd('blackout'); vib(150); break;
    case 'steal': coinAgg -= 0; break;
    case 'hornIn': snd('recall'); break;
    case 'vault': snd('spring'); break;
    case 'rescue': snd('loot'); break;
    case 'stomp': snd('slam'); break;
    case 'storm': snd('storm'); break; case 'charge': snd('charge'); break; case 'slam': snd('slam'); break; case 'cry': snd('cry'); banner('📯', 'WAR CRY!', '+50% damage for you and your army', true); break;
    case 'combo': snd('combo'); comboPop(d.n); streakPop(d.n); break;
    case 'hlevel': snd('big'); banner('⭐', 'HERO LEVEL ' + d.lvl + '!', '+1 skill point. Open 🎒 Hero to spend it'); break;
    case 'loot': { const R0 = RARITY[d.it.r]; snd('loot'); toast(`<span style="color:${R0.col}">◆ ${R0.name}</span> ${d.it.name}`, d.it.r < 3, R0.col); if (d.it.r >= 3) banner(SLOTS.find(s => s.id === d.it.slot).icon, R0.name.toUpperCase() + ' LOOT!', d.it.name, true); break; }
    case 'equip': toast('⬆ Equipped ' + d.it.name, true); break;
    case 'defeat': snd('lose'); onDefeat(); break;
    case 'storyDone': snd('quest'); toast('📜 <b>Story:</b> ' + d.m.t + ' ✓ +' + (d.m.r.gems || 0) + '💎'); if (d.next) setTimeout(() => showDialog(d.next), 1500); break;
    case 'ach': toast('🏆 <b>Trophy unlocked:</b> ' + d.a.name + ' (claim +' + d.a.gems + '💎)'); snd('loot'); break;
    case 'passTier': toast('🎖️ Royal Pass tier ' + d.t + ' reached! Claim your reward', true); break;
    case 'passMission': snd('quest'); toast('📜 <b>Pass mission:</b> ' + d.m.txt + ' · +' + fmt(d.m.xp) + ' XP'); break;
    case 'portal': snd('zap'); break;
    case 'dungeonIn': snd('horn'); setMood('battle'); break;
    case 'dungeonWin': banner('🏆', 'Dungeon cleared!', '+' + fmt(d.coins) + ' 🪙  +' + d.gems + ' 💎  + Epic loot'); break;
    case 'dungeonFail': banner('💀', 'Dungeon failed', 'You were pulled back to the kingdom', true); break;
    case 'dungeonOut': setMood(G.raid ? 'battle' : 'calm'); break;
    case 'treasure': snd('loot'); toast('⛏️ Treasure! +' + fmt(d.v) + ' 🪙' + d.extra); break;
    case 'victory': banner('👑', 'THE CARROT KING IS DEFEATED!', 'The kingdom is saved! +300 💎'); setTimeout(() => showScreen('sVictory'), 3200); break;
    case 'finished': banner('🏆', 'KINGDOM 100% COMPLETE!', 'You are a legendary ruler!'); break;
  }
}
const STREAKS = { 10: 'KILLING SPREE!', 25: 'RAMPAGE!', 50: 'UNSTOPPABLE!', 100: 'GODLIKE!', 200: 'LEGENDARY!', 300: 'IMMORTAL!', 500: 'CARROT APOCALYPSE!' };
function streakPop(n) { const t = STREAKS[n]; if (!t) return; const el = $('streak'); el.textContent = t; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); snd('streak'); vib(n >= 100 ? [60, 40, 60, 40, 120] : 60); }
let alarmT = -99, alarmOn = 0;
function comboPop(n) { const el = $('comboBig'); el.textContent = n + ' COMBO!'; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }

/* ---------------- HUD ---------------- */
let hudT = 0, miniT = 0, lastCoins = -1;
function padInfo(p) {
  const l = p.l, max = l >= L.padMax(p), nx = Object.assign({}, p, { l: l + 1 });
  const peek = (fn) => { const s = p.l; p.l = l + 1; const r = fn(); p.l = s; return r; };
  switch (p.kind) {
    case 'tower': { const T = TT[p.tt], a = l ? L.towerStats(p) : null, b = L.towerStats(nx); return { icon: T.icon, title: T.name, lvl: l ? 'Level ' + l + ' / 10' : 'Not built', eff: max ? 'Fully upgraded!' : l ? `Damage ${fmt(a.dmg)} → ${fmt(b.dmg)}` : `Build it! Damage ${fmt(b.dmg)}, range ${b.range.toFixed(0)}${T.air ? '' : ' (ground only)'}` }; }
    case 'mine': return { icon: '⛏️', title: 'Gold Mine', lvl: l ? 'Level ' + l + ' / 10' : 'Not built', eff: max ? 'Fully upgraded!' : `Income ${L.mineRate(p).toFixed(1)}/s → ${L.mineRate(nx).toFixed(1)}/s` };
    case 'armory': { const W = L.weapon(), nt = Math.min(7, Math.floor((l + 1) / 5)); return { icon: W.icon, title: 'Armory · ' + W.name, lvl: 'Level ' + (l + 1) + ' / 40', eff: max ? 'Ultimate weapon!' : nt !== W.tier ? `Unlocks: ${WEAP[nt].name}! ${WEAP[nt].icon}` : 'Weapon damage +30%' }; }
    case 'barracks': { const A = L.armyInfo(), B = peek(L.armyInfo); return { icon: '⚔️', title: 'Barracks', lvl: l ? 'Level ' + l + ' / 30' : 'Not built', eff: max ? 'Mighty army!' : A.count ? (B.tier !== A.tier ? `Upgrade army to ${ST[B.tier].name}!` : `Army ${A.count} → ${B.count} ${ST[B.tier].name}`) : `Recruit ${B.count} ${ST[B.tier].name} to ride with you` }; }
    case 'stable': return { icon: '🐎', title: 'Royal Stable', lvl: 'Level ' + l + ' / 10', eff: max ? 'Golden Unicorn!' : '+7% speed, bigger coin magnet' + ([3, 6, 9].includes(l) ? ', NEW HORSE!' : '') };
    case 'smith': { const a = L.heroStats(), b = peek(L.heroStats); return { icon: '🛡️', title: 'Blacksmith', lvl: 'Level ' + l + ' / 15', eff: max ? 'Legendary armor!' : `Knight health ${a.maxhp} → ${b.maxhp}` }; }
    case 'castle': { const a = L.castleStats(), b = peek(L.castleStats); return { icon: '🏰', title: 'Castle Walls', lvl: 'Level ' + l + ' / 10', eff: max ? 'Unbreakable fortress!' : `Castle health ${fmt(a.maxhp)} → ${fmt(b.maxhp)}` }; }
    case 'shrine': { const a = L.stormStats(), b = peek(L.stormStats); return { icon: '⚡', title: 'Storm Shrine', lvl: 'Level ' + l + ' / 10', eff: max ? 'Storm mastered!' : `Storm: ${a.n} → ${b.n} strikes, cooldown ${b.cd.toFixed(0)}s` }; }
    case 'fence': { const a = l ? DF.segMax() : 0, b = peek(DF.segMax); const names = ['Wooden Palisade', 'Wooden Palisade', 'Wooden Palisade', 'Stone Walls', 'Stone Walls', 'Stone Walls', 'Iron Bastion', 'Iron Bastion', 'Iron Bastion', 'Golden Fortress'];
      return { icon: '🧱', title: 'Palisade Walls' + (l ? ' · ' + names[l - 1] : ''), lvl: l ? 'Level ' + l + ' / 10' : 'Not built', eff: max ? 'Unbreakable fortress walls!' : l ? `Wall health ${fmt(a)} → ${fmt(b)} per section` : `Build a ring of walls around the castle (${fmt(b)} health per section). Broken sections rebuild by themselves.` }; }
    case 'traps': { const a = DF.trapStats(), b = peek(DF.trapStats); return { icon: '🪤', title: 'Spring Traps', lvl: l ? 'Level ' + l + ' / 10' : 'Not built', eff: max ? 'Maximum traps!' : `${a.n} → ${b.n} traps inside the walls, launch carrots into the sky` }; }
    case 'bombs': { const a = DF.bombStats(), b = peek(DF.bombStats); return { icon: '💣', title: 'Bomb Field', lvl: l ? 'Level ' + l + ' / 10' : 'Not built', eff: max ? 'Maximum bombs!' : `${a.n} → ${b.n} hidden bombs, re-armed every ${b.re.toFixed(0)}s` }; }
    case 'expand': return { icon: '🚩', title: 'Expand to ' + BIOMES[p.ring + 1].name, lvl: 'Land ' + (p.ring + 1) + ' / 8', eff: 'New land with towers, mines, chests and a new boss' };
    case 'king': return { icon: '👑', title: "Carrot King's Throne", lvl: 'Final battle', eff: 'Stand here to summon the Carrot King!' };
  }
}
const ABK = ['charge', 'slam', 'cry', 'storm'];
function updateHUD(dt) {
  hudT -= dt; tickBanner(dt); tickFloats(dt);
  if (tipT > 0) { tipT -= dt; if (tipT <= 0) $('tip').classList.remove('show'); }
  coinAggT += dt; if (coinAggT > 0.35) { coinAggT = 0; if (coinAgg > 0 && !G.hero.dead) { floatText(G.hero.x, 7.5, G.hero.z, '+' + fmt(coinAgg), 'gold'); coinAgg = 0; } }
  // abilities every frame for smooth sweep
  for (const k of ABK) { const cd = Math.max(0, L.abilityCd(k)), mx = L.abilityMax(k), el = $('ab_' + k); el.style.setProperty('--p', (cd / mx * 360) + 'deg'); el.classList.toggle('ready', cd <= 0); el.querySelector('i').textContent = cd > 0 ? Math.ceil(cd) : ''; }
  // combo
  const cb = $('combo'); if (G.combo.n >= 3) { cb.classList.add('show'); $('comboN').textContent = 'x' + G.combo.n; $('comboBar').style.width = (G.combo.t / 2.6 * 100) + '%'; $('comboMul').textContent = '+' + Math.round((L.comboCoinMul() - 1) * 100) + '% coins'; } else cb.classList.remove('show');
  if (hudT > 0) return; hudT = 0.1; setNight(ENV.night > 0.55);
  const S = G.S;
  const c = Math.floor(S.coins); if (c !== lastCoins) { if (c > lastCoins && lastCoins >= 0) {  } lastCoins = c; $('coinTxt').textContent = fmt(c); }
  $('gemTxt').textContent = fmt(S.gems); $('incTxt').textContent = G.income > 0 ? '+' + G.income.toFixed(G.income < 10 ? 1 : 0) + '/s' : '';
  $('hLvl').textContent = S.hlvl; $('avatar').style.setProperty('--p', (S.xp / SY.xpNeed(S.hlvl) * 360) + 'deg'); $('spDot').classList.toggle('hidden', S.sp <= 0);
  const P = L.progress(); $('progFill').style.width = (P * 58) + 'px'; $('progTxt').textContent = BIOMES[S.ring].name + ' · ' + (P * 100).toFixed(0) + '%';
  const cs = L.castleStats(), cf = Math.max(0, G.castle.hp / cs.maxhp); $('castleFill').style.width = (cf * 100) + '%'; $('castleFill').className = cf > 0.5 ? '' : cf > 0.25 ? 'mid' : 'low'; $('castleTxt').textContent = '🏰 ' + fmt(G.castle.hp) + ' / ' + fmt(cs.maxhp);
  const night = ENV.night > 0.5; $('todIc').textContent = G.raid ? '⚔️' : night ? '🌙' : '☀️';
  const nightNow = isNightTod(G.tod), dawnIn = DE && G.tod >= NIGHT_A ? ((NIGHT_B - G.tod + 1) % 1) / (NIGHT_B - NIGHT_A) * 180 : 0;
  $('todTxt').textContent = G.raid ? (G.raid.blood ? '🩸 ' : G.raid.night ? '🌙 ' : '⚔ ') + DF.raidLeft() + ' left' : G.peaceT > 0 ? '🛡️ ' + mmss(G.peaceT) : G.pending ? '⚔ Incoming!' : nightNow ? 'Dawn ' + mmss(dawnIn) : (DF.bloodMoonNext() ? '🩸 ' : 'Night ') + mmss(G.raidT);
  $('dayTxt').textContent = 'DAY ' + ((S.day || 0) + 1) + ({ rain: ' · 🌧️', storm: ' · ⛈️', snow: ' · ❄️', fog: ' · 🌫️' }[ENV.weather] || '');
  $('dialHand').style.transform = 'rotate(' + (180 + G.tod * 360) + 'deg)';
  { const lv = L.livesInfo(); const lh = '<span>❤️<b>' + lv.hero + '</b></span><span>🏰<b>' + lv.castle + '</b></span>'; if ($('lives').dataset.h !== lh) { $('lives').innerHTML = lh; $('lives').dataset.h = lh; } $('lives').classList.toggle('warn', lv.hero <= 1 || lv.castle <= 1); }
  $('avaIn').textContent = (S.look && S.look.g === 'f') ? '👸' : '🤴';
  { const cd = G.hornCd || 0, el = $('hornCd'); el.classList.toggle('on', cd > 0); el.textContent = cd > 0 ? Math.ceil(cd) : ''; }
  const mainRaid = !!(G.raid && G.raid.night), castleHot = mainRaid && G.castle.hurtT < 1.2 && Math.hypot(G.hero.x, G.hero.z) > 60; if (castleHot || (mainRaid && cf < 0.35)) { alarmOn = Math.max(alarmOn, 1); if (T - alarmT > 7) { alarmT = T; snd('bell'); vib([80, 60, 80]); } }
  $('alarmFx').classList.toggle('on', alarmOn > 0 && mainRaid); $('bloodFx').classList.toggle('on', !!(G.raid && G.raid.blood));
  $('todTxt').className = G.raid ? 'raid' : G.peaceT > 0 ? 'peace' : '';
  const fl = DF.fenceLvl(); if (fl) { const segs = G.def.segs.filter(x => x.L.k === 0 || Math.hypot(x.x - G.hero.x, x.z - G.hero.z) < 140), down = segs.filter(x => x.dead), hp = segs.reduce((a, x) => a + x.hp, 0) / segs.reduce((a, x) => a + x.max, 0), tw = G.pads.filter(p => p.down); const nxt = Math.min(...down.map(x => x.reT), ...tw.map(p => p.reT), 1e9);
    $('defTxt').innerHTML = `🧱 Walls ${Math.round(hp * 100)}%` + (down.length || tw.length ? ` · 🔨 ${down.length + tw.length} rebuilding ${mmss(nxt)}` : ''); $('defTxt').className = down.length ? 'bad' : hp < 0.6 ? 'mid' : ''; $('defTxt').style.display = ''; } else $('defTxt').style.display = 'none';
  $('weatherIc').textContent = { clear: '', rain: '🌧️', storm: '⛈️', snow: '❄️', fog: '🌫️' }[ENV.weather] || '';
  if (G.pending) $('raidWarn').textContent = '⚔ Raid from the ' + DF.dirName(G.pending.angs[0]) + ' in ' + Math.ceil(G.pending.warn) + 's!'; else if (!G.raid && G.raidT < 20 && G.peaceT <= 0) $('raidWarn').textContent = '🌙 Night raid in ' + Math.ceil(G.raidT) + 's!'; else if (G.raid) $('raidWarn').textContent = (G.raid.night ? '🌙 NIGHT RAID! ' : '⚔ RAID! ') + DF.raidLeft() + ' carrots left'; else $('raidWarn').classList.remove('show');
  const sm = CT.currentStory(); $('storyCard').classList.toggle('hidden', !sm || !!G.dungeon); if (sm) { const h = '<em>📜</em><span>' + sm.t + '</span><b class="go">' + (guide && guide.story ? 'GUIDING ➜' : 'GO ➜') + '</b>'; if ($('storyCard').dataset.h !== h) { $('storyCard').innerHTML = h; $('storyCard').dataset.h = h; } $('storyCard').classList.toggle('guiding', !!(guide && guide.story)); }
  const D = G.dungeon; $('dungeonBar').classList.toggle('hidden', !D); if (D) $('dungeonBar').textContent = '🌀 Dungeon · ' + (D.wave <= 3 ? 'Wave ' + Math.max(1, D.wave) + '/3' : 'Guardian') + ' · ' + Math.floor(D.timer / 60) + ':' + String(Math.floor(D.timer % 60)).padStart(2, '0');
  $('dailyDot').classList.toggle('hidden', SY.dailyState().claimed); $('spinDot').classList.toggle('hidden', !SY.spinAvailable());
  // quests
  const qs = S.quests.map((q, qi) => { const pr = L.questProgress(q); return `<div class="q" data-gq="${q.t}"><div class="qt">${q.txt}</div><div class="qb"><i style="width:${pr / q.n * 100}%"></i></div><div class="qr">${fmt(pr)}/${fmt(q.n)} · ${fmt(q.coins)}🪙 ${q.gems}💎</div></div>`; }).join('');
  const cons = DE.contracts(), conH = '<div class="qh">☀️ DAY CONTRACTS</div>' + cons.map(c => { const pr = DE.contractProgress(c); return `<div class="q day ${c.done ? 'done' : ''}" data-gq="${c.t}"><div class="qt">${c.done ? '✅ ' : ''}${c.txt}</div><div class="qb"><i style="width:${pr / c.n * 100}%"></i></div><div class="qr">${fmt(pr)}/${fmt(c.n)} · ${fmt(c.coins)}🪙 ${c.gems}💎</div></div>`; }).join('');
  $('tasksN').textContent = S.quests.length + cons.filter(c => !c.done).length;
  const qsAll = qs + conH; if ($('quests').dataset.h !== qsAll) { $('quests').innerHTML = qsAll; $('quests').dataset.h = qsAll; }
  // pad card
  const p = G.curPad;
  if (p) { const I = padInfo(p), max = p.l >= L.padMax(p), cost = L.padCost(p);
    $('padCard').classList.remove('hidden'); $('pcIcon').textContent = I.icon; $('pcTitle').textContent = I.title; $('pcLvl').textContent = I.lvl; $('pcEff').textContent = I.eff;
    $('pcFill').style.width = max ? '100%' : (p.paid / Math.max(1, cost) * 100) + '%'; $('pcCost').textContent = max ? 'MAX' : p.kind === 'king' ? 'FREE' : (fmt(p.paid) + ' / ' + fmt(cost) + ' 🪙');
    $('pcHint').textContent = max ? '' : (S.coins < 1 && p.paid < cost && cost > 0) ? 'Need more coins! Smash carrots 🥕' : 'Paying…';
  } else $('padCard').classList.add('hidden');
  miniT -= 0.1; if (miniT <= 0) { miniT = 0.3; drawMini(); }
}
function drawMini() {
  const cv = $('mini'), g = cv.getContext('2d'), W = cv.width, VR = 150, sc = W / 2 / VR, hx = G.hero.x, hz = G.hero.z;
  const P = (x, z) => [W / 2 + (x - hx) * sc, W / 2 + (z - hz) * sc];
  g.clearRect(0, 0, W, W); g.save(); g.beginPath(); g.arc(W / 2, W / 2, W / 2 - 2, 0, 7); g.clip(); g.fillStyle = '#1a2236'; g.fillRect(0, 0, W, W);
  const [cx, cy] = P(0, 0);
  for (let k = G.S.ring; k >= 1; k--) { g.fillStyle = '#' + BIOMES[k].c1.toString(16).padStart(6, '0'); g.beginPath(); g.arc(cx, cy, RINGS[k] * sc, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 1; for (let k = 1; k < G.S.ring; k++) { g.beginPath(); g.arc(cx, cy, RINGS[k] * sc, 0, 7); g.stroke(); }
  g.strokeStyle = 'rgba(176,138,90,.85)'; g.lineWidth = 3; for (const a of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) { g.beginPath(); g.moveTo(cx + Math.cos(a) * 16 * sc, cy + Math.sin(a) * 16 * sc); g.lineTo(cx + Math.cos(a) * RINGS[G.S.ring] * sc, cy + Math.sin(a) * RINGS[G.S.ring] * sc); g.stroke(); }
  g.fillStyle = 'rgba(70,150,220,.9)'; for (const l of WATER.lakes) { const [x, y] = P(l.x, l.z); g.beginPath(); g.arc(x, y, Math.max(1.5, l.r * sc), 0, 7); g.fill(); }
  drawWalls(g, cx, cy, sc, 2.5);
  drawMarks(g, P, 1);
  g.fillStyle = '#eee'; g.beginPath(); g.arc(cx, cy, Math.max(3, 11 * sc), 0, 7); g.fill();
  for (const p of G.pads) { if (!L.padVisible(p)) continue; const [x, y] = P(p.dx, p.dz); if (x < -4 || y < -4 || x > W + 4 || y > W + 4) continue; if (p.down) { g.fillStyle = '#ff4a3a'; g.fillRect(x - 2.5, y - 2.5, 5, 5); continue; } if (p.l >= L.padMax(p)) continue; g.fillStyle = G.S.coins >= L.padCost(p) - p.paid ? '#ffd23a' : 'rgba(255,255,255,.55)'; g.fillRect(x - 2, y - 2, 4, 4); }
  for (const c of G.chests) { const [x, y] = P(c.x, c.z); g.fillStyle = '#ffb02a'; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
  if (G.portal) { const [x, y] = P(G.portal.x, G.portal.z); g.fillStyle = '#c07aff'; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); }
  for (const l of G.loot) { const [x, y] = P(l.x, l.z); g.fillStyle = RARITY[l.it.r].col; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
  for (const e of G.enemies) { const [x, y] = P(e.x, e.z); if (x < 0 || y < 0 || x > W || y > W) continue; g.fillStyle = e.raid ? '#ff2a2a' : '#ff9a7a'; const z = e.T.boss ? 6 : 2.6; g.fillRect(x - z / 2, y - z / 2, z, z); }
  g.fillStyle = '#4ad0ff'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(W / 2, W / 2, 4.5, 0, 7); g.fill(); g.stroke();
  g.restore(); g.strokeStyle = G.raid ? 'rgba(255,90,70,.9)' : 'rgba(255,255,255,.6)'; g.lineWidth = 3; g.beginPath(); g.arc(W / 2, W / 2, W / 2 - 2, 0, 7); g.stroke();
}
function edgeArrow(el, wx, wz, on, inset) {
  if (!on) { el.style.display = 'none'; return; }
  const s = R.toScreen(wx, 0, wz), W = innerWidth, H = innerHeight;
  if (s.x > 40 && s.x < W - 40 && s.y > 110 && s.y < H - 60) { el.style.display = 'none'; return; }
  const cx = W / 2, cy = H / 2, a = Math.atan2(s.y - cy, s.x - cx), k = Math.min((W / 2 - 44) / Math.abs(Math.cos(a) || 1e-6), (H / 2 - inset) / Math.abs(Math.sin(a) || 1e-6));
  el.style.display = 'block'; el.style.transform = `translate(${cx + Math.cos(a) * k}px,${cy + Math.sin(a) * k}px) translate(-50%,-50%) rotate(${a}rad)`;
}
const repairEls = [];
function updateRepairLabels() {
  let n = 0; const put = (x, y, z, t, ic) => { if (n >= 12) return; const p = R.toScreen(x, y, z); if (p.behind || p.x < -40 || p.x > innerWidth + 40 || p.y < 60 || p.y > innerHeight) return; let el = repairEls[n]; if (!el) { el = document.createElement('div'); el.className = 'repair'; $('floats').appendChild(el); repairEls[n] = el; } el.style.display = ''; el.textContent = ic + ' ' + mmss(t); el.style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-50%)`; n++; };
  if (mode === 'play' && G.def && !G.dungeon) { if (DF.fenceUp()) for (const sg of G.def.segs) if (sg.dead) put(sg.x, 6, sg.z, sg.reT, '🔨'); for (const p of G.pads) if (p.down) put(p.x, 7, p.z, p.reT, '🔨'); const BS = DF.bombStats(); G.def.bombs.forEach((b, k) => { if (k < BS.n && !b.armed) put(b.x, 2, b.z, b.reT, '💣'); }); }
  for (let i = n; i < repairEls.length; i++) repairEls[i].style.display = 'none';
}
function updateEdgeArrows() {
  const gp = G.guide && G.guide.pad; edgeArrow($('guideEdge'), gp ? gp.dx : 0, gp ? gp.dz : 0, mode === 'play' && gp && G.S.coins >= G.guide.cost * 0.999 && G.curPad !== gp, 90);
  const RA = (G.raid || G.pending) ? raidAngs : []; for (let i = 0; i < 3; i++) { const el = $('raidArrow' + (i || '')), a = RA[i]; let tx = 0, tz = 0; if (a !== undefined) { tx = Math.cos(a) * 80; tz = Math.sin(a) * 80; const grp = G.enemies.filter(e => e.raid && Math.abs(Math.atan2(Math.sin(Math.atan2(e.z, e.x) - a), Math.cos(Math.atan2(e.z, e.x) - a))) < 0.6); if (grp.length) { tx = grp.reduce((s, e) => s + e.x, 0) / grp.length; tz = grp.reduce((s, e) => s + e.z, 0) / grp.length; } } edgeArrow(el, tx, tz, a !== undefined && mode === 'play', 140); }
  updateRepairLabels();
}

/* ---------------- screens ---------------- */
const SCREENS = ['sTitle', 'sMenu', 'sShop', 'sDefeat', 'sVictory', 'sHelp', 'sNew', 'sHero', 'sDaily', 'sSpin', 'sSettings', 'sOffline', 'sItem', 'sColl', 'sAch', 'sPass', 'sPrestige', 'sDialog', 'sOver', 'sCreate', 'sMap', 'sFood', 'sGames', 'sMini'];
let backTo = null;
function showScreen(id, back) {
  for (const s of SCREENS) $(s).classList.toggle('hidden', s !== id);
  $('hud').classList.toggle('hidden', mode === 'title' || mode === 'boot');
  if (id && id !== 'sTitle' && mode === 'play') mode = 'paused';
  backTo = back || (mode === 'title' ? 'sTitle' : 'sMenu');
  refreshScreens();
}
function closeScreens() { for (const s of SCREENS) $(s).classList.add('hidden'); $('hud').classList.remove('hidden'); mode = 'play'; R.setCamMode('normal'); }
function goBack() { if (backTo === 'play') closeScreens(); else showScreen(backTo); }
const LAND_IC = ['', '🌿', '🌲', '🌾', '🏜️', '❄️', '🍄', '💎', '🌋'];
function renderPause() {
  if (!G.S || !G.def) return; const S = G.S, P = L.progress(), cs = L.castleStats(), segs = G.def.segs;
  const wall = DF.fenceUp() ? Math.round(segs.reduce((a, x) => a + x.hp, 0) / segs.reduce((a, x) => a + x.max, 0) * 100) + '%' + (segs.some(x => x.dead) ? ' 🔨' : '') : 'Not built';
  const raid = G.raid ? 'Under attack!' : G.peaceT > 0 ? '🛡️ Peace ' + mmss(G.peaceT) : 'Night in ' + mmss(G.raidT);
  $('pmCard').innerHTML = `<div class="land"><div class="li">${LAND_IC[S.ring]}</div><div><b>${BIOMES[S.ring].name}</b><small>Land ${S.ring} / 8 · Kingdom ${(P * 100).toFixed(1)}%</small></div></div><div class="pb"><i style="width:${P * 100}%"></i></div>
    <div class="lv5"><span>❤️ Hearts ${L.livesInfo().hero}/3</span><span>🏰 Lives ${L.livesInfo().castle}/3</span><span>☀️ Day ${(S.day || 0) + 1}</span></div>
    <div class="st"><span>🏰 Castle</span><b>${fmt(G.castle.hp)} / ${fmt(cs.maxhp)}</b></div><div class="st"><span>🧱 Walls</span><b>${wall}</b></div><div class="st"><span>⚔ Raids</span><b>${raid}</b></div><div class="st"><span>⏱ Played</span><b>${fmtTime(S.time)}</b></div>`;
}
function refreshScreens() {
  document.querySelectorAll('.gemTxt').forEach(e => e.textContent = fmt(G.S.gems)); document.querySelectorAll('.coinTxt2').forEach(e => e.textContent = fmt(G.S.coins));
  const sv = loadSave(); $('continueBtn').classList.toggle('fresh', !sv); $('newBtn').classList.toggle('hidden', !sv); $('continueSub').textContent = sv ? `${BIOMES[sv.ring || 1].name} · Hero Lv ${sv.hlvl || 1} · ${fmtTime(sv.time || 0)}` : '';
  const ptier = CT.passTier(); $('tPassTxt').textContent = `Tier ${ptier} / ${PASS_TIERS} · ends in ${CT.passDaysLeft()}d` + (CT.passState().prem ? ' · 👑 Premium' : ''); $('tPassFill').style.width = (ptier / PASS_TIERS * 100) + '%';
  $('tDaily').classList.toggle('glow', !SY.dailyState().claimed); $('tSpin').classList.toggle('glow', SY.spinAvailable());
  $('achDotT').classList.toggle('hidden', !CT.achUnclaimed());
  $('tLvl').textContent = G.S.hlvl; $('tPower').textContent = '⚔ Power ' + fmt(SY.gearPower() + G.S.hlvl * 10) + (G.S.crowns ? ' · 👑' + G.S.crowns : '');
  if (!$('sMenu').classList.contains('hidden')) renderPause();
}
const mmss = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const fmtTime = s => { s = Math.floor(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? `${h}h ${m}m` : `${m}m ${s % 60}s`; };

/* ---- hero screen: gear / skills / stats ---- */
let heroTab = 'gear';
function renderHero() {
  document.querySelectorAll('#sHero .tab').forEach(b => b.classList.toggle('on', b.dataset.t === heroTab));
  const S = G.S, B = G.B, box = $('heroBody');
  if (heroTab === 'gear') {
    let h = `<div class="slots">` + SLOTS.map(sl => { const it = S.inv.find(x => x.id === S.eq[sl.id]); return `<div class="slot" data-id="${it ? it.id : ''}" style="${it ? 'border-color:' + RARITY[it.r].col : ''}"><div class="si">${sl.icon}</div><div class="sn">${it ? it.name : sl.name}</div></div>`; }).join('') + `</div>`;
    h += `<div class="invHead"><b>Bag ${S.inv.length}/60</b><button class="mini" id="salvJunk">♻ Salvage common/uncommon</button></div><div class="inv">`;
    h += S.inv.slice().sort((a, b) => b.r - a.r || SY.itemScore(b) - SY.itemScore(a)).map(it => `<div class="it ${S.eq[it.slot] === it.id ? 'eq' : ''}" data-id="${it.id}" style="border-color:${RARITY[it.r].col};background:linear-gradient(180deg,${RARITY[it.r].col}33,rgba(0,0,0,.3))"><span>${SLOTS.find(s => s.id === it.slot).icon}</span><small>${RARITY[it.r].name[0]}</small></div>`).join('') + `</div>`;
    if (!S.inv.length) h += `<div class="sub">Loot drops from carrots, bosses and chests. Rarer items glow with a light beam.</div>`;
    box.innerHTML = h;
    box.querySelectorAll('[data-id]').forEach(el => el.onclick = () => { if (el.dataset.id) showItem(el.dataset.id); });
    const sj = $('salvJunk'); if (sj) sj.onclick = () => { const r = SY.salvageJunk(); toast(`♻ Salvaged ${r.n} items for ${fmt(r.v)} coins`); renderHero(); };
  } else if (heroTab === 'skills') {
    let h = `<div class="spLine">Skill points: <b>${S.sp}</b> &nbsp;·&nbsp; Hero level ${S.hlvl}<button class="mini" id="skReset">Reset</button></div><div class="trees">`;
    for (const tree of ['Ranger', 'Warrior', 'Lord']) { h += `<div class="tree"><h4>${tree} <small>${SY.treePoints(tree)}</small></h4>`; for (const sk of SKILLS.filter(s => s.tree === tree)) { const r = SY.skillRank(sk.id), can = SY.canLearn(sk), lock = sk.req && SY.treePoints(tree) < sk.req; h += `<button class="skill ${can ? 'can' : ''} ${lock ? 'lock' : ''} ${r >= sk.max ? 'max' : ''}" data-s="${sk.id}"><span class="ski">${lock ? '🔒' : sk.icon}</span><b>${sk.name}</b><small>${sk.desc}</small><em>${r}/${sk.max}</em></button>`; } h += `</div>`; }
    box.innerHTML = h + `</div>`;
    box.querySelectorAll('[data-s]').forEach(el => el.onclick = () => { if (SY.learn(el.dataset.s)) { snd('level'); renderHero(); } });
    $('skReset').onclick = () => { SY.resetSkills(); renderHero(); };
  } else {
    const W = L.weapon(), hs = L.heroStats(), A = L.armyInfo();
    const rows = [['Weapon', W.name + ' +' + W.sub], ['Damage', fmt(W.dmg)], ['Fire rate', W.rate.toFixed(1) + '/s'], ['Crit', B.crit.toFixed(0) + '% · x' + (1 + B.critD / 100).toFixed(1)], ['Health', fmt(hs.maxhp)], ['Speed', hs.spd.toFixed(1)], ['Magnet', hs.mag.toFixed(0)], ['Army', A.count ? A.count + ' ' + ST[A.tier].name : 'None'],
      ['Coin bonus', '+' + (B.coin || 0).toFixed(0) + '%'], ['Tower bonus', '+' + (B.tdmg || 0).toFixed(0) + '%'], ['Loot luck', '+' + (B.luck || 0).toFixed(0) + '%'], ['Cooldowns', '-' + (B.cdr || 0).toFixed(0) + '%'],
      ['Carrots smashed', S.st.kills.toLocaleString('en')], ['Best combo', S.st.bestCombo], ['Bosses', S.st.bosses], ['Raids survived', S.st.raids], ['Chests', S.st.chests], ['Loot found', S.st.loot || 0], ['Play time', fmtTime(S.time)], ['Kingdom', (L.progress() * 100).toFixed(1) + '%']];
    box.innerHTML = `<div class="statsGrid">${rows.map(r => `<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div>`;
  }
}
function showItem(id) {
  const it = G.S.inv.find(x => x.id === id); if (!it) return; const R0 = RARITY[it.r], eq = G.S.eq[it.slot] === it.id, cur = G.S.inv.find(x => x.id === G.S.eq[it.slot]);
  $('itemBody').innerHTML = `<div class="itemCard" style="border-color:${R0.col}"><div class="big">${SLOTS.find(s => s.id === it.slot).icon}</div><div style="color:${R0.col};font-weight:900">${R0.name} · Item level ${it.lvl}</div><h3>${it.name}</h3>${Object.keys(it.st).map(k => `<div class="afx">+${it.st[k]}% ${AFFIX[k].name}</div>`).join('')}${cur && !eq ? `<div class="cmp">Score ${SY.itemScore(it).toFixed(1)} vs equipped ${SY.itemScore(cur).toFixed(1)}</div>` : ''}</div>`;
  $('itEquip').classList.toggle('hidden', eq); $('itEquip').onclick = () => { SY.equip(id); snd('level'); showScreen('sHero', backTo === 'sHero' ? 'play' : backTo); renderHero(); };
  $('itSalv').textContent = '♻ Salvage (+' + fmt(SY.salvageValue(it)) + ')'; $('itSalv').onclick = () => { SY.salvage(id); showScreen('sHero', 'play'); renderHero(); };
  $('itBack').onclick = () => { showScreen('sHero', 'play'); renderHero(); };
  showScreen('sItem', 'sHero');
}
/* ---- shop ---- */
let shopTab = 'deals';
function renderShop() {
  document.querySelectorAll('#sShop .tab').forEach(b => b.classList.toggle('on', b.dataset.t === shopTab));
  const ms = SY.shopDealsReset(), hh = Math.floor(ms / 3600000), mm = Math.floor(ms % 3600000 / 60000);
  $('dealTimer').textContent = shopTab === 'deals' ? `Limited deals refresh in ${hh}h ${mm}m` : shopTab === 'coins' ? 'Coin packs grow with your kingdom' : '';
  $('shopList').innerHTML = SHOP.filter(i => i.tab === shopTab).map(i => {
    const owned = i.once && G.S.shop[i.id], used = i.timed && G.S.shop[i.id] === Math.floor(Date.now() / (6 * 3600 * 1000));
    const est = i.coinMin ? ` (≈${fmt(L.earnRate() * 60 * i.coinMin)} 🪙)` : '';
    const btn = owned ? 'OWNED' : used ? 'BOUGHT' : i.gemCost ? '💎 ' + fmt(i.gemCost) : `<s>${i.price}</s> FREE`;
    return `<div class="sitem ${i.tag ? 'tagged' : ''}">${i.tag ? `<div class="tag">${i.tag}</div>` : ''}<div class="sic">${i.icon}</div><div class="sinf"><b>${i.name}</b><small>${i.desc}${est}</small></div><button data-b="${i.id}" ${owned || used ? 'disabled' : ''}>${btn}</button></div>`;
  }).join('');
  $('shopList').querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const r = SY.shopBuy(b.dataset.b); if (r && r.ok) { snd('big'); toast('🛒 ' + r.msg); } else if (r) toast('⚠ ' + r.msg); renderShop(); refreshScreens(); });
}
/* ---- daily ---- */
function renderDaily() {
  const st = SY.dailyState();
  $('dailyGrid').innerHTML = DAILY.map((d, i) => { const got = i < st.day || (st.claimed && i === st.day), cur = i === st.day && !st.claimed;
    const txt = d.coins ? fmt(L.earnRate() * 60 * d.coins) + ' 🪙' : d.gems ? d.gems + ' 💎' + (d.item ? '<br>+ Epic gear' : '') : d.spins + ' spins';
    return `<div class="day ${got ? 'got' : ''} ${cur ? 'cur' : ''} ${i === 6 ? 'd7' : ''}"><b>Day ${i + 1}</b><div>${i === 6 ? '👑' : d.gems ? '💎' : d.spins ? '🎡' : '🪙'}</div><small>${txt}</small>${got ? '<em>✓</em>' : ''}</div>`; }).join('');
  $('claimDaily').disabled = st.claimed; $('claimDaily').textContent = st.claimed ? 'Come back tomorrow!' : 'Claim Day ' + (st.day + 1);
}
/* ---- spin wheel ---- */
let wheelAng = 0, spinning = false;
let bulbT = 0, spinBulbs = null;
function drawWheel() {
  const cv = $('wheel'), g = cv.getContext('2d'), S = cv.width, r = S / 2 - 8, n = SPIN.length; g.clearRect(0, 0, S, S);
  g.save(); g.translate(S / 2, S / 2); g.rotate(wheelAng);
  SPIN.forEach((s, i) => { const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2, gr = g.createRadialGradient(0, 0, 30, 0, 0, r); gr.addColorStop(0, '#fff'); gr.addColorStop(0.35, s.col); gr.addColorStop(1, s.col);
    g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r, a0, a1); g.closePath(); g.fillStyle = gr; g.fill(); g.strokeStyle = '#fff6d0'; g.lineWidth = 4; g.stroke();
    g.save(); g.rotate((a0 + a1) / 2); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 20px system-ui'; g.fillStyle = '#2a1030'; g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 4; g.strokeText(s.label, r * 0.5, 0); g.fillText(s.label, r * 0.5, 0);
    g.translate(r * 0.82, 0); g.rotate(Math.PI / 2); g.font = '46px sans-serif'; g.fillText(s.ic || '🎁', 0, 0); g.restore(); });
  g.restore();
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, on = (i + Math.floor(bulbT * (spinning ? 14 : 3))) % 2 === 0; g.beginPath(); g.arc(S / 2 + Math.cos(a) * (r + 1), S / 2 + Math.sin(a) * (r + 1), 7, 0, 7); g.fillStyle = on ? '#fff8c0' : '#a86a10'; g.shadowColor = '#ffd23a'; g.shadowBlur = on ? 14 : 0; g.fill(); }
  g.shadowBlur = 0; const hub = g.createRadialGradient(S / 2 - 8, S / 2 - 8, 4, S / 2, S / 2, 44); hub.addColorStop(0, '#fff8d0'); hub.addColorStop(1, '#d8a020'); g.beginPath(); g.arc(S / 2, S / 2, 42, 0, 7); g.fillStyle = hub; g.fill(); g.lineWidth = 5; g.strokeStyle = '#8a5a00'; g.stroke();
  g.font = '40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('🥕', S / 2, S / 2 + 2);
}
function renderSpin() { if (!spinBulbs) spinBulbs = setInterval(() => { if ($('sSpin').classList.contains('hidden')) return; bulbT += 0.1; if (!spinning) drawWheel(); }, 100);
  drawWheel(); const today = SY.spinAvailable(); $('spinInfo').innerHTML = `🎟️ Tokens: <b>${G.S.spin.tokens}</b> · ${G.S.spin.lastFree !== dayKeyNow() ? '<b style="color:#7aff5a">Free spin ready!</b>' : 'Free spin used today'}`; $('spinBtn').disabled = !today || spinning; }
const dayKeyNow = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
function doSpinAnim() {
  if (spinning) return; const r = SY.doSpin(); if (!r) { toast('🎟️ No spins left. Come back tomorrow!', true); return; } spinning = true; $('spinWin').classList.add('hidden'); renderSpin();
  const n = SPIN.length, TAU = Math.PI * 2, target = -Math.PI / 2 - (r.idx + 0.5) / n * TAU + (Math.random() - 0.5) * 0.6 * TAU / n, start = wheelAng;
  const end = start - (((start - target) % TAU) + TAU) % TAU - TAU * 7;
  const t0 = performance.now(), D = 5200; let lastSeg = -1;
  const step = now => { const f = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - f, 4); wheelAng = start + (end - start) * e; bulbT += 0.016; drawWheel();
    const seg = Math.floor(((((-Math.PI / 2 - wheelAng) % TAU) + TAU) % TAU) / TAU * n); if (seg !== lastSeg) { lastSeg = seg; snd('tick'); const p = $('spinPtr'); p.classList.remove('flick'); void p.offsetWidth; p.classList.add('flick'); }
    if (f < 1) requestAnimationFrame(step);
    else { spinning = false; const s = SPIN[r.idx], big = s.w || s.t === 'item' && s.v >= 3; snd(big ? 'big' : 'level'); vib(big ? [80, 40, 160] : 60); confettiDom(big ? 90 : 40);
      $('spinWin').innerHTML = `<span class="wi">${s.ic}</span><b>${big ? 'WOW!' : 'YOU WON!'}</b><small>${r.got}</small>`; $('spinWin').classList.remove('hidden'); setTimeout(() => { $('spinWin').classList.add('hidden'); renderSpin(); }, 2600); refreshScreens(); } };
  requestAnimationFrame(step);
};
function confettiDom(n) { const box = document.body; for (let i = 0; i < n; i++) { const c = document.createElement('i'); c.className = 'cfd'; c.style.left = (Math.random() * 100) + 'vw'; c.style.background = ['#ff4a5a', '#ffd23a', '#4ad0ff', '#7aff5a', '#ff7ae0'][i % 5]; c.style.animationDuration = (1.4 + Math.random() * 1.4) + 's'; c.style.animationDelay = (Math.random() * 0.4) + 's'; box.appendChild(c); setTimeout(() => c.remove(), 3400); } }
/* ---- settings ---- */
function renderSettings() {
  document.querySelectorAll('[data-q]').forEach(b => b.classList.toggle('on', b.dataset.q === SET.quality));
  $('volMusic').value = SET.music * 100; $('volSfx').value = SET.sfx * 100; $('tAim').checked = SET.manualAim; $('tEquip').checked = SET.autoEquip; $('tIntro').checked = SET.intro;
  $('codeMsg').textContent = '';
}
function onDefeat() {
  mode = 'over'; const sv = loadSave();
  $('defeatSub').textContent = sv ? `Your last checkpoint: ${BIOMES[sv.ring || 1].name}, hero level ${sv.hlvl || 1}, ${fmtTime(sv.time || 0)} played.` : 'No checkpoint yet. You will start a new kingdom.';
  setTimeout(() => showScreen('sDefeat'), 1200);
}
function startFrom(save) {
  L.initGame(save); Object.assign(G.S.set, { manualAim: SET.manualAim, autoEquip: SET.autoEquip }); R.rebuildAll();
  lastCoins = -1; raidAngs = []; $('raidWarn').classList.remove('show'); setMood('calm');
  mode = 'play'; closeScreens(); saveAge = 0; if (!save) checkpoint(false);
  const off = SY.offlineEarnings();
  if (off) { $('offTxt').textContent = `You were away for ${fmtTime(off.secs)}. Your gold mines earned:`; $('offCoins').textContent = fmt(off.coins) + ' 🪙'; offlineAmt = off.coins; showScreen('sOffline', 'play'); }
  aimZone(); refreshScreens();
  R.setZoom(SET.zoom || 1); guide = null;
  if (!G.S.look) { setTimeout(() => openCreator(null), save ? 300 : 900); return; }
  if (!save && !off) setTimeout(() => { if (mode === 'play') showDialog(CT.currentStory()); }, 1500);
}
let offlineAmt = 0;
function aimZone() { $('aimHint').classList.toggle('hidden', !SET.manualAim); }

function bind() {
  const on = (id, f) => $(id).addEventListener('click', e => { initAudio(); f(e); });
  on('continueBtn', () => startFrom(loadSave()));
  on('newBtn', () => { if (loadSave()) showScreen('sNew', 'sTitle'); else startFrom(null); });
  on('newYes', () => startFrom(null)); on('newNo', () => showScreen('sTitle'));
  for (const [id, scr, fn] of [['tDaily', 'sDaily', renderDaily], ['tSpin', 'sSpin', renderSpin], ['tShop', 'sShop', renderShop], ['tHero', 'sHero', renderHero], ['tSettings', 'sSettings', renderSettings], ['tColl', 'sColl', renderColl], ['tAch', 'sAch', renderAch], ['tPass', 'sPass', () => { renderPass.scrolled = false; renderPass(); }], ['mColl', 'sColl', renderColl], ['mAch', 'sAch', renderAch], ['mPass', 'sPass', renderPass], ['mPrestige', 'sPrestige', renderPrestige],
    ['tHeroNav', 'sHero', renderHero], ['tCollNav', 'sColl', () => { collTab = 'mount'; renderColl(); }], ['tPassNav', 'sPass', renderPass], ['tHelpNav', 'sHelp', null],
    ['hShop', 'sShop', renderShop], ['hHero', 'sHero', renderHero], ['hDaily', 'sDaily', renderDaily], ['hSpin', 'sSpin', renderSpin],
    ['mShop', 'sShop', renderShop], ['mHero', 'sHero', renderHero], ['mDaily', 'sDaily', renderDaily], ['mSpin', 'sSpin', renderSpin], ['mSettings', 'sSettings', renderSettings], ['mHelp', 'sHelp', null]])
    on(id, () => { const back = mode === 'title' ? 'sTitle' : id[0] === 'h' ? 'play' : 'sMenu'; showScreen(scr, back); if (fn) fn(); });
  document.querySelectorAll('.backBtn').forEach(b => b.addEventListener('click', () => { initAudio(); goBack(); }));
  on('menuBtn', () => showScreen('sMenu', 'play')); on('resumeBtn', closeScreens); on('resumeX', closeScreens);
  const doSave = () => { if (safeToSave()) checkpoint(true); else toast('⚠ Can\'t save during a raid or when the castle is badly damaged'); };
  on('saveBtn', doSave); on('mSave', doSave);
  on('mQuit', () => { if (safeToSave()) checkpoint(false); mode = 'title'; setMood('calm'); showScreen('sTitle'); });
  on('loadCk', () => startFrom(loadSave())); on('victoryOk', closeScreens);
  on('dlgOk', () => goBack());
  on('miniBtn', () => openMap('play')); on('mMap', () => openMap('sMenu')); on('mapX', () => goBack());
  on('mLook', () => openCreator('sMenu'));
  on('mPhoto', () => { closeScreens(); mode = 'photo'; R.setCamMode('photo'); $('hud').classList.add('hidden'); $('photoUI').classList.remove('hidden'); });
  on('photoX', () => { R.setCamMode('normal'); $('photoUI').classList.add('hidden'); closeScreens(); });
  on('hornBtn', () => { if (!L.useHorn()) toast(G.hornCd > 0 ? '📯 The recall horn needs ' + Math.ceil(G.hornCd) + 's to recharge' : '📯 Can\'t recall right now', true); });
  $('tasksHead').onclick = () => { $('tasks').classList.toggle('closed'); SET.tasksClosed = $('tasks').classList.contains('closed'); saveSet(); };
  if (SET.tasksClosed !== false) $('tasks').classList.add('closed');
  $('quests').addEventListener('click', e => { const q = e.target.closest('[data-gq]'); if (q) { initAudio(); startGuide(q.dataset.gq, false); } });
  on('ovCont', () => { if (L.continueGame(false)) { snd('big'); closeScreens(); checkpoint(false); } else toast('⚠ Not enough gems', true); });
  on('ovNew', () => { const look = G.S.look; try { localStorage.removeItem(SAVE_KEY); } catch (e) { } startFrom(null); G.S.look = look; R.rebuildAll(); checkpoint(false); });
  document.querySelectorAll('#crTabs button').forEach(b => b.onclick = () => { crTab = b.dataset.t; renderCreator(); });
  for (const g of ['m', 'f']) on(g === 'm' ? 'crM' : 'crF', () => { G.S.look = Object.assign({}, G.S.look, { g, beard: g === 'f' ? 0 : (G.S.look.beard || 2), hair: g === 'f' && G.S.look.hair === 0 ? 1 : G.S.look.hair }); renderCreator(); });
  on('crRand', () => { const O = R.LOOK_OPTS, r = a => Math.floor(Math.random() * a.length), g = Math.random() < 0.5 ? 'm' : 'f'; G.S.look = { g, skin: r(O.skin), hair: r(O.hair), hairC: r(O.hairC), eyes: r(O.eyes), beard: g === 'f' ? 0 : r(O.beard), paint: Math.random() < 0.6 ? 0 : r(O.paint) }; snd('level'); renderCreator(); });
  on('crGo', () => { snd('big'); closeCreator(); });
  on('visitBtn', () => { initAudio(); if (G.raid || G.pending) { toast('⚔ You can\'t visit the castle during a raid!', true); return; } if (G.dungeon || G.kingActive) return; snd('door'); CI.enterCastle(); document.body.classList.add('incastle'); R.setZoom(Math.min(0.55, SET.zoom || 1)); toast('🏰 Welcome home, Your Majesty! Walk up to people to greet them', true); });
  on('cinExit', leaveCastle);
  on('mGames', () => { renderGames(); showScreen('sGames', 'sMenu'); });
  on('mgQuit', () => { MG.stopGame(); goBack(); });
  $('cinPanel').addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; initAudio(); const a = b.dataset.a, v = b.dataset.v;
    if (a === 'up') { if (!CI.upgrade(v)) toast('⚠ Not enough coins', true); cinKey = ''; }
    else if (a === 'eat') { renderFood(); showScreen('sFood', 'play'); }
    else if (a === 'games') { renderGames(); showScreen('sGames', 'play'); }
    else if (a === 'greet') { const n = CI.npcList()[+v]; if (n) CI.greet(n); }
    else if (a === 'king') { showDialog(CT.currentStory()); } });
  $('foodList').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; const r = CI.eat(b.dataset.f); if (r === 'coins') toast('⚠ Not enough coins', true); else if (r === 'locked') toast('🔒 Upgrade the Royal Kitchen first', true); renderFood(); });
  $('gamesList').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; startMini(b.dataset.g); }); $('kingTalk').onclick = () => $('kingTalk').classList.remove('show'); $('storyCard').onclick = () => { initAudio(); const m = CT.currentStory(); if (!m) return; if (guide && guide.story) { guide = null; return; } showDialog(m); startGuide(STORY_G[STORY.indexOf(m)] || 'castle', true); };
  on('passPrem', () => { CT.passState().prem = true; snd('big'); banner('👑', 'PREMIUM PASS UNLOCKED!', 'Exclusive mounts, pet, skins and +25% pass XP'); renderPass(); });
  on('passClaimAll', () => { const r = CT.claimAllPass(); if (r.length) { snd('big'); toast('🎁 ' + r.slice(0, 6).join(', ') + (r.length > 6 ? ' and ' + (r.length - 6) + ' more' : '')); renderPass(); refreshScreens(); } });
  document.querySelectorAll('#passTabs .tab').forEach(b => b.onclick = () => { passTab = b.dataset.t; renderPass(); });
  on('presGo', () => { if (!CT.canPrestige()) return; const ns = CT.prestigeSave(); try { localStorage.setItem(SAVE_KEY, JSON.stringify(ns)); } catch (e) { } startFrom(ns); banner('👑', 'KINGDOM ASCENDED!', 'Crowns: ' + G.S.crowns + '. Rebuild stronger than ever!'); });
  document.querySelectorAll('#sColl .tab').forEach(b => b.onclick = () => { collTab = b.dataset.t; renderColl(); });
  on('claimDaily', () => { const r = SY.claimDaily(); if (r) { snd('big'); toast('🎁 Day ' + (r.day + 1) + ': ' + r.got.join(', ')); renderDaily(); refreshScreens(); } });
  on('spinBtn', doSpinAnim);
  on('offOk', () => { G.S.coins += offlineAmt; snd('coin'); closeScreens(); }); on('offX2', () => { G.S.coins += offlineAmt * 2; snd('big'); closeScreens(); });
  document.querySelectorAll('#sHero .tab').forEach(b => b.onclick = () => { heroTab = b.dataset.t; renderHero(); });
  document.querySelectorAll('#sShop .tab').forEach(b => b.onclick = () => { shopTab = b.dataset.t; renderShop(); });
  document.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { if (SET.quality === b.dataset.q) return; SET.quality = b.dataset.q; saveSet(); if (G.S && mode !== 'title') checkpoint(false); toast('Restarting with ' + b.dataset.q + ' graphics…'); setTimeout(() => location.reload(), 600); });
  $('volMusic').oninput = e => { SET.music = e.target.value / 100; saveSet(); }; $('volSfx').oninput = e => { SET.sfx = e.target.value / 100; saveSet(); };
  $('tAim').onchange = e => { SET.manualAim = e.target.checked; saveSet(); aimZone(); }; $('tEquip').onchange = e => { SET.autoEquip = e.target.checked; saveSet(); }; $('tIntro').onchange = e => { SET.intro = e.target.checked; saveSet(); };
  on('codeGo', () => { const r = L.redeem($('codeIn').value); $('codeMsg').textContent = r.msg; $('codeMsg').className = r.ok ? 'ok' : 'bad'; if (r.ok) { snd('big'); refreshScreens(); } });
  $('codeIn').addEventListener('keydown', e => { if (e.key === 'Enter') $('codeGo').click(); });
  on('resetBtn', () => { if (confirmReset) { try { localStorage.removeItem(SAVE_KEY); } catch (e) { } location.reload(); } else { confirmReset = true; $('resetBtn').textContent = 'Tap again to delete everything'; } });
  for (const k of ABK) $('ab_' + k).addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); initAudio(); if (mode === 'play') L.useAbility(k); });
  // joysticks: left/whole screen = move, right half = aim (manual aim mode)
  const cv = $('c'); const mv = { id: null, ox: 0, oy: 0 }, am = { id: null, ox: 0, oy: 0 };
  const pts = new Map(); let pinch = null, drag = null;
  const zoomTo = z => { SET.zoom = Math.max(0.3, Math.min(1.3, z)); R.setZoom(SET.zoom); };
  cv.addEventListener('pointerdown', e => { pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (mode === 'create' || mode === 'photo') { drag = { x: e.clientX }; }
    if (pts.size === 2 && (mode === 'play' || mode === 'photo')) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: SET.zoom || 1 };
      if (mv.id !== null) { mv.id = null; G.joy.x = G.joy.z = 0; $('joy').style.display = 'none'; } if (am.id !== null) { am.id = null; G.aimStick.x = G.aimStick.z = 0; $('joyA').style.display = 'none'; } } }, true);
  cv.addEventListener('pointermove', e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pts.size >= 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); zoomTo(pinch.z * pinch.d / Math.max(20, d)); return; }
    if (drag && mode === 'create') { G.hero.face -= (e.clientX - drag.x) * 0.012; drag.x = e.clientX; }
    if (drag && mode === 'photo') { R.rotatePhoto((e.clientX - drag.x) * 0.008); drag.x = e.clientX; } }, true);
  const pEnd = e => { pts.delete(e.pointerId); if (pts.size < 2) { if (pinch) saveSet(); pinch = null; } if (!pts.size) drag = null; };
  cv.addEventListener('pointerup', pEnd, true); cv.addEventListener('pointercancel', pEnd, true);
  cv.addEventListener('wheel', e => { if (mode === 'play' || mode === 'photo') { zoomTo((SET.zoom || 1) * (e.deltaY > 0 ? 1.08 : 0.92)); saveSet(); } }, { passive: true });
  cv.addEventListener('pointerdown', e => { initAudio(); if (mode !== 'play' || pts.size > 1) return;
    if (SET.manualAim && e.clientX > innerWidth * 0.5 && am.id === null) { am.id = e.pointerId; am.ox = e.clientX; am.oy = e.clientY; try { cv.setPointerCapture(e.pointerId); } catch (_) { } showJoy('joyA', am.ox, am.oy, 0, 0); return; }
    if (mv.id !== null) return; mv.id = e.pointerId; mv.ox = e.clientX; mv.oy = e.clientY; try { cv.setPointerCapture(e.pointerId); } catch (_) { } showJoy('joy', mv.ox, mv.oy, 0, 0); });
  cv.addEventListener('pointermove', e => { if (pinch) return; const j = e.pointerId === mv.id ? mv : e.pointerId === am.id ? am : null; if (!j) return; let dx = e.clientX - j.ox, dy = e.clientY - j.oy; const d = Math.hypot(dx, dy), Rr = 60;
    if (d > Rr) { j.ox += dx / d * (d - Rr); j.oy += dy / d * (d - Rr); dx = e.clientX - j.ox; dy = e.clientY - j.oy; }
    let jx = dx / Rr, jz = dy / Rr; if (Math.hypot(jx, jz) < 0.12) jx = jz = 0;
    if (j === mv) { G.joy.x = jx; G.joy.z = jz; showJoy('joy', j.ox, j.oy, dx, dy); } else { G.aimStick.x = jx; G.aimStick.z = jz; showJoy('joyA', j.ox, j.oy, dx, dy); } });
  const end = e => { if (e.pointerId === mv.id) { mv.id = null; G.joy.x = G.joy.z = 0; $('joy').style.display = 'none'; } if (e.pointerId === am.id) { am.id = null; G.aimStick.x = G.aimStick.z = 0; $('joyA').style.display = 'none'; } };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  const keys = {};
  addEventListener('keydown', e => { keys[e.key.toLowerCase()] = true; if (mode === 'play') { if (e.key === ' ') L.useAbility('storm'); if (e.key === 'q') L.useAbility('charge'); if (e.key === 'e') L.useAbility('slam'); if (e.key === 'r') L.useAbility('cry'); } if (e.key === 'Escape') window.__onBack(); });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  setInterval(() => { if (mv.id !== null || !G.S) return; let x = 0, z = 0; if (keys.a || keys.arrowleft) x--; if (keys.d || keys.arrowright) x++; if (keys.w || keys.arrowup) z--; if (keys.s || keys.arrowdown) z++; if (Object.keys(keys).length) { G.joy.x = x; G.joy.z = z; } }, 30);
  addEventListener('resize', R.resize);
  document.addEventListener('visibilitychange', () => { if (document.hidden) window.__appPause(); else window.__appResume(); });
  addEventListener('contextmenu', e => e.preventDefault());
}
let confirmReset = false;
function showJoy(id, x, y, dx, dy) { const j = $(id); j.style.display = 'block'; j.style.transform = `translate(${x}px,${y}px)`; j.querySelector('.knob').style.transform = `translate(${dx}px,${dy}px)`; }

window.__onBack = function () {
  if (mode === 'photo') { $('photoX').click(); return true; }
  if (mode === 'create') { return true; }
  if (mode === 'play') { showScreen('sMenu', 'play'); return true; }
  const open = SCREENS.find(s => !$(s).classList.contains('hidden'));
  if (mode === 'paused') { if (open === 'sDefeat' || open === 'sOver') return true; if (open === 'sMenu') closeScreens(); else goBack(); return true; }
  if (open && open !== 'sTitle') { showScreen('sTitle'); return true; }
  return false;
};
window.__appResume = function () { if (AC && AC.state === 'suspended') AC.resume().then(() => startMusic()).catch(() => { }); else if (AC) startMusic(); last = performance.now(); };
window.__appPause = function () { try { stopMusic(); if (AC && AC.state === 'running') AC.suspend(); } catch (e) { }
  if (mode === 'photo') { R.setCamMode('normal'); $('photoUI').classList.add('hidden'); mode = 'play'; }
  if (mode === 'play') showScreen('sMenu', 'play'); if (G.S && safeToSave() && mode !== 'title' && mode !== 'boot') checkpoint(false); };

/* ---- release B screens ---- */
let collTab = 'pet';
function renderColl() {
  document.querySelectorAll('#sColl .tab').forEach(b => b.classList.toggle('on', b.dataset.t === collTab));
  const S = G.S, T = collTab === 'pet' ? PETS : collTab === 'mount' ? MOUNTS : collTab === 'skin' ? SKINS : TSKINS, own = collTab === 'pet' ? S.pets : collTab === 'mount' ? S.mounts : collTab === 'skin' ? S.skins : S.tskins, cur = collTab === 'pet' ? S.pet : collTab === 'mount' ? S.mount : collTab === 'skin' ? S.skin : S.tskin;
  let h = '';
  if (collTab === 'pet' && S.pet) { const lv = S.petLv[S.pet] || 1; h += `<div class="sub">${PETS[S.pet].icon} ${PETS[S.pet].name} level ${lv}/10 ${lv < 10 ? `<button class="mini" id="petUp">⬆ Level up 💎${CT.petLvCost(lv)}</button>` : ''}</div>`; }
  for (const id in T) { const it = T[id], has = own.includes(id), on = cur === id, ic = it.icon || (collTab === 'skin' ? '🛡️' : '🏰');
    const btn = on ? 'EQUIPPED' : has ? 'Equip' : it.cost < 0 ? 'Royal Pass' : '💎 ' + fmt(it.cost);
    h += `<div class="coll ${on ? 'on' : ''}"><div class="ci">${ic}</div><div class="cn"><b>${it.name}</b><small>${it.desc || (collTab === 'skin' ? 'Armor colors for your knight' : 'New look for all your towers')}</small></div><button data-c="${id}" ${on || it.cost < 0 && !has ? 'disabled' : ''}>${btn}</button></div>`; }
  $('collList').innerHTML = h;
  $('collList').querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const r = CT.buyThing(collTab, b.dataset.c); toast(r.ok ? '✅ ' + r.msg : '⚠ ' + r.msg, true); if (r.ok) snd('level'); renderColl(); refreshScreens(); });
  const pu = $('petUp'); if (pu) pu.onclick = () => { if (CT.upgradePet()) { snd('level'); renderColl(); refreshScreens(); } else toast('⚠ Not enough gems', true); };
}
function renderAch() {
  const done = ACH.filter(CT.achDone).length; $('achSum').textContent = `${done} / ${ACH.length} trophies · ${CT.achUnclaimed()} rewards to claim`;
  const list = ACH.slice().sort((a, b) => (G.S.ach[a.id] ? 2 : CT.achDone(a) ? 0 : 1) - (G.S.ach[b.id] ? 2 : CT.achDone(b) ? 0 : 1));
  $('achList').innerHTML = list.map(a => { const d = CT.achDone(a), c = G.S.ach[a.id], v = CT.achStat(a.stat); return `<div class="ach ${d ? 'done' : ''} ${c ? 'claimed' : ''}"><div class="ai">${a.icon}</div><div class="an"><b>${a.name}</b><small>${a.desc} · ${fmt(Math.min(v, a.n))}/${fmt(a.n)}</small></div>${d && !c ? `<button data-a="${a.id}">+${a.gems}💎</button>` : c ? '✓' : `<small>+${a.gems}💎</small>`}</div>`; }).join('');
  $('achList').querySelectorAll('[data-a]').forEach(b => b.onclick = () => { if (CT.claimAch(b.dataset.a)) { snd('coin'); renderAch(); refreshScreens(); } });
}
function rwView(r) {
  const extra = []; if (r.gems && (r.item !== undefined || r.mount || r.pet)) extra.push('+' + fmt(r.gems) + ' 💎'); if (r.spins && (r.gems || r.coinMin)) extra.push('+' + r.spins + ' 🎡');
  if (r.mount) return { ic: MOUNTS[r.mount].icon, t: MOUNTS[r.mount].name, s: 'Flying mount', ex: 'MOUNT', x: extra };
  if (r.pet) return { ic: PETS[r.pet].icon, t: PETS[r.pet].name, s: 'Pet', ex: 'PET', x: extra };
  if (r.skin) return { ic: '🛡️', t: SKINS[r.skin].name, s: 'Armor skin', ex: 'SKIN', x: extra };
  if (r.tskin) return { ic: '🏰', t: TSKINS[r.tskin].name, s: 'Tower skin', ex: 'TOWERS', x: extra };
  if (r.item !== undefined) return { ic: r.item >= 4 ? '🌟' : r.item === 3 ? '🔮' : '🔷', t: ['', '', 'Rare', 'Epic', 'Legendary'][r.item] + ' gear' + (r.item2 !== undefined ? ' ×2' : ''), s: r.star || '', x: extra };
  if (r.gems) return { ic: '💎', t: fmt(r.gems) + ' gems', s: r.coinMin ? '+ ' + fmt(L.earnRate() * 60 * r.coinMin) + ' 🪙' : r.spins ? '+ ' + r.spins + ' spins' : '', x: [] };
  if (r.spins) return { ic: '🎡', t: r.spins + ' spins', s: r.coinMin ? '+ ' + fmt(L.earnRate() * 60 * r.coinMin) + ' 🪙' : '', x: [] };
  return { ic: '🪙', t: fmt(L.earnRate() * 60 * r.coinMin) + ' coins', s: '', x: [] };
}
let passTab = 'track';
function renderPass() {
  const P = CT.passState(), tier = CT.passTier(), ms = CT.passMsLeft();
  $('psSeason').textContent = 'SEASON ' + CT.seasonNo(); $('psTimer').textContent = '⏳ Season ends in ' + Math.floor(ms / 864e5) + 'd ' + Math.floor(ms % 864e5 / 36e5) + 'h · new rewards every month'; $('psTier').textContent = tier;
  $('passSum').textContent = tier >= PASS_TIERS ? 'Pass complete! 🏆' : `${fmt(P.xp % PASS_XP)} / ${fmt(PASS_XP)} XP to tier ${tier + 1} · from kills, raids, quests, missions`;
  $('passFill').style.width = (tier >= PASS_TIERS ? 100 : (P.xp % PASS_XP) / PASS_XP * 100) + '%';
  const pg = PASS.reduce((a, p) => a + (p.prem.gems || 0), 0), pl = PASS.filter(p => p.prem.item === 4).length + PASS.filter(p => p.prem.item2 === 4).length;
  $('psValue').textContent = `2 flying mounts · Phoenix pet · 2 armor skins · tower skin · ${pl} Legendary · ${fmt(pg)} 💎 · +25% XP`;
  $('passPrem').classList.toggle('hidden', P.prem); $('psPremOn').classList.toggle('hidden', !P.prem);
  document.querySelectorAll('#passTabs .tab').forEach(b => b.classList.toggle('on', b.dataset.t === passTab));
  const unc = CT.passUnclaimed(); $('passClaimAll').classList.toggle('hidden', !unc || passTab !== 'track'); $('passClaimAll').textContent = '🎁 Claim all rewards (' + unc + ')';
  if (passTab === 'missions') {
    const msD = 864e5 - Date.now() % 864e5, mi = m => { const pr = CT.missionProgress(m); return `<div class="psMis ${m.done ? 'done' : ''}"><b>${m.done ? '✅ ' : ''}${m.txt}</b><em>+${fmt(m.xp)} XP</em><div class="qb"><i style="width:${pr / m.n * 100}%"></i></div><small style="font-size:10px;color:#aab4cc">${fmt(pr)} / ${fmt(m.n)}</small></div>`; };
    $('passBody').innerHTML = `<div class="psMh">DAILY<small>new in ${Math.floor(msD / 36e5)}h ${Math.floor(msD % 36e5 / 6e4)}m</small></div>` + P.dm.list.map(mi).join('') + `<div class="psMh">WEEKLY<small>bigger rewards, reset every week</small></div>` + P.wm.list.map(mi).join('');
    return;
  }
  const cell = (r, t, prem) => { const v = rwView(r), got = (prem ? P.cp : P.cf).includes(t), ok = t <= tier && !got && (!prem || P.prem);
    return `<div class="psCell ${prem ? 'prem' : 'free'} ${v.ex && prem ? 'ex' : ''} ${got ? 'got' : ok ? 'ok' : ''} ${prem && !P.prem ? 'lock' : ''}" data-p="${t}" data-m="${prem ? 1 : 0}">${v.ex ? `<div class="tg">${prem ? 'EXCLUSIVE ' : ''}${v.ex}</div>` : ''}<div class="ri">${v.ic}</div><div class="rt">${v.t}<small>${[v.s].concat(v.x).filter(Boolean).join(' · ')}</small></div></div>`; };
  $('passBody').innerHTML = `<div class="psCols"><span></span><span>FREE</span><span>👑 PREMIUM</span></div>` + PASS.map(p => `<div class="psRow ${p.t <= tier ? 'reached' : ''}" ${p.t === Math.min(PASS_TIERS, tier + 1) ? 'id="psCur"' : ''}><div class="psT">${p.t}</div>${cell(p.free, p.t, false)}${cell(p.prem, p.t, true)}</div>`).join('');
  $('passBody').querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const r = CT.claimPass(+b.dataset.p, b.dataset.m === '1'); if (r) { snd('big'); toast('🎖️ ' + r.join(', ')); renderPass(); refreshScreens(); } else if (b.dataset.m === '1' && !P.prem) toast('👑 Unlock Premium to claim this', true); });
  const cur = $('psCur'); if (cur && !renderPass.scrolled) { renderPass.scrolled = true; setTimeout(() => cur.scrollIntoView({ block: 'center' }), 30); }
}
function renderPrestige() {
  const can = CT.canPrestige(); $('presGo').disabled = !can;
  $('presTxt').innerHTML = can ? `Rebuild your kingdom from the start with royal power.<br><br>You gain <b style="color:#ffd23a">+${CT.crownGain()} 👑 Crowns</b> (each gives +5% damage, coins, towers and army).<br>You keep: gems, gear, hero level, skills, pets, mounts, skins, trophies and perks.<br>Carrots get 35% tougher each time.<br><br>Crowns now: ${G.S.crowns}` : 'Defeat the Carrot King or reach 85% kingdom progress to ascend. Each ascension gives permanent 👑 Crowns.';
}
let ktTimer = null;
function showDialog(m) { if (!m) return; $('ktTxt').textContent = m.d; $('ktTask').textContent = '📜 ' + m.t; $('kingTalk').classList.add('show'); $('tip').classList.remove('show'); clearTimeout(ktTimer); ktTimer = setTimeout(() => $('kingTalk').classList.remove('show'), 9000); }

/* ---------------- main loop ---------------- */
let last = performance.now(), T = 0, running = false;
function frame(now) {
  let dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt;
  if (mode === 'play') {
    if (G.inCastle) { CI.updateCastle(dt); G.time += 0; } else { const steps = dt > 0.034 ? 2 : 1; for (let i = 0; i < steps; i++) L.update(dt / steps); }
    saveAge += dt; if (saveAge > 180 && safeToSave()) checkpoint(false);
    if (G.paying > 0 && Math.random() < 0.5) snd('pay');
  } else if (mode === 'title') { G.tod = (G.tod + dt / 300) % 1; }
  const evs = G.events.splice(0); CT.resetEvIdx();
  R.handleEvents(evs); uiEvents(evs);
  R.render(dt, T, mode === 'title' ? 'title' : 'play');
  if (alarmOn > 0) alarmOn -= dt;
  if (mode === 'play' || mode === 'paused') { updateHUD(dt); if (G.inCastle) updateCastleUI(dt); else { updateEdgeArrows(); updateGuide(dt); $('bubbles').innerHTML = ''; } updateBuffs(); } else tickBanner(dt);
  requestAnimationFrame(frame);
}

/* ---------------- intro trailer (pre-rendered video) ---------------- */
function playVideoIntro(done) {
  const v = $('introVideo'), wrap = $('intro'); let finished = false, started = false;
  const finish = () => { if (finished) return; finished = true; $('introTap').classList.add('hidden'); wrap.classList.add('fadeOut'); done(); setTimeout(() => { wrap.classList.add('hidden'); try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) { } }, 500); };
  wrap.classList.remove('hidden'); v.onended = finish; v.onerror = finish; $('introSkip').onclick = e => { e.stopPropagation(); finish(); };
  v.onplaying = () => { started = true; };
  const askTap = () => { $('introTap').classList.remove('hidden'); $('introTap').onclick = () => { $('introTap').classList.add('hidden'); v.muted = false; v.play().catch(finish); }; };
  try { const p = v.play(); if (p && p.catch) p.catch(askTap); } catch (e) { askTap(); }
  setTimeout(() => { if (!finished && !started && $('introTap').classList.contains('hidden')) finish(); }, 5000);
}
/* ---------------- boot ---------------- */
function boot() {
  try {
    L.initGame(loadSave()); Object.assign(G.S.set, { manualAim: SET.manualAim, autoEquip: SET.autoEquip });
    R.initRender($('c'), SET.quality);
    bind();
    $('loading').classList.add('hidden');
    const toTitle = () => { mode = 'title'; showScreen('sTitle'); if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } };
    if (SET.intro) { mode = 'boot'; playVideoIntro(toTitle); }
    else toTitle();
  } catch (e) { $('loading').textContent = 'Error: ' + e.message; throw e; }
}
window.__AC = { G, L, SY, R, CI, get mode() { return mode; }, set mode(v) { mode = v; }, startFrom, checkpoint, loadSave, showScreen, SET };
boot();


/* ===================== v5 UI: walls on maps, full map, story guide, creator, photo mode, zoom, game over ===================== */
function drawWalls(g, cx, cy, sc, lw) {
  if (!DF.fenceUp()) return;
  for (const Ly of G.def.layers) { g.lineWidth = lw * (Ly.sc > 2 ? 1.8 : Ly.sc > 1.3 ? 1.3 : 1); let run = null;
    for (const sg of Ly.segs) { g.strokeStyle = sg.dead ? '#ff4a3a' : Ly.sc > 2 ? '#fff0c8' : '#e8d8b0'; g.beginPath(); g.arc(cx, cy, Ly.R * sc, sg.a - Ly.A / 2, sg.a + Ly.A / 2 + 0.01); g.stroke(); } }
}
function drawMarks(g, P, k) {
  const dot = (x, z, col, r) => { const [a, b] = P(x, z); g.fillStyle = col; g.beginPath(); g.arc(a, b, r * k, 0, 7); g.fill(); };
  for (const l of G.lost || []) { dot(l.x, l.z, '#5aff7a', 4.5); }
  for (const e of G.enemies) { if (e.T.nest) dot(e.x, e.z, '#c08a4a', 4.5); if (e.k === 'bounty') dot(e.x, e.z, '#ff3a6a', 5); if (e.T.golden) dot(e.x, e.z, '#ffd23a', 4); }
  for (const t of G.treasures || []) dot(t.x, t.z, '#ffe27a', 3);
  for (const gi of G.giants || []) if (!gi.dead) dot(gi.x, gi.z, '#8ad0ff', 5);
  if (guide) { const [a, b] = P(guide.x, guide.z); g.strokeStyle = '#5bd0ff'; g.lineWidth = 2.5 * k; g.beginPath(); g.arc(a, b, 7 * k, 0, 7); g.stroke(); }
}
function drawBigMap() {
  const cv = $('bigMap'), g = cv.getContext('2d'), W = cv.width, sc = W / 2 / (RINGS[8] + 40), cx = W / 2, cy = W / 2;
  const P = (x, z) => [cx + x * sc, cy + z * sc];
  g.clearRect(0, 0, W, W); g.save(); g.beginPath(); g.arc(cx, cy, W / 2 - 2, 0, 7); g.clip(); g.fillStyle = '#3a3430'; g.fillRect(0, 0, W, W);
  for (let k = 8; k >= 1; k--) { g.fillStyle = '#' + BIOMES[k].c1.toString(16).padStart(6, '0'); g.beginPath(); g.arc(cx, cy, RINGS[k] * sc, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(10,14,28,.62)'; g.beginPath(); g.arc(cx, cy, RINGS[8] * sc + 30, 0, Math.PI * 2); g.moveTo(cx + RINGS[G.S.ring] * sc, cy); g.arc(cx, cy, RINGS[G.S.ring] * sc, 0, Math.PI * 2, true); g.fill();
  g.fillStyle = 'rgba(70,150,220,.95)'; for (const l of WATER.lakes) { const [x, y] = P(l.x, l.z); g.beginPath(); g.arc(x, y, Math.max(2, l.r * sc), 0, 7); g.fill(); }
  if (WATER.river.length) { g.strokeStyle = 'rgba(70,150,220,.95)'; g.lineWidth = Math.max(2, WATER.width * 2 * sc); g.beginPath(); WATER.river.forEach((p, i) => { const [x, y] = P(p.x, p.z); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); }
  g.strokeStyle = 'rgba(176,138,90,.9)'; g.lineWidth = 3; for (const a of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) { g.beginPath(); g.moveTo(cx + Math.cos(a) * 16 * sc, cy + Math.sin(a) * 16 * sc); g.lineTo(cx + Math.cos(a) * RINGS[G.S.ring] * sc, cy + Math.sin(a) * RINGS[G.S.ring] * sc); g.stroke(); }
  drawWalls(g, cx, cy, sc, 3);
  g.font = '900 15px system-ui'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,255,255,.85)';
  for (let k = 1; k <= 8; k++) { const r = (RINGS[k - 1] + RINGS[k]) / 2 * sc; g.fillText((k <= G.S.ring ? '' : '🔒 ') + BIOMES[k].name, cx, cy - r + 5); }
  g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, cy, 6, 0, 7); g.fill(); g.font = '18px system-ui'; g.fillText('🏰', cx, cy + 6);
  for (const p of G.pads) { if (!L.padVisible(p)) continue; const [x, y] = P(p.dx, p.dz); g.fillStyle = p.down ? '#ff4a3a' : p.l >= L.padMax(p) ? '#ffd23a' : p.l ? '#ffffff' : 'rgba(255,255,255,.45)'; g.fillRect(x - 3, y - 3, 6, 6); }
  for (const c of G.chests) { const [x, y] = P(c.x, c.z); g.fillStyle = '#ffb02a'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
  if (G.portal) { const [x, y] = P(G.portal.x, G.portal.z); g.fillStyle = '#c07aff'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }
  for (const e of G.enemies) { if (e.T.nest || e.k === 'bounty') continue; const [x, y] = P(e.x, e.z); g.fillStyle = e.raid ? '#ff2a2a' : '#ff9a7a'; const z = e.T.boss ? 7 : 2.6; g.fillRect(x - z / 2, y - z / 2, z, z); }
  drawMarks(g, P, 1.4);
  const [hx, hy] = P(G.hero.x, G.hero.z); g.fillStyle = '#4ad0ff'; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(hx, hy, 8, 0, 7); g.fill(); g.stroke();
  g.restore();
}
let mapTimer = null;
function openMap(back) { showScreen('sMap', back || 'play'); drawBigMap(); clearInterval(mapTimer); mapTimer = setInterval(() => { if ($('sMap').classList.contains('hidden')) { clearInterval(mapTimer); return; } drawBigMap(); }, 400); }

/* ---- guiding the player to a story step or a task ---- */
let guide = null; const STORY_G = ['pad:tower', 'enemy', 'pad:mine', 'pad:armory', 'pad:barracks', 'ab:charge', 'castle', 'pad:fence', 'pad:expand', 'pad:traps', 'portal', 'menu:pet', 'enemy', 'pad:expand', 'treasure', 'enemy', 'boss', 'pad:expand', 'portal', 'menu:mount', 'pad:expand', 'enemy', 'pad:expand', 'boss', 'pad:expand', 'pad:expand', 'pad:king', 'menu:prestige'];
function findTarget(kind) {
  const h = G.hero, near = arr => { let b = null, bd = 1e18; for (const o of arr) { const d = (o.x - h.x) ** 2 + (o.z - h.z) ** 2; if (d < bd) { bd = d; b = o; } } return b; };
  if (kind.startsWith('pad:')) { const k = kind.slice(4), ps = G.pads.filter(p => p.kind === k && L.padVisible(p) && p.l < L.padMax(p)); const unb = ps.filter(p => !p.l); const p = near((unb.length ? unb : ps).map(p => ({ x: p.dx, z: p.dz, p }))); return p ? { x: p.x, z: p.z, label: 'pad' } : null; }
  if (kind === 'enemy' || kind === 'kills' || kind.startsWith('kt:')) { const t = near(G.enemies.filter(e => !e.dead && !e.T.nest && (!kind.startsWith('kt:') || e.k === kind.slice(3)))); return t ? { x: t.x, z: t.z, e: t } : null; }
  if (kind === 'boss' || kind === 'bosses') { const t = G.enemies.find(e => e.T.boss && !e.dead); return t ? { x: t.x, z: t.z, e: t } : null; }
  if (kind === 'castle' || kind === 'raids') return { x: 0, z: 20 };
  if (kind === 'portal' || kind === 'dungeons') return G.portal ? { x: G.portal.x, z: G.portal.z } : null;
  if (kind === 'treasure' || kind === 'treasures') { const t = near(G.treasures || []); return t ? { x: t.x, z: t.z } : null; }
  if (kind === 'chests') { const t = near(G.chests); return t ? { x: t.x, z: t.z } : null; }
  if (kind === 'nests') { const t = near(G.enemies.filter(e => e.T.nest && !e.dead)); return t ? { x: t.x, z: t.z, e: t } : null; }
  if (kind === 'rescued') { const t = near(G.lost || []); return t ? { x: t.x, z: t.z } : null; }
  if (kind === 'bounties') { const t = G.enemies.find(e => e.k === 'bounty' && !e.dead); return t ? { x: t.x, z: t.z, e: t } : null; }
  if (kind === 'golden') { const t = G.enemies.find(e => e.T.golden && !e.dead); return t ? { x: t.x, z: t.z, e: t } : null; }
  if (kind === 'upgrades' || kind === 'towerUps' || kind === 'coinsEarned') { const gp = G.guide && G.guide.pad; return gp ? { x: gp.dx, z: gp.dz } : null; }
  return null;
}
const MISS = { portal: '🌀 No portal open right now. They appear during the day, keep riding around!', treasure: '⛏️ No buried treasure yet. Sparkling spots appear during the day', rescued: '🆘 No lost villagers right now. One will call for help soon', nests: '🕳️ No nests right now. New ones pop up during the day', bounties: '🎯 The bounty carrot has not appeared yet today', golden: '🥕 Golden carrots are rare. Keep hunting in the wild!', chests: '🎁 No chests nearby yet', boss: '💀 No boss right now. Bosses lead the night raids', castle: '' };
function startGuide(kind, story) {
  if (kind.startsWith('menu:')) { const k = kind.slice(5); if (k === 'prestige') { showScreen('sPrestige', 'play'); renderPrestige(); } else { collTab = k; showScreen('sColl', 'play'); renderColl(); } return; }
  if (kind.startsWith('ab:')) { const el = $('ab_' + kind.slice(3)); el.classList.remove('hint'); void el.offsetWidth; el.classList.add('hint'); toast('👉 Tap the glowing button!', true); return; }
  const t = findTarget(kind); if (!t) { const m = MISS[kind] || MISS[kind.replace(/s$/, '')]; toast(m || '🧭 Nothing to point at right now. Keep playing and it will show up!', true); guide = null; return; }
  guide = Object.assign(t, { kind, story, t: 0 }); snd('quest'); toast('🧭 Follow the blue arrow!', true);
}
function updateGuide(dt) {
  if (!guide) { R.setStoryGuide(null); $('storyEdge').style.display = 'none'; return; }
  guide.t += dt; if (guide.e) { if (guide.e.dead) { const n = findTarget(guide.kind); if (n) Object.assign(guide, n); else guide = null; } else { guide.x = guide.e.x; guide.z = guide.e.z; } }
  if (guide && !guide.e && guide.t > 1 && (guide.t % 1) < dt) { const n = findTarget(guide.kind); if (n && !n.e) { guide.x = n.x; guide.z = n.z; } }
  if (!guide || guide.t > 90 || Math.hypot(guide.x - G.hero.x, guide.z - G.hero.z) < (guide.label === 'pad' ? 3 : 7)) { if (guide && guide.t <= 90) toast('📍 You are there!', true); guide = null; R.setStoryGuide(null); $('storyEdge').style.display = 'none'; return; }
  R.setStoryGuide(guide.x, guide.z); edgeArrow($('storyEdge'), guide.x, guide.z, mode === 'play', 120);
}

/* ---- character creator ---- */
let crTab = 'skin', crBack = null;
function openCreator(back) {
  crBack = back || null; if (!G.S.look) G.S.look = Object.assign({}, R.LOOK_DEF);
  mode = 'create'; R.setCamMode('creator'); G.hero.x = 0; G.hero.z = 30; G.hero.face = Math.PI / 2; G.hero.moving = false; G.joy.x = G.joy.z = 0;
  for (const s2 of SCREENS) $(s2).classList.toggle('hidden', s2 !== 'sCreate'); $('hud').classList.add('hidden'); renderCreator();
}
function renderCreator() {
  const Lk = G.S.look, O = R.LOOK_OPTS; $('crM').classList.toggle('on', Lk.g === 'm'); $('crF').classList.toggle('on', Lk.g === 'f'); $('crBeardTab').classList.toggle('hidden', Lk.g === 'f');
  if (Lk.g === 'f' && crTab === 'beard') crTab = 'skin';
  document.querySelectorAll('#crTabs button').forEach(b => b.classList.toggle('on', b.dataset.t === crTab));
  const col = c => '#' + c.toString(16).padStart(6, '0');
  let h = ''; if (crTab === 'skin' || crTab === 'hairC' || crTab === 'eyes') O[crTab].forEach((c, i) => h += `<button class="sw ${Lk[crTab] === i ? 'on' : ''}" data-v="${i}" style="background:radial-gradient(circle at 35% 30%,#fff8,${col(c)} 45%)"></button>`);
  else O[crTab].forEach((n, i) => h += `<button class="ch ${Lk[crTab] === i ? 'on' : ''}" data-v="${i}">${n}</button>`);
  $('crOpts').innerHTML = h; $('crOpts').querySelectorAll('[data-v]').forEach(b => b.onclick = () => { initAudio(); G.S.look = Object.assign({}, G.S.look, { [crTab]: +b.dataset.v }); snd('coin'); renderCreator(); });
}
function closeCreator() { R.setCamMode('normal'); G.hero.x = 0; G.hero.z = 16; mode = 'play'; closeScreens(); if (crBack) { showScreen(crBack, 'play'); if (crBack === 'sHero') renderHero(); } else { checkpoint(false); setTimeout(() => { if (mode === 'play') showDialog(CT.currentStory()); }, 800); } }

/* ---- game over ---- */
function showGameOver() {
  mode = 'paused'; const S = G.S, cost = L.continueCost();
  $('ovWhy').textContent = G.overWhy === 'castle' ? 'The castle fell three times. The carrots have taken the throne.' : 'Your knight fell three times. Without its hero, the kingdom crumbles.';
  $('ovStats').innerHTML = `<div><b>${BIOMES[S.ring].name}</b>Land ${S.ring}</div><div><b>${(S.day || 0) + 1}</b>Days</div><div><b>${fmt(S.st.kills)}</b>Carrots</div>`;
  $('ovCost').textContent = fmt(cost) + ' 💎 (you have ' + fmt(S.gems) + ')'; $('ovCont').disabled = S.gems < cost;
  for (const s2 of SCREENS) $(s2).classList.toggle('hidden', s2 !== 'sOver'); $('hud').classList.add('hidden'); setMood('calm');
}


/* ===================== v5.1 castle visit UI ===================== */
function leaveCastle() { snd('door'); CI.exitCastle(); document.body.classList.remove('incastle'); $('cinPanel').classList.add('hidden'); $('bubbles').innerHTML = ''; R.setZoom(SET.zoom || 1); }
let cinKey = '';
function updateCastleUI(dt) {
  const sp = CI.nearSpot(), P = $('cinPanel'); let key = '', h = '';
  if (sp && sp.t === 'b') { const B = sp.B, l = CI.blv(B.id), c = CI.buildCost(B.id); key = 'b' + B.id + l + (G.S.coins >= c) + (l ? 1 : 0);
    h = `<div class="ct"><span class="ic">${B.icon}</span><div><b>${B.name} ${l ? '· Lv ' + l : ''}</b><small>${B.desc}</small></div></div><div class="lvl">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= l ? 'on' : ''}"></i>`).join('')}</div>
      <div class="row">${l < CI.CMAX ? `<button data-a="up" data-v="${B.id}" ${G.S.coins >= c ? '' : 'disabled'}>${l ? '⬆ Upgrade' : '🔨 Build'} · ${fmt(c)} 🪙</button>` : '<button disabled>⭐ Max level</button>'}${B.id === 'kitchen' && l ? '<button class="alt" data-a="eat">🍽️ Eat</button>' : ''}${B.id === 'games' ? '<button class="alt" data-a="games">🎮 Play</button>' : ''}</div>`; }
  else if (sp && sp.t === 'npc') { const n = sp.n; key = 'n' + n.i; h = `<div class="ct"><span class="ic">${n.kid ? '🧒' : n.g === 'f' ? '👩' : '🧔'}</span><div><b>${n.name}</b><small>${n.role} of the castle</small></div></div><div class="row"><button data-a="greet" data-v="${n.i}">👋 Greet ${n.name}</button></div>`; }
  else if (sp && sp.t === 'throne') { key = 'k'; h = `<div class="ct"><span class="ic">🤴</span><div><b>King Reginald</b><small>"Ah, my champion! How fares the realm?"</small></div></div><div class="row"><button data-a="king">💬 Talk</button></div>`; }
  if (key !== cinKey) { cinKey = key; P.innerHTML = h; P.classList.toggle('hidden', !key); }
  // speech bubbles over townsfolk
  let bh = ''; for (const n of CI.npcList()) { if (n.sayT <= 0) continue; const p = R.toScreen(n.x, 4.2, n.z); if (p.behind) continue; bh += `<div class="bub" style="left:${p.x}px;top:${p.y}px"><b>${n.name.toUpperCase()}</b>${n.say}</div>`; }
  $('bubbles').innerHTML = bh;
}
function updateBuffs() { const b = G.S.buffs || {}, names = { dmg: 'damage', spd: 'speed', coin: 'gold', hp: 'health' }; let h = ''; for (const k in b) h += `<span>${b[k].icon || '✨'} +${Math.round(b[k].v * 100)}% ${names[k] || k} · ${mmss(b[k].t)}</span>`; if ($('buffBar').dataset.h !== h) { $('buffBar').innerHTML = h; $('buffBar').dataset.h = h; } }
function renderFood() { const l = CI.blv('kitchen'); $('foodSub').textContent = 'Kitchen level ' + l + '. Better kitchens cook finer food.';
  $('foodList').innerHTML = CI.FOODS.map(f => { const ok = l >= f.req; return `<div class="foodRow ${ok ? '' : 'lock'}"><span class="ic">${f.icon}</span><div><b>${f.name}</b><small>${ok ? f.txt : '🔒 Kitchen level ' + f.req}</small></div><button data-f="${f.id}" ${ok ? '' : 'disabled'}>${fmt(CI.foodCost(f))} 🪙</button></div>`; }).join(''); }
function mgState() { const d = new Date().toDateString(); if (!G.S.mg || G.S.mg.day !== d) G.S.mg = { day: d, n: {} }; return G.S.mg; }
function renderGames() { const hl = CI.blv('games'), st = mgState(); $('gamesSub').textContent = 'Games Hall level ' + hl + '. First 5 plays of each game every day give rewards.';
  $('gamesList').innerHTML = MG.GAMES.map(g => { const ok = hl >= g.hall, left = 5 - (st.n[g.id] || 0); return `<div class="gameRow ${ok ? '' : 'lock'}"><span class="ic">${g.icon}</span><div><b>${g.name}</b><small>${ok ? g.desc + ' · ' + Math.max(0, left) + ' rewards left today' : '🔒 Games Hall level ' + g.hall}</small></div><button data-g="${g.id}" ${ok ? '' : 'disabled'}>▶ Play</button></div>`; }).join(''); }
function startMini(id) {
  initAudio(); const back = $('sGames').classList.contains('hidden') ? 'play' : 'sGames'; showScreen('sMini', back); $('mgEnd').classList.add('hidden'); $('mgHost').classList.remove('hidden');
  MG.playGame(id, $('mgHost'), (score, max) => { const st = mgState(), n = st.n[id] || 0, f = Math.min(1, score / max), coins = n < 5 ? Math.round(L.earnRate() * 60 * (1 + 9 * f)) : 0, gems = n < 5 ? Math.round(f * 8) : 0;
    st.n[id] = n + 1; G.S.coins += coins; G.S.gems += gems; G.S.st.minigames = (G.S.st.minigames || 0) + 1; snd(f > 0.5 ? 'big' : 'coin');
    $('mgEnd').innerHTML = `<div class="big">${f >= 0.8 ? '🏆 AMAZING!' : f >= 0.5 ? '🎉 GREAT!' : f >= 0.2 ? '👍 NICE!' : '😅 KEEP TRYING!'}</div><div>Score: <b>${score}</b></div><div>${coins ? '+' + fmt(coins) + ' 🪙 ' : ''}${gems ? '+' + gems + ' 💎' : ''}${!coins ? 'No rewards left today for this game' : ''}</div><button class="btn" id="mgAgain">↻ Play again</button>`;
    $('mgEnd').classList.remove('hidden'); $('mgAgain').onclick = () => startMini(id); }, snd);
}
