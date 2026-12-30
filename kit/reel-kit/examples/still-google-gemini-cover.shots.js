// Cover still: Google says an attacker copied code from two Gemini AI models in a cloud testing environment (24-25 Dec 2026).
// Bright room, over the shoulder: a developer's laptop shows a generic "cloud test environment" code window with a red
// "unauthorised copy" alert. Drawn by code, no logos, no brand names.
import * as THREE from 'three';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { T, RED, INK } from './core/ui2d.js';
import { rr, sit } from './core/reelkit.js';
function page(g, w, h) {
  g.fillStyle = '#101624'; g.fillRect(0, 0, w, h); g.fillStyle = '#1B2336'; g.fillRect(0, 0, w, 70);
  ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 26, 35, 9, 0, 7); g.fill(); });
  T(g, '☁️  Cloud test environment · AI model code', 120, 46, 26, '#C9D3E6', 800);
  const cols = ['#7FD1FF', '#F2B233', '#9BE39B', '#E9A6FF', '#C9D3E6'];
  for (let i = 0; i < 9; i++) { g.fillStyle = '#4A5675'; g.font = '700 22px monospace'; g.fillText(String(i + 1), 30, 120 + i * 40);
    let x = 80; for (let k = 0; k < 4; k++) { const ww = 60 + ((i * 37 + k * 53) % 140); rr(g, x, 104 + i * 40, ww, 18, 9, cols[(i + k) % 5]); x += ww + 18; } }
  rr(g, 60, h - 190, w - 120, 130, 24, '#D62839');
  T(g, '⚠️ Unauthorised copy detected', 95, h - 135, 36, '#FFFFFF', 900); T(g, 'Model code downloaded · 24-25 Dec', 95, h - 88, 26, '#FFD9DD', 700);
}
export function buildShots(E) {
  const S = [], cam = camera(32);
  const IN = { exposure: 0.95, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.9, vignette: 0.24, warm: 0.04 };
  const look = { skin: '#8D5A3B', shirt: '#2F6FB5', pants: '#2E3550', hair: '#15100C', iris: '#3A2618' };
  const R0 = CY.studyRoom(E), st = new Human(look); R0.scene.add(st.group);
  st.group.position.set(0.3, 0, -0.2); st.group.rotation.set(0, Math.PI, 0); sit(st, { shL: [42, 0, 10], shR: [42, 0, 10], head: [14, 0, 0] });
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.1, 24), new THREE.MeshStandardMaterial({ color: '#F2F2F2', roughness: 0.5 }));
  mug.position.set(-0.35, 0.82, -0.85); mug.castShadow = true; R0.scene.add(mug);
  R0.laptop.draw(page);
  S.push({ id: 'A', at: 0, note: 'over the shoulder: a laptop shows AI model code in a cloud test environment with a red unauthorised-copy alert', draw(lt, d, t, blit) {
    cam.position.set(1.0, 1.62, 0.55); cam.lookAt(0.32, 0.97, -1.0); E.render(R0.scene, cam, { ...IN, focus: 1.45 }); blit();
  } });
  return { shots: S, cues: [] };
}
