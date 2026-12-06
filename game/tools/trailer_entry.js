// Offline trailer renderer entry (not shipped in the app)
import * as THREE from 'three';
import { buildTextures } from '../src/textures.js';
import { createCinema, DUR } from '../src/cinema.js';
const qs = new URLSearchParams(location.search), W = +(qs.get('w') || 540), H = +(qs.get('h') || 1170), K = +(qs.get('k') || 3);
const canvas = document.getElementById('c'); canvas.width = W; canvas.height = H; canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H, false); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
(async () => {
  await document.fonts.load('100px "Luckiest Guy"');
  buildTextures('high');
  const cin = createCinema(renderer, W, H, { K });
  window.__frame = t => { cin.render(t); return true; };
  window.__DUR = DUR; window.__ready = true;
})().catch(e => { document.title = 'ERR ' + e.message; window.__err = String(e.stack || e); });
