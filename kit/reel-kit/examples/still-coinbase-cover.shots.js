// Cover still: Coinbase Christmas Day exploit (bright study room, someone reads about it on a laptop; company says customer funds not affected). Drawn by code, no logos.
import * as THREE from 'three';
import { ctx, clamp } from './core/lib.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { T, RED, INK, YEL, GREEN } from './core/ui2d.js';
import { V3, rr, sit } from './core/reelkit.js';
function screenUI(g, w, h) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 70); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 26, 35, 9, 0, 7); g.fill(); });
  T(g, '₿  Crypto exchange · company wallets', 40, 112, 28, INK, 900);
  rr(g, 30, 140, w - 60, 56, 14, '#FDE8EA'); T(g, '⚠ 25 Dec · deposit bug exploited', 52, 168, 25, RED, 900);
  for (let i = 0; i < 4; i++) { const y = 236 + i * 58; rr(g, 30, y - 22, w - 60, 46, 10, '#F6F8FB'); T(g, 'Company wallet  →  unknown wallet', 50, y + 1, 22, '#5B6577', 800); T(g, 'withdrawn', w - 50, y + 1, 22, RED, 900, 'right'); }
  rr(g, 30, 470, w - 60, 62, 31, '#E3F5EA'); T(g, '✓ Customer funds not affected (company says)', w / 2, 501, 23, GREEN, 900, 'center');
}
export function buildShots(E) {
  const S = [], cam = camera(32);
  const IN = { exposure: 0.95, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.9, vignette: 0.24, warm: 0.03 };
  const look = { skin: '#B07A55', shirt: '#2F5FB5', pants: '#3A3F55', hair: '#1E1610', iris: '#3A2618' };
  const R0 = CY.studyRoom(E), em = new Human(look); R0.scene.add(em.group);
  em.group.position.set(0.3, 0, -0.2); em.group.rotation.set(0, Math.PI, 0); sit(em, { shL: [42, 0, 10], shR: [42, 0, 10], head: [14, 0, 0] });
  R0.laptop.draw(screenUI);
  S.push({ id: 'A', at: 0, note: 'over the shoulder: crypto exchange company-wallet withdrawals on 25 Dec, customer funds not affected', draw(lt, d, t, blit) {
    cam.position.set(1.05, 1.62, 0.45); cam.lookAt(0.3, 0.95, -1.0); E.render(R0.scene, cam, { ...IN, focus: 1.45 }); blit();
    ctx.save(); ctx.translate(540, 760); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; rr(ctx, -470, -310, 940, 600, 30, '#1E2229'); ctx.shadowBlur = 0; ctx.beginPath(); ctx.roundRect(-450, -290, 900, 560, 14); ctx.clip(); ctx.translate(-450, -290); ctx.scale(900 / 880, 1); screenUI(ctx, 880, 560); ctx.restore();
  } });
  return { shots: S, cues: [] };
}
