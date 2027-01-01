// Cover still: TUI Airways passenger data breach via a flight-booking supplier (TUI email 30 Dec 2026). Bright departures hall:
// a traveller with her suitcase looks at her phone under a generic departures board. Drawn by code, no logos.
import * as THREE from 'three';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { T, YEL } from './core/ui2d.js';
import { longHair } from './core/reelkit.js';
function board(g, w, h) {
  g.fillStyle = '#0F1C33'; g.fillRect(0, 0, w, h); T(g, 'DEPARTURES', 50, 62, 54, YEL, 900); T(g, '1 JAN', w - 50, 62, 44, '#FFF', 900, 'right');
  [['09:40', 'TENERIFE', 'ON TIME'], ['10:35', 'LANZAROTE', 'ON TIME'], ['11:10', 'FARO', 'ON TIME'], ['11:45', 'PAPHOS', 'ON TIME']].forEach(([a, b, c], i) => { const y = 170 + i * 112; T(g, a, 50, y, 56, '#FFF', 900); T(g, b, 260, y, 56, '#FFF', 900); T(g, c, w - 50, y, 56, '#6FE09B', 900, 'right'); });
}
export function buildShots(E) {
  const S = [], cam = camera(32);
  const AIR = { exposure: 0.95, aperture: 0.0008, maxblur: 0.01, bloom: 0.12, bloomThreshold: 0.9, vignette: 0.24, warm: 0.03 };
  const look = { skin: '#C99474', shirt: '#2F8F9D', pants: '#2F3A55', hair: '#5A3A22', iris: '#3A2618' };
  const A = CY.airport(E), p = new Human(look), sc = CY.suitcase('#E08A2E'); A.scene.add(p.group); A.scene.add(sc); longHair(p, look.hair);
  A.board(board); A.boardGroup.scale.setScalar(0.62); A.boardGroup.position.set(0, 0.42, 0);
  const ph = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.15, 0.01), new THREE.MeshStandardMaterial({ color: '#1A1D24', roughness: 0.4 }));
  p.group.position.set(0, 0, 0); p.group.rotation.set(0, Math.PI * 0.92, 0); p.pose({ shL: [8, 0, 8], shR: [62, 0, 14], elL: 14, elR: 95, head: [22, 0, 0] }); p.hips.position.y = 0.93;
  p.arm.R.el.add(ph); ph.position.set(0, -0.33, 0.06); ph.rotation.set(-1.0, 0, 0);
  sc.position.set(-0.5, 0, 0.1); sc.rotation.set(0, 0.3, 0);
  S.push({ id: 'A', at: 0, note: 'departures hall: a traveller with a suitcase checks her phone under a generic departures board', draw(lt, d, t, blit) {
    cam.position.set(0.9, 1.45, 6.6); cam.lookAt(0, 1.45, -1); E.render(A.scene, cam, { ...AIR, focus: cam.position.distanceTo(new THREE.Vector3(0, 1.4, 0)) }); blit();
  } });
  return { shots: S, cues: [] };
}
