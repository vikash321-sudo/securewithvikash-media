// DAY 5/30 · 2-STEP ON EVERYTHING THAT MATTERS : SecureWithVikash, Deep Dive 3D (bright study room).
// Series reel opens as a scam moment (a stranger signs in with Tom's password); the DAY 5/30 pill appears from 3 s.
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
const SERIES = 'DAY 5/30 · SECURE YOURSELF';
const AMZ = '#232F3E', AMZO = '#FF9900', HK = '#7A0E16';

function hookCard(l1, l2, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 4); const s = lerp(0.9, 1, eob(clamp(k * 2))); ctx.translate(540, 300); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(12,14,20,0.86)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-470, -130, 940, 260, 48); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 0, -48, 74, '#FFFFFF', 900, 'center'); T(ctx, l2, 0, 52, 74, YEL, 900, 'center'); ctx.restore();
}

// ── laptop-card screens (880 x 560): the STRANGER's laptop ──
function strangerBar(g, w, title) { g.fillStyle = HK; g.fillRect(0, 0, w, 64); T(g, '⚠ ' + title, 28, 33, 28, '#FFFFFF', 900); }
/** a stranger signs in to Tom's Amazon: password types in, then Signed in (k: 0-1), or the 2-step code wall (code: 0-1) */
function amzSignIn(g, w, h, k, code = 0) {
  g.fillStyle = '#F3F4F6'; g.fillRect(0, 0, w, h); strangerBar(g, w, "STRANGER'S LAPTOP · not Tom");
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(190, 84, 500, 456, 20); g.fill();
  T(g, 'amazon', 440, 130, 40, AMZ, 900, 'center'); g.fillStyle = AMZO; g.fillRect(392, 150, 96, 5);
  T(g, 'Sign in', 230, 192, 30, INK, 900);
  T(g, 'tom.b@email.com', 230, 240, 24, INK, 700);
  g.strokeStyle = '#A6ADB8'; g.lineWidth = 3; g.beginPath(); g.roundRect(230, 268, 420, 56, 10); g.stroke(); T(g, '•'.repeat(Math.ceil(12 * clamp(k * 2.2))), 248, 297, 28, INK, 800);
  if (code <= 0) {
    g.fillStyle = '#FFD814'; g.beginPath(); g.roundRect(230, 344, 420, 54, 27); g.fill(); T(g, 'Sign in', 440, 371, 24, INK, 800, 'center');
    if (k > 0.6) { g.fillStyle = `rgba(214,40,57,${clamp((k - 0.6) * 4)})`; g.beginPath(); g.roundRect(230, 420, 420, 90, 16); g.fill(); T(g, '✓ Signed in as Tom', 440, 466, 30, '#FFFFFF', 900, 'center'); }
  } else {
    const a = clamp(code * 3); g.save(); g.globalAlpha = a; g.fillStyle = '#FFFFFF'; g.fillRect(200, 330, 480, 200);
    T(g, 'Enter the code sent to', 440, 356, 22, INK, 800, 'center'); T(g, "Tom's phone ••• 412", 440, 388, 22, INK, 800, 'center');
    g.strokeStyle = '#A6ADB8'; g.beginPath(); g.roundRect(290, 410, 300, 56, 10); g.stroke(); T(g, '_ _ _ _ _ _', 440, 439, 28, '#9AA3B2', 800, 'center'); g.restore();
    if (code > 0.6) { g.fillStyle = `rgba(214,40,57,${0.92 * clamp((code - 0.6) * 4)})`; g.beginPath(); g.roundRect(230, 474, 420, 56, 28); g.fill(); T(g, '✗ No code. No way in.', 440, 502, 26, '#FFFFFF', 900, 'center'); }
  }
}
/** the stranger orders a laptop to a new address */
function amzOrder(g, w, h, k) {
  g.fillStyle = '#F3F4F6'; g.fillRect(0, 0, w, h); strangerBar(g, w, "STRANGER'S LAPTOP · Tom's account");
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(60, 84, 760, 456, 20); g.fill();
  T(g, 'Checkout (1 item)', 100, 128, 30, INK, 900);
  g.fillStyle = '#E8ECF2'; g.beginPath(); g.roundRect(100, 160, 130, 100, 10); g.fill(); T(g, '💻', 165, 212, 60, INK, 700, 'center');
  T(g, 'Laptop, 16-inch', 250, 190, 26, INK, 800); T(g, '£899.00', 250, 232, 26, '#B12704', 900);
  T(g, 'Deliver to:', 100, 300, 22, '#5B6577', 800);
  const nk = clamp(k * 2.5); g.fillStyle = nk > 0.5 ? '#FDE3E6' : '#F4F6FA'; g.beginPath(); g.roundRect(100, 316, 680, 70, 12); g.fill();
  T(g, nk > 0.5 ? '📍 NEW ADDRESS · Unit 4, Somewhere' : '📍 Tom B, 12 Elm Road', 120, 351, 24, nk > 0.5 ? RED : INK, 900);
  if (k > 0.45) { g.fillStyle = '#FFD814'; g.beginPath(); g.roundRect(100, 410, 680, 56, 28); g.fill(); T(g, 'Place your order', 440, 438, 24, INK, 800, 'center'); }
  if (k > 0.7) { g.fillStyle = `rgba(214,40,57,${clamp((k - 0.7) * 5)})`; g.beginPath(); g.roundRect(100, 478, 680, 52, 26); g.fill(); T(g, "✓ Order placed, paid with Tom's card", 440, 504, 22, '#FFFFFF', 900, 'center'); }
}
// ── phone screens (360 x 740) ──
function codeSms(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, 120); T(g, "Tom's phone", w / 2, 80, 22, INK, 800, 'center');
  if (k <= 0) return; const y = lerp(760, 200, eo(clamp(k * 2))); g.fillStyle = '#E9E9EB'; g.beginPath(); g.roundRect(16, y, 310, 170, 22); g.fill();
  T(g, 'Amazon: your one-time', 32, y + 40, 20, INK, 600); T(g, 'code is:', 32, y + 72, 20, INK, 600); T(g, '731 506', 32, y + 120, 38, INK, 900);
  if (k > 0.6) { g.fillStyle = '#E8F7EE'; g.beginPath(); g.roundRect(20, 520, w - 40, 120, 20); g.fill(); T(g, 'Only Tom', w / 2, 560, 30, GREEN, 900, 'center'); T(g, 'sees this', w / 2, 600, 30, GREEN, 900, 'center'); }
}
/** three accounts, 2-step switches flip on: a, b, c = 0-1 */
function switches(g, w, h, a, b, c) {
  g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); T(g, '2-step verification', 24, 90, 26, INK, 900); T(g, 'Login & security settings', 24, 126, 17, '#5B6577', 700);
  [['amazon', AMZ, a, 'Amazon'], ['PayPal', '#003087', b, 'PayPal'], ['📷 f ♪', '#C13584', c, 'Instagram · Facebook · TikTok']].forEach(([logo, col, k, name], i) => { const y = 170 + i * 175;
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(16, y, w - 32, 155, 18); g.fill(); if (k > 0 && k < 1) { g.strokeStyle = '#E2B100'; g.lineWidth = 3; g.stroke(); }
    T(g, logo, 36, y + 42, 26, col, 900); T(g, name, 36, y + 82, 16, '#5B6577', 700); T(g, '2-step', 36, y + 122, 20, INK, 800);
    const on = k > 0.5; g.fillStyle = on ? GREEN : '#C3CBD8'; g.beginPath(); g.roundRect(w - 120, y + 100, 84, 44, 22); g.fill();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(lerp(w - 98, w - 58, eio(clamp(k * 2 - 0.3))), y + 122, 18, 0, 7); g.fill(); T(g, on ? 'ON' : 'OFF', w - 140, y + 122, 18, on ? GREEN : '#9AA3B2', 900, 'right'); });
}
/** 2fa.directory search: type "amazon", result row with methods and a link to the steps */
function directory(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F1F3F7'; g.fillRect(0, 0, w, 70); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(14, 16, w - 28, 40, 20); g.fill(); T(g, '🔒 2fa.directory', w / 2, 37, 16, '#4A5468', 700, 'center');
  g.fillStyle = '#1F6FEB'; g.fillRect(0, 70, w, 120); T(g, '2FA Directory', w / 2, 118, 30, '#FFFFFF', 900, 'center'); T(g, 'Which sites support 2-step?', w / 2, 158, 17, '#DCE8FF', 700, 'center');
  g.strokeStyle = '#1F6FEB'; g.lineWidth = 3; g.beginPath(); g.roundRect(20, 214, w - 40, 56, 28); g.stroke(); const q = 'amazon'; T(g, '🔎 ' + q.slice(0, Math.ceil(q.length * clamp(k * 2.5))), 40, 243, 22, INK, 800);
  if (k < 0.45) return; const a = clamp((k - 0.45) * 4); g.save(); g.globalAlpha = a;
  g.fillStyle = '#F4F6FA'; g.beginPath(); g.roundRect(16, 296, w - 32, 330, 18); g.fill(); T(g, 'Amazon', 36, 340, 28, INK, 900);
  ['✓ SMS', '✓ Phone call', '✓ Authenticator app'].forEach((s, i) => T(g, s, 36, 392 + i * 44, 21, GREEN, 800));
  g.fillStyle = '#1F6FEB'; g.beginPath(); g.roundRect(36, 540, w - 72, 60, 30); g.fill(); T(g, 'How to turn it on ›', w / 2, 570, 20, '#FFFFFF', 900, 'center'); g.restore();
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill(SERIES); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const R = CY.studyRoom(E); const LT = R.laptop;
  const tom = new Human({ skin: '#D9A07E', shirt: '#E0A43A', pants: '#2B3550', hair: '#3A2A1C', iris: '#3A5A7A' }); tom.group.position.set(0.3, 0, -0.2); tom.group.rotation.y = Math.PI; R.scene.add(tom.group);
  const seated = (o = {}) => { tom.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, shL: [42, 0, 10], shR: [42, 0, 10], elL: 55, elR: 55, spine: [6, 0, 0], head: [8, 0, 0], ...o }); tom.hips.position.y = 0.66; };
  const typing = (lt) => { const a = Math.sin(lt * 18) * 4; seated({ shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); };
  const inside = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = () => tom.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.12, 0));
  const face = (lt, d, o = {}) => { seated(o); const Hh = headW(); cam.position.copy(lerpV(V3(0.05, 1.15, -1.55), V3(0.2, 1.2, -1.3), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.06, Hh.z); inside(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const card = (fn, k = 1) => { if (k <= 0) return; const sc = lerp(0.92, 1, eob(clamp(k))); ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(540, 800); ctx.scale(sc, sc);
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.fillStyle = '#1E2229'; ctx.beginPath(); ctx.roundRect(-505, -330, 1010, 660, 34); ctx.fill(); ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.roundRect(-480, -306, 960, 611, 14); ctx.clip(); ctx.translate(-480, -306); ctx.scale(960 / 880, 611 / 560); fn(ctx, 880, 560); ctx.restore(); };
  const blurRoom = (t, o = {}) => { seated(o); const a = 0.15 * Math.sin(t * 0.3); cam.position.set(1.9 - a, 1.55, 1.2 - a); cam.lookAt(-0.1, 0.95, -0.85); inside(5, { aperture: 0.012, maxblur: 0.016 }); };
  const desk = (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#3E7CC9'); gr.addColorStop(1, '#7FC1E8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); };
  const shop = (g, w, h) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = AMZ; g.fillRect(0, 0, w, 90); T(g, 'amazon · Your orders', 30, 46, 34, '#FFF', 900); };

  // 0 · HOOK: frame 1 = "A STRANGER HAS YOUR PASSWORD" over the stranger's laptop signing in; on "What": Tom at home, unaware
  { const st = cut(0), sw = Wd('what', 0) - st - 0.1;
    add({ id: 'S01', at: st, note: "frame 1: hook card over the STRANGER'S LAPTOP card: Tom's password types in, Signed in as Tom; on 'What' cut to Tom at his desk, unaware; pill WHAT STOPS THEM?", draw(lt, d, t) {
      if (lt < sw) { blurRoom(t); card((g, w, h) => amzSignIn(g, w, h, seg(lt, 0, sw - 0.1)), 1); hookCard('A STRANGER HAS', 'YOUR PASSWORD', 1); }
      else { LT.draw(shop); face(lt - sw, d - sw + 1, { head: [4, 8, 0] });
        pill('WHAT STOPS THEM?', 540, 330, eob(seg(lt, sw, sw + 0.3)), '#FFD43B', 'rgba(12,14,20,0.8)', 60); }
    } });
    cue(st, 'pop', { gain: 0.6 }); cue(st + sw, 'whoosh', { gain: 0.45 }); }

  // 1 · For Tom, nothing. They order a laptop, to a new address.
  { const st = cut(1), nt = Wd('nothing', 1) - st, od = Wd('order', 1) - st - 0.1, ad = Wd('address', 1) - st;
    add({ id: 'S02', at: st, note: "Tom's face (calm, unaware) + NOTHING stamp on 'nothing'; cut on 'order' to the stranger's checkout card: laptop £899, delivery switches to NEW ADDRESS on 'address', order placed", draw(lt, d, t) {
      if (lt < od) { LT.draw(shop); face(lt, od, { head: [4, 8, 0] }); stamp('NOTHING', 540, 1080, seg(lt, nt - 0.1, nt + 0.15), 110); }
      else { blurRoom(t); card((g, w, h) => amzOrder(g, w, h, lerp(0, 0.4, seg(lt, od, ad - 0.2)) + lerp(0, 0.6, seg(lt, ad - 0.2, d - 0.1))), 1);
        pill("ORDERED WITH TOM'S ACCOUNT", 540, 330, eob(seg(lt, od + 0.1, od + 0.4)), '#FF8A8A', 'rgba(12,14,20,0.8)', 50); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + nt, 'tock', { gain: 0.7 }); cue(st + od, 'whoosh', { gain: 0.4 }); cue(st + ad, 'tock', { gain: 0.7 }); }

  // 2 · Day five: turn on two-step on everything that matters
  { const st = cut(2), dy = Wd('two', 2) - st;
    add({ id: 'S03', at: st, note: 'front: Tom sits up, calm; green card TURN ON 2-STEP / ON EVERYTHING on "two-step"', draw(lt, d, t) {
      LT.draw(desk); const k = seg(lt, 0.1, 0.6); face(lt + 1, d + 1, { spine: [6 - 6 * k, 0, 0], head: [8 - 10 * k, 0, 0] });
      titleCard('TURN ON 2-STEP', 'ON EVERYTHING', seg(lt, dy - 0.2, dy + 0.2), GREEN, 1000);
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy, 'pop', { gain: 0.5 }); }

  // 3 · Now a stolen password isn't enough. They'd need the code from your phone.
  { const st = cut(3), en = Wd('enough', 3) - st, cd = Wd('code', 3) - st, ph = Wd('phone', 3) - st;
    add({ id: 'S04', at: st, note: "stranger's laptop again: password types, then the 2-step code wall on 'enough'; on 'code' Tom's phone (bottom right) gets the code only he sees; NO WAY IN on 'phone'", draw(lt, d, t) {
      blurRoom(t + 2); card((g, w, h) => amzSignIn(g, w, h, seg(lt, 0, en - 0.2), seg(lt, en - 0.2, ph + 0.4)), 1);
      if (lt > cd - 0.3) phone2d(880, 1000, 0.5, (g, w, h) => codeSms(g, w, h, seg(lt, cd - 0.3, d)));
      pill('A PASSWORD ALONE IS NOT ENOUGH', 540, 330, eob(seg(lt, en - 0.1, en + 0.2)), '#7CE0A3', 'rgba(12,14,20,0.8)', 48);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + en, 'tock', { gain: 0.8 }); cue(st + cd, 'pop', { gain: 0.5 }); cue(st + ph + 0.4, 'sparkle', { gain: 0.35 }); }

  // 4 · Start with Amazon, PayPal and your socials (switches flip ON)
  { const st = cut(4), a = Wd('amazon', 4) - st, b = Wd('paypal', 4) - st, c = Wd('socials', 4) - st;
    add({ id: 'S05', at: st, note: 'phone2d: 2-step switches flip ON for Amazon (on "Amazon"), PayPal (on "PayPal"), Instagram/Facebook/TikTok (on "socials"); tip pill AUTHENTICATOR APP BEATS A TEXT', draw(lt, d, t) {
      blurRoom(t + 4); phone2d(540, 860, lerp(1.28, 1.34, eio(lt / d)), (g, w, h) => switches(g, w, h, seg(lt, a - 0.1, a + 0.4), seg(lt, b - 0.1, b + 0.4), seg(lt, c - 0.1, c + 0.4)));
      pill('START HERE', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', 'rgba(12,14,20,0.8)', 52);
      pill('TIP: AN AUTHENTICATOR APP BEATS A TEXT', 540, 1330, eob(seg(lt, c + 0.2, c + 0.5)), '#FFD43B', 'rgba(12,14,20,0.85)', 40);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + a + 0.15, 'pop', { gain: 0.5 }); cue(st + b + 0.15, 'pop', { gain: 0.5 }); cue(st + c + 0.15, 'pop', { gain: 0.5 }); }

  // 5 · Not sure where? Search the site on 2FA Directory.
  { const st = cut(5), sr = Wd('search', 5) - st;
    add({ id: 'S06', at: st, note: 'phone2d 2fa.directory: types "amazon" on "Search", result: SMS / phone call / authenticator app + How to turn it on button; pill 2FA DIRECTORY · FREE', draw(lt, d, t) {
      blurRoom(t + 6); phone2d(540, 860, lerp(1.28, 1.34, eio(lt / d)), (g, w, h) => directory(g, w, h, seg(lt, sr - 0.2, d - 0.2)));
      pill('2FA DIRECTORY · FREE', 540, 330, eob(seg(lt, 0.05, 0.35)), '#7CE0A3', 'rgba(12,14,20,0.8)', 52);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 6; i++) cue(st + sr + i * 0.1, 'tock', { gain: 0.25 }); }

  // 6 · comment LOCK (+ the send prompt on screen)
  { const st = cut(6), ky = Wd('lock', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred room; COMMENT LOCK card; SEND TO SOMEONE WITH ONE PASSWORD pill', draw(lt, d, t) {
      blurRoom(t); commentCard('LOCK', seg(lt, ky - 0.4, ky + 0.6), "I'll DM you the steps");
      pill('↗ SEND TO SOMEONE WITH ONE PASSWORD', 540, 1190, eob(seg(lt, 0.9, 1.2)), '#FFD43B', 'rgba(12,14,20,0.8)', 40);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 7 · tomorrow, Day six: automatic updates
  { const st = cut(7), sx = Wd('six', 7) - st;
    add({ id: 'S08', at: st, note: 'over the shoulder, laptop shows 2-step ON; card TOMORROW · DAY 6 / AUTOMATIC UPDATES', draw(lt, d, t) {
      typing(0); LT.draw((g, w, h) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = GREEN; g.fillRect(0, 0, w, 90); T(g, '2-step verification · ON ✓', 30, 46, 34, '#FFF', 900); });
      cam.position.copy(lerpV(V3(0.95, 1.62, 0.25), V3(0.75, 1.48, -0.05), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); inside(1.4, { aperture: 0.002 });
      const k = seg(lt, sx - 0.4, sx + 0.1); if (k > 0) { ctx.save(); const y = lerp(880, 800, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3);
        ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(90, y - 230, 900, 460, 46); ctx.fill(); ctx.shadowBlur = 0;
        T(ctx, 'TOMORROW · DAY 6', 540, y - 120, 66, INK, 900, 'center'); T(ctx, 'AUTOMATIC', 540, y + 10, 90, GREEN, 900, 'center'); T(ctx, 'UPDATES', 540, y + 115, 80, GREEN, 900, 'center'); ctx.restore(); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); }

  // 8 · follow
  { const st = cut(8);
    add({ id: 'S09', at: st, note: 'wide room, slow pull back, Tom relaxed; FOLLOW @SecureWithVikash', draw(lt, d, t) {
      seated({ spine: [-6, 0, 0], head: [-6, 12, 0] }); LT.draw(desk);
      cam.position.copy(lerpV(V3(1.3, 1.7, 1.6), V3(1.6, 1.95, 2.4), eio(lt / d))); cam.lookAt(0.3, 1.0, -0.7); inside(2.4, { aperture: 0.0015 });
      pill('FOLLOW', 540, 1030, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1180, eob(seg(lt, 0.3, 0.6)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.15, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
