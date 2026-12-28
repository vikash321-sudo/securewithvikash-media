// Cover still: Vodafone UK incident (fewer than 25,000 customers; bank account numbers, sort codes, partial card details for some). Bright study desk,
// a customer reads a generic "mobile account security notice" on the laptop, phone + bank card on the desk. Drawn by code, no logos, no brand names on screen.
import * as THREE from 'three';
import { ctx } from './core/lib.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { T, RED, INK } from './core/ui2d.js';
import { rr, sit } from './core/reelkit.js';
function notice(g, w, h) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 70); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 26, 35, 9, 0, 7); g.fill(); });
  rr(g, 30, 100, w - 60, 430, 18, '#F6F8FB'); T(g, '📱  Your mobile account: security notice', 60, 160, 32, INK, 900);
  T(g, 'Some of your information was accessed:', 60, 222, 28, '#3D4658', 700);
  rr(g, 60, 250, 760, 56, 28, '#FDE8EA'); T(g, 'Bank account no. · sort code · part of card', 84, 279, 25, RED, 900);
  T(g, 'Passwords, PINs, bank logins: ', 60, 360, 28, '#3D4658', 700); T(g, '✓ not included', 500, 360, 28, '#2E9E5B', 900);
  rr(g, 60, 400, 760, 56, 28, '#FFF4CC'); T(g, '⚠️ Expect calls that already know your details', 84, 429, 25, '#8A6500', 900);
}
function bankCard() { const c = document.createElement('canvas'); c.width = 256; c.height = 160; const x = c.getContext('2d'); const gr = x.createLinearGradient(0, 0, 256, 160); gr.addColorStop(0, '#2D6CDF'); gr.addColorStop(1, '#1B3E8C'); x.fillStyle = gr; x.fillRect(0, 0, 256, 160); x.fillStyle = '#E8C766'; x.fillRect(26, 50, 40, 30); x.fillStyle = '#FFF'; x.font = '700 18px sans-serif'; x.fillText('•••• •••• •••• 4821', 26, 120); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.0856, 0.0008, 0.054), [0, 0, 1, 0, 0, 0].map((i) => i ? new THREE.MeshStandardMaterial({ map: t, roughness: 0.35 }) : new THREE.MeshStandardMaterial({ color: '#1B3E8C', roughness: 0.4 }))); m.castShadow = m.receiveShadow = true; return m; }
export function buildShots(E) {
  const S = [], cam = camera(32);
  const IN = { exposure: 0.95, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.9, vignette: 0.24, warm: 0.04 };
  const look = { skin: '#E2B08E', shirt: '#2F8F6B', pants: '#3A3F55', hair: '#7A5230', iris: '#3A5A7A' };
  const R0 = CY.studyRoom(E), em = new Human(look); R0.scene.add(em.group);
  em.group.position.set(0.3, 0, -0.2); em.group.rotation.set(0, Math.PI, 0); sit(em, { shL: [42, 0, 10], shR: [42, 0, 10], head: [14, 0, 0] });
  const ph = CY.phone3d(); ph.draw((g, w, h) => { g.fillStyle = '#0F1420'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFFFFF'; g.font = '800 64px sans-serif'; g.textAlign = 'center'; g.fillText('09:41', w / 2, 170); g.fillStyle = 'rgba(255,255,255,0.92)'; g.beginPath(); g.roundRect(20, 260, w - 40, 150, 26); g.fill(); g.fillStyle = '#D62839'; g.font = '800 30px sans-serif'; g.fillText('📞 Incoming call', w / 2, 320); g.fillStyle = '#1B1F2A'; g.font = '700 28px sans-serif'; g.fillText('Unknown number', w / 2, 370); });
  ph.group.rotation.set(-Math.PI / 2, 0, 0.5); ph.group.position.set(-0.3, 0.784, -0.95); ph.group.scale.setScalar(1.6); R0.scene.add(ph.group);
  const card = bankCard(); card.position.set(-0.12, 0.777, -0.72); card.rotation.y = -0.35; card.scale.setScalar(1.5); R0.scene.add(card);
  R0.laptop.draw(notice);
  S.push({ id: 'A', at: 0, note: 'over the shoulder: a customer reads a mobile-account security notice; phone (incoming call) and bank card on the desk', draw(lt, d, t, blit) {
    cam.position.set(1.05, 1.62, 0.45); cam.lookAt(0.2, 0.95, -1.0); E.render(R0.scene, cam, { ...IN, focus: 1.45 }); blit();
  } });
  return { shots: S, cues: [] };
}
