# Angry Carrots intro trailer soundtrack (7.0 s, 48 kHz stereo), synced to cinema.js cues.
import numpy as np, sys
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR = 48000; DUR = 7.0; N = int(SR * DUR)
rng = np.random.default_rng(1206)
L = np.zeros(N); Rr = np.zeros(N)
tt = np.arange(N) / SR

def sos(kind, f, order=2):
    if kind == 'band': return butter(order, [f[0] / (SR / 2), f[1] / (SR / 2)], 'band', output='sos')
    return butter(order, f / (SR / 2), kind, output='sos')
def filt(x, kind, f, order=2): return sosfilt(sos(kind, f, order), x)
def env(n, a, d, s_lvl=0.0, r=0.0, hold=0.0):
    a_n, d_n, h_n = int(a * SR), int(d * SR), int(hold * SR)
    e = np.zeros(n); i = 0
    seg = np.linspace(0, 1, max(a_n, 1)); k = min(len(seg), n); e[:k] = seg[:k]; i = k
    if i < n: k = min(h_n, n - i); e[i:i + k] = 1; i += k
    if i < n: seg = np.exp(-np.arange(n - i) / max(d * SR, 1)) * (1 - s_lvl) + s_lvl; e[i:] = seg
    if r > 0: rn = min(int(r * SR), n); e[-rn:] *= np.linspace(1, 0, rn)
    return e
def put(x, t0, gain=1.0, pan=0.0):
    i = int(t0 * SR); n = min(len(x), N - i)
    if n <= 0 or i < 0: return
    gl, gr = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    L[i:i + n] += x[:n] * gain * gl * 1.414; Rr[i:i + n] += x[:n] * gain * gr * 1.414
def phase(freq):  # freq array -> phase
    return 2 * np.pi * np.cumsum(freq) / SR
def saw(freq, n):
    f = np.broadcast_to(freq, (n,)).astype(float); ph = phase(f); out = np.zeros(n)
    for k in range(1, 24):
        m = (k * f) < SR / 2.2
        out += np.where(m, np.sin(k * ph) / k, 0)
    return out * 0.6
def noise(n): return rng.standard_normal(n)
def brown(n): x = np.cumsum(noise(n)); x -= np.convolve(x, np.ones(2001) / 2001, 'same'); return x / (np.abs(x).max() + 1e-9)
def note(f): return 440 * 2 ** ((f - 69) / 12)

# ---------- 0-1.9 s: awakening ----------
n = int(2.3 * SR); t = np.arange(n) / SR
pad = sum(saw(f * (1 + d), n) for f in (note(38), note(45), note(50)) for d in (-0.003, 0.003))
pad = filt(pad, 'low', 500) * np.minimum(1, t / 0.9) * np.where(t > 1.9, np.exp(-(t - 1.9) / 0.15), 1)
put(pad, 0, 0.06, -0.2); put(pad[::-1][:0] if False else pad, 0.004, 0.05, 0.25)
wind = filt(noise(n), 'band', (250, 1100)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.35 * t)) * np.minimum(1, t / 0.6) * np.where(t > 1.9, 0, 1)
put(wind, 0, 0.05, 0.1)
for _ in range(16):  # crickets
    t0 = rng.uniform(0.05, 1.8); m = int(0.09 * SR); k = np.arange(m) / SR
    c = np.sin(2 * np.pi * rng.uniform(4200, 5200) * k) * (np.sin(2 * np.pi * 32 * k) > 0) * np.hanning(m)
    put(c, t0, 0.012, rng.uniform(-0.8, 0.8))
def thump(f0, f1, dur, click=0.0):
    m = int(dur * SR); k = np.arange(m) / SR; f = f1 + (f0 - f1) * np.exp(-k / (dur * 0.25))
    x = np.sin(phase(f)) * np.exp(-k / (dur * 0.35))
    if click: x += filt(noise(m), 'high', 1500) * np.exp(-k / 0.008) * click
    return x
for t0 in (0.28, 0.44, 0.9, 1.06):  # heartbeat
    put(thump(70, 38, 0.22), t0, 0.5 if t0 in (0.28, 0.9) else 0.32)
