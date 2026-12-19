// SCAM ALERT · FAKE HMRC TAX REFUND TEXT : SecureWithVikash, Deep Dive 3D (bright kitchen + dim scammer room).
// Frame 1 = the scam text on a big phone + WOULD YOU TAP THIS?; the defence (HMRC never asks by text) lands at ~35%. Dave, the amount and the page are a made-up example.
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
const GOV = '#0B0C0C', GOVB = '#1D70B8';

function hookCard(l1, l2, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 4); const s = lerp(0.9, 1, eob(clamp(k * 2))); ctx.translate(540, 370); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(12,14,20,0.86)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-470, -130, 940, 260, 48); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 0, -48, 74, '#FFFFFF', 900, 'center'); T(ctx, l2, 0, 52, 62, YEL, 900, 'center'); ctx.restore();
}
function fitCard(l1, l2, k, c2 = RED, y0 = 640) {
  if (k <= 0) return; ctx.save(); const y = lerp(y0 + 80, y0, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3);
  ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(90, y - 190, 900, 380, 46); ctx.fill(); ctx.shadowBlur = 0;
  const fit = (txt, max) => { let sz = max; ctx.font = `900 ${sz}px Inter`; while (ctx.measureText(txt).width > 820 && sz > 30) { sz -= 2; ctx.font = `900 ${sz}px Inter`; } return sz; };
  T(ctx, l1, 540, y - 75, fit(l1, 72), INK, 900, 'center'); T(ctx, l2, 540, y + 60, fit(l2, 84), c2, 900, 'center'); ctx.restore();
}
/** news card: the HMRC breach reprimand (18 Dec 2026); k anim, n counter 0..1 */
function newsCard(k, n = 1) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 3); const y = lerp(860, 820, eo(clamp(k * 2)));
  ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(100, y - 250, 880, 500, 40); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(100, y - 250, 880, 100, [40, 40, 0, 0]); ctx.fill(); T(ctx, 'NEWS · 18 DEC 2026', 540, y - 200, 44, '#FFF', 900, 'center');
  T(ctx, 'Hackers took', 540, y - 90, 58, INK, 900, 'center'); T(ctx, (8.5 * clamp(n)).toFixed(1) + ' MILLION', 540, y - 5, 96, RED, 900, 'center');
  T(ctx, 'names and addresses from HMRC', 540, y + 85, 44, INK, 900, 'center');
  T(ctx, 'Taken in 2023 · no tax accounts accessed', 540, y + 170, 34, '#5B6577', 700, 'center'); ctx.restore();
}

