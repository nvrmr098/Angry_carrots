// ===== Procedural medieval music (WebAudio) =====
let AC, master, musicGain, sfxGain, timer = null, step = 0, nextT = 0, mood = 'calm';
const BPM = 92, SPB = 60 / BPM / 2; // eighth notes
// D dorian chord progression: Dm, C, Bb, C  /  raid: Dm, Bb, C, A
const PROG = { calm: [[50, 53, 57], [48, 52, 55], [46, 50, 53], [48, 52, 55]], battle: [[50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 49, 52]] };
const SCALE = [62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79];
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
export function initMusic(ctx, vol, sfx) {
  AC = ctx; master = AC.createGain(); master.gain.value = 1; master.connect(AC.destination);
  musicGain = AC.createGain(); musicGain.gain.value = vol; musicGain.connect(master);
  sfxGain = AC.createGain(); sfxGain.gain.value = sfx; sfxGain.connect(master);
  return { sfxGain };
}
export function setVolumes(m, s) { if (musicGain) musicGain.gain.value = m; if (sfxGain) sfxGain.gain.value = s; }
export function setMood(m) { mood = m; }
function note(f, t, d, type, v, cutoff, attack = 0.005) {
  const o = AC.createOscillator(), g = AC.createGain(), fl = AC.createBiquadFilter();
  o.type = type; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.value = cutoff;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(fl); fl.connect(g); g.connect(musicGain); o.start(t); o.stop(t + d + 0.05);
}
function drum(t, low, v) {
  if (low) { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.18); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25); o.connect(g); g.connect(musicGain); o.start(t); o.stop(t + 0.3); }
  else { const n = AC.createBufferSource(), b = AC.createBuffer(1, AC.sampleRate * 0.12, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); n.buffer = b; const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; const g = AC.createGain(); g.gain.value = v; n.connect(f); f.connect(g); g.connect(musicGain); n.start(t); }
}
let mel = 4;
function schedule() {
  while (nextT < AC.currentTime + 0.25) {
    const s = step % 32, bar = Math.floor(step / 8) % 4, P = PROG[mood] || PROG.calm, ch = P[bar], battle = mood === 'battle';
    // pad (strings) at bar start
    if (s % 8 === 0) for (const m of ch) note(mtof(m), nextT, SPB * 8.5, 'sawtooth', battle ? 0.022 : 0.016, 900, 0.4);
    // plucked lute arpeggio
    const arp = [0, 1, 2, 1, 0, 2, 1, 2][s % 8]; note(mtof(ch[arp] + 12), nextT, 0.35, 'triangle', 0.05, 2600);
    // bass
    if (s % 4 === 0) note(mtof(ch[0] - 12), nextT, SPB * 3.5, 'triangle', 0.07, 600);
    // flute melody (random walk on the scale)
    if (s % 2 === 0 && Math.random() < (battle ? 0.7 : 0.5)) { mel = Math.max(0, Math.min(SCALE.length - 1, mel + [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)])); note(mtof(SCALE[mel] + 12), nextT, SPB * 1.8, 'sine', 0.035, 3000, 0.05); }
    // frame drum
    if (battle) { if (s % 4 === 0) drum(nextT, true, 0.18); if (s % 4 === 2) drum(nextT, false, 0.05); if (s % 8 === 7) drum(nextT, true, 0.1); }
    else { if (s % 8 === 0) drum(nextT, true, 0.09); if (s % 8 === 4) drum(nextT, false, 0.025); }
    nextT += SPB; step++;
  }
}
export function startMusic() { if (!AC || timer) return; nextT = AC.currentTime + 0.1; timer = setInterval(schedule, 80); }
export function stopMusic() { if (timer) { clearInterval(timer); timer = null; } }
