// SecureWithVikash bright sets for Deep Dive 3D: sunny campus, study room with a live laptop, USB stick, x-ray stick.
import * as THREE from 'three';
import { rbox, ellipsoid, capsule, smin, sphere, mesh, noise3 } from './sdf.js';
import { lightRig } from './engine.js';

const std = (color, rough = 0.7, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, ...extra });
export function canvasTex(w, h, draw, rep = [1, 1]) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 8; return t; }
const sh = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };
const box = (w, h, d, mat, x = 0, y = 0, z = 0) => { const m = sh(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); m.position.set(x, y, z); return m; };
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ── textures ──
const grassTex = () => canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#6DB35A'; g.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { const l = 70 + rnd(i) * 60; g.fillStyle = `rgba(${l - 20},${l + 90},${l - 30},0.35)`; g.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 4 + rnd(i + 3) * 5); } }, [14, 14]);
const pavingTex = () => canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#D2C7B4'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(150,135,115,0.55)'; g.lineWidth = 3; for (let y = 0; y <= h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = (y / 64) % 2 ? 0 : 64; x <= w; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 64); g.stroke(); } } for (let i = 0; i < 800; i++) { g.fillStyle = `rgba(120,100,80,${0.05 + rnd(i) * 0.06})`; g.fillRect(rnd(i + 5) * w, rnd(i + 9) * h, 3, 3); } }, [2, 16]);
const brickTex = () => canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#E9DDCB'; g.fillRect(0, 0, w, h); for (let r = 0; r < 32; r++) for (let c = 0; c < 9; c++) { const o = r % 2 ? 28 : 0, l = rnd(r * 13 + c); g.fillStyle = `rgb(${170 + l * 40},${78 + l * 22},${60 + l * 15})`; g.fillRect(c * 60 - o + 2, r * 16 + 2, 56, 12); } }, [6, 3]);
const skyTex = () => canvasTex(64, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5FA8E8'); gr.addColorStop(0.55, '#A9D4F5'); gr.addColorStop(1, '#F3F0E4'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });

// ── props ──
/** a USB stick (red body, steel plug); pivot at its centre, plug pointing +x. Returns a Group (.plug) */
let USBGEO = null;
export function usbStick(col = '#E0313B', scale = 1) {
  const g = new THREE.Group();
  USBGEO ||= mesh((p) => rbox(p, [0, 0, 0], [0.026, 0.0065, 0.011], 0.005), [[-0.032, -0.01, -0.016], [0.032, 0.01, 0.016]], 0.0016);
  const body = sh(new THREE.Mesh(USBGEO, new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.3, clearcoat: 0.8 }))); g.add(body);
  const plug = box(0.022, 0.0075, 0.0145, std('#C9CED6', 0.25, { metalness: 0.9 }), 0.036, 0, 0); g.add(plug); g.plug = plug;
  const lab = box(0.022, 0.0005, 0.009, std('#FFFFFF', 0.6), -0.004, 0.0066, 0); g.add(lab);
  g.scale.setScalar(scale); return g;
}
/** a backpack to add to human.spine */
export function backpack(col = '#2F6FB5') { const m = sh(new THREE.Mesh(mesh((p) => rbox(p, [0, 0.26, -0.2], [0.15, 0.19, 0.07], 0.05), [[-0.2, 0.02, -0.3], [0.2, 0.5, -0.1]], 0.01), std(col, 0.6))); return m; }
function tree(x, z, s = 1, seed = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
  g.add(box(0.22, 2.2, 0.22, std('#7A5638', 0.9), 0, 1.1, 0));
  const leaf = std('#4F9A45', 0.75);
  for (let i = 0; i < 6; i++) { const m = sh(new THREE.Mesh(new THREE.IcosahedronGeometry(0.9 + rnd(seed + i) * 0.4, 2), leaf)); m.position.set((rnd(seed + i * 3) - 0.5) * 1.3, 2.5 + rnd(seed + i * 7) * 1.0, (rnd(seed + i * 5) - 0.5) * 1.3); g.add(m); }
  return g;
}
function building(w, h, d, x, z, ry, sign) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry;
  const bt = brickTex(); bt.repeat.set(w / 2.5, h / 2.5);
  g.add(box(w, h, d, std('#ffffff', 0.85, { map: bt }), 0, h / 2, 0));
  g.add(box(w + 0.3, 0.35, d + 0.3, std('#F1ECE2', 0.6), 0, h + 0.17, 0));
  const glass = new THREE.MeshPhysicalMaterial({ color: '#9CC9EE', roughness: 0.08, metalness: 0.2, emissive: '#5C8FC2', emissiveIntensity: 0.25 }), frame = std('#F6F3EC', 0.5);
  for (let r = 0; r < Math.floor(h / 2.2); r++) for (let c = 0; c < Math.floor(w / 2); c++) { const wx = -w / 2 + 1 + c * 2, wy = 1.4 + r * 2.2; if (r === 0 && Math.abs(wx) < 1.2) continue; g.add(box(1.1, 1.3, 0.06, frame, wx, wy, d / 2 + 0.02)); g.add(box(0.95, 1.15, 0.06, glass, wx, wy, d / 2 + 0.05)); }
  g.add(box(2.0, 2.4, 0.1, std('#3D5A80', 0.4), 0, 1.2, d / 2 + 0.04));
  if (sign) { const t = canvasTex(1024, 160, (c, W, H) => { c.fillStyle = '#1F3A5F'; c.fillRect(0, 0, W, H); c.fillStyle = '#FFFFFF'; c.font = '900 92px Inter, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(sign, W / 2, H / 2 + 4); }); const s = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.66), new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 })); s.position.set(0, 2.85, d / 2 + 0.08); g.add(s); }
  return g;
}

// ═════════ CAMPUS QUAD (bright midday sun) ═════════
export function campus(E, { sticks = 60 } = {}) {
  const scene = new THREE.Scene(); scene.environment = E.envMap; scene.environmentIntensity = 0.3;
  scene.background = skyTex(); scene.fog = new THREE.Fog('#BFD8EE', 35, 90);
  const ground = sh(new THREE.Mesh(new THREE.PlaneGeometry(90, 90), std('#ffffff', 0.95, { map: grassTex() }))); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  const pv = std('#ffffff', 0.8, { map: pavingTex() });
  const p1 = sh(new THREE.Mesh(new THREE.PlaneGeometry(3, 60), pv)); p1.rotation.x = -Math.PI / 2; p1.position.y = 0.005; scene.add(p1);
  const pv2 = std('#ffffff', 0.8, { map: pavingTex() }); pv2.map.repeat.set(16, 2);
  const p2 = sh(new THREE.Mesh(new THREE.PlaneGeometry(60, 3), pv2)); p2.rotation.x = -Math.PI / 2; p2.position.set(0, 0.006, -6); scene.add(p2);
  scene.add(building(18, 9, 6, 0, -16, 0, 'UNIVERSITY LIBRARY'));
  scene.add(building(14, 7.5, 6, -14, -4, Math.PI / 2, 'SCIENCE'));
  scene.add(building(14, 7.5, 6, 14, -4, -Math.PI / 2, 'STUDENT UNION'));
  [[-4, -10, 1.0], [4.5, -10.5, 1.1], [-5, 2, 0.9], [5, 3, 1.05], [-8, 9, 1.2], [8, 10, 1.0], [-4.5, 14, 0.95], [5, 16, 1.15], [-9, -8, 1.0], [9, -9, 0.9]].forEach(([x, z, s], i) => scene.add(tree(x, z, s, i * 11)));
  const wood = std('#A0703F', 0.7), iron = std('#2E3238', 0.4, { metalness: 0.6 });
  for (const [x, z] of [[-2.3, -2], [2.3, 1.5], [-2.3, 7]]) { const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; for (let i = 0; i < 3; i++) b.add(box(1.6, 0.05, 0.12, wood, 0, 0.45, -0.18 + i * 0.15)); b.add(box(1.6, 0.35, 0.05, wood, 0, 0.72, -0.28)); for (const sx of [-0.7, 0.7]) b.add(box(0.05, 0.45, 0.4, iron, sx, 0.22, -0.05)); scene.add(b); }
  for (const [x, z] of [[-1.9, -9], [1.9, -3], [-1.9, 4], [1.9, 11]]) { scene.add(box(0.08, 3.2, 0.08, iron, x, 1.6, z)); scene.add(box(0.35, 0.18, 0.35, iron, x, 3.25, z)); }
  // USB sticks scattered over the campus (index 0 = the hero stick on the path)
  const list = [];
  for (let i = 0; i < sticks; i++) {
    const s = usbStick(['#E0313B', '#2F6FB5', '#F2B233', '#3BA55C'][i % 4]);
    const pos = i === 0 ? [0.35, 0.007, 3.2] : [(rnd(i * 3.1) - 0.5) * 16, 0.007, -14 + rnd(i * 7.7) * 22];
    s.position.set(pos[0], pos[1] + 0.0065, pos[2]); s.rotation.y = rnd(i * 5.3) * 6.28; scene.add(s); list.push(s);
  }
  const L = lightRig(scene, { key: '#FFF1D6', keyI: 4.6, keyPos: [6, 12, 7], target: [0, 0, 0], rimCol: '#D7E8FF', rimI: 1.0, sky: '#CFE6FF', ground: '#7FA066', hemiI: 1.2, shadowBox: 9 });
  L.key.shadow.camera.far = 40;
  return { scene, sticks: list, lights: L };
}

// ═════════ STUDY ROOM (bright, big window) with a live laptop ═════════
export function studyRoom(E) {
  const scene = new THREE.Scene(); scene.environment = E.envMap; scene.environmentIntensity = 0.5;
  scene.background = new THREE.Color('#F3EDE2');
  const floorT = canvasTex(512, 512, (g, w, h) => { for (let i = 0; i < 8; i++) { const l = 175 + (i * 23) % 25; g.fillStyle = `rgb(${l + 15},${l - 20},${l - 60})`; g.fillRect(0, i * h / 8, w, h / 8); g.fillStyle = 'rgba(70,45,20,0.3)'; g.fillRect(0, i * h / 8, w, 3); } }, [5, 5]);
  const floor = sh(new THREE.Mesh(new THREE.PlaneGeometry(12, 12), std('#ffffff', 0.6, { map: floorT }))); floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const wall = std('#F4EBDD', 0.9);
  scene.add(box(12, 4, 0.2, wall, 0, 2, -1.6)); scene.add(box(0.2, 4, 8, wall, -2.6, 2, 1.5));
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.7), new THREE.MeshBasicMaterial({ map: skyTex() })); sky.position.set(0.6, 2.05, -1.49); scene.add(sky);
  const frm = std('#FFFFFF', 0.4); for (const [w, h, x, y] of [[2.75, 0.09, 0.6, 2.93], [2.75, 0.09, 0.6, 1.17], [0.09, 1.85, -0.73, 2.05], [0.09, 1.85, 1.93, 2.05], [0.06, 1.7, 0.6, 2.05]]) scene.add(box(w, h, 0.12, frm, x, y, -1.45));
  // shelf with colourful books (left wall)
  scene.add(box(0.35, 2.2, 1.6, std('#B98A5E', 0.6), -2.32, 1.1, -0.4));
  const bookCols = ['#D9534F', '#3E7CC9', '#F2B233', '#5E9A50', '#8E5EA2', '#E87A8C', '#2B3550'];
  for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { const hgt = 0.26 + rnd(r * 9 + i) * 0.1; scene.add(box(0.22, hgt, 0.12, std(bookCols[(r * 3 + i) % 7], 0.6), -2.25, 0.3 + r * 0.5 + hgt / 2, -1.08 + i * 0.16)); }
  // desk
  const deskTop = new THREE.MeshPhysicalMaterial({ color: '#C79A6B', roughness: 0.4, clearcoat: 0.4 });
  scene.add(box(1.8, 0.05, 0.8, deskTop, 0.4, 0.75, -0.95));
  for (const [x, z] of [[-0.42, -1.28], [1.22, -1.28], [-0.42, -0.62], [1.22, -0.62]]) scene.add(box(0.05, 0.75, 0.05, std('#2E3238', 0.4, { metalness: 0.5 }), x, 0.375, z));
  // chair
  const ch = new THREE.Group(); ch.position.set(0.3, 0, -0.18); const cm = std('#3E7CC9', 0.55);
  ch.add(box(0.48, 0.06, 0.46, cm, 0, 0.47, 0)); ch.add(box(0.48, 0.5, 0.06, cm, 0, 0.75, 0.22)); for (const [x, z] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) ch.add(box(0.035, 0.47, 0.035, std('#2E3238', 0.4), x, 0.235, z)); scene.add(ch);
  // plant + mug
  const pot = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.065, 0.14, 24), std('#C8734A', 0.6))); pot.position.set(1.12, 0.85, -1.15); scene.add(pot);
  for (let i = 0; i < 7; i++) { const l = sh(new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 10), std('#5E9A50', 0.6))); l.scale.set(0.6, 1.6, 0.4); l.position.set(1.12 + Math.sin(i * 2.4) * 0.06, 1.0 + (i % 3) * 0.04, -1.15 + Math.cos(i * 2.4) * 0.06); l.rotation.z = Math.sin(i * 2.4) * 0.7; scene.add(l); }
  const mug = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.1, 24), std('#FFFFFF', 0.3))); mug.position.set(-0.25, 0.83, -0.85); scene.add(mug);
  const LT = laptop(); LT.group.position.set(0.3, 0.775, -0.88); scene.add(LT.group);
  const L = lightRig(scene, { key: '#FFE3BE', keyI: 3.6, keyPos: [1.2, 3.4, -4], target: [0.3, 0.8, -0.5], rimCol: '#DCE8FF', rimI: 0.9, hemiI: 1.0, shadowBox: 3 });
  const fill = new THREE.DirectionalLight('#FFF3E6', 1.3); fill.position.set(-1, 2.5, 4); scene.add(fill);
  return { scene, laptop: LT, lights: L };
}

