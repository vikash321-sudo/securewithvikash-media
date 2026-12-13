// DAY 8/30 · THAT PARCEL TEXT IS FAKE (forward scam texts to 7726) : SecureWithVikash, Deep Dive 3D.
// Series reel opens as a scam moment (frame 1: the fake Royal Mail fee text + IS THIS TEXT REAL?); DAY 8/30 pill from 3 s.
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Le, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
const SERIES = 'DAY 8/30 · SECURE YOURSELF';
const RM = '#D52B1E', RMY = '#FFD200';

function hookCard(l1, l2, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 4); const s = lerp(0.9, 1, eob(clamp(k * 2))); ctx.translate(540, 370); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(12,14,20,0.86)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-470, -130, 940, 260, 48); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 0, -48, 80, '#FFFFFF', 900, 'center'); T(ctx, l2, 0, 52, 62, YEL, 900, 'center'); ctx.restore();
}
function fitCard(l1, l2, k, c2 = RED, y0 = 640) {
  if (k <= 0) return; ctx.save(); const y = lerp(y0 + 80, y0, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3);
  ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(90, y - 190, 900, 380, 46); ctx.fill(); ctx.shadowBlur = 0;
  const fit = (txt, max) => { let sz = max; ctx.font = `900 ${sz}px Inter`; while (ctx.measureText(txt).width > 820 && sz > 30) { sz -= 2; ctx.font = `900 ${sz}px Inter`; } return sz; };
  T(ctx, l1, 540, y - 75, fit(l1, 72), INK, 900, 'center'); T(ctx, l2, 540, y + 60, fit(l2, 84), c2, 900, 'center'); ctx.restore();
}

