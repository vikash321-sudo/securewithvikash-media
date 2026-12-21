// DAY 16/30 · YOUR PHOTOS SHOW WHERE YOU LIVE (photo location) : SecureWithVikash, Deep Dive 3D (sunny house front with a bike, bright study room).
// Frame 1 = the bike photo in an email to a stranger + WOULD YOU EMAIL THIS / PHOTO TO A STRANGER?; DAY 16/30 pill from 3 s.
// Sophie, the buyer and the address are a made-up example. The "photo" is a snapshot of the 3D scene itself.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, fitCard, screenCard, finger, longHair, walkPose, sit, screen, fit } from './core/reelkit.js';

let SNAP = null; // the bike photo (canvas), taken once from the 3D scene
const photo = (g, x, y, w, h, r = 16) => { g.save(); g.beginPath(); g.roundRect(x, y, w, h, r); g.clip(); if (SNAP) { const k = Math.max(w / SNAP.width, h / SNAP.height), sw = w / k, sh = h / k; g.drawImage(SNAP, (SNAP.width - sw) / 2, (SNAP.height - sh) / 2, sw, sh, x, y, w, h); } g.restore(); };
const pin = (g, x, y, s) => { if (s <= 0) return; g.save(); g.translate(x, y); g.scale(s, s); g.shadowColor = 'rgba(0,0,0,0.4)'; g.shadowBlur = 16; g.fillStyle = RED; g.beginPath(); g.arc(0, -62, 36, Math.PI * 0.86, Math.PI * 0.14); g.quadraticCurveTo(14, -24, 0, 0); g.quadraticCurveTo(-14, -24, -33.5, -47); g.fill(); g.shadowBlur = 0; g.fillStyle = '#FFF'; g.beginPath(); g.arc(0, -62, 14, 0, 7); g.fill(); g.restore(); };
const toggle = (g, x, y, k) => { rr(g, x, y, 84, 42, 21, k > 0.5 ? GREEN : '#C3CBD8'); g.fillStyle = '#FFF'; g.beginPath(); g.arc(lerp(x + 22, x + 62, eio(clamp(k))), y + 21, 17, 0, 7); g.fill(); };
/** email compose with the photo attached; tap = finger on Send */
function email(g, w, h, tap = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, 'New email', 24, 84, 26, INK, 900); rr(g, w - 104, 60, 84, 46, 23, '#1D70B8'); T(g, 'Send', w - 62, 84, 20, '#FFF', 900, 'center');
  g.fillStyle = '#E3E7EE'; g.fillRect(0, 124, w, 2); g.fillRect(0, 180, w, 2); T(g, 'To:', 24, 153, 20, '#8A93A3', 700); T(g, 'bikebuyer77@…', 64, 153, 20, INK, 800); T(g, 'Hi! Here\'s the bike photo 🙂', 24, 214, 20, INK, 700);
  photo(g, 24, 246, w - 48, 400); T(g, '📎 bike.jpg', 24, 680, 20, '#5B6577', 800); if (tap > 0) finger(g, w - 62, 84, tap);
}
/** marketplace chat: k1 buyer asks, k2 asks for the email */
function chat(g, w, h, k1, k2) {
  g.fillStyle = '#EEF1F6'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, 190); T(g, 'Buyer', 24, 82, 26, INK, 900); photo(g, 24, 110, 66, 66, 10); T(g, 'Red city bike', 104, 130, 20, INK, 800); T(g, '£120', 104, 160, 20, GREEN, 900);
  const b = (y, ls, k, me) => { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); rr(g, me ? 90 : 14, y, 256, 26 + ls.length * 34, 16, me ? '#1D70B8' : '#FFFFFF'); ls.forEach((s, i) => T(g, s, me ? 108 : 32, y + 30 + i * 34, 23, me ? '#FFF' : INK, 700)); g.restore(); };
  b(220, ['Hi, is the bike', 'still for sale?'], 1, 0); b(334, ['Yes it is! 🚲'], 1, 1); b(416, ['Great! Can you', 'EMAIL me a', 'photo of it?'], k2, 0);
}
/** iPhone share: st 0 photo (tap share), 1 sheet (tap Options), 2 options (Location toggle) */
function iphone(g, w, h, st, tap, off) {
  if (st === 0) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, 'Photos', w / 2, 84, 22, INK, 900, 'center'); photo(g, 0, 124, w, 480, 0); rr(g, 22, 630, 74, 74, 20, '#E8F1FC'); g.strokeStyle = '#0A7AFF'; g.lineWidth = 5; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(48, 660); g.lineTo(42, 660); g.lineTo(42, 688); g.lineTo(76, 688); g.lineTo(76, 660); g.lineTo(70, 660); g.moveTo(59, 676); g.lineTo(59, 644); g.moveTo(50, 653); g.lineTo(59, 644); g.lineTo(68, 653); g.stroke(); T(g, 'Share', 112, 668, 22, '#0A7AFF', 900); if (tap > 0) finger(g, 59, 667, tap); return; }
  g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, h);
  if (st === 1) { T(g, '1 Photo Selected', 24, 90, 21, INK, 900); rr(g, 24, 112, 120, 44, 22, '#DCE9FB'); T(g, 'Options ›', 84, 135, 20, '#0A7AFF', 900, 'center'); photo(g, 24, 184, w - 48, 300); ['✉️', '💬', '📁', '⬇️'].forEach((e, i) => { rr(g, 22 + i * 82, 520, 70, 70, 18, '#FFF'); T(g, e, 57 + i * 82, 556, 34, INK, 700, 'center'); }); ['Mail', 'Messages', 'Files', 'Save'].forEach((s, i) => T(g, s, 57 + i * 82, 610, 14, '#5B6577', 700, 'center')); if (tap > 0) finger(g, 84, 135, tap); return; }
  T(g, 'Options', w / 2, 90, 24, INK, 900, 'center'); T(g, 'INCLUDE', 32, 166, 16, '#8A93A3', 800); rr(g, 16, 186, w - 32, 96, 18, '#FFF'); T(g, '📍 Location', 34, 234, 24, INK, 900); toggle(g, 244, 213, 1 - off); if (off > 0 && off < 1) finger(g, 286, 234, off);
  if (off > 0.6) { rr(g, 16, 310, w - 32, 92, 18, '#E3F6EA'); T(g, '✓ Location Not Included', w / 2, 356, 21, GREEN, 900, 'center'); }
}
/** Android camera settings; k = location tags switch off */
function android(g, w, h, k) {
  g.fillStyle = '#FAFAFC'; g.fillRect(0, 0, w, h); T(g, '⚙️ Camera settings', 24, 90, 25, INK, 900);
  [['Grid lines', 1], ['Shutter sound', 1]].forEach(([s, v], i) => { rr(g, 16, 140 + i * 100, w - 32, 84, 18, '#FFF'); T(g, s, 34, 182 + i * 100, 22, INK, 700); toggle(g, 244, 161 + i * 100, v); });
  rr(g, 16, 344, w - 32, 130, 18, k > 0.5 ? '#E3F6EA' : '#FDECEC'); T(g, '📍 Location tags', 34, 392, 22, INK, 900); T(g, 'Pixel: "Save location"', 34, 430, 16, '#5B6577', 700); toggle(g, 244, 371, 1 - k); if (k > 0 && k < 1) finger(g, 286, 392, k);
  if (k > 0.8) { T(g, 'New photos won\'t save', w / 2, 540, 21, GREEN, 900, 'center'); T(g, 'where you took them ✓', w / 2, 570, 21, GREEN, 900, 'center'); }
}
/** the photo turns into cyan "x-ray" glass from top to bottom (k), showing the hidden data */
function xrayPhoto(k, gps) {
  const x = 150, y = 560, w = 780, h = 760; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 40; rr(ctx, x - 18, y - 18, w + 36, h + 36, 34, '#FFFFFF'); ctx.shadowBlur = 0; photo(ctx, x, y, w, h, 22);
  const yy = h * eio(clamp(k)); ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.clip(); ctx.fillStyle = 'rgba(8,52,74,0.86)'; ctx.fillRect(x, y, w, yy);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, yy); ctx.clip(); ctx.strokeStyle = 'rgba(79,209,232,0.22)'; ctx.lineWidth = 2; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(x, y + i * 52); ctx.lineTo(x + w, y + i * 52); ctx.moveTo(x + i * 52, y); ctx.lineTo(x + i * 52, y + h); ctx.stroke(); }
  T(ctx, 'HIDDEN INSIDE bike.jpg', 540, y + 76, 46, '#4FD1E8', 900, 'center'); T(ctx, 'Camera    Phone, back camera', x + 60, y + 180, 36, '#BFEFF8', 700); T(ctx, 'Date        19 Dec, 10:42', x + 60, y + 250, 36, '#BFEFF8', 700);
  if (gps > 0) { ctx.globalAlpha = clamp(gps * 3); rr(ctx, x + 40, y + 320, w - 80, 360, 26, 'rgba(214,40,57,0.95)'); T(ctx, 'GPS LOCATION', 540, y + 400, 52, '#FFF', 900, 'center'); T(ctx, '51.5••••,  -0.1••••', 540, y + 490, 56, YEL, 900, 'center'); T(ctx, '12 Maple Road', 540, y + 590, 58, '#FFF', 900, 'center'); }
  ctx.restore(); if (k > 0 && k < 1) { ctx.fillStyle = '#8FF1FF'; ctx.shadowColor = '#4FD1E8'; ctx.shadowBlur = 40; ctx.fillRect(x, y + yy - 5, w, 10); } ctx.restore();
}
/** two photos side by side: left = hidden on Facebook + Instagram, right = email keeps the pin */
function compare(a, b) {
  const card = (x, k, title, t2, ok, mark) => { if (k <= 0) return; ctx.save(); const y = lerp(700, 600, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 36; rr(ctx, x, y, 460, 720, 40, '#FFFFFF'); ctx.shadowBlur = 0; T(ctx, title, x + 230, y + 66, fit(title, 44, 410), INK, 900, 'center'); if (t2) T(ctx, t2, x + 230, y + 116, 44, INK, 900, 'center');
    photo(ctx, x + 30, y + 160, 400, 380, 20); if (!ok) pin(ctx, x + 230, y + 400, 2.1 * eob(clamp(mark))); const c = ok ? GREEN : RED; if (mark > 0) { rr(ctx, x + 30, y + 570, 400, 116, 30, c); T(ctx, ok ? 'LOCATION' : 'LOCATION', x + 230, y + 606, 38, '#FFF', 900, 'center'); T(ctx, ok ? 'HIDDEN ✓' : 'STILL INSIDE ✗', x + 230, y + 652, 38, '#FFF', 900, 'center'); } ctx.restore(); };
  card(60, a, 'FACEBOOK', 'INSTAGRAM', true, a > 0.6 ? (a - 0.6) * 3 : 0); card(560, b, 'EMAIL', '✉️', false, b > 0.4 ? (b - 0.4) * 2 : 0);
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; snap(); f(lt, d, t); if (t >= 3) seriesPill('DAY 16/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const look = { skin: '#F0C6A4', shirt: '#E08A3C', pants: '#34507A', hair: '#8C4A24', iris: '#3A5A2E' };
  const HF = CY.houseFront(E), so = new Human(look); HF.scene.add(so.group); longHair(so, look.hair);
  const bike = CY.bicycle('#D9483B'); bike.position.set(-0.15, 0.0, 0.35); bike.rotation.y = 0.12; HF.scene.add(bike);
  const PH = CY.phone3d(); so.arm.R.el.add(PH.group); PH.group.position.set(0, -0.37, 0.05); PH.group.rotation.set(-1.45, 0, 0);
  const R = CY.studyRoom(E), LT = R.laptop, em = new Human(look); R.scene.add(em.group); longHair(em, look.hair);
  function snap() { if (SNAP) return; so.group.visible = false; cam.position.set(0.5, 1.35, 5.2); cam.lookAt(-0.05, 1.0, 0); E.render(HF.scene, cam, { ...OUT, focus: 5, aperture: 0.0005, vignette: 0.1 }); const G = document.getElementById('gl'), c = document.createElement('canvas'); c.width = 720; c.height = 720; const s = G.width; c.getContext('2d').drawImage(G, 0, (G.height - s) / 2, s, s, 0, 0, 720, 720); SNAP = c; so.group.visible = true; }
  const blurRoom = (t) => { em.group.position.set(0.3, 0, -0.2); em.group.rotation.set(0, Math.PI, 0); sit(em, { head: [16, 0, 0] }); const a = Math.sin(t * 0.25) * 0.12; cam.position.set(1.7 + a, 1.5, -1.25 + a); cam.lookAt(0.28, 1.25, -0.2); E.render(R.scene, cam, { ...IN, focus: 6, aperture: 0.01, maxblur: 0.016 }); BL(); };
  const shoot = () => { so.group.position.set(0.55, 0, 2.3); so.group.rotation.set(0, Math.PI + 0.25, 0); so.pose({ shL: [58, 0, -10], shR: [58, 0, -10], elL: 52, elR: 52, head: [10, 0, 0], spine: [2, 0, 0] }); so.hips.position.y = 0.93; PH.draw((g, w, h) => { g.fillStyle = '#111'; g.fillRect(0, 0, w, h); photo(g, 0, 130, w, 460, 0); g.fillStyle = '#FFF'; g.beginPath(); g.arc(w / 2, 660, 36, 0, 7); g.fill(); }); };
  const door = (lt, d, a, b, la, lb) => { cam.position.copy(lerpV(a, b, eio(clamp(lt / d)))); cam.lookAt(lerpV(la, lb, eio(clamp(lt / d)))); E.render(HF.scene, cam, { ...OUT, focus: cam.position.distanceTo(V3(0, 1, 0.3)), aperture: 0.0012 }); BL(); };

  // 0 · Would you email this photo to a stranger?
  { const st = cut(0), sg = Wd('stranger', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: sunny house front with Sophie\'s red bike; big phone: an email "To: bikebuyer77" with the bike photo; hook WOULD YOU EMAIL THIS / PHOTO TO A STRANGER?; finger hovers over Send on "stranger"', draw(lt, d, t) {
      shoot(); so.group.visible = false; door(lt, d, V3(0.4, 1.5, 6.6), V3(0.2, 1.45, 6.0), V3(0, 1.2, 0), V3(0, 1.2, 0)); so.group.visible = true;
      phone2d(540, 1000 - lt * 8, 1.1, (g, w, h) => email(g, w, h, seg(lt, sg - 0.1, sg + 0.6) * 0.6)); hookCard('WOULD YOU EMAIL THIS PHOTO', 'TO A STRANGER?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + sg, 'tock', { gain: 0.35 }); }

  // 1 · Sophie's selling her bike. The buyer asks her to email a photo.
  { const st = cut(1), by = Wd('buyer', 1) - st, eml = Wd('email', 1) - st;
    add({ id: 'S02', at: st, note: 'Sophie from behind, photographing her bike by her front door (flash on the shot); on "buyer" big phone: marketplace chat, buyer "Can you EMAIL me a photo of it?"', draw(lt, d, t) {
      shoot();
      if (lt < by - 0.1) { door(lt, by, V3(3.9, 1.75, 4.6), V3(3.5, 1.65, 4.3), V3(0.45, 1.05, 1.55), V3(0.45, 1.05, 1.55)); const f = seg(lt, 0.75, 0.82) * (1 - seg(lt, 0.82, 1.1)); if (f > 0) { ctx.fillStyle = `rgba(255,255,255,${0.55 * f})`; ctx.fillRect(0, 0, 1080, 1920); } pill('SOPHIE SELLS HER BIKE', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 56); }
      else { door(lt - by, d - by, V3(2.2, 1.6, 4.4), V3(2.0, 1.6, 4.2), V3(0.4, 1.3, 1), V3(0.4, 1.3, 1)); phone2d(540, 900, 1.12, (g, w, h) => chat(g, w, h, 1, seg(lt, eml - 0.35, eml))); pill('THE BUYER ASKS…', 540, 330, eob(seg(lt, by - 0.1, by + 0.2)), '#FFFFFF', DARK, 56); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.75, 'tock', { gain: 0.4 }); cue(st + by - 0.1, 'whoosh', { gain: 0.35 }); cue(st + eml - 0.3, 'pop', { gain: 0.4 }); }

  // 2 · But hidden inside that photo is the exact spot where it was taken. Her front door.
  { const st = cut(2), hi = Wd('hidden', 2) - st, ex = Wd('exact', 2) - st, tk = Wd('taken', 2) - st, hr = Wd('her', 2) - st, dr = Wd('door', 2) - st;
    add({ id: 'S03', at: st, note: 'the photo big on screen; on "hidden" a cyan scan line turns it into x-ray glass showing HIDDEN INSIDE bike.jpg; on "exact spot" a red GPS LOCATION block, 12 Maple Road; on "Her front door" cut to the real door number 12 with a big red map pin dropping on it', draw(lt, d, t) {
      if (lt < hr - 0.1) { blurRoom(t); const z = 1 + lt * 0.012; ctx.save(); ctx.translate(540, 940); ctx.scale(z, z); ctx.translate(-540, -940); xrayPhoto(seg(lt, hi - 0.1, hi + 0.9), seg(lt, ex - 0.15, ex + 0.2)); ctx.restore(); pill(lt < ex - 0.15 ? 'LOOK INSIDE THE PHOTO' : 'THE EXACT SPOT', 540, 400, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', lt < ex - 0.15 ? DARK : RED, 58); }
      else { so.group.visible = false; door(lt - hr, d - hr, V3(0.9, 1.7, 7.4), V3(0.8, 1.68, 6.9), V3(0.25, 1.5, -0.8), V3(0.25, 1.55, -0.8)); so.group.visible = true; const p = screen(V3(0, 1.75, -0.8), cam), k = seg(lt, hr + 0.05, dr + 0.05); pin(ctx, p[0], lerp(p[1] - 500, p[1], eo(k)), 3.2); pill('HER FRONT DOOR', 540, 330, eob(seg(lt, dr - 0.2, dr + 0.1)), '#FFFFFF', RED, 72); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + hi, 'zip', { gain: 0.35 }); cue(st + ex - 0.1, 'pop', { gain: 0.45 }); cue(st + hr - 0.1, 'whoosh', { gain: 0.4 }); cue(st + dr, 'pop', { gain: 0.45 }); }

  // 3 · Facebook and Instagram hide that from other people. Email usually doesn't.
  { const st = cut(3), hd = Wd('hide', 3) - st, eml = Wd('email', 3) - st;
    add({ id: 'S04', at: st, note: 'two cards: FACEBOOK / INSTAGRAM with the bike photo, LOCATION HIDDEN ✓ green; on "Email" the EMAIL card with a red pin on the photo, LOCATION STILL INSIDE ✗', draw(lt, d, t) {
      blurRoom(t + 3); compare(seg(lt, 0.05, hd + 0.2), seg(lt, eml - 0.2, eml + 0.7)); pill('WHO CAN SEE THE LOCATION?', 540, 400, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 54);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + hd - 0.3, 'sparkle', { gain: 0.35 }); cue(st + eml + 0.2, 'pop', { gain: 0.45 }); }

  // 4 · The fix. On iPhone, tap Share, then Options, and switch off Location.
  { const st = cut(4), fx = Wd('fix', 4) - st, ip = Wd('iphone', 4) - st, sh = Wd('share', 4) - st, op = Wd('options', 4) - st, lo = Wd('location', 4) - st;
    add({ id: 'S05', at: st, note: 'big phone: photo in Photos, Share tapped on "Share"; share sheet, Options tapped on "Options"; Location toggle slides off on "Location", ✓ Location Not Included; pills THE FIX / 1. TAP SHARE / 2. TAP OPTIONS / 3. LOCATION: OFF', draw(lt, d, t) {
      blurRoom(t + 5); const s = lt < sh + 0.45 ? 0 : lt < op + 0.45 ? 1 : 2;
      phone2d(540, 900, 1.12, (g, w, h) => iphone(g, w, h, s, s === 0 ? seg(lt, sh, sh + 0.35) : seg(lt, op, op + 0.35), seg(lt, lo, lo + 0.45)));
      pill(lt < ip - 0.1 ? 'THE FIX' : lt < sh - 0.1 ? 'ON iPHONE' : s === 0 ? '1. TAP SHARE' : s === 1 ? '2. TAP OPTIONS' : '3. LOCATION: OFF', 540, 330, eob(seg(lt, fx - 0.1, fx + 0.2)), '#FFFFFF', GREEN, 58);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + sh, 'pop', { gain: 0.4 }); cue(st + op, 'pop', { gain: 0.4 }); cue(st + lo + 0.35, 'sparkle', { gain: 0.4 }); }

  // 5 · On Android, open your camera settings, and turn off location tags.
  { const st = cut(5), cm = Wd('camera', 5) - st, lo = Wd('location', 5) - st;
    add({ id: 'S06', at: st, note: 'big phone: Android Camera settings, "Location tags" (Pixel: Save location) switches off on "location tags"; New photos won\'t save where you took them ✓', draw(lt, d, t) {
      blurRoom(t + 9); phone2d(540, 900, 1.12, (g, w, h) => android(g, w, h, seg(lt, lo, lo + 0.45))); pill(lt < cm - 0.1 ? 'ON ANDROID' : lt < lo ? '1. CAMERA SETTINGS' : '2. LOCATION TAGS: OFF', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', GREEN, 56);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + cm, 'pop', { gain: 0.35 }); cue(st + lo + 0.35, 'sparkle', { gain: 0.4 }); }

  // 6 · Comment PHOTO
  { const st = cut(6), ky = Wd('photo', 6) - st;
    add({ id: 'S07', at: st, note: 'Sophie at her desk (blurred); COMMENT PHOTO card ("I\'ll DM you the steps")', draw(lt, d, t) { blurRoom(t + 12); commentCard('PHOTO', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the steps"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 5; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.3 }); }

  // 7 · That's Day sixteen. Tomorrow: find a lost phone, or wipe it. Follow for more.
  { const st = cut(7), tm = Wd('tomorrow', 7) - st, fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'sunny street: Sophie walks toward us, bike by the door; DAY 16: DONE ✓, then TOMORROW · DAY 17 / LOST YOUR PHONE? / FIND IT OR WIPE IT, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      so.group.position.set(0.35, 0, 1.1 + lt * 0.42); so.group.rotation.set(0, 0, 0); walkPose(so, lt * 5); PH.group.visible = false; cam.position.set(0.45 + lt * 0.03, 1.6, 8.6 + lt * 0.2); cam.lookAt(0.1, 1.55, 0); E.render(HF.scene, cam, { ...OUT, focus: 6.6, aperture: 0.0012 }); BL(); PH.group.visible = true;
      if (lt < tm - 0.1) pill('DAY 16: DONE ✓', 540, 420, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', GREEN, 78);
      else if (lt < fo - 0.1) { fitCard('LOST YOUR PHONE?', 'FIND IT OR WIPE IT', seg(lt, tm - 0.1, tm + 0.25), RED, 560); pill('TOMORROW · DAY 17', 540, 310, eob(seg(lt, tm - 0.1, tm + 0.2)), YEL, DARK, 52); }
      else { pill('FOLLOW', 540, 420, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 560, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + tm, 'pop', { gain: 0.45 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
