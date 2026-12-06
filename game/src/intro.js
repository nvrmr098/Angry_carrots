// ===== Surreal 3D intro cinematic (about 6.5 seconds, tap to skip) =====
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

const DUR = 6.6;
function blob(r, d, amp, seed) { const g = new THREE.IcosahedronGeometry(r, d), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + (Math.sin(x * 1.7 + seed) * Math.sin(y * 2.1 + seed) * Math.sin(z * 1.9)) * amp; p.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals(); return g; }

export function playIntro(renderer, bloom, onDone) {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.5, 3000);
  scene.fog = new THREE.FogExp2(0x2a1240, 0.0035);
  // nebula sky
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1500, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { T: { value: 0 } },
    vertexShader: 'varying vec3 vD; void main(){ vD=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform float T; varying vec3 vD; float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453);}
      float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
      void main(){ vec3 d=vD; float a=n(d*3.0+vec3(T*0.05,0,0))*0.6+n(d*7.0-vec3(0,T*0.04,0))*0.4;
        vec3 c=mix(vec3(0.05,0.02,0.12),vec3(0.35,0.08,0.45),smoothstep(0.3,0.8,a)); c=mix(c,vec3(1.0,0.45,0.15),smoothstep(0.62,0.95,a)*smoothstep(-0.2,0.4,d.y)*0.7);
        c=mix(c,vec3(0.1,0.6,0.7),smoothstep(0.7,1.0,n(d*5.0+vec3(5.0)))*0.5); c+=vec3(step(0.996,h(floor(d*400.0))))*(0.6+0.4*sin(T*3.0+h(floor(d*400.0))*50.0));
        gl_FragColor=vec4(c,1.0); }` }));
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffb0ff, 0x302040, 1.2));
  const key = new THREE.DirectionalLight(0xffb070, 3); key.position.set(-200, 120, -300); scene.add(key);
  // giant carrot moon
  const pts = [[0, 0], [0.2, 0.1], [0.45, 0.6], [0.62, 1.2], [0.66, 1.6], [0.55, 1.92], [0.3, 2.05], [0, 2.1]].map(p => new THREE.Vector2(p[0], p[1]));
  const moon = new THREE.Group(); const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 48), new THREE.MeshStandardMaterial({ color: 0xff7a1a, emissive: 0xff5a00, emissiveIntensity: 0.9, roughness: 0.5 }));
  body.scale.setScalar(110); body.rotation.z = Math.PI; moon.add(body);
  for (let i = -1; i <= 1; i++) { const l = new THREE.Mesh(new THREE.ConeGeometry(18, 120, 6), new THREE.MeshStandardMaterial({ color: 0x3ac02a, emissive: 0x1a8010, emissiveIntensity: 0.8 })); l.position.set(i * 25, -260, 0); l.rotation.z = Math.PI + i * 0.4; moon.add(l); }
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(16, 20, 12), new THREE.MeshBasicMaterial({ color: 0xffffff })); e.position.set(s * 26, -60, 66); moon.add(e); const pu = new THREE.Mesh(new THREE.SphereGeometry(8, 16, 10), new THREE.MeshBasicMaterial({ color: 0x220000 })); pu.position.set(s * 24, -60, 80); moon.add(pu); const br = new THREE.Mesh(new THREE.BoxGeometry(40, 7, 6), new THREE.MeshBasicMaterial({ color: 0x3a0a00 })); br.position.set(s * 26, -36, 74); br.rotation.z = s * 0.45; moon.add(br); }
  moon.position.set(120, 520, -1100); scene.add(moon);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: radial('#ffb060'), color: 0xff8a3a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); halo.scale.set(900, 900, 1); halo.position.copy(moon.position).add(new THREE.Vector3(0, -120, -60)); scene.add(halo);
  // floating islands
  const islands = [], rockM = new THREE.MeshStandardMaterial({ color: 0x7a6a8a, roughness: 0.9, flatShading: true }), grassM = new THREE.MeshStandardMaterial({ color: 0x6acb4a, roughness: 0.8, flatShading: true }), leafM = new THREE.MeshStandardMaterial({ color: 0x3aa05a, flatShading: true }), crysM = new THREE.MeshStandardMaterial({ color: 0x9a7aff, emissive: 0x7a4aff, emissiveIntensity: 2.2, flatShading: true });
  const IS = [[0, 0, 0, 30], [-90, 30, -120, 18], [80, -20, -160, 22], [-60, -40, 60, 14], [110, 40, -40, 12], [-140, 10, -260, 26], [40, 70, -320, 20]];
  IS.forEach(([x, y, z, r], i) => { const g = new THREE.Group(); const rock = new THREE.Mesh(blob(1, 1, 0.25, i), rockM); rock.scale.set(r, r * 1.3, r); rock.position.y = -r * 0.9; rock.geometry = new THREE.ConeGeometry(1, 2, 9, 3); rock.rotation.x = Math.PI; rock.scale.set(r, r * 0.9, r);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.95, r * 0.15, 18), grassM); g.add(rock, top);
    for (let k = 0; k < 4 + r / 4; k++) { const a = Math.random() * 6.28, d = Math.random() * r * 0.7, t = new THREE.Mesh(new THREE.ConeGeometry(r * 0.12, r * 0.4, 7), leafM); t.position.set(Math.cos(a) * d, r * 0.25, Math.sin(a) * d); g.add(t); }
    const c = new THREE.Mesh(new THREE.OctahedronGeometry(r * 0.18, 0), crysM); c.position.set(r * 0.5, r * 0.4, 0); c.scale.y = 2; g.add(c);
    g.position.set(x, y, z); scene.add(g); islands.push({ g, y, ph: i, c }); });
  // castle on the main island
  const stone = new THREE.MeshStandardMaterial({ color: 0xd8d0c4, roughness: 0.8, flatShading: true }), roof = new THREE.MeshStandardMaterial({ color: 0x3a6ad0, flatShading: true });
  const castle = new THREE.Group(); castle.add(mesh(new THREE.BoxGeometry(10, 14, 10), stone, 0, 9, 0)); castle.add(mesh(new THREE.ConeGeometry(8, 8, 4), roof, 0, 20, 0, Math.PI / 4));
  for (const [x, z] of [[-9, -9], [9, -9], [-9, 9], [9, 9]]) { castle.add(mesh(new THREE.CylinderGeometry(2.6, 3, 14, 12), stone, x, 7, z)); castle.add(mesh(new THREE.ConeGeometry(3.4, 6, 12), roof, x, 17, z)); }
  const win = new THREE.MeshBasicMaterial({ color: 0xffd080 }); for (const [x, y] of [[-2, 10], [2, 10], [0, 6]]) castle.add(mesh(new THREE.BoxGeometry(1.2, 2, 0.2), win, x, y, 5.05));
  islands[0].g.add(castle);
  // waterfalls and magic particles
  const N = 2600, P = new Float32Array(N * 3), C = new Float32Array(N * 3), D = [];
  for (let i = 0; i < N; i++) { const wf = i < 900; const isl = IS[i % 4]; const a = Math.random() * 6.28;
    D.push(wf ? { wf, x: isl[0] + Math.cos(a) * isl[3], z: isl[2] + Math.sin(a) * isl[3] * 0.3 + isl[3] * 0.7, y0: isl[1], y: isl[1] - Math.random() * 120, s: 30 + Math.random() * 30 } : { wf, r: 40 + Math.random() * 220, a: Math.random() * 6.28, y: -60 + Math.random() * 200, s: 0.05 + Math.random() * 0.2 });
    const col = wf ? new THREE.Color(0xbfe8ff) : new THREE.Color().setHSL(Math.random() < 0.5 ? 0.08 : 0.78, 1, 0.65); C.set([col.r, col.g, col.b], i * 3); }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(P, 3)); pg.setAttribute('color', new THREE.BufferAttribute(C, 3));
  const pts3 = new THREE.Points(pg, new THREE.PointsMaterial({ size: 2.2, vertexColors: true, map: radial('#ffffff'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); scene.add(pts3);
  // camera path: swoop through islands to the castle
  const path = new THREE.CatmullRomCurve3([new THREE.Vector3(-260, 160, -520), new THREE.Vector3(-120, 80, -260), new THREE.Vector3(40, 40, -130), new THREE.Vector3(90, 30, 40), new THREE.Vector3(20, 28, 75)]);
  const look = new THREE.CatmullRomCurve3([new THREE.Vector3(120, 300, -1100), new THREE.Vector3(0, 60, -400), new THREE.Vector3(0, 10, -60), new THREE.Vector3(0, 12, 0), new THREE.Vector3(0, 14, 0)]);
  let composer = null;
  if (bloom) { composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, cam)); composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.9, 0.7, 0.55)); composer.addPass(new OutputPass()); }
  const title = document.getElementById('introTitle'), skip = document.getElementById('introSkip'), fade = document.getElementById('introFade');
  title.classList.remove('show'); fade.style.opacity = 0; document.getElementById('intro').classList.remove('hidden');
  let t = 0, last = performance.now(), done = false, raf;
  const finish = () => { if (done) return; done = true; cancelAnimationFrame(raf); fade.style.opacity = 1; setTimeout(() => { document.getElementById('intro').classList.add('hidden'); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); if (composer) composer.dispose(); onDone(); }, 350); };
  skip.onclick = finish; document.getElementById('intro').onpointerdown = e => { if (t > 0.6) finish(); };
  const v = new THREE.Vector3();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    const f = Math.min(1, t / (DUR - 0.6)), e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
    cam.position.copy(path.getPoint(e)); cam.lookAt(look.getPoint(e)); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix();
    sky.material.uniforms.T.value = t; moon.rotation.y = Math.sin(t * 0.5) * 0.2; moon.position.y = 520 + Math.sin(t) * 10;
    islands.forEach(o => { o.g.position.y = o.y + Math.sin(t * 0.8 + o.ph) * 4; o.c.rotation.y = t * 2; });
    for (let i = 0; i < N; i++) { const d = D[i]; if (d.wf) { d.y -= d.s * dt; if (d.y < d.y0 - 140) d.y = d.y0; P[i * 3] = d.x; P[i * 3 + 1] = d.y; P[i * 3 + 2] = d.z; } else { d.a += d.s * dt; P[i * 3] = Math.cos(d.a) * d.r; P[i * 3 + 1] = d.y + Math.sin(t + i) * 3; P[i * 3 + 2] = Math.sin(d.a) * d.r - 120; } }
    pg.attributes.position.needsUpdate = true;
    if (t > DUR - 2.2) title.classList.add('show');
    if (composer) { composer.setSize(innerWidth, innerHeight); composer.render(); } else renderer.render(scene, cam);
    if (t >= DUR) { finish(); return; }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
}
function mesh(g, m, x, y, z, ry = 0) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.y = ry; return o; }
function radial(col) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, col); gr.addColorStop(0.3, col + 'aa'); gr.addColorStop(1, col + '00'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
