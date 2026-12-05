// ===== Angry Carrots: UI, input, audio, main loop =====
import { RINGS, BIOMES, ET, TT, WEAP, ST, PK, PERKS, perkCost } from './data.js';
import * as L from './logic.js';
import { G } from './logic.js';
import * as R from './render.js';

const $ = id => document.getElementById(id);
const SAVE_KEY = 'angryCarrots3d_save';
let mode = 'title';

/* ---------------- audio ---------------- */
let AC = null; const lastSnd = {};
function initAudio() { if (AC) { if (AC.state === 'suspended') AC.resume(); return; } try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } }
function tone(f1, f2, d, type, v, delay = 0) {
  const now = AC.currentTime + delay; const o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(f1, now); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), now + d);
  g.gain.setValueAtTime(v, now); g.gain.exponentialRampToValueAtTime(0.0001, now + d); o.connect(g); g.connect(AC.destination); o.start(now); o.stop(now + d + 0.03);
}
function snd(n) {
  if (!AC || G.S.muted) return; const now = AC.currentTime; if (lastSnd[n] && now - lastSnd[n] < 0.07) return; lastSnd[n] = now;
  try {
    switch (n) {
      case 'arrow': tone(900, 500, 0.05, 'triangle', 0.02); break;
      case 'gun': tone(300, 80, 0.07, 'square', 0.025); break;
      case 'rocket': tone(200, 600, 0.25, 'sawtooth', 0.03); break;
      case 'laser': tone(1600, 400, 0.08, 'sawtooth', 0.02); break;
      case 'boom': tone(140, 40, 0.3, 'sawtooth', 0.05); break;
      case 'zap': tone(1800, 300, 0.1, 'sawtooth', 0.02); break;
      case 'coin': tone(1300, 1900, 0.06, 'sine', 0.03); break;
      case 'pay': tone(700 + Math.random() * 200, 900, 0.04, 'sine', 0.025); break;
      case 'level': [523, 659, 784, 1047].forEach((f, i) => tone(f, f * 1.01, 0.18, 'triangle', 0.05, i * 0.07)); break;
      case 'big': [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f, 0.25, 'triangle', 0.06, i * 0.09)); break;
      case 'hurt': tone(160, 60, 0.3, 'square', 0.05); break;
      case 'horn': tone(220, 200, 0.9, 'sawtooth', 0.05); tone(165, 150, 0.9, 'sawtooth', 0.04, 0.05); break;
      case 'die': tone(500, 150, 0.08, 'triangle', 0.015); break;
      case 'quest': [659, 784, 988].forEach((f, i) => tone(f, f, 0.15, 'sine', 0.05, i * 0.08)); break;
      case 'storm': tone(300, 1200, 0.4, 'triangle', 0.05); break;
      case 'lose': tone(400, 80, 1, 'sawtooth', 0.06); break;
    }
  } catch (e) { }
}

