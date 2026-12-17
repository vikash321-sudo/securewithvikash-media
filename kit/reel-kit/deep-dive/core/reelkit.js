// Shared reel helpers (added 17 Dec 2026): the hook card, fit-to-width card, laptop-screen card, fingertip, walk pose, long hair, 3D->2D point.
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, eo, eob } from './lib.js';
import { ellipsoid, smin, mesh } from './sdf.js';
import { T, RED, INK, YEL } from './ui2d.js';
export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const lerpV = (a, b, k) => a.clone().lerp(b, k);
export const DARK = 'rgba(12,14,20,0.85)';
export const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
export function hookCard(l1, l2, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 4); const s = lerp(0.9, 1, eob(clamp(k * 2))); ctx.translate(540, 370); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(12,14,20,0.86)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-470, -130, 940, 260, 48); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 0, -48, fit(l1, 70, 860), '#FFFFFF', 900, 'center'); T(ctx, l2, 0, 52, fit(l2, 56, 860), YEL, 900, 'center'); ctx.restore();
}
export function fit(txt, max, w = 820) { let sz = max; ctx.font = `900 ${sz}px Inter`; while (ctx.measureText(txt).width > w && sz > 30) { sz -= 2; ctx.font = `900 ${sz}px Inter`; } return sz; }
export function fitCard(l1, l2, k, c2 = RED, y0 = 640) {
  if (k <= 0) return; ctx.save(); const y = lerp(y0 + 80, y0, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3);
  ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(90, y - 190, 900, 380, 46); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 540, y - 75, fit(l1, 72), INK, 900, 'center'); T(ctx, l2, 540, y + 60, fit(l2, 84), c2, 900, 'center'); ctx.restore();
}
/** laptop screen as a 2D card; fn(g, 880, 560) */
export function screenCard(fn, k, cy) { if (k <= 0) return; const sc = lerp(0.92, 1, eob(clamp(k))); ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(540, cy); ctx.scale(sc, sc); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; rr(ctx, -505, -330, 1010, 660, 34, '#1E2229'); ctx.shadowBlur = 0; ctx.beginPath(); ctx.roundRect(-480, -306, 960, 611, 14); ctx.clip(); ctx.translate(-480, -306); ctx.scale(960 / 880, 611 / 560); fn(ctx, 880, 560); ctx.restore(); }
/** a fingertip: soft ring + dot, p = press 0..1 */
export function finger(g, x, y, p) { g.save(); g.globalAlpha = 0.85; g.strokeStyle = '#1D70B8'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, lerp(34, 26, p), 0, 7); g.stroke(); g.fillStyle = `rgba(29,112,184,${0.25 + 0.4 * p})`; g.beginPath(); g.arc(x, y, 20, 0, 7); g.fill(); g.restore(); }
let BOB = null;
export function longHair(h, col) { BOB ||= mesh((p) => smin(ellipsoid(p, [0, 0.07, -0.05], [0.115, 0.16, 0.065]), smin(ellipsoid(p, [-0.098, 0.05, -0.015], [0.03, 0.14, 0.05]), ellipsoid(p, [0.098, 0.05, -0.015], [0.03, 0.14, 0.05]), 0.03), 0.04), [[-0.17, -0.15, -0.16], [0.17, 0.27, 0.08]], 0.008); const m = new THREE.Mesh(BOB, new THREE.MeshStandardMaterial({ color: col, roughness: 0.65 })); m.castShadow = true; m.receiveShadow = true; h.head.add(m); }
export const walkPose = (h, ph, extra = {}) => { const s = Math.sin(ph); h.pose({ hipL: [s * 26, 0, 2], hipR: [-s * 26, 0, 2], knL: Math.max(0, -Math.sin(ph + 0.6)) * 40 + 4, knR: Math.max(0, Math.sin(ph + 0.6)) * 40 + 4, shL: [-s * 20, 0, 6], shR: [s * 20, 0, 6], elL: 18, elR: 18, spine: [3, s * 4, 0], ...extra }); h.hips.position.y = 0.93 - Math.abs(Math.cos(ph)) * 0.012; };
export const sit = (h, o = {}) => { h.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, shL: [42, 0, 10], shR: [42, 0, 10], elL: 55, elR: 55, spine: [6, 0, 0], head: [8, 0, 0], ...o }); h.hips.position.y = 0.66; };
export function screen(p, cam) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }
