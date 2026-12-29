// DAY 24/30 · SECURE YOURSELF · STOP SIM-SWAP FRAUD : SecureWithVikash, Deep Dive 3D (bright study room, dim scammer room, sunny house front).
// Frame 1 = Emma's phone showing "SOS only" + hook YOUR PHONE SAYS "SOS ONLY" / WOULD YOU IGNORE IT?; DAY pill from 3 s.
// Emma, the network and every number are made up (07700 900xxx is Ofcom's drama range). Sources: NCSC blog 8 Dec 2026, Police Scotland, Cifas.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, screenCard, finger, longHair, walkPose, sit } from './core/reelkit.js';

const NUM = '07700 900461';
function statusBar(g, w, sos, dark = false) {
  const c = dark ? '#FFFFFF' : INK; T(g, '9:41', 30, 34, 20, c, 800);
  if (sos) { rr(g, w - 150, 18, 124, 32, 16, RED); T(g, 'SOS only', w - 88, 35, 18, '#FFF', 900, 'center'); }
  else { for (let i = 0; i < 4; i++) { g.fillStyle = c; g.fillRect(w - 110 + i * 14, 44 - i * 6, 9, 6 + i * 6); } T(g, '5G', w - 40, 34, 18, c, 900); }
}
/** Emma's lock screen: no service (glow 0..1 highlights SOS) */
function noService(g, w, h, glow = 0) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7FB3E0'); gr.addColorStop(1, '#3D6E9E'); g.fillStyle = gr; g.fillRect(0, 0, w, h); statusBar(g, w, true, true);
  if (glow > 0) { g.save(); g.strokeStyle = `rgba(255,212,59,${clamp(glow)})`; g.lineWidth = 6; g.beginPath(); g.roundRect(w - 158, 10, 140, 48, 24); g.stroke(); g.restore(); }
  T(g, '9:41', w / 2, 200, 92, '#FFF', 300, 'center'); T(g, 'Tuesday 29 December', w / 2, 270, 22, '#EAF2FB', 700, 'center');
  rr(g, 24, 420, w - 48, 150, 26, 'rgba(255,255,255,0.92)'); T(g, '📵', 70, 495, 46, INK, 900, 'center'); T(g, 'No service', 110, 470, 26, INK, 900); T(g, 'Emergency calls only', 110, 510, 20, '#5B6577', 700);
}
/** scammer's phone: Emma's number now on his SIM, then incoming bank codes */
function hisPhone(g, w, h, kNum = 1, k1 = 0, k2 = 0) {
  g.fillStyle = '#1C1F26'; g.fillRect(0, 0, w, h); statusBar(g, w, false, true);
  rr(g, 22, 90, w - 44, 140, 24, '#2A2F3A'); T(g, 'New SIM active ✓', 44, 130, 24, '#7EE2A0', 900); g.save(); g.globalAlpha = clamp(kNum * 2); T(g, NUM, 44, 172, 30, '#FFF', 900); T(g, "(Emma's number)", 44, 206, 18, '#FFD43B', 800); g.restore();
  const b = (y, k, code) => { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); g.translate(0, (1 - eo(clamp(k * 2))) * -30); rr(g, 22, y, w - 44, 150, 24, '#FFFFFF'); T(g, '🏦 YourBank', 44, y + 34, 20, '#5B6577', 800); T(g, 'Your security code is', 44, y + 72, 22, INK, 800); T(g, code, 44, y + 114, 40, RED, 900); g.restore(); };
  b(270, k1, '482 913'); b(440, k2, '615 207');
}
/** scammer's laptop (880x560): live chat with the network */
function chat(g, w, h, k) {
  g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); g.fillStyle = '#5B3FD6'; g.fillRect(0, 0, w, 76); T(g, 'Mobile network · Live chat', 30, 40, 30, '#FFF', 900);
  const b = (y, txt, me, kk) => { if (kk <= 0) return; g.save(); g.globalAlpha = clamp(kk * 3); const x = me ? 260 : 30; rr(g, x, y, 590, 32 + txt.length * 40, 22, me ? '#D62839' : '#FFFFFF'); txt.forEach((s, i) => T(g, s, x + 24, y + 36 + i * 40, 28, me ? '#FFF' : INK, 800)); g.restore(); };
  b(100, ['How can I help today?'], false, seg(k, 0, 0.15)); b(180, ["Hi, it's Emma. Lost my phone.", 'Move my number to my new SIM'], true, seg(k, 0.15, 0.35)); b(320, ['Done ✓ Your number is now', 'on the new SIM.'], false, seg(k, 0.6, 0.8));
}
/** network app: add an account PIN; n = digits typed, ok = saved */
function pinApp(g, w, h, n, ok) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); statusBar(g, w, false); g.fillStyle = '#5B3FD6'; g.fillRect(0, 62, w, 80); T(g, 'My network › Security', 24, 102, 22, '#FFF', 900);
  T(g, 'Account PIN or password', 24, 190, 26, INK, 900); T(g, 'Asked for before any SIM change', 24, 226, 18, '#5B6577', 700);
  for (let i = 0; i < 6; i++) { rr(g, 30 + i * 52, 270, 42, 56, 10, '#EEF1F6'); if (i < n) { g.fillStyle = INK; g.beginPath(); g.arc(51 + i * 52, 298, 9, 0, 7); g.fill(); } }
  if (ok > 0) { g.save(); g.globalAlpha = clamp(ok * 3); rr(g, 24, 380, w - 48, 110, 24, GREEN); T(g, '✓ PIN added', w / 2, 435, 32, '#FFF', 900, 'center'); g.restore(); }
  else { rr(g, 24, 380, w - 48, 80, 40, '#5B3FD6'); T(g, 'Save', w / 2, 420, 28, '#FFF', 900, 'center'); }
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('DAY 24/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const DIM = { ...IN, exposure: 0.76, warm: -0.02, vignette: 0.4 };
  const look = { skin: '#E3B48F', shirt: '#2E9E8F', pants: '#3A3F55', hair: '#5A3A22', iris: '#3A2618' };
  const R = CY.studyRoom(E), emma = new Human(look); R.scene.add(emma.group); longHair(emma, look.hair);
  const HF = CY.houseFront(E, { doorNum: '24' }), emma2 = new Human(look); HF.scene.add(emma2.group); longHair(emma2, look.hair);
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#C99A78', shirt: '#3B3F47', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (o = {}) => { emma.group.position.set(0.3, 0, -0.2); emma.group.rotation.set(0, Math.PI, 0); sit(emma, o); };
  const face = (lt, d, o = {}) => { seat({ head: [10, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.8, 1.49, -1.36), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65); };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  const badFace = (lt, d) => { const a = Math.sin(lt * 16) * 4; sit(bad, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], head: [8, 0, 0] }); cam.position.copy(lerpV(V3(1.75, 1.5, -1.25), V3(1.55, 1.45, -1.15), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); E.render(Q.scene, cam, { ...DIM, focus: 1.65 }); BL(); };
  const badOver = (lt, d) => { const a = Math.sin(lt * 16) * 4; sit(bad, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], head: [8, 0, 0] }); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.75, 1.5, 0.05), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.92, -1.0); E.render(Q.scene, cam, { ...DIM, focus: 1.4, aperture: 0.004 }); BL(); };
  R.laptop.draw((g, w, h) => { g.fillStyle = '#EAF2FB'; g.fillRect(0, 0, w, h); T(g, '🎄 Holiday photos', 40, 60, 34, INK, 900); });

  // 0 · Your phone suddenly says SOS only. Would you ignore it?
  { const st = cut(0), so = Wd('SOS', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: room soft; big phone: lock screen with red "SOS only" in the status bar and "No service" card; glow on "SOS"; hook YOUR PHONE SAYS "SOS ONLY" / WOULD YOU IGNORE IT?', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 1000 - lt * 6, 0.78, (g, w, h) => noService(g, w, h, seg(lt, so - 0.2, so + 0.2) * (1 - seg(lt, so + 1.2, so + 1.6)))); hookCard('YOUR PHONE SAYS "SOS ONLY"', 'WOULD YOU IGNORE IT?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + so, 'tock', { gain: 0.35 }); }

  // 1 · Emma's signal just vanished. Across town, a scammer has moved her number onto his SIM.
  { const st = cut(1), ac = Wd('across', 1) - st, mv = Wd('moved', 1) - st;
    add({ id: 'S02', at: st, note: 'Emma at her desk frowns at her phone (small phone: SOS only); pill SIGNAL: GONE; on "Across" DIM room: a scammer at his laptop, pill ACROSS TOWN…; on "moved" big phone: his new SIM shows EMMA\'S NUMBER, pill HER NUMBER, HIS PHONE', draw(lt, d, t) {
      if (lt < ac - 0.2) { face(lt, ac, { head: [18, 8, 0], shR: [60, 0, 20], elR: 95 }); phone2d(280, 1020, 0.46, (g, w, h) => noService(g, w, h, 1), -0.06); pill('SIGNAL: GONE', 540, 340, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', RED, 70); }
      else if (lt < mv - 0.25) { badFace(lt - ac, mv - ac); pill('ACROSS TOWN…', 540, 340, eob(seg(lt, ac - 0.2, ac + 0.1)), '#FFFFFF', DARK, 64); }
      else { badOver(lt - mv, d - mv); phone2d(540, 960, 0.9, (g, w, h) => hisPhone(g, w, h, seg(lt, mv, mv + 0.4))); pill('HER NUMBER, HIS PHONE', 540, 340, eob(seg(lt, mv - 0.25, mv + 0.05)), '#FFFFFF', RED, 58); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ac - 0.2, 'whoosh', { gain: 0.4 }); cue(st + mv - 0.25, 'pop', { gain: 0.45 }); }

  // 2 · He pretended to be her. Now her bank codes go to him.
  { const st = cut(2), nw = Wd('now', 2) - st, co = Wd('codes', 2) - st;
    add({ id: 'S03', at: st, note: 'over his shoulder: laptop live chat card with the network: "Hi, it\'s Emma. Lost my phone. Move my number to my new SIM" → "Done ✓"; pill PRETENDING TO BE EMMA; on "Now" his phone: two bank security codes arrive; pill HER BANK CODES → HIM', draw(lt, d, t) {
      if (lt < nw - 0.15) { const f = (g, w, h) => chat(g, w, h, clamp(lt / (nw - 0.3))); Q.laptop.draw(f); badOver(lt, nw); screenCard(f, 1, 980); pill('PRETENDING TO BE EMMA', 540, 400, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', RED, 56); }
      else { badFace(lt, d); phone2d(540, 980, 0.95, (g, w, h) => hisPhone(g, w, h, 1, seg(lt, co - 0.3, co), seg(lt, co + 0.4, co + 0.7))); pill('HER BANK CODES → HIM', 540, 340, eob(seg(lt, nw - 0.15, nw + 0.15)), '#FFFFFF', RED, 58); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 0.6, 'pop', { gain: 0.3 }); cue(st + nw - 0.15, 'whoosh', { gain: 0.35 }); cue(st + co - 0.3, 'pop', { gain: 0.4 }); cue(st + co + 0.4, 'pop', { gain: 0.4 }); }

  // 3 · Stop it today. Ask your network to add a PIN or password to your account.
  { const st = cut(3), as = Wd('ask', 3) - st, pi = Wd('PIN', 3) - st, pw = Wd('password', 3) - st;
    add({ id: 'S04', at: st, note: 'bright room: Emma, phone working again, smiles (pill STOP IT TODAY, green); on "Ask" big phone: network app › Security › Account PIN or password, six dots typed from "PIN", green ✓ PIN ADDED on "password"; pill ASK YOUR NETWORK', draw(lt, d, t) {
      if (lt < as - 0.15) { face(lt, as, { head: [6, -6, 0] }); pill('STOP IT TODAY', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', GREEN, 72); }
      else { blurRoom(t); const n = Math.min(6, Math.max(0, Math.floor((lt - pi + 0.2) / 0.12))); phone2d(540, 980, 0.98, (g, w, h) => pinApp(g, w, h, n, seg(lt, pw + 0.2, pw + 0.5))); pill('ASK YOUR NETWORK', 540, 340, eob(seg(lt, as - 0.15, as + 0.15)), '#FFFFFF', GREEN, 64); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + as - 0.15, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 6; i++) cue(st + pi - 0.2 + i * 0.12, 'tock', { gain: 0.22 }); cue(st + pw + 0.2, 'sparkle', { gain: 0.4 }); }

  // 4 · Where you can, get codes from an app, not by text.
  { const st = cut(4), ap = Wd('app', 4) - st, tx = Wd('text', 4) - st;
    add({ id: 'S05', at: st, note: 'room soft; title SECURITY CODES; green tick row FROM AN APP on "app", red cross row BY TEXT on "text"', draw(lt, d, t) {
      blurRoom(t + 3); pill('SECURITY CODES', 540, 560, eob(seg(lt, 0, 0.3)), '#FFFFFF', DARK, 70); checkRow('FROM AN APP', 760, seg(lt, ap - 0.2, ap + 0.1), true, 60); checkRow('BY TEXT', 960, seg(lt, tx - 0.2, tx + 0.1), false, 60);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + ap - 0.15, 'pop', { gain: 0.4 }); cue(st + tx - 0.15, 'pop', { gain: 0.4 }); }

  // 5 · Comment SIM and I'll send you the guide.
  { const st = cut(5), ky = Wd('SIM', 5) - st;
    add({ id: 'S06', at: st, note: 'room soft; COMMENT SIM card ("I\'ll DM you the guide")', draw(lt, d, t) { blurRoom(t + 6); commentCard('SIM', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the guide"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); }

  // 6 · That's Day twenty-four. Tomorrow: delete old accounts. Follow for more.
  { const st = cut(6), dy = Wd('day', 6) - st, tm = Wd('tomorrow', 6) - st, fo = Wd('follow', 6) - st;
    add({ id: 'S07', at: st, note: 'sunny street: Emma walks from her front door (24) towards us; pills DAY 24 ✓, TOMORROW: DELETE OLD ACCOUNTS, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      emma2.group.rotation.set(0, 0, 0); emma2.group.position.set(0.1, 0, 0.6 + lt * 0.55); walkPose(emma2, lt * 5); cam.position.set(0.5, 1.6, 8.2 + lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) { pill('DAY 24 ✓', 540, 340, eob(seg(lt, dy - 0.1, dy + 0.2)), '#FFFFFF', GREEN, 70); if (lt > tm - 0.15) { pill('TOMORROW:', 540, 470, eob(seg(lt, tm - 0.15, tm + 0.1)), INK, YEL, 56); pill('DELETE OLD ACCOUNTS', 540, 580, eob(seg(lt, tm + 0.3, tm + 0.6)), '#FFFFFF', DARK, 54); } }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy, 'sparkle', { gain: 0.35 }); cue(st + tm, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
