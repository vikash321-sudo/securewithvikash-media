// Cover still: itch.io old-database breach (bright study room, a gamer reads a security notice about an old account). Drawn by code, no logos.
import * as THREE from 'three';
import { ctx, clamp } from './core/lib.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { T, RED, INK, YEL } from './core/ui2d.js';
import { V3, rr, sit } from './core/reelkit.js';
function notice(g, w, h) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 70); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 26, 35, 9, 0, 7); g.fill(); });
  rr(g, 30, 100, w - 60, 430, 18, '#F6F8FB'); T(g, '🎮  Security incident notice', 60, 160, 34, INK, 900);
  rr(g, 60, 200, 380, 52, 26, '#FDE8EA'); T(g, 'Account created: 2014', 84, 226, 26, RED, 900);
  T(g, 'An old copy of our database was taken:', 60, 300, 28, '#3D4658', 700); T(g, 'usernames, emails, password hashes.', 60, 342, 28, '#3D4658', 700);
  rr(g, 60, 390, 620, 56, 28, '#FFF4CC'); T(g, '🔑 Change that password if you still use it', 84, 418, 25, '#8A6500', 900);
  T(g, 'Turn on two-step verification.', 60, 486, 26, '#2E9E5B', 800);
}
export function buildShots(E) {
  const S = [], cam = camera(32);
  const IN = { exposure: 0.95, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.9, vignette: 0.24, warm: 0.03 };
  const look = { skin: '#D9A888', shirt: '#2E9E5B', pants: '#3A3F55', hair: '#3B2414', iris: '#3A2618' };
  const R0 = CY.studyRoom(E), em = new Human(look); R0.scene.add(em.group);
  em.group.position.set(0.3, 0, -0.2); em.group.rotation.set(0, Math.PI, 0); sit(em, { shL: [42, 0, 10], shR: [42, 0, 10], head: [14, 0, 0] });
  R0.laptop.draw(notice);
  S.push({ id: 'A', at: 0, note: 'over the shoulder: a gamer reads a security notice about an account from 2014', draw(lt, d, t, blit) {
    cam.position.set(1.05, 1.62, 0.45); cam.lookAt(0.3, 0.95, -1.0); E.render(R0.scene, cam, { ...IN, focus: 1.45 }); blit();
    ctx.save(); ctx.translate(540, 760); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; rr(ctx, -470, -310, 940, 600, 30, '#1E2229'); ctx.shadowBlur = 0; ctx.beginPath(); ctx.roundRect(-450, -290, 900, 560, 14); ctx.clip(); ctx.translate(-450, -290); ctx.scale(900 / 880, 1); notice(ctx, 880, 560); ctx.restore();
  } });
  return { shots: S, cues: [] };
}