/** laptop with a live canvas screen and pressable keys. draw(fn) repaints the screen: fn(g, w, h). press(i, k) */
export function laptop() {
  const g = new THREE.Group(), alu = std('#C7CCD3', 0.3, { metalness: 0.7 });
  const base = box(0.44, 0.018, 0.3, alu, 0, 0.009, 0); g.add(base);
  const keys = []; const keyM = std('#2A2E35', 0.5);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) { const k = box(0.026, 0.006, 0.024, keyM, -0.165 + c * 0.03, 0.02, -0.105 + r * 0.03); g.add(k); keys.push(k); }
  g.add(box(0.12, 0.002, 0.07, std('#B3B9C1', 0.3, { metalness: 0.6 }), 0, 0.0185, 0.1));
  const port = box(0.004, 0.006, 0.014, std('#111', 0.5), 0.221, 0.009, 0.06); g.add(port);
  const lid = new THREE.Group(); lid.position.set(0, 0.018, -0.15); lid.rotation.x = -0.28; g.add(lid);
  lid.add(box(0.44, 0.29, 0.012, alu, 0, 0.145, -0.006));
  const c = document.createElement('canvas'); c.width = 880; c.height = 560; const sg = c.getContext('2d'); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.41, 0.26), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.set(0, 0.147, 0.0005); lid.add(scr);
  const glow = new THREE.PointLight('#BFD9FF', 0.0, 1.2, 2); glow.position.set(0, 0.15, 0.25); lid.add(glow);
  return { group: g, keys, lid, port, glow, portPos: () => port.getWorldPosition(new THREE.Vector3()),
    draw(fn) { sg.setTransform(1, 0, 0, 1, 0, 0); fn(sg, c.width, c.height); tex.needsUpdate = true; },
    press(set) { keys.forEach((k, i) => (k.position.y = set.has(i) ? 0.016 : 0.02)); } };
}

