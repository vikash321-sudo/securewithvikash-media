// SCAM ALERT · THE £199 HOLIDAY DEAL (CAA warning before Sunshine Saturday, 2 Jan 2027) : SecureWithVikash, Deep Dive 3D (bright living room, bright airport).
// Frame 1 = a social media holiday ad + £199 MAJORCA FOR TWO / WOULD YOU BOOK IT?; SCAM ALERT pill from 3 s.
// Jade, "Sunny Breaks", the price and the web addresses are made up (.example domains).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, screenCard, finger, longHair, walkPose, sit } from './core/reelkit.js';

const FAKE = 'sunnybreak.example', REAL = 'sunnybreaks.example', ORANGE = '#F08A24';
/** social media ad on Jade's phone */
function ad(g, w, h, tap = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, '9:41', 30, 34, 20, INK, 800);
  g.fillStyle = ORANGE; g.beginPath(); g.arc(46, 96, 22, 0, 7); g.fill(); T(g, '☀', 46, 98, 24, '#FFF', 900, 'center'); T(g, 'Sunny Breaks', 80, 88, 20, INK, 900); T(g, 'Sponsored', 80, 112, 15, '#5B6577', 700);
  const sky = g.createLinearGradient(0, 140, 0, 470); sky.addColorStop(0, '#5DB8F0'); sky.addColorStop(1, '#BFE6FA'); g.fillStyle = sky; g.fillRect(0, 140, w, 330);
  g.fillStyle = '#FFE28A'; g.beginPath(); g.arc(280, 210, 34, 0, 7); g.fill(); g.fillStyle = '#2E8FD0'; g.fillRect(0, 360, w, 50); g.fillStyle = '#F4D9A4'; g.fillRect(0, 410, w, 60);
  g.fillStyle = '#6B4A2A'; g.fillRect(70, 300, 8, 110); g.fillStyle = '#3FA35B'; for (let i = 0; i < 5; i++) { g.save(); g.translate(74, 300); g.rotate(-1.6 + i * 0.8); g.beginPath(); g.ellipse(26, 0, 30, 8, 0, 0, 7); g.fill(); g.restore(); }
  rr(g, 150, 160, 190, 96, 20, RED); T(g, '£199', 245, 198, 46, '#FFF', 900, 'center'); T(g, 'for 2!', 245, 236, 20, '#FFF', 800, 'center');
  T(g, 'MAJORCA · 7 NIGHTS', 24, 506, 26, INK, 900); T(g, 'Flights + hotel. Only 3 left! 🔥', 24, 544, 19, '#5B6577', 700);
  rr(g, 24, 590, w - 48, 72, 36, '#1D70B8'); T(g, 'Book now', w / 2, 626, 26, '#FFF', 900, 'center'); if (tap > 0) finger(g, w / 2, 626, tap);
}
/** the copycat site on Jade's laptop (880 x 560). lens = magnifier over the address (hidden), pay = payment step k, hl = reveal the missing letter */
function site(g, w, h, lens = 0, pay = 0, hl = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 92); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(34 + i * 30, 46, 10, 0, 7); g.fill(); });
  rr(g, 130, 16, w - 160, 60, 30, '#FFFFFF'); T(g, '🔒 ' + FAKE, 160, 48, 32, '#4A5468', 700);
  if (lens > 0) { g.save(); g.globalAlpha = clamp(lens * 2); g.strokeStyle = YEL; g.lineWidth = 8; g.beginPath(); g.ellipse(330, 48, 210, 44, 0, 0, 7); g.stroke(); T(g, '?', 570, 48, 44, YEL, 900); g.restore(); }
  if (pay <= 0) {
    g.fillStyle = ORANGE; g.fillRect(0, 92, w, 80); T(g, '☀ Sunny Breaks', 30, 132, 36, '#FFF', 900); T(g, 'ABTA ✓  ATOL ✓  Trustpilot ★★★★★', w - 30, 132, 20, '#FFF', 800, 'right');
    T(g, 'Majorca · 7 nights for 2', 40, 230, 40, INK, 900); T(g, 'Flights + 4★ hotel', 40, 280, 28, '#5B6577', 700); rr(g, 40, 320, 300, 110, 24, RED); T(g, '£199', 190, 376, 60, '#FFF', 900, 'center');
    T(g, '⏳ Offer ends in 09:59', 380, 376, 30, RED, 900); rr(g, 40, 460, 340, 74, 37, '#1D70B8'); T(g, 'Book now', 210, 498, 32, '#FFF', 900, 'center');
  } else {
    T(g, 'Payment', 40, 150, 44, INK, 900); T(g, 'Card payments are "down today".', 40, 206, 28, '#5B6577', 700); T(g, 'Please pay by bank transfer:', 40, 246, 28, INK, 800);
    rr(g, 40, 280, w - 80, 120, 18, '#F4F6FA'); T(g, 'Sort code ••-••-••   Acc •••• ••••', 70, 322, 28, INK, 800); T(g, 'Amount: £199.00', 70, 368, 28, INK, 900);
    if (pay > 0.5) { g.save(); g.globalAlpha = clamp((pay - 0.5) * 4); rr(g, 40, 430, w - 80, 90, 24, GREEN); T(g, '£199 sent ✓', w / 2, 476, 38, '#FFF', 900, 'center'); g.restore(); }
  }
  if (hl > 0) { g.save(); g.globalAlpha = clamp(hl * 2); g.fillStyle = 'rgba(255,255,255,0.94)'; g.fillRect(0, 92, w, h - 92); T(g, 'You typed or clicked:', 60, 170, 30, '#5B6577', 800); T(g, 'sunnybreak.example', 60, 230, 56, RED, 900);
    T(g, 'The real one:', 60, 330, 30, '#5B6577', 800); g.font = '900 56px Inter'; const a = 'sunnybreak'; const wa = g.measureText(a).width; T(g, a, 60, 390, 56, GREEN, 900); rr(g, 58 + wa, 352, 44, 76, 10, YEL); T(g, 's', 66 + wa, 390, 56, INK, 900); T(g, '.example', 60 + wa + 46, 390, 56, GREEN, 900);
    T(g, '↑ one letter missing', 30 + wa, 470, 30, RED, 900); g.restore(); }
}
/** check-in desk screen (2D card, 880 x 560) */
function desk(g, w, h, k) {
  g.fillStyle = '#0F1C33'; g.fillRect(0, 0, w, h); T(g, 'CHECK-IN', 40, 60, 44, YEL, 900); T(g, 'PALMA · 10:35', w - 40, 60, 36, '#FFF', 900, 'right');
  T(g, 'Booking reference: SB-77219', 40, 160, 34, '#FFF', 800); T(g, 'Passenger: JADE M.', 40, 220, 34, '#FFF', 800);
  if (k > 0) { g.save(); g.globalAlpha = clamp(k * 3); rr(g, 40, 300, w - 80, 170, 24, '#B3202F'); T(g, '✕ NO BOOKING FOUND', w / 2, 360, 52, '#FFF', 900, 'center'); T(g, 'This reference does not exist', w / 2, 425, 28, '#FFD6DB', 700, 'center'); g.restore(); }
}
/** the departures board (1200 x 600) */
function board(g, w, h) {
  g.fillStyle = '#0F1C33'; g.fillRect(0, 0, w, h); T(g, 'DEPARTURES', 50, 62, 54, YEL, 900); T(g, '2 JAN', w - 50, 62, 44, '#FFF', 900, 'right');
  [['09:40', 'MALAGA', 'ON TIME'], ['10:35', 'PALMA', 'CHECK-IN'], ['11:10', 'FARO', 'ON TIME'], ['11:45', 'ALICANTE', 'ON TIME']].forEach(([a, b, c], i) => { const y = 170 + i * 112; if (i === 1) { g.fillStyle = '#1D3357'; g.fillRect(24, y - 50, w - 48, 100); } T(g, a, 50, y, 56, '#FFF', 900); T(g, b, 260, y, 56, '#FFF', 900); T(g, c, w - 50, y, 56, '#6FE09B', 900, 'right'); });
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const AIR = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.12, bloomThreshold: 0.9, vignette: 0.28, warm: 0.02 };
  const look = { skin: '#8D5A3B', shirt: '#E5578A', pants: '#2F3A55', hair: '#140E0A', iris: '#3A2618' };
  const R = CY.studyRoom(E), jade = new Human(look); R.scene.add(jade.group); longHair(jade, look.hair);
  const A = CY.airport(E), jade2 = new Human(look), sc = CY.suitcase('#2F8F9D'); A.scene.add(jade2.group); A.scene.add(sc); longHair(jade2, look.hair);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (o = {}) => { jade.group.position.set(0.3, 0, -0.2); jade.group.rotation.set(0, Math.PI, 0); sit(jade, o); };
  const face = (lt, d, o = {}) => { seat({ head: [10, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.8, 1.49, -1.36), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65); };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  const over = (lt, d) => { seat({ shL: [48, 0, 8], shR: [48, 0, 8], elL: 70, elR: 70, head: [14, 0, 0] }); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.75, 1.5, 0.05), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.92, -1.0); room(1.4, { aperture: 0.004 }); };
  const stand = (o = {}) => { jade2.group.position.set(0, 0, 0); jade2.group.rotation.set(0, Math.PI, 0); jade2.pose({ shL: [8, 0, 8], shR: [8, 0, 8], elL: 14, elR: 14, head: [-14, 0, 0], ...o }); jade2.hips.position.y = 0.93; sc.position.set(-0.5, 0, 0.1); sc.rotation.set(0, 0.3, 0); };
  const air = (a, b, la, k, x = {}, bd = 0) => { A.boardGroup.visible = !!bd; cam.position.copy(lerpV(a, b, eio(clamp(k)))); cam.lookAt(la); E.render(A.scene, cam, { ...AIR, focus: cam.position.distanceTo(V3(0, 1.4, 0)), ...x }); BL(); };
  const airBlur = (t) => { stand(); jade2.group.rotation.set(0, 0.25, 0); const a = Math.sin(t * 0.25) * 0.15; air(V3(0.8 + a, 1.55, 3.0), V3(0.8 + a, 1.55, 3.0), V3(0, 1.35, 0), 0, { focus: 9, aperture: 0.008, maxblur: 0.014 }); };
  A.board((g, w, h) => board(g, w, h));

  // 0 · A week in Majorca for two, just £199. Would you book it?
  { const st = cut(0), bk = Wd('book', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: bright room soft; big phone: sponsored social post "Sunny Breaks · £199 for 2 · MAJORCA 7 NIGHTS · Book now", finger hovers Book now on "book"; hook £199 MAJORCA FOR TWO / WOULD YOU BOOK IT?', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 1000 - lt * 8, 0.82, (g, w, h) => ad(g, w, h, seg(lt, bk - 0.2, bk + 0.3) * 0.6)); hookCard('£199 MAJORCA FOR TWO', 'WOULD YOU BOOK IT?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + bk, 'tock', { gain: 0.35 }); }

  // 1 · Jade spots the deal on social media. The website looks real, but one tiny detail gives it away.
  { const st = cut(1), we = Wd('website', 1) - st, ti = Wd('tiny', 1) - st;
    add({ id: 'S02', at: st, note: 'Jade at her desk, smiling at her phone (small ad phone), pill JADE SPOTS THE DEAL; on "website" over her shoulder: laptop site card (Sunny Breaks, ABTA/ATOL badges, £199, timer); pill LOOKS REAL; on "tiny" a yellow ring + ? circles the address bar; pill ONE TINY DETAIL…', draw(lt, d, t) {
      if (lt < we - 0.2) { face(lt, we, { head: [16, 8, 0], shR: [60, 0, 20], elR: 95 }); phone2d(280, 1020, 0.46, (g, w, h) => ad(g, w, h), -0.06); pill('JADE SPOTS THE DEAL', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 62); }
      else { const f = (g, w, h) => site(g, w, h, seg(lt, ti - 0.2, ti + 0.2)); R.laptop.draw(f); over(lt - we, d - we); screenCard(f, 1, 980); pill(lt < ti - 0.2 ? 'IT LOOKS REAL' : 'ONE TINY DETAIL…', 540, 400, eob(seg(lt, we - 0.2, we + 0.1)), '#FFFFFF', lt < ti - 0.2 ? GREEN : RED, 60); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + we - 0.2, 'whoosh', { gain: 0.4 }); cue(st + ti, 'tock', { gain: 0.4 }); }

  // 2 · She pays by bank transfer.
  { const st = cut(2), tr = Wd('transfer', 2) - st;
    add({ id: 'S03', at: st, note: 'over her shoulder: payment page card "card payments down today, pay by bank transfer", £199 SENT ✓ on "transfer"; pill BANK TRANSFER (red)', draw(lt, d, t) {
      const f = (g, w, h) => site(g, w, h, 0, 0.01 + seg(lt, tr - 0.3, tr + 0.3)); R.laptop.draw(f); over(lt + 1, d + 2); screenCard(f, 1, 980); pill('PAID BY BANK TRANSFER', 540, 400, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', RED, 58);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + tr + 0.05, 'pop', { gain: 0.45 }); }

  // 3 · At the airport, the check-in desk has never heard of her booking.
  { const st = cut(3), ch = Wd('check', 3) - st, nv = Wd('never', 3) - st;
    add({ id: 'S04', at: st, note: 'airport: Jade from behind with her suitcase under the departures board (PALMA CHECK-IN), pill 2 JANUARY: THE AIRPORT; on "check-in" the desk screen card: booking SB-77219, then red ✕ NO BOOKING FOUND on "never"', draw(lt, d, t) {
      if (lt < ch - 0.15) { stand(); A.boardGroup.scale.setScalar(0.62); A.boardGroup.position.set(0, 0.78, 0); air(V3(0.35, 1.45, 7.4), V3(0.2, 1.5, 6.6), V3(0, 1.95, -1), lt / ch, { aperture: 0.0006 }, 1); pill('AT THE AIRPORT', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 66); }
      else { airBlur(t); screenCard((g, w, h) => desk(g, w, h, seg(lt, nv - 0.2, nv + 0.1)), seg(lt, ch - 0.15, ch + 0.2), 960); pill('CHECK-IN DESK', 540, 400, eob(seg(lt, ch - 0.15, ch + 0.15)), '#FFFFFF', DARK, 60); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + ch - 0.15, 'whoosh', { gain: 0.4 }); cue(st + nv - 0.1, 'pop', { gain: 0.45 }); }

  // 4 · The web address was one letter off. The holiday never existed.
  { const st = cut(4), on = Wd('one', 4) - st, nv = Wd('never', 4) - st;
    add({ id: 'S05', at: st, note: 'back to the site card: the address panel slides over: "sunnybreak.example" (red) vs the real "sunnybreak[s].example" with the s highlighted yellow; pill ONE LETTER OFF; on "never" red stamp FAKE SITE', draw(lt, d, t) {
      airBlur(t + 2); const f = (g, w, h) => site(g, w, h, 0, 0, seg(lt, on - 0.3, on + 0.1)); screenCard(f, 1, 960); pill('ONE LETTER OFF', 540, 400, eob(seg(lt, on - 0.3, on)), '#FFFFFF', RED, 66); stamp('THE HOLIDAY NEVER EXISTED', 540, 1180, seg(lt, nv - 0.1, nv + 0.3), 52, RED);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + on - 0.2, 'pop', { gain: 0.4 }); cue(st + nv, 'tock', { gain: 0.45 }); }

  // 5 · Before you book a package holiday, check it's ATOL protected on the CAA's website, and pay by credit card.
  { const st = cut(5), at = Wd('atol', 5) - st, cr = Wd('credit', 5) - st;
    add({ id: 'S06', at: st, note: 'airport soft; pill BEFORE YOU BOOK (green); tick rows: ATOL CHECK ON CAA SITE on "ATOL", PAY BY CREDIT CARD on "credit", cross row BANK TRANSFER', draw(lt, d, t) {
      airBlur(t + 4); pill('BEFORE YOU BOOK', 540, 400, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', GREEN, 66);
      checkRow('ATOL CHECK: CAA SITE', 680, seg(lt, at - 0.2, at + 0.1), true, 54); checkRow('PAY BY CREDIT CARD', 880, seg(lt, cr - 0.2, cr + 0.1), true, 54);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + at - 0.15, 'sparkle', { gain: 0.35 }); cue(st + cr - 0.15, 'sparkle', { gain: 0.35 }); }

  // 6 · Comment HOLIDAY and I'll send you the checklist. Send this to someone booking this weekend.
  { const st = cut(6), ky = Wd('holiday', 6) - st, so = Wd('someone', 6) - st;
    add({ id: 'S07', at: st, note: 'airport soft; COMMENT HOLIDAY card ("I\'ll DM you the checklist"); then pill SEND THIS TO SOMEONE BOOKING THIS WEEKEND ✈️', draw(lt, d, t) {
      airBlur(t + 7); if (lt < so - 0.6) commentCard('HOLIDAY', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the checklist");
      else { pill('SEND THIS TO SOMEONE', 540, 760, eob(seg(lt, so - 0.6, so - 0.3)), '#FFFFFF', DARK, 62); pill('BOOKING THIS WEEKEND ✈️', 540, 890, eob(seg(lt, so - 0.3, so)), INK, YEL, 66); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 7; i++) cue(st + ky - 0.25 + i * 0.06, 'tock', { gain: 0.25 }); cue(st + so - 0.6, 'pop', { gain: 0.4 }); }

  // 7 · Follow for more.
  { const st = cut(7), fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'Jade walks toward us through the bright airport pulling her suitcase; FOLLOW @SecureWithVikash', draw(lt, d, t) {
      const z = -1.2 + lt * 0.55; jade2.group.position.set(0, 0, z); jade2.group.rotation.set(0, 0, 0); walkPose(jade2, lt * 5, { shL: [-22, 0, 14], elL: 6 }); sc.position.set(-0.36, 0.02, z - 0.5); sc.rotation.set(-0.45, 0, 0); cam.position.set(0.4, 1.55, 6.4 + lt * 0.15); cam.lookAt(0, 1.6, 0); A.boardGroup.visible = false; E.render(A.scene, cam, { ...AIR, focus: 6.4, aperture: 0.0012 }); BL();
      pill('FOLLOW', 540, 380, eob(seg(lt, Math.max(0, fo - 0.1), fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