// ── phone screens (360 x 740) ──
const SMS = ['Royal Mail: Your parcel', 'is on hold due to unpaid', 'postage of £1.45.', 'Pay now to rebook:'];
const URL = 'royalmail-fee.***/pay';
/** the scam text; k = bubble pop, tap = link tap ripple, menu = long-press menu (Forward) */
function sms(g, w, h, k, tap = 0, menu = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, 120);
  g.fillStyle = '#9AA3B2'; g.beginPath(); g.arc(w / 2, 52, 26, 0, 7); g.fill(); T(g, '?', w / 2, 53, 24, '#FFF', 900, 'center'); T(g, '+44 7••• ••• 615  ›', w / 2, 100, 18, INK, 700, 'center');
  if (k <= 0) return; const y = lerp(760, 170, eo(clamp(k * 2))); g.save(); g.globalAlpha = clamp(k * 3);
  g.fillStyle = menu > 0 ? '#D9D9DE' : '#E9E9EB'; g.beginPath(); g.roundRect(16, y, 310, 220, 22); g.fill();
  SMS.forEach((s, i) => T(g, s, 32, y + 34 + i * 34, 20, INK, 600));
  if (tap) { g.fillStyle = '#FFE08A'; g.fillRect(28, y + 160, 270, 34); }
  T(g, URL, 34, y + 178, 20, '#2F6FB5', 800);
  if (tap) { g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.arc(150, y + 178, 36 * tap, 0, 7); g.fill(); }
  if (menu > 0) { g.globalAlpha = clamp(menu * 3); g.fillStyle = '#FFFFFF'; g.shadowColor = 'rgba(0,0,0,0.3)'; g.shadowBlur = 20; g.beginPath(); g.roundRect(40, y + 250, 260, 230, 20); g.fill(); g.shadowBlur = 0;
    ['Reply', 'Copy', 'Forward', 'Delete'].forEach((s, i) => { if (s === 'Forward' && menu > 0.5) { g.fillStyle = '#DCEBFF'; g.fillRect(40, y + 252 + i * 56, 260, 56); } T(g, s, 64, y + 280 + i * 56, 22, s === 'Delete' ? RED : INK, 700); }); }
  g.restore();
}
function topBar(g, w, url) { g.fillStyle = '#F1F3F7'; g.fillRect(0, 0, w, 70); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(14, 16, w - 28, 40, 20); g.fill(); T(g, url, w / 2, 37, 16, '#4A5468', 700, 'center'); }
/** the fake payment page; k = typing progress, crash = red FAKE overlay */
function payPg(g, w, h, k, crash = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); topBar(g, w, URL);
  g.fillStyle = RM; g.fillRect(0, 70, w, 110); T(g, 'Royal Mail', 28, 126, 34, RMY, 900);
  T(g, 'Unpaid postage: £1.45', 28, 222, 24, INK, 900); T(g, 'Your parcel will be returned', 28, 256, 18, '#5B6577', 700); T(g, 'if not paid within 24 hours', 28, 282, 18, RED, 800);
  const f = [['Name on card', 'Priya Shah', 0], ['Card number', '4921 •••• •••• 3307', 0.25], ['Expiry / CVV', '09/29   •••', 0.5]];
  f.forEach(([l, v, o], i) => { const y = 320 + i * 100, kk = clamp((k - o) * 3);
    T(g, l, 28, y, 16, '#5B6577', 800); g.strokeStyle = kk > 0 && kk < 1 ? RM : '#C3CBD8'; g.lineWidth = 3; g.beginPath(); g.roundRect(28, y + 14, w - 56, 52, 12); g.stroke(); T(g, v.slice(0, Math.ceil(v.length * kk)), 44, y + 41, 19, INK, 700); });
  g.fillStyle = RM; g.beginPath(); g.roundRect(28, 640, w - 56, 62, 31); g.fill(); T(g, 'Pay £1.45', w / 2, 672, 24, '#FFF', 900, 'center');
  if (crash > 0) { g.fillStyle = `rgba(122,14,22,${0.9 * clamp(crash * 2)})`; g.fillRect(0, 0, w, h); T(g, 'FAKE', w / 2, 330, 96, '#FFFFFF', 900, 'center'); T(g, 'NOT ROYAL MAIL', w / 2, 420, 30, '#FFB3BA', 900, 'center'); }
}
/** forward to 7726 */
function forward(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, 120);
  T(g, 'To:  ' + '7726'.slice(0, Math.ceil(4 * clamp(k * 3))), 28, 80, 28, INK, 900);
  if (k > 0.35) { g.fillStyle = '#0A84FF'; g.beginPath(); g.roundRect(46, 170, 298, 200, 22); g.fill(); SMS.concat([URL]).forEach((s, i) => T(g, s, 64, 204 + i * 32, 17, '#FFF', 600)); }
  if (k > 0.55) T(g, 'Delivered ✓', w - 20, 392, 18, '#5B6577', 800, 'right');
  if (k > 0.75) { const kk = clamp((k - 0.75) * 4); g.save(); g.globalAlpha = kk; g.fillStyle = '#E3F6EA'; g.beginPath(); g.roundRect(24, 560, w - 48, 110, 24); g.fill(); T(g, 'Free to send', w / 2, 598, 22, GREEN, 900, 'center'); T(g, 'Your network checks it', w / 2, 634, 17, INK, 700, 'center'); g.restore(); }
}
/** the real Royal Mail grey "Fee to Pay" card, drawn flat */
function greyCard(x, y, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(x, y); ctx.rotate(lerp(-0.25, -0.06, eo(clamp(k * 2))));
  ctx.fillStyle = '#B8BCC2'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-230, -140, 460, 280, 20); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = '#E9EBEE'; ctx.fillRect(-200, -40, 400, 150);
  T(ctx, 'FEE TO PAY', 0, -88, 52, INK, 900, 'center'); T(ctx, 'Card left through', 0, 10, 32, '#3A4252', 700, 'center'); T(ctx, 'your door', 0, 56, 32, '#3A4252', 700, 'center'); ctx.restore();
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill(SERIES); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.01, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.22, warm: 0.02 };
  // Priya at her front door, phone in hand, waiting for a parcel
  const HF = CY.houseFront(E);
  const priya = new Human({ skin: '#B98263', shirt: '#2E9C8F', pants: '#2B3550', hair: '#1A1009', iris: '#3A2618' }); priya.group.position.set(0.2, 0, 0.15); HF.scene.add(priya.group);
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); priya.arm.R.el.add(ph.group);
  const scr = (fn) => ph.draw(fn);
  const hold = (o = {}) => priya.pose({ shR: [38, -32, 8], elR: 98, head: [30, -10, 0], spine: [6, -4, 0], ...o });
  const out = (focus, x = {}) => { E.render(HF.scene, cam, { ...OUT, focus, ...x }); BL(); };
  const headW = () => priya.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.1, 0));
  const hMed = (lt, d, o = {}) => { hold(o); const F = V3(0.2, 1.3, 0.15); cam.position.copy(lerpV(V3(1.9, 1.6, 4.3), V3(1.5, 1.55, 3.5), eio(lt / d))); cam.lookAt(F.x, F.y + 0.05, F.z); out(cam.position.distanceTo(F)); };
  const hFace = (lt, d, o = {}) => { hold(o); const Hh = headW(); cam.position.copy(lerpV(V3(-1.1, 1.6, 2.6), V3(-0.85, 1.55, 2.1), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.2, Hh.z); out(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const hBlur = (t, o = {}) => { hold(o); const a = 0.5 - t * 0.05, r = 3.0 - 0.3 * Math.sin(t * 0.7); cam.position.set(0.2 + Math.sin(a) * r, 1.55 + 0.12 * Math.sin(t * 0.5), 0.15 + Math.cos(a) * r); cam.lookAt(0.2, 1.25, 0.15); out(7, { aperture: 0.01, maxblur: 0.016 }); };

  // 0 · HOOK: frame 1 = the fake fee text on a big phone + IS THIS TEXT REAL?; 2.4 s cut to Priya at her door
  { const st = cut(0), sw = 2.4, fy = Wd('forty', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: hook card IS THIS TEXT REAL? / ROYAL MAIL FEE TEXT · UK over a big phone with the £1.45 unpaid postage text + link; 2.4 s cut to Priya at her front door reading it (medium push-in), pill "PAY £1.45 OR LOSE YOUR PARCEL" on "forty-five"', draw(lt, d, t) {
      scr((g, w, h) => sms(g, w, h, 1));
      if (lt < sw) { hBlur(t + 3); phone2d(540, 1000, 1.05, (g, w, h) => sms(g, w, h, clamp(lt * 3 + 0.4))); hookCard('IS THIS TEXT REAL?', 'ROYAL MAIL FEE TEXT · UK', 1); }
      else { hMed(lt - sw, d - sw); phone2d(790, 1000, 0.58, (g, w, h) => sms(g, w, h, 1)); pill('"PAY £1.45 OR LOSE YOUR PARCEL"', 540, 410, eob(seg(lt, fy - 0.3, fy)), '#FF8A8A', 'rgba(12,14,20,0.85)', 40); }
    } });
    cue(st, 'pop', { gain: 0.6 }); cue(st + sw, 'whoosh', { gain: 0.45 }); cue(st + fy, 'tock', { gain: 0.4 }); }

  // 1 · Priya's expecting a present, so she taps the link.
  { const st = cut(1), ex = Wd('expecting', 1) - st, tp = Wd('taps', 1) - st;
    add({ id: 'S02', at: st, note: 'Priya close at her door, hopeful; pill WAITING FOR A PRESENT 🎁 on "expecting"; inset phone: link highlighted + tap ripple on "taps"', draw(lt, d, t) {
      scr((g, w, h) => sms(g, w, h, 1, lt > tp ? 1 : 0)); hFace(lt, d, { head: [26 + 2 * Math.sin(lt * 2), -8, 0] });
      phone2d(250, 1000, 0.6, (g, w, h) => sms(g, w, h, 1, seg(lt, tp - 0.1, tp + 0.3)));
      pill('WAITING FOR A PRESENT 🎁', 540, 410, eob(seg(lt, ex - 0.2, ex + 0.1)), '#FFFFFF'); pill('SHE TAPS THE LINK', 270, 1250, eob(seg(lt, tp - 0.1, tp + 0.2)), '#FFD43B', 'rgba(12,14,20,0.85)', 44);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + tp, 'pop', { gain: 0.5 }); }

  // 2 · It looks like Royal Mail, and asks for her card.
  { const st = cut(2), cd = Wd('card', 2) - st;
    add({ id: 'S03', at: st, note: 'blurred doorstep; big phone: the fake payment page (red header "Royal Mail", £1.45, 24-hour threat) fills in her card as she types toward "card"; pill IT LOOKS REAL', draw(lt, d, t) {
      scr((g, w, h) => payPg(g, w, h, 1)); hBlur(t + 5);
      phone2d(540, 930, 1.05, (g, w, h) => payPg(g, w, h, clamp((lt - 0.4) / Math.max(0.6, cd + 0.4))));
      pill('IT LOOKS REAL', 540, 410, eob(seg(lt, 0.05, 0.35)), '#FFFFFF'); pill('SHE TYPES IN HER CARD', 540, 1290, eob(seg(lt, cd - 0.3, cd)), '#FF8A8A', 'rgba(12,14,20,0.85)', 44);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 5; i++) cue(st + 0.5 + i * 0.35, 'tock', { gain: 0.25 }); }

  // 3 · But Royal Mail never asks for that fee by text. They leave a grey card. (the reveal)
  { const st = cut(3), nv = Wd('never', 3) - st, tx = Wd('text', 3) - st, gr = Wd('grey', 3) - st;
    add({ id: 'S04', at: st, note: 'REVEAL: blurred doorstep; the page turns red FAKE / NOT ROYAL MAIL on "never"; cross row ROYAL MAIL FEE BY TEXT on "text"; then the grey FEE TO PAY card drops in on "grey" with tick row REAL: A GREY CARD AT YOUR DOOR', draw(lt, d, t) {
      scr((g, w, h) => payPg(g, w, h, 1, 1)); hBlur(t + 7);
      if (lt < gr - 0.3) { phone2d(540, 900, 0.95, (g, w, h) => payPg(g, w, h, 1, seg(lt, nv - 0.1, nv + 0.3))); checkRow('ROYAL MAIL FEE BY TEXT', 1300, seg(lt, tx - 0.3, tx), false, 48); }
      else { greyCard(540, 860, seg(lt, gr - 0.3, gr + 0.1)); checkRow('REAL: A GREY CARD AT YOUR DOOR', 1250, seg(lt, gr, gr + 0.3), true, 44); }
      pill('ROYAL MAIL NEVER ASKS BY TEXT', 540, 410, eob(seg(lt, nv - 0.1, nv + 0.2)), '#7CE0A3', 'rgba(12,14,20,0.85)', 40);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + nv, 'pop', { gain: 0.5 }); cue(st + gr, 'whoosh', { gain: 0.4 }); }

  // 4 · Day eight: don't tap. Forward it free to seven seven two six.
  { const st = cut(4), dt = Wd('tap', 4) - st, sv = Wd('seven', 4) - st;
    add({ id: 'S05', at: st, note: 'Priya medium at her door, calm; title card DAY 8: DON\'T TAP / THE LINK → FORWARD IT FREE TO 7726 on "seven"; green 7726 stamp', draw(lt, d, t) {
      scr((g, w, h) => sms(g, w, h, 1)); hMed(lt, d, { head: [24, -10, 0] });
      fitCard("DAY 8: DON'T TAP", lt > sv - 0.3 ? 'FORWARD IT FREE TO 7726' : 'THE LINK', seg(lt, 0.05, 0.4), GREEN, 1060);
      stamp('7726', 820, 640, seg(lt, sv - 0.1, sv + 0.3), 110, GREEN, -0.05);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + dt, 'tock', { gain: 0.4 }); cue(st + sv, 'pop', { gain: 0.6 }); }

  // 5 · Hold it, tap Forward. Your network can block the sender.
  { const st = cut(5), fw = Wd('forward', 5) - st, bl = Wd('block', 5) - st;
    add({ id: 'S06', at: st, note: 'blurred doorstep; big phone: long-press the text → menu, Forward highlighted on "Forward" → To: 7726, sent, "Free to send"; pill YOUR NETWORK CAN BLOCK THE SENDER on "block"', draw(lt, d, t) {
      hBlur(t + 2);
      if (lt < fw + 0.35) phone2d(540, 880, 1.02, (g, w, h) => sms(g, w, h, 1, 0, lt > fw - 0.1 ? 1 : 0.45 * seg(lt, 0.2, 0.5)));
      else phone2d(540, 880, 1.02, (g, w, h) => forward(g, w, h, clamp((lt - fw - 0.35) / 1.6)));
      pill(lt < fw + 0.35 ? 'HOLD THE MESSAGE › FORWARD' : 'SEND TO 7726 (FREE)', 540, 330, 1, '#FFD43B', 'rgba(12,14,20,0.85)', 44);
      pill('YOUR NETWORK CAN BLOCK THE SENDER', 540, 1300, eob(seg(lt, bl - 0.2, bl + 0.1)), '#7CE0A3', 'rgba(12,14,20,0.85)', 38);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.3, 'tock', { gain: 0.4 }); cue(st + fw, 'pop', { gain: 0.5 }); cue(st + bl, 'sparkle', { gain: 0.35 }); }

  // 6 · Comment PARCEL
  { const st = cut(6), ky = Wd('parcel', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred doorstep; COMMENT PARCEL card ("I\'ll DM you the steps")', draw(lt, d, t) {
      hBlur(t + 6); commentCard('PARCEL', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the steps");
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 7 · Tomorrow, Day nine + Follow
  { const st = cut(7), fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'wide pull-back from the house, Priya relaxed (phone lowered); card TOMORROW, DAY 9: SPOT A PHISHING EMAIL IN 5 SECONDS; on "Follow" FOLLOW @SecureWithVikash', draw(lt, d, t) {
      scr((g, w, h) => forward(g, w, h, 1)); hold({ shR: [12, -10, 8], elR: 40, head: [6, 0, 0] });
      cam.position.copy(lerpV(V3(1.2, 1.7, 3.6), V3(1.8, 2.2, 5.2), eio(lt / d))); cam.lookAt(0.2, 1.2, 0.15); out(5, { aperture: 0.0015 });
      if (lt < fo - 0.1) fitCard('TOMORROW, DAY 9:', 'SPOT A PHISHING EMAIL IN 5 SECONDS', seg(lt, 0.05, 0.4), RED, 900);
      else { pill('FOLLOW', 540, 900, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1040, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