// ═════════ X-RAY USB (cyan glass stick, glowing chip, red malware) ═════════
export function xrayUsb(xmat) {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(mesh((p) => rbox(p, [0, 0, 0], [0.26, 0.065, 0.11], 0.05), [[-0.32, -0.1, -0.16], [0.32, 0.1, 0.16]], 0.012), xmat); g.add(shell);
  const plug = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.075, 0.145), xmat); plug.position.x = 0.37; g.add(plug);
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.012, 0.16), new THREE.MeshStandardMaterial({ color: '#1E7A5A', emissive: '#2FD18F', emissiveIntensity: 0.35, roughness: 0.4 })); g.add(pcb);
  const chip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.03, 0.09), new THREE.MeshStandardMaterial({ color: '#202833', emissive: '#4FD1E8', emissiveIntensity: 0.4 })); chip.position.set(-0.06, 0.02, 0); g.add(chip);
  const vm = new THREE.MeshPhysicalMaterial({ color: '#FF2E3E', emissive: '#FF1A2C', emissiveIntensity: 1.2, roughness: 0.3, clearcoat: 1 });
  const virus = new THREE.Group(); virus.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.035, 2), vm));
  const ico = new THREE.IcosahedronGeometry(1, 1); const P = ico.attributes.position; const seen = new Set();
  for (let i = 0; i < P.count; i++) { const v = new THREE.Vector3(P.getX(i), P.getY(i), P.getZ(i)).normalize(); const key = v.toArray().map((n) => n.toFixed(2)).join(); if (seen.has(key)) continue; seen.add(key); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.006, 0.03, 6), vm); s.position.copy(v.clone().multiplyScalar(0.045)); s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v); virus.add(s); const b = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), vm); b.position.copy(v.clone().multiplyScalar(0.062)); virus.add(b); }
  virus.position.set(0.08, 0.05, 0); g.add(virus);
  const red = new THREE.PointLight('#FF3344', 2.5, 1.2, 2); red.position.copy(virus.position); g.add(red);
  return { group: g, virus, red };
}

// ═════════ HOUSE FRONT (sunny street: brick terrace, front door, path, pavement) ═════════
export function houseFront(E, { doorNum = '12' } = {}) {
  const scene = new THREE.Scene(); scene.environment = E.envMap; scene.environmentIntensity = 0.3;
  scene.background = skyTex(); scene.fog = new THREE.Fog('#BFD8EE', 30, 80);
  const ground = sh(new THREE.Mesh(new THREE.PlaneGeometry(80, 80), std('#ffffff', 0.95, { map: grassTex() }))); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  const pv = std('#ffffff', 0.8, { map: pavingTex() }); pv.map.repeat.set(1, 4);
  const path = sh(new THREE.Mesh(new THREE.PlaneGeometry(1.4, 6), pv)); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.005, 2.0); scene.add(path);
  const pv2 = std('#ffffff', 0.8, { map: pavingTex() }); pv2.map.repeat.set(16, 1);
  const walk = sh(new THREE.Mesh(new THREE.PlaneGeometry(60, 2.2), pv2)); walk.rotation.x = -Math.PI / 2; walk.position.set(0, 0.006, 6.0); scene.add(walk);
  const road = sh(new THREE.Mesh(new THREE.PlaneGeometry(60, 6), std('#5A5F66', 0.9))); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.004, 10.1); scene.add(road);
  scene.add(building(10, 6.6, 6, 0, -3.95, 0, null));
  scene.add(building(10, 6.6, 6, -10.4, -3.95, 0, null)); scene.add(building(10, 6.6, 6, 10.4, -3.95, 0, null));
  // door number + step + low hedge
  const t = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#F4F1EA'; g.fillRect(0, 0, w, h); g.fillStyle = '#1F2A44'; g.font = '900 170px Inter, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(doorNum, w / 2, h / 2 + 6); });
  const num = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), new THREE.MeshStandardMaterial({ map: t })); num.position.set(1.35, 1.9, -0.88); scene.add(num);
  scene.add(box(2.4, 0.12, 0.6, std('#D8D2C6', 0.7), 0, 0.06, -0.65));
  const hedge = std('#4F8F45', 0.8); for (const x of [-3, 3]) scene.add(box(4, 0.7, 0.5, hedge, x, 0.35, 4.6));
  [[-6, 7.5, 1.0], [7, 7.6, 1.1]].forEach(([x, z, s], i) => scene.add(tree(x, z, s, 40 + i * 9)));
  const L = lightRig(scene, { key: '#FFF1D6', keyI: 4.4, keyPos: [5, 10, 9], target: [0, 1, 0], rimCol: '#D7E8FF', rimI: 0.9, sky: '#CFE6FF', ground: '#7FA066', hemiI: 1.2, shadowBox: 7 });
  L.key.shadow.camera.far = 40;
  return { scene, lights: L, door: V(0, 1.2, -0.9) };
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);

/** a smartphone with a live canvas screen (360x740). Pivot at its centre, screen faces +z. draw(fn): fn(g, w, h) */
export function phone3d() {
  const g = new THREE.Group();
  g.add(sh(new THREE.Mesh(mesh((p) => rbox(p, [0, 0, 0], [0.036, 0.074, 0.004], 0.006), [[-0.045, -0.085, -0.01], [0.045, 0.085, 0.01]], 0.002), std('#1E2229', 0.35))));
  const c = document.createElement('canvas'); c.width = 360; c.height = 740; const sg = c.getContext('2d'); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.066, 0.136), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.z = 0.0042; g.add(scr);
  return { group: g, draw(fn) { sg.setTransform(1, 0, 0, 1, 0, 0); fn(sg, c.width, c.height); tex.needsUpdate = true; } };
}
/** an envelope stuffed with cash (pivot at centre) */
export function cashEnvelope() {
  const g = new THREE.Group(); g.add(box(0.22, 0.012, 0.11, std('#F2E6CC', 0.7)));
  for (let i = 0; i < 3; i++) g.add(box(0.16, 0.012, 0.075, std('#6DAE6A', 0.6), -0.02 + i * 0.012, 0.012 + i * 0.008, 0));
  return g;
}