/* ---------------- saving ---------------- */
function loadSave() { try { const r = localStorage.getItem(SAVE_KEY); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
function checkpoint(manual) {
  try { localStorage.setItem(SAVE_KEY, L.serialize()); } catch (e) { toast('⚠ Could not save'); return false; }
  saveAge = 0; if (manual) toast('💾 Game saved! You will continue from here.'); else toast('💾 Checkpoint saved', true);
  return true;
}
let saveAge = 0;
function safeToSave() { return !G.raid && !G.kingActive && G.castle.hp > L.castleStats().maxhp * 0.5 && !G.over; }

/* ---------------- toasts, banners, floats ---------------- */
function toast(text, small) { const t = document.createElement('div'); t.className = 'toast' + (small ? ' small' : ''); t.textContent = text; $('toasts').appendChild(t); setTimeout(() => t.classList.add('out'), small ? 1800 : 2600); setTimeout(() => t.remove(), small ? 2300 : 3100); }
const bannerQ = []; let bannerT = 0;
function banner(icon, title, sub, small) { bannerQ.push({ icon, title, sub, small }); }
function tickBanner(dt) {
  if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) $('banner').classList.remove('show'); return; }
  const b = bannerQ.shift(); if (!b) return;
  $('bIcon').textContent = b.icon; $('bTitle').textContent = b.title; $('bSub').textContent = b.sub || '';
  const el = $('banner'); el.classList.toggle('small', !!b.small); el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
  bannerT = b.small ? 1.8 : 3; snd(b.small ? 'level' : 'big');
}
let tipT = 0;
function tip(text) { $('tip').textContent = text; $('tip').classList.add('show'); tipT = 6; }
const floats = [];
function floatText(x, y, z, text, cls) {
  if (floats.length > 40) { const f = floats.shift(); f.el.remove(); }
  const el = document.createElement('div'); el.className = 'float ' + (cls || ''); el.textContent = text; $('floats').appendChild(el);
  floats.push({ el, x, y, z, life: 1.1, max: 1.1 });
}
function tickFloats(dt) {
  for (let i = floats.length - 1; i >= 0; i--) { const f = floats[i]; f.life -= dt; if (f.life <= 0) { f.el.remove(); floats.splice(i, 1); continue; }
    const p = R.toScreen(f.x, f.y + (1 - f.life / f.max) * 3, f.z); f.el.style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-50%) scale(${0.8 + Math.min(1, (f.max - f.life) * 6) * 0.3})`; f.el.style.opacity = Math.min(1, f.life * 2.5); }
}
let coinAgg = 0, coinAggT = 0;

/* ---------------- events -> UI/audio ---------------- */
function uiEvents(evs) {
  for (const [t, d] of evs) {
    switch (t) {
      case 'shoot': snd(d.k === 'arrow' || d.k === 'bolt' ? 'arrow' : d.k === 'rocket' ? 'rocket' : d.k === 'laser' ? 'laser' : d.k === 'zap' ? 'zap' : d.k === 'cannon' ? 'boom' : 'gun'); break;
      case 'kill': snd(d.boss ? 'boom' : 'die'); break;
      case 'explode': if (!d.small) snd('boom'); break;
      case 'coin': coinAgg += d.v; snd('coin'); break;
      case 'dmg': floatText(d.x, d.y, d.z, d.v, 'dmg'); break;
      case 'levelup': { const p = d.pad; snd('level'); floatText(p.dx, 3, p.dz, p.kind === 'expand' ? 'NEW LAND!' : 'LEVEL UP!', 'lvl'); if (navigator.vibrate) try { navigator.vibrate(25); } catch (e) { } break; }
      case 'banner': banner(d.icon, d.title, d.sub, d.small); break;
      case 'toast': toast(d.text); break;
      case 'tip': tip(d.text); break;
      case 'mineTick': if (d.v > 0) floatText(d.pad.x, 6, d.pad.z, '+' + R.fmt(d.v), 'gold'); break;
      case 'quest': snd('quest'); toast(`✅ Quest done: ${d.q.txt}  +${R.fmt(d.q.coins)}🪙 +${d.q.gems}💎`); break;
      case 'chest': toast(`🎁 ${d.gold ? 'Golden chest' : 'Chest'}: +${R.fmt(d.v)} coins${d.gold ? ' +3 💎' : ''}`, true); break;
      case 'raidWarn': snd('horn'); $('raidWarn').classList.add('show'); $('raidWarn').textContent = '🌙 Night raid in 20 seconds!'; break;
      case 'raidStart': snd('horn'); $('raidWarn').textContent = '⚔ NIGHT RAID! Defend the castle!'; $('raidWarn').classList.add('show'); raidAng = d.ang; break;
      case 'raidEnd': $('raidWarn').classList.remove('show'); raidAng = null; banner('🌅', 'Raid survived!', '+10 💎 and a golden chest by the castle'); break;
      case 'checkpoint': checkpoint(false); break;
      case 'heroHurt': snd('hurt'); break;
      case 'castleHurt': $('castleBarWrap').classList.add('hit'); setTimeout(() => $('castleBarWrap').classList.remove('hit'), 150); break;
      case 'heroDown': tip('Your knight fell! Back in 4 seconds…'); break;
      case 'storm': snd('storm'); break;
      case 'expand': break;
      case 'defeat': snd('lose'); onDefeat(); break;
      case 'victory': banner('👑', 'THE CARROT KING IS DEFEATED!', 'The kingdom is saved! +300 💎'); setTimeout(() => showScreen('sVictory'), 3200); break;
      case 'finished': banner('🏆', 'KINGDOM 100% COMPLETE!', 'You are a legendary ruler!'); break;
    }
  }
}
let raidAng = null;

/* ---------------- HUD ---------------- */
let hudT = 0, miniT = 0, lastCoins = -1;
function padInfo(p) {
  const l = p.l, max = l >= L.padMax(p);
  const nx = Object.assign({}, p, { l: l + 1 });
  switch (p.kind) {
    case 'tower': { const T = TT[p.tt]; const a = l ? L.towerStats(p) : null, b = L.towerStats(nx);
      return { icon: T.icon, title: T.name, lvl: l ? 'Level ' + l + ' / 10' : 'Not built', eff: max ? 'Fully upgraded!' : l ? `Damage ${a.dmg.toFixed(0)} → ${b.dmg.toFixed(0)}` : `Build it! Damage ${b.dmg.toFixed(0)}, range ${b.range.toFixed(0)}${T.air ? '' : ' (ground only)'}` }; }
    case 'mine': return { icon: '⛏️', title: 'Gold Mine', lvl: l ? 'Level ' + l + ' / 10' : 'Not built', eff: max ? 'Fully upgraded!' : `Income ${L.mineRate(p).toFixed(1)}/s → ${L.mineRate(nx).toFixed(1)}/s` };
    case 'armory': { const W = L.weapon(); const nt = Math.min(7, Math.floor((l + 1) / 5)); return { icon: W.icon, title: 'Armory · ' + W.name, lvl: 'Level ' + (l + 1) + ' / 40', eff: max ? 'Ultimate weapon!' : nt !== W.tier ? `Unlocks: ${WEAP[nt].name}! ${WEAP[nt].icon}` : `Weapon damage +30%` }; }
    case 'barracks': { const A = L.armyInfo(); const saved = p.l; p.l = l + 1; const B = L.armyInfo(); p.l = saved; return { icon: '⚔️', title: 'Barracks', lvl: l ? 'Level ' + l + ' / 30' : 'Not built', eff: max ? 'Mighty army!' : A.count ? (B.tier !== A.tier ? `Upgrade army to ${ST[B.tier].name}!` : `Army ${A.count} → ${B.count} ${ST[B.tier].name}`) : `Recruit ${B.count} ${ST[B.tier].name} to ride with you` }; }
    case 'stable': return { icon: '🐎', title: 'Royal Stable', lvl: 'Level ' + l + ' / 10', eff: max ? 'Golden Unicorn!' : '+7% speed, bigger coin magnet' + ([3, 6, 9].includes(l) ? ', NEW HORSE!' : '') };
    case 'smith': { const a = L.heroStats(); const saved = p.l; p.l = l + 1; const b = L.heroStats(); p.l = saved; return { icon: '🛡️', title: 'Blacksmith', lvl: 'Level ' + l + ' / 15', eff: max ? 'Legendary armor!' : `Knight health ${a.maxhp} → ${b.maxhp}` }; }
    case 'castle': { const a = L.castleStats(); const saved = p.l; p.l = l + 1; const b = L.castleStats(); p.l = saved; return { icon: '🏰', title: 'Castle Walls', lvl: 'Level ' + l + ' / 10', eff: max ? 'Unbreakable fortress!' : `Castle health ${a.maxhp} → ${b.maxhp}, stronger castle archers` }; }
    case 'shrine': { const a = L.stormStats(); const saved = p.l; p.l = l + 1; const b = L.stormStats(); p.l = saved; return { icon: '⚡', title: 'Storm Shrine', lvl: 'Level ' + l + ' / 10', eff: max ? 'Storm mastered!' : `Storm: ${a.n} → ${b.n} strikes, cooldown ${b.cd.toFixed(0)}s` }; }
    case 'expand': return { icon: '🚩', title: 'Expand to ' + BIOMES[p.ring + 1].name, lvl: 'Land ' + (p.ring + 1) + ' / 8', eff: 'New land with towers, mines, chests and tougher carrots' };
    case 'king': return { icon: '👑', title: "Carrot King's Throne", lvl: 'Final battle', eff: 'Stand here to summon the Carrot King!' };
  }
}
function updateHUD(dt) {
  hudT -= dt; tickBanner(dt); tickFloats(dt);
  if (tipT > 0) { tipT -= dt; if (tipT <= 0) $('tip').classList.remove('show'); }
  coinAggT += dt; if (coinAggT > 0.35) { coinAggT = 0; if (coinAgg > 0 && !G.hero.dead) { floatText(G.hero.x, 6.5, G.hero.z, '+' + R.fmt(coinAgg), 'gold'); coinAgg = 0; } }
  if (hudT > 0) return; hudT = 0.1;
  const S = G.S;
  const c = Math.floor(S.coins); if (c !== lastCoins) { if (c > lastCoins && lastCoins >= 0) { const el = $('coinPill'); el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse'); } lastCoins = c; $('coinTxt').textContent = R.fmt(c); }
  $('gemTxt').textContent = R.fmt(S.gems);
  $('incTxt').textContent = G.income > 0 ? '+' + G.income.toFixed(G.income < 10 ? 1 : 0) + '/s' : '';
  const P = L.progress(); $('progFill').style.width = (P * 100) + '%'; $('progTxt').textContent = BIOMES[S.ring].name + ' · Kingdom ' + (P * 100).toFixed(1) + '%';
  const cs = L.castleStats(), cf = Math.max(0, G.castle.hp / cs.maxhp); $('castleFill').style.width = (cf * 100) + '%'; $('castleFill').className = cf > 0.5 ? '' : cf > 0.25 ? 'mid' : 'low';
  $('castleTxt').textContent = '🏰 ' + Math.ceil(G.castle.hp) + ' / ' + cs.maxhp;
  const st = L.stormStats(); $('stormCd').style.height = (Math.max(0, G.stormCd) / st.cd * 100) + '%'; $('stormBtn').classList.toggle('ready', G.stormCd <= 0);
  if (!G.raid && G.raidT < 20) $('raidWarn').textContent = '🌙 Night raid in ' + Math.ceil(G.raidT) + 's!';
  // quests
  const qs = S.quests.map(q => { const pr = L.questProgress(q); return `<div class="q"><div class="qt">${q.txt}</div><div class="qb"><i style="width:${pr / q.n * 100}%"></i></div><div class="qr">${R.fmt(pr)}/${R.fmt(q.n)} · ${R.fmt(q.coins)}🪙 ${q.gems}💎</div></div>`; }).join('');
  if ($('quests').dataset.h !== qs) { $('quests').innerHTML = qs; $('quests').dataset.h = qs; }
  // pad card
  const p = G.curPad;
  if (p) { const I = padInfo(p), max = p.l >= L.padMax(p), cost = L.padCost(p);
    $('padCard').classList.remove('hidden'); $('pcIcon').textContent = I.icon; $('pcTitle').textContent = I.title; $('pcLvl').textContent = I.lvl; $('pcEff').textContent = I.eff;
    $('pcFill').style.width = max ? '100%' : (p.paid / Math.max(1, cost) * 100) + '%';
    $('pcCost').textContent = max ? 'MAX' : p.kind === 'king' ? 'FREE' : (R.fmt(p.paid) + ' / ' + R.fmt(cost) + ' 🪙');
    $('pcHint').textContent = max ? '' : (S.coins < 1 && p.paid < cost && cost > 0) ? 'Need more coins! Smash carrots 🥕' : 'Paying…';
  } else $('padCard').classList.add('hidden');
  // minimap
  miniT -= 0.1; if (miniT <= 0) { miniT = 0.3; drawMini(); }
}
function drawMini() {
  const cv = $('mini'), g = cv.getContext('2d'), W = cv.width, R0 = RINGS[G.S.ring] + 6, sc = W / 2 / R0;
  g.clearRect(0, 0, W, W); g.save(); g.beginPath(); g.arc(W / 2, W / 2, W / 2 - 2, 0, 7); g.clip();
  g.fillStyle = '#0d1424'; g.fillRect(0, 0, W, W);
  for (let k = G.S.ring; k >= 1; k--) { g.fillStyle = '#' + BIOMES[k].c1.toString(16).padStart(6, '0'); g.beginPath(); g.arc(W / 2, W / 2, RINGS[k] * sc, 0, 7); g.fill(); }
  const P = (x, z) => [W / 2 + x * sc, W / 2 + z * sc];
  g.fillStyle = '#ddd'; g.beginPath(); g.arc(W / 2, W / 2, 9 * sc + 1, 0, 7); g.fill();
  for (const p of G.pads) { if (!L.padVisible(p) || p.l >= L.padMax(p)) continue; const [x, y] = P(p.dx, p.dz); g.fillStyle = G.S.coins >= L.padCost(p) - p.paid ? '#ffd23a' : 'rgba(255,255,255,.6)'; g.fillRect(x - 2, y - 2, 4, 4); }
  for (const c of G.chests) { const [x, y] = P(c.x, c.z); g.fillStyle = '#ffb02a'; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
  g.fillStyle = '#ff4a3a'; for (const e of G.enemies) { const [x, y] = P(e.x, e.z); g.fillRect(x - 1.5, y - 1.5, e.T.boss ? 6 : 3, e.T.boss ? 6 : 3); }
  const [hx, hy] = P(G.hero.x, G.hero.z); g.fillStyle = '#4ad0ff'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(hx, hy, 4.5, 0, 7); g.fill(); g.stroke();
  g.restore(); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 3; g.beginPath(); g.arc(W / 2, W / 2, W / 2 - 2, 0, 7); g.stroke();
}
function updateEdgeArrows() {
  // guide arrow at screen edge when target is off-screen
  const gp = G.guide && G.guide.pad, el = $('guideEdge');
  if (mode === 'play' && gp && G.S.coins >= G.guide.cost * 0.999 && G.curPad !== gp) {
    const s = R.toScreen(gp.dx, 0, gp.dz), W = innerWidth, H = innerHeight, m = 46;
    if (s.x < 0 || s.x > W || s.y < 90 || s.y > H - 40) { const cx = W / 2, cy = H / 2, a = Math.atan2(s.y - cy, s.x - cx); const k = Math.min((W / 2 - m) / Math.abs(Math.cos(a) || 1e-6), (H / 2 - m - 40) / Math.abs(Math.sin(a) || 1e-6));
      el.style.display = 'block'; el.style.transform = `translate(${cx + Math.cos(a) * k}px,${cy + Math.sin(a) * k}px) translate(-50%,-50%) rotate(${a}rad)`; }
    else el.style.display = 'none';
  } else el.style.display = 'none';
  const ra = $('raidArrow');
  if (raidAng !== null && mode === 'play') { const W = innerWidth, H = innerHeight; const s = R.toScreen(Math.cos(raidAng) * 120, 0, Math.sin(raidAng) * 120), cx = W / 2, cy = H / 2, a = Math.atan2(s.y - cy, s.x - cx), k = Math.min((W / 2 - 40) / Math.abs(Math.cos(a) || 1e-6), (H / 2 - 120) / Math.abs(Math.sin(a) || 1e-6));
    ra.style.display = 'block'; ra.style.transform = `translate(${cx + Math.cos(a) * k}px,${cy + Math.sin(a) * k}px) translate(-50%,-50%) rotate(${a}rad)`; } else ra.style.display = 'none';
}

/* ---------------- screens ---------------- */
const SCREENS = ['sTitle', 'sMenu', 'sShop', 'sCode', 'sDefeat', 'sVictory', 'sHelp', 'sNew', 'sStats'];
let screenStack = [];
function showScreen(id) { for (const s of SCREENS) $(s).classList.toggle('hidden', s !== id); $('hud').classList.toggle('hidden', id === 'sTitle' || mode === 'title'); if (id && id !== 'sTitle' && mode === 'play') mode = 'paused'; refreshScreens(); }
function closeScreens() { for (const s of SCREENS) $(s).classList.add('hidden'); $('hud').classList.remove('hidden'); mode = 'play'; }
function refreshScreens() {
  document.querySelectorAll('.gemTxt').forEach(e => e.textContent = R.fmt(G.S.gems));
  $('soundBtn').textContent = G.S.muted ? '🔇 Sound: off' : '🔊 Sound: on';
  const sv = loadSave(); $('continueBtn').classList.toggle('hidden', !sv);
  if (sv) $('continueSub').textContent = `${BIOMES[sv.ring || 1].name} · ${fmtTime(sv.time || 0)} played`;
}
function fmtTime(s) { s = Math.floor(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? `${h}h ${m}m` : `${m}m ${s % 60}s`; }
function renderShop() {
  $('shopList').innerHTML = '';
  for (const P of PERKS) {
    const l = L.perk(P.id), max = l >= P.max, c = perkCost(l);
    const d = document.createElement('div'); d.className = 'perk';
    d.innerHTML = `<div class="pi">${P.icon}</div><div class="pinf"><b>${P.name}</b> <span class="pl">${l}/${P.max}</span><div class="pd">${P.desc}</div><div class="pbar"><i style="width:${l / P.max * 100}%"></i></div></div>`;
    const b = document.createElement('button'); b.textContent = max ? 'MAX' : '💎 ' + R.fmt(c); b.disabled = max || G.S.gems < c;
    b.onclick = () => { if (L.buyPerk(P.id)) { snd('level'); renderShop(); refreshScreens(); } };
    d.appendChild(b); $('shopList').appendChild(d);
  }
}
function renderStats() {
  const S = G.S, st = S.st;
  $('statsGrid').innerHTML = [['Play time', fmtTime(S.time)], ['Kingdom', (L.progress() * 100).toFixed(1) + '%'], ['Lands', S.ring + ' / 8'], ['Carrots smashed', st.kills.toLocaleString('en')],
    ['Upgrades', st.upgrades], ['Raids survived', st.raids], ['Bosses', st.bosses], ['Chests', st.chests], ['Weapon', L.weapon().name], ['Army', L.armyInfo().count + ' ' + (L.armyInfo().count ? ST[L.armyInfo().tier].name : '')],
    ['Coins earned', R.fmt(st.coinsEarned)], ['Carrot King', S.kingBeaten ? 'Defeated 👑' : 'Alive']].map(a => `<div><span>${a[0]}</span><b>${a[1]}</b></div>`).join('');
}
function onDefeat() {
  mode = 'over'; const sv = loadSave();
  $('defeatSub').textContent = sv ? `Your last checkpoint was saved in ${BIOMES[sv.ring || 1].name} at ${fmtTime(sv.time || 0)} of play time.` : 'No checkpoint yet. You will start a new kingdom.';
  setTimeout(() => showScreen('sDefeat'), 1200);
}
function startFrom(save) {
  L.initGame(save); R.rebuildAll(); lastCoins = -1; raidAng = null; $('raidWarn').classList.remove('show');
  mode = 'play'; closeScreens(); saveAge = 0;
  if (!save) checkpoint(false);
}

function bind() {
  const on = (id, f) => $(id).addEventListener('click', e => { initAudio(); f(e); });
  on('continueBtn', () => startFrom(loadSave()));
  on('newBtn', () => { if (loadSave()) showScreen('sNew'); else startFrom(null); });
  on('newYes', () => startFrom(null)); on('newNo', () => showScreen('sTitle'));
  on('titleHelp', () => { screenStack = ['sTitle']; showScreen('sHelp'); });
  on('helpBack', () => showScreen(screenStack.pop() || 'sMenu'));
  on('menuBtn', () => showScreen('sMenu'));
  on('resumeBtn', closeScreens);
  on('saveBtn', () => { if (safeToSave()) checkpoint(true); else toast('⚠ Can\'t save during a raid or when the castle is badly damaged'); });
  on('menuSave', () => { if (safeToSave()) { checkpoint(true); } else toast('⚠ Can\'t save during a raid or when the castle is badly damaged'); });
  on('menuShop', () => { renderShop(); showScreen('sShop'); }); on('shopBack', () => showScreen('sMenu'));
  on('menuCode', () => { $('codeIn').value = ''; $('codeMsg').textContent = ''; showScreen('sCode'); }); on('codeBack', () => showScreen('sMenu'));
  on('codeGo', () => { const r = L.redeem($('codeIn').value); $('codeMsg').textContent = r.msg; $('codeMsg').className = r.ok ? 'ok' : 'bad'; if (r.ok) { snd('big'); refreshScreens(); } });
  on('soundBtn', () => { G.S.muted = !G.S.muted; refreshScreens(); });
  on('menuHelp', () => { screenStack = ['sMenu']; showScreen('sHelp'); });
  on('menuStats', () => { renderStats(); showScreen('sStats'); }); on('statsBack', () => showScreen('sMenu'));
  on('menuQuit', () => { if (safeToSave()) checkpoint(false); mode = 'title'; showScreen('sTitle'); });
  on('loadCk', () => startFrom(loadSave()));
  on('victoryOk', closeScreens);
  $('stormBtn').addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); initAudio(); L.useStorm(); });
  $('codeIn').addEventListener('keydown', e => { if (e.key === 'Enter') $('codeGo').click(); });
  // joystick
  const cv = $('c'); const joy = { id: null, ox: 0, oy: 0 };
  cv.addEventListener('pointerdown', e => { initAudio(); if (mode !== 'play' || joy.id !== null) return; joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; try { cv.setPointerCapture(e.pointerId); } catch (_) { } showJoy(joy.ox, joy.oy, 0, 0); });
  cv.addEventListener('pointermove', e => { if (e.pointerId !== joy.id) return; let dx = e.clientX - joy.ox, dy = e.clientY - joy.oy; const d = Math.hypot(dx, dy), Rr = 60;
    if (d > Rr) { joy.ox += dx / d * (d - Rr); joy.oy += dy / d * (d - Rr); dx = e.clientX - joy.ox; dy = e.clientY - joy.oy; }
    let jx = dx / Rr, jz = dy / Rr; if (Math.hypot(jx, jz) < 0.12) jx = jz = 0; G.joy.x = jx; G.joy.z = jz; showJoy(joy.ox, joy.oy, dx, dy); });
  const end = e => { if (e.pointerId !== joy.id) return; joy.id = null; G.joy.x = G.joy.z = 0; $('joy').style.display = 'none'; };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  const keys = {};
  addEventListener('keydown', e => { keys[e.key.toLowerCase()] = true; if (e.key === ' ') L.useStorm(); if (e.key === 'Escape') window.__onBack(); });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  setInterval(() => { if (joy.id !== null) return; let x = 0, z = 0; if (keys.a || keys.arrowleft) x--; if (keys.d || keys.arrowright) x++; if (keys.w || keys.arrowup) z--; if (keys.s || keys.arrowdown) z++; if (x || z || Object.keys(keys).length) { G.joy.x = x; G.joy.z = z; } }, 30);
  addEventListener('resize', R.resize);
  document.addEventListener('visibilitychange', () => { if (document.hidden) window.__appPause(); });
  addEventListener('contextmenu', e => e.preventDefault());
}
function showJoy(x, y, dx, dy) { const j = $('joy'); j.style.display = 'block'; j.style.transform = `translate(${x}px,${y}px)`; $('joyKnob').style.transform = `translate(${dx}px,${dy}px)`; }

window.__onBack = function () {
  if (mode === 'play') { showScreen('sMenu'); return true; }
  if (mode === 'paused') { const open = SCREENS.find(s => !$(s).classList.contains('hidden')); if (open === 'sMenu') closeScreens(); else if (open === 'sDefeat') return true; else showScreen('sMenu'); return true; }
  const open = SCREENS.find(s => !$(s).classList.contains('hidden'));
  if (open && open !== 'sTitle') { showScreen('sTitle'); return true; }
  return false;
};
window.__appPause = function () { if (mode === 'play') { showScreen('sMenu'); } if (G.S && safeToSave() && mode !== 'title') checkpoint(false); };

/* ---------------- main loop ---------------- */
let last = performance.now(), T = 0;
function frame(now) {
  let dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt;
  if (mode === 'play') {
    const steps = dt > 0.034 ? 2 : 1; for (let i = 0; i < steps; i++) L.update(dt / steps);
    saveAge += dt; if (saveAge > 180 && safeToSave()) checkpoint(false);
    if (G.paying > 0 && Math.random() < 0.5) snd('pay');
  }
  const evs = G.events.splice(0);
  R.handleEvents(evs); uiEvents(evs);
  R.render(dt, T, mode);
  if (mode !== 'title') { updateHUD(dt); updateEdgeArrows(); }
  else tickBanner(dt);
  requestAnimationFrame(frame);
}

/* ---------------- boot ---------------- */
function boot() {
  try {
    L.initGame(loadSave());
    R.initRender($('c'));
    bind(); refreshScreens();
    $('loading').classList.add('hidden');
    showScreen('sTitle');
    requestAnimationFrame(frame);
  } catch (e) { $('loading').textContent = 'Error: ' + e.message; throw e; }
}
window.__AC = { G, L, get mode() { return mode; }, set mode(v) { mode = v; }, startFrom, checkpoint, loadSave };
boot();
