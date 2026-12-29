// SCAM ALERT · THE FAKE STUDENT FINANCE TEXT (UK) : SecureWithVikash, Deep Dive 3D (bright student room, sunny house front).
// Frame 1 = a "Student Finance" text about the January payment on Maya's phone + hook A "STUDENT FINANCE" TEXT / WOULD YOU TAP IT?; SCAM ALERT pill from 3 s.
// Maya, the text and the link are made up (based on SLC's own description of the scam). Source: GOV.UK / SLC 22 Dec 2026.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, screenCard, finger, longHair, walkPose, sit } from './core/reelkit.js';

const LINK = 'sfe-payment-check.info';
function statusBar(g, w, dark = false) { const c = dark ? '#FFFFFF' : INK; T(g, '9:41', 30, 34, 20, c, 800); for (let i = 0; i < 4; i++) { g.fillStyle = c; g.fillRect(w - 110 + i * 14, 44 - i * 6, 9, 6 + i * 6); } T(g, '5G', w - 40, 34, 18, c, 900); }
/** lock screen with the text as a notification */
function lock(g, w, h, k = 1) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8EC5E8'); gr.addColorStop(1, '#4E7FB0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); statusBar(g, w, true);
  T(g, '9:41', w / 2, 190, 92, '#FFF', 300, 'center'); T(g, 'Wednesday 30 December', w / 2, 258, 22, '#EAF2FB', 700, 'center');
  if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); g.translate(0, (1 - eo(clamp(k * 2))) * -40); rr(g, 18, 330, w - 36, 190, 26, 'rgba(255,255,255,0.95)');
  T(g, '💬 Messages · now', 40, 362, 18, '#5B6577', 800); T(g, 'StudentFinance', 40, 398, 24, INK, 900); ['There is an issue with your', 'January payment. Urgent', 'action needed: ' + LINK.slice(0, 9) + '…'].forEach((s, i) => T(g, s, 40, 436 + i * 28, 20, INK, 700)); g.restore();
}
/** the full SMS; hl = 24 hours highlight, cl = closes highlight */
function sms(g, w, h, hl = 0, cl = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); statusBar(g, w); g.fillStyle = '#F2F3F7'; g.fillRect(0, 60, w, 90); T(g, 'StudentFinance', w / 2, 92, 24, INK, 900, 'center'); T(g, 'Text message · Today 9:41', w / 2, 124, 16, '#5B6577', 700, 'center');
  rr(g, 18, 180, w - 70, 330, 26, '#E9E9EB'); const ls = ['There is a problem with your', 'January payment. Update your', 'bank details within', '24 hours or your account', 'will be closed:'];
  if (hl > 0) rr(g, 34, 180 + 26 + 3 * 40 - 18, 150, 38, 10, `rgba(255,212,59,${0.9 * clamp(hl)})`); if (cl > 0) rr(g, 34, 180 + 26 + 4 * 40 - 18, 210, 38, 10, `rgba(214,40,57,${0.35 * clamp(cl)})`);
  ls.forEach((s, i) => T(g, s, 40, 206 + i * 40, 23, INK, 700)); T(g, LINK, 40, 206 + 5 * 40 + 6, 23, '#1D70B8', 800);
}
/** fake copy page; fill 0..1 types sort code + account; bad = red reveal */
function fakePage(g, w, h, fill = 0, bad = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); statusBar(g, w); rr(g, 14, 62, w - 28, 44, 22, bad > 0 ? `rgba(214,40,57,${0.15 + 0.6 * clamp(bad)})` : '#EEF1F6'); T(g, '🔒 ' + LINK, w / 2, 84, 18, bad > 0.5 ? '#FFF' : INK, 800, 'center');
  g.fillStyle = '#0B0C0C'; g.fillRect(0, 118, w, 64); T(g, 'Student Finance', 22, 150, 24, '#FFF', 900); g.fillStyle = '#1D70B8'; g.fillRect(0, 182, w, 8);
  T(g, 'Confirm your bank details', 22, 230, 26, INK, 900); T(g, 'to receive your January payment', 22, 264, 18, '#5B6577', 700);
  const f = (y, lab, val) => { T(g, lab, 22, y, 18, INK, 800); g.strokeStyle = '#0B0C0C'; g.lineWidth = 3; g.strokeRect(22, y + 16, w - 44, 50); T(g, val, 36, y + 42, 24, INK, 800); };
  f(300, 'Sort code', '20-45-87'.slice(0, Math.ceil(8 * clamp(fill * 2)))); f(390, 'Account number', '41926380'.slice(0, Math.ceil(8 * clamp(fill * 2 - 1))));
  rr(g, 22, 490, 160, 56, 6, '#00703C'); T(g, 'Continue', 102, 518, 22, '#FFF', 900, 'center');
}
/** the real login (laptop card 880x560) */
function realLogin(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); rr(g, 20, 14, w - 40, 50, 25, '#EEF1F6'); T(g, '🔒 www.gov.uk › student finance account', w / 2, 40, 24, INK, 800, 'center');
  g.fillStyle = '#0B0C0C'; g.fillRect(0, 76, w, 80); T(g, 'GOV.UK', 40, 116, 38, '#FFF', 900); g.fillStyle = '#1D70B8'; g.fillRect(0, 156, w, 10);
  T(g, 'Sign in to your student finance account', 40, 220, 34, INK, 900); g.strokeStyle = '#0B0C0C'; g.lineWidth = 3; g.strokeRect(40, 270, w - 80, 64); T(g, 'maya.k@'.slice(0, Math.ceil(7 * clamp(k * 2))), 56, 302, 28, INK, 700);
  rr(g, 40, 370, 200, 70, 6, '#00703C'); T(g, 'Sign in', 140, 405, 28, '#FFF', 900, 'center'); if (k > 0.75) { rr(g, 280, 370, w - 320, 70, 35, '#E8F5EC'); T(g, '✓ No messages about your payment', 300, 405, 24, GREEN, 900); }
}
/** forward to 7726 */
function forward(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); statusBar(g, w); g.fillStyle = '#F2F3F7'; g.fillRect(0, 60, w, 90); T(g, 'Forward message', w / 2, 105, 24, INK, 900, 'center');
  T(g, 'To:', 24, 190, 24, '#5B6577', 800); rr(g, 70, 166, 130, 48, 24, YEL); T(g, '7726'.slice(0, Math.ceil(4 * clamp(k * 2))), 135, 190, 28, INK, 900, 'center');
  rr(g, 18, 240, w - 70, 120, 22, '#E9E9EB'); T(g, 'There is a problem with your', 36, 276, 20, '#5B6577', 700); T(g, 'January payment…', 36, 306, 20, '#5B6577', 700);
  if (k > 0.7) { rr(g, 24, 400, w - 48, 90, 24, GREEN); T(g, '✓ Sent to 7726 (free)', w / 2, 445, 26, '#FFF', 900, 'center'); }
}
function never(lt, a, b) {
  ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(110, 560, 860, 230, 46); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, 'STUDENT FINANCE', 540, 630, 52, '#5B6577', 900, 'center'); T(ctx, 'NEVER ASKS FOR', 540, 715, 66, RED, 900, 'center'); ctx.restore();
  checkRow('BANK DETAILS BY TEXT', 920, seg(lt, a - 0.2, a + 0.1), false, 54); checkRow('BANK DETAILS BY EMAIL', 1110, seg(lt, b - 0.2, b + 0.1), false, 54);
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const look = { skin: '#9C6B4A', shirt: '#D9822B', pants: '#2E3550', hair: '#17100B', iris: '#2A1A10' };
  const R = CY.studyRoom(E), maya = new Human(look); R.scene.add(maya.group); longHair(maya, look.hair);
  const HF = CY.houseFront(E, { doorNum: '7' }), maya2 = new Human(look); HF.scene.add(maya2.group); longHair(maya2, look.hair);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (o = {}) => { maya.group.position.set(0.3, 0, -0.2); maya.group.rotation.set(0, Math.PI, 0); sit(maya, o); };
  const face = (lt, d, o = {}) => { seat({ head: [10, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.8, 1.49, -1.36), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65); };
  const over = (lt, d) => { const a = Math.sin(lt * 14) * 4; seat({ shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], head: [8, 0, 0] }); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.75, 1.5, 0.05), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.92, -1.0); room(1.4, { aperture: 0.004 }); };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  R.laptop.draw((g, w, h) => { g.fillStyle = '#EAF2FB'; g.fillRect(0, 0, w, h); T(g, '📚 Essay draft: due 8 Jan', 40, 60, 34, INK, 900); });

  // 0 · Student Finance texts about your January payment. Would you tap it?
  { const st = cut(0), ja = Wd('january', 0) - st, tp = Wd('tap', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: room soft; big phone lock screen with a "StudentFinance" text: issue with your January payment, urgent action needed, link; on "tap" a finger hovers over it; hook A "STUDENT FINANCE" TEXT / WOULD YOU TAP IT?', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 1010 - lt * 8, 0.8, (g, w, h) => { lock(g, w, h, 1); if (lt > tp - 0.3) finger(g, 250, 470, seg(lt, tp - 0.3, tp + 0.2)); if (lt > ja - 0.2) { g.save(); g.strokeStyle = `rgba(255,212,59,${seg(lt, ja - 0.2, ja + 0.2)})`; g.lineWidth = 5; g.beginPath(); g.roundRect(18, 330, w - 36, 190, 26); g.stroke(); g.restore(); } }); hookCard('A "STUDENT FINANCE" TEXT', 'WOULD YOU TAP IT?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + ja, 'tock', { gain: 0.3 }); cue(st + tp, 'tock', { gain: 0.35 }); }

  // 1 · Maya's phone buzzes: a problem with her payment. Fix it in twenty-four hours, or the account closes.
  { const st = cut(1), pr = Wd('problem', 1) - st, tw = Wd('twenty', 1) - st, cl = Wd('closes', 1) - st;
    add({ id: 'S02', at: st, note: 'Maya at her desk; her phone buzzes (small phone shaking, pill MAYA\'S PHONE BUZZES); on "problem" the full text: problem with your January payment, update bank details within 24 hours or account closed + link; "24 hours" highlighted yellow on "twenty", pill 24-HOUR DEADLINE; "will be closed" red on "closes", pill PRESSURE', draw(lt, d, t) {
      if (lt < pr - 0.2) { face(lt, pr, { head: [16, 10, 0] }); phone2d(280, 1020, 0.44, (g, w, h) => lock(g, w, h, 1), Math.sin(lt * 60) * 0.04); pill("MAYA'S PHONE BUZZES", 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 60); }
      else { blurRoom(t); phone2d(540, 960 - (lt - pr) * 6, 0.98, (g, w, h) => sms(g, w, h, seg(lt, tw - 0.2, tw + 0.1), seg(lt, cl - 0.2, cl + 0.1))); if (lt < tw - 0.2) pill('A PAYMENT PROBLEM?', 540, 340, eob(seg(lt, pr - 0.2, pr + 0.1)), '#FFFFFF', DARK, 60); else if (lt < cl - 0.2) pill('24-HOUR DEADLINE', 540, 340, eob(seg(lt, tw - 0.2, tw + 0.1)), INK, YEL, 64); else pill('PRESSURE', 540, 340, eob(seg(lt, cl - 0.2, cl + 0.1)), '#FFFFFF', RED, 70); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.2, 'tock', { gain: 0.3 }); cue(st + pr - 0.2, 'whoosh', { gain: 0.35 }); cue(st + tw - 0.2, 'pop', { gain: 0.4 }); cue(st + cl - 0.2, 'pop', { gain: 0.45 }); }

  // 2 · The page looks real. It's a copy, built to grab her bank details.
  { const st = cut(2), co = Wd('copy', 2) - st, gr = Wd('grab', 2) - st;
    add({ id: 'S03', at: st, note: 'big phone: a page that looks official (black header "Student Finance", "Confirm your bank details", sort code + account boxes); pill LOOKS REAL; on "copy" address bar turns red (' + LINK + '), stamp FAKE COPY; on "grab" sort code and account number type in, pill → TO THE SCAMMER', draw(lt, d, t) {
      blurRoom(t + 2); phone2d(540, 980, 0.98, (g, w, h) => fakePage(g, w, h, seg(lt, gr - 0.3, d - 0.3), seg(lt, co - 0.2, co + 0.2)));
      if (lt < co - 0.2) pill('LOOKS REAL…', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 66); else if (lt < gr - 0.3) pill('WRONG ADDRESS', 540, 340, eob(seg(lt, co - 0.2, co + 0.1)), '#FFFFFF', RED, 66); else pill('BANK DETAILS → SCAMMER', 540, 340, eob(seg(lt, gr - 0.3, gr)), '#FFFFFF', RED, 56);
      stamp('FAKE COPY', 540, 900, seg(lt, co, co + 0.3), 90, RED);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + co, 'pop', { gain: 0.45 }); for (let i = 0; i < 8; i++) cue(st + gr - 0.2 + i * 0.13, 'tock', { gain: 0.18 }); }

  // 3 · Student Finance never asks for your bank details by text or email.
  { const st = cut(3), tx = Wd('text', 3) - st, em = Wd('email', 3) - st;
    add({ id: 'S04', at: st, note: 'room soft; card STUDENT FINANCE NEVER ASKS FOR; red-cross rows BANK DETAILS BY TEXT (on "text") and BANK DETAILS BY EMAIL (on "email")', draw(lt, d, t) { blurRoom(t + 4); never(lt, tx, em); } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + tx - 0.15, 'pop', { gain: 0.4 }); cue(st + em - 0.15, 'pop', { gain: 0.4 }); }

  // 4 · Don't tap. Log in to your account yourself, and forward the text to seven seven two six.
  { const st = cut(4), lg = Wd('log', 4) - st, fw = Wd('forward', 4) - st, sv = Wd('seven', 4) - st;
    add({ id: 'S05', at: st, note: 'Maya puts the phone face down (stamp DON\'T TAP); on "Log" over her shoulder: laptop card GOV.UK › sign in to your student finance account, ✓ no messages about your payment; pill LOG IN YOURSELF; on "forward" phone: Forward message To: 7726, ✓ sent; pill FORWARD TO 7726', draw(lt, d, t) {
      if (lt < lg - 0.15) { blurRoom(t); phone2d(540, 980, 0.9, (g, w, h) => sms(g, w, h, 0, 0)); stamp("DON'T TAP", 540, 980, seg(lt, 0.05, 0.3), 110, RED); }
      else if (lt < fw - 0.15) { const f = (g, w, h) => realLogin(g, w, h, seg(lt, lg, fw - 0.4)); R.laptop.draw(f); over(lt - lg, fw - lg); screenCard(f, 1, 980); pill('LOG IN YOURSELF', 540, 400, eob(seg(lt, lg - 0.15, lg + 0.15)), '#FFFFFF', GREEN, 64); }
      else { blurRoom(t); phone2d(540, 980, 0.98, (g, w, h) => forward(g, w, h, seg(lt, sv - 0.1, d - 0.2))); pill('FORWARD TO 7726', 540, 340, eob(seg(lt, fw - 0.15, fw + 0.15)), '#FFFFFF', GREEN, 66); }
    } });
    cue(st, 'pop', { gain: 0.45 }); cue(st + lg - 0.15, 'whoosh', { gain: 0.4 }); cue(st + fw - 0.15, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 4; i++) cue(st + sv - 0.1 + i * 0.18, 'tock', { gain: 0.25 }); cue(cut(5) - 0.5, 'sparkle', { gain: 0.35 }); }

  // 5 · Comment LOAN for the checklist, and send this to a student.
  { const st = cut(5), ky = Wd('loan', 5) - st, se = Wd('send', 5) - st;
    add({ id: 'S06', at: st, note: 'room soft; COMMENT LOAN card ("I\'ll DM you the checklist"); on "send" pill SEND THIS TO A STUDENT', draw(lt, d, t) { blurRoom(t + 6); commentCard('LOAN', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the checklist"); if (lt > se - 0.2) pill('SEND THIS TO A STUDENT', 540, 1190, eob(seg(lt, se - 0.2, se + 0.1)), '#FFFFFF', '#1D70B8', 52); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); cue(st + se - 0.2, 'pop', { gain: 0.4 }); }

  // 6 · Follow for more.
  { const st = cut(6), fo = Wd('follow', 6) - st;
    add({ id: 'S07', at: st, note: 'sunny street: Maya walks from her front door (7) towards us, phone in pocket; pills FOLLOW @SecureWithVikash', draw(lt, d, t) {
      maya2.group.rotation.set(0, 0, 0); maya2.group.position.set(0.1, 0, 0.9 + lt * 0.55); walkPose(maya2, lt * 5); cam.position.set(0.5, 1.6, 8.2 + lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