// ═════════ CAR + SMS BLASTER (added 11 Dec 2026 for the fake phone mast reel) ═════════
/** a small hatchback (pivot on the ground at its centre, nose to +x, ~3.9 m long) with an SMS blaster box on the back seat.
 *  .xray(k, xmat): 0 = real car, 1 = cyan glass body with the blaster glowing red inside. .blaster = the box (Group) */
export function car(col = '#3E6FB0') {
  const g = new THREE.Group(), paint = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.15 });
  const bodyGeo = mesh((p) => smin(rbox(p, [0, 0.52, 0], [1.9, 0.3, 0.82], 0.16), rbox(p, [-0.25, 0.98, 0], [1.15, 0.26, 0.74], 0.2), 0.12), [[-2.05, 0.15, -0.95], [2.05, 1.32, 0.95]], 0.035);
  const body = sh(new THREE.Mesh(bodyGeo, paint)); g.add(body);
  const glass = new THREE.MeshPhysicalMaterial({ color: '#1C2836', roughness: 0.08, metalness: 0.3, clearcoat: 1 });
  const win = (w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glass); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };
  const wins = [win(0.95, 0.36, -0.15, 1.0, 0.751), win(0.95, 0.36, -0.15, 1.0, -0.751, Math.PI), win(0.62, 0.34, -1.405, 1.0, 0, -Math.PI / 2), win(0.7, 0.32, 0.92, 1.0, 0, Math.PI / 2)];
  wins[3].rotation.x = 0; wins[3].position.x = 0.93;
  const tyre = std('#1D1F22', 0.85), hub = std('#C9CED6', 0.3, { metalness: 0.8 }); const wheels = [];
  for (const [x, z] of [[1.25, 0.78], [-1.25, 0.78], [1.25, -0.78], [-1.25, -0.78]]) { const w = new THREE.Group(); const t = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.22, 28), tyre)); t.rotation.x = Math.PI / 2; w.add(t); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.23, 20), hub); h.rotation.x = Math.PI / 2; w.add(h); w.position.set(x, 0.33, z); g.add(w); wheels.push(w); }
  const lamp = (c, x, z, e) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 0.26), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: e })); m.position.set(x, 0.66, z); g.add(m); };
  lamp('#FFF6D8', 1.95, 0.52, 0.4); lamp('#FFF6D8', 1.95, -0.52, 0.4); lamp('#C2121E', -1.95, 0.55, 0.5); lamp('#C2121E', -1.95, -0.55, 0.5);
  const plate = canvasTex(256, 64, (c, w, h) => { c.fillStyle = '#F5D23A'; c.fillRect(0, 0, w, h); c.fillStyle = '#111'; c.font = '900 40px Inter, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('FK23 ROB', w / 2, h / 2 + 2); });
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.12), new THREE.MeshStandardMaterial({ map: plate })); pl.position.set(-1.97, 0.5, 0); pl.rotation.y = -Math.PI / 2; g.add(pl);
  // the blaster: a grey case with four stubby antennas and a red LED, on the back seat
  const bl = new THREE.Group(); bl.add(box(0.42, 0.2, 0.3, std('#5A6068', 0.5, { metalness: 0.4 })));
  for (let i = 0; i < 4; i++) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.28, 10), std('#22252A', 0.5)); a.position.set(-0.15 + i * 0.1, 0.24, 0.08 * (i % 2 ? 1 : -1)); bl.add(a); }
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 10), new THREE.MeshStandardMaterial({ color: '#FF2030', emissive: '#FF2030', emissiveIntensity: 3 })); led.position.set(0.12, 0.05, 0.155); bl.add(led);
  bl.position.set(-0.55, 0.78, 0); g.add(bl);
  const redM = new THREE.MeshStandardMaterial({ color: '#FF3B4A', emissive: '#FF1F30', emissiveIntensity: 1.6 });
  const realMats = []; g.traverse((o) => { if (o.isMesh) realMats.push([o, o.material]); });
  return { group: g, blaster: bl, led, wheels,
    xray(k, xmat) { realMats.forEach(([o, m]) => { const inBl = bl.children.includes(o) || o === led; o.material = k > 0.5 && !inBl ? xmat : m; }); if (k > 0.5) bl.children.forEach((o) => { if (o.isMesh && o !== led) o.material = redM; }); } };
}

// ═════════ HOME ROUTER + SHOP TILL (added 17 Dec 2026: Day 12 router reel, wallet code scam reel) ═════════
/** an upright home router (pivot at its base, front faces +z, 0.3 m wide). .leds(t, col) blinks; pass xmat for the cyan-glass version with a red threat inside (.threat) */
export function router3d(xmat = null) {
  const g = new THREE.Group(), geo = mesh((p) => rbox(p, [0, 0.12, 0], [0.15, 0.1, 0.03], 0.018), [[-0.18, 0, -0.05], [0.18, 0.24, 0.05]], 0.006);
  const M = xmat || std('#F7F8FA', 0.35), D = xmat || std('#2B3038', 0.45);
  const b = new THREE.Mesh(geo, M); if (!xmat) sh(b); g.add(b);
  const foot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.016, 0.11), D); foot.position.y = 0.01; g.add(foot);
  for (const x of [-0.12, 0.12]) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.2, 14), D); a.position.set(x, 0.31, -0.03); a.rotation.z = -x * 1.4; if (!xmat) sh(a); g.add(a); }
  const L = []; for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.0075, 12, 10), new THREE.MeshBasicMaterial({ color: '#37C871', toneMapped: false })); l.position.set(-0.06 + i * 0.04, 0.075, 0.032); g.add(l); L.push(l); }
  let threat = null; if (xmat) { threat = new THREE.Mesh(new THREE.IcosahedronGeometry(0.04, 1), new THREE.MeshBasicMaterial({ color: '#FF3B3B', toneMapped: false })); threat.position.set(0, 0.14, 0); g.add(threat); }
  return { group: g, threat, leds(t, col = '#37C871') { L.forEach((l, i) => l.material.color.set(Math.sin(t * (7 + i * 2.3) + i) > -0.3 ? col : '#9AA3B2')); } };
}
/** a bright shop: shelves of boxes behind, a counter on the right with a card terminal. Customer stands at (0,0,0) facing +x, cashier at .cashier facing -x; camera on the +z side. .terminal.draw(fn) paints its 200x260 screen */
export function shopTill(E) {
  const scene = new THREE.Scene(); scene.environment = E.envMap; scene.environmentIntensity = 0.5; scene.background = new THREE.Color('#F1EEE8');
  const fl = sh(new THREE.Mesh(new THREE.PlaneGeometry(14, 12), std('#D9D3C8', 0.5))); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  scene.add(box(14, 4, 0.2, std('#E9F0F4', 0.9), 0, 2, -2.2));
  const cols = ['#D9534F', '#3E7CC9', '#F2B233', '#5E9A50', '#8E5EA2', '#E87A8C', '#2B3550', '#5FB7B0'], wood = std('#C79A6B', 0.6);
  for (let r = 0; r < 5; r++) { scene.add(box(6.4, 0.05, 0.5, wood, 0, 0.35 + r * 0.5, -1.85)); for (let i = 0; i < 19; i++) { const h = 0.2 + rnd(r * 21 + i) * 0.2; scene.add(box(0.22 + rnd(i + r) * 0.06, h, 0.26, std(cols[Math.floor(rnd(r * 7.7 + i * 3.3) * 8)], 0.55), -3 + i * 0.33, 0.375 + r * 0.5 + h / 2, -1.8)); } }
  scene.add(box(0.62, 0.95, 2.0, std('#F7F4EE', 0.6), 0.98, 0.475, 0)); scene.add(box(0.7, 0.05, 2.1, wood, 0.98, 0.97, 0));
  const tg = new THREE.Group(); tg.position.set(0.8, 0.995, 0.22); scene.add(tg); tg.add(sh(new THREE.Mesh(mesh((p) => rbox(p, [0, 0.05, 0], [0.05, 0.04, 0.085], 0.015), [[-0.08, -0.01, -0.12], [0.08, 0.12, 0.12]], 0.005), std('#23272E', 0.4))));
  const c = document.createElement('canvas'); c.width = 200; c.height = 260; const sg = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.1), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.rotation.x = -Math.PI / 2; scr.rotation.z = -Math.PI / 2; scr.position.y = 0.0925; tg.add(scr);
  const L = lightRig(scene, { key: '#FFF1DC', keyI: 3.6, keyPos: [-1.5, 4.5, 4], target: [0.4, 1, 0], rimCol: '#DCE8FF', rimI: 0.9, hemiI: 1.1, shadowBox: 3.5 });
  return { scene, lights: L, cashier: V(1.75, 0, 0), terminal: { group: tg, draw(fn) { sg.setTransform(1, 0, 0, 1, 0, 0); fn(sg, 200, 260); tex.needsUpdate = true; } } };
}