m = int(0.7 * SR); k = np.arange(m) / SR
rum = filt(brown(m), 'low', 140) * (k / 0.7) ** 2; put(rum, 0.72, 0.9)
# eye sting at 1.25 (reverse swell into a dissonant metallic shimmer)
m = int(0.3 * SR); rs = filt(noise(m), 'band', (2000, 9000)) * np.linspace(0, 1, m) ** 3; put(rs, 0.95, 0.12)
m = int(1.0 * SR); k = np.arange(m) / SR
sting = sum(np.sin(2 * np.pi * f * k + 3 * np.sin(2 * np.pi * f * 1.41 * k) * np.exp(-k / 0.2)) for f in (1568, 1661, 2349)) * np.exp(-k / 0.28)
put(sting, 1.25, 0.06, -0.3); put(sting, 1.252, 0.06, 0.3)
# burst at 1.36: sub boom + dirt blast + debris crackle
put(thump(62, 28, 0.9), 1.36, 1.0)
m = int(0.45 * SR); k = np.arange(m) / SR; put(filt(noise(m), 'low', 2500) * np.exp(-k / 0.09), 1.36, 0.35)
for _ in range(40):
    m = int(0.012 * SR); put(filt(noise(m), 'band', (800, 4000)) * np.hanning(m), 1.38 + rng.exponential(0.18), 0.05, rng.uniform(-0.7, 0.7))
# carrot roar 1.4-1.88
m = int(0.5 * SR); k = np.arange(m) / SR; f0 = 120 - 40 * k / 0.5 + 6 * np.sin(2 * np.pi * 7 * k)
src = saw(f0, m) + 0.35 * noise(m)
roar = sum(filt(src, 'band', (fc * 0.8, fc * 1.25)) * g for fc, g in ((650, 1.0), (1150, 0.7), (2500, 0.35)))
roar = np.tanh(roar * 3) * env(m, 0.05, 0.3, 0.6, 0.12)
put(roar, 1.4, 0.4, -0.1); put(roar, 1.405, 0.3, 0.15)

# ---------- 1.9-4.05 s: uprising ----------
m = int(0.3 * SR); k = np.arange(m) / SR
whoosh = filt(noise(m), 'band', (300, 4000)) * (k / 0.3) ** 2; put(whoosh, 1.62, 0.3)
def taiko(g=1.0, pan=0.0, t0=0.0, f0=82):
    put(thump(f0, 46, 0.55, click=0.4), t0, g, pan)
taiko(1.2, 0, 1.9, 75)
m = int(1.4 * SR); k = np.arange(m) / SR; crash = filt(noise(m), 'high', 3500) * np.exp(-k / 0.35); put(crash, 1.9, 0.11, -0.3); put(crash[::-1][::-1], 1.901, 0.11, 0.3)
for t0 in (2.33, 2.55, 2.76, 3.19, 3.4, 3.62, 3.73, 3.83, 3.94, 4.0):
    taiko(0.75 if t0 < 3.7 else 0.95, rng.uniform(-0.4, 0.4), t0)
step = 60 / 140 / 4  # 16th notes at 140 bpm
seq = [50, 50, 50, 53, 50, 50, 52, 50]
i = 0; t0 = 1.95
while t0 < 4.0:
    f = note(seq[i % 8] - 12); m = int(step * 0.9 * SR); k = np.arange(m) / SR
    s1 = filt(saw(f, m) + saw(f * 1.005, m) + 0.5 * saw(f * 2, m), 'low', 1600) * np.exp(-k / 0.05)
    put(s1, t0, 0.05 + 0.05 * (t0 - 1.95) / 2.1, -0.15 if i % 2 else 0.15); t0 += step; i += 1
m = int(1.3 * SR); k = np.arange(m) / SR
trem = sum(saw(note(n_) * (1 + d), m) for n_ in (74, 81, 86) for d in (-0.002, 0.002)) * (0.6 + 0.4 * np.sin(2 * np.pi * 14 * k))
trem = filt(trem, 'low', 4000) * (k / 1.3) ** 2; put(trem, 2.75, 0.03, -0.3); put(trem, 2.76, 0.03, 0.3)
for tb in (2.55, 3.45):  # thunder: crack + long rumble
    m = int(0.08 * SR); k = np.arange(m) / SR; put(filt(noise(m), 'high', 1200) * np.exp(-k / 0.02), tb + 0.02, 0.4, 0.4 if tb < 3 else -0.4)
    m = int(1.8 * SR); k = np.arange(m) / SR
    r = filt(brown(m), 'low', 260) * env(m, 0.06, 0.5) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 3.3 * k)))
    put(r, tb + 0.05, 0.9, 0.3 if tb < 3 else -0.3)
m = int(2.1 * SR); k = np.arange(m) / SR
march = np.zeros(m)
for j in range(int(2.1 / (60 / 140 / 2))):  # army footsteps
    i0 = int(j * (60 / 140 / 2) * SR); s1 = thump(55, 35, 0.18); e_ = min(len(s1), m - i0); march[i0:i0 + e_] += s1[:e_]
