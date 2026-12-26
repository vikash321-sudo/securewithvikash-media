// Cover still: HelloFresh Group "AI-powered" access to customer info (bright kitchen-table desk, a meal-kit box beside the laptop, a customer reads a security notice). Drawn by code, no logos.
import * as THREE from 'three';
import { ctx } from './core/lib.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { T, RED, INK } from './core/ui2d.js';
import { rr, sit } from './core/reelkit.js';
function notice(g, w, h) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 70); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 26, 35, 9, 0, 7); g.fill(); });
  rr(g, 30, 100, w - 60, 430, 18, '#F6F8FB'); T(g, '📦  Your meal-kit account: security notice', 60, 160, 32, INK, 900);
  T(g, 'Some customer information was accessed:', 60, 222, 28, '#3D4658', 700);
  rr(g, 60, 250, 720, 56, 28, '#FDE8EA'); T(g, 'Name · email · phone · address · orders', 84, 279, 26, RED, 900);
  T(g, 'Passwords and full card details: ', 60, 360, 28, '#3D4658', 700); T(g, '✓ not exposed', 545, 360, 28, '#2E9E5B', 900);
  rr(g, 60, 400, 720, 56, 28, '#FFF4CC'); T(g, '⚠️ Watch for fake "order problem" messages', 84, 429, 25, '#8A6500', 900);
}
function mealBox() {
  const g = new THREE.Group();
  const tex = new THREE.CanvasTexture((() => { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#C89A62'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#7DB54A'; x.fillRect(0, 96, 256, 64); x.fillStyle = '#FFFFFF'; x.font = '900 34px sans-serif'; x.textAlign = 'center'; x.fillText('🥕 MEAL KIT', 128, 140); return c; })());
  tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }), plain = new THREE.MeshStandardMaterial({ color: '#C89A62', roughness: 0.85 });
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.32), [plain, plain, plain, plain, m, plain]); b.castShadow = b.receiveShadow = true; g.add(b);
  const tape = new THREE.Mesh(new THREE.BoxGeometry(0.43, 0.005, 0.06), new THREE.MeshStandardMaterial({ color: '#E8D9B5', roughness: 0.6 })); tape.position.y = 0.131; g.add(tape);
  return g;
}
export function buildShots(E) {
  const S = [], cam = camera(32);
  const IN = { exposure: 0.95, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.9, vignette: 0.24, warm: 0.04 };
  const look = { skin: '#C98E6B', shirt: '#E07B39', pants: '#3A3F55', hair: '#2A1A10', iris: '#3A2618' };
  const R0 = CY.studyRoom(E), em = new Human(look); R0.scene.add(em.group);
  em.group.position.set(0.3, 0, -0.2); em.group.rotation.set(0, Math.PI, 0); sit(em, { shL: [42, 0, 10], shR: [42, 0, 10], head: [14, 0, 0] });
  const box = mealBox(); box.position.set(-0.22, 0.905, -1.1); box.rotation.y = 0.75; R0.scene.add(box);
  R0.laptop.draw(notice);
  S.push({ id: 'A', at: 0, note: 'over the shoulder: a customer reads a meal-kit security notice; a meal-kit box on the desk', draw(lt, d, t, blit) {
    cam.position.set(1.05, 1.62, 0.45); cam.lookAt(0.3, 0.95, -1.0); E.render(R0.scene, cam, { ...IN, focus: 1.45 }); blit();
  } });
  return { shots: S, cues: [] };
}
