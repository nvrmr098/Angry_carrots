// ===== World layout: lakes, river, bridges (shared by logic and renderer) =====
import { RINGS } from './data.js';

function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const WATER = { lakes: [], river: [], width: 4.5, bridges: [], ready: false };

function segD(px, pz, ax, az, bx, bz) { const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz; let t = l ? ((px - ax) * dx + (pz - az) * dz) / l : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(px - ax - dx * t, pz - az - dz * t); }

export function initWater(pads, onRoad) {
  if (WATER.ready) return WATER; const rnd = mulberry(77777);
  const nearPad = (x, z, m) => pads.some(p => Math.hypot(p.x - x, p.z - z) < m || Math.hypot(p.dx - x, p.dz - z) < m);
  // lakes
  let tries = 0;
  while (WATER.lakes.length < 7 && tries++ < 600) {
    const a = rnd() * Math.PI * 2, r = 55 + rnd() * 95, x = Math.cos(a) * r, z = Math.sin(a) * r, lr = 6 + rnd() * 6;
    if (nearPad(x, z, lr + 9) || onRoad(x, z, lr + 4)) continue;
    if (WATER.lakes.some(l => Math.hypot(l.x - x, l.z - z) < l.r + lr + 20)) continue;
    WATER.lakes.push({ x, z, r: lr });
  }
  // river: from the map edge to the outermost lake, meandering, avoiding pads
  const target = WATER.lakes.slice().sort((a, b) => Math.hypot(b.x, b.z) - Math.hypot(a.x, a.z))[0];
  if (target) {
    for (let attempt = 0; attempt < 40; attempt++) {
      const ta = Math.atan2(target.z, target.x) + (rnd() - 0.5) * 1.6, sx = Math.cos(ta) * 215, sz = Math.sin(ta) * 215;
      const pts = []; const n = 80, ph = rnd() * 6, amp = 6 + rnd() * 6;
      for (let i = 0; i <= n; i++) { const t = i / n; const bx = sx + (target.x - sx) * t, bz = sz + (target.z - sz) * t; const dx = target.x - sx, dz = target.z - sz, L = Math.hypot(dx, dz); const px = -dz / L, pz = dx / L; const m = Math.sin(t * 9 + ph) * amp * Math.sin(t * Math.PI); pts.push({ x: bx + px * m, z: bz + pz * m }); }
      if (pts.some(p => nearPad(p.x, p.z, WATER.width + 7) || Math.hypot(p.x, p.z) < 45)) continue;
      WATER.river = pts; break;
    }
    // bridges where the river crosses a road
    let last = -99; WATER.river.forEach((p, i) => { if (i < 1 || i > WATER.river.length - 2) return; if (onRoad(p.x, p.z, 1.5) && i - last > 6) { last = i; const a = WATER.river[i - 1], b = WATER.river[i + 1]; WATER.bridges.push({ x: p.x, z: p.z, ang: Math.atan2(b.z - a.z, b.x - a.x) }); } });
  }
  WATER.ready = true; return WATER;
}
// 0 = dry land, 1 = middle of water; also used for the shore
export function waterAt(x, z) {
  let w = 0;
  for (const l of WATER.lakes) { const d = Math.hypot(x - l.x, z - l.z); if (d < l.r + 3) w = Math.max(w, Math.min(1, (l.r + 3 - d) / 5)); }
  const R = WATER.river; if (R.length) { const r = Math.hypot(x, z); if (r > 40) for (let i = 0; i < R.length - 1; i += 1) { const a = R[i], b = R[i + 1]; if (Math.abs(a.x - x) > 14 && Math.abs(b.x - x) > 14) continue; if (Math.abs(a.z - z) > 14 && Math.abs(b.z - z) > 14) continue; const d = segD(x, z, a.x, a.z, b.x, b.z); if (d < WATER.width + 2) w = Math.max(w, Math.min(1, (WATER.width + 2 - d) / 4)); } }
  return w;
}
export function onBridge(x, z) { return WATER.bridges.some(b => Math.hypot(b.x - x, b.z - z) < 6); }
