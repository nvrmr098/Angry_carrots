// ===== save migration: v3 (small map) -> v4 (big map). Pad levels were stored by index in the old layout. =====
import { TORD } from './data.js';
const RINGS = [0, 46, 62, 78, 94, 110, 126, 140, 152], MAX_RING = 8;
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const d2 = (ax, az, bx, bz) => (ax - bx) * (ax - bx) + (az - bz) * (az - bz);
function pol(r, deg) { const a = deg * Math.PI / 180; return [Math.cos(a) * r, Math.sin(a) * r]; }
function oldPads() {
  const rnd = mulberry(424242); const pads = []; let id = 0;
  const add = (kind, ring, x, z, ex) => { const p = Object.assign({ id: id++, kind, ring, x, z, l: 0, paid: 0, cd: 0, ang: 0, tgt: null }, ex || {});
    // the pad you stand on sits in front (towards the camera, +z) of the building
    if (kind === 'expand' || kind === 'king') { p.dx = x; p.dz = z; } else { p.dx = x; p.dz = z + 6; }
    pads.push(p); return p; };
  // core (ring 1)
  add('armory', 1, ...pol(24, 205)); add('barracks', 1, ...pol(24, 335)); add('smith', 1, ...pol(25, 150)); add('stable', 1, ...pol(25, 30));
  add('castle', 1, ...pol(21, 90)); add('shrine', 1, ...pol(24, 255));
  add('tower', 1, ...pol(37, 180), { tt: 'archer' }); add('tower', 1, ...pol(37, 0), { tt: 'archer' }); add('tower', 1, ...pol(38, 120), { tt: 'archer' });
  add('mine', 1, ...pol(38, 60));
  add('expand', 1, ...pol(RINGS[1] - 6, 280));
  for (let k = 2; k <= MAX_RING; k++) {
    const nT = 2 + Math.ceil(k / 2), items = [];
    for (let i = 0; i < nT; i++) items.push('tower');
    items.push('mine'); if (k >= 5) items.push('mine');
    const avail = TORD.slice(0, k);
    const expAng = k < MAX_RING ? 280 + k * 47 : null;
    if (k < MAX_RING) add('expand', k, ...pol(RINGS[k] - 6, expAng));
    if (k === MAX_RING) add('king', k, ...pol(RINGS[k] - 7, 270));
    const off = rnd() * 360; let ti = 0;
    items.forEach((kind, i) => {
      let tries = 0, x, z;
      do {
        const ang = off + i * 360 / items.length + (rnd() - 0.5) * 20 + tries * 7;
        const r = RINGS[k - 1] + 7 + rnd() * (RINGS[k] - RINGS[k - 1] - 17);
        [x, z] = pol(r, ang); tries++;
      } while (tries < 40 && pads.some(q => d2(q.x, q.z, x, z) < 15 * 15 || d2(q.dx, q.dz, x, z + 6) < 12 * 12));
      if (kind === 'tower') { const tt = ti === 0 ? TORD[k - 1] : avail[Math.floor(rnd() * avail.length)]; ti++; add('tower', k, x, z, { tt }); }
      else add('mine', k, x, z);
    });
  }
  return pads;
}


// remap old pad levels onto the new pad list (same kind, same land, same tower type when possible)
export function migratePads(save, newPads) {
  if (!save || (save.v || 3) >= 4 || !save.pl) return save;
  const oldL = oldPads(), used = new Set(), pl = newPads.map(() => [0, 0]);
  const order = oldL.map((p, i) => i).sort((a, b) => (save.pl[b] ? save.pl[b][0] : 0) - (save.pl[a] ? save.pl[a][0] : 0));
  for (const i of order) { const v = save.pl[i]; if (!v || (!v[0] && !v[1])) continue; const o = oldL[i];
    let j = newPads.findIndex((p, k) => !used.has(k) && p.kind === o.kind && p.ring === o.ring && (o.kind !== 'tower' || p.tt === o.tt));
    if (j < 0) j = newPads.findIndex((p, k) => !used.has(k) && p.kind === o.kind && p.ring === o.ring);
    if (j < 0) continue; used.add(j); pl[j] = [Math.min(v[0], 99), v[1] || 0]; }
  save.pl = pl; save.v = 4; save.migrated = true;
  // two story missions were added (Palisade before the Woods, traps before the first dungeon)
  if ((save.story || 0) >= 8) save.story += 2;
  return save;
}
