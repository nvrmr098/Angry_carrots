// ===== v4 soundtrack: composed themes (day / night / battle) with harp, strings, brass, flute and taiko, through a hall reverb =====
let AC, master, musicGain, sfxGain, revIn, dry, timer = null, nextT = 0, step = 0, mood = 'calm', night = false, cur = 'calm';
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
const N = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, Ab: 8, A: 9, Bb: 10, B: 11 };
const n = s => { const m = s.match(/^([A-G][#b]?)(-?\d)$/); return N[m[1]] + (+m[2] + 1) * 12; };
// melodies: [start eighth, note, length in eighths] per bar
const P = (str) => str.split('|').map(bar => bar.trim() ? bar.trim().split(/\s+/).map(t => { const [nt, a, l] = t.split(':'); return [+a, n(nt), +l]; }) : []);
// v5.1: upbeat adventure themes. Day = bright heroic march, night = driving tension, battle = full war drums
const THEMES = {
  calm: { bpm: 128, swing: 0.04,
    chords: [['D3', 'F#3', 'A3'], ['A2', 'C#3', 'E3'], ['B2', 'D3', 'F#3'], ['G2', 'B2', 'D3'], ['D3', 'F#3', 'A3'], ['A2', 'C#3', 'E3'], ['G2', 'B2', 'D3'], ['A2', 'C#3', 'E3'],
      ['B2', 'D3', 'F#3'], ['G2', 'B2', 'D3'], ['D3', 'F#3', 'A3'], ['A2', 'C#3', 'E3'], ['B2', 'D3', 'F#3'], ['G2', 'B2', 'D3'], ['E3', 'G#3', 'B3'], ['A2', 'C#3', 'E3']],
    mel: P('F#5:0:2 A5:2:2 D6:4:2 C#6:6:1 B5:7:1|A5:0:3 E5:3:1 A5:4:2 C#6:6:2|B5:0:2 D6:2:1 C#6:3:1 B5:4:2 F#5:6:2|G5:0:2 B5:2:2 D6:4:3 E6:7:1|F#6:0:2 E6:2:1 D6:3:1 A5:4:2 F#5:6:2|E5:0:2 A5:2:2 C#6:4:2 E6:6:2|D6:0:2 B5:2:2 G5:4:2 B5:6:2|A5:0:4 C#6:4:2 E6:6:2|' +
      'F#6:0:3 E6:3:1 D6:4:2 B5:6:2|D6:0:2 E6:2:2 G6:4:4|F#6:0:2 D6:2:1 E6:3:1 F#6:4:2 A6:6:2|E6:0:4 C#6:4:4|D6:0:2 F#6:2:2 B6:4:2 A6:6:2|G6:0:2 F#6:2:2 E6:4:2 D6:6:2|E6:0:2 G#6:2:2 B6:4:4|A6:0:3 G6:3:1 E6:4:2 C#6:6:2') },
  night: { bpm: 116, swing: 0,
    chords: [['A2', 'C3', 'E3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3'], ['G2', 'B2', 'D3'], ['A2', 'C3', 'E3'], ['F2', 'A2', 'C3'], ['D3', 'F3', 'A3'], ['E2', 'G#2', 'B2']],
    mel: P('A5:0:2 C6:2:1 B5:3:1 A5:4:2 E5:6:2|F5:0:3 A5:3:1 C6:4:4|G5:0:2 E5:2:2 G5:4:1 A5:5:1 C6:6:2|B5:0:4 D6:4:2 B5:6:2|A5:0:2 E6:2:2 D6:4:1 C6:5:1 B5:6:2|C6:0:2 A5:2:2 F5:4:4|D6:0:2 F6:2:2 E6:4:1 D6:5:1 C6:6:2|B5:0:2 G#5:2:2 E5:4:4') },
  battle: { bpm: 148, swing: 0,
    chords: [['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3'], ['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['C3', 'E3', 'G3'], ['A2', 'C#3', 'E3']],
    mel: P('D5:0:3 A4:3:1 D5:4:2 F5:6:2|E5:0:2 D5:2:2 Bb4:4:4|C5:0:3 F5:3:1 A5:4:2 G5:6:2|E5:0:4 C5:4:4|D5:0:2 F5:2:2 A5:4:3 G5:7:1|F5:0:2 D5:2:2 Bb5:4:4|A5:0:2 G5:2:2 E5:4:2 G5:6:2|A5:0:4 C#5:4:4') }
};
export function initMusic(ctx, vol, sfx) {
  AC = ctx; master = AC.createGain(); master.gain.value = 1; master.connect(AC.destination);
  const comp = AC.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; comp.connect(master);
  musicGain = AC.createGain(); musicGain.gain.value = vol; musicGain.connect(comp);
  sfxGain = AC.createGain(); sfxGain.gain.value = sfx; sfxGain.connect(master);
  // hall reverb from a generated impulse response
  const len = Math.floor(AC.sampleRate * 2.6), ir = AC.createBuffer(2, len, AC.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 0; i < len; i++) { const t = i / AC.sampleRate; lp += ((Math.random() * 2 - 1) - lp) * (0.35 - 0.25 * t / 2.6); d[i] = lp * Math.pow(1 - i / len, 2.2) * (i < 200 ? i / 200 : 1); } }
  const conv = AC.createConvolver(); conv.buffer = ir; revIn = AC.createGain(); revIn.gain.value = 0.55; revIn.connect(conv); conv.connect(musicGain);
  dry = AC.createGain(); dry.gain.value = 1; dry.connect(musicGain);
  return { sfxGain };
}
export function setVolumes(m, s) { if (musicGain) musicGain.gain.value = m; if (sfxGain) sfxGain.gain.value = s; }
export function setMood(m) { mood = m; }
export function setNight(v) { night = v; }

/* ---------- instruments ---------- */
function out(node, t, wet) { const g = AC.createGain(); g.gain.value = 1; node.connect(g); g.connect(dry); if (wet) { const s = AC.createGain(); s.gain.value = wet; g.connect(s); s.connect(revIn); } }
function env(g, t, a, d, v, sus = 0.0001) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(Math.max(0.0001, sus), t + a + d); }
function osc(type, f, t, stop, det = 0) { const o = AC.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = det; o.start(t); o.stop(stop); return o; }
function harp(m, t, v, wet = 0.5) { const f = mtof(m), g = AC.createGain(), lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(5200, t); lp.frequency.exponentialRampToValueAtTime(900, t + 0.6);
  osc('triangle', f, t, t + 1.6).connect(g); const o2 = osc('sine', f * 2, t, t + 0.8), g2 = AC.createGain(); g2.gain.value = 0.35; o2.connect(g2); g2.connect(g); env(g, t, 0.004, 1.4, v); g.connect(lp); out(lp, t, wet); }
function pad(ms, t, d, v, cut = 1100) { const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cut; lp.Q.value = 0.5; const g = AC.createGain();
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + Math.min(0.6, d * 0.4)); g.gain.setValueAtTime(v, t + d * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.4);
  for (const m of ms) for (const det of [-9, 9]) osc('sawtooth', mtof(m), t, t + d + 0.5, det).connect(lp); lp.connect(g); out(g, t, 0.8); }
function bass(m, t, d, v) { const g = AC.createGain(), lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420; osc('triangle', mtof(m), t, t + d + 0.1).connect(lp); osc('sine', mtof(m), t, t + d + 0.1).connect(lp); lp.connect(g); env(g, t, 0.01, d, v, v * 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.08); out(g, t, 0.1); }
function flute(m, t, d, v) { const f = mtof(m), o = osc('sine', f, t, t + d + 0.2), g = AC.createGain(), lfo = osc('sine', 5.2, t, t + d + 0.2), lg = AC.createGain(); lg.gain.value = f * 0.006; lfo.connect(lg); lg.connect(o.frequency);
  const o3 = osc('triangle', f * 2, t, t + d + 0.2), g3 = AC.createGain(); g3.gain.value = 0.12; o3.connect(g3); g3.connect(g); o.connect(g);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.06); g.gain.setValueAtTime(v * 0.85, t + Math.max(0.07, d - 0.08)); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.15); out(g, t, 0.6); }
function brass(ms, t, d, v, cut = 2400) { const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 2; lp.frequency.setValueAtTime(350, t); lp.frequency.exponentialRampToValueAtTime(cut, t + 0.08); lp.frequency.exponentialRampToValueAtTime(cut * 0.5, t + d);
  const g = AC.createGain(); for (const m of ms) for (const det of [-6, 6]) osc('sawtooth', mtof(m), t, t + d + 0.25, det).connect(lp); lp.connect(g); env(g, t, 0.03, d, v, v * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.2); out(g, t, 0.45); }
function strings(m, t, d, v) { const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1900; const g = AC.createGain(); for (const det of [-7, 7]) osc('sawtooth', mtof(m), t, t + d + 0.08, det).connect(lp); lp.connect(g); env(g, t, 0.008, d, v); out(g, t, 0.35); }
let NB = null; function noiseBuf() { if (NB) return NB; NB = AC.createBuffer(1, AC.sampleRate * 0.5, AC.sampleRate); const d = NB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return NB; }
function noiseHit(t, d, v, type, f, q = 1, wet = 0.2) { const s = AC.createBufferSource(); s.buffer = noiseBuf(); const fl = AC.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = AC.createGain(); env(g, t, 0.002, d, v); s.connect(fl); fl.connect(g); out(g, t, wet); s.start(t); s.stop(t + d + 0.05); }
function kick(t, v, f0 = 120, f1 = 42, d = 0.28) { const o = osc('sine', f0, t, t + d + 0.05), g = AC.createGain(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d * 0.6); env(g, t, 0.003, d, v); o.connect(g); out(g, t, 0.15); }
function taiko(t, v) { kick(t, v, 95, 48, 0.55); noiseHit(t, 0.12, v * 0.25, 'bandpass', 900, 1.5, 0.4); }

/* ---------- sequencer ---------- */
function schedule() {
  if (!AC) return;
  const want = mood === 'battle' ? 'battle' : night ? 'night' : 'calm';
  while (nextT < AC.currentTime + 0.3) {
    const T = THEMES[cur], e8 = 60 / T.bpm / 2, bars = T.chords.length, s = step % (bars * 8), bar = Math.floor(s / 8), e = s % 8;
    if (e === 0 && bar % 4 === 0 && want !== cur) { cur = want; step = 0; continue; }   // switch themes on a phrase boundary
    const t = nextT + (e % 2 ? T.swing * e8 : 0), ch = T.chords[bar].map(n), root = ch[0];
    if (cur === 'calm') {
      // bright heroic march: four on the floor, clap on 2 and 4, octave bass, plucked arps, offbeat stabs, brass lead with flute on top
      if (e === 0) pad(ch.map(x => x + 12), t, e8 * 8, 0.008, 1800);
      harp([root + 24, ch[1] + 24, ch[2] + 24, root + 36, ch[2] + 24, ch[1] + 24, root + 36, ch[2] + 24][e], t, 0.045, 0.3);
      bass(root - 12 + (e % 2 ? 12 : 0), t, e8 * 0.85, e % 2 ? 0.07 : 0.1);
      if (e % 2 === 0) kick(t, e === 0 ? 0.12 : 0.09, 130, 45, 0.2);
      if (e === 2 || e === 6) { noiseHit(t, 0.14, 0.07, 'bandpass', 1900, 0.9, 0.25); noiseHit(t + 0.012, 0.1, 0.04, 'highpass', 4200, 0.8, 0.2); }
      noiseHit(t, 0.03, e % 2 ? 0.02 : 0.01, 'highpass', 8000);
      if (e % 2 === 1 && (e !== 7 || bar % 2)) brass(ch.map(x => x + 12), t, e8 * 0.35, 0.012, 2600);
      for (const [a, m, l] of T.mel[bar]) if (a === e) { brass([m - 12], t, l * e8 * 0.9, 0.022, 3600); flute(m, t, l * e8 * 0.9, 0.03); }
      if (bar % 8 === 7 && e >= 4) kick(t, 0.07, 160, 90, 0.12);
    } else if (cur === 'night') {
      // driving night: pulsing bass, galloping toms, tense strings ostinato, flute and brass motif
      if (e === 0) pad(ch.map(x => x + 12), t, e8 * 8, 0.012, 1200);
      bass(root - 12, t, e8 * 0.6, 0.09); bass(root - 12, t + e8 * 0.5, e8 * 0.4, 0.06);
      strings([root + 24, ch[2] + 12, ch[1] + 24, ch[2] + 12][e % 4], t, e8 * 0.45, 0.022);
      if (e === 0 || e === 4) kick(t, 0.11, 110, 42, 0.3); if (e === 3 || e === 7) taiko(t, 0.08);
      if (e === 2 || e === 6) noiseHit(t, 0.12, 0.05, 'bandpass', 1600, 0.8, 0.3);
      noiseHit(t, 0.025, 0.012, 'highpass', 7500);
      for (const [a, m, l] of T.mel[bar]) if (a === e) { flute(m, t, l * e8 * 0.9, 0.04); brass([m - 12], t, l * e8 * 0.85, 0.014, 2200); }
    } else {
      for (const h of [0, 0.5]) strings((h ? ch[1] : root) + 12 * (e % 2 ? 1 : 0), t + h * e8, e8 * 0.42, 0.028);
      if (e === 0) { brass(ch.map(x => x + 12), t, e8 * 1.6, 0.03); pad(ch, t, e8 * 8, 0.012, 900); }
      if (e === 0 || e === 3 || e === 4) taiko(t, e === 0 ? 0.22 : 0.15); if (e === 6 || e === 7) taiko(t, 0.1);
      if (e === 2 || e === 6) noiseHit(t, 0.12, 0.05, 'bandpass', 1800, 0.8, 0.3);
      if (e % 2 === 0) bass(root - 12, t, e8 * 1.7, 0.08);
      for (const [a, m, l] of T.mel[bar]) if (a === e) brass([m], t, l * e8 * 0.9, 0.026, 3200);
      if (bar === 7 && e === 4) noiseHit(t, 0.9, 0.06, 'highpass', 3000, 0.7, 0.6);
    }
    nextT += e8; step++;
  }
}
export function startMusic() { if (!AC || timer) return; nextT = AC.currentTime + 0.1; timer = setInterval(schedule, 60); }
export function stopMusic() { if (timer) { clearInterval(timer); timer = null; } }