// ═════════ CAFÉ (added 18 Dec 2026: Day 13 backup reel) ═════════
/** bright café: big window wall, counter with a coffee machine on the left, round tables. Hero table at the origin
 *  (top at y 0.74, radius 0.38); seat a Human at (0, 0, 0.55) with rotation.y = PI to face it. .cups = Group list */
export function cafe(E) {
  const scene = new THREE.Scene(); scene.environment = E.envMap; scene.environmentIntensity = 0.5; scene.background = new THREE.Color('#F4EEE4');
  const floorT = canvasTex(512, 512, (g, w, h) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const l = (i + j) % 2 ? 228 : 196; g.fillStyle = `rgb(${l},${l - 12},${l - 30})`; g.fillRect(i * 64, j * 64, 64, 64); } }, [6, 6]);
  const fl = sh(new THREE.Mesh(new THREE.PlaneGeometry(16, 14), std('#ffffff', 0.55, { map: floorT }))); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  const wall = std('#F2E6D3', 0.9); scene.add(box(16, 4, 0.2, wall, 0, 2, -2.6)); scene.add(box(0.2, 4, 10, std('#E9D7BE', 0.9), -4.2, 2, 1));
  // big window on the back wall with sky + frame
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.0), new THREE.MeshBasicMaterial({ map: skyTex() })); sky.position.set(1.3, 1.9, -2.49); scene.add(sky);
  const frm = std('#2F3B35', 0.5); for (const [w, h, x, y] of [[4.8, 0.09, 1.3, 2.93], [4.8, 0.09, 1.3, 0.88], [0.09, 2.1, -1.05, 1.9], [0.09, 2.1, 3.65, 1.9], [0.06, 2.0, 1.3, 1.9]]) scene.add(box(w, h, 0.12, frm, x, y, -2.44));
  // sign
  const st = canvasTex(1024, 200, (g, w, h) => { g.fillStyle = '#2F3B35'; g.fillRect(0, 0, w, h); g.fillStyle = '#F6E7C8'; g.font = '900 120px Inter, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CAFÉ', w / 2, h / 2 + 6); });
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.31), new THREE.MeshStandardMaterial({ map: st })); sg.position.set(-2.6, 3.2, -2.49); scene.add(sg);
  // counter + coffee machine + cakes
  const wood = std('#B9824F', 0.55); scene.add(box(2.6, 1.0, 0.7, std('#3F5A4E', 0.6), -2.6, 0.5, -1.9)); scene.add(box(2.7, 0.06, 0.8, wood, -2.6, 1.03, -1.9));
  scene.add(box(0.5, 0.5, 0.4, std('#C9CED6', 0.25, { metalness: 0.8 }), -3.3, 1.31, -2.0)); scene.add(box(0.5, 0.08, 0.42, std('#22252A', 0.4), -3.3, 1.6, -2.0));
  for (let i = 0; i < 3; i++) { const c = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.09, 24), std(['#E8B4C0', '#F2D7A0', '#9B6A44'][i], 0.6))); c.position.set(-2.4 + i * 0.32, 1.11, -1.85); scene.add(c); }
  // tables
  const top = new THREE.MeshPhysicalMaterial({ color: '#F7F3EC', roughness: 0.35, clearcoat: 0.5 }), iron = std('#2E3238', 0.4, { metalness: 0.6 }), chairM = std('#C66B3D', 0.55);
  const cups = [];
  const table = (x, z, chairs) => {
    const t = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.04, 40), top)); t.position.set(x, 0.74, z); scene.add(t);
    const leg = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.72, 12), iron)); leg.position.set(x, 0.36, z); scene.add(leg);
    const ft = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.03, 24), iron)); ft.position.set(x, 0.015, z); scene.add(ft);
    const cup = new THREE.Group(); cup.add(sh(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.032, 0.08, 20), std('#FFFFFF', 0.3)))); const cof = new THREE.Mesh(new THREE.CircleGeometry(0.036, 20), std('#5A3A22', 0.4)); cof.rotation.x = -Math.PI / 2; cof.position.y = 0.035; cup.add(cof);
    cup.position.set(x - 0.14, 0.8, z + 0.05); scene.add(cup); cups.push(cup);
    for (const a of chairs) { const c = new THREE.Group(); c.position.set(x + Math.sin(a) * 0.62, 0, z + Math.cos(a) * 0.62); c.rotation.y = a; c.add(box(0.44, 0.05, 0.42, chairM, 0, 0.46, 0)); c.add(box(0.44, 0.42, 0.05, chairM, 0, 0.7, 0.2)); for (const [lx, lz] of [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]]) c.add(box(0.03, 0.46, 0.03, iron, lx, 0.23, lz)); scene.add(c); }
  };
  table(0, 0, [0]); table(-1.6, 0.6, [0, Math.PI]); table(1.7, 0.9, [Math.PI / 2]); table(-0.4, -1.4, [Math.PI * 0.75]); table(2.6, -1.2, [-Math.PI / 2]);
  // plant
  const pot = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.4, 24), std('#C8734A', 0.6))); pot.position.set(3.6, 0.2, -2.0); scene.add(pot);
  for (let i = 0; i < 9; i++) { const l = sh(new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), std('#5E9A50', 0.6))); l.scale.set(0.6, 1.7, 0.4); l.position.set(3.6 + Math.sin(i * 2.4) * 0.15, 0.6 + (i % 3) * 0.12, -2.0 + Math.cos(i * 2.4) * 0.15); l.rotation.z = Math.sin(i * 2.4) * 0.6; scene.add(l); }
  const L = lightRig(scene, { key: '#FFE8C8', keyI: 3.8, keyPos: [1.5, 4.5, -4], target: [0, 0.8, 0], rimCol: '#DCE8FF', rimI: 0.9, hemiI: 1.1, shadowBox: 4 });
  const fill = new THREE.DirectionalLight('#FFF3E6', 1.4); fill.position.set(2, 3, 5); scene.add(fill);
  return { scene, lights: L, cups };
}

