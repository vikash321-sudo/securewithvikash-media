// Cover still: RS Group (RS Components) cyber incident, 30 Dec 2026. Bright workbench desk: an engineer looks at a generic
// "online ordering temporarily unavailable" page on the laptop, a circuit board and parts box on the desk. Drawn by code, no logos.
import * as THREE from 'three';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { T, RED, INK } from './core/ui2d.js';
import { rr, sit } from './core/reelkit.js';
function page(g, w, h) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 70); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 26, 35, 9, 0, 7); g.fill(); });
  rr(g, 30, 100, w - 60, 430, 18, '#F6F8FB'); T(g, '🔌  Electronics parts: online shop', 60, 160, 32, INK, 900);
  rr(g, 60, 200, 760, 70, 35, '#FDE8EA'); T(g, '⚠️ Cyber security incident', 90, 236, 30, RED, 900);
  T(g, 'Some systems taken offline as a precaution.', 60, 312, 27, '#3D4658', 700);
  T(g, 'Some services back over the coming weeks.', 60, 356, 27, '#3D4658', 700);
  rr(g, 60, 400, 760, 56, 28, '#FFF4CC'); T(g, '⚠️ Watch out for fake "order problem" emails', 84, 429, 25, '#8A6500', 900);
}
function board() { const c = document.createElement('canvas'); c.width = 256; c.height = 180; const x = c.getContext('2d'); x.fillStyle = '#1F7A4A'; x.fillRect(0, 0, 256, 180); x.strokeStyle = '#E8C766'; x.lineWidth = 3; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(10, 15 + i * 18); x.lineTo(120 + (i % 3) * 30, 15 + i * 18); x.lineTo(150 + (i % 3) * 30, 40 + i * 12); x.stroke(); } x.fillStyle = '#16191F'; x.fillRect(150, 60, 70, 50); x.fillRect(40, 120, 40, 30); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.004, 0.11), [0, 0, 1, 0, 0, 0].map((i) => i ? new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 }) : new THREE.MeshStandardMaterial({ color: '#1F7A4A', roughness: 0.5 }))); m.castShadow = m.receiveShadow = true; return m; }
export function buildShots(E) {
  const S = [], cam = camera(32);
  const IN = { exposure: 0.95, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.9, vignette: 0.24, warm: 0.04 };
  const look = { skin: '#C99474', shirt: '#2F6FB5', pants: '#3A3F55', hair: '#2A1A10', iris: '#3A2618' };
  const R0 = CY.studyRoom(E), em = new Human(look); R0.scene.add(em.group);
  em.group.position.set(0.3, 0, -0.2); em.group.rotation.set(0, Math.PI, 0); sit(em, { shL: [42, 0, 10], shR: [42, 0, 10], head: [14, 0, 0] });
  const b = board(); b.position.set(-0.2, 0.778, -0.75); b.rotation.y = -0.3; b.scale.setScalar(1.6); R0.scene.add(b);
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.12), new THREE.MeshStandardMaterial({ color: '#C8A26B', roughness: 0.8 })); box.position.set(-0.42, 0.816, -1.0); box.rotation.y = 0.4; box.castShadow = box.receiveShadow = true; R0.scene.add(box);
  R0.laptop.draw(page);
  S.push({ id: 'A', at: 0, note: 'over the shoulder: an engineer reads an online parts shop "cyber security incident" page; circuit board and parts box on the desk', draw(lt, d, t, blit) {
    cam.position.set(1.05, 1.62, 0.45); cam.lookAt(0.2, 0.95, -1.0); E.render(R0.scene, cam, { ...IN, focus: 1.45 }); blit();
  } });
  return { shots: S, cues: [] };
}