put(march * np.linspace(0.3, 1, m), 1.95, 0.22)

# ---------- 4.05-5.6 s: the defender ----------
def brass(freqs, dur, a=0.06, cutoff=2400, d=0.6):
    m = int(dur * SR); k = np.arange(m) / SR; x = np.zeros(m)
    for f in freqs:
        for dd in (-0.004, 0, 0.004): x += saw(f * (1 + dd), m)
    fc = 400 + cutoff * (1 - np.exp(-k / 0.12))
    y = np.zeros(m); blk = 1024
    for b0 in range(0, m, blk):  # time-varying lowpass in blocks
        seg = x[b0:b0 + blk]; y[b0:b0 + blk] = sosfilt(sos('low', float(fc[min(b0, m - 1)])), seg)
    return np.tanh(y * 0.8) * env(m, a, d, 0.65, 0.12)
def choir(freqs, dur):
    m = int(dur * SR); k = np.arange(m) / SR; x = np.zeros(m)
    for f in freqs:
        for dd in (-0.006, -0.002, 0.003, 0.007): x += saw(f * (1 + dd) * (1 + 0.004 * np.sin(2 * np.pi * 5.2 * k + dd * 900)), m)
    y = sum(filt(x, 'band', (fc * 0.85, fc * 1.18)) * g for fc, g in ((800, 1.0), (1150, 0.55), (2900, 0.18)))
    return y * env(m, 0.35, 2.0, 0.9, 0.3)
taiko(1.1, 0, 4.05, 70); put(crash, 4.05, 0.08)
put(brass([note(50), note(57), note(62)], 1.55, cutoff=1800), 4.05, 0.15, -0.2)
put(choir([note(62), note(66), note(69)], 1.55), 4.07, 0.12, 0.2)
for f_, t0, d in ((62, 4.08, 0.24), (66, 4.32, 0.2), (69, 4.52, 0.4), (74, 4.93, 0.65)):
    put(brass([note(f_)], d, a=0.03, cutoff=3200, d=0.4), t0, 0.2, 0.1)
m = int(0.6 * SR); k = np.arange(m) / SR  # horse neigh
fN = 980 - 420 * (k / 0.6) + 90 * np.sin(2 * np.pi * 12.5 * k)
nb_ = saw(fN, m) + 0.4 * noise(m)
neigh = sum(filt(nb_, 'band', (fc * 0.8, fc * 1.25)) * g for fc, g in ((1000, 1.0), (1700, 0.6), (3000, 0.3))) * env(m, 0.04, 0.35, 0.5, 0.15)
put(np.tanh(neigh * 2), 4.2, 0.12, 0.25)
m = int(0.5 * SR); creak = np.zeros(m); pos_ = 0.0  # bow creak (stick-slip clicks speeding up)
while pos_ < 0.5:
    i0 = int(pos_ * SR); c = filt(noise(160), 'band', (900, 3500)) * np.hanning(160); e_ = min(160, m - i0); creak[i0:i0 + e_] += c[:e_]
    pos_ += 1 / (25 + 90 * pos_ / 0.5)
put(creak, 4.47, 0.12, 0.15)
m = int(0.6 * SR); k = np.arange(m) / SR  # release twang + thump
twang = np.sin(2 * np.pi * 196 * k + 2 * np.sin(2 * np.pi * 392 * k) * np.exp(-k / 0.05)) * np.exp(-k / 0.12) + 0.5 * np.sin(2 * np.pi * 98 * k) * np.exp(-k / 0.08)
put(twang, 5.05, 0.35); put(thump(90, 50, 0.25), 5.05, 0.5)
for j in range(14):  # the volley whooshing away
    m = int(0.5 * SR); k = np.arange(m) / SR; fc = 3000 - 2200 * k / 0.5
    w = np.zeros(m); blk = 1200
    src = noise(m)
    for b0 in range(0, m, blk): w[b0:b0 + blk] = sosfilt(sos('band', (max(200, fc[b0] * 0.7), fc[b0] * 1.3)), src[b0:b0 + blk])
    put(w * np.sin(np.pi * k / 0.5) ** 2, 5.05 + j * 0.012, 0.08, rng.uniform(-0.8, 0.8))

j = 0; t0 = 4.55
while t0 < 5.04:  # timpani roll building to the release
    put(thump(92, 60, 0.3), t0, 0.12 + 0.5 * ((t0 - 4.55) / 0.5) ** 2, 0.2 if j % 2 else -0.2); t0 += 0.045; j += 1
