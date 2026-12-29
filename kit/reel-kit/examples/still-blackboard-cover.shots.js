// Cover still: Blackboard learning platform taken offline worldwide after unauthorised access (26-28 Dec 2026). Bright student room,
// a student over-the-shoulder looks at a generic "course site unavailable" page; a revision notebook and phone on the desk. Drawn by code, no logos, no brand names.
import * as THREE from 'three';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { T, RED, INK } from './core/ui2d.js';
import { rr, sit, longHair } from './core/reelkit.js';
function page(g, w, h) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 70); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 26, 35, 9, 0, 7); g.fill(); });
  rr(g, 30, 100, w - 60, 430, 18, '#F6F8FB'); T(g, '🎓  My course site', 60, 160, 34, INK, 900);
  rr(g, 60, 200, 760, 120, 24, '#FDE8EA'); T(g, '⚠️ Service unavailable', 90, 240, 34, RED, 900); T(g, 'Taken offline after a security incident', 90, 290, 26, '#7A1F2B', 700);
  T(g, 'Lecture notes · assignments · exam info', 60, 370, 26, '#9AA3B2', 700); rr(g, 60, 400, 520, 28, 14, '#E3E7EE'); rr(g, 60, 445, 420, 28, 14, '#E3E7EE'); rr(g, 60, 490, 470, 28, 14, '#E3E7EE');
}
export function buildShots(E) {
  const S = [], cam = camera(32);
  const IN = { exposure: 0.95, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.9, vignette: 0.24, warm: 0.04 };
  const look = { skin: '#C68A62', shirt: '#7A4FB5', pants: '#2E3550', hair: '#1C130D', iris: '#3A2618' };
  const R0 = CY.studyRoom(E), st = new Human(look); R0.scene.add(st.group); longHair(st, look.hair);
  st.group.position.set(0.3, 0, -0.2); st.group.rotation.set(0, Math.PI, 0); sit(st, { shL: [42, 0, 10], shR: [42, 0, 10], head: [14, 0, 0] });
  const ph = CY.phone3d(); ph.draw((g, w, h) => { g.fillStyle = '#0F1420'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFFFFF'; g.font = '800 64px sans-serif'; g.textAlign = 'center'; g.fillText('09:41', w / 2, 170); g.fillStyle = 'rgba(255,255,255,0.92)'; g.beginPath(); g.roundRect(20, 260, w - 40, 150, 26); g.fill(); g.fillStyle = '#D62839'; g.font = '800 28px sans-serif'; g.fillText('✉️ "Reset your password"', w / 2, 320); g.fillStyle = '#1B1F2A'; g.font = '700 26px sans-serif'; g.fillText('Check before you tap', w / 2, 370); });
  ph.group.rotation.set(-Math.PI / 2, 0, 0.5); ph.group.position.set(-0.3, 0.784, -0.95); ph.group.scale.setScalar(1.6); R0.scene.add(ph.group);
  const nb = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.012, 0.29), new THREE.MeshStandardMaterial({ color: '#F2B233', roughness: 0.6 })); nb.position.set(0.05, 0.78, -0.7); nb.rotation.y = 0.3; nb.castShadow = nb.receiveShadow = true; R0.scene.add(nb);
  R0.laptop.draw(page);
  S.push({ id: 'A', at: 0, note: 'over the shoulder: a student looks at a course site taken offline after a security incident', draw(lt, d, t, blit) {
    cam.position.set(1.05, 1.62, 0.45); cam.lookAt(0.2, 0.95, -1.0); E.render(R0.scene, cam, { ...IN, focus: 1.45 }); blit();
  } });
  return { shots: S, cues: [] };
}
