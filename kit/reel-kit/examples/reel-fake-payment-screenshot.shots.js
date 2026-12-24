// SCAM ALERT · SELLING AN UNWANTED GIFT? THE FAKE PAYMENT SCREENSHOT : SecureWithVikash, Deep Dive 3D (bright study room, dim scammer room, sunny house front).
// Frame 1 = a buyer's chat with a "Payment sent £180 ✓" screenshot + THEY SENT PROOF THEY PAID / WOULD YOU POST IT?; SCAM ALERT pill from 3 s.
// Mia, the buyer, the item and the prices are a made-up example. Sources: BBC via Express Gazette 22 Dec 2026; Beat the Scam fake-buyer guide.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, screenCard, finger, longHair, walkPose, sit } from './core/reelkit.js';

/** the fake "payment sent" screenshot at x,y size w (aspect 0.62) */
function shot(g, x, y, w, fake = 0) { const h = w * 0.62; g.save(); rr(g, x, y, w, h, 14, '#FFFFFF'); g.strokeStyle = '#D5DBE5'; g.lineWidth = 2; g.beginPath(); g.roundRect(x, y, w, h, 14); g.stroke();
  g.fillStyle = GREEN; g.beginPath(); g.arc(x + w / 2, y + h * 0.28, h * 0.15, 0, 7); g.fill(); T(g, '✓', x + w / 2, y + h * 0.29, h * 0.18, '#FFF', 900, 'center');
  T(g, 'Payment sent', x + w / 2, y + h * 0.58, h * 0.12, '#5B6577', 800, 'center'); T(g, '£180.00', x + w / 2, y + h * 0.8, h * 0.2, INK, 900, 'center');
  if (fake > 0) { g.globalAlpha = clamp(fake * 3); g.strokeStyle = RED; g.lineWidth = 8; g.beginPath(); g.roundRect(x - 4, y - 4, w + 8, h + 8, 16); g.stroke(); } g.restore(); }
/** buyer chat (360x740): n messages */
function chat(g, w, h, n, fake = 0) { g.fillStyle = '#ECE5DD'; g.fillRect(0, 0, w, h); rr(g, 0, 0, w, 96, 0, '#2F6FB5'); T(g, '‹  Buyer · Headphones', 20, 62, 20, '#FFF', 900);
  const bub = (y, s, me = 0) => { g.font = '800 25px Inter'; const tw = g.measureText(s).width + 36, x = me ? w - 16 - tw : 16; rr(g, x, y, tw, 72, 18, me ? '#DCF8C6' : '#FFFFFF'); T(g, s, x + 18, y + 36, 25, INK, 800); };
  if (n >= 1) bub(120, "I've paid 👍"); if (n >= 2) { rr(g, 16, 210, 328, 230, 18, '#FFFFFF'); shot(g, 30, 224, 300, fake); } if (n >= 3) { bub(460, 'Can you post it'); bub(540, 'today? 🙏'); } }
/** Mia's listing on her laptop (880x560); k = new message banner */
function listing(g, w, h, k = 0) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 70); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 26, 35, 9, 0, 7); g.fill(); });
  rr(g, 30, 100, 400, 420, 20, '#EAF2FB'); g.fillStyle = '#1F2A44'; g.lineWidth = 26; g.strokeStyle = '#1F2A44'; g.beginPath(); g.arc(230, 330, 120, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); rr(g, 92, 300, 70, 120, 26, '#D62839'); rr(g, 298, 300, 70, 120, 26, '#D62839');
  T(g, 'Headphones, unwanted gift 🎁', 470, 150, 30, INK, 900); T(g, 'Brand new, still boxed', 470, 200, 26, '#5B6577', 700); T(g, '£180', 470, 280, 64, INK, 900); rr(g, 470, 340, 220, 60, 30, GREEN); T(g, 'Listed ✓', 580, 370, 28, '#FFF', 900, 'center');
  if (k > 0) { g.save(); g.globalAlpha = clamp(k * 3); rr(g, 450, 440 - 20 * eo(clamp(k)), 400, 90, 20, '#1F2A44'); T(g, '💬 New message from Buyer', 475, 470, 24, '#FFF', 900); T(g, '2 minutes after listing', 475, 506, 20, '#BFD0E6', 700); g.restore(); } }