// ═════════ BICYCLE + AIRPORT + STATION PLATFORM (added 21 Dec 2026: Day 16 photo location, fake helpline reel, train still) ═════════
/** a city bike, 1.7 m long along x, wheels on y 0 */
export function bicycle(col = '#D9483B') {
  const g = new THREE.Group(), paint = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.3, clearcoat: 1 }), dk = std('#22252A', 0.6), al = std('#C9CED6', 0.3, { metalness: 0.8 });
  const tube = (a, b, r, m) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A); const c = sh(new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 14), m)); c.position.copy(A).addScaledVector(d, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); g.add(c); };
  for (const x of [-0.53, 0.53]) { const t = sh(new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.022, 12, 48), dk)); t.position.set(x, 0.345, 0); g.add(t); const r = new THREE.Mesh(new THREE.TorusGeometry(0.295, 0.01, 8, 48), al); r.position.copy(t.position); g.add(r);
    for (let i = 0; i < 9; i++) { const a = i * Math.PI / 9; tube([x + Math.cos(a) * 0.29, 0.345 + Math.sin(a) * 0.29, 0], [x - Math.cos(a) * 0.29, 0.345 - Math.sin(a) * 0.29, 0], 0.0025, al); } }
  tube([-0.53, 0.345, 0], [-0.08, 0.3, 0], 0.016, paint); tube([-0.53, 0.345, 0], [-0.2, 0.78, 0], 0.013, paint); tube([-0.08, 0.3, 0], [-0.22, 0.86, 0], 0.019, paint); tube([-0.08, 0.3, 0], [0.36, 0.74, 0], 0.021, paint); tube([-0.2, 0.76, 0], [0.34, 0.82, 0], 0.019, paint);
  tube([0.53, 0.345, 0], [0.33, 0.9, 0], 0.017, paint); tube([0.33, 0.9, 0], [0.31, 0.98, 0], 0.014, al); tube([0.31, 0.98, -0.27], [0.31, 0.98, 0.27], 0.013, al); tube([0.31, 0.98, 0.17], [0.31, 0.98, 0.29], 0.02, dk); tube([0.31, 0.98, -0.17], [0.31, 0.98, -0.29], 0.02, dk);
  const s = sh(new THREE.Mesh(new THREE.SphereGeometry(0.1, 20, 14), dk)); s.scale.set(1.4, 0.35, 0.8); s.position.set(-0.23, 0.9, 0); g.add(s);
  const cr = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.012, 24), al)); cr.rotation.x = Math.PI / 2; cr.position.set(-0.08, 0.3, 0.03); g.add(cr);
  // front basket
  const bm = std('#B98A5E', 0.8); g.add(box(0.24, 0.17, 0.3, bm, 0.5, 0.9, 0)); return g;
}
/** wheeled suitcase, 0.62 m tall */
export function suitcase(col = '#2F8F9D') { const g = new THREE.Group(); const m = std(col, 0.45); g.add(sh(new THREE.Mesh(mesh((p) => rbox(p, [0, 0.35, 0], [0.19, 0.27, 0.11], 0.05), [[-0.25, 0.02, -0.17], [0.25, 0.68, 0.17]], 0.012), m))); for (const x of [-0.11, 0, 0.11]) g.add(box(0.012, 0.42, 0.005, std('#1E2229', 0.5), x, 0.35, 0.112));
  const al = std('#C9CED6', 0.3, { metalness: 0.8 }); for (const x of [-0.09, 0.09]) g.add(box(0.014, 0.36, 0.014, al, x, 0.78, -0.07)); g.add(box(0.21, 0.025, 0.03, std('#22252A', 0.5), 0, 0.965, -0.07)); for (const x of [-0.13, 0.13]) for (const z of [-0.07, 0.07]) g.add(box(0.03, 0.06, 0.04, std('#22252A', 0.6), x, 0.03, z)); return g; }
