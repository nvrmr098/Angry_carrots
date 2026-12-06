import * as L from '../src/logic.js';
import { PERKS, perkCost } from '../src/data.js';
const G = L.G; const HOURS = +(process.argv[2] || 12); const DT = 1 / 20;
L.initGame(null);
let falls = 0, deaths = 0; const AWAY = +process.env.AWAY || 0;
let ckpt = L.serialize(), defeats = 0, lastLog = 0, milestones = [];
const t0 = Date.now();
let mode = 'fight';
while (G.S.time < HOURS * 3600) {
  for (const [t, d] of G.events) {
    if (t === 'checkpoint') ckpt = L.serialize();
    if (t === 'castleFall') { falls++; milestones.push(`castle fell @ ${(G.S.time/60).toFixed(0)}m ring ${G.S.ring} night=${!!(d&&1)}`); }
    if (t === 'heroDown') deaths++;
    if (t === 'expand') milestones.push(`ring ${d.ring} @ ${(G.S.time / 60).toFixed(0)}m`);
    if (t === 'victory') milestones.push(`KING beaten @ ${(G.S.time / 60).toFixed(0)}m`);
    if (t === 'finished') milestones.push(`100% @ ${(G.S.time / 60).toFixed(0)}m`);
  }
  G.events.length = 0;
  for (const [t, d] of []) {}
  if (G.over) { defeats++; milestones.push(`GAME OVER (${G.overWhy}) @ ${(G.S.time/60).toFixed(0)}m ring ${G.S.ring}`); L.continueGame(true); continue; }
  // perks
  for (const P of PERKS) { const l = G.S.perks[P.id] || 0; if (l < P.max && G.S.gems >= perkCost(l)) L.buyPerk(P.id); }
  // bot movement
  const h = G.hero, g = G.guide; let tx = null, tz = null;
  const danger = G.enemies.filter(e => e.x * e.x + e.z * e.z < 30 * 30).length;
  if (g && g.pad && G.S.coins >= g.cost * 0.999 && danger < 12) { tx = g.pad.dx; tz = g.pad.dz; }
  else if (G.S.ring >= 8 && !G.S.kingBeaten && !G.kingActive && danger < 5 && L.progress() > 0.7) { const p = G.pads.find(p => p.kind === 'king'); tx = p.dx; tz = p.dz; }
  else { let best = null, bd = 1e9; for (const e of G.enemies) { const d = e.x * e.x + e.z * e.z; if (d < bd) { bd = d; best = e; } }
    if (best) { const a = Math.atan2(best.z, best.x), r = Math.max(12, Math.sqrt(bd) - 12); tx = Math.cos(a) * r; tz = Math.sin(a) * r; } else { tx = 0; tz = 16; }
    if (G.chests.length && danger < 4) { tx = G.chests[0].x; tz = G.chests[0].z; } }
  if (AWAY && (G.raid || L.G.raidT < 20)) { const a = 1.0, R = Math.min(L.G.def.layers[L.G.def.layers.length-1].R - 15, 200); tx = Math.cos(a) * R; tz = Math.sin(a) * R; }
  const dx = tx - h.x, dz = tz - h.z, d = Math.hypot(dx, dz);
  G.joy.x = d > 0.8 ? dx / d : 0; G.joy.z = d > 0.8 ? dz / d : 0;
  if (G.stormCd <= 0 && G.enemies.length > 10) L.useStorm(); for (const k of ["charge","slam","cry"]) if (G.enemies.length > 6) L.useAbility(k);
  L.update(DT);
  if (G.S.time - lastLog > (+process.env.LOGI || 1800)) { lastLog = G.S.time; const W = L.weapon(); console.log(`${(G.S.time/3600).toFixed(1)}h ring ${G.S.ring} prog ${(L.progress()*100).toFixed(1)}% coins ${Math.round(G.S.coins)} inc ${G.income.toFixed(1)}/s gems ${G.S.gems} wep ${W.name}+${W.sub} army ${L.armyInfo().count}x${L.armyInfo().tier} enemies ${G.enemies.length} castle ${Math.round(G.castle.hp)} kills ${G.S.st.kills} defeats ${defeats} raids ${G.S.st.raids} night ${G.S.st.nightRaids||0} fence ${G.pads.find(p=>p.kind==='fence').l} traps ${G.pads.find(p=>p.kind==='traps').l} segDown ${G.def.segs.filter(s=>s.dead).length} twDown ${G.pads.filter(p=>p.down).length} peace ${Math.round(G.peaceT)}`); }
  if (G.S.finished) break;
}
console.log(milestones.join('\n'));
console.log('final', (G.S.time/3600).toFixed(2)+'h', 'progress', (L.progress()*100).toFixed(1), 'gameovers', defeats, 'castleFalls', falls, 'heroDeaths', deaths, 'real', ((Date.now()-t0)/1000).toFixed(0)+'s');