/** scammer's screen (880x560): an image editor; k types the amount */
function editor(g, w, h, k) { g.fillStyle = '#14161C'; g.fillRect(0, 0, w, h); g.fillStyle = RED; g.fillRect(0, 0, w, 70); T(g, 'Image editor', 30, 36, 30, '#FFF', 900); T(g, 'template_payment.png', w - 30, 36, 22, '#FFD9DD', 800, 'right');
  shot(g, 230, 110, 420, 0); g.fillStyle = '#14161C'; g.fillRect(300, 110 + 420 * 0.62 * 0.68, 280, 420 * 0.62 * 0.25); const s = '£180.00'; T(g, s.slice(0, Math.ceil(s.length * clamp(k))), 440, 110 + 420 * 0.62 * 0.8, 52, YEL, 900, 'center');
  rr(g, 290, 420, 300, 70, 35, k >= 1 ? GREEN : '#3A3F4B'); T(g, k >= 1 ? 'Saved ✓' : 'Export', 440, 455, 30, '#FFF', 900, 'center'); }
/** Mia's own banking app (360x740): paid = money arrived */
function bank(g, w, h, paid = 0, tap = 0) { g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); rr(g, 0, 0, w, 170, 0, '#2F6FB5'); T(g, 'My bank', 24, 60, 22, '#FFF', 900); T(g, 'Balance', 24, 108, 18, '#D8E6F7', 700); T(g, paid > 0.5 ? '£420.50' : '£240.50', 24, 142, 34, '#FFF', 900);
  T(g, 'Recent activity', 24, 210, 20, '#5B6577', 900);
  if (paid > 0) { g.save(); g.globalAlpha = clamp(paid * 3); rr(g, 16, 236, w - 32, 90, 18, '#E3F5EA'); T(g, 'From: Buyer', 36, 266, 22, INK, 900); T(g, 'Today', 36, 300, 18, '#5B6577', 700); T(g, '+£180.00', w - 30, 282, 27, GREEN, 900, 'right'); g.restore(); }
  else { rr(g, 16, 236, w - 32, 90, 18, '#FDECEE'); T(g, 'No new payments', w / 2, 281, 30, RED, 900, 'center'); }
  [['Tesco', '-£12.40'], ['Train ticket', '-£23.10']].forEach(([a, b], i) => { rr(g, 16, 346 + i * 104, w - 32, 90, 18, '#FFFFFF'); T(g, a, 36, 391 + i * 104, 20, INK, 800); T(g, b, w - 36, 391 + i * 104, 20, INK, 800, 'right'); }); if (tap > 0) finger(g, w / 2, 281, tap); }

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const DIM = { ...IN, exposure: 0.76, warm: -0.02, vignette: 0.4 };
  const look = { skin: '#E8BFA0', shirt: '#2E9E8F', pants: '#3A3F55', hair: '#8A4B2A', iris: '#3A5A7E' };
  const R = CY.studyRoom(E), LT = R.laptop, mia = new Human(look); R.scene.add(mia.group); longHair(mia, look.hair);
  const HF = CY.houseFront(E, { doorNum: '25' }), mia2 = new Human(look); HF.scene.add(mia2.group); longHair(mia2, look.hair);
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.2), new THREE.MeshStandardMaterial({ color: '#C8955A', roughness: 0.8 })); box.castShadow = true; mia2.arm.R.el.add(box); box.position.set(0, -0.42, 0.06);
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#D9A07E', shirt: '#3B3F47', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (a = 0, o = {}) => { mia.group.position.set(0.3, 0, -0.2); mia.group.rotation.set(0, Math.PI, 0); sit(mia, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], ...o }); };
  const shoulder = (lt, d) => { seat(Math.sin(lt * 10) * 2); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.72, 1.48, 0), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.92, -1.0); room(1.4, { aperture: 0.004 }); };
  const face = (lt, d, o = {}) => { seat(0, { head: [12, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.8, 1.49, -1.36), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65, { aperture: 0.003 }); };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  const dim = (q, d) => { const a = Math.sin(q * 16) * 4; sit(bad, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); cam.position.copy(lerpV(V3(2.1, 1.75, 1.3), V3(1.85, 1.66, 1.05), eio(clamp(q / d)))); cam.lookAt(0.35, 1.13, -0.5); E.render(Q.scene, cam, { ...DIM, focus: 2.2 }); BL(); };

  // 0 · They've sent proof they paid. Would you post the parcel?
  { const st = cut(0), pr = Wd('proof', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: room soft; big phone: buyer chat "I\'ve paid 👍" + a "Payment sent £180.00 ✓" screenshot + "Can you post it today? 🙏"; hook THEY SENT PROOF THEY PAID / WOULD YOU POST IT?', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 960 - lt * 8, 0.98 * lerp(1, 1.04, lt / d), (g, w, h) => chat(g, w, h, 3)); hookCard('THEY SENT PROOF THEY PAID', 'WOULD YOU POST IT?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + pr, 'tock', { gain: 0.35 }); }

  // 1 · Mia lists an unwanted Christmas present. A buyer messages within minutes.
  { const st = cut(1), un = Wd('unwanted', 1) - st, by = Wd('buyer', 1) - st, mi = Wd('minutes', 1) - st;
    add({ id: 'S02', at: st, note: 'Mia at her laptop, smiling (pill MIA); over her shoulder the listing "Headphones, unwanted gift 🎁 £180 Listed ✓"; on "buyer" a New message banner slides in; pill WITHIN MINUTES', draw(lt, d, t) {
      const f = (g, w, h) => listing(g, w, h, seg(lt, by - 0.2, by + 0.2)); LT.draw(f);
      if (lt < un - 0.1) { face(lt, un, { head: [10, 6, -4] }); pill('MIA', 540, 340, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', DARK, 64); }
      else { shoulder(lt, d); screenCard(f, seg(lt, un - 0.1, un + 0.15), 960); pill(lt < by - 0.2 ? 'SELLING AN UNWANTED GIFT 🎁' : 'A BUYER, WITHIN MINUTES', 540, 400, 1, lt < by - 0.2 ? INK : '#FFFFFF', lt < by - 0.2 ? YEL : DARK, 52); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + un - 0.1, 'whoosh', { gain: 0.3 }); cue(st + by - 0.2, 'pop', { gain: 0.45 }); }

  // 2 · "I've paid. Here's the screenshot. Can you post it today?"
  { const st = cut(2), sc = Wd('screenshot', 2) - st, to = Wd('today', 2) - st;
    add({ id: 'S03', at: st, note: 'room soft; phone chat fills in on the words: "I\'ve paid 👍", the Payment sent £180 screenshot on "screenshot", "Can you post it today? 🙏" on "today"; pill IN A HURRY on "today"', draw(lt, d, t) {
      blurRoom(t + 2); const n = lt < sc - 0.3 ? 1 : lt < to - 0.45 ? 2 : 3; phone2d(540, 950, 1.1, (g, w, h) => chat(g, w, h, n)); if (n === 3) pill('PRESSURE TO POST NOW', 540, 340, eob(seg(lt, to - 0.45, to - 0.15)), '#FFFFFF', RED, 54);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + sc - 0.3, 'pop', { gain: 0.4 }); cue(st + to - 0.45, 'pop', { gain: 0.4 }); }

  // 3 · But the screenshot is fake. No money ever arrived.
  { const st = cut(3), fk = Wd('fake', 3) - st, nm = Wd('no', 3) - st;
    add({ id: 'S04', at: st, note: 'DIM room: the scammer at his laptop; his screen as a card: an image editor typing £180.00 onto a payment template, Saved ✓; stamp FAKE on "fake"; then on "No money" Mia\'s own bank app: "No new payments" (red), balance unchanged', draw(lt, d, t) {
      if (lt < nm - 0.15) { const f = (g, w, h) => editor(g, w, h, seg(lt, 0.1, fk)); Q.laptop.draw(f); dim(lt, nm); screenCard(f, seg(lt, 0, 0.25), 1000); stamp('FAKE', 540, 420, seg(lt, fk - 0.1, fk + 0.2), 140); }
      else { blurRoom(t); phone2d(540, 950, 1.1, (g, w, h) => bank(g, w, h, 0)); pill('NO MONEY ARRIVED', 540, 340, eob(seg(lt, nm - 0.15, nm + 0.15)), '#FFFFFF', RED, 66); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 7; i++) cue(st + 0.2 + i * 0.12, 'tock', { gain: 0.2 }); cue(st + fk - 0.05, 'pop', { gain: 0.5 }); cue(st + nm - 0.15, 'whoosh', { gain: 0.35 }); }

  // 4 · Never trust a screenshot. Open your own bank or app, and only post once the money is really there.
  { const st = cut(4), ow = Wd('own', 4) - st, po = Wd('post', 4) - st, rl = Wd('really', 4) - st;
    add({ id: 'S05', at: st, note: 'room soft; red row SCREENSHOT = NOT PROOF; on "own" Mia\'s bank app: "+£180.00 From: Buyer" arrives in green on "really"; green row POST ONLY WHEN IT\'S THERE ✓ (on "post")', draw(lt, d, t) {
      blurRoom(t + 4); if (lt < ow - 0.2) { phone2d(540, 960, 0.92, (g, w, h) => chat(g, w, h, 2, 1)); checkRow('SCREENSHOT = NOT PROOF', 400, seg(lt, 0.05, 0.35), false, 54); }
      else { phone2d(540, 1010, 1.0, (g, w, h) => bank(g, w, h, seg(lt, rl - 0.3, rl))); pill('CHECK YOUR OWN BANK OR APP', 540, 340, eob(seg(lt, ow - 0.2, ow + 0.1)), '#FFFFFF', GREEN, 50); checkRow("POST ONLY WHEN IT'S THERE", 480, seg(lt, po - 0.2, po + 0.1), true, 48); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 0.1, 'pop', { gain: 0.4 }); cue(st + ow - 0.2, 'whoosh', { gain: 0.35 }); cue(st + po - 0.2, 'sparkle', { gain: 0.35 }); cue(st + rl - 0.3, 'sparkle', { gain: 0.4 }); }

  // 5 · Comment SOLD for the seller's checklist.
  { const st = cut(5), ky = Wd('sold', 5) - st;
    add({ id: 'S06', at: st, note: 'room soft; COMMENT SOLD card ("I\'ll DM you the seller\'s checklist")', draw(lt, d, t) { blurRoom(t + 7); commentCard('SOLD', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the seller's checklist"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); }

  // 6 · Send this to anyone selling gifts this week. Follow for more.
  { const st = cut(6), se = Wd('selling', 6) - st, fo = Wd('follow', 6) - st;
    add({ id: 'S07', at: st, note: 'sunny street: Mia walks towards us carrying the parcel, paid for for real; pills SEND THIS TO / ANYONE SELLING GIFTS 🎁, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      mia2.group.rotation.set(0, 0, 0); mia2.group.position.set(0.1, 0, 0.6 + lt * 0.55); walkPose(mia2, lt * 5, { shR: [30, 0, -6], elR: 80 }); cam.position.set(0.5, 1.6, 8.2 + lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) { pill('SEND THIS TO', 540, 340, eob(seg(lt, 0.05, 0.3)), INK, YEL, 60); pill('ANYONE SELLING GIFTS 🎁', 540, 460, eob(seg(lt, se - 0.15, se + 0.15)), '#FFFFFF', DARK, 54); }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + se, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
