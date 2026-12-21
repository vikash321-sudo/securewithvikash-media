// SecureWithVikash 2D overlays for Deep Dive reels: series pill, phone mock-up, comment-keyword card, cross/tick cards.
import { ctx, clamp, lerp, eo, eob, seg } from './lib.js';

export const RED = '#D62839', GREEN = '#2E9E5B', INK = '#1F2A44', YEL = '#FFD43B';
const font = (w, s) => `${w} ${s}px Inter`;

/** the series pill at the very top of every shot (y 190) */
export function seriesPill(text, col = RED) {
  ctx.save(); ctx.font = font(900, 42); const w = ctx.measureText(text).width + 60;
  ctx.fillStyle = col; ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 16; ctx.beginPath(); ctx.roundRect(540 - w / 2, 150, w, 76, 38); ctx.fill();
  ctx.shadowBlur = 0; ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 540, 190); ctx.restore();
}

/** 2D phone: centre cx, cy, scale s, screen painter fn(g, w, h) in a 360x740 local box */
export function phone2d(cx, cy, s, fn, rot = 0) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16; ctx.fillStyle = '#16191F'; ctx.beginPath(); ctx.roundRect(-196, -390, 392, 780, 54); ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.save(); ctx.beginPath(); ctx.roundRect(-180, -370, 360, 740, 42); ctx.clip(); ctx.translate(-180, -370); fn(ctx, 360, 740); ctx.restore();
  ctx.fillStyle = '#16191F'; ctx.beginPath(); ctx.roundRect(-50, -362, 100, 26, 13); ctx.fill(); ctx.restore();
}

/** text helper for screens */
export function T(g, txt, x, y, size, col = INK, w = 700, align = 'left') { g.font = font(w, size); g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(txt, x, y); }

/** big comment card: "Comment KEY" with a keyboard-typed keyword and a reply bubble */
export function commentCard(word, k, sub = "I'll DM you the guide") {
  if (k <= 0) return; ctx.save(); const y = lerp(1120, 820, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3);
  ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(120, y - 260, 840, 520, 46); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, 'COMMENT', 540, y - 165, 64, INK, 900, 'center');
  const n = Math.ceil(word.length * clamp((k - 0.15) * 3)); ctx.fillStyle = YEL; let ks = 150; ctx.font = font(900, ks); while (ctx.measureText(word).width > 660 && ks > 60) { ks -= 2; ctx.font = font(900, ks); } const ww = ctx.measureText(word).width + 90; ctx.beginPath(); ctx.roundRect(540 - ww / 2, y - 95, ww, 190, 40); ctx.fill();
  T(ctx, word.slice(0, n), 540, y + 4, ks, INK, 900, 'center');
  T(ctx, sub, 540, y + 170, 46, '#5B6577', 700, 'center'); ctx.restore();
}

/** a row card with a red cross or green tick (p 0..1 pops it in) */
export function checkRow(txt, y, p, ok = false, size = 54) {
  if (p <= 0) return; ctx.save(); ctx.translate(540, y); const s = eob(clamp(p)); ctx.scale(s, s);
  ctx.font = font(900, size); const w = Math.max(760, ctx.measureText(txt).width + 220);
  ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-w / 2, -70, w, 140, 36); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = ok ? GREEN : RED; ctx.beginPath(); ctx.arc(-w / 2 + 80, 0, 44, 0, 7); ctx.fill();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath();
  if (ok) { ctx.moveTo(-w / 2 + 60, 2); ctx.lineTo(-w / 2 + 76, 18); ctx.lineTo(-w / 2 + 102, -16); } else { ctx.moveTo(-w / 2 + 64, -16); ctx.lineTo(-w / 2 + 96, 16); ctx.moveTo(-w / 2 + 96, -16); ctx.lineTo(-w / 2 + 64, 16); }
  ctx.stroke(); T(ctx, txt, -w / 2 + 150, 4, size, INK, 900); ctx.restore();
}

/** a big centred title card (two lines), slides up */
export function titleCard(l1, l2, k, c2 = RED, y0 = 760) {
  if (k <= 0) return; ctx.save(); const y = lerp(y0 + 80, y0, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3);
  ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(90, y - 190, 900, 380, 46); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 540, y - 75, 72, INK, 900, 'center'); T(ctx, l2, 540, y + 60, l2.length > 18 ? 66 : 84, c2, 900, 'center'); ctx.restore();
}

/** red stamp (rotated outline text) */
export function stamp(text, x, y, p, size = 90, col = RED, rot = -0.08) {
  if (p <= 0) return; const k = clamp(p); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const sc = lerp(1.8, 1, eo(k)); ctx.scale(sc, sc); ctx.globalAlpha = clamp(k * 2);
  ctx.font = font(900, size); const w = ctx.measureText(text).width + size * 0.8, h = size * 1.4;
  ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = size * 0.1; ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); ctx.restore();
}
