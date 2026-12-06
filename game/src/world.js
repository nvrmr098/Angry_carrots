// ===== World layout: lakes, river, bridges, landmarks (shared by logic and renderer) =====
import { RINGS, MAX_RING, WORLD_R, FENCE_R } from './data.js';

function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const WATER = { lakes: [], river: [], width: 5.5, bridges: [], ready: false };
export const LANDMARKS = [];

function segD(px, pz, ax, az, bx, bz) { const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz; let t = l ? ((px - ax) * dx + (pz - az) * dz) / l : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(px - ax - dx * t, pz - az - dz * t); }
const ringOf = r => { for (let k = 1; k <= MAX_RING; k++) if (r < RINGS[k]) return k; return MAX_RING; };

export function initWater(pads, onRoad) {
  if (WATER.ready) return WATER; const rnd = mulberry(77777);
  const nearPad = (x, z, m) => pads.some(p => Math.hypot(p.x - x, p.z - z) < m || Math.hypot(p.dx - x, p.dz - z) < m);
  // lakes: more of them, bigger, spread over every land (swamp gets extra ponds)
  let tries = 0;
  while (WATER.lakes.length < 50 && tries++ < 6000) {
    const a = rnd() * Math.PI * 2, r = FENCE_R + 40 + rnd() * (WORLD_R - FENCE_R - 60), x = Math.cos(a) * r, z = Math.sin(a) * r, k = ringOf(r);
    const lr = (k === 6 ? 7 : 9) + rnd() * (k === 6 ? 8 : 14);
    if (k === 4 && rnd() < 0.7) continue; // the desert is dry
    if (RINGS.some((R, i) => i > 0 && Math.abs(r - R) < lr + 12)) continue; // keep the border walls dry
    if (nearPad(x, z, lr + 10) || onRoad(x, z, lr + 5)) continue;
    if (WATER.lakes.some(l => Math.hypot(l.x - x, l.z - z) < l.r + lr + 26)) continue;
    WATER.lakes.push({ x, z, r: lr, frozen: k === 5 });
  }
  // river: from beyond the map edge to the outermost lake, meandering, avoiding pads
  const target = WATER.lakes.slice().sort((a, b) => Math.hypot(b.x, b.z) - Math.hypot(a.x, a.z))[0];
  if (target) {
    for (let attempt = 0; attempt < 60; attempt++) {
      const ta = Math.atan2(target.z, target.x) + (rnd() - 0.5) * 1.2, sx = Math.cos(ta) * (WORLD_R + 70), sz = Math.sin(ta) * (WORLD_R + 70);
      const pts = []; const n = 120, ph = rnd() * 6, amp = 10 + rnd() * 10;
      const dx = target.x - sx, dz = target.z - sz, Lr = Math.hypot(dx, dz), px = -dz / Lr, pz = dx / Lr;
      for (let i = 0; i <= n; i++) { const t = i / n; const m = (Math.sin(t * 11 + ph) * amp + Math.sin(t * 27 + ph * 2) * amp * 0.25) * Math.sin(t * Math.PI); pts.push({ x: sx + dx * t + px * m, z: sz + dz * t + pz * m }); }
      if (pts.some(p => nearPad(p.x, p.z, WATER.width + 8) || Math.hypot(p.x, p.z) < FENCE_R + 40)) continue;
      WATER.river = pts; break;
    }
    let last = -99; WATER.river.forEach((p, i) => { if (i < 1 || i > WATER.river.length - 2) return; if (onRoad(p.x, p.z, 1.5) && i - last > 6) { last = i; const a = WATER.river[i - 1], b = WATER.river[i + 1]; WATER.bridges.push({ x: p.x, z: p.z, ang: Math.atan2(b.z - a.z, b.x - a.x) }); } });
  }
  WATER.ready = true; return WATER;
}
// 0 = dry land, 1 = middle of water; also used for the shore
export function waterAt(x, z) {
  let w = 0;
  for (const l of WATER.lakes) { const dx = x - l.x, dz = z - l.z; if (Math.abs(dx) > l.r + 4 || Math.abs(dz) > l.r + 4) continue; const d = Math.hypot(dx, dz); if (d < l.r + 3) w = Math.max(w, Math.min(1, (l.r + 3 - d) / 5)); }
  const R = WATER.river; if (R.length) { const r = Math.hypot(x, z); if (r > 60) { const W2 = WATER.width + 2; for (let i = 0; i < R.length - 1; i++) { const a = R[i], b = R[i + 1]; if ((a.x - x > 16 && b.x - x > 16) || (x - a.x > 16 && x - b.x > 16) || (a.z - z > 16 && b.z - z > 16) || (z - a.z > 16 && z - b.z > 16)) continue; const d = segD(x, z, a.x, a.z, b.x, b.z); if (d < W2) w = Math.max(w, Math.min(1, (W2 - d) / 4)); } } }
  return w;
}
export function onBridge(x, z) { return WATER.bridges.some(b => Math.hypot(b.x - x, b.z - z) < 7); }

// Baked water map for the GPU ground shader. Covers [-S/2, S/2]^2.
export const WMAP = { size: 768, span: 1900, data: null };
export function bakeWaterMap() {
  if (WMAP.data) return WMAP; const N = WMAP.size, S = WMAP.span, d = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = (i + 0.5) / N * S - S / 2, z = (j + 0.5) / N * S - S / 2; d[j * N + i] = Math.round(waterAt(x, z) * 255); }
  WMAP.data = d; return WMAP;
}

/* ---------- landmarks: big set pieces that give every land its own identity ---------- */
const LM_KINDS = [null,
  [['windmill', 7], ['farm', 10], ['well', 3.5], ['windmill', 7]],
  [['bigtree', 9], ['ruin', 9], ['mushring', 7], ['bigtree', 9], ['ruin', 9]],
  [['barn', 10], ['scarecrow', 3], ['windmill', 7], ['scarecrow', 3], ['barn', 10]],
  [['pyramid', 18], ['obelisk', 4], ['oasis', 13], ['obelisk', 4], ['pyramid', 15]],
  [['icespire', 8], ['igloo', 6], ['frozenstatue', 5], ['icespire', 8], ['igloo', 6]],
  [['hut', 8], ['totem', 3.5], ['bogtree', 8], ['hut', 8], ['totem', 3.5]],
  [['crystalspire', 9], ['arch', 9], ['geode', 8], ['crystalspire', 9], ['arch', 9]],
  [['volcano', 30], ['obsidianspire', 6], ['lavapool', 10], ['obsidianspire', 6], ['lavapool', 10]],
];
export function initLandmarks(pads, onRoad) {
  if (LANDMARKS.length) return LANDMARKS; const rnd = mulberry(31337);
  for (let k = 1; k <= MAX_RING; k++) {
    const r0 = k === 1 ? FENCE_R + 16 : RINGS[k - 1] + 6, r1 = RINGS[k] - 8, area = Math.PI * (r1 * r1 - r0 * r0);
    const list = LM_KINDS[k], n = Math.min(list.length * 2, Math.max(3, Math.round(area / 9000)));
    for (let i = 0; i < n; i++) {
      const [kind, rad] = list[i % list.length];
      for (let t = 0; t < 80; t++) {
        const a = rnd() * Math.PI * 2, r = r0 + rad + rnd() * Math.max(1, r1 - r0 - rad * 2), x = Math.cos(a) * r, z = Math.sin(a) * r;
        if (pads.some(p => Math.hypot(p.x - x, p.z - z) < rad + 9 || Math.hypot(p.dx - x, p.dz - z) < rad + 7)) continue;
        if (onRoad(x, z, rad + 3) || waterAt(x, z) > 0) continue;
        if (WATER.lakes.some(l => Math.hypot(l.x - x, l.z - z) < l.r + rad + 3)) continue;
        if (LANDMARKS.some(l => Math.hypot(l.x - x, l.z - z) < l.rad + rad + 12)) continue;
        LANDMARKS.push({ kind, x, z, rad, ring: k, rot: rnd() * Math.PI * 2, seed: Math.floor(rnd() * 1e6) }); break;
      }
    }
  }
  return LANDMARKS;
}
export function nearLandmark(x, z, m) { for (const l of LANDMARKS) if (Math.abs(l.x - x) < l.rad + m && Math.abs(l.z - z) < l.rad + m && Math.hypot(l.x - x, l.z - z) < l.rad + m) return l; return null; }
