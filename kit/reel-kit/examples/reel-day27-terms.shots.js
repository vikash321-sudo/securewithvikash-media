// DAY 27/30 · SECURE YOURSELF · TERMS OF SERVICE; DIDN'T READ : SecureWithVikash, Deep Dive 3D (bright study room, sunny house front).
// Frame 1 = phone with a terms page and an I AGREE button being tapped + hook YOU TAPPED "I AGREE" / WHAT DID YOU AGREE TO?; DAY pill from 3 s.
// Mia, "PhotoPop", its 40 pages and the page-30 clause are made up. Sources: Wikipedia ToS;DR, Chrome Web Store + Firefox add-on listings.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, lineWords } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, screenCard, finger, walkPose, sit, longHair } from './core/reelkit.js';

const WX = (w, l) => lineWords(l).find((x) => x.w.replace(/[^a-z0-9]/gi, '').toLowerCase() === w).s;
const PINK = '#E5578A', GRADES = [['A', '#2E9E5B'], ['B', '#7BBF3A'], ['C', '#E8B51E'], ['D', '#EE7A24'], ['E', '#D62839']];
function statusBar(g, w) { T(g, '9:41', 30, 34, 20, INK, 800); for (let i = 0; i < 4; i++) { g.fillStyle = INK; g.fillRect(w - 110 + i * 14, 44 - i * 6, 9, 6 + i * 6); } T(g, '5G', w - 40, 34, 18, INK, 900); }
/** the app's terms screen: page p of 40, agree button pressed (tap), clause highlight (hl) on page 30, blur while scrolling */
function terms(g, w, h, page, tap = 0, hl = 0, blur = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); statusBar(g, w); g.fillStyle = PINK; g.fillRect(0, 62, w, 80); T(g, '📸 PhotoPop', 24, 102, 26, '#FFF', 900);
  T(g, 'Terms & Conditions', 24, 180, 28, INK, 900); T(g, `Page ${page} of 40`, 24, 218, 20, '#5B6577', 800);
  g.save(); g.globalAlpha = 1 - blur * 0.6; for (let i = 0; i < 9; i++) { const y = 262 + i * 34; if (page === 30 && i >= 3 && i <= 5) continue; g.fillStyle = '#C9CED8'; g.fillRect(24, y, w - 48 - (i % 3) * 40, 12); } g.restore();
  if (page === 30) { rr(g, 16, 352, w - 32, 106, 14, hl > 0 ? `rgba(214,40,57,${0.14 + 0.1 * hl})` : '#F4F6FA'); T(g, '30.4 We may share your photos', 30, 386, 20, hl > 0 ? RED : INK, 900); T(g, 'and personal data with partners.', 30, 420, 20, hl > 0 ? RED : INK, 900); }
  g.fillStyle = '#EEF1F6'; g.fillRect(w - 14, 240, 6, 330); g.fillStyle = PINK; g.fillRect(w - 14, 240 + 300 * (page - 1) / 39, 6, 30);
  rr(g, 24, 610, w - 48, 80, 40, tap > 0.5 ? '#C23E73' : PINK); T(g, 'I AGREE', w / 2, 650, 30, '#FFF', 900, 'center'); if (tap > 0) finger(g, w / 2 + 40, 650, tap);
}
/** a browser with the ToS;DR icon in the toolbar; mode 0 = page + icon, 1 = grade scale, 2 = points popup */
function browser(g, w, h, mode, k = 1, aHi = 0, eHi = 0, rows = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 70); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 26, 35, 9, 0, 7); g.fill(); });
  rr(g, 120, 16, 580, 38, 19, '#FFFFFF'); T(g, '🔒 photopop.example/terms', 140, 36, 20, '#3D4658', 700);
  const gx = 770, pulse = 1 + (mode === 0 ? 0.12 * Math.abs(Math.sin(k * 9)) : 0); g.save(); g.translate(gx, 35); g.scale(pulse, pulse); rr(g, -26, -22, 52, 44, 10, '#D62839'); T(g, 'E', 0, 2, 28, '#FFF', 900, 'center'); g.restore();
  T(g, 'ToS;DR', 805, 36, 14, '#3D4658', 900);
  if (mode === 0) { T(g, '📸 PhotoPop · Terms & Conditions', 40, 130, 30, INK, 900); for (let i = 0; i < 8; i++) { g.fillStyle = '#D5DAE2'; g.fillRect(40, 190 + i * 40, 760 - (i % 3) * 90, 14); }
    g.save(); g.globalAlpha = clamp(k * 2); rr(g, 520, 84, 340, 56, 14, 'rgba(31,42,68,0.92)'); T(g, '⬆ free browser extension', 690, 112, 22, '#FFF', 800, 'center'); g.restore(); }
  if (mode === 1) { T(g, 'Terms of Service; Didn\'t Read', w / 2, 140, 34, INK, 900, 'center'); T(g, 'Grades a site\'s terms and privacy policy', w / 2, 188, 22, '#5B6577', 700, 'center');
    GRADES.forEach(([l, c], i) => { const x = 130 + i * 155, hi = (i === 0 ? aHi : 0) + (i === 4 ? eHi : 0), s = 1 + 0.25 * hi; g.save(); g.translate(x, 330); g.scale(s, s); rr(g, -60, -60, 120, 120, 22, c); T(g, l, 0, 4, 70, '#FFF', 900, 'center'); g.restore(); });
    g.save(); g.globalAlpha = clamp(aHi * 2); T(g, 'BEST', 130, 460, 28, GREEN, 900, 'center'); g.restore(); g.save(); g.globalAlpha = clamp(eHi * 2); T(g, 'WORST', 750, 460, 28, RED, 900, 'center'); g.restore(); }
  if (mode === 2) { for (let i = 0; i < 8; i++) { g.fillStyle = '#E6E9EF'; g.fillRect(40, 130 + i * 40, 300 - (i % 3) * 60, 14); }
    g.save(); g.shadowColor = 'rgba(0,0,0,0.25)'; g.shadowBlur = 24; rr(g, 360, 76, 500, 470, 18, '#FFFFFF'); g.restore(); rr(g, 380, 94, 60, 60, 12, RED); T(g, 'E', 410, 126, 36, '#FFF', 900, 'center'); T(g, 'PhotoPop: Class E', 456, 116, 24, INK, 900); T(g, 'the key points, in plain English', 456, 142, 16, '#5B6577', 700);
    [['✕', 'Shares your photos and data', 'with partners', RED], ['✕', 'Keeps your data after you', 'delete your account', RED], ['✓', 'You can delete your', 'account', GREEN]].forEach(([m, a, b, c], i) => { const y = 180 + i * 112; g.save(); g.globalAlpha = clamp(rows * 3 - i); rr(g, 380, y, 460, 96, 14, c === RED ? '#FDECEE' : '#E8F6EE'); T(g, m, 412, y + 48, 34, c, 900, 'center'); T(g, a, 446, y + 34, 21, INK, 900); T(g, b, 446, y + 64, 21, INK, 900); g.restore(); }); }
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('DAY 27/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const look = { skin: '#D9A882', shirt: '#4FA3C7', pants: '#2F3A55', hair: '#2A1A10', iris: '#3A2618' };
  const R = CY.studyRoom(E), mia = new Human(look); R.scene.add(mia.group); longHair(mia, look.hair);
  const HF = CY.houseFront(E, { doorNum: '27' }), mia2 = new Human(look); HF.scene.add(mia2.group); longHair(mia2, look.hair);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (o = {}) => { mia.group.position.set(0.3, 0, -0.2); mia.group.rotation.set(0, Math.PI, 0); sit(mia, o); };
  const face = (lt, d, o = {}) => { seat({ head: [10, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.8, 1.49, -1.36), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65); };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  const over = (lt, d) => { seat({ shL: [48, 0, 8], shR: [48, 0, 8], elL: 70, elR: 70, head: [14, 0, 0] }); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.75, 1.5, 0.05), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.92, -1.0); room(1.4, { aperture: 0.004 }); };
  R.laptop.draw((g, w, h) => browser(g, w, h, 0, 1));

  // 0 · You tapped "I agree". Do you know what you just agreed to?
  { const st = cut(0), ag = WX('agree', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: bright room soft; big phone: PhotoPop Terms page 1 of 40, finger taps I AGREE on "agree"; hook YOU TAPPED "I AGREE" / WHAT DID YOU AGREE TO?', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 950 - lt * 8, 0.96, (g, w, h) => terms(g, w, h, 1, seg(lt, ag - 0.4, ag))); hookCard('YOU TAPPED "I AGREE"', 'WHAT DID YOU AGREE TO?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + ag, 'tock', { gain: 0.35 }); }

  // 1 · Mia downloads a free photo app. Forty pages of terms.
  { const st = cut(1), fo = WX('forty', 1) - st;
    add({ id: 'S02', at: st, note: 'bright room: Mia at her desk with her phone; pill FREE PHOTO APP; on "Forty" big phone: Terms page 1 of 40, pill 40 PAGES OF TERMS', draw(lt, d, t) {
      if (lt < fo - 0.15) { face(lt, fo, { shR: [60, 0, 14], elR: 95, head: [18, -8, 0] }); pill('FREE PHOTO APP', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 66); }
      else { blurRoom(t); phone2d(540, 980 - (lt - fo) * 6, 1.08, (g, w, h) => terms(g, w, h, 1)); pill('40 PAGES OF TERMS', 540, 340, eob(seg(lt, fo - 0.15, fo + 0.15)), INK, YEL, 64); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + fo - 0.15, 'whoosh', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.4 }); }

  // 2 · She scrolls straight to the button.
  { const st = cut(2), bu = WX('button', 2) - st;
    add({ id: 'S03', at: st, note: 'phone: pages fly 1→40 (scrollbar races down, text fades), finger taps I AGREE on "button"; pill SCROLL, SCROLL… TAP', draw(lt, d, t) {
      blurRoom(t + 2); const p = Math.max(1, Math.round(lerp(1, 40, eio(seg(lt, 0.1, bu - 0.2)))));
      phone2d(540, 960, 1.08, (g, w, h) => terms(g, w, h, p, seg(lt, bu - 0.3, bu + 0.1), 0, p > 1 && p < 40 ? 1 : 0)); pill('SCROLL, SCROLL… TAP', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 62);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 0.2, 'zip', { gain: 0.35 }); cue(st + bu, 'tock', { gain: 0.4 }); }

  // 3 · But buried on page thirty: the app can share her photos and data with partners.
  { const st = cut(3), pg = WX('page', 3) - st, sh = WX('share', 3) - st;
    add({ id: 'S04', at: st, note: 'phone on page 30 of 40: clause 30.4 "We may share your photos and personal data with partners." turns red on "share"; pill HIDDEN ON PAGE 30; stamp YOUR PHOTOS + DATA', draw(lt, d, t) {
      blurRoom(t + 4); phone2d(540, 960, 1.08, (g, w, h) => terms(g, w, h, 30, 0, seg(lt, sh - 0.2, sh + 0.2)));
      pill('HIDDEN ON PAGE 30', 540, 340, eob(seg(lt, pg - 0.2, pg + 0.1)), '#FFFFFF', RED, 64); stamp('YOUR PHOTOS + DATA', 540, 1260, seg(lt, sh + 0.3, sh + 0.7), 62, RED);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + pg, 'pop', { gain: 0.4 }); cue(st + sh + 0.3, 'tock', { gain: 0.45 }); }

  // 4 · Let a free tool read it for you: Terms of Service; Didn't Read.
  { const st = cut(4), te = WX('terms', 4) - st;
    add({ id: 'S05', at: st, note: 'over the shoulder: Mia at her laptop; pill A FREE TOOL READS IT (green); on "Terms" the browser card: toolbar icon ToS;DR, tip "free browser extension"; pill TERMS OF SERVICE; DIDN\'T READ', draw(lt, d, t) {
      if (lt < te - 0.2) { over(lt, te); pill('A FREE TOOL READS IT', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', GREEN, 62); }
      else { blurRoom(t + 6); screenCard((g, w, h) => browser(g, w, h, 0, seg(lt, te - 0.2, te + 0.8)), seg(lt, te - 0.2, te + 0.1), 960); pill('TERMS OF SERVICE; DIDN\'T READ', 540, 380, eob(seg(lt, te - 0.2, te + 0.1)), '#FFFFFF', GREEN, 50); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + te - 0.2, 'whoosh', { gain: 0.4 }); cue(st + te + 0.2, 'sparkle', { gain: 0.35 }); }

  // 5 · Add its browser extension, and sites get a grade, from A, the best, to E, the worst.
  { const st = cut(5), gr = WX('grade', 5) - st, a = WX('a', 5) - st, e = WX('e', 5) - st;
    add({ id: 'S06', at: st, note: 'browser card: pill ADD THE BROWSER EXTENSION; on "grade" ToS;DR scale A B C D E (green→red); A grows + BEST on "A", E grows + WORST on "E"; pill EVERY SITE GETS A GRADE', draw(lt, d, t) {
      blurRoom(t + 8); screenCard((g, w, h) => lt < gr - 0.2 ? browser(g, w, h, 0, 1) : browser(g, w, h, 1, 1, seg(lt, a - 0.15, a + 0.2) * (1 - seg(lt, e - 0.3, e - 0.1)), seg(lt, e - 0.15, e + 0.2)), 1, 960);
      pill(lt < gr - 0.2 ? 'ADD THE BROWSER EXTENSION' : 'EVERY SITE GETS A GRADE', 540, 380, 1, '#FFFFFF', DARK, 52);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + gr - 0.2, 'whoosh', { gain: 0.35 }); cue(st + a, 'pop', { gain: 0.4 }); cue(st + e, 'pop', { gain: 0.4 }); }

  // 6 · Tap the grade to see the bad points.
  { const st = cut(6), bd = WX('bad', 6) - st;
    add({ id: 'S07', at: st, note: 'browser card: popup from the red E icon "PhotoPop: Class E", rows ✕ shares photos and data, ✕ keeps data after you delete your account, ✓ you can delete your account; pill TAP THE GRADE, then THE BAD POINTS, IN PLAIN ENGLISH', draw(lt, d, t) {
      blurRoom(t + 10); screenCard((g, w, h) => browser(g, w, h, 2, 1, 0, 0, seg(lt, 0.2, bd + 0.6)), 1, 960); pill('TAP THE GRADE', 540, 380, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', DARK, 60);
      if (lt > bd - 0.2) pill('THE BAD POINTS, IN PLAIN ENGLISH', 540, 1340, eob(seg(lt, bd - 0.2, bd + 0.1)), INK, YEL, 44);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.25, 'tock', { gain: 0.35 }); cue(st + bd, 'pop', { gain: 0.35 }); }

  // 7 · Comment AGREE and I'll send you the link.
  { const st = cut(7), ky = WX('agree', 7) - st;
    add({ id: 'S08', at: st, note: 'room soft; COMMENT AGREE card ("I\'ll DM you the link")', draw(lt, d, t) { blurRoom(t + 12); commentCard('AGREE', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the link"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); }

  // 8 · That's Day twenty-seven. Tomorrow: a stolen laptop shouldn't mean stolen files. Follow for more.
  { const st = cut(8), dy = WX('day', 8) - st, tm = WX('tomorrow', 8) - st, fo = WX('follow', 8) - st;
    add({ id: 'S09', at: st, note: 'sunny street: Mia walks from her front door (27) towards us; pills DAY 27 ✓, TOMORROW: / STOLEN LAPTOP ≠ STOLEN FILES, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      mia2.group.rotation.set(0, 0, 0); mia2.group.position.set(0.1, 0, 0.6 + lt * 0.55); walkPose(mia2, lt * 5); cam.position.set(0.5, 1.6, 8.2 + lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) { pill('DAY 27 ✓', 540, 340, eob(seg(lt, dy - 0.1, dy + 0.2)), '#FFFFFF', GREEN, 70); if (lt > tm - 0.15) { pill('TOMORROW:', 540, 470, eob(seg(lt, tm - 0.15, tm + 0.1)), INK, YEL, 56); pill('STOLEN LAPTOP ≠ STOLEN FILES', 540, 580, eob(seg(lt, tm + 0.3, tm + 0.6)), '#FFFFFF', DARK, 50); } }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy, 'sparkle', { gain: 0.35 }); cue(st + tm, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
