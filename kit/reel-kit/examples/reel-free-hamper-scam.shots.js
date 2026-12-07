// SCAM ALERT · THE FREE CHRISTMAS HAMPER (WhatsApp giveaway scam) : SecureWithVikash, Deep Dive 3D (bright kitchen).
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Le, Wd, lineWords } from './core/timing.js';
const T_lines = (i) => lineWords(i).map((w) => w.s);
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, titleCard, stamp, RED, GREEN, INK } from './core/ui2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
const WA = '#1F8F62', WABG = '#EFE7DC';

// ── 2D hamper ──
function hamper(g, x, y, s, open = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = '#B9814A'; g.beginPath(); g.moveTo(-120, -20); g.lineTo(120, -20); g.lineTo(100, 90); g.lineTo(-100, 90); g.closePath(); g.fill();
  g.strokeStyle = '#8C5E30'; g.lineWidth = 6; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 40, -20); g.lineTo(i * 34, 90); g.stroke(); }
  g.strokeStyle = '#8C5E30'; g.lineWidth = 12; g.beginPath(); g.arc(0, -20, 110, Math.PI, 0); g.stroke();
  if (open < 0.5) { for (const [cx, cy, c] of [[-60, -40, '#D62839'], [0, -55, '#2E9E5B'], [60, -40, '#F2B233'], [-25, -30, '#8E5EA2'], [30, -28, '#3E7CC9']]) { g.fillStyle = c; g.beginPath(); g.roundRect(cx - 24, cy - 30, 48, 60, 8); g.fill(); } }
  g.fillStyle = RED; g.beginPath(); g.moveTo(-30, -10); g.lineTo(0, 10); g.lineTo(30, -10); g.lineTo(30, 30); g.lineTo(0, 10); g.lineTo(-30, 30); g.closePath(); g.fill();
  g.restore();
}
// ── phone screens (360 x 740) ──
function chat(g, w, h, k, o = {}) {
  g.fillStyle = WABG; g.fillRect(0, 0, w, h); g.fillStyle = WA; g.fillRect(0, 0, w, 110);
  g.fillStyle = '#F2B233'; g.beginPath(); g.arc(50, 72, 26, 0, 7); g.fill(); T(g, 'J', 50, 73, 26, '#FFF', 900, 'center'); T(g, 'Jess (best friend)', 90, 64, 24, '#FFF', 800); T(g, 'online', 90, 92, 18, '#D5F1E4', 600);
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(16, 140, 250, 56, 16); g.fill(); T(g, 'Hiya! 😘', 34, 168, 22, INK, 700);
  if (k <= 0) return; const y = lerp(760, 220, eo(clamp(k * 2))); g.save(); g.globalAlpha = clamp(k * 3);
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(16, y, 300, 330, 18); g.fill(); g.fillStyle = '#FCEFD9'; g.beginPath(); g.roundRect(26, y + 10, 280, 160, 12); g.fill();
  hamper(g, 166, y + 100, 0.55); T(g, '🎁 FREE Christmas hamper!', 30, y + 200, 21, INK, 900); T(g, 'Only 235 left. Claim yours', 30, y + 236, 20, INK, 600); T(g, 'before midnight 👇', 30, y + 264, 20, INK, 600);
  g.fillStyle = o.tap ? '#FFE08A' : 'transparent'; g.fillRect(30, y + 284, 200, 34); T(g, '🔗 Tap to claim', 34, y + 301, 21, '#2F6FB5', 800);
  if (o.tap) { g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.arc(130, y + 301, 30 * o.tap, 0, 7); g.fill(); }
  g.restore();
}
function quiz(g, w, h, q, pick) {
  g.fillStyle = '#FFF8EE'; g.fillRect(0, 0, w, h); g.fillStyle = RED; g.fillRect(0, 0, w, 90); T(g, '🎄 Christmas Giveaway', w / 2, 55, 24, '#FFF', 900, 'center');
  T(g, `Question ${q} of 4`, w / 2, 150, 22, '#8A6D3B', 800, 'center');
  const Q = ['Do you shop at Christmas?', 'Is our brand your favourite?', 'How old are you?', 'Would you recommend us?'][q - 1];
  T(g, Q, w / 2, 220, 22, INK, 900, 'center');
  ['Yes', 'No'].forEach((a, i) => { const y = 300 + i * 100; g.fillStyle = pick > 0.5 && i === 0 ? GREEN : '#FFFFFF'; g.beginPath(); g.roundRect(40, y, w - 80, 74, 37); g.fill(); g.strokeStyle = '#DDD'; g.lineWidth = 2; g.stroke(); T(g, a, w / 2, y + 38, 26, pick > 0.5 && i === 0 ? '#FFF' : INK, 800, 'center'); });
  g.fillStyle = '#EEE'; g.fillRect(40, 560, w - 80, 14); g.fillStyle = GREEN; g.fillRect(40, 560, (w - 80) * (q - 1 + pick) / 4, 14);
}
function boxes(g, w, h, op) { // op[i] 0..1 opened
  g.fillStyle = '#FFF8EE'; g.fillRect(0, 0, w, h); g.fillStyle = RED; g.fillRect(0, 0, w, 90); T(g, 'Pick a box!', w / 2, 55, 28, '#FFF', 900, 'center');
  T(g, `${Math.max(0, 3 - op.filter((x) => x > 0.5).length)} tries left`, w / 2, 140, 22, '#8A6D3B', 800, 'center');
  [0, 1, 2].forEach((i) => { const x = 70 + i * 110, y = 300, o = op[i] || 0; g.fillStyle = ['#D62839', '#2E9E5B', '#F2B233'][i];
    g.fillRect(x - 42, y - 30, 84, 80); g.save(); g.translate(x, y - 30 - o * 40); g.rotate(-o * 0.5); g.fillRect(-50, -18, 100, 22); g.restore(); g.fillStyle = '#FFF'; g.fillRect(x - 6, y - 30, 12, 80);
    if (o > 0.5) T(g, i < 2 ? 'Empty' : 'WIN!', x, y + 80, 22, i < 2 ? '#8A93A6' : GREEN, 900, 'center'); });
  if ((op[2] || 0) > 0.5) { const k = clamp((op[2] - 0.5) * 2); g.globalAlpha = k; g.fillStyle = GREEN; g.beginPath(); g.roundRect(30, 450, w - 60, 140, 24); g.fill();
    T(g, '🎉 WINNER!', w / 2, 500, 40, '#FFF', 900, 'center'); T(g, 'Your hamper is waiting', w / 2, 552, 22, '#E2F6EA', 700, 'center'); g.globalAlpha = 1;
    for (let i = 0; i < 26; i++) { g.fillStyle = ['#D62839', '#F2B233', '#2E9E5B', '#3E7CC9'][i % 4]; g.fillRect((i * 53) % w, 120 + ((i * 97 + k * 300) % 560), 10, 16); } }
}
function shareScr(g, w, h, n) {
  g.fillStyle = '#FFF8EE'; g.fillRect(0, 0, w, h); g.fillStyle = RED; g.fillRect(0, 0, w, 90); T(g, 'Last step!', w / 2, 55, 28, '#FFF', 900, 'center');
  T(g, 'Share with 20 friends', w / 2, 150, 24, INK, 900, 'center'); T(g, 'or 5 groups to claim', w / 2, 184, 24, INK, 900, 'center');
  g.fillStyle = '#EEE'; g.beginPath(); g.roundRect(40, 230, w - 80, 30, 15); g.fill(); g.fillStyle = WA; g.beginPath(); g.roundRect(40, 230, (w - 80) * clamp(n / 20), 30, 15); g.fill(); T(g, `${Math.floor(n)}/20`, w / 2, 290, 24, WA, 900, 'center');
  for (let i = 0; i < 8; i++) { const y = 330 + i * 48, on = n > i * 2.5; g.fillStyle = ['#E87A8C', '#3E7CC9', '#F2B233', '#5E9A50', '#8E5EA2'][i % 5]; g.beginPath(); g.arc(60, y + 18, 16, 0, 7); g.fill();
    T(g, ['Mum', 'Dad', 'Work group', 'Sam', 'Netball 🏐', 'Auntie Raj', 'Uni friends', 'Leo'][i], 90, y + 18, 20, INK, 700); T(g, on ? 'Sent ✓' : '', w - 40, y + 18, 18, WA, 800, 'right'); }
  g.fillStyle = WA; g.beginPath(); g.roundRect(40, 680, w - 80, 50, 25); g.fill(); T(g, 'Share on WhatsApp', w / 2, 706, 22, '#FFF', 900, 'center');
}
function formScr(g, w, h, k) {
  g.fillStyle = '#FFF8EE'; g.fillRect(0, 0, w, h); g.fillStyle = RED; g.fillRect(0, 0, w, 90); T(g, 'Delivery details', w / 2, 55, 26, '#FFF', 900, 'center');
  [['Full name', 'Priya Shah'], ['Address', '14 Oak Road, Leeds'], ['Phone', '07700 900123'], ['Card (for delivery)', '4921 •••• •••• 1182']].forEach(([l, v], i) => { const y = 130 + i * 120, kk = clamp(k * 4 - i);
    T(g, l, 40, y, 20, '#8A6D3B', 800); g.fillStyle = '#FFF'; g.strokeStyle = kk > 0 ? RED : '#DDD'; g.lineWidth = 3; g.beginPath(); g.roundRect(40, y + 18, w - 80, 56, 12); g.fill(); g.stroke();
    T(g, v.slice(0, Math.ceil(v.length * kk)), 56, y + 47, 21, INK, 700); });
}
function blockScr(g, w, h, k) {
  chat(g, w, h, 1); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, 0, w, h); const y = lerp(h, 380, eo(clamp(k * 2)));
  g.fillStyle = '#FFF'; g.beginPath(); g.roundRect(0, y, w, 400, 26); g.fill();
  [['Delete message', INK], ['Block', RED], ['Report', RED]].forEach(([t, c], i) => { const yy = y + 60 + i * 90, hl = k > 0.55 + i * 0.12 && i > 0; if (hl) { g.fillStyle = '#FDE3E6'; g.fillRect(0, yy - 36, w, 72); } T(g, t, 40, yy, 26, c, 800); if (hl) T(g, '✓', w - 40, yy, 28, RED, 900, 'right'); });
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const K = SETS.kitchen(E);
  const pri = new Human({ skin: '#B97B56', shirt: '#E87A8C', pants: '#2B3550', hair: '#1A1009', iris: '#3A2618' }); K.scene.add(pri.group);
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); pri.arm.R.el.add(ph.group);
  const holdPhone = (o = {}) => { pri.group.position.set(0.25, 0, -0.85); pri.group.rotation.set(0, 0, 0); pri.pose({ shR: [38, -32, 8], elR: 98, head: [30, -12, 0], spine: [6, -4, 0], ...o }); };
  const kit = (focus, x = {}) => { E.render(K.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.1, 0));
  const kBlur = (t, o = {}) => { holdPhone(o); const a = 0.75 - t * 0.055, r = 2.3 - 0.25 * Math.sin(t * 0.7); cam.position.set(0.25 + Math.sin(a) * r, 1.5 + 0.12 * Math.sin(t * 0.5), -0.85 + Math.cos(a) * r); cam.lookAt(0.25, 1.2, -0.85); kit(6, { aperture: 0.01, maxblur: 0.016 }); };
  const kMed = (lt, d, o = {}) => { holdPhone(o); const F = V3(0.25, 1.35, -0.85); cam.position.copy(lerpV(V3(1.3, 1.6, 2.3), V3(1.0, 1.55, 1.75), eio(lt / d))); cam.lookAt(F.x, F.y - 0.1, F.z); kit(cam.position.distanceTo(F)); };
  const kFace = (lt, d, o = {}, near = 0) => { holdPhone(o); const Hh = headW(pri); cam.position.copy(lerpV(V3(1.0, 1.42, 0.75), V3(0.85, 1.4, 0.45 - near), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.18, Hh.z); kit(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const PH = (lt, fn, s = 1.0, rot = 0) => phone2d(540, 800, s, fn, rot);

  // 0 · HOOK: kitchen, Priya's phone buzzes; chat from "Jess (best friend)"; hamper card slides in on "hamper"
  { const st = cut(0), fr = Wd('friend', 0) - st, hp = Wd('hamper', 0) - st;
    add({ id: 'S01', at: st, note: 'kitchen push-in on Priya; phone chat from Jess slides up; on "hamper" the FREE hamper message lands', draw(lt, d, t) {
      kMed(lt, d, { head: [30 + 3 * Math.sin(lt * 3), -12, 0] }); const k = seg(lt, fr - 0.5, fr);
      if (k > 0) phone2d(700, lerp(1500, 940, eo(k)), 0.78, (g, w, h) => chat(g, w, h, seg(lt, hp - 0.4, hp + 0.2)));
      pill('🎁 FROM YOUR BEST FRIEND', 540, 330, eob(seg(lt, fr - 0.1, fr + 0.2)), '#FFFFFF');
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + fr - 0.5, 'whoosh', { gain: 0.45 }); cue(st + hp, 'sparkle', { gain: 0.4 }); }

  // 1 · everyone wins it on the third try. I'll show you why. (open loop)
  { const st = cut(1), ev = Wd('everyone', 1) - st, th = Wd('third', 1) - st, wy = Wd('why', 1) - st;
    add({ id: 'S02', at: st, note: 'blurred kitchen; a crowd of 12 phone icons all lighting "WIN on try 3"; on "why" a red ? stamp', draw(lt, d, t) {
      kBlur(t); for (let i = 0; i < 12; i++) { const k = seg(lt, ev - 0.2 + i * 0.06, ev + i * 0.06); if (k <= 0) continue; const x = 220 + (i % 4) * 213, y = 600 + Math.floor(i / 4) * 220;
        ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#16191F'; ctx.beginPath(); ctx.roundRect(x - 70, y - 95, 140, 190, 20); ctx.fill(); const w3 = lt > th;
        ctx.fillStyle = w3 ? GREEN : '#FFF8EE'; ctx.beginPath(); ctx.roundRect(x - 60, y - 85, 120, 170, 14); ctx.fill(); T(ctx, w3 ? 'WIN' : '🎁', x, y - 10, 40, w3 ? '#FFF' : INK, 900, 'center'); if (w3) T(ctx, 'try 3', x, y + 40, 26, '#E2F6EA', 800, 'center'); ctx.restore(); }
      pill('EVERYONE WINS ON TRY 3', 540, 330, eob(seg(lt, th - 0.1, th + 0.2)), '#FFD43B');
      stamp('WHY?', 540, 1240, seg(lt, wy - 0.1, wy + 0.15), 90);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 6; i++) cue(st + ev - 0.15 + i * 0.12, 'tock', { gain: 0.25 }); cue(st + th, 'pop', { gain: 0.5 }); cue(st + wy, 'slam', { gain: 0.5 }); }

  // 2 · Priya taps: close on her face lit by the phone, thumb taps the link
  { const st = cut(2), tp = Wd('taps', 2) - st;
    add({ id: 'S03', at: st, note: 'close-up of Priya, smiling; phone2d chat: her thumb taps "Tap to claim" on "taps"', draw(lt, d, t) {
      kFace(lt, d, { lid: -0.1 }); phone2d(760, 980, 0.7, (g, w, h) => chat(g, w, h, 1, { tap: seg(lt, tp - 0.1, tp + 0.25) }));
      pill('PRIYA TAPS THE LINK', 540, 330, eob(seg(lt, tp - 0.1, tp + 0.2)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + tp, 'tock', { gain: 0.9 }); }

  // 3 · four quick questions, then pick a box
  { const st = cut(3), qs = Wd('questions', 3) - st, bx = Wd('box', 3) - st;
    add({ id: 'S04', at: st, note: 'phone: quiz Q1→Q4 ticking Yes fast; on "box" three gift boxes appear', draw(lt, d, t) {
      kBlur(t); const q = clamp((lt - 0.1) / Math.max(0.5, bx - 0.4)) * 4;
      if (lt < bx - 0.25) PH(lt, (g, w, h) => quiz(g, w, h, Math.min(4, 1 + Math.floor(q)), q % 1));
      else PH(lt, (g, w, h) => boxes(g, w, h, [0, 0, 0]), lerp(0.9, 1, eob(seg(lt, bx - 0.25, bx + 0.1))));
      pill(lt < bx - 0.25 ? `QUESTION ${Math.min(4, 1 + Math.floor(q))} OF 4` : 'PICK A BOX', 540, 330, 1, '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 4; i++) cue(st + 0.1 + (i + 0.6) * Math.max(0.5, Wd('box', 3) - st - 0.4) / 4, 'pop', { gain: 0.35 }); cue(st + bx - 0.25, 'whoosh', { gain: 0.35 }); }

  // 4 · Empty. Empty.
  { const st = cut(4), e1 = Wd('empty', 4) - st, ws = T_lines(4), e2 = ws[1] - st;
    add({ id: 'S05', at: st, note: 'phone: box 1 opens EMPTY, box 2 opens EMPTY on each word; Priya frowns behind', draw(lt, d, t) {
      kBlur(t, { lid: -0.2 }); PH(lt, (g, w, h) => boxes(g, w, h, [seg(lt, e1 - 0.1, e1 + 0.2), seg(lt, e2 - 0.1, e2 + 0.2), 0]));
      stamp('EMPTY', 300, 1220, seg(lt, e1, e1 + 0.15), 70, '#5B6577', -0.1); stamp('EMPTY', 780, 1220, seg(lt, e2, e2 + 0.15), 70, '#5B6577', 0.08);
    } });
    cue(st + e1, 'thud', { gain: 0.45 }); cue(st + e2, 'thud', { gain: 0.45 }); }
  cue(Le(4) + 0.03, 'drop', { dur: Math.max(0.5, L(5) - Le(4)) + 0.1 });

  // 5 · Third box… winner! (slow push during the silence, then confetti)
  { const st = cut(5), wn = Wd('winner', 5) - st;
    add({ id: 'S06', at: st, note: 'slow push-in on the phone in silence; box 3 lid lifts on "winner": WINNER + confetti; Priya beams', draw(lt, d, t) {
      kBlur(t, { lid: 0.1 }); PH(lt, (g, w, h) => boxes(g, w, h, [1, 1, seg(lt, wn - 0.3, wn + 0.5)]), lerp(1.0, 1.12, eio(clamp(lt / wn))));
      pill('🎉 YOU WON!', 540, 330, eob(seg(lt, wn - 0.05, wn + 0.2)), '#7CE0A3');
    } });
    cue(st + wn - 0.05, 'sparkle', { gain: 0.5 }); cue(st + wn, 'pop', { gain: 0.6 }); }

  // 6 · to claim it: share with twenty friends, or five groups
  { const st = cut(6), tw = Wd('twenty', 6) - st, fv = Wd('five', 6) - st;
    add({ id: 'S07', at: st, note: 'phone: LAST STEP share screen; counter climbs 0→20 as contacts flip to Sent', draw(lt, d, t) {
      kBlur(t); PH(lt, (g, w, h) => shareScr(g, w, h, 20 * seg(lt, tw - 0.2, d - 0.1)));
      pill('SHARE WITH 20 FRIENDS', 540, 330, eob(seg(lt, tw - 0.1, tw + 0.2)), '#FFD43B');
      pill('OR 5 GROUPS', 540, 1250, eob(seg(lt, fv - 0.1, fv + 0.2)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 8; i++) cue(st + Wd('twenty', 6) - st + i * 0.3, 'pop', { gain: 0.25 }); }

  // 7 · then her name, address, details: delivery form fills, card number last
  { const st = cut(7), nm = Wd('name', 7) - st, dt = Wd('details', 7) - st;
    add({ id: 'S08', at: st, note: 'phone: Delivery details form fills on each word: name, address, phone, card', draw(lt, d, t) {
      kBlur(t); PH(lt, (g, w, h) => formScr(g, w, h, seg(lt, nm - 0.2, dt + 0.4)));
      pill('YOUR DETAILS', 540, 330, eob(seg(lt, nm - 0.1, nm + 0.2)), '#FF8A8A');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 4; i++) cue(st + Wd('name', 7) - st + i * 0.45, 'tock', { gain: 0.5 }); }
  cue(Le(7) + 0.03, 'drop', { dur: Math.max(0.5, L(8) - Le(7)) + 0.1 });

  // 8 · there is no hamper: the hamper on screen fades to an empty outline; Priya's face
  { const st = cut(8), no = Wd('no', 8) - st;
    add({ id: 'S09', at: st, note: 'slow push on Priya\'s face (silence); a big hamper graphic dissolves to a dashed outline on "no hamper"; NO HAMPER stamp', draw(lt, d, t) {
      kFace(lt, d, { lid: -0.15 }, 0.15); const k = seg(lt, no - 0.1, no + 0.5);
      ctx.save(); ctx.globalAlpha = 1 - k; ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(540, 820, 230, 0, 7); ctx.fill(); hamper(ctx, 540, 830, 1.4); ctx.restore();
      if (k > 0) { ctx.save(); ctx.globalAlpha = k; ctx.setLineDash([18, 14]); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(540, 820, 230, 0, 7); ctx.stroke(); ctx.restore(); }
      stamp('NO HAMPER', 540, 1180, seg(lt, no, no + 0.2), 100);
    } });
    cue(st + no, 'slam', { gain: 0.6 }); }

  // 9 · the game is rigged so you win, and you share: three phones, all win on box 3 → share arrows
  { const st = cut(9), rg = Wd('rigged', 9) - st, wn = Wd('win', 9) - st, sh = Wd('share', 9) - st;
    add({ id: 'S10', at: st, note: 'x-ray look: the giveaway page opens to show its code: box1=EMPTY box2=EMPTY box3=WIN (always); on "share" arrows fan out', draw(lt, d, t) {
      kBlur(t); const k = seg(lt, 0, 0.3); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = 'rgba(10,30,45,0.88)'; ctx.beginPath(); ctx.roundRect(110, 470, 860, 640, 36); ctx.fill();
      ctx.strokeStyle = '#4FD1E8'; ctx.lineWidth = 4; ctx.stroke(); T(ctx, 'INSIDE THE "GAME"', 540, 530, 40, '#4FD1E8', 900, 'center');
      [['try 1', 'EMPTY', '#8A93A6'], ['try 2', 'EMPTY', '#8A93A6'], ['try 3', 'WIN 🎉', '#7CE0A3']].forEach(([a, b, c], i) => { const kk = seg(lt, rg - 0.4 + i * 0.2, rg - 0.2 + i * 0.2); if (kk <= 0) return; ctx.globalAlpha = kk; T(ctx, a, 220, 640 + i * 90, 46, '#CFE0F5', 800); T(ctx, '→  ' + b, 420, 640 + i * 90, 46, c, 900); });
      ctx.globalAlpha = seg(lt, wn - 0.1, wn + 0.2); T(ctx, 'ALWAYS', 790, 820, 44, '#FFD43B', 900, 'center');
      const s = seg(lt, sh - 0.2, sh + 0.6); if (s > 0) { ctx.globalAlpha = 1; for (let i = 0; i < 7; i++) { const a = -1.2 + i * 0.4, r = 80 + s * 260; ctx.strokeStyle = RED; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(540, 1020); ctx.lineTo(540 + Math.cos(a - Math.PI / 2) * r, 1020 + Math.sin(a - Math.PI / 2) * r * 0.4 + 40); ctx.stroke(); } }
      ctx.restore();
      pill('IT\'S RIGGED', 540, 330, eob(seg(lt, rg - 0.1, rg + 0.2)), '#FF8A8A');
      if (lt > sh - 0.1) pill('…SO YOU SHARE IT', 540, 1250, eob(seg(lt, sh - 0.1, sh + 0.2)), '#FFD43B');
    } });
    cue(st, 'zip', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + Wd('rigged', 9) - st - 0.3 + i * 0.2, 'tock', { gain: 0.4 }); cue(st + sh, 'whoosh', { gain: 0.45 }); }

  // 10 · that's how it reached you: chain of friends → you
  { const st = cut(10), rc = Wd('reached', 10) - st;
    add({ id: 'S11', at: st, note: 'blurred kitchen; a chain of avatars passing the message: stranger → Sam → Jess → YOU (red), arrows animate', draw(lt, d, t) {
      kBlur(t); const P = [['?', '#5B6577', 'stranger'], ['S', '#3E7CC9', 'Sam'], ['J', '#F2B233', 'Jess'], ['YOU', RED, 'you']];
      P.forEach(([l, c, n], i) => { const k = seg(lt, 0.1 + i * 0.25, 0.35 + i * 0.25); if (k <= 0) return; const x = 170 + i * 247, y = 800;
        if (i > 0) { ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x - 247 + 75, y); ctx.lineTo(lerp(x - 247 + 75, x - 75, k), y); ctx.stroke(); }
        ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 70 * eob(k), 0, 7); ctx.fill(); T(ctx, l, x, y + 3, l.length > 1 ? 40 : 60, '#FFF', 900, 'center');
        ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.roundRect(x - 85, y + 90, 170, 56, 28); ctx.fill(); T(ctx, n, x, y + 119, 30, INK, 800, 'center'); ctx.restore(); });
      pill('THAT\'S HOW IT REACHED YOU', 540, 330, eob(seg(lt, rc - 0.1, rc + 0.2)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 4; i++) cue(st + 0.15 + i * 0.25, 'pop', { gain: 0.4 }); }

  // 11 · real giveaways live on the brand's own website
  { const st = cut(11), rl = Wd('real', 11) - st, ow = Wd('own', 11) - st;
    add({ id: 'S12', at: st, note: 'blurred kitchen; two rows: ✓ THE BRAND\'S OWN WEBSITE / ✗ A FORWARDED LINK', draw(lt, d, t) {
      kBlur(t, { head: [10, -8, 0] }); pill('REAL GIVEAWAYS', 540, 330, eob(seg(lt, rl - 0.1, rl + 0.2)), '#7CE0A3');
      checkRow("THE BRAND'S OWN WEBSITE", 700, seg(lt, rl + 0.3, rl + 0.6), true, 50); checkRow('A FORWARDED LINK', 900, seg(lt, ow - 0.1, ow + 0.2), false, 50);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + rl + 0.4, 'pop', { gain: 0.5 }); cue(st + ow, 'thud', { gain: 0.5 }); }

  // 12 · don't tap. Warn your friend, then block and report
  { const st = cut(12), wr = Wd('warn', 12) - st, bl = Wd('block', 12) - st;
    add({ id: 'S13', at: st, note: 'phone: on "warn" Priya types to Jess "That hamper is a scam! 🚨"; on "block" the chat menu: Block ✓ Report ✓', draw(lt, d, t) {
      kBlur(t);
      if (lt < bl - 0.3) PH(lt, (g, w, h) => { chat(g, w, h, 1); if (lt > wr - 0.1) { const s = 'That hamper is a scam! 🚨'; const n = Math.ceil(s.length * seg(lt, wr - 0.1, wr + 0.8)); g.fillStyle = '#D9FDD3'; g.beginPath(); g.roundRect(70, 580, 274, 70, 16); g.fill(); T(g, s.slice(0, n), 84, 615, 19, INK, 800); } });
      else PH(lt, (g, w, h) => blockScr(g, w, h, seg(lt, bl - 0.3, d)));
      pill(lt < wr - 0.1 ? "DON'T TAP ✋" : lt < bl - 0.3 ? 'WARN YOUR FRIEND' : 'BLOCK + REPORT', 540, 330, 1, lt < wr - 0.1 ? '#FF8A8A' : '#FFFFFF');
    } });
    cue(st, 'thud', { gain: 0.5 }); cue(st + wr, 'whoosh', { gain: 0.35 }); cue(st + bl - 0.3, 'whoosh', { gain: 0.4 }); cue(st + bl + 0.3, 'pop', { gain: 0.5 }); cue(st + bl + 0.6, 'pop', { gain: 0.5 }); }

  // 13 · send this to your group chat
  { const st = cut(13), gc = Wd('group', 13) - st;
    add({ id: 'S14', at: st, note: 'share sheet: Family group / Netball / Work group flip to Sent', draw(lt, d, t) {
      kBlur(t); phone2d(540, lerp(1150, 800, eo(seg(lt, 0, 0.35))), 0.95, (g, w, h) => { g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); T(g, 'Send to…', 30, 120, 34, INK, 900);
        [['Family 🏠', '#E87A8C'], ['Netball 🏐', '#3E7CC9'], ['Work group', '#5E9A50']].forEach(([nm, c], i) => { const y = 200 + i * 120, k = seg(lt, gc - 0.2 + i * 0.25, gc + i * 0.25); g.fillStyle = c; g.beginPath(); g.arc(70, y + 30, 36, 0, 7); g.fill(); T(g, nm, 124, y + 30, 28, INK, 800);
          g.fillStyle = k > 0.5 ? GREEN : '#DDE2EA'; g.beginPath(); g.roundRect(246, y + 7, 90, 48, 24); g.fill(); T(g, k > 0.5 ? 'Sent' : 'Send', 291, y + 31, 22, k > 0.5 ? '#FFF' : INK, 800, 'center'); }); });
      pill('SEND THIS TO YOUR GROUP CHAT', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFD43B', 'rgba(12,14,20,0.8)', 50);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + gc + i * 0.25, 'pop', { gain: 0.4 }); }

  // 14 · comment HAMPER
  { const st = cut(14), hk = Wd('hamper', 14) - st;
    add({ id: 'S15', at: st, note: 'blurred kitchen; COMMENT HAMPER card', draw(lt, d, t) {
      kBlur(t); commentCard('HAMPER', seg(lt, hk - 0.4, hk + 0.6), "I'll DM you the warning signs");
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 6; i++) cue(st + hk - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 15 · follow: wide kitchen, pull back, Priya puts the phone down and smiles
  { const st = cut(15);
    add({ id: 'S16', at: st, note: 'wide kitchen, slow pull back; FOLLOW @SecureWithVikash', draw(lt, d, t) {
      holdPhone({ head: [6, 10, 0], shR: [30, -10, 10], elR: 60 });
      cam.position.copy(lerpV(V3(1.4, 1.65, 2.2), V3(1.8, 1.9, 3.2), eio(lt / d))); cam.lookAt(0.25, 1.1, -1.0); kit(3, { aperture: 0.0015 });
      pill('FOLLOW', 540, 1030, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1180, eob(seg(lt, 0.3, 0.6)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.15, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
