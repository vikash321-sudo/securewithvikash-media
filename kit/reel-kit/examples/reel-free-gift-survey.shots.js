// SCAM ALERT · THE 99p "FREE GIFT" SURVEY EMAIL (Which? 21 Dec 2026; Mimecast: small fee validates stolen cards) : SecureWithVikash, Deep Dive 3D (bright study room, dim scammer room).
// Frame 1 = the fake checkout "FREE gift · delivery 99p" + WOULD YOU PAY 99p / FOR A FREE GIFT?; SCAM ALERT pill from 3 s.
// Priya, the gifts and the email address are a made-up example. No brand logo or colours are drawn.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, fitCard, screenCard, finger, longHair, sit } from './core/reelkit.js';

const gift = (g, x, y, s, col, rib, sel = 0) => { g.save(); g.translate(x, y); g.scale(s, s); if (sel > 0) { g.strokeStyle = `rgba(46,158,91,${clamp(sel)})`; g.lineWidth = 10; g.beginPath(); g.roundRect(-78, -88, 156, 170, 22); g.stroke(); } rr(g, -54, -30, 108, 88, 8, col); rr(g, -62, -52, 124, 28, 6, col); g.fillStyle = rib; g.fillRect(-9, -52, 18, 110); g.beginPath(); g.ellipse(-20, -62, 22, 12, -0.4, 0, 7); g.ellipse(20, -62, 22, 12, 0.4, 0, 7); g.fill(); g.restore(); };
/** fake checkout (phone 360x740): fill = card digits typed */
function checkout(g, w, h, fill = 0, glow = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); rr(g, 0, 0, w, 96, 0, '#EEF1F6'); T(g, '🔒 claim-your-gift.example', 20, 62, 17, '#5B6577', 700);
  T(g, 'Congratulations! 🎉', 24, 150, 26, INK, 900); gift(g, w / 2, 270, 1.1, '#3E7CC9', '#FFD43B'); T(g, 'Your FREE gift', w / 2, 380, 24, INK, 900, 'center');
  rr(g, 20, 412, w - 40, 60, 14, '#F6F8FB'); T(g, 'Gift', 40, 442, 20, '#5B6577', 700); T(g, 'FREE', w - 40, 442, 20, GREEN, 900, 'right');
  rr(g, 20, 480, w - 40, 60, 14, glow > 0 ? `rgba(214,40,57,${0.18 * clamp(glow)})` : '#F6F8FB'); T(g, 'Delivery', 40, 510, 20, '#5B6577', 700); T(g, '£0.99', w - 40, 510, 22, RED, 900, 'right');
  ['Card number', 'Expiry', 'CVV'].forEach((s, i) => { rr(g, 20, 556 + i * 46, w - 40, 38, 10, '#FFF'); g.strokeStyle = '#C3CBD8'; g.lineWidth = 2; g.beginPath(); g.roundRect(20, 556 + i * 46, w - 40, 38, 10); g.stroke(); const n = Math.floor(clamp(fill * 3 - i) * [16, 4, 3][i]); T(g, n ? '•'.repeat(n) : s, 34, 576 + i * 46, 17, n ? INK : '#9AA3B2', 800); });
  rr(g, 20, 694, w - 40, 40, 20, RED); T(g, 'PAY £0.99', w / 2, 714, 19, '#FFF', 900, 'center');
}
/** laptop screen 880x560: stage 0 email, 1 survey Q, 2 pick a gift (sel), ty = button tap */
function laptopScreen(g, w, h, stage, q = 1, sel = 0, tap = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 70); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 26, 35, 9, 0, 7); g.fill(); });
  if (stage === 0) { T(g, 'Inbox', 40, 115, 30, INK, 900); rr(g, 30, 150, w - 60, 380, 18, '#F6F8FB'); T(g, "From: Sainsbury's Feedback", 60, 196, 26, INK, 800); T(g, '<thanks@survey-rewards.example>', 60, 232, 22, '#8A93A3', 700);
    T(g, 'Thank you for shopping with us!', 60, 296, 30, INK, 900); T(g, 'Answer 4 quick questions', 60, 344, 28, '#3D4658', 700); T(g, 'and pick a FREE gift 🎁', 60, 384, 28, '#3D4658', 700); rr(g, 60, 424, 300, 70, 35, '#2F6FB5'); T(g, 'Start survey', 210, 460, 28, '#FFF', 900, 'center'); if (tap > 0) finger(g, 210, 460, tap); }
  else if (stage === 1) { T(g, 'Customer survey', 40, 120, 34, INK, 900); T(g, `Question ${q} of 4`, w - 40, 120, 24, '#5B6577', 800, 'right'); rr(g, 40, 150, w - 80, 16, 8, '#E3E7EE'); rr(g, 40, 150, (w - 80) * q / 4, 16, 8, GREEN);
    T(g, ['How often do you shop with us?', 'How was your last visit?', 'Would you recommend us?', 'What do you buy most?'][q - 1], 40, 230, 32, INK, 900); ['Every week', 'Every month', 'Rarely'].forEach((s, i) => { rr(g, 40, 280 + i * 84, w - 80, 66, 16, i === 0 ? '#E7F4EC' : '#F6F8FB'); T(g, (i === 0 ? '◉ ' : '○ ') + s, 70, 314 + i * 84, 26, INK, 700); }); }
  else { T(g, 'Pick your FREE gift 🎁', 40, 125, 36, INK, 900); [['#3E7CC9', '#FFD43B'], ['#D62839', '#FFFFFF'], ['#2E9E5B', '#F2B233']].forEach(([c, r], i) => gift(g, 170 + i * 270, 320, 1.4, c, r, i === 1 ? sel : 0)); ['Hamper', 'Headphones', 'Tumbler'].forEach((s, i) => T(g, s, 170 + i * 270, 470, 26, INK, 800, 'center')); }
}
/** scammer's screen 880x560: rows of tested cards, k = how many done */
function tests(g, w, h, k = 0) {
  g.fillStyle = '#111722'; g.fillRect(0, 0, w, h); T(g, 'card check · £0.99', 40, 60, 30, '#9FB3C8', 800);
  ['•••• 4417', '•••• 0932', '•••• 7781', '•••• 2205', '•••• 6610'].forEach((s, i) => { const p = clamp(k * 5 - i); if (p <= 0) return; g.save(); g.globalAlpha = p; rr(g, 40, 100 + i * 86, w - 80, 70, 14, '#1D2635'); T(g, '💳 ' + s, 70, 135 + i * 86, 30, '#FFFFFF', 800); T(g, 'WORKS ✓', w - 70, 135 + i * 86, 30, '#6FE09B', 900, 'right'); g.restore(); });
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.9, vignette: 0.26, warm: 0.03 };
  const DIM = { ...IN, exposure: 0.76, warm: -0.02, vignette: 0.4 };
  const look = { skin: '#B07A55', shirt: '#E0874A', pants: '#3A3F55', hair: '#1A1009', iris: '#3A2618' };
  const R0 = CY.studyRoom(E), LT = R0.laptop, pr = new Human(look); R0.scene.add(pr.group); longHair(pr, look.hair);
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#D9A888', shirt: '#3B3F47', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  const room = (focus, x = {}) => { E.render(R0.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (a = 0, o = {}) => { pr.group.position.set(0.3, 0, -0.2); pr.group.rotation.set(0, Math.PI, 0); sit(pr, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], ...o }); };
  const shoulder = (lt, d, type = 1) => { seat(type * Math.sin(lt * 18) * 4); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.72, 1.48, 0), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.92, -1.0); room(1.4, { aperture: 0.004 }); };
  const face = (lt, d, o = {}) => { seat(0, { head: [12, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.75, 1.5, -1.25), V3(1.6, 1.46, -1.2), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65, { aperture: 0.003 }); };
  const blurRoom = (t) => { seat(0, { head: [16, 0, 0] }); const a = Math.sin(t * 0.25) * 0.12; cam.position.set(1.7 + a, 1.5, -1.25 + a); cam.lookAt(0.28, 1.25, -0.2); room(6, { aperture: 0.01, maxblur: 0.016 }); };
  LT.draw((g, w, h) => laptopScreen(g, w, h, 0));

  // 0 · Would you pay ninety-nine pence for a free gift?
  { const st = cut(0), py = Wd('pay', 0) - st, fr = Wd('free', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: Priya\'s room (soft); big phone: fake checkout "Your FREE gift · Delivery £0.99 · PAY £0.99"; hook WOULD YOU PAY 99p / FOR A FREE GIFT?; the £0.99 row glows red on "pay"', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 1000 - lt * 8, 1.08, (g, w, h) => checkout(g, w, h, 0, seg(lt, py - 0.1, py + 0.3))); hookCard('WOULD YOU PAY 99p', 'FOR A FREE GIFT?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + py, 'tock', { gain: 0.35 }); cue(st + fr, 'tock', { gain: 0.3 }); }

  // 1 · Priya gets a Sainsbury's email: four quick questions, then pick a free gift.
  { const st = cut(1), sa = Wd('sainsbury', 1) - st, fo = Wd('four', 1) - st, pk = Wd('pick', 1) - st;
    add({ id: 'S02', at: st, note: 'Priya at her laptop (face), pill PRIYA GETS AN EMAIL…; on "Sainsbury\'s" over her shoulder the laptop as a card: "From: Sainsbury\'s Feedback", "Answer 4 quick questions and pick a FREE gift 🎁", Start survey tapped; on "four" the survey (Question 1→4 of 4, progress bar fills); on "pick" three gift boxes', draw(lt, d, t) {
      const stage = lt < fo - 0.2 ? 0 : lt < pk - 0.2 ? 1 : 2, q = 1 + Math.min(3, Math.floor(clamp((lt - fo + 0.2) / Math.max(0.4, pk - fo)) * 4)); const f = (g, w, h) => laptopScreen(g, w, h, stage, q, 0, seg(lt, fo - 0.6, fo - 0.25)); LT.draw(f);
      shoulder(lt, d, 0.4); screenCard(f, seg(lt, 0, 0.3), 960); pill(lt < sa - 0.3 ? 'PRIYA GETS AN EMAIL…' : ['"SAINSBURY\'S" FEEDBACK', '4 QUICK QUESTIONS', 'PICK A FREE GIFT 🎁'][stage], 540, 380, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 54);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + sa - 0.3, 'whoosh', { gain: 0.3 }); cue(st + fo - 0.25, 'tock', { gain: 0.35 }); for (let i = 1; i < 4; i++) cue(st + fo - 0.2 + i * (pk - fo) / 4, 'tock', { gain: 0.22 }); cue(st + pk - 0.2, 'pop', { gain: 0.4 }); }

  // 2 · She picks one. Then: just ninety-nine pence for delivery. Card details, please.
  { const st = cut(2), pi = Wd('picks', 2) - st, ju = Wd('just', 2) - st, cd = Wd('card', 2) - st;
    add({ id: 'S03', at: st, note: 'over her shoulder: she picks the red gift (green ring); then big phone checkout: Delivery £0.99 glows red; on "Card details" the card fields fill with dots; pills SHE PICKS ONE → JUST 99p FOR DELIVERY → "CARD DETAILS, PLEASE"', draw(lt, d, t) {
      if (lt < ju - 0.2) { const f = (g, w, h) => laptopScreen(g, w, h, 2, 4, seg(lt, pi - 0.1, pi + 0.2)); LT.draw(f); shoulder(lt, d, 0.4); screenCard(f, 1, 960); pill('SHE PICKS ONE', 540, 380, 1, '#FFFFFF', DARK, 58); }
      else { blurRoom(t); phone2d(540, 960, 1.08, (g, w, h) => checkout(g, w, h, seg(lt, cd, d - 0.2), seg(lt, ju, ju + 0.3))); pill(lt < cd - 0.15 ? 'JUST 99p FOR DELIVERY…' : '"CARD DETAILS, PLEASE"', 540, 340, eob(seg(lt, ju - 0.2, ju + 0.1)), '#FFFFFF', lt < cd - 0.15 ? DARK : RED, 54); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + pi, 'pop', { gain: 0.4 }); cue(st + ju - 0.2, 'whoosh', { gain: 0.3 }); for (let i = 0; i < 8; i++) cue(st + cd + i * 0.12, 'tock', { gain: 0.18 }); }

  // 3 · But it isn't Sainsbury's. That tiny payment tests her card, so scammers can use it later.
  { const st = cut(3), is = Wd('isn', 3) - st, te = Wd('tests', 3) - st, sc = Wd('scammers', 3) - st, la = Wd('later', 3) - st;
    add({ id: 'S04', at: st, note: 'DIM room: a scammer at his laptop, pill NOT SAINSBURY\'S; on "tests" over his shoulder his screen as a card: "card check · £0.99" rows of cards each marked WORKS ✓; on "later" stamp SAVED FOR LATER', draw(lt, d, t) {
      const a = Math.sin(t * 16) * 4; sit(bad, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], head: [8, lt < te ? -12 : 0, 0] }); const f = (g, w, h) => tests(g, w, h, seg(lt, te - 0.1, la)); Q.laptop.draw(f);
      if (lt < te - 0.3) { cam.position.copy(lerpV(V3(1.75, 1.5, -1.25), V3(1.55, 1.45, -1.15), eio(clamp(lt / te)))); cam.lookAt(0.28, 1.28, -0.2); E.render(Q.scene, cam, { ...DIM, focus: 1.65 }); BL(); pill('NOT SAINSBURY\'S', 540, 380, eob(seg(lt, is - 0.15, is + 0.15)), '#FFFFFF', RED, 70); }
      else { cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.75, 1.5, 0.05), eio(clamp((lt - te) / (d - te))))); cam.lookAt(0.3, 0.92, -1.0); E.render(Q.scene, cam, { ...DIM, focus: 1.4, aperture: 0.004 }); BL(); screenCard(f, 1, 960); pill('99p = "DOES THIS CARD WORK?"', 540, 400, eob(seg(lt, te - 0.3, te)), '#FFFFFF', RED, 50); stamp('SAVED FOR LATER', 540, 1200, seg(lt, la - 0.15, la + 0.15), 72); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + is, 'pop', { gain: 0.45 }); cue(st + te - 0.3, 'whoosh', { gain: 0.3 }); for (let i = 0; i < 5; i++) cue(st + te + i * (la - te) / 5, 'tock', { gain: 0.25 }); cue(st + la, 'pop', { gain: 0.4 }); }

  // 4 · The fix. A real free gift never needs your card. Paid already? Call one five nine.
  { const st = cut(4), fx = Wd('fix', 4) - st, nv = Wd('never', 4) - st, pd = Wd('paid', 4) - st, ca = Wd('call', 4) - st;
    add({ id: 'S05', at: st, note: 'bright room (soft); card REAL FREE GIFTS / NEVER NEED YOUR CARD (green), the checkout with a big red ✕; then PAID ALREADY? and a green call card 📞 159 (your bank\'s fraud line)', draw(lt, d, t) {
      blurRoom(t + 4); pill('THE FIX', 540, 340, eob(seg(lt, fx - 0.1, fx + 0.2)), '#FFFFFF', GREEN, 64);
      if (lt < pd - 0.25) { phone2d(540, 1020, 0.74, (g, w, h) => checkout(g, w, h, 0)); stamp('✕ NO CARD', 540, 1020, seg(lt, nv, nv + 0.3), 80); fitCard('REAL FREE GIFTS', 'NEVER NEED YOUR CARD', seg(lt, fx + 0.2, nv), GREEN, 600); }
      else { pill('PAID ALREADY?', 540, 560, eob(seg(lt, pd - 0.25, pd + 0.05)), INK, YEL, 70); const k = seg(lt, ca - 0.2, ca + 0.15); if (k > 0) { ctx.save(); ctx.translate(540, 900); const s = eob(k); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; rr(ctx, -380, -190, 760, 380, 48, '#FFFFFF'); ctx.shadowBlur = 0; ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(-220, 0, 110, 0, 7); ctx.fill(); T(ctx, '📞', -220, 6, 100, '#FFF', 900, 'center'); T(ctx, '159', 110, -30, 170, GREEN, 900, 'center'); T(ctx, 'your bank\'s fraud line', 110, 100, 38, '#5B6577', 800, 'center'); ctx.restore(); } }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + nv, 'pop', { gain: 0.4 }); cue(st + pd - 0.25, 'whoosh', { gain: 0.3 }); cue(st + ca, 'sparkle', { gain: 0.4 }); }

  // 5 · Comment GIFT
  { const st = cut(5), ky = Wd('gift', 5) - st;
    add({ id: 'S06', at: st, note: 'room (soft); COMMENT GIFT card ("I\'ll DM you the checklist")', draw(lt, d, t) { blurRoom(t + 7); commentCard('GIFT', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the checklist"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.2 + i * 0.07, 'tock', { gain: 0.25 }); }

  // 6 · Send this to someone who loves a freebie. And follow for more.
  { const st = cut(6), fb = Wd('freebie', 6) - st, fo = Wd('follow', 6) - st;
    add({ id: 'S07', at: st, note: 'Priya at her laptop turns to us and smiles, the email deleted (empty inbox); SEND THIS TO SOMEONE / WHO LOVES A FREEBIE 🎁, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      LT.draw((g, w, h) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, 'Inbox', 40, 115, 30, INK, 900); T(g, 'Email deleted 🗑', w / 2, 300, 40, GREEN, 900, 'center'); });
      seat(0, { head: [2, 0, 0] }); pr.group.rotation.y = Math.PI - 0.95 * eio(seg(lt, 0.1, 0.8)); cam.position.copy(lerpV(V3(1.98, 1.42, -1.52), V3(1.88, 1.4, -1.42), eio(clamp(lt / d)))); cam.lookAt(0.3, 1.4, -0.2); room(2.1, { aperture: 0.003 });
      if (lt < fo - 0.1) { pill('SEND THIS TO SOMEONE', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 60); pill('WHO LOVES A FREEBIE 🎁', 540, 470, eob(seg(lt, fb - 0.15, fb + 0.15)), INK, YEL, 64); }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fb, 'pop', { gain: 0.45 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
