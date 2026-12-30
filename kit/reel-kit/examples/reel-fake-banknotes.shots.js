// SCAM ALERT · FAKE £20 NOTES WHEN YOU SELL ONLINE : SecureWithVikash, Deep Dive 3D (bright study room, sunny house front, shop counter).
// Frame 1 = a fan of £20 notes + THEY PAID IN CASH / WOULD YOU CHECK IT?; SCAM ALERT pill from 3 s.
// Jack, the phone and the amount are a made-up example. Sources: PSNI + NCA 22 Dec 2026, Cheshire Police via Deeside.com 23 Dec 2026, Bank of England.
// The notes are cartoon cards (purple, "£20", a window and a foil patch), deliberately not a copy of a real banknote.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, screenCard, finger, walkPose, sit } from './core/reelkit.js';

/** cartoon £20 note centred at 0,0 (w x 0.53w). holo: 0 = TWENTY, 1 = POUNDS; fake: red tint; raised: 0-1 glow on the raised strip */
function note(g, w, { holo = 0, fake = 0, raised = 0 } = {}) {
  const h = w * 0.53, x = -w / 2, y = -h / 2; g.save();
  g.shadowColor = 'rgba(0,0,0,0.25)'; g.shadowBlur = w * 0.04; rr(g, x, y, w, h, w * 0.03, '#B79AD6'); g.shadowBlur = 0;
  const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, '#C9B3E3'); gr.addColorStop(1, '#8C6BB8'); rr(g, x + w * 0.02, y + w * 0.02, w * 0.96, h - w * 0.04, w * 0.025, gr);
  rr(g, x + w * 0.06, y + h * 0.18, w * 0.2, h * 0.62, w * 0.03, 'rgba(255,255,255,0.55)');
  T(g, '£20', x + w * 0.5, y + h * 0.35, w * 0.16, '#3E2A63', 900, 'center');
  rr(g, x + w * 0.33, y + h * 0.62, w * 0.34, h * 0.12, h * 0.06, raised > 0 ? `rgba(255,212,59,${0.35 + 0.65 * raised})` : 'rgba(62,42,99,0.35)');
  T(g, 'RAISED PRINT', x + w * 0.5, y + h * 0.68, w * 0.032, '#3E2A63', 900, 'center');
  const fx = x + w * 0.72, fy = y + h * 0.2, fw = w * 0.22, fh = h * 0.6, fg = g.createLinearGradient(fx, fy, fx + fw, fy + fh);
  fg.addColorStop(0, '#E8EEF5'); fg.addColorStop(0.5, holo > 0.5 ? '#B5F0E0' : '#F7E7A8'); fg.addColorStop(1, '#C9D3E0'); rr(g, fx, fy, fw, fh, w * 0.02, fg);
  T(g, holo > 0.5 ? 'POUNDS' : 'TWENTY', fx + fw / 2, fy + fh / 2, w * 0.034, '#2A3350', 900, 'center');
  if (fake > 0) { g.globalAlpha = clamp(fake) * 0.35; rr(g, x, y, w, h, w * 0.03, RED); g.globalAlpha = 1; }
  g.restore();
}
/** draw a note on the 2D layer at cx, cy, rotation r, vertical squash sy (tilt) */
function noteAt(cx, cy, w, r = 0, o = {}, sy = 1) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(r); ctx.scale(1, sy); note(ctx, w, o); ctx.restore(); }
/** Jack's listing on his laptop (880x560) */
function listing(g, w, h) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 70); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 26, 35, 9, 0, 7); g.fill(); });
  rr(g, 30, 100, 400, 420, 20, '#EAF2FB'); rr(g, 150, 150, 160, 320, 26, '#1F2A44'); rr(g, 162, 170, 136, 280, 16, '#5FB7E8');
  T(g, 'Phone, 1 year old 📱', 470, 150, 32, INK, 900); T(g, 'Collection only', 470, 200, 26, '#5B6577', 700); T(g, '£200', 470, 280, 64, INK, 900); rr(g, 470, 340, 220, 60, 30, GREEN); T(g, 'Listed ✓', 580, 370, 28, '#FFF', 900, 'center'); }
