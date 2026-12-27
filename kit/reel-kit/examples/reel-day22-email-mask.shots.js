// DAY 22/30 · SECURE YOURSELF · NEVER GIVE YOUR REAL EMAIL (email masks with Firefox Relay) : SecureWithVikash, Deep Dive 3D (bright study room, sunny street).
// Frame 1 = a shop's "10% off, enter your email" pop-up + WOULD YOU GIVE A SHOP / YOUR REAL EMAIL?; DAY pill from 3 s.
// Sam and the shop are made up. Source: Mozilla Firefox Relay Help (Create an email mask: relay.firefox.com > Generate new mask).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, finger, walkPose, sit } from './core/reelkit.js';

const REAL = 'sam.jones@gmail.com', MASK = 'k7q2x9@mozmail.com';

/** shop sign-up pop-up (typed 0..1 of the email, which = REAL or MASK, tap = button press) */
function shop(g, w, h, typed, which = REAL, tap = 0) {
  g.fillStyle = '#FFF4EC'; g.fillRect(0, 0, w, h); g.fillStyle = '#F0E2D6'; g.fillRect(0, 0, w, 70); T(g, '👟 trendykicks', 24, 38, 24, INK, 900);
  for (let i = 0; i < 4; i++) rr(g, 20 + (i % 2) * 165, 100 + Math.floor(i / 2) * 150, 155, 135, 14, '#EBDCCD');
  g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, 0, w, h); rr(g, 24, 220, w - 48, 340, 26, '#FFFFFF');
  T(g, 'GET 10% OFF', w / 2, 280, 40, RED, 900, 'center'); T(g, 'your first order', w / 2, 324, 22, '#5B6577', 700, 'center');
  rr(g, 44, 370, w - 88, 60, 12, '#F1F3F7'); const s = which.slice(0, Math.ceil(which.length * clamp(typed)));
  T(g, typed > 0 ? s : 'Your email address', 60, 401, 20, typed > 0 ? (which === MASK ? GREEN : INK) : '#9AA3B2', typed > 0 ? 800 : 600);
  rr(g, 44, 455, w - 88, 64, 32, tap > 0.5 ? '#B81F2E' : RED); T(g, 'Sign me up', w / 2, 488, 24, '#FFF', 900, 'center');
  if (tap > 0) finger(g, w / 2 + 40, 488, tap);
}
/** the shop's customer list being stolen (k) */
function dbLeak(g, w, h, k) {
  g.fillStyle = '#1B1F2A'; g.fillRect(0, 0, w, h); T(g, 'trendykicks · customers', 24, 60, 22, '#9AA3B2', 800);
  const rows = ['ella.r@…', 'mo.k@…', REAL, 'jo.p@…', 'raj.s@…', 'kate.b@…', 'tom.w@…', 'li.h@…'];
  rows.forEach((r, i) => { const y = 120 + i * 70, me = r === REAL; rr(g, 16, y - 26, w - 32, 52, 10, me ? 'rgba(214,40,57,0.35)' : 'rgba(255,255,255,0.07)'); T(g, r, 32, y, 20, me ? '#FFFFFF' : '#C9D1E0', me ? 900 : 600);
    const kk = clamp(k * 9 - i); if (kk > 0) { g.save(); g.globalAlpha = kk; rr(g, w - 110, y - 15, 90, 30, 15, RED); T(g, 'STOLEN', w - 65, y + 1, 14, '#FFF', 900, 'center'); g.restore(); } });
}
/** inbox filling with scam emails (k) */
function inbox(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, 'Inbox', 24, 70, 34, INK, 900); T(g, REAL, 24, 108, 16, '#5B6577', 700);
  const m = [['Your parcel is held', 'Pay £1.99 now'], ['Bank: unusual sign-in', 'Confirm your details'], ['You have won!', 'Claim your prize'], ['Account suspended', 'Verify in 24 hours'], ['Refund waiting', 'Enter card number'], ['Final notice', 'Click here']];
  const n = Math.floor(clamp(k) * m.length + 0.001);
  for (let i = 0; i < n; i++) { const y = 150 + i * 92; rr(g, 14, y, w - 28, 80, 14, '#FFF1F2'); g.fillStyle = RED; g.beginPath(); g.arc(44, y + 40, 16, 0, 7); g.fill(); T(g, '!', 44, y + 41, 20, '#FFF', 900, 'center'); T(g, m[i][0], 72, y + 28, 19, INK, 900); T(g, m[i][1], 72, y + 56, 16, '#5B6577', 600); }
  if (n) { rr(g, w - 92, 50, 70, 40, 20, RED); T(g, `${n} new`, w - 57, 71, 16, '#FFF', 900, 'center'); }
}
/** relay.firefox.com: step 0 = dashboard with Generate new mask (tap), 1 = mask made + copy */
function relay(g, w, h, step, k) {
  g.fillStyle = '#F9F9FB'; g.fillRect(0, 0, w, h); rr(g, 12, 20, w - 24, 44, 22, '#E6E8EE'); T(g, '🔒 relay.firefox.com', 30, 43, 17, INK, 700);
  T(g, 'Firefox Relay', 24, 110, 28, INK, 900); T(g, 'Your email masks', 24, 148, 18, '#5B6577', 700);
  const gen = step === 0 && k > 0.4; rr(g, 24, 180, w - 48, 64, 32, gen ? '#4A2A9E' : '#6E3FD8'); T(g, '+ Generate new mask', w / 2, 213, 22, '#FFF', 900, 'center');
  if (step === 0 && k > 0) finger(g, w / 2 + 60, 213, k);
  if (step === 1) { g.save(); g.globalAlpha = clamp(k * 4); rr(g, 24, 270, w - 48, 150, 18, '#FFFFFF'); g.strokeStyle = '#6E3FD8'; g.lineWidth = 3; g.beginPath(); g.roundRect(24, 270, w - 48, 150, 18); g.stroke();
    T(g, 'New mask', 44, 304, 16, '#5B6577', 800); T(g, MASK, 44, 344, 22, '#4A2A9E', 900); const cp = k > 0.6; rr(g, 44, 370, 120, 36, 18, cp ? GREEN : '#EDE7FB'); T(g, cp ? 'Copied ✓' : 'Copy', 104, 389, 16, cp ? '#FFF' : '#4A2A9E', 900, 'center');
    if (k > 0.35 && k < 0.8) finger(g, 104, 389, clamp((k - 0.35) * 4)); g.restore(); }
}
/** forwarding diagram: shop → mask → real inbox. leak k turns the mask red, del k crosses it out and blocks the arrow */
function flow(g, w, h, ok, leak, del) {
  g.fillStyle = '#F4F7FB'; g.fillRect(0, 0, w, h);
  const box = (y, ic, t1, t2, col) => { rr(g, 30, y, w - 60, 110, 20, '#FFFFFF'); g.strokeStyle = col; g.lineWidth = 4; g.beginPath(); g.roundRect(30, y, w - 60, 110, 20); g.stroke(); T(g, ic, 70, y + 55, 34, INK, 900, 'center'); T(g, t1, 110, y + 40, 18, '#5B6577', 800); T(g, t2, 110, y + 74, 19, INK, 900); };
  box(60, '👟', 'The shop only sees', MASK, leak > 0.3 ? RED : '#6E3FD8');
  box(330, '🎭', 'Your mask forwards to', 'your real inbox', leak > 0.3 ? RED : '#6E3FD8');
  box(600, '📥', 'Your real inbox', REAL, GREEN);
  const arrow = (y0, y1, col, k) => { if (k <= 0) return; g.strokeStyle = col; g.lineWidth = 8; g.beginPath(); g.moveTo(w / 2, y0); g.lineTo(w / 2, lerp(y0, y1 - 16, clamp(k))); g.stroke(); if (k >= 1) { g.fillStyle = col; g.beginPath(); g.moveTo(w / 2 - 16, y1 - 20); g.lineTo(w / 2 + 16, y1 - 20); g.lineTo(w / 2, y1); g.fill(); } };
  arrow(176, 324, '#6E3FD8', ok * 2); arrow(446, 594, del > 0.5 ? '#C7CAD1' : GREEN, ok * 2 - 1);
  if (leak > 0) { g.save(); g.globalAlpha = clamp(leak * 3); rr(g, w - 150, 300, 110, 34, 17, RED); T(g, 'LEAKED', w - 95, 318, 16, '#FFF', 900, 'center'); g.restore(); }
  if (del > 0) { g.save(); g.globalAlpha = clamp(del * 3); g.strokeStyle = RED; g.lineWidth = 10; g.beginPath(); g.moveTo(50, 350); g.lineTo(w - 50, 420); g.moveTo(w - 50, 350); g.lineTo(50, 420); g.stroke(); rr(g, w / 2 - 80, 498, 160, 44, 22, RED); T(g, 'DELETED', w / 2, 521, 18, '#FFF', 900, 'center'); g.restore(); }
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('DAY 22/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const look = { skin: '#E0AC8A', shirt: '#2F8F6B', pants: '#2F3A55', hair: '#5A3A22', iris: '#3A5A7A' };
  const R = CY.studyRoom(E), sam = new Human(look); R.scene.add(sam.group);
  const HF = CY.houseFront(E, { doorNum: '22' }), sam2 = new Human(look); HF.scene.add(sam2.group);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (o = {}) => { sam.group.position.set(0.3, 0, -0.2); sam.group.rotation.set(0, Math.PI, 0); sit(sam, o); };
  const face = (lt, d, o = {}) => { seat({ head: [16, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.75, 1.48, -1.3), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.2, -0.2); room(1.65, { aperture: 0.003 }); };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  R.laptop.draw((g, w, h) => { g.fillStyle = '#FFF4EC'; g.fillRect(0, 0, w, h); T(g, '👟 trendykicks', 40, 60, 34, INK, 900); T(g, 'GET 10% OFF', 40, 140, 54, RED, 900); });

  // 0 · Would you give a random shop your real email, for ten percent off?
  { const st = cut(0), re = Wd('real', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: room soft; big phone: shop pop-up GET 10% OFF, the real email types in on "real"; hook WOULD YOU GIVE A SHOP / YOUR REAL EMAIL?', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 1010 - lt * 8, 1.05, (g, w, h) => shop(g, w, h, seg(lt, re - 0.3, re + 0.9))); hookCard('WOULD YOU GIVE A SHOP', 'YOUR REAL EMAIL?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); for (let i = 0; i < 5; i++) cue(st + re - 0.2 + i * 0.2, 'tock', { gain: 0.15 }); }

  // 1 · Sam did. The shop got hacked, and now scam emails flood his real inbox.
  { const st = cut(1), ha = Wd('hacked', 1) - st, sc = Wd('scam', 1) - st;
    add({ id: 'S02', at: st, note: 'Sam at his desk (pill SAM SIGNS UP); on "hacked" the shop customer list, rows get red STOLEN tags, Sam\'s row highlighted (pill THE SHOP GETS HACKED); on "scam" his inbox fills with scam emails (pill SCAM EMAILS, EVERY DAY)', draw(lt, d, t) {
      if (lt < ha - 0.35) { face(lt, ha); pill('SAM SIGNS UP', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 60); }
      else if (lt < sc - 0.3) { blurRoom(t); phone2d(540, 960, 1.15, (g, w, h) => dbLeak(g, w, h, seg(lt, ha - 0.2, sc - 0.4))); pill('THE SHOP GETS HACKED', 540, 340, eob(seg(lt, ha - 0.3, ha)), '#FFFFFF', RED, 58); }
      else { blurRoom(t + 2); phone2d(540, 960, 1.15, (g, w, h) => inbox(g, w, h, seg(lt, sc - 0.2, d - 0.3))); pill('SCAM EMAILS, EVERY DAY', 540, 340, eob(seg(lt, sc - 0.3, sc)), '#FFFFFF', RED, 56); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ha - 0.35, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 6; i++) cue(st + ha + i * 0.12, 'tock', { gain: 0.15 }); cue(st + sc - 0.3, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 6; i++) cue(st + sc + i * 0.25, 'pop', { gain: 0.2 }); }

  // 2 · Here's the fix: a free email mask from Firefox Relay.
  { const st = cut(2), fx = Wd('fix', 2) - st, ma = Wd('mask', 2) - st, fi = Wd('firefox', 2) - st;
    add({ id: 'S03', at: st, note: 'Sam looks up, calmer (pill THE FIX); on "mask" the diagram: shop only sees the mask → mask forwards → real inbox, arrows draw (pills FREE EMAIL MASK, FIREFOX RELAY)', draw(lt, d, t) {
      if (lt < ma - 0.3) { face(lt, ma, { head: [24, -4, 0] }); pill('THE FIX', 540, 340, eob(seg(lt, fx - 0.2, fx + 0.1)), '#FFFFFF', GREEN, 76); }
      else { blurRoom(t); phone2d(540, 1000, 1.1, (g, w, h) => flow(g, w, h, seg(lt, ma, d - 0.2), 0, 0)); pill('FREE EMAIL MASK', 540, 300, eob(seg(lt, ma - 0.3, ma)), INK, YEL, 56); pill('FIREFOX RELAY', 540, 410, eob(seg(lt, fi - 0.2, fi + 0.1)), '#FFFFFF', '#6E3FD8', 50); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + fx - 0.2, 'sparkle', { gain: 0.35 }); cue(st + ma - 0.3, 'whoosh', { gain: 0.35 }); cue(st + fi, 'pop', { gain: 0.35 }); }

  // 3 · Go to relay dot firefox dot com, click Generate new mask, and sign up with that.
  { const st = cut(3), ge = Wd('generate', 3) - st, si = Wd('sign', 3) - st;
    add({ id: 'S04', at: st, note: 'phone: relay.firefox.com, finger taps + Generate new mask on "generate", the new mask appears and is copied; on "sign" back on the shop pop-up the MASK types in (green) and Sign me up is tapped', draw(lt, d, t) {
      blurRoom(t + 4);
      if (lt < si - 0.3) { const step = lt < ge + 0.45 ? 0 : 1; phone2d(540, 1000, 1.15, (g, w, h) => relay(g, w, h, step, step === 0 ? seg(lt, ge - 0.2, ge + 0.3) : seg(lt, ge + 0.45, si - 0.35))); pill('RELAY.FIREFOX.COM', 540, 300, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 52); pill('GENERATE NEW MASK', 540, 410, eob(seg(lt, ge - 0.2, ge + 0.1)), INK, YEL, 50); }
      else { phone2d(540, 1000, 1.15, (g, w, h) => shop(g, w, h, seg(lt, si - 0.3, si + 0.6), MASK, seg(lt, si + 0.8, d - 0.1))); pill('SIGN UP WITH THE MASK', 540, 300, eob(seg(lt, si - 0.3, si)), '#FFFFFF', GREEN, 52); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + ge, 'tock', { gain: 0.4 }); cue(st + ge + 0.5, 'sparkle', { gain: 0.3 }); cue(st + si - 0.3, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 5; i++) cue(st + si - 0.2 + i * 0.16, 'tock', { gain: 0.15 }); }

  // 4 · Mail still reaches you. If a mask leaks, just delete it.
  { const st = cut(4), re = Wd('reaches', 4) - st, le = Wd('leaks', 4) - st, de = Wd('delete', 4) - st;
    add({ id: 'S05', at: st, note: 'diagram: shop → mask → real inbox (pill MAIL STILL REACHES YOU ✓); on "leaks" the mask goes red LEAKED; on "delete" it is crossed out, DELETED, arrow to inbox greys out; checkRow DELETE IT. INBOX SAFE', draw(lt, d, t) {
      blurRoom(t + 6); phone2d(540, 930, 1.0, (g, w, h) => flow(g, w, h, 1, seg(lt, le - 0.2, le + 0.2), seg(lt, de - 0.1, de + 0.3)));
      if (lt < le - 0.2) pill('MAIL STILL REACHES YOU ✓', 540, 330, eob(seg(lt, re - 0.3, re)), '#FFFFFF', GREEN, 50);
      else pill('MASK LEAKED?', 540, 330, eob(seg(lt, le - 0.2, le + 0.1)), '#FFFFFF', RED, 56);
      checkRow('DELETE IT. INBOX SAFE', 1310, seg(lt, de, de + 0.3), true, 50);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + re, 'sparkle', { gain: 0.3 }); cue(st + le - 0.2, 'pop', { gain: 0.4 }); cue(st + de, 'tock', { gain: 0.45 }); }

  // 5 · Comment MASK and I'll send you the link.
  { const st = cut(5), ky = Wd('mask', 5) - st;
    add({ id: 'S06', at: st, note: 'room soft; COMMENT MASK card ("I\'ll DM you the link")', draw(lt, d, t) { blurRoom(t + 8); commentCard('MASK', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the link"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); }

  // 6 · That's Day twenty-two. Tomorrow: how much does your browser leak? Follow for more.
  { const st = cut(6), dy = Wd('day', 6) - st, tm = Wd('tomorrow', 6) - st, fo = Wd('follow', 6) - st;
    add({ id: 'S07', at: st, note: 'sunny street: Sam walks from his front door (22) towards us; pills DAY 22 ✓, TOMORROW: / HOW MUCH DOES YOUR BROWSER LEAK?, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      sam2.group.rotation.set(0, 0, 0); sam2.group.position.set(0.1, 0, 0.6 + lt * 0.55); walkPose(sam2, lt * 5); cam.position.set(0.5, 1.6, 8.2 + lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) { pill('DAY 22 ✓', 540, 340, eob(seg(lt, dy - 0.1, dy + 0.2)), '#FFFFFF', GREEN, 70); if (lt > tm - 0.15) { pill('TOMORROW:', 540, 470, eob(seg(lt, tm - 0.15, tm + 0.1)), INK, YEL, 56); pill('HOW MUCH DOES YOUR BROWSER LEAK?', 540, 580, eob(seg(lt, tm + 0.3, tm + 0.6)), '#FFFFFF', DARK, 44); } }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy, 'sparkle', { gain: 0.35 }); cue(st + tm, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
