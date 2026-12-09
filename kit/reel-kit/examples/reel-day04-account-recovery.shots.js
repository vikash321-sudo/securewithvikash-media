// DAY 4/30 · CAN YOU GET BACK IN IF YOU'RE LOCKED OUT? (recovery phone + email) : SecureWithVikash, Deep Dive 3D (bright study room).
// From 10 Dec: series reels open as a scam moment; the DAY 4/30 pill appears from 3 s, not in frame 1.
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Le, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, titleCard, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
const SERIES = 'DAY 4/30 · SECURE YOURSELF';
const GB = '#1A73E8', MS = '#0F6CBD', HK = '#7A0E16';

/** frame-1 hook question: big white text on a dark pill, top third */
function hookCard(l1, l2, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 4); const s = lerp(0.9, 1, eob(clamp(k * 2))); ctx.translate(540, 300); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(12,14,20,0.86)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-470, -130, 940, 260, 48); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 0, -48, 74, '#FFFFFF', 900, 'center'); T(ctx, l2, 0, 52, 74, YEL, 900, 'center'); ctx.restore();
}

// ── laptop screens (880 x 560) ──
const bar = (g, w, title, col = '#F1F3F7', tc = INK) => { g.fillStyle = col; g.fillRect(0, 0, w, 64); T(g, title, 28, 33, 28, tc, 800); };
/** email sign-in: password typed, then "wrong password: it was changed" */
function signIn(g, w, h, k) {
  g.fillStyle = '#EEF3FA'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(170, 30, 540, 500, 24); g.fill();
  g.fillStyle = '#3E7CC9'; g.beginPath(); g.roundRect(170, 30, 540, 90, [24, 24, 0, 0]); g.fill(); T(g, '✉  My email', 440, 76, 36, '#FFF', 900, 'center');
  T(g, 'priya.s@email.com', 440, 170, 30, INK, 700, 'center');
  g.strokeStyle = k > 0.55 ? RED : '#C3CBD8'; g.lineWidth = 3; g.beginPath(); g.roundRect(220, 205, 440, 64, 12); g.stroke(); T(g, '•'.repeat(Math.ceil(11 * clamp(k * 2))), 242, 239, 30, INK, 800);
  if (k > 0.55) { g.fillStyle = '#FDE3E6'; g.beginPath(); g.roundRect(210, 300, 460, 190, 18); g.fill(); T(g, '✗ Wrong password', 440, 350, 36, RED, 900, 'center'); T(g, 'Your password was', 440, 405, 28, RED, 700, 'center'); T(g, 'changed 4 minutes ago', 440, 445, 28, RED, 700, 'center'); }
}
/** account recovery attempt: send a code to the old number, then no backup email */
function recover(g, w, h, a, b) {
  g.fillStyle = '#EEF3FA'; g.fillRect(0, 0, w, h); bar(g, w, 'Account recovery'); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(120, 90, 640, 440, 24); g.fill();
  T(g, 'Send a code to:', 160, 140, 28, '#5B6577', 800);
  T(g, '📱 07••• ••• 089', 160, 200, 34, INK, 900); if (a > 0) { g.save(); g.globalAlpha = clamp(a * 3); T(g, 'Number no longer in use', 160, 250, 28, RED, 900); g.restore(); }
  T(g, 'Or a backup email:', 160, 330, 28, '#5B6577', 800);
  T(g, '✉ none added', 160, 390, 34, b > 0 ? RED : INK, 900);
  if (b > 0.3) { g.fillStyle = `rgba(214,40,57,${0.9 * clamp((b - 0.3) * 3)})`; g.beginPath(); g.roundRect(160, 440, 560, 64, 32); g.fill(); T(g, "We can't verify it's you", 440, 473, 26, '#FFF', 900, 'center'); }
}
/** the hacker's view of Priya's inbox: reset emails pour in */
function inbox(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); bar(g, w, 'Inbox · priya.s@email.com', HK, '#FFFFFF');
  const mails = [['Amazon', 'Reset your password'], ['MyBank', 'Your password reset link'], ['PayPal', 'Reset your password'], ['Instagram', 'Reset link inside'], ['eBay', 'Password reset requested']];
  mails.forEach(([f, s], i) => { const kk = clamp(k * 6 - i * 0.9); if (kk <= 0) return; const y = 80 + i * 92; g.save(); g.globalAlpha = kk; g.translate(lerp(60, 0, eo(kk)), 0);
    g.fillStyle = i % 2 ? '#F7F8FB' : '#FFFFFF'; g.fillRect(0, y, w, 88); g.fillStyle = RED; g.beginPath(); g.arc(44, y + 44, 14, 0, 7); g.fill();
    T(g, f, 80, y + 30, 28, INK, 900); T(g, s, 80, y + 64, 24, '#5B6577', 700); T(g, '🔑 reset link', w - 30, y + 44, 24, RED, 900, 'right'); g.restore(); });
}
// ── phone screens (360 x 740) ──
function googleSec(g, w, h, k) { // 0-0.3 Security & sign-in, 0.3-0.65 recovery phone added, 0.65-1 recovery email added
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, 'Google Account', w / 2, 70, 24, INK, 800, 'center');
  const tabs = ['Home', 'Personal info', 'Security & sign-in']; tabs.forEach((t2, i) => { const hl = i === 2 && k > 0.05; const y = 120 + i * 54; if (hl) { g.fillStyle = '#D2E3FC'; g.beginPath(); g.roundRect(10, y - 22, w - 20, 44, 22); g.fill(); } T(g, t2, 30, y, 19, hl ? GB : INK, hl ? 900 : 700); });
  if (k < 0.25) return; T(g, 'How you sign in to Google', 24, 310, 18, '#5B6577', 900);
  [['Recovery phone', '07••• ••• 412', 0.3], ['Recovery email', 'priya.backup@…', 0.65]].forEach(([l, v, o], i) => { const y = 340 + i * 150, on = k > o + 0.12, hl = k > o && !on;
    g.fillStyle = hl ? '#FFF6C9' : '#F4F6FA'; g.beginPath(); g.roundRect(16, y, w - 32, 130, 18); g.fill(); if (hl) { g.strokeStyle = '#E2B100'; g.lineWidth = 3; g.stroke(); }
    T(g, l, 34, y + 36, 21, INK, 900); T(g, on ? v : 'Add', 34, y + 86, 20, on ? INK : GB, on ? 700 : 900);
    if (on) { g.fillStyle = GREEN; g.beginPath(); g.arc(w - 50, y + 65, 22, 0, 7); g.fill(); T(g, '✓', w - 50, y + 66, 24, '#FFF', 900, 'center'); } });
}
function msSec(g, w, h, k) { // 0-0.35 Security tab, 0.35-0.7 Manage how I sign in, 0.7-1 add a new way
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F3F3F3'; g.fillRect(0, 0, w, 110); T(g, 'Microsoft account', w / 2, 72, 22, INK, 800, 'center');
  ['Your info', 'Security', 'Payment'].forEach((t2, i) => { const hl = i === 1 && k > 0.05; const y = 150 + i * 54; if (hl) { g.fillStyle = '#DCEBFA'; g.beginPath(); g.roundRect(10, y - 22, w - 20, 44, 22); g.fill(); } T(g, t2, 30, y, 19, hl ? MS : INK, hl ? 900 : 700); });
  if (k < 0.3) return; const hl = k > 0.35 && k < 0.7; g.fillStyle = hl ? '#FFF6C9' : '#F4F6FA'; g.beginPath(); g.roundRect(16, 330, w - 32, 90, 18); g.fill(); if (hl) { g.strokeStyle = '#E2B100'; g.lineWidth = 3; g.stroke(); }
  T(g, 'Manage how I sign in  ›', 34, 375, 20, MS, 900);
  if (k < 0.62) return; [['📱 Phone', '07••• ••• 412 ✓'], ['✉ Email', 'priya.backup@… ✓']].forEach(([a, b2], i) => { const y = 450 + i * 80; T(g, a, 34, y, 19, INK, 900); T(g, b2, 34, y + 30, 17, GREEN, 800); });
  if (k > 0.7) { g.fillStyle = MS; g.beginPath(); g.roundRect(24, 640, w - 48, 60, 30); g.fill(); T(g, '+ Add a new way to sign in', w / 2, 671, 17, '#FFF', 900, 'center'); }
}
function codeSms(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, 120); T(g, 'Messages', w / 2, 80, 22, INK, 800, 'center');
  if (k <= 0) return; const y = lerp(760, 200, eo(clamp(k * 2))); g.fillStyle = '#E9E9EB'; g.beginPath(); g.roundRect(16, y, 300, 150, 22); g.fill();
  T(g, 'Your verification', 32, y + 40, 20, INK, 600); T(g, 'code is:', 32, y + 72, 20, INK, 600); T(g, '482 913', 32, y + 118, 36, INK, 900);
  if (k > 0.6) { g.fillStyle = '#E8F7EE'; g.beginPath(); g.roundRect(20, 520, w - 40, 120, 20); g.fill(); T(g, '✓ Back in', w / 2, 580, 34, GREEN, 900, 'center'); }
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill(SERIES); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const R = CY.studyRoom(E); const LT = R.laptop;
  const priya = new Human({ skin: '#B07A55', shirt: '#2E9E8F', pants: '#2B3550', hair: '#17110C', iris: '#2A1A10' }); priya.group.position.set(0.3, 0, -0.2); priya.group.rotation.y = Math.PI; R.scene.add(priya.group);
  const seated = (o = {}) => { priya.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, shL: [42, 0, 10], shR: [42, 0, 10], elL: 55, elR: 55, spine: [6, 0, 0], head: [8, 0, 0], ...o }); priya.hips.position.y = 0.66; };
  const typing = (lt) => { const a = Math.sin(lt * 18) * 4; seated({ shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); };
  const inside = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = () => priya.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.12, 0));
  const face = (lt, d, o = {}) => { seated(o); const Hh = headW(); cam.position.copy(lerpV(V3(0.05, 1.15, -1.55), V3(0.2, 1.2, -1.3), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.06, Hh.z); inside(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const card = (fn, k = 1) => { if (k <= 0) return; const sc = lerp(0.92, 1, eob(clamp(k))); ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(540, 800); ctx.scale(sc, sc);
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.fillStyle = '#1E2229'; ctx.beginPath(); ctx.roundRect(-505, -330, 1010, 660, 34); ctx.fill(); ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.roundRect(-480, -306, 960, 611, 14); ctx.clip(); ctx.translate(-480, -306); ctx.scale(960 / 880, 611 / 560); fn(ctx, 880, 560); ctx.restore(); };
  const scr = (lt, d, fn) => { LT.draw(fn); cam.position.copy(lerpV(V3(1.0, 1.6, 0.3), V3(0.72, 1.42, -0.1), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); inside(1.3, { aperture: 0.005, maxblur: 0.012 }); card(fn, seg(lt, 0, 0.25)); };
  const blurRoom = (t) => { seated(); const a = 0.15 * Math.sin(t * 0.3); cam.position.set(1.9 - a, 1.55, 1.2 - a); cam.lookAt(-0.1, 0.95, -0.85); inside(5, { aperture: 0.012, maxblur: 0.016 }); };
  const desk = (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#3E7CC9'); gr.addColorStop(1, '#7FC1E8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); };

  // 0 · HOOK: frame 1 = "LOCKED OUT OF YOUR EMAIL?" over the sign-in failing; cut at 2.1 s to Priya's face
  { const st = cut(0), ch = Wd('changed', 0) - st, sw = 2.1;
    add({ id: 'S01', at: st, note: 'frame 1: hook LOCKED OUT OF YOUR EMAIL? over the laptop card: password types, WRONG PASSWORD / changed 4 minutes ago; 2.1 s cut to Priya\'s worried face', draw(lt, d, t) {
      if (lt < sw) { typing(lt); scr(lt + 0.3, sw + 0.3, (g, w, h) => signIn(g, w, h, seg(lt, 0, ch + 0.3))); hookCard('LOCKED OUT OF', 'YOUR EMAIL?', 1); }
      else { LT.draw((g, w, h) => signIn(g, w, h, 1)); face(lt - sw, d - sw, { head: [14, 0, 0], lid: -0.3, spine: [10, 0, 0] }); pill('PASSWORD CHANGED · NOT BY HER', 540, 330, eob(seg(lt, sw, sw + 0.3)), '#FF8A8A', 'rgba(12,14,20,0.8)', 48); }
    } });
    cue(st, 'pop', { gain: 0.6 }); cue(st + ch, 'tock', { gain: 0.7 }); cue(st + sw, 'whoosh', { gain: 0.45 }); }

  // 1 · Priya can't. Old number gone. No backup email. (recovery screen: two red crosses)
  { const st = cut(1), gn = Wd('gone', 1) - st, em = Wd('email', 1) - st;
    add({ id: 'S02', at: st, note: 'laptop card: Account recovery: send a code to 07… 089 → Number no longer in use (on "gone"); backup email: none → We can\'t verify it\'s you (on "email")', draw(lt, d, t) {
      typing(0); scr(lt, d, (g, w, h) => recover(g, w, h, seg(lt, gn - 0.2, gn + 0.2), seg(lt, em - 0.3, em + 0.5)));
      pill("PRIYA CAN'T GET BACK IN", 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', 'rgba(12,14,20,0.8)', 52);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + gn, 'tock', { gain: 0.7 }); cue(st + em, 'tock', { gain: 0.7 }); }

  // 2 · so the hacker keeps her inbox, and every reset link in it
  { const st = cut(2), ib = Wd('inbox', 2) - st, rs = Wd('reset', 2) - st;
    add({ id: 'S03', at: st, note: 'laptop card in red: the hacker\'s view of Priya\'s inbox; password-reset emails (Amazon, bank, PayPal, Instagram, eBay) pour in on "reset"', draw(lt, d, t) {
      typing(0); scr(lt, d, (g, w, h) => inbox(g, w, h, seg(lt, ib - 0.6, rs + 1.0)));
      pill('THE HACKER HAS HER INBOX', 540, 330, eob(seg(lt, ib - 0.2, ib + 0.1)), '#FF8A8A', 'rgba(12,14,20,0.8)', 52);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 5; i++) cue(st + rs - 0.2 + i * 0.15, 'pop', { gain: 0.3 }); }

  // 3 · Day four: add a recovery phone and email
  { const st = cut(3), dy = Wd('day', 3) - st;
    add({ id: 'S04', at: st, note: 'front: Priya sits up, calm; DAY 4 / ADD RECOVERY PHONE + EMAIL green card', draw(lt, d, t) {
      LT.draw(desk); const k = seg(lt, 0.1, 0.6); face(lt + 1, d + 1, { spine: [6 - 6 * k, 0, 0], head: [8 - 10 * k, 0, 0] });
      titleCard('ADD A RECOVERY', 'PHONE + EMAIL', seg(lt, dy - 0.1, dy + 0.3), GREEN, 1000);
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy + 0.1, 'pop', { gain: 0.5 }); }

  // 4 · On Google: Security and sign-in, then Recovery phone, and Recovery email
  { const st = cut(4), sc = Wd('security', 4) - st, ph = Wd('phone', 4) - st, em = Wd('email', 4) - st;
    add({ id: 'S05', at: st, note: 'phone2d Google Account: Security & sign-in highlighted on "Security"; Recovery phone added ✓ on "phone"; Recovery email added ✓ on "email"', draw(lt, d, t) {
      blurRoom(t); const k = lt < sc - 0.1 ? 0 : lt < ph - 0.2 ? lerp(0.08, 0.28, seg(lt, sc - 0.1, ph - 0.2)) : lt < em - 0.2 ? lerp(0.3, 0.6, seg(lt, ph - 0.2, ph + 0.3)) : lerp(0.65, 1, seg(lt, em - 0.2, em + 0.3));
      phone2d(540, 880, lerp(1.3, 1.36, eio(lt / d)), (g, w, h) => googleSec(g, w, h, k));
      pill(lt < ph - 0.2 ? 'GOOGLE › SECURITY & SIGN-IN' : lt < em - 0.2 ? '› RECOVERY PHONE' : '› RECOVERY EMAIL', 540, 330, 1, '#FFFFFF', 'rgba(12,14,20,0.8)', 50);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + sc, 'tock', { gain: 0.8 }); cue(st + ph + 0.15, 'pop', { gain: 0.5 }); cue(st + em + 0.15, 'pop', { gain: 0.5 }); }

  // 5 · On Microsoft: Security, then Manage how I sign in
  { const st = cut(5), sc = Wd('security', 5) - st, mg = Wd('manage', 5) - st;
    add({ id: 'S06', at: st, note: 'phone2d Microsoft account: Security tab on "Security"; Manage how I sign in highlighted on "Manage"; phone + email listed ✓, Add a new way button', draw(lt, d, t) {
      blurRoom(t + 2); const k = lt < sc - 0.1 ? 0 : lt < mg - 0.1 ? lerp(0.08, 0.3, seg(lt, sc - 0.1, mg - 0.1)) : lerp(0.4, 1, seg(lt, mg - 0.1, d - 0.3));
      phone2d(540, 880, lerp(1.3, 1.36, eio(lt / d)), (g, w, h) => msSec(g, w, h, k));
      pill(lt < mg - 0.1 ? 'MICROSOFT › SECURITY' : '› MANAGE HOW I SIGN IN', 540, 330, 1, '#FFFFFF', 'rgba(12,14,20,0.8)', 50);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + sc, 'tock', { gain: 0.8 }); cue(st + mg, 'tock', { gain: 0.8 }); }

  // 6 · Locked out? Now the code comes to you. (code text arrives on HER phone, back in)
  { const st = cut(6), cd = Wd('code', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred room; phone2d: verification code text slides in on "code", then green ✓ Back in; pill THE CODE COMES TO YOU', draw(lt, d, t) {
      blurRoom(t + 4); phone2d(540, 880, 1.3, (g, w, h) => codeSms(g, w, h, seg(lt, 0.15, d - 0.2)));
      pill('THE CODE COMES TO YOU', 540, 330, eob(seg(lt, cd - 0.1, cd + 0.2)), '#7CE0A3');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + cd, 'pop', { gain: 0.6 }); cue(Le(6) - 0.3, 'sparkle', { gain: 0.35 }); }

  // 7 · comment RECOVER (+ the send prompt on screen)
  { const st = cut(7), ky = Wd('recover', 7) - st;
    add({ id: 'S08', at: st, note: 'blurred room; COMMENT RECOVER card; SEND TO MUM / DAD pill', draw(lt, d, t) {
      blurRoom(t); commentCard('RECOVER', seg(lt, ky - 0.4, ky + 0.6), "I'll DM you the steps");
      pill('↗ SEND THIS TO MUM OR DAD', 540, 1290, eob(seg(lt, 0.9, 1.2)), '#FFD43B', 'rgba(12,14,20,0.8)', 48);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 7; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 8 · tomorrow, Day five: two-step on everything that matters
  { const st = cut(8), fv = Wd('five', 8) - st;
    add({ id: 'S09', at: st, note: 'over the shoulder, security page on the laptop; card TOMORROW · DAY 5 / 2-STEP ON EVERYTHING THAT MATTERS', draw(lt, d, t) {
      typing(0); LT.draw((g, w, h) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = GB; g.fillRect(0, 0, w, 90); T(g, 'Security & sign-in · recovery ✓', 30, 46, 34, '#FFF', 900); });
      cam.position.copy(lerpV(V3(0.95, 1.62, 0.25), V3(0.75, 1.48, -0.05), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); inside(1.4, { aperture: 0.002 });
      const k = seg(lt, fv - 0.3, fv + 0.2); if (k > 0) { ctx.save(); const y = lerp(880, 800, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3);
        ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(90, y - 230, 900, 460, 46); ctx.fill(); ctx.shadowBlur = 0;
        T(ctx, 'TOMORROW · DAY 5', 540, y - 120, 66, INK, 900, 'center'); T(ctx, '2-STEP ON', 540, y + 10, 84, GREEN, 900, 'center'); T(ctx, 'EVERYTHING THAT MATTERS', 540, y + 115, 56, GREEN, 900, 'center'); ctx.restore(); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); }

  // 9 · follow
  { const st = cut(9);
    add({ id: 'S10', at: st, note: 'wide room, slow pull back, Priya relaxed; FOLLOW @SecureWithVikash', draw(lt, d, t) {
      seated({ spine: [-6, 0, 0], head: [-6, 12, 0] }); LT.draw(desk);
      cam.position.copy(lerpV(V3(1.3, 1.7, 1.6), V3(1.6, 1.95, 2.4), eio(lt / d))); cam.lookAt(0.3, 1.0, -0.7); inside(2.4, { aperture: 0.0015 });
      pill('FOLLOW', 540, 1030, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1180, eob(seg(lt, 0.3, 0.6)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.15, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
