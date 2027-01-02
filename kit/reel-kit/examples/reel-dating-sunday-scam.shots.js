// SCAM ALERT · DATING SUNDAY ROMANCE SCAM : SecureWithVikash, Deep Dive 3D (bright café, a scammer's dim room, sunny street).
// Frame 1 = a dating-app "It's a match" screen + hook WOULD YOU SEND MONEY / TO SOMEONE YOU'VE NEVER MET?
// Emma, "Daniel" and the £500 request are made up. Sources: Wikipedia Dating Sunday; Lloyds (Sep 2026); FCA review (Oct 2025).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, lineWords } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, screenCard, fitCard, finger, walkPose, sit, longHair } from './core/reelkit.js';

const WX = (w, l) => lineWords(l).find((x) => x.w.replace(/[^a-z0-9]/gi, '').toLowerCase() === w).s;
const PINK = '#E94F77', WA = '#E7F8DA';
/** a drawn cartoon avatar (no real person): skin, hair colour, shirt */
function avatar(g, x, y, r, sk = '#D9A882', hr = '#3A2618', sh = '#2F6FA8') {
  g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); g.fillStyle = '#BFE3F2'; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  g.fillStyle = sh; g.beginPath(); g.ellipse(x, y + r * 0.95, r * 0.75, r * 0.5, 0, 0, 7); g.fill(); g.fillStyle = sk; g.fillRect(x - r * 0.14, y + r * 0.2, r * 0.28, r * 0.3);
  g.beginPath(); g.ellipse(x, y - r * 0.05, r * 0.38, r * 0.46, 0, 0, 7); g.fill(); g.fillStyle = hr; g.beginPath(); g.ellipse(x, y - r * 0.38, r * 0.4, r * 0.2, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.arc(x - r * 0.14, y - r * 0.08, r * 0.045, 0, 7); g.arc(x + r * 0.14, y - r * 0.08, r * 0.045, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = Math.max(2, r * 0.04); g.beginPath(); g.arc(x, y + r * 0.08, r * 0.14, 0.2, Math.PI - 0.2); g.stroke(); g.restore();
}
const DAN = (g, x, y, r) => avatar(g, x, y, r, '#E3B08E', '#6B4A2E', '#2F6FA8');
function status(g, w) { T(g, '9:41', 30, 34, 20, INK, 800); T(g, '5G', w - 40, 34, 18, INK, 900); }
/** dating app match screen */
function matchScreen(g, w, h, k = 1) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#FF7A8A'); gr.addColorStop(1, '#C2416B'); g.fillStyle = gr; g.fillRect(0, 0, w, h); status(g, w);
  T(g, "It's a match!", w / 2, 150, 40, '#FFF', 900, 'center'); const s = eob(clamp(k));
  g.save(); g.translate(w / 2, 330); g.scale(s, s); avatar(g, -70, 0, 80, '#D9A882', '#2A1A10', '#4FA3C7'); DAN(g, 70, 0, 80); g.restore();
  T(g, '❤️', w / 2, 440, 50, '#FFF', 900, 'center'); T(g, 'You and Daniel like each other', w / 2, 510, 20, '#FFF', 700, 'center'); rr(g, 40, 600, w - 80, 70, 35, '#FFFFFF'); T(g, 'Send a message', w / 2, 636, 22, PINK, 900, 'center');
}
/** chat with Daniel: msgs = list of [fromHim, text], n = how many shown (float), header video icon state */
function chat(g, w, h, msgs, n, vid = 0) {
  g.fillStyle = '#F2EEE8'; g.fillRect(0, 0, w, h); status(g, w); g.fillStyle = '#FFFFFF'; g.fillRect(0, 56, w, 86); DAN(g, 50, 99, 28); T(g, 'Daniel', 92, 90, 22, INK, 900); T(g, 'online', 92, 116, 15, GREEN, 700);
  g.save(); if (vid > 0) { g.globalAlpha = 0.6 + 0.4 * Math.abs(Math.sin(vid * 10)); } T(g, '📹', w - 80, 99, 26, INK, 900, 'center'); T(g, '📞', w - 36, 99, 24, INK, 900, 'center'); g.restore();
  let y = 170; msgs.forEach(([him, txt, c], i) => { const a = clamp(n - i); if (a <= 0) return; g.save(); g.globalAlpha = a; const lines = txt.split('|'); const bw = Math.min(w - 80, Math.max(...lines.map((l) => l.length)) * 12.5 + 36), bh = lines.length * 32 + 24, x = him ? 16 : w - 16 - bw;
    rr(g, x, y + (1 - a) * 20, bw, bh, 16, c || (him ? '#FFFFFF' : WA)); lines.forEach((l, j) => T(g, l, x + 18, y + 28 + j * 32 + (1 - a) * 20, 22, INK, 700)); g.restore(); y += bh + 14; });
}
/** reverse image search: the same photo on other profiles */
function reverse(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#E8ECF2'; g.fillRect(0, 0, w, 74); T(g, '🔍 Reverse image search', 30, 38, 26, INK, 900);
  DAN(g, 110, 190, 80); T(g, 'Search by this photo', 220, 190, 26, INK, 900);
  T(g, 'This photo also appears on:', 40, 310, 22, '#5B6577', 800);
  [['"Mark", 41, Manchester'], ['"James", 38, Leeds'], ['A stock photo website']].forEach(([s], i) => { const a = clamp(k * 3 - i); if (a <= 0) return; g.save(); g.globalAlpha = a; const x = 40 + i * 275; rr(g, x, 340, 255, 190, 14, '#FDECEE'); DAN(g, x + 127, 410, 48); T(g, s, x + 127, 495, 17, RED, 900, 'center'); g.restore(); });
}
/** the scammer's laptop: one "Daniel" profile, many chats */
function scamDesk(g, w, h, k) {
  g.fillStyle = '#1B2230'; g.fillRect(0, 0, w, h); T(g, 'Chats', 30, 40, 26, '#FFF', 900); DAN(g, 700, 190, 90); T(g, 'Profile: "Daniel"', 700, 310, 22, '#FFF', 900, 'center'); T(g, 'photos: downloaded', 700, 340, 18, '#FF8A96', 800, 'center');
  ['Emma', 'Sue', 'Karen', 'Linda', 'Joy'].forEach((n, i) => { const a = clamp(k * 5 - i); g.save(); g.globalAlpha = a; rr(g, 24, 80 + i * 92, 420, 80, 12, '#283246'); T(g, n, 50, 110 + i * 92, 22, '#FFF', 900); T(g, i ? 'Good morning beautiful ☀️' : 'Can you send £500?', 50, 140 + i * 92, 16, i ? '#AAB4C6' : '#FF8A96', 700); g.restore(); });
}
const M1 = [[1, 'Good morning beautiful ☀️'], [0, 'Morning! 😊'], [1, 'Thinking of you today x']];
const M2 = [[0, 'Video call tonight? 😊'], [1, 'My camera is broken again 😔', '#FFFFFF'], [1, "Can't do calls at work x"]];
const M3 = [[1, "I'm stuck, my card is blocked 😔"], [1, 'Can you send £500?|I will pay you back ❤️', '#FDECEE']];

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 2.2) seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const DIM = { exposure: 0.74, aperture: 0.004, maxblur: 0.012, bloom: 0.2, bloomThreshold: 0.7, vignette: 0.34, warm: -0.02 };
  const OUT = { exposure: 0.9, aperture: 0.002, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const emL = { skin: '#D9A882', shirt: '#4FA3C7', pants: '#2F3A55', hair: '#2A1A10', iris: '#3A2618' };
  const frL = { skin: '#8D5A3B', shirt: '#E9B949', pants: '#3B3F55', hair: '#1A1210', iris: '#2A1A10' };
  const C = CY.cafe(E), em = new Human(emL), fr = new Human(frL); C.scene.add(em.group); C.scene.add(fr.group); longHair(em, emL.hair); longHair(fr, frL.hair);
  const ph = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.15, 0.01), new THREE.MeshStandardMaterial({ color: '#1A1D24', roughness: 0.4 })); em.arm.R.el.add(ph); ph.position.set(0, -0.3, 0.06); ph.rotation.set(-1.1, 0, 0);
  em.group.position.set(0, 0, 0.55); em.group.rotation.set(0, Math.PI, 0);
  const seat = (o = {}) => sit(em, { shL: [40, 0, 10], shR: [62, 0, -6], elL: 60, elR: 95, head: [22, 0, 0], ...o });
  const cafeShot = (lt, d, o = {}, a = V3(1.15, 1.6, -2.5), b = V3(0.95, 1.55, -2.15)) => { fr.group.visible = !!o.friend; seat(o.pose); cam.position.copy(lerpV(a, b, eio(clamp(lt / d)))); cam.lookAt(o.friend ? -0.2 : 0, 1.15, 0.5); E.render(C.scene, cam, { ...IN, focus: cam.position.distanceTo(V3(0, 1.1, 0.5)), aperture: 0.004 }); BL(); };
  const blurCafe = (t) => { fr.group.visible = false; seat(); const a = Math.sin(t * 0.25) * 0.15; cam.position.set(1.6 + a, 1.5, -1.6); cam.lookAt(0, 1.0, 0.4); E.render(C.scene, cam, { ...IN, focus: 9, aperture: 0.01, maxblur: 0.016 }); BL(); };
  fr.group.position.set(-0.52, 0, 0.85); fr.group.rotation.set(0, Math.PI * 0.8, 0); fr.pose({ spine: [14, 0, 0], shL: [10, 0, 8], shR: [35, 0, 20], elR: 40, head: [10, 0, 0] });
  const R = CY.studyRoom(E), sc = new Human({ skin: '#C99474', shirt: '#2B2F38', pants: '#1E2026', hair: '#121212', iris: '#2A1A10' }); R.scene.add(sc.group);
  R.laptop.draw((g, w, h) => scamDesk(g, w, h, 1));
  const dim = (lt, d) => { sc.group.position.set(0.3, 0, -0.2); sc.group.rotation.set(0, Math.PI, 0); const a = Math.sin(lt * 16) * 4; sit(sc, { shL: [48 + a, 0, 8], shR: [48 - a, 0, 8], elL: 70, elR: 70, head: [14, 0, 0] }); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.75, 1.5, 0.05), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.92, -1.0); E.render(R.scene, cam, { ...DIM, focus: 1.4 }); BL(); };
  const HF = CY.houseFront(E, { doorNum: '3' }), em2 = new Human(emL), fr2 = new Human(frL); HF.scene.add(em2.group); HF.scene.add(fr2.group); longHair(em2, emL.hair); longHair(fr2, frL.hair);

  // 0 · Today is the busiest day of the year on dating apps. And for romance scammers.
  { const st = cut(0), bu = WX('busiest', 0) - st, ro = WX('romance', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: café soft; phone: dating app "It\'s a match!" two drawn avatars; hook WOULD YOU SEND MONEY / TO SOMEONE YOU\'VE NEVER MET? (0-2.2 s); then pill DATING SUNDAY: BUSIEST DAY ON THE APPS, on "romance" pill …AND FOR ROMANCE SCAMMERS (red)', draw(lt, d, t) {
      blurCafe(t); phone2d(540, 1010 - lt * 8, 1.12, (g, w, h) => matchScreen(g, w, h, seg(lt, 0, 0.4) + 0.001));
      if (lt < 2.2) hookCard('WOULD YOU SEND MONEY', "TO SOMEONE YOU'VE NEVER MET?", 1);
      else { pill('DATING SUNDAY 📅', 540, 330, eob(seg(lt, 2.2, 2.45)), INK, YEL, 60); pill('BUSIEST DAY ON THE APPS', 540, 440, eob(seg(lt, 2.3, 2.55)), '#FFFFFF', DARK, 52); if (lt > ro - 0.15) stamp('…AND FOR SCAMMERS', 540, 1150, seg(lt, ro - 0.15, ro + 0.25), 60, RED); }
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + 2.2, 'whoosh', { gain: 0.35 }); cue(st + ro, 'pop', { gain: 0.45 }); }

  // 1 · Emma matches with Daniel. Kind, funny, messages every morning.
  { const st = cut(1), ki = WX('kind', 1) - st, mo = WX('morning', 1) - st;
    add({ id: 'S02', at: st, note: 'bright café: Emma smiles at her phone; on "Kind" the chat: Good morning beautiful ☀️ / Morning! / Thinking of you today; pills KIND · FUNNY · EVERY MORNING', draw(lt, d, t) {
      if (lt < ki - 0.1) { cafeShot(lt, ki); pill('EMMA 💬 DANIEL', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', PINK, 62); }
      else { blurCafe(t); phone2d(540, 900, 1.33, (g, w, h) => chat(g, w, h, M1, seg(lt, ki - 0.1, mo + 0.2) * 3)); pill('KIND · FUNNY · EVERY MORNING', 540, 340, eob(seg(lt, ki - 0.1, ki + 0.2)), '#FFFFFF', DARK, 50); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + ki, 'pop', { gain: 0.35 }); cue(st + mo, 'pop', { gain: 0.35 }); }

  // 2 · But he can never video call.
  { const st = cut(2), vi = WX('video', 2) - st;
    add({ id: 'S03', at: st, note: 'phone chat: Emma asks "Video call tonight?", reply "My camera is broken again 😔"; video icon blinks; pill 🚩 NEVER ON VIDEO (red)', draw(lt, d, t) {
      blurCafe(t + 2); phone2d(540, 900, 1.33, (g, w, h) => chat(g, w, h, M2, 1 + seg(lt, 0.3, vi + 0.5) * 2, lt)); pill('🚩 NEVER ON VIDEO', 540, 340, eob(seg(lt, vi - 0.2, vi + 0.1)), '#FFFFFF', RED, 62);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + vi, 'pop', { gain: 0.45 }); }

  // 3 · Three weeks in: an emergency. Could she send five hundred pounds?
  { const st = cut(3), em3 = WX('emergency', 3) - st, fi = WX('five', 3) - st;
    add({ id: 'S04', at: st, note: 'café: Emma frowns at her phone, pill 3 WEEKS LATER; on "emergency" chat: "I\'m stuck, my card is blocked" / "Can you send £500? I will pay you back"; big pill £500 (red)', draw(lt, d, t) {
      if (lt < em3 - 0.1) { cafeShot(lt, em3, { pose: { head: [26, 0, 0] } }, V3(0.75, 1.55, -2.2), V3(0.6, 1.5, -1.9)); pill('3 WEEKS LATER', 540, 340, eob(seg(lt, 0.05, 0.35)), INK, YEL, 64); }
      else { blurCafe(t + 4); phone2d(540, 900, 1.33, (g, w, h) => chat(g, w, h, M3, seg(lt, em3 - 0.1, fi + 0.3) * 2)); pill('AN EMERGENCY 😔', 540, 340, eob(seg(lt, em3 - 0.1, em3 + 0.2)), '#FFFFFF', DARK, 58); if (lt > fi) stamp('£500', 540, 1230, seg(lt, fi, fi + 0.35), 90, RED); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + em3, 'pop', { gain: 0.35 }); cue(st + fi, 'tock', { gain: 0.45 }); }

  // 4 · There is no Daniel. His photos are stolen.
  { const st = cut(4), no = WX('no', 4) - st, sto = WX('stolen', 4) - st;
    add({ id: 'S05', at: st, note: 'the twist, a dim room: over the shoulder of a scammer at a laptop: profile "Daniel" (photos downloaded) and five chats (Emma: Can you send £500?, Sue, Karen…); pill THERE IS NO DANIEL; on "stolen" stamp STOLEN PHOTOS', draw(lt, d, t) {
      dim(lt, d); R.laptop.draw((g, w, h) => scamDesk(g, w, h, seg(lt, 0, 1.2)));
      if (lt > 0.5) screenCard((g, w, h) => scamDesk(g, w, h, seg(lt, 0.5, 1.6)), eob(seg(lt, 0.5, 0.8)), 960);
      pill('THERE IS NO DANIEL', 540, 340, eob(seg(lt, no - 0.2, no + 0.1)), '#FFFFFF', RED, 62); stamp('STOLEN PHOTOS', 540, 1215, seg(lt, sto - 0.1, sto + 0.3), 66, RED);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + no, 'pop', { gain: 0.4 }); cue(st + sto, 'tock', { gain: 0.45 }); }

  // 5 · Never send money to someone you've only met online.
  { const st = cut(5), ne = WX('never', 5) - st;
    add({ id: 'S06', at: st, note: 'bright café: Emma puts her phone down and shakes her head; big card NEVER SEND MONEY / TO SOMEONE YOU\'VE ONLY MET ONLINE (green)', draw(lt, d, t) {
      cafeShot(lt, d, { pose: { shR: [30, 0, -6], elR: 60, head: [10, Math.sin(lt * 9) * 14, 0] } }, V3(0.9, 1.55, -2.6), V3(0.75, 1.5, -2.3));
      fitCard('NEVER SEND MONEY', "TO SOMEONE YOU'VE ONLY MET ONLINE", seg(lt, ne - 0.1, ne + 0.3), GREEN, 760);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + ne, 'pop', { gain: 0.45 }); }

  // 6 · Reverse image search their photos, and talk to someone you trust.
  { const st = cut(6), ta = WX('talk', 6) - st;
    add({ id: 'S07', at: st, note: 'laptop card: reverse image search of Daniel\'s photo finds it on "Mark", "James" and a stock photo site; on "talk" café: Emma shows her friend the phone; pills REVERSE IMAGE SEARCH, TALK TO SOMEONE YOU TRUST (green)', draw(lt, d, t) {
      if (lt < ta - 0.15) { blurCafe(t + 6); screenCard((g, w, h) => reverse(g, w, h, seg(lt, 0.4, ta - 0.3)), eob(seg(lt, 0, 0.25)), 960); pill('🔍 REVERSE IMAGE SEARCH', 540, 380, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', GREEN, 56); }
      else { cafeShot(lt - ta, d - ta, { friend: true, pose: { shR: [70, 20, -20], elR: 70, head: [8, 30, 0] } }, V3(-0.1, 1.6, -2.42), V3(-0.2, 1.55, -2.3)); pill('TALK TO SOMEONE YOU TRUST', 540, 340, eob(seg(lt, ta - 0.15, ta + 0.15)), '#FFFFFF', GREEN, 52); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 0.6, 'pop', { gain: 0.35 }); cue(st + ta, 'whoosh', { gain: 0.4 }); }

  // 7 · Comment MATCH for my red flags checklist, and send this to a friend on the apps.
  { const st = cut(7), ky = WX('match', 7) - st, se = WX('send', 7) - st;
    add({ id: 'S08', at: st, note: 'café soft; COMMENT MATCH card ("I\'ll DM you the red flags checklist"); on "send" pill SEND THIS TO A FRIEND ON THE APPS', draw(lt, d, t) {
      blurCafe(t + 8); if (lt < se - 0.1) commentCard('MATCH', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the red flags checklist");
      else { commentCard('MATCH', 1, "I'll DM you the red flags checklist"); pill('📤 SEND THIS TO A FRIEND ON THE APPS', 540, 1170, eob(seg(lt, se - 0.1, se + 0.2)), INK, YEL, 44); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); cue(st + se, 'pop', { gain: 0.4 }); }

  // 8 · Follow for more.
  { const st = cut(8), fo = WX('follow', 8) - st;
    add({ id: 'S09', at: st, note: 'sunny street: Emma and her friend walk towards us laughing; FOLLOW @SecureWithVikash', draw(lt, d, t) {
      for (const [h, x] of [[em2, -0.35], [fr2, 0.35]]) { h.group.rotation.set(0, 0, 0); h.group.position.set(x, 0, 0.8 + lt * 0.55); walkPose(h, lt * 5 + (x > 0 ? 1.5 : 0)); }
      cam.position.set(0.3, 1.6, 8.0 + lt * 0.2); cam.lookAt(0, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6.5, aperture: 0.0012 }); BL();
      pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
