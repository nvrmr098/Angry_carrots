// ===== Procedural textures and textured materials =====
import * as THREE from 'three';

function hash(x, y, s) { let h = (x * 374761393 + y * 668265263 + s * 1442695041) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function vnoise(x, y, s, per) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const w = k => ((k % per) + per) % per; const a = hash(w(xi), w(yi), s), b = hash(w(xi + 1), w(yi), s), c = hash(w(xi), w(yi + 1), s), d = hash(w(xi + 1), w(yi + 1), s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
// tileable fractal noise, p in [0,1)
function fbm(px, py, base, oct, s) { let a = 0, amp = 0.5, f = base, n = 0; for (let i = 0; i < oct; i++) { a += vnoise(px * f, py * f, s + i, f) * amp; n += amp; amp *= 0.5; f *= 2; } return a / n; }

function canvasTex(size, draw, opts = {}) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d'); draw(g, size);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  if (opts.srgb) t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}
function pixels(size, fn) { return (g) => { const img = g.createImageData(size, size), d = img.data; for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const v = fn(x / size, y / size, x, y); const i = (y * size + x) * 4; if (typeof v === 'number') { const c = Math.max(0, Math.min(255, v * 255)); d[i] = d[i + 1] = d[i + 2] = c; } else { d[i] = v[0]; d[i + 1] = v[1]; d[i + 2] = v[2]; } d[i + 3] = 255; } g.putImageData(img, 0, 0); }; }

export const TEX = {};
export function buildTextures(quality) {
  const S = quality === 'low' ? 256 : 512;
  // grass detail: mottled + many blade strokes (grayscale, ~0.75 mean)
  TEX.grass = canvasTex(S, (g, s) => {
    pixels(s, (u, v) => 0.62 + fbm(u, v, 4, 5, 1) * 0.3)(g);
    for (let i = 0; i < s * 9; i++) { const x = Math.random() * s, y = Math.random() * s, l = 3 + Math.random() * 7, a = -Math.PI / 2 + (Math.random() - 0.5) * 0.9, b = 120 + Math.random() * 120;
      g.strokeStyle = `rgba(${b},${b},${b},${0.25 + Math.random() * 0.35})`; g.lineWidth = 0.8 + Math.random(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    for (let i = 0; i < s * 1.2; i++) { g.fillStyle = `rgba(40,40,40,${Math.random() * 0.25})`; g.fillRect(Math.random() * s, Math.random() * s, 2, 2); }
  });
  // generic ground (sand/snow/ash): soft fbm + speckles
  TEX.ground = canvasTex(S, (g, s) => { pixels(s, (u, v) => 0.66 + fbm(u, v, 6, 6, 7) * 0.26 + (hash(u * s | 0, v * s | 0, 3) > 0.985 ? -0.25 : 0))(g); });
  // dirt road: pebbles and ruts
  TEX.dirt = canvasTex(S, (g, s) => {
    pixels(s, (u, v) => 0.6 + fbm(u, v, 5, 6, 11) * 0.3)(g);
    for (let i = 0; i < s * 0.9; i++) { const x = Math.random() * s, y = Math.random() * s, r = 1 + Math.random() * 3.5, b = 150 + Math.random() * 100; g.fillStyle = `rgb(${b},${b},${b})`; g.beginPath(); g.ellipse(x, y, r, r * 0.75, Math.random() * 3, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(x + 0.8, y + 0.9, r, r * 0.6, 0, 0, 7); g.fill(); }
  });
  // stone bricks
  TEX.stone = canvasTex(S, (g, s) => {
    pixels(s, (u, v) => 0.7 + fbm(u, v, 8, 5, 21) * 0.22)(g);
    const rows = 8, bh = s / rows; for (let r = 0; r < rows; r++) { const off = (r % 2) * 0.5, n = 4; for (let c = -1; c <= n; c++) { const bw = s / n, x = (c + off) * bw, y = r * bh;
      const sh = 0.82 + Math.random() * 0.25; g.fillStyle = `rgba(${sh > 1 ? 255 : 0},${sh > 1 ? 255 : 0},${sh > 1 ? 255 : 0},${Math.abs(sh - 1) * 0.6})`; g.fillRect(x + 2, y + 2, bw - 4, bh - 4);
      g.strokeStyle = 'rgba(40,36,30,.75)'; g.lineWidth = 3; g.strokeRect(x + 1.5, y + 1.5, bw - 3, bh - 3); g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x + 4, y + bh - 4); g.lineTo(x + 4, y + 4); g.lineTo(x + bw - 4, y + 4); g.stroke(); } }
  });
  // wood planks
  TEX.wood = canvasTex(S, (g, s) => {
    pixels(s, (u, v) => 0.62 + fbm(u * 0.15, v * 3, 8, 5, 31) * 0.3 + Math.sin(v * 160 + fbm(u, v, 4, 3, 2) * 12) * 0.04)(g);
    const n = 6; for (let i = 0; i <= n; i++) { g.fillStyle = 'rgba(30,20,10,.6)'; g.fillRect(i * s / n - 1.5, 0, 3, s); }
    for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(30,20,10,.55)'; g.beginPath(); g.arc(Math.random() * s, Math.random() * s, 1.8, 0, 7); g.fill(); }
  });
  // roof shingles
  TEX.roof = canvasTex(S, (g, s) => {
    pixels(s, (u, v) => 0.68 + fbm(u, v, 8, 4, 41) * 0.22)(g);
    const rows = 10, h = s / rows; for (let r = 0; r < rows; r++) { const n = 8, w = s / n, off = (r % 2) * w / 2; for (let c = -1; c <= n; c++) { const x = c * w + off, y = r * h;
      const grd = g.createLinearGradient(0, y, 0, y + h); grd.addColorStop(0, 'rgba(255,255,255,.12)'); grd.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = grd; g.beginPath(); g.roundRect(x + 1, y, w - 2, h, [0, 0, w / 2, w / 2]); g.fill(); } }
  });
  // bark
  TEX.bark = canvasTex(S, (g, s) => { pixels(s, (u, v) => 0.55 + fbm(u * 6, v * 0.6, 4, 5, 51) * 0.45 - (fbm(u * 10, v * 0.5, 4, 2, 57) > 0.62 ? 0.25 : 0))(g); });
  // leaves (dense foliage detail)
  TEX.leaf = canvasTex(S, (g, s) => {
    pixels(s, (u, v) => 0.55 + fbm(u, v, 6, 4, 61) * 0.3)(g);
    for (let i = 0; i < s * 3; i++) { const x = Math.random() * s, y = Math.random() * s, r = 2 + Math.random() * 4.5, b = 110 + Math.random() * 145; g.fillStyle = `rgba(${b},${b},${b},.85)`; g.beginPath(); g.ellipse(x, y, r, r * 0.55, Math.random() * 3.14, 0, 7); g.fill(); }
  });
  // rock
  TEX.rock = canvasTex(S, (g, s) => { pixels(s, (u, v) => { const n = fbm(u, v, 5, 6, 71); const c = fbm(u, v, 12, 3, 77); return 0.5 + n * 0.45 - (Math.abs(c - 0.5) < 0.02 ? 0.3 : 0); })(g); });
  // grass blades (alpha) for 3D grass clumps
  TEX.blade = canvasTex(256, (g, s) => {
    g.clearRect(0, 0, s, s);
    for (let i = 0; i < 26; i++) { const x = 14 + Math.random() * (s - 28), w = 3 + Math.random() * 5, h = s * (0.45 + Math.random() * 0.55), bend = (Math.random() - 0.5) * 40;
      const grd = g.createLinearGradient(0, s, 0, s - h); grd.addColorStop(0, '#5a5a5a'); grd.addColorStop(1, '#ffffff'); g.fillStyle = grd;
      g.beginPath(); g.moveTo(x - w, s); g.quadraticCurveTo(x + bend * 0.3, s - h * 0.6, x + bend, s - h); g.quadraticCurveTo(x + bend * 0.3 + w * 0.3, s - h * 0.6, x + w, s); g.fill(); }
  });
  TEX.blade.wrapS = TEX.blade.wrapT = THREE.ClampToEdgeWrapping;
  return TEX;
}

// Triplanar textured standard material: texture comes from world position, color from vertex colors
export function triMat(tex, { scale = 0.3, rough = 0.85, metal = 0, strength = 1.35, flat = true, wind = 0, emissive } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, metalness: metal, flatShading: flat });
  if (emissive) { m.emissive = new THREE.Color(emissive); }
  const uni = { tTex: { value: tex }, tScale: { value: scale }, tStr: { value: strength }, uTime: { value: 0 }, uWind: { value: wind } };
  m.userData.uni = uni;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, uni);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN; uniform float uTime; uniform float uWind;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        mat4 tM = modelMatrix;
        #ifdef USE_INSTANCING
          tM = modelMatrix * instanceMatrix;
        #endif
        vec4 tWP = tM * vec4(transformed, 1.0);
        if (uWind > 0.0) { float h = max(0.0, transformed.y - 1.5); vec2 sw = vec2(sin(uTime*1.6 + tWP.x*0.15 + tWP.z*0.1), cos(uTime*1.3 + tWP.z*0.15)) * h * uWind * 0.04; transformed.xz += sw; tWP.xz += sw; }
        vWP = tWP.xyz; vWN = normalize(mat3(tM) * objectNormal);`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN; uniform sampler2D tTex; uniform float tScale; uniform float tStr;')
      .replace('#include <map_fragment>', `#include <map_fragment>
        vec3 bw = pow(abs(normalize(vWN)), vec3(4.0)); bw /= (bw.x + bw.y + bw.z + 1e-4);
        vec3 tc = texture2D(tTex, vWP.zy * tScale).rgb * bw.x + texture2D(tTex, vWP.xz * tScale).rgb * bw.y + texture2D(tTex, vWP.xy * tScale).rgb * bw.z;
        diffuseColor.rgb *= tc * tStr;`);
  };
  m.customProgramCacheKey = () => 'tri' + (wind > 0 ? 'w' : '');
  return m;
}
export function updateMatTime(mats, t) { for (const m of mats) if (m.userData.uni) m.userData.uni.uTime.value = t; }