/** Jack's banking app (360x740): paid = transfer arrived */
function bank(g, w, h, paid = 0) { g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); rr(g, 0, 0, w, 170, 0, '#2F6FB5'); T(g, 'My bank', 24, 60, 22, '#FFF', 900); T(g, 'Balance', 24, 108, 18, '#D8E6F7', 700); T(g, paid > 0.5 ? '£512.30' : '£312.30', 24, 142, 34, '#FFF', 900);
  T(g, 'Recent activity', 24, 210, 20, '#5B6577', 900);
  if (paid > 0) { g.save(); g.globalAlpha = clamp(paid * 3); rr(g, 16, 236, w - 32, 90, 18, '#E3F5EA'); T(g, 'Bank transfer: Buyer', 36, 266, 21, INK, 900); T(g, 'Just now', 36, 300, 18, '#5B6577', 700); T(g, '+£200.00', w - 30, 282, 27, GREEN, 900, 'right'); g.restore(); }
  else { rr(g, 16, 236, w - 32, 90, 18, '#FFF6DA'); T(g, 'Waiting for payment…', w / 2, 281, 26, '#8A6A00', 900, 'center'); }
  [['Tesco', '-£12.40'], ['Train ticket', '-£23.10']].forEach(([a, b], i) => { rr(g, 16, 346 + i * 104, w - 32, 90, 18, '#FFFFFF'); T(g, a, 36, 391 + i * 104, 20, INK, 800); T(g, b, w - 36, 391 + i * 104, 20, INK, 800, 'right'); }); }

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const look = { skin: '#C68A62', shirt: '#E07B39', pants: '#2E3550', hair: '#1C130D', iris: '#3A2618' };
  const R = CY.studyRoom(E), LT = R.laptop, jack = new Human(look); R.scene.add(jack.group);
  const HF = CY.houseFront(E, { doorNum: '18' }), jack2 = new Human(look); HF.scene.add(jack2.group);
  const buyer = new Human({ skin: '#E2B596', shirt: '#3B3F47', pants: '#22283A', hair: '#4A3020', iris: '#3A2618' }); HF.scene.add(buyer.group);
  const SH = CY.shopTill(E), jack3 = new Human(look); SH.scene.add(jack3.group);
  const clerk = new Human({ skin: '#8D5A3B', shirt: '#2F6FB5', pants: '#2E3550', hair: '#15100C', iris: '#3A2618' }); SH.scene.add(clerk.group);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (a = 0, o = {}) => { jack.group.position.set(0.3, 0, -0.2); jack.group.rotation.set(0, Math.PI, 0); sit(jack, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], ...o }); };
  const shoulder = (lt, d) => { seat(Math.sin(lt * 10) * 2); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.72, 1.48, 0), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.92, -1.0); room(1.4, { aperture: 0.004 }); };
  const face = (lt, d, o = {}) => { seat(0, { head: [12, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.8, 1.49, -1.36), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65, { aperture: 0.003 }); };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  const fan = (cx, cy, w, n, o = {}) => { for (let i = 0; i < n; i++) noteAt(cx - 60 + i * 30, cy + Math.abs(i - (n - 1) / 2) * 6, w, -0.32 + i * (0.64 / Math.max(1, n - 1)), o); };

  // 0 · Someone pays cash for your old phone. Would you check it?
  { const st = cut(0), ch = Wd('check', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: room soft; a fan of five £20 notes in the middle; hook THEY PAID IN CASH / WOULD YOU CHECK IT?', draw(lt, d, t) {
      blurRoom(t); fan(540, 1020 - lt * 10, 560 * lerp(1, 1.05, lt / d), 5); hookCard('THEY PAID IN CASH', 'WOULD YOU CHECK IT?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + ch, 'tock', { gain: 0.35 }); }

  // 1 · Jack sells his phone. The buyer counts out ten twenties, and leaves fast.
  { const st = cut(1), by = Wd('buyer', 1) - st, co = Wd('counts', 1) - st, lv = Wd('leaves', 1) - st;
    add({ id: 'S02', at: st, note: 'Jack at his laptop (pill JACK), then his listing "Phone £200 Listed ✓"; on "counts" notes drop one by one with a counter to 10 × £20 = £200; on "leaves" sunny street: the buyer walks off fast past Jack at his door', draw(lt, d, t) {
      if (lt < by - 0.25) { face(lt, by, { head: [10, 6, -4] }); pill('JACK', 540, 340, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', DARK, 64); }
      else if (lt < co - 0.1) { LT.draw(listing); shoulder(lt, d); screenCard(listing, seg(lt, by - 0.25, by), 960); pill('SELLING HIS OLD PHONE', 540, 400, 1, INK, YEL, 54); }
      else if (lt < lv - 0.1) { blurRoom(t); const k = clamp((lt - co + 0.1) / Math.max(0.3, lv - co - 0.3)), n = Math.max(1, Math.ceil(k * 10));
        for (let i = 0; i < n; i++) noteAt(540 + Math.sin(i * 2.1) * 40, 1000 - i * 14, 600, Math.sin(i * 1.7) * 0.18); pill(`${n} × £20`, 540, 400, 1, '#FFFFFF', DARK, 70); if (n === 10) pill('= £200 CASH', 540, 540, 1, INK, YEL, 60); }
      else { const q = lt - lv + 0.1; jack2.group.position.set(-0.6, 0, -0.35); jack2.group.rotation.set(0, 0.4, 0); jack2.pose({ shL: [8, 0, 6], shR: [8, 0, -6], head: [0, 20, 0] });
        buyer.group.rotation.set(0, Math.PI / 2, 0); buyer.group.position.set(-0.4 + q * 1.3, 0, 6.0); walkPose(buyer, q * 9);
        cam.position.set(0.3 + q * 0.3, 1.6, 12.0); cam.lookAt(0.2 + q * 0.4, 1.2, 3.0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL(); pill('…AND LEAVES FAST', 540, 400, eob(seg(q, 0.05, 0.3)), '#FFFFFF', DARK, 60); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + by - 0.25, 'whoosh', { gain: 0.3 }); for (let i = 0; i < 10; i++) cue(st + co + i * Math.max(0.3, lv - co - 0.3) / 10, 'tock', { gain: 0.2 }); cue(st + lv - 0.1, 'whoosh', { gain: 0.4 }); }

  // 2 · At the bank: fake. And the Bank of England won't refund fake notes.
  { const st = cut(2), fk = Wd('fake.', 2) - st, rf = Wd('refund', 2) - st;
    add({ id: 'S03', at: st, note: 'bank counter: Jack hands the notes to the cashier; on "fake" a big note with stamp FAKE; on "refund" red row NO REFUND FOR FAKE NOTES + pill £200 LOST', draw(lt, d, t) {
      clerk.group.position.set(1.5, 0, 0); clerk.group.rotation.set(0, -Math.PI / 2, 0); clerk.pose({ shL: [30, 0, 6], elL: 40, shR: [30, 0, -6], elR: 40, head: [8, 0, 0] });
      jack3.group.position.set(0.42, 0, 0.1); jack3.group.rotation.set(0, Math.PI / 2, 0); jack3.pose({ shR: [55, 0, -4], elR: 30, head: [0, 0, 0] });
      cam.position.copy(lerpV(V3(0.9, 1.65, 5.4), V3(0.95, 1.6, 4.9), eio(clamp(lt / d)))); cam.lookAt(0.95, 1.1, 0); E.render(SH.scene, cam, { ...IN, focus: 5.1, exposure: 0.9 }); BL();
      if (lt < fk - 0.15) { noteAt(555, 935, 190, 0.12); noteAt(565, 925, 190, 0.05); } if (lt < fk - 0.15) pill('AT THE BANK', 540, 400, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', DARK, 60);
      else { const k = seg(lt, fk - 0.15, fk + 0.1); noteAt(540, 860, 760 * lerp(0.9, 1, eob(k)), -0.06, { fake: 1 }); stamp('FAKE', 540, 860, seg(lt, fk - 0.1, fk + 0.2), 150);
        if (lt > rf - 0.3) { checkRow('NO REFUND FOR FAKE NOTES', 1150, seg(lt, rf - 0.3, rf), false, 48); pill('£200 LOST', 540, 420, eob(seg(lt, rf, rf + 0.3)), '#FFFFFF', RED, 66); } }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + fk - 0.1, 'pop', { gain: 0.5 }); cue(st + rf - 0.3, 'pop', { gain: 0.4 }); }

  // 3 · Police warned sellers this month. Tilt each twenty: "Twenty" should flip to "Pounds".
  { const st = cut(3), ti = Wd('Tilt', 3) - st, po = Wd('"Pounds".', 3) - st;
    add({ id: 'S04', at: st, note: 'room soft; pill POLICE WARNING · DEC 2026 / SELLERS, CHECK CASH; on "Tilt" a big note tilts back and forth, its foil patch reads TWENTY then flips to POUNDS on "Pounds"; green row TILT: TWENTY → POUNDS', draw(lt, d, t) {
      blurRoom(t + 3);
      if (lt < ti - 0.15) { pill('POLICE WARNING · DEC 2026', 540, 520, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', '#1D4E9A', 58); pill('SELLERS: CHECK THE CASH', 540, 660, eob(seg(lt, 0.4, 0.7)), INK, YEL, 54); noteAt(540, 1020, 620, 0); }
      else { const q = lt - ti + 0.15, sy = 0.72 + 0.28 * Math.cos(q * 4.2); noteAt(540, 920, 820, Math.sin(q * 2.1) * 0.05, { holo: lt > po - 0.25 ? 1 : 0 }, sy);
        pill(lt > po - 0.25 ? 'POUNDS ✓' : 'TWENTY…', 540, 480, 1, '#FFFFFF', lt > po - 0.25 ? GREEN : DARK, 64); checkRow('TILT: TWENTY → POUNDS', 1220, seg(lt, po - 0.25, po + 0.05), true, 52); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 0.1, 'pop', { gain: 0.35 }); cue(st + ti - 0.15, 'whoosh', { gain: 0.35 }); cue(st + po - 0.25, 'sparkle', { gain: 0.4 }); }

  // 4 · Feel for raised print. Or ask for a bank transfer, and wait until it lands.
  { const st = cut(4), or = Wd('Or', 4) - st, la = Wd('lands.', 4) - st;
    add({ id: 'S05', at: st, note: 'room soft; a note with a finger rubbing the raised strip, which glows; green row FEEL THE RAISED PRINT; on "Or" Jack\'s bank app: Waiting for payment…, then +£200.00 bank transfer arrives on "lands"; green row WAIT TILL IT LANDS', draw(lt, d, t) {
      blurRoom(t + 5);
      if (lt < or - 0.15) { noteAt(540, 900, 820, 0, { raised: 0.5 + 0.5 * Math.sin(lt * 9) }); finger(ctx, 540 + Math.sin(lt * 6) * 90, 900 + 820 * 0.53 * 0.18, 1); checkRow('FEEL THE RAISED PRINT', 1240, seg(lt, 0.1, 0.4), true, 52); }
      else { phone2d(540, 1000, 1.0, (g, w, h) => bank(g, w, h, seg(lt, la - 0.3, la))); pill('OR: BANK TRANSFER', 540, 340, eob(seg(lt, or - 0.15, or + 0.15)), '#FFFFFF', GREEN, 56); checkRow('HAND OVER WHEN IT LANDS', 470, seg(lt, la - 0.3, la), true, 46); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 0.1, 'pop', { gain: 0.35 }); cue(st + or - 0.15, 'whoosh', { gain: 0.35 }); cue(st + la - 0.3, 'sparkle', { gain: 0.4 }); }

  // 5 · Comment CASH, and I'll send you the checklist.
  { const st = cut(5), ky = Wd('CASH,', 5) - st;
    add({ id: 'S06', at: st, note: 'room soft; COMMENT CASH card ("I\'ll DM you the cash checklist")', draw(lt, d, t) { blurRoom(t + 7); commentCard('CASH', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the cash checklist"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); }

  // 6 · Send this to anyone selling online. Follow for more.
  { const st = cut(6), se = Wd('selling', 6) - st, fo = Wd('Follow', 6) - st;
    add({ id: 'S07', at: st, note: 'sunny street: Jack walks towards us, relaxed; pills SEND THIS TO / ANYONE SELLING ONLINE, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      jack2.group.rotation.set(0, 0, 0); jack2.group.position.set(0.1, 0, 0.6 + lt * 0.55); walkPose(jack2, lt * 5); buyer.group.position.set(40, 0, 0);
      cam.position.set(0.5, 1.6, 8.2 + lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) { pill('SEND THIS TO', 540, 340, eob(seg(lt, 0.05, 0.3)), INK, YEL, 60); pill('ANYONE SELLING ONLINE', 540, 460, eob(seg(lt, se - 0.15, se + 0.15)), '#FFFFFF', DARK, 54); }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + se, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