// ── phone screens (360 x 740) ──
const SMS = ['HMRC: Dave, you are', 'owed a tax refund of', '£278.40. Claim it here:'];
const URL = 'hmrc-refund.***/claim';
function sms(g, w, h, k, tap = 0, nameHi = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, 120);
  g.fillStyle = '#9AA3B2'; g.beginPath(); g.arc(w / 2, 52, 26, 0, 7); g.fill(); T(g, 'H', w / 2, 53, 24, '#FFF', 900, 'center'); T(g, 'HMRC  ›', w / 2, 100, 18, INK, 700, 'center');
  if (k <= 0) return; const y = lerp(760, 170, eo(clamp(k * 2))); g.save(); g.globalAlpha = clamp(k * 3);
  g.fillStyle = '#E9E9EB'; g.beginPath(); g.roundRect(16, y, 310, 186, 22); g.fill();
  if (nameHi > 0) { g.fillStyle = `rgba(255,212,59,${clamp(nameHi)})`; g.fillRect(96, y + 20, 58, 30); }
  SMS.forEach((s, i) => T(g, s, 32, y + 34 + i * 34, 20, INK, 600));
  if (tap) { g.fillStyle = '#FFE08A'; g.fillRect(28, y + 126, 250, 34); }
  T(g, URL, 34, y + 144, 20, '#2F6FB5', 800);
  if (tap) { g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.arc(140, y + 144, 36 * tap, 0, 7); g.fill(); }
  g.restore();
}
function topBar(g, w, url) { g.fillStyle = '#F1F3F7'; g.fillRect(0, 0, w, 70); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(14, 16, w - 28, 40, 20); g.fill(); T(g, url, w / 2, 37, 16, '#4A5468', 700, 'center'); }
/** the fake "verify your details" page; k = typing progress */
function verifyPg(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); topBar(g, w, URL);
  g.fillStyle = GOV; g.fillRect(0, 70, w, 90); T(g, 'GOV.UK', 24, 104, 26, '#FFF', 900); T(g, 'HM Revenue & Customs', 24, 136, 18, '#FFF', 800); g.fillStyle = GOVB; g.fillRect(0, 160, w, 8);
  T(g, 'Claim your tax refund', 24, 210, 26, INK, 900); T(g, 'Refund due: £278.40', 24, 244, 18, '#00703C', 800);
  const f = [['Full name', 'Dave Brooks', 0], ['Sort code', '20-••-••', 0.25], ['Account number', '•••• 4417', 0.5]];
  f.forEach(([l, v, o], i) => { const y = 290 + i * 100, kk = clamp((k - o) * 3);
    T(g, l, 24, y, 16, '#5B6577', 800); g.strokeStyle = kk > 0 && kk < 1 ? GOVB : '#C3CBD8'; g.lineWidth = 3; g.beginPath(); g.roundRect(24, y + 14, w - 48, 52, 8); g.stroke(); T(g, v.slice(0, Math.ceil(v.length * kk)), 40, y + 41, 19, INK, 700); });
  g.fillStyle = '#00703C'; g.beginPath(); g.roundRect(24, 620, w - 48, 62, 8); g.fill(); T(g, 'Claim refund', w / 2, 652, 22, '#FFF', 900, 'center');
}
/** the scammer's screen: George's details arrive */
function loot(g, w, h, k) {
  g.fillStyle = '#14161C'; g.fillRect(0, 0, w, h); T(g, 'NEW DETAILS', w / 2, 90, 26, '#FF6B6B', 900, 'center');
  [['Name', 'Dave Brooks'], ['Sort code', '20-••-••'], ['Account', '•••• 4417']].forEach(([l, v], i) => { const kk = clamp(k * 3 - i * 0.5); if (kk <= 0) return; g.save(); g.globalAlpha = kk;
    g.fillStyle = '#232733'; g.beginPath(); g.roundRect(20, 140 + i * 110, w - 40, 90, 14); g.fill(); T(g, l, 40, 172 + i * 110, 16, '#9AA3B2', 800); T(g, v, 40, 206 + i * 110, 24, '#FFFFFF', 900); g.restore(); });
}
/** forwarding the text to 60599; k = send progress */
function fwd(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, 120);
  T(g, 'To:', 20, 70, 20, '#5B6577', 700); g.fillStyle = '#E3F0FF'; g.beginPath(); g.roundRect(64, 50, 110, 40, 20); g.fill(); T(g, '60599', 119, 70, 22, '#1D70B8', 900, 'center');
  T(g, 'Forward', w / 2, 30, 16, '#5B6577', 700, 'center');
  const y = 200; g.fillStyle = k > 0.6 ? '#34C759' : '#D8DCE3'; g.beginPath(); g.roundRect(40, y, 300, 186, 22); g.fill();
  SMS.forEach((s, i) => T(g, s, 56, y + 34 + i * 34, 20, k > 0.6 ? '#FFF' : INK, 600)); T(g, URL, 58, y + 144, 20, k > 0.6 ? '#FFF' : '#2F6FB5', 800);
  if (k > 0.6) T(g, 'Delivered ✓', w - 24, y + 214, 18, '#5B6577', 700, 'right');
  g.fillStyle = '#1D70B8'; g.beginPath(); g.arc(w - 44, h - 60, 26, 0, 7); g.fill(); T(g, '↑', w - 44, h - 58, 30, '#FFF', 900, 'center');
  if (k > 0.3 && k < 0.7) { g.fillStyle = 'rgba(0,0,0,0.2)'; g.beginPath(); g.arc(w - 44, h - 60, 40 * (k - 0.3) / 0.4 + 20, 0, 7); g.fill(); }
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const DIM = { ...IN, exposure: 0.72, warm: -0.02, vignette: 0.4 };
  // George (retired) in his kitchen
  const K = SETS.kitchen(E);
  const dave = new Human({ skin: '#E6B391', shirt: '#3F6FA8', pants: '#3A3F4F', hair: '#6B5A48', iris: '#4A6A8A' }); K.scene.add(dave.group);
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); dave.arm.R.el.add(ph.group);
  const hold = (o = {}) => { dave.group.position.set(0.25, 0, -0.85); dave.group.rotation.set(0, 0, 0); dave.pose({ shR: [38, -32, 8], elR: 98, head: [30, -12, 0], spine: [8, -4, 0], ...o }); };
  const kit = (focus, x = {}) => { E.render(K.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.1, 0));
  const kBlur = (t, o = {}) => { hold(o); const a = 0.75 - t * 0.055, r = 2.3 - 0.25 * Math.sin(t * 0.7); cam.position.set(0.25 + Math.sin(a) * r, 1.5 + 0.12 * Math.sin(t * 0.5), -0.85 + Math.cos(a) * r); cam.lookAt(0.25, 1.2, -0.85); kit(6, { aperture: 0.01, maxblur: 0.016 }); };
  const kMed = (lt, d, o = {}) => { hold(o); const F = V3(0.25, 1.35, -0.85); cam.position.copy(lerpV(V3(1.3, 1.6, 2.3), V3(1.0, 1.55, 1.75), eio(lt / d))); cam.lookAt(F.x, F.y - 0.1, F.z); kit(cam.position.distanceTo(F)); };
  const kFace = (lt, d, o = {}) => { hold(o); const Hh = headW(dave); cam.position.copy(lerpV(V3(1.0, 1.42, 0.75), V3(0.85, 1.4, 0.45), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.18, Hh.z); kit(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const scr = (fn) => ph.draw(fn);
  // scammer's room: dim study, red-shirt figure at a laptop
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#D9A07E', shirt: '#8E1D2C', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  const seated = (h, lt) => { const a = Math.sin(lt * 16) * 4; h.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], elL: 55, elR: 55, spine: [6, 0, 0], head: [10, 0, 0] }); h.hips.position.y = 0.66; };
  const lair = (lt, d) => { seated(bad, lt); cam.position.copy(lerpV(V3(2.1, 1.75, 1.3), V3(1.8, 1.65, 1.0), eio(lt / d))); cam.lookAt(0.35, 1.0, -0.5); E.render(Q.scene, cam, { ...DIM, focus: 2.2, aperture: 0.003 }); BL(); };

  // 0 · HOOK: frame 1 = the fake HMRC text + WOULD YOU TAP THIS?; 2.6 s cut to Dave reading it
  { const st = cut(0), sw = 2.6, rf = Wd('refund', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: hook card WOULD YOU TAP THIS? / FAKE HMRC TEXT · UK over a big phone with the refund text + link; 2.6 s cut to Dave in his kitchen reading it; pill "TAX REFUND: £278.40" on "refund"', draw(lt, d, t) {
      scr((g, w, h) => sms(g, w, h, 1));
      if (lt < sw) { kBlur(t + 3); phone2d(540, 1000, 1.05, (g, w, h) => sms(g, w, h, clamp(lt * 3 + 0.4))); hookCard('WOULD YOU TAP THIS?', 'FAKE HMRC TEXT · UK', 1); }
      else { kMed(lt - sw, d - sw); phone2d(790, 1000, 0.58, (g, w, h) => sms(g, w, h, 1));
        pill('"YOU\'RE OWED A TAX REFUND"', 540, 400, eob(seg(lt, rf - 0.5, rf - 0.2)), '#FFD43B', 'rgba(12,14,20,0.85)', 42); }
    } });
    cue(st, 'pop', { gain: 0.6 }); cue(st + sw, 'whoosh', { gain: 0.45 }); cue(st + rf, 'tock', { gain: 0.4 }); }

  // 1 · It even knows Dave's name. So he taps.
  { const st = cut(1), nm = Wd('dave', 1) - st, tp = Wd('taps', 1) - st;
    add({ id: 'S02', at: st, note: 'blurred kitchen; big phone: "Dave" glows yellow in the text on "Dave\'s" + pill IT KNOWS HIS NAME; link tapped (ripple) on "taps"', draw(lt, d, t) {
      kBlur(t + 5); scr((g, w, h) => sms(g, w, h, 1));
      phone2d(540, 930, 1.05, (g, w, h) => sms(g, w, h, 1, seg(lt, tp - 0.1, tp + 0.3), seg(lt, nm - 0.2, nm + 0.1)));
      if (lt < tp - 0.15) pill('IT KNOWS HIS NAME', 540, 330, eob(seg(lt, nm - 0.2, nm + 0.1)), '#FFD43B', 'rgba(12,14,20,0.85)', 46);
      else pill('HE TAPS THE LINK', 540, 330, 1, '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + nm, 'tock', { gain: 0.4 }); cue(st + tp, 'pop', { gain: 0.5 }); }

  // 2 · It looks like GOV.UK, and asks for his bank details.
  { const st = cut(2), gv = Wd('gov', 2) - st, bk = Wd('bank', 2) - st;
    add({ id: 'S03', at: st, note: 'Dave close, reading; then big phone: fake GOV.UK "Claim your tax refund" page; pill LOOKS LIKE GOV.UK on "GOV"; sort code + account type in toward "bank", pill HIS BANK DETAILS', draw(lt, d, t) {
      scr((g, w, h) => verifyPg(g, w, h, 1));
      if (lt < 0.7) { kFace(lt, d); }
      else { kBlur(t + 7); phone2d(540, 930, 1.05, (g, w, h) => verifyPg(g, w, h, clamp((lt - 0.7) / Math.max(0.6, bk + 0.5 - 0.7)))); }
      if (lt < bk - 0.2) pill('LOOKS LIKE GOV.UK', 540, 330, eob(seg(lt, gv - 0.2, gv + 0.1)), '#FFFFFF'); else pill('IT WANTS HIS BANK DETAILS', 540, 330, 1, '#FF8A8A', 'rgba(12,14,20,0.85)', 46);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.7, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 4; i++) cue(st + 1.0 + i * 0.35, 'tock', { gain: 0.25 }); }

  // 3 · But it's a scammer. HMRC never asks for bank details by text.
  { const st = cut(3), nv = Wd('never', 3) - st, tx = Wd('text', 3) - st;
    add({ id: 'S04', at: st, note: 'REVEAL (dim room): a scammer at a laptop, his phone fills with Dave\'s name, sort code, account; stamp NOT HMRC; on "never" white card HMRC NEVER ASKS FOR / BANK DETAILS BY TEXT', draw(lt, d, t) {
      lair(lt, d);
      phone2d(540, 1040, 0.6, (g, w, h) => loot(g, w, h, clamp(lt / 0.9))); if (lt < nv - 0.15) stamp('NOT HMRC', 540, 760, seg(lt, 0.4, 0.7), 100);
      fitCard('HMRC NEVER ASKS FOR', 'BANK DETAILS BY TEXT', seg(lt, nv - 0.15, nv + 0.25), RED, 620);
      pill('IT WAS A SCAMMER', 540, 330, eob(seg(lt, 0.05, 0.3)), '#FF8A8A');
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 0.5, 'pop', { gain: 0.5 }); cue(st + nv, 'whoosh', { gain: 0.4 }); cue(st + tx, 'tock', { gain: 0.4 }); }

  // 4 · And this week we learned hackers took 8.5 million names and addresses from HMRC.
  { const st = cut(4), ml = Wd('eight', 4) - st, ad = Wd('addresses', 4) - st;
    add({ id: 'S05', at: st, note: 'blurred kitchen; news card NEWS · 18 DEC 2026 / Hackers took 8.5 MILLION (counts up on "eight") / names and addresses from HMRC / taken in 2023, no tax accounts accessed', draw(lt, d, t) {
      kBlur(t + 9); scr((g, w, h) => sms(g, w, h, 1));
      newsCard(seg(lt, 0.05, 0.4), seg(lt, 0.1, ml + 0.4));
      pill('YOUR NAME IS OUT THERE', 540, 330, eob(seg(lt, ad - 0.2, ad + 0.1)), '#FFD43B', 'rgba(12,14,20,0.85)', 44);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ml, 'tock', { gain: 0.4 }); cue(st + ad, 'pop', { gain: 0.4 }); }

  // 5 · So your name proves nothing. Don't tap. Forward it to 60599.
  { const st = cut(5), dt = Wd("don't", 5) - st, fw = Wd('forward', 5) - st, nn = Wd('five', 5) - st;
    add({ id: 'S06', at: st, note: 'Dave close, calm; row ✗ A NAME ISN\'T PROOF; ✓ DON\'T TAP on "Don\'t"; then big phone forwarding the text To: 60599, delivered; stamp 60599', draw(lt, d, t) {
      scr((g, w, h) => fwd(g, w, h, 1));
      if (lt < fw - 0.1) { kFace(lt, d, { head: [14, -6, 0] }); checkRow("A NAME ISN'T PROOF", 760, seg(lt, 0.05, 0.35), false, 50); checkRow("DON'T TAP THE LINK", 920, seg(lt, dt - 0.2, dt + 0.1), true, 50); }
      else { kBlur(t + 4); phone2d(540, 900, 1.0, (g, w, h) => fwd(g, w, h, seg(lt, fw + 0.2, nn + 0.6))); pill('FORWARD IT TO 60599', 540, 330, eob(seg(lt, fw - 0.1, fw + 0.2)), '#7CE0A3', 'rgba(12,14,20,0.85)', 46);
        stamp('60599', 790, 1280, seg(lt, nn, nn + 0.3), 80, GREEN, -0.05); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + dt, 'tock', { gain: 0.4 }); cue(st + fw - 0.1, 'whoosh', { gain: 0.4 }); cue(st + nn + 0.3, 'pop', { gain: 0.5 }); }

  // 6 · Comment REFUND
  { const st = cut(6), ky = Wd('refund', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred kitchen; COMMENT REFUND card ("I\'ll DM you the warning signs")', draw(lt, d, t) {
      kBlur(t + 6); commentCard('REFUND', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the warning signs");
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 7 · Send this to your dad. Follow for more.
  { const st = cut(7), fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'wide kitchen pull-back, Dave relaxed; card SEND THIS / TO YOUR DAD ↗; on "Follow" FOLLOW @SecureWithVikash', draw(lt, d, t) {
      scr((g, w, h) => fwd(g, w, h, 1)); hold({ shR: [12, -10, 8], elR: 40, head: [8, 0, 0] });
      cam.position.copy(lerpV(V3(1.4, 1.7, 2.4), V3(1.7, 1.95, 3.2), eio(lt / d))); cam.lookAt(0.25, 1.1, -0.85); kit(3.4, { aperture: 0.0015 });
      if (lt < fo - 0.1) fitCard('SEND THIS', 'TO YOUR DAD ↗', seg(lt, 0.05, 0.35), RED, 900);
      else { pill('FOLLOW', 540, 900, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1040, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
