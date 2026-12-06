// ===== v5.1 mini games: quick arcade games played in the castle Games Hall =====
export const GAMES = [
  { id: 'whack',  name: 'Whack-a-Carrot', icon: '🔨', hall: 0, desc: 'Bonk carrots popping out of holes. Avoid the bombs!' },
  { id: 'archery', name: 'Royal Archery', icon: '🎯', hall: 0, desc: 'Time your shot as the sight sweeps. 6 arrows' },
  { id: 'catch',  name: 'Coin Catcher',  icon: '🧺', hall: 1, desc: 'Drag the basket. Catch gold, dodge rotten carrots' },
  { id: 'cups',   name: 'Cup Shuffle',   icon: '🥤', hall: 2, desc: 'Follow the gold coin under the cups' },
  { id: 'memory', name: 'Royal Memory',  icon: '🃏', hall: 3, desc: 'Match all the pairs before time runs out' },
  { id: 'dodge',  name: 'Carrot Rain',   icon: '☔', hall: 4, desc: 'Dodge falling carrots as long as you can' },
  { id: 'simon',  name: 'Bard\'s Song',   icon: '🎵', hall: 5, desc: 'Repeat the bard\'s tune. How long can you go?' },
];
let host, onEnd, timers = [], raf = 0, sndF = () => { };
const el = (t, cls, html) => { const e = document.createElement(t); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
const later = (f, ms) => { const t = setTimeout(f, ms); timers.push(t); return t; };
function clear() { timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(raf); host.innerHTML = ''; }
export function stopGame() { if (host) clear(); }
function hud(title) { const h = el('div', 'mgHud'); h.innerHTML = `<b>${title}</b><span class="mgScore">0</span><span class="mgTime"></span>`; host.appendChild(h); return { score: v => h.querySelector('.mgScore').textContent = '⭐ ' + v, time: v => h.querySelector('.mgTime').textContent = '⏱ ' + v }; }
function finish(score, max) { clear(); onEnd(score, max); }
export function playGame(id, container, done, sound) {
  host = container; onEnd = done; sndF = sound || sndF; clear(); host.className = 'mgHost mg_' + id;
  ({ whack, archery, catch: catcher, cups, memory, dodge, simon })[id]();
}
/* whack-a-carrot */
function whack() {
  const H = hud('🔨 Whack-a-Carrot'), grid = el('div', 'mgGrid'); host.appendChild(grid); let score = 0, t = 25; H.score(0); H.time(t);
  const holes = []; for (let i = 0; i < 9; i++) { const h = el('button', 'hole', '<i></i>'); grid.appendChild(h); holes.push(h); h.onpointerdown = () => { const k = h.dataset.k; if (!k) return; h.dataset.k = ''; h.classList.remove('up'); h.classList.add('hit'); later(() => h.classList.remove('hit'), 200);
    if (k === 'bomb') { score = Math.max(0, score - 5); sndF('boom'); host.classList.add('shake'); later(() => host.classList.remove('shake'), 300); } else { score += k === 'gold' ? 5 : 1; sndF(k === 'gold' ? 'big' : 'coin'); } H.score(score); }; }
  const pop = () => { if (t <= 0) return; const free = holes.filter(h => !h.dataset.k); if (free.length) { const h = free[Math.floor(Math.random() * free.length)], r = Math.random(), k = r < 0.12 ? 'bomb' : r < 0.2 ? 'gold' : 'carrot';
      h.dataset.k = k; h.querySelector('i').textContent = k === 'bomb' ? '💣' : k === 'gold' ? '🌟' : '🥕'; h.classList.add('up'); later(() => { if (h.dataset.k === k) { h.dataset.k = ''; h.classList.remove('up'); } }, 950 - (25 - t) * 18); }
    later(pop, 520 - (25 - t) * 10); };
  pop(); const tick = () => { t--; H.time(t); if (t <= 0) return later(() => finish(score, 60), 400); later(tick, 1000); }; later(tick, 1000);
}
/* royal archery */
function archery() {
  const H = hud('🎯 Royal Archery'), cv = el('canvas', 'mgCanvas'); cv.width = 360; cv.height = 360; host.appendChild(cv); const btn = el('button', 'mgBig', '🏹 SHOOT'); host.appendChild(btn);
  const g = cv.getContext('2d'); let arrows = 6, score = 0, t0 = performance.now(), marks = []; H.score(0); H.time('🏹 ' + arrows);
  const pos = now => { const s = (now - t0) / 1000, sp = 1 + (6 - arrows) * 0.25; return [180 + Math.sin(s * 2.1 * sp) * 150, 180 + Math.sin(s * 3.3 * sp + 1) * 150]; };
  const draw = now => { g.clearRect(0, 0, 360, 360); const rings = ['#fff', '#222', '#2a7ad8', '#d83a2a', '#ffd23a']; for (let i = 0; i < 5; i++) { g.fillStyle = rings[i]; g.beginPath(); g.arc(180, 180, 170 - i * 34, 0, 7); g.fill(); }
    for (const [x, y] of marks) { g.fillStyle = '#5a3a1a'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); }
    const [x, y] = pos(now); g.strokeStyle = '#00e060'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 16, 0, 7); g.moveTo(x - 26, y); g.lineTo(x + 26, y); g.moveTo(x, y - 26); g.lineTo(x, y + 26); g.stroke();
    raf = requestAnimationFrame(draw); };
  raf = requestAnimationFrame(draw);
  btn.onclick = () => { if (arrows <= 0) return; const [x, y] = pos(performance.now()), d = Math.hypot(x - 180, y - 180), pts = d < 34 ? 10 : d < 68 ? 7 : d < 102 ? 5 : d < 136 ? 3 : d < 170 ? 1 : 0;
    marks.push([x, y]); score += pts; arrows--; H.score(score); H.time('🏹 ' + arrows); sndF(pts >= 10 ? 'big' : pts ? 'hit' : 'tick'); const f = el('div', 'mgPop', pts ? '+' + pts : 'Miss'); host.appendChild(f); later(() => f.remove(), 700);
    if (!arrows) later(() => finish(score, 60), 900); };
}
/* coin catcher */
function catcher() {
  const H = hud('🧺 Coin Catcher'), cv = el('canvas', 'mgCanvas'); cv.width = 360; cv.height = 480; host.appendChild(cv); const g = cv.getContext('2d');
  let bx = 180, score = 0, t = 30, items = [], last = performance.now(), spawn = 0; H.score(0); H.time(t);
  const move = e => { const r = cv.getBoundingClientRect(); bx = Math.max(30, Math.min(330, (e.clientX - r.left) / r.width * 360)); }; cv.onpointermove = move; cv.onpointerdown = move;
  const loop = now => { const dt = Math.min(0.05, (now - last) / 1000); last = now; spawn -= dt; if (spawn <= 0 && t > 0) { spawn = 0.35 - (30 - t) * 0.006; const r = Math.random(); items.push({ x: 20 + Math.random() * 320, y: -20, v: 160 + (30 - t) * 8 + Math.random() * 80, k: r < 0.25 ? 'rot' : r < 0.32 ? 'gem' : 'coin' }); }
    g.clearRect(0, 0, 360, 480); g.font = '28px sans-serif'; g.textAlign = 'center';
    for (const it of items) { it.y += it.v * dt; g.fillText(it.k === 'rot' ? '🥕' : it.k === 'gem' ? '💎' : '🪙', it.x, it.y);
      if (it.y > 420 && it.y < 456 && Math.abs(it.x - bx) < 42 && !it.done) { it.done = true; if (it.k === 'rot') { score = Math.max(0, score - 3); sndF('hurt'); } else { score += it.k === 'gem' ? 4 : 1; sndF('coin'); } H.score(score); } }
    items = items.filter(i => i.y < 500 && !i.done); g.font = '46px sans-serif'; g.fillText('🧺', bx, 462); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop); const tick = () => { t--; H.time(t); if (t <= 0) return later(() => finish(score, 70), 600); later(tick, 1000); }; later(tick, 1000);
}
/* cup shuffle */
function cups() {
  const H = hud('🥤 Cup Shuffle'), row = el('div', 'mgCups'); host.appendChild(row); const msg = el('div', 'mgMsg', 'Watch the coin...'); host.appendChild(msg);
  let round = 0, score = 0; H.score(0); H.time('Round 1/5'); const cs = [0, 1, 2].map(i => { const c = el('button', 'cup', '<span class="cc">🪙</span><span class="cp">🥤</span>'); row.appendChild(c); return c; });
  const place = order => order.forEach((ci, slot) => { cs[ci].style.transform = `translateX(${(slot - 1) * 110}px)`; });
  const go = () => { round++; H.time('Round ' + round + '/5'); let order = [0, 1, 2], coin = Math.floor(Math.random() * 3); cs.forEach((c, i) => c.classList.toggle('has', i === coin)); place(order); cs.forEach(c => c.classList.add('lift')); msg.textContent = 'Watch the coin...';
    later(() => { cs.forEach(c => c.classList.remove('lift')); let n = 4 + round * 2, sp = Math.max(170, 420 - round * 55); const swap = () => { const a = Math.floor(Math.random() * 3), b = (a + 1 + Math.floor(Math.random() * 2)) % 3; [order[a], order[b]] = [order[b], order[a]]; place(order); sndF('tick'); if (--n > 0) later(swap, sp); else { msg.textContent = 'Where is the coin?'; cs.forEach(c => c.onclick = pick); } }; later(swap, 500); }, 1300);
    const pick = e => { cs.forEach(c => c.onclick = null); const c = e.currentTarget, ok = c.classList.contains('has'); cs.forEach(x => x.classList.add('lift')); msg.textContent = ok ? '✅ Found it!' : '❌ Missed!'; if (ok) { score += round * 2; H.score(score); sndF('big'); } else sndF('lose');
      later(() => { if (round >= 5) finish(score, 30); else go(); }, 1400); }; };
  go();
}
/* royal memory */
function memory() {
  const H = hud('🃏 Royal Memory'), grid = el('div', 'mgMem'); host.appendChild(grid); const ic = ['🥕', '👑', '🏰', '⚔️', '🐉', '💎', '🛡️', '🍗'], deck = ic.concat(ic).sort(() => Math.random() - 0.5);
  let open = [], found = 0, t = 50, score = 0, lock = false; H.score(0); H.time(t);
  deck.forEach(k => { const c = el('button', 'card', `<span>${k}</span>`); c.dataset.k = k; grid.appendChild(c); c.onclick = () => { if (lock || c.classList.contains('open')) return; c.classList.add('open'); open.push(c); sndF('tick');
    if (open.length === 2) { lock = true; const [a, b] = open; if (a.dataset.k === b.dataset.k) { found++; score += 3; H.score(score); sndF('coin'); open = []; lock = false; if (found === 8) { score += t; H.score(score); later(() => finish(score, 74), 600); } }
      else later(() => { a.classList.remove('open'); b.classList.remove('open'); open = []; lock = false; }, 650); } }; });
  const tick = () => { if (found === 8) return; t--; H.time(t); if (t <= 0) return finish(score, 74); later(tick, 1000); }; later(tick, 1000);
}
/* carrot rain */
function dodge() {
  const H = hud('☔ Carrot Rain'), cv = el('canvas', 'mgCanvas'); cv.width = 360; cv.height = 480; host.appendChild(cv); const g = cv.getContext('2d');
  let px = 180, alive = true, s = 0, items = [], last = performance.now(), spawn = 0; H.score(0); H.time('');
  const move = e => { const r = cv.getBoundingClientRect(); px = Math.max(20, Math.min(340, (e.clientX - r.left) / r.width * 360)); }; cv.onpointermove = move; cv.onpointerdown = move;
  const loop = now => { const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!alive) return; s += dt; H.score(Math.floor(s)); spawn -= dt;
    if (spawn <= 0) { spawn = Math.max(0.12, 0.5 - s * 0.012); items.push({ x: Math.random() * 360, y: -20, v: 180 + s * 9 + Math.random() * 90 }); }
    g.clearRect(0, 0, 360, 480); g.font = '30px sans-serif'; g.textAlign = 'center';
    for (const it of items) { it.y += it.v * dt; g.fillText('🥕', it.x, it.y); if (Math.abs(it.y - 450) < 22 && Math.abs(it.x - px) < 24) { alive = false; sndF('boom'); later(() => finish(Math.floor(s), 45), 700); } }
    items = items.filter(i => i.y < 520); g.font = '40px sans-serif'; g.fillText('🤴', px, 465); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
}
/* bard's song (simon) */
function simon() {
  const H = hud('🎵 Bard\'s Song'), pad = el('div', 'mgSimon'); host.appendChild(pad); const msg = el('div', 'mgMsg', 'Listen...'); host.appendChild(msg);
  const cols = ['#ff4a5a', '#4ad0ff', '#7aff5a', '#ffd23a'], ics = ['🥁', '🎺', '🎻', '🪕']; const bs = cols.map((c, i) => { const b = el('button', 'sm', ics[i]); b.style.background = c; pad.appendChild(b); return b; });
  let seq = [], inp = 0, score = 0; H.score(0); H.time('');
  const flashB = i => { bs[i].classList.add('lit'); sndF('note' + i); later(() => bs[i].classList.remove('lit'), 320); };
  const play = () => { msg.textContent = 'Listen...'; bs.forEach(b => b.onclick = null); seq.push(Math.floor(Math.random() * 4)); seq.forEach((k, j) => later(() => flashB(k), 600 + j * 520)); later(() => { msg.textContent = 'Your turn!'; inp = 0; bs.forEach((b, i) => b.onclick = () => press(i)); }, 600 + seq.length * 520); };
  const press = i => { flashB(i); if (seq[inp] !== i) { msg.textContent = '❌ Wrong note!'; bs.forEach(b => b.onclick = null); sndF('lose'); return later(() => finish(score, 30), 1000); } inp++; if (inp === seq.length) { score = seq.length * 2; H.score(score); bs.forEach(b => b.onclick = null); later(play, 700); } };
  play();
}