/** bright departures hall: window wall with sky (+ a parked plane tail) and a big live board (.board(fn), 1200x600) at y 2.9. Hero stands at (0,0,0) */
export function airport(E) {
  const scene = new THREE.Scene(); scene.environment = E.envMap; scene.environmentIntensity = 0.5; scene.background = new THREE.Color('#E8EEF3');
  const ft = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#D9DDE0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#C2C7CC'; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, h); g.moveTo(0, i * 128); g.lineTo(w, i * 128); g.stroke(); } }, [7, 7]);
  const fl = sh(new THREE.Mesh(new THREE.PlaneGeometry(26, 22), std('#ffffff', 0.35, { map: ft }))); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(24, 6), new THREE.MeshBasicMaterial({ map: skyTex() })); sky.position.set(0, 3, -7.2); scene.add(sky);
  const frm = std('#F4F6F8', 0.4); for (let i = -6; i <= 6; i++) scene.add(box(0.12, 6, 0.16, frm, i * 1.9, 3, -7)); for (const y of [0.3, 2.2, 5.6]) scene.add(box(24, 0.12, 0.16, frm, 0, y, -7));
  const pl = std('#FFFFFF', 0.35); const fus = sh(new THREE.Mesh(new THREE.CapsuleGeometry(0.75, 6, 12, 28), pl)); fus.rotation.z = Math.PI / 2; fus.position.set(4.6, 1.5, -7.08); fus.scale.z = 0.02; scene.add(fus); // parked plane outside, flattened against the glass
  for (let i = 0; i < 9; i++) scene.add(box(0.2, 0.24, 0.02, std('#4C7DB0', 0.3), 1.9 + i * 0.6, 1.65, -7.04));
  const bg = new THREE.Group(); scene.add(bg); const navy = std('#22355A', 0.55); bg.add(box(4.6, 2.35, 0.16, navy, 0, 3.0, -3.4)); for (const x of [-2.1, 2.1]) bg.add(box(0.1, 4, 0.1, std('#9AA3AE', 0.4, { metalness: 0.6 }), x, 2, -3.45));
  const c = document.createElement('canvas'); c.width = 1200; c.height = 600; const sg = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(4.36, 2.18), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.set(0, 3.0, -3.31); bg.add(scr);
  const seat = std('#3E7CC9', 0.5), al = std('#AEB6BF', 0.3, { metalness: 0.7 }); for (const [x, z] of [[-3.3, -1.6], [3.3, -1.8], [3.6, 0.6]]) for (let i = 0; i < 3; i++) { scene.add(box(0.5, 0.07, 0.48, seat, x + (i - 1) * 0.56, 0.44, z)); scene.add(box(0.5, 0.48, 0.06, seat, x + (i - 1) * 0.56, 0.74, z - 0.24)); scene.add(box(0.05, 0.42, 0.4, al, x + (i - 1) * 0.56, 0.21, z)); }
  const L = lightRig(scene, { key: '#FFF1DC', keyI: 3.4, keyPos: [-3, 6, 5], target: [0, 1, 0], rimCol: '#DCE8FF', rimI: 1.2, hemiI: 1.1, shadowBox: 5 });
  return { scene, lights: L, boardGroup: bg, board(fn) { sg.setTransform(1, 0, 0, 1, 0, 0); fn(sg, 1200, 600); tex.needsUpdate = true; } };
}
/** sunny train platform: an unbranded high-speed train along x at z -2.6, platform z > -1.1 */
export function station(E) {
  const scene = new THREE.Scene(); scene.environment = E.envMap; scene.environmentIntensity = 0.45; scene.background = skyTex();
  const pv = std('#ffffff', 0.7, { map: pavingTex() }); pv.map.repeat.set(10, 3); const fl = sh(new THREE.Mesh(new THREE.PlaneGeometry(40, 10), pv)); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 3.9); scene.add(fl);
  const yl = new THREE.Mesh(new THREE.PlaneGeometry(40, 0.12), std('#F5C518', 0.6)); yl.rotation.x = -Math.PI / 2; yl.position.set(0, 0.006, -0.55); scene.add(yl);
  scene.add(box(40, 1, 0.1, std('#8C8F94', 0.8), 0, -0.5, -1.12)); scene.add(box(40, 0.1, 8, std('#6E665C', 0.95), 0, -1.0, -4));
  // train: superellipse sections lofted along x, nose at x 5; the livery is one side-projected canvas texture
  const X0 = -16, X1 = 5, HT = 3.1, tx = canvasTex(4096, 640, (g, w, h) => { const px = (x) => (x - X0) / (X1 - X0) * w, py = (y) => h - y / HT * h; g.fillStyle = '#F4F6F8'; g.fillRect(0, 0, w, h); g.fillStyle = '#C9D2DB'; g.fillRect(0, py(0.42), w, h);
    g.fillStyle = '#1F4E8C'; g.beginPath(); g.moveTo(0, py(0.95)); g.lineTo(px(2.2), py(0.95)); g.quadraticCurveTo(px(4), py(0.9), px(5), py(0.55)); g.lineTo(px(5), py(0.42)); g.lineTo(0, py(0.42)); g.fill();
    g.fillStyle = '#17222F'; for (let x = X0 + 0.4; x < -2.4; x += 1.75) { g.beginPath(); g.roundRect(px(x), py(2.25), px(x + 1.35) - px(x), py(1.42) - py(2.25), 26); g.fill(); }
    g.strokeStyle = '#8FA0B2'; g.lineWidth = 7; g.fillStyle = '#E3E9EF'; g.beginPath(); g.roundRect(px(-1.7), py(2.45), px(-0.75) - px(-1.7), py(0.42) - py(2.45), 20); g.fill(); g.stroke(); g.fillStyle = '#17222F'; g.beginPath(); g.roundRect(px(-1.5), py(2.2), px(-0.95) - px(-1.5), py(1.45) - py(2.2), 18); g.fill();
    g.beginPath(); g.moveTo(px(1.0), py(2.35)); g.quadraticCurveTo(px(2.0), py(2.5), px(3.2), py(1.62)); g.lineTo(px(1.55), py(1.62)); g.closePath(); g.fill(); });
  const N = 150, K = 56, pos = [], uv = [], idx = []; for (let i = 0; i <= N; i++) { const x = X0 + (X1 - X0) * i / N, q = Math.max(0, (x - 0.6) / 4.4), top = 2.9 - 2.05 * Math.pow(q, 1.75), hw = 1.38 * Math.pow(Math.max(0.0001, 1 - Math.pow(q, 3.2)), 0.5) + 0.02, bot = 0.16 + 0.16 * q; for (let j = 0; j <= K; j++) { const a = j / K * Math.PI * 2, c = Math.cos(a), v = Math.sin(a), e = 0.5 + 0.2 * q, y = (top + bot) / 2 + (top - bot) / 2 * Math.sign(v) * Math.pow(Math.abs(v), e); pos.push(x, y, hw * Math.sign(c) * Math.pow(Math.abs(c), e)); uv.push((x - X0) / (X1 - X0), y / HT); } }
  for (let i = 0; i < N; i++) for (let j = 0; j < K; j++) { const a = i * (K + 1) + j, b = a + K + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); tg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); tg.setIndex(idx); tg.computeVertexNormals();
  const body = sh(new THREE.Mesh(tg, new THREE.MeshPhysicalMaterial({ map: tx, roughness: 0.28, clearcoat: 1, side: THREE.DoubleSide }))); body.position.set(0, -0.12, -2.65); scene.add(body);
  for (const z of [-1.98, -3.32]) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), new THREE.MeshStandardMaterial({ color: '#FFF6D8', emissive: '#FFF0C0', emissiveIntensity: 1.4 })); l.position.set(4.35, 0.78, z); l.scale.set(1.4, 0.7, 0.8); scene.add(l); }
  // canopy with columns, a clock-style platform sign
  scene.add(box(40, 0.14, 3.2, std('#E6EBEF', 0.6), -14, 4.1, 0.9)); for (const x of [-9, -5.2, -1.6]) scene.add(box(0.14, 4.1, 0.14, std('#2F4A63', 0.5, { metalness: 0.4 }), x, 2.05, 2.4));
  const ps = canvasTex(512, 160, (g, w, h) => { g.fillStyle = '#1F3A5F'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFF'; g.font = '900 92px Inter, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Platform 5', w / 2, h / 2 + 4); }); const sgn = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.6), new THREE.MeshStandardMaterial({ map: ps, side: THREE.DoubleSide })); sgn.position.set(-2.6, 3.55, 1.2); scene.add(sgn);
  const L = lightRig(scene, { key: '#FFF1D6', keyI: 4.4, keyPos: [5, 8, 7], target: [0, 1, 0], rimCol: '#D7E8FF', rimI: 1.0, sky: '#CFE6FF', ground: '#B8AD9A', hemiI: 1.1, shadowBox: 7 });
  return { scene, lights: L };
}

/** NEW YEAR'S EVE event gate (28 Dec 2026): dusk-blue evening plaza (story = New Year's Eve, kept clearly visible), paving, two rows of
 *  crowd barriers leading to an ENTRY arch with string lights, a ticket-check post, a lit city skyline, and fireworks.
 *  Gate opening at z -1 (x -2..2); people walk the lane along -z. `.fireworks(t)` animates the bursts (call every frame). */
export function eventGate(E) {
  const scene = new THREE.Scene(); scene.environment = E.envMap; scene.environmentIntensity = 0.55;
  scene.background = canvasTex(64, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#26336E'); gr.addColorStop(0.5, '#4A4F9A'); gr.addColorStop(0.82, '#9C78B8'); gr.addColorStop(1, '#E8A57E'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const pv = std('#A9A6B8', 0.85, { map: pavingTex() }); pv.map.repeat.set(8, 10); const fl = sh(new THREE.Mesh(new THREE.PlaneGeometry(40, 40), pv)); fl.rotation.x = -Math.PI / 2; fl.position.z = 4; scene.add(fl);
  const metal = std('#B9C0C9', 0.35, { metalness: 0.7 });
  const barrier = (x, z) => { const b = new THREE.Group(); const bar = (w, h, d, px, py, pz) => b.add(box(w, h, d, metal, px, py, pz)); bar(0.04, 1.1, 0.04, 0, 0.55, -1.0); bar(0.04, 1.1, 0.04, 0, 0.55, 1.0); bar(0.04, 0.04, 2.0, 0, 1.08, 0); bar(0.04, 0.04, 2.0, 0, 0.25, 0); for (let i = -4; i <= 4; i++) bar(0.02, 0.83, 0.02, 0, 0.66, i * 0.22); bar(0.5, 0.03, 0.05, 0, 0.015, -1.0); bar(0.5, 0.03, 0.05, 0, 0.015, 1.0); b.position.set(x, 0, z); return b; };
  for (let z = 0.2; z < 14; z += 2.05) { scene.add(barrier(-1.7, z)); scene.add(barrier(1.7, z)); }
  // ENTRY arch
  const navy = std('#1F2F66', 0.5); scene.add(box(0.5, 3.6, 0.5, navy, -2.3, 1.8, -1)); scene.add(box(0.5, 3.6, 0.5, navy, 2.3, 1.8, -1));
  const sign = canvasTex(1024, 200, (g, w, h) => { g.fillStyle = '#1F2F66'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFD166'; g.font = '900 96px Inter, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ENTRY', w / 2, 80); g.fillStyle = '#FFFFFF'; g.font = '800 46px Inter, Arial'; g.fillText("NEW YEAR'S EVE · TICKETS ONLY", w / 2, 160); });
  const top = box(5.1, 0.9, 0.3, std('#ffffff', 0.5, { map: sign }), 0, 3.9, -1); scene.add(top);
  // string lights over the lane
  const bulb = new THREE.SphereGeometry(0.045, 10, 8); const cols = ['#FFE6A8', '#FFD27A', '#FFF2CC'];
  for (let s = 0; s < 4; s++) { const z0 = -1 + s * 3.2; for (let i = 0; i <= 14; i++) { const u = i / 14, x = lerpN(-2.3, 2.3, u), y = 3.4 - Math.sin(u * Math.PI) * 0.45; const m = new THREE.Mesh(bulb, new THREE.MeshStandardMaterial({ color: cols[i % 3], emissive: cols[i % 3], emissiveIntensity: 2.2 })); m.position.set(x, y, z0 + 0.6); scene.add(m); } if (s) { scene.add(box(0.08, 3.4, 0.08, navy, -2.3, 1.7, z0 + 0.6)); scene.add(box(0.08, 3.4, 0.08, navy, 2.3, 1.7, z0 + 0.6)); } }
  // ticket check post (podium with a scanner light)
  scene.add(box(0.5, 1.05, 0.45, std('#2B3A6B', 0.5), 1.15, 0.525, -0.6)); const scan = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.04, 0.2), new THREE.MeshStandardMaterial({ color: '#9CF0B0', emissive: '#5BE08A', emissiveIntensity: 1.2 })); scan.position.set(1.15, 1.07, -0.6); scene.add(scan);
  // skyline with lit windows
  const win = canvasTex(256, 512, (g, w, h) => { g.fillStyle = '#1C2447'; g.fillRect(0, 0, w, h); for (let y = 12; y < h; y += 26) for (let x = 10; x < w; x += 22) if (rnd(x * 7 + y) > 0.45) { g.fillStyle = rnd(x + y * 3) > 0.5 ? '#FFD98A' : '#FFF1C9'; g.fillRect(x, y, 10, 14); } });
  for (let i = 0; i < 16; i++) { const hgt = 3 + rnd(i * 3) * 5, wd = 3 + rnd(i * 5) * 4; const m = new THREE.Mesh(new THREE.BoxGeometry(wd, hgt, 3), new THREE.MeshStandardMaterial({ color: '#ffffff', map: win, emissive: '#ffffff', emissiveMap: win, emissiveIntensity: 0.6 })); m.position.set(-40 + i * 5 + rnd(i) * 2, hgt / 2, -48 - rnd(i + 9) * 6); scene.add(m); }
  // fireworks: bursts of glowing points that expand and fade, each on its own 2.4 s cycle
  const dot = canvasTex(64, 64, (g, w, h) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const FW = [], fcols = ['#FF5A7A', '#FFD166', '#6FE3FF', '#B98CFF', '#7CFF9E'];
  for (let b = 0; b < 7; b++) { const n = 90, geo = new THREE.BufferGeometry(), dirs = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const th = rnd(b * 100 + i) * Math.PI * 2, ph = Math.acos(2 * rnd(b * 300 + i) - 1); dirs[i * 3] = Math.sin(ph) * Math.cos(th); dirs[i * 3 + 1] = Math.cos(ph); dirs[i * 3 + 2] = Math.sin(ph) * Math.sin(th); }
    geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3)); const mat = new THREE.PointsMaterial({ color: fcols[b % 5], map: dot, size: 1.3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
    const p = new THREE.Points(geo, mat); p.frustumCulled = false; scene.add(p); FW.push({ p, dirs, n, c: [-12 + b * 4 + rnd(b) * 2, 7 + rnd(b + 4) * 5, -24 - rnd(b + 7) * 4], off: rnd(b + 11) * 2.4, R: 2.5 + rnd(b + 2) * 2 }); }
  const fireworks = (t) => { for (const f of FW) { const k = ((t + f.off) % 2.4) / 2.4, r = f.R * (1 - Math.pow(1 - Math.min(1, k * 1.6), 3)), a = f.p.geometry.attributes.position; for (let i = 0; i < f.n; i++) a.setXYZ(i, f.c[0] + f.dirs[i * 3] * r, f.c[1] + f.dirs[i * 3 + 1] * r - k * k * 2.5, f.c[2] + f.dirs[i * 3 + 2] * r); a.needsUpdate = true; f.p.material.opacity = k < 0.08 ? k / 0.08 : Math.max(0, 1 - (k - 0.08) / 0.8); } };
  fireworks(0);
  const warm = new THREE.PointLight('#FFD9A0', 14, 12, 1.6); warm.position.set(0, 3.2, 1.5); scene.add(warm);
  const L = lightRig(scene, { key: '#FFE3C0', keyI: 2.6, keyPos: [4, 7, 8], target: [0, 1, 0], rimCol: '#9DB2FF', rimI: 1.6, sky: '#9AA6E8', ground: '#6E5E56', hemiI: 1.25, shadowBox: 8 });
  return { scene, lights: L, fireworks };
}
const lerpN = (a, b, k) => a + (b - a) * k;
