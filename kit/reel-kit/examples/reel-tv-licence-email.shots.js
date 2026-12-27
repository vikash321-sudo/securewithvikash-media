// SCAM ALERT · THE FAKE TV LICENCE "PAYMENT FAILED" EMAIL (UK) : SecureWithVikash, Deep Dive 3D (bright study room, sunny street).
// Frame 1 = the fake email on a phone + YOUR TV LICENCE PAYMENT FAILED / WOULD YOU CLICK?; reveal (Dear Customer + wrong link) by ~55%.
// Dave is made up; the sender and link are fake and masked (***). No real TV Licensing branding is drawn.
// Sources: TV Licensing "How to spot and report TV Licence scams"; Which? (May 2023); Action Fraud alert.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, finger, walkPose, sit } from './core/reelkit.js';

const FROM = 'licence-billing@tv-renew-uk.***', LINK = 'tv-licence-update.***/pay';

/** the scam email. o: { dear: highlight k, link: link-preview k, tap: finger on button k } */
function mail(g, w, h, o = {}) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F1F3F7'; g.fillRect(0, 0, w, 64); T(g, '‹ Inbox', 20, 34, 20, '#1D70B8', 800);
  g.fillStyle = '#3B5BA9'; g.beginPath(); g.arc(46, 112, 24, 0, 7); g.fill(); T(g, 'TV', 46, 113, 18, '#FFF', 900, 'center');
  T(g, 'TV Licence', 84, 100, 20, INK, 900); T(g, FROM, 84, 128, 14, '#5B6577', 700);
  T(g, 'Your payment failed', 20, 186, 28, INK, 900);
  const dk = clamp((o.dear || 0) * 2); if (dk > 0) { g.fillStyle = `rgba(214,40,57,${0.2 * dk})`; g.fillRect(14, 216, 190, 38); }
  T(g, 'Dear Customer,', 20, 236, 20, dk > 0.3 ? RED : '#333B4D', dk > 0.3 ? 900 : 600);
  T(g, "We couldn't take your latest", 20, 280, 19, '#333B4D', 600); T(g, 'payment. Update your bank', 20, 308, 19, '#333B4D', 600); T(g, 'details today or your licence', 20, 336, 19, '#333B4D', 600); T(g, 'may be cancelled.', 20, 364, 19, '#333B4D', 600);
  rr(g, 20, 400, w - 40, 64, 14, '#3B5BA9'); T(g, 'Update bank details', w / 2, 433, 22, '#FFF', 900, 'center');
  if (o.tap > 0) finger(g, w / 2 + 60, 433, o.tap);
  const lk = clamp((o.link || 0) * 3); if (lk > 0) { g.save(); g.globalAlpha = lk; rr(g, 10, 486, w - 20, 70, 14, '#2B2F3A'); T(g, 'Link goes to:', 26, 506, 14, '#C9D1E0', 700); T(g, LINK, 26, 534, 19, '#FF8A95', 900); g.restore(); }
}
/** the copycat page (looks official, asks for bank details) */
function fakePage(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); rr(g, 12, 20, w - 24, 44, 22, '#E6E8EE'); T(g, LINK, 30, 43, 16, '#5B6577', 700);
  g.fillStyle = '#3B5BA9'; g.fillRect(0, 80, w, 70); T(g, 'TV Licence', 24, 116, 26, '#FFF', 900);
  T(g, 'Update your payment', 24, 196, 24, INK, 900);
  [['Full name', 'Dave Hughes'], ['Sort code', '•• - •• - ••'], ['Account number', '••••••••'], ['Card number', '•••• •••• •••• ••••']].forEach(([l, v], i) => { const y = 240 + i * 96; T(g, l, 24, y, 16, '#5B6577', 800); rr(g, 24, y + 14, w - 48, 52, 10, '#F1F3F7'); const kk = clamp(k * 5 - i); if (kk > 0) T(g, v, 40, y + 41, 19, INK, 800); });
  rr(g, 24, 640, w - 48, 60, 30, '#3B5BA9'); T(g, 'Confirm', w / 2, 671, 22, '#FFF', 900, 'center');
}
/** typing the real address and signing in (k typing, step 1 = sign-in page) */
function realSite(g, w, h, k, step) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); rr(g, 12, 20, w - 24, 44, 22, '#E6E8EE');
  const url = 'tvlicensing.co.uk'; T(g, '🔒 ' + url.slice(0, Math.ceil(url.length * clamp(k))), 30, 43, 18, INK, 800);
  if (step === 0) { if (k < 1 && Math.floor(k * 12) % 2 === 0) { g.fillStyle = INK; g.fillRect(30 + 20 + 9.5 * Math.ceil(url.length * clamp(k)), 32, 2, 22); } T(g, 'Type it yourself', w / 2, 300, 22, '#9AA3B2', 700, 'center'); return; }
  T(g, 'Sign in', 24, 130, 30, INK, 900); T(g, 'Check your licence or payment plan', 24, 170, 16, '#5B6577', 700);
  T(g, 'Email', 24, 220, 16, '#5B6577', 800); rr(g, 24, 234, w - 48, 52, 10, '#F1F3F7'); T(g, 'Licence number', 24, 316, 16, '#5B6577', 800); rr(g, 24, 330, w - 48, 52, 10, '#F1F3F7');
  rr(g, 24, 420, w - 48, 60, 30, GREEN); T(g, 'Sign in', w / 2, 451, 22, '#FFF', 900, 'center');
}
/** forward to report@phishing.gov.uk; k typing, send press */
function fwd(g, w, h, k, send = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F1F3F7'; g.fillRect(0, 0, w, 64); T(g, 'Forward', 20, 34, 22, INK, 900);
  T(g, 'To:', 20, 104, 18, '#5B6577', 800); const to = 'report@phishing.gov.uk'; T(g, to.slice(0, Math.ceil(to.length * clamp(k))), 62, 104, 19, '#1D70B8', 900);
  g.fillStyle = '#E3E7EE'; g.fillRect(20, 128, w - 40, 2); T(g, 'Fwd: Your payment failed', 20, 164, 18, INK, 800);
  rr(g, 20, 192, w - 40, 150, 12, '#F6F7F9'); T(g, '---- Forwarded message ----', 34, 222, 14, '#8A93A5', 700); T(g, `From: ${FROM}`, 34, 252, 13, '#5B6577', 700); T(g, 'Dear Customer,', 34, 282, 14, '#5B6577', 700);
  const sp = clamp(send * 2); rr(g, w - 170, 370, 150, 60, 30, sp > 0.5 ? GREEN : '#1D70B8'); T(g, sp > 0.5 ? 'Sent ✓' : 'Send', w - 95, 401, 22, '#FFF', 900, 'center');
  if (send > 0 && send < 0.8) finger(g, w - 95, 401, clamp(send * 2));
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const look = { skin: '#C68B62', shirt: '#B5553A', pants: '#3A3F4A', hair: '#2A2420', iris: '#3A2A1A' };
  const R = CY.studyRoom(E), dave = new Human(look); R.scene.add(dave.group);
  const HF = CY.houseFront(E, { doorNum: '7' }), dave2 = new Human(look); HF.scene.add(dave2.group);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (o = {}) => { dave.group.position.set(0.3, 0, -0.2); dave.group.rotation.set(0, Math.PI, 0); sit(dave, o); };
  const face = (lt, d, o = {}) => { seat({ head: [16, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.75, 1.48, -1.3), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.2, -0.2); room(1.65, { aperture: 0.003 }); };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  R.laptop.draw((g, w, h) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, '📧 Inbox', 40, 60, 34, INK, 900); T(g, 'Your payment failed', 40, 140, 44, RED, 900); });

  // 0 · Your TV Licence payment failed. Would you click to fix it?
  { const st = cut(0), wo = Wd('would', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: room soft; phone with the scam email "Your payment failed"; hook YOUR TV LICENCE PAYMENT FAILED / WOULD YOU CLICK?; a finger hovers the button from "would"', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 1010 - lt * 8, 1.05, (g, w, h) => mail(g, w, h, { tap: seg(lt, wo, wo + 0.8) * 0.6 })); hookCard('"YOUR TV LICENCE PAYMENT FAILED"', 'WOULD YOU CLICK?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); }

  // 1 · Dave gets this email, with a link to update his bank details.
  { const st = cut(1), em = Wd('email', 1) - st, ba = Wd('bank', 1) - st;
    add({ id: 'S02', at: st, note: 'Dave at his desk looks down at his phone (pill DAVE GETS THIS EMAIL); on "bank" the email: finger presses Update bank details (pill "UPDATE YOUR BANK DETAILS")', draw(lt, d, t) {
      if (lt < ba - 0.4) { face(lt, ba); pill('DAVE GETS THIS EMAIL', 540, 340, eob(seg(lt, em - 0.3, em)), '#FFFFFF', DARK, 58); }
      else { blurRoom(t); phone2d(540, 980, 1.15, (g, w, h) => mail(g, w, h, { tap: seg(lt, ba, ba + 0.5) })); pill('"UPDATE YOUR BANK DETAILS"', 540, 300, eob(seg(lt, ba - 0.4, ba - 0.1)), '#FFFFFF', RED, 50); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ba - 0.4, 'whoosh', { gain: 0.35 }); cue(st + ba + 0.3, 'tock', { gain: 0.35 }); }

  // 2 · It looks real. But two things give it away.
  { const st = cut(2), re = Wd('real', 2) - st, tw = Wd('two', 2) - st;
    add({ id: 'S03', at: st, note: 'the copycat page: blue header "TV Licence", fields sort code / account number / card fill in (pill LOOKS REAL); on "two" pills 1 ? and 2 ? pop with 2 THINGS GIVE IT AWAY', draw(lt, d, t) {
      blurRoom(t + 2); phone2d(540, 1000, 1.1, (g, w, h) => fakePage(g, w, h, seg(lt, 0.1, tw)));
      pill('LOOKS REAL…', 540, 300, eob(seg(lt, re - 0.3, re)), INK, YEL, 56); pill('2 THINGS GIVE IT AWAY', 540, 410, eob(seg(lt, tw - 0.1, tw + 0.2)), '#FFFFFF', RED, 52);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + re, 'pop', { gain: 0.35 }); cue(st + tw, 'pop', { gain: 0.4 }); }

  // 3 · It says Dear Customer, not his name. And the link isn't TV Licensing's own site.
  { const st = cut(3), de = Wd('dear', 3) - st, li = Wd('link', 3) - st, ow = Wd('own', 3) - st;
    add({ id: 'S04', at: st, note: 'the email again: "Dear Customer," turns red (pill 1 · "DEAR CUSTOMER", NOT HIS NAME); on "link" the link preview bar shows tv-licence-update.***/pay in red (pill 2 · LINK ISN\'T TVLICENSING.CO.UK)', draw(lt, d, t) {
      blurRoom(t + 4); phone2d(540, 1000, 1.15, (g, w, h) => mail(g, w, h, { dear: seg(lt, de - 0.1, de + 0.3), link: seg(lt, li - 0.1, li + 0.4) }));
      pill('1 · "DEAR CUSTOMER", NOT HIS NAME', 540, 300, eob(seg(lt, de - 0.2, de + 0.1)), '#FFFFFF', RED, 44);
      pill("2 · LINK ISN'T TVLICENSING.CO.UK", 540, 410, eob(seg(lt, li - 0.2, li + 0.1)), '#FFFFFF', RED, 44);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + de, 'pop', { gain: 0.45 }); cue(st + li, 'pop', { gain: 0.45 }); }

  // 4 · Don't click. Go to tvlicensing dot co dot uk yourself and sign in.
  { const st = cut(4), go = Wd('go', 4) - st, yo = Wd('yourself', 4) - st, si = Wd('sign', 4) - st;
    add({ id: 'S05', at: st, note: 'Dave sits back, calm (red-cross row DON\'T CLICK THE LINK); on "go" phone browser: tvlicensing.co.uk is typed letter by letter; on "sign" the sign-in page "Check your licence or payment plan" (pill TYPE IT YOURSELF)', draw(lt, d, t) {
      if (lt < go - 0.2) { face(lt, go, { head: [24, -4, 0] }); checkRow("DON'T CLICK THE LINK", 1180, seg(lt, 0, 0.3), false, 52); }
      else { blurRoom(t + 6); phone2d(540, 1000, 1.15, (g, w, h) => realSite(g, w, h, seg(lt, go + 0.1, yo), lt < yo + 0.25 ? 0 : 1)); pill('TYPE IT YOURSELF', 540, 300, eob(seg(lt, go - 0.2, go + 0.1)), '#FFFFFF', GREEN, 56); pill('TVLICENSING.CO.UK', 540, 410, eob(seg(lt, yo - 0.3, yo)), INK, YEL, 52); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st, 'tock', { gain: 0.35 }); cue(st + go - 0.2, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 6; i++) cue(st + go + 0.1 + i * 0.2, 'tock', { gain: 0.12 }); cue(st + si, 'sparkle', { gain: 0.3 }); }

  // 5 · Forward the email to report at phishing dot gov dot uk.
  { const st = cut(5), re = Wd('report', 5) - st;
    add({ id: 'S06', at: st, note: 'phone: Forward screen, report@phishing.gov.uk types in on "report", Send pressed → Sent ✓ (pill FORWARD IT, green)', draw(lt, d, t) {
      blurRoom(t + 8); phone2d(540, 1000, 1.15, (g, w, h) => fwd(g, w, h, seg(lt, re - 0.1, re + 1.3), seg(lt, d - 1.0, d - 0.3)));
      pill('FORWARD IT', 540, 300, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', GREEN, 60); pill('REPORT@PHISHING.GOV.UK', 540, 410, eob(seg(lt, re - 0.2, re + 0.1)), INK, YEL, 46);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 6; i++) cue(st + re + i * 0.2, 'tock', { gain: 0.12 }); cue(st + 3.2, 'sparkle', { gain: 0.3 }); }

  // 6 · Comment TELLY for the checklist, and send this to someone with a new TV.
  { const st = cut(6), ky = Wd('telly', 6) - st, se = Wd('send', 6) - st;
    add({ id: 'S07', at: st, note: 'room soft; COMMENT TELLY card ("I\'ll DM you the checklist"); on "send" pill SEND THIS TO SOMEONE WITH A NEW TV 📺', draw(lt, d, t) {
      blurRoom(t + 10); commentCard('TELLY', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the checklist");
      pill('SEND THIS TO SOMEONE WITH A NEW TV 📺', 540, 1250, eob(seg(lt, se - 0.2, se + 0.1)), '#FFFFFF', DARK, 40);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 5; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); cue(st + se, 'pop', { gain: 0.35 }); }

  // 7 · Follow for more.
  { const st = cut(7), fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'sunny street: Dave walks away from his front door towards us, relaxed; FOLLOW + @SecureWithVikash', draw(lt, d, t) {
      dave2.group.rotation.set(0, 0, 0); dave2.group.position.set(0.1, 0, 0.6 + lt * 0.55); walkPose(dave2, lt * 5); cam.position.set(0.5, 1.6, 8.2 + lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
