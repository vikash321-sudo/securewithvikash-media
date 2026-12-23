// Cover still: Apple iPhone zero-day fix (bright café, a person holds an iPhone showing Software Update). Drawn by code, no logos.
import * as THREE from 'three';
import { ctx } from './core/lib.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { T, RED, INK, GREEN } from './core/ui2d.js';
import { V3, rr, sit } from './core/reelkit.js';
function upd(g, w, h) {
  g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, h); T(g, '‹ General', 20, 80, 19, '#0A84FF', 700); T(g, 'Software Update', 20, 140, 32, '#111', 900);
  rr(g, 12, 180, w - 24, 400, 22, '#FFF'); g.fillStyle = '#E5484D'; g.beginPath(); g.roundRect(34, 206, 72, 72, 18); g.fill(); T(g, '⚙', 70, 244, 44, '#FFF', 900, 'center');
  T(g, 'iOS 27.3.1', 124, 230, 26, '#111', 900); T(g, 'Security update', 124, 264, 18, '#6E6E73', 700);
  T(g, 'Important security fixes.', 34, 330, 19, '#111', 700); T(g, 'Recommended for all users.', 34, 362, 19, '#111', 700);
  rr(g, 34, 470, w - 68, 70, 35, '#0A84FF'); T(g, 'Update Now', w / 2, 505, 24, '#FFF', 900, 'center');
}
export function buildShots(E) {
  const S = [], cam = camera(30);
  const IN = { exposure: 0.95, aperture: 0.004, maxblur: 0.014, bloom: 0.15, bloomThreshold: 0.9, vignette: 0.22, warm: 0.03 };
  const look = { skin: '#C99474', shirt: '#2F8F9D', pants: '#3A3F55', hair: '#2A1C12', iris: '#3A2618' };
  const C = CY.cafe(E), p = new Human(look); C.scene.add(p.group);
  const HP = CY.phone3d(); HP.draw(upd); p.arm.R.el.add(HP.group); HP.group.position.set(0, -0.37, 0.05); HP.group.rotation.set(-1.2, 0, 0);
  p.group.position.set(0, 0, 0.5); p.group.rotation.set(0, Math.PI, 0); sit(p, { shL: [40, 0, 10], shR: [62, 0, -14], elL: 70, elR: 95, head: [24, 0, 0] });
  S.push({ id: 'A', at: 0, note: 'over the shoulder: someone at a café opens Software Update: iOS 27.3.1', draw(lt, d, t, blit) {
    cam.position.set(1.1, 1.75, 1.9); cam.lookAt(0.0, 1.05, 0.2); E.render(C.scene, cam, { ...IN, focus: 1.9 }); blit();
    ctx.save(); ctx.translate(540, 760); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; rr(ctx, -200, -390, 400, 780, 54, '#16191F'); ctx.shadowBlur = 0; ctx.beginPath(); ctx.roundRect(-184, -372, 368, 744, 42); ctx.clip(); ctx.translate(-184, -372); ctx.scale(368 / 360, 744 / 740); upd(ctx, 360, 740); ctx.restore();
  } });
  return { shots: S, cues: [] };
}
