// SCAM ALERT · THE FAKE HOTEL BOOKING MESSAGE (UK) : SecureWithVikash, Deep Dive 3D (bright kitchen).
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
const APP = '#003B95', APP2 = '#006CE4';

function hookCard(l1, l2, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 4); const s = lerp(0.9, 1, eob(clamp(k * 2))); ctx.translate(540, 370); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(12,14,20,0.86)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-460, -130, 920, 260, 48); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 0, -48, 84, '#FFFFFF', 900, 'center'); T(ctx, l2, 0, 52, 84, YEL, 900, 'center'); ctx.restore();
}

// ── phone screens (360 x 740) ──
/** the in-app message from "the hotel". hl = highlight of real details (0-1), tap = thumb tap (0-1), cross = red ✗ over the link */
function chat(g, w, h, k = 1, hl = 0, tap = 0, cross = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = APP; g.fillRect(0, 0, w, 130);
  T(g, 'Messages', w / 2, 52, 18, '#BFD3FF', 800, 'center'); T(g, '🏨 Hotel Riverside', w / 2, 92, 24, '#FFFFFF', 900, 'center');
  g.fillStyle = '#EEF3FB'; g.fillRect(0, 130, w, 92);
  const det = [['Emma Clarke', 20, 158], ['19–21 Dec · 2 nights', 20, 186], ['Booking no. 4821 093 117', 20, 212]];
  det.forEach(([s, x, y], i) => { const kk = clamp(hl * 3 - i); if (kk > 0) { g.fillStyle = `rgba(255,212,59,${0.85 * kk})`; g.font = '800 17px Inter'; g.fillRect(x - 4, y - 13, g.measureText(s).width + 8, 26); } T(g, s, x, y, 17, INK, 800); });
  if (k <= 0) return; const y = lerp(760, 250, eo(clamp(k * 2))); g.save(); g.globalAlpha = clamp(k * 3);
  g.fillStyle = '#F1F2F5'; g.beginPath(); g.roundRect(14, y, 320, 330, 22); g.fill();
  ['Hi Emma, your card was', 'declined. Please confirm', 'your card within 12 hours', 'or your booking will be', 'CANCELLED.'].forEach((s, i) => T(g, s, 30, y + 34 + i * 32, 18, i === 4 ? RED : INK, i === 4 ? 900 : 600));
  if (tap) { g.fillStyle = '#FFE08A'; g.fillRect(26, y + 214, 296, 36); }
  T(g, 'secure-booking-confirm.***', 30, y + 232, 17, '#1A5FD0', 800);
  T(g, '12:04 · Hotel Riverside', 30, y + 300, 14, '#8A93A3', 700);
  if (tap) { g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.arc(150, y + 232, 34 * tap, 0, 7); g.fill(); }
  if (cross > 0) { g.strokeStyle = RED; g.lineWidth = 12; g.lineCap = 'round'; const c = clamp(cross * 2); g.beginPath(); g.moveTo(60, y + 120); g.lineTo(lerp(60, 290, c), lerp(y + 120, y + 300, c)); g.stroke();
    if (cross > 0.5) { const c2 = clamp(cross * 2 - 1); g.beginPath(); g.moveTo(290, y + 120); g.lineTo(lerp(290, 60, c2), lerp(y + 120, y + 300, c2)); g.stroke(); } }
  g.restore();
}
function topBar(g, w, url) { g.fillStyle = '#F1F3F7'; g.fillRect(0, 0, w, 70); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(14, 16, w - 28, 40, 20); g.fill(); T(g, '🔒 ' + url, w / 2, 37, 15, '#4A5468', 700, 'center'); }
/** the fake payment page; k = card fields typing in (0-1) */
function payPage(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); topBar(g, w, 'secure-booking-confirm.***');
  g.fillStyle = APP; g.fillRect(0, 70, w, 110); T(g, 'Confirm your booking', 24, 112, 22, '#FFFFFF', 900); T(g, 'Hotel Riverside · 19–21 Dec', 24, 148, 16, '#BFD3FF', 700);
  const f = [['Name on card', 'Emma Clarke'], ['Card number', '4921 •••• •••• 3307'], ['Expiry · CVV', '08/29 · •••']];
  f.forEach(([l, v], i) => { const y = 210 + i * 110, kk = clamp(k * 3 - i); T(g, l, 24, y, 16, '#5B6577', 800); g.strokeStyle = kk > 0 && kk < 1 ? APP2 : '#C3CBD8'; g.lineWidth = 3; g.beginPath(); g.roundRect(24, y + 16, w - 48, 56, 12); g.stroke(); T(g, v.slice(0, Math.ceil(v.length * kk)), 40, y + 45, 20, INK, 700); });
  g.fillStyle = APP2; g.beginPath(); g.roundRect(24, 560, w - 48, 64, 32); g.fill(); T(g, 'Confirm booking', w / 2, 593, 22, '#FFF', 900, 'center');
}
/** dialling the hotel on its own number */
function dial(g, w, h, k) {
  g.fillStyle = '#1C2230'; g.fillRect(0, 0, w, h); T(g, 'Calling…', w / 2, 150, 22, '#AEB6C4', 700, 'center'); T(g, 'Hotel Riverside', w / 2, 200, 30, '#FFFFFF', 900, 'center');
  T(g, 'number from the hotel\'s', w / 2, 250, 16, '#7CE0A3', 800, 'center'); T(g, 'own website', w / 2, 274, 16, '#7CE0A3', 800, 'center');
  const r = 60 + 14 * Math.sin(k * 20); g.fillStyle = 'rgba(46,158,91,0.25)'; g.beginPath(); g.arc(w / 2, 430, r + 20, 0, 7); g.fill(); g.fillStyle = GREEN; g.beginPath(); g.arc(w / 2, 430, 60, 0, 7); g.fill(); T(g, '📞', w / 2, 432, 50, '#FFF', 700, 'center');
  if (k > 0.55) { g.fillStyle = '#E8F7EE'; g.beginPath(); g.roundRect(20, 560, w - 40, 110, 20); g.fill(); T(g, '"No, we never', w / 2, 598, 22, GREEN, 900, 'center'); T(g, 'sent that."', w / 2, 634, 22, GREEN, 900, 'center'); }
}
function share(g, w, h, t) {
  g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); T(g, 'Send to…', 30, 120, 34, INK, 900);
  [['Mum', '#E87A8C'], ['Dad', '#3E7CC9'], ['Holiday group', '#F2B233'], ['Work group', '#5E9A50']].forEach(([n, c], i) => { const y = 190 + i * 115, k = seg(t, 0.3 + i * 0.25, 0.5 + i * 0.25); g.fillStyle = c; g.beginPath(); g.arc(70, y + 30, 36, 0, 7); g.fill(); T(g, n, 124, y + 30, 26, INK, 800);
    g.fillStyle = k > 0.5 ? GREEN : '#DDE2EA'; g.beginPath(); g.roundRect(250, y + 8, 84, 46, 23); g.fill(); T(g, k > 0.5 ? 'Sent' : 'Send', 292, y + 31, 20, k > 0.5 ? '#FFF' : INK, 800, 'center'); });
}
/** the scammer's laptop card: logged in as the hotel, guest list visible (x = position, k = 0-1) */
function hackedLaptop(cx, cy, k, sc = 1) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(cx, cy); ctx.scale(sc * lerp(0.92, 1, eob(clamp(k))), sc * lerp(0.92, 1, eob(clamp(k))));
  ctx.fillStyle = '#1E2229'; ctx.beginPath(); ctx.roundRect(-430, -270, 860, 500, 26); ctx.fill(); ctx.fillStyle = '#2A2E35'; ctx.beginPath(); ctx.roundRect(-480, 230, 960, 34, 12); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-410, -250, 820, 460); ctx.fillStyle = '#7A0E16'; ctx.fillRect(-410, -250, 820, 70);
  T(ctx, "⚠ SCAMMER · logged in as Hotel Riverside", -390, -215, 28, '#FFFFFF', 900);
  T(ctx, 'Guest list · arriving this week', -390, -145, 26, INK, 900);
  [['Emma Clarke', '19–21 Dec', '4821 093 117'], ['J. Patel', '19–22 Dec', '4821 551 204'], ['M. Evans', '20–23 Dec', '4821 870 663'], ['S. Okafor', '21–24 Dec', '4821 302 918']].forEach(([n, d, b], i) => { const y = -90 + i * 72;
    ctx.fillStyle = i === 0 ? 'rgba(255,212,59,0.6)' : i % 2 ? '#F6F7FA' : '#FFFFFF'; ctx.fillRect(-400, y - 30, 800, 64); T(ctx, n, -380, y, 26, INK, 800); T(ctx, d, -60, y, 24, '#5B6577', 700); T(ctx, b, 380, y, 24, '#5B6577', 700, 'right'); });
  ctx.restore();
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const K = SETS.kitchen(E);
  const emma = new Human({ skin: '#F0C2A0', shirt: '#C2456B', pants: '#2B3550', hair: '#8A4B26', iris: '#4A6A3A' }); K.scene.add(emma.group);
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); emma.arm.R.el.add(ph.group);
  const hold = (o = {}) => { emma.group.position.set(0.25, 0, -0.85); emma.group.rotation.set(0, 0, 0); emma.pose({ shR: [38, -32, 8], elR: 98, head: [30, -12, 0], spine: [6, -4, 0], ...o }); };
  const kit = (focus, x = {}) => { E.render(K.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.1, 0));
  const kBlur = (t, o = {}) => { hold(o); const a = 0.75 - t * 0.055, r = 2.3 - 0.25 * Math.sin(t * 0.7); cam.position.set(0.25 + Math.sin(a) * r, 1.5 + 0.12 * Math.sin(t * 0.5), -0.85 + Math.cos(a) * r); cam.lookAt(0.25, 1.2, -0.85); kit(6, { aperture: 0.01, maxblur: 0.016 }); };
  const kMed = (lt, d, o = {}) => { hold(o); const F = V3(0.25, 1.35, -0.85); cam.position.copy(lerpV(V3(1.3, 1.6, 2.3), V3(1.0, 1.55, 1.75), eio(lt / d))); cam.lookAt(F.x, F.y - 0.1, F.z); kit(cam.position.distanceTo(F)); };
  const kFace = (lt, d, o = {}, near = 0) => { hold(o); const Hh = headW(emma); cam.position.copy(lerpV(V3(1.0, 1.42, 0.75), V3(0.85, 1.4, 0.45 - near), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.18, Hh.z); kit(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const scr = (fn) => ph.draw(fn);

  // 0 · HOOK: frame 1 = "IS THIS MESSAGE REAL?" over the hotel message; at 2.1 s Emma in the kitchen reading it; CANCELLED pill
  { const st = cut(0), cn = Wd('cancelled', 0) - st, sw = 2.1;
    add({ id: 'S01', at: st, note: 'frame 1: hook card IS THIS MESSAGE REAL? + phone2d with the hotel message (confirm your card or booking cancelled); cut at 2.1 s to Emma reading it in the kitchen; pill "OR BOOKING CANCELLED" on "cancelled"', draw(lt, d, t) {
      scr((g, w, h) => chat(g, w, h, 1));
      if (lt < sw) { kBlur(t + 5); phone2d(540, lerp(1010, 990, lt / sw), 0.88, (g, w, h) => chat(g, w, h, seg(lt, 0, 0.35))); hookCard('IS THIS', 'MESSAGE REAL?', 1); }
      else { kMed(lt - sw, d - sw, { head: [30 + 3 * Math.sin(lt * 3), -12, 0] }); phone2d(760, 1000, 0.62, (g, w, h) => chat(g, w, h, 1));
        pill('⏱ "CONFIRM IN 12 HOURS"', 540, 330, eob(seg(lt, sw, sw + 0.3)), '#FF8A8A'); stamp('OR CANCELLED', 330, 1230, seg(lt, cn - 0.1, cn + 0.15), 70); }
    } });
    cue(st, 'pop', { gain: 0.6 }); cue(st + sw, 'whoosh', { gain: 0.45 }); cue(st + cn, 'tock', { gain: 0.7 }); }

  // 1 · It has Emma's real name, dates and booking number (the real details light up one by one)
  { const st = cut(1), nm = Wd('name', 1) - st, dt = Wd('dates', 1) - st, nb = Wd('number', 1) - st;
    add({ id: 'S02', at: st, note: 'big phone2d: her real name, dates and booking number highlight yellow on "name", "dates", "number"; pills REAL NAME / REAL DATES / REAL BOOKING NO.', draw(lt, d, t) {
      kBlur(t); const hl = lt < dt - 0.1 ? 0.33 * seg(lt, nm - 0.2, nm + 0.1) : lt < nb - 0.1 ? 0.33 + 0.33 * seg(lt, dt - 0.1, dt + 0.2) : 0.66 + 0.34 * seg(lt, nb - 0.1, nb + 0.2);
      phone2d(540, 990, lerp(1.06, 1.1, eio(lt / d)), (g, w, h) => chat(g, w, h, 1, hl));
      pill('REAL NAME ✓', 540, 290, eob(seg(lt, nm - 0.1, nm + 0.2)), '#FFD43B', 'rgba(12,14,20,0.8)', 44);
      pill('REAL DATES ✓', 540, 365, eob(seg(lt, dt - 0.1, dt + 0.2)), '#FFD43B', 'rgba(12,14,20,0.8)', 44);
      pill('REAL BOOKING NUMBER ✓', 540, 440, eob(seg(lt, nb - 0.1, nb + 0.2)), '#FFD43B', 'rgba(12,14,20,0.8)', 44);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + nm, 'pop', { gain: 0.45 }); cue(st + dt, 'pop', { gain: 0.45 }); cue(st + nb, 'pop', { gain: 0.45 }); }

  // 2 · It's inside the booking app, so she taps the link
  { const st = cut(2), tp = Wd('taps', 2) - st;
    add({ id: 'S03', at: st, note: 'close-up Emma, phone in hand; pill INSIDE THE BOOKING APP; on "taps" thumb taps the link (inset phone)', draw(lt, d, t) {
      const tap = seg(lt, tp - 0.1, tp + 0.25); scr((g, w, h) => chat(g, w, h, 1, 1, tap)); kFace(lt, d, { lid: -0.1 }); phone2d(760, 1000, 0.66, (g, w, h) => chat(g, w, h, 1, 1, tap));
      pill('INSIDE THE BOOKING APP', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFFFFF'); pill('EMMA TAPS THE LINK', 540, 420, eob(seg(lt, tp - 0.1, tp + 0.2)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + tp, 'tock', { gain: 0.9 }); }

  // 3 · But the hotel's account was hacked. The page is fake, and her card goes to a scammer.
  { const st = cut(3), hk = Wd('hacked', 3) - st, pg = Wd('page', 3) - st - 0.1, sc = Wd('scammer', 3) - st, cd = Wd('card', 3) - st;
    add({ id: 'S04', at: st, note: "scammer's laptop card: logged in as Hotel Riverside, guest list with Emma's row highlighted; HACKED stamp on 'hacked'; cut on 'page' to the fake payment page filling in; on 'card' her card details fly to the scammer laptop", draw(lt, d, t) {
      kBlur(t + 2);
      if (lt < pg) { hackedLaptop(540, 820, seg(lt, 0, 0.3)); pill("THE HOTEL'S ACCOUNT", 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFFFFF'); stamp('HACKED', 540, 1180, seg(lt, hk - 0.1, hk + 0.15), 100); }
      else {
        phone2d(300, 1000, 0.62, (g, w, h) => payPage(g, w, h, seg(lt, pg, cd)));
        const lx = 780, ly = 700; ctx.save(); ctx.fillStyle = '#1E2229'; ctx.beginPath(); ctx.roundRect(lx - 190, ly - 130, 380, 240, 18); ctx.fill(); ctx.fillStyle = '#7A0E16'; ctx.fillRect(lx - 172, ly - 112, 344, 204);
        T(ctx, 'SCAMMER', lx, ly - 70, 40, '#FFFFFF', 900, 'center'); ctx.fillStyle = '#2A2E35'; ctx.beginPath(); ctx.roundRect(lx - 220, ly + 110, 440, 26, 10); ctx.fill();
        [['4921 •••• 3307', 0], ['08/29 · CVV', 0.25]].forEach(([s, o], i) => { const k = eio(seg(lt, cd + o, sc + 0.2 + o)); const x = lerp(300, lx, k), y = lerp(900, ly - 10 + i * 48, k);
          ctx.fillStyle = YEL; ctx.font = '900 28px Inter'; const ww = ctx.measureText(s).width + 30; ctx.beginPath(); ctx.roundRect(x - ww / 2, y - 22, ww, 44, 22); ctx.fill(); T(ctx, s, x, y, 28, INK, 900, 'center'); });
        ctx.restore(); pill('FAKE PAYMENT PAGE', 540, 330, eob(seg(lt, pg, pg + 0.3)), '#FF8A8A'); pill('HER CARD → SCAMMER', 540, 1300, eob(seg(lt, sc - 0.2, sc + 0.1)), '#FFD43B');
      }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + hk, 'tock', { gain: 0.8 }); cue(st + pg, 'whoosh', { gain: 0.4 }); cue(st + cd + 0.1, 'zip', { gain: 0.6 }); }

  // 4 · Booking.com says it will never ask for card details by message.
  { const st = cut(4), nv = Wd('never', 4) - st;
    add({ id: 'S05', at: st, note: 'Emma calm (medium); pill BOOKING.COM SAYS; green rule row NEVER ASKS FOR CARD DETAILS BY MESSAGE on "never"', draw(lt, d, t) {
      kMed(lt, d, { head: [24, -10, 0] }); pill('BOOKING.COM SAYS:', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFFFFF');
      checkRow('NEVER ASKS FOR YOUR CARD', 900, seg(lt, nv - 0.15, nv + 0.15), true, 50); checkRow('DETAILS BY MESSAGE', 1010, seg(lt, nv + 0.3, nv + 0.6), true, 50);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + nv, 'pop', { gain: 0.5 }); }

  // 5 · Got one? Don't tap. Call the hotel on a number you find yourself. (+ 159 if already paid)
  { const st = cut(5), dn = Wd('don', 5) - st, cl = Wd('call', 5) - st - 0.08;
    add({ id: 'S06', at: st, note: "phone2d: the message gets a red ✗ over it on \"Don't tap\"; cut on 'Call' to the phone calling the hotel on the number from its own website, hotel says 'we never sent that'; bottom pill ALREADY PAID? CALL YOUR BANK ON 159", draw(lt, d, t) {
      kBlur(t + 4);
      if (lt < cl) { phone2d(540, 880, 1.1, (g, w, h) => chat(g, w, h, 1, 1, 0, seg(lt, dn - 0.1, dn + 0.4))); pill("DON'T TAP", 540, 330, eob(seg(lt, dn - 0.1, dn + 0.2)), '#FF8A8A'); }
      else { phone2d(540, 880, 1.1, (g, w, h) => dial(g, w, h, seg(lt, cl, d))); pill('CALL THE HOTEL YOURSELF', 540, 330, eob(seg(lt, cl, cl + 0.3)), '#7CE0A3');
        pill('ALREADY PAID? CALL YOUR BANK ON 159', 540, 410, eob(seg(lt, cl + 1.0, cl + 1.3)), '#FFD43B', 'rgba(12,14,20,0.85)', 38); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + dn, 'tock', { gain: 0.8 }); cue(st + cl, 'whoosh', { gain: 0.4 }); }

  // 6 · comment HOTEL + send prompt on screen (share sheet)
  { const st = cut(6), ky = Wd('hotel', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred kitchen; COMMENT HOTEL card; pill SEND TO ANYONE TRAVELLING THIS CHRISTMAS', draw(lt, d, t) {
      kBlur(t + 6); commentCard('HOTEL', seg(lt, ky - 0.4, ky + 0.6), "I'll DM you the warning signs");
      pill('↗ SEND TO ANYONE TRAVELLING THIS CHRISTMAS', 540, 1190, eob(seg(lt, 0.9, 1.2)), '#FFD43B', 'rgba(12,14,20,0.8)', 38);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 5; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 7 · follow (wide kitchen, Emma puts the phone down)
  { const st = cut(7);
    add({ id: 'S08', at: st, note: 'wide kitchen pull-back, Emma relaxed; FOLLOW @SecureWithVikash', draw(lt, d, t) {
      scr((g, w, h) => { g.fillStyle = '#10131A'; g.fillRect(0, 0, w, h); }); hold({ shR: [12, -10, 8], elR: 40, head: [8, 0, 0] });
      cam.position.copy(lerpV(V3(1.4, 1.7, 2.4), V3(1.7, 1.95, 3.2), eio(lt / d))); cam.lookAt(0.25, 1.1, -0.85); kit(3.4, { aperture: 0.0015 });
      pill('FOLLOW', 540, 1030, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1180, eob(seg(lt, 0.3, 0.6)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.15, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
