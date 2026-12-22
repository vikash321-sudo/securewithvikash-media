// Cover still: Rolex customer data incident (bright study room, a customer reads a data-incident email). Drawn by code, no logos.
import * as THREE from 'three';
import { ctx, clamp } from './core/lib.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { T, RED, INK, YEL } from './core/ui2d.js';
import { V3, rr, longHair, sit } from './core/reelkit.js';
function mail(g, w, h) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 70); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 26, 35, 9, 0, 7); g.fill(); });
  rr(g, 30, 100, w - 60, 430, 18, '#F6F8FB'); T(g, '⚠️  Important: data security incident', 60, 160, 32, INK, 900);
  T(g, 'Your name and email address', 60, 240, 30, '#3D4658', 700); T(g, 'may have been copied.', 60, 285, 30, '#3D4658', 700);
  rr(g, 60, 330, 360, 56, 28, '#E7F4EC'); T(g, '✓ No passwords', 84, 358, 26, '#2E9E5B', 900); rr(g, 440, 330, 380, 56, 28, '#E7F4EC'); T(g, '✓ No payment data', 464, 358, 26, '#2E9E5B', 900);
  T(g, 'Be careful with unexpected emails,', 60, 440, 26, RED, 800); T(g, 'calls or texts about this.', 60, 478, 26, RED, 800);
}
export function buildShots(E) {
  const S = [], cam = camera(32);
  const IN = { exposure: 0.95, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.9, vignette: 0.24, warm: 0.03 };
  const look = { skin: '#E0B08E', shirt: '#2F6F7F', pants: '#3A3F55', hair: '#C79A5B', iris: '#3A5A2E' };
  const R0 = CY.studyRoom(E), em = new Human(look); R0.scene.add(em.group); longHair(em, look.hair);
  em.group.position.set(0.3, 0, -0.2); em.group.rotation.set(0, Math.PI, 0); sit(em, { shL: [42, 0, 10], shR: [42, 0, 10], head: [14, 0, 0] });
  R0.laptop.draw(mail);
  S.push({ id: 'A', at: 0, note: 'over the shoulder: a customer reads a data-incident email', draw(lt, d, t, blit) {
    cam.position.set(1.05, 1.62, 0.45); cam.lookAt(0.3, 0.95, -1.0); E.render(R0.scene, cam, { ...IN, focus: 1.45 }); blit();
    ctx.save(); ctx.translate(540, 760); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; rr(ctx, -470, -310, 940, 600, 30, '#1E2229'); ctx.shadowBlur = 0; ctx.beginPath(); ctx.roundRect(-450, -290, 900, 560, 14); ctx.clip(); ctx.translate(-450, -290); ctx.scale(900 / 880, 560 / 560); mail(ctx, 880, 560); ctx.restore();
  } });
  return { shots: S, cues: [] };
}