m = int(0.35 * SR); k = np.arange(m) / SR
put(filt(noise(m), 'band', (600, 7000)) * (k / 0.35) ** 2.5 + 0.3 * np.sin(phase(300 + 900 * (k / 0.35) ** 2)) * (k / 0.35) ** 2, 5.25, 0.18)
# ---------- 5.6-7.0 s: impact + title ----------
for j in range(5):  # arrows whistling down
    m = int(0.32 * SR); k = np.arange(m) / SR; f = (2300 - 1300 * k / 0.32) * (1 + j * 0.03)
    put(np.sin(phase(f)) * np.sin(np.pi * k / 0.32) ** 2, 5.56 + j * 0.03, 0.03, rng.uniform(-0.6, 0.6))
m = int(0.28 * SR); k = np.arange(m) / SR; riser = filt(noise(m), 'band', (500, 8000)) * (k / 0.28) ** 3
put(riser, 5.82, 0.25)
def impact(t0, g, slow=1.0):
    put(thump(58 / slow, 26 / slow, 0.7 * slow, click=0.2), t0, g)
    m = int(0.35 * slow * SR); k = np.arange(m) / SR
    put(filt(noise(m), 'low', 3000 / slow) * np.exp(-k / (0.07 * slow)), t0, g * 0.3, rng.uniform(-0.5, 0.5))
    m = int(0.12 * SR); k = np.arange(m) / SR
    put(filt(noise(m), 'band', (400, 1800)) * np.exp(-k / 0.03), t0 + 0.01, g * 0.2, rng.uniform(-0.6, 0.6))
for t0, g in ((5.8, 0.8), (5.87, 0.6), (5.95, 0.7), (6.02, 0.55)):
    impact(t0, g, 1.5)
# TITLE SLAM at 6.1: braam + sub + crash, resolving into D major
m = int(0.95 * SR); k = np.arange(m) / SR
braam = np.zeros(m)
for f in (note(26), note(38), note(45), note(50)):
    for dd in (-0.005, 0, 0.005): braam += saw(f * (1 + dd), m)
y = np.zeros(m); blk = 1024
for b0 in range(0, m, blk):
    fc = 300 + 2600 * np.exp(-(b0 / SR) / 0.35); y[b0:b0 + blk] = sosfilt(sos('low', fc), braam[b0:b0 + blk])
put(np.tanh(y * 1.2) * env(m, 0.01, 0.6, 0.35, 0.3), 6.1, 0.2)
put(thump(48, 24, 1.2), 6.1, 1.1)
m = int(0.9 * SR); k = np.arange(m) / SR; put(filt(noise(m), 'high', 2500) * np.exp(-k / 0.3), 6.1, 0.16, -0.25); put(filt(noise(m), 'high', 2500) * np.exp(-k / 0.3), 6.102, 0.16, 0.25)
put(brass([note(50), note(57), note(62), note(66)], 0.9, a=0.02, cutoff=2600, d=0.9), 6.1, 0.07)
put(choir([note(62), note(66), note(69), note(74)], 0.92), 6.1, 0.06)
for t0, g in ((6.25, 0.35), (6.4, 0.25), (6.52, 0.2)):
    impact(t0, g, 1.8)

# ---------- reverb + master ----------
ir_n = int(2.4 * SR); k = np.arange(ir_n) / SR
irL = noise(ir_n) * np.exp(-k / 0.45); irR = noise(ir_n) * np.exp(-k / 0.45)
irL = filt(irL, 'low', 6000); irR = filt(irR, 'low', 6000); irL /= np.abs(irL).sum() ** 0.5 * 4; irR /= np.abs(irR).sum() ** 0.5 * 4
wetL = fftconvolve(L, irL)[:N]; wetR = fftconvolve(Rr, irR)[:N]
outL = L + wetL * 0.35; outR = Rr + wetR * 0.35
outL = filt(outL, 'high', 28); outR = filt(outR, 'high', 28)
fade = np.ones(N); fn = int(0.3 * SR); fade[-fn:] = np.linspace(1, 0, fn) ** 1.5; fade[:int(0.02 * SR)] = np.linspace(0, 1, int(0.02 * SR))
pk = max(np.abs(outL).max(), np.abs(outR).max())
outL = np.tanh(outL / pk * 1.4) / np.tanh(1.4) * 0.89 * fade; outR = np.tanh(outR / pk * 1.4) / np.tanh(1.4) * 0.89 * fade
out = np.stack([outL, outR], 1)
wavfile.write(sys.argv[1] if len(sys.argv) > 1 else '/tmp/intro.wav', SR, (out * 32767).astype(np.int16))
print('ok', out.shape, 'peak', np.abs(out).max(), 'rms', np.sqrt((out ** 2).mean()))
