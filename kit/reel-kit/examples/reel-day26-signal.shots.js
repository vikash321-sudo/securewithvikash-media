// DAY 26/30 · SECURE YOURSELF · SIGNAL + REGISTRATION LOCK : SecureWithVikash, Deep Dive 3D (bright study room, dim scammer room, sunny house front).
// Frame 1 = Leo's phone "SOS only" + hook A SCAMMER HAS YOUR NUMBER / CAN HE OPEN YOUR CHATS?; DAY pill from 3 s.
// Leo and every number are made up (07700 900xxx is Ofcom's drama range). Sources: Signal Support, EFF SSD "How to: Use Signal".
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, finger, walkPose, sit } from './core/reelkit.js';

const NUM = '07700 900826', BLUE = '#3A76F0';
function statusBar(g, w, sos, dark = false) {
  const c = dark ? '#FFFFFF' : INK; T(g, '9:41', 30, 34, 20, c, 800);
  if (sos) { rr(g, w - 150, 18, 124, 32, 16, RED); T(g, 'SOS only', w - 88, 35, 18, '#FFF', 900, 'center'); }
  else { for (let i = 0; i < 4; i++) { g.fillStyle = c; g.fillRect(w - 110 + i * 14, 44 - i * 6, 9, 6 + i * 6); } T(g, '5G', w - 40, 34, 18, c, 900); }
}
/** Leo's lock screen: no service */
function noService(g, w, h) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#86C5A8'); gr.addColorStop(1, '#2F7A6B'); g.fillStyle = gr; g.fillRect(0, 0, w, h); statusBar(g, w, true, true);
  T(g, '9:41', w / 2, 200, 92, '#FFF', 300, 'center'); T(g, 'Friday 1 January', w / 2, 270, 22, '#EAF7F0', 700, 'center');
  rr(g, 24, 420, w - 48, 150, 26, 'rgba(255,255,255,0.92)'); T(g, '📵', 70, 495, 46, INK, 900, 'center'); T(g, 'No service', 110, 470, 26, INK, 900); T(g, 'Emergency calls only', 110, 510, 20, '#5B6577', 700);
}
/** scammer's phone: Leo's number on his SIM */
function hisSim(g, w, h, k) {
  g.fillStyle = '#1C1F26'; g.fillRect(0, 0, w, h); statusBar(g, w, false, true);
  rr(g, 22, 260, w - 44, 200, 24, '#2A2F3A'); T(g, 'New SIM active ✓', 44, 310, 26, '#7EE2A0', 900);
  g.save(); g.globalAlpha = clamp(k * 2); T(g, NUM, 44, 362, 34, '#FFF', 900); T(g, "(Leo's number)", 44, 410, 22, YEL, 800); g.restore();
}
/** chat app set-up on the scammer's phone: step 0 number typed (k), step 1 code arrives (n), step 2 PIN wall (n wrong tries) */
function setup(g, w, h, step, k = 1, n = 0, shake = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); statusBar(g, w, false); g.fillStyle = BLUE; g.fillRect(0, 62, w, 80); T(g, 'Signal · set up', 24, 102, 24, '#FFF', 900);
  if (step < 2) {
    T(g, 'Your phone number', 24, 190, 26, INK, 900);
    rr(g, 24, 220, w - 48, 70, 16, '#EEF1F6'); const s = NUM.slice(0, Math.ceil(NUM.length * clamp(k))); T(g, s, 44, 256, 30, INK, 800);
    if (step === 1) { g.save(); g.globalAlpha = clamp(n * 3); rr(g, 18, 330, w - 36, 120, 22, '#2A2F3A'); T(g, '💬 Messages', 40, 362, 18, '#C9CED8', 800); T(g, 'Your code: 318 442', 40, 408, 28, '#FFF', 900); g.restore(); }
    rr(g, 24, 600, w - 48, 80, 40, BLUE); T(g, 'Next', w / 2, 640, 28, '#FFF', 900, 'center');
  } else {
    g.save(); g.translate(Math.sin(shake * 40) * 10 * (1 - shake), 0);
    T(g, '🔒', w / 2, 220, 64, INK, 900, 'center'); T(g, 'Registration Lock', w / 2, 300, 30, INK, 900, 'center'); T(g, 'Enter the PIN for this number', w / 2, 342, 20, '#5B6577', 700, 'center');
    for (let i = 0; i < 4; i++) { rr(g, 64 + i * 60, 390, 48, 60, 10, n > 0 ? '#FBE3E6' : '#EEF1F6'); if (n > 0) { g.fillStyle = RED; g.beginPath(); g.arc(88 + i * 60, 420, 9, 0, 7); g.fill(); } }
    if (n > 0) T(g, 'Wrong PIN', w / 2, 500, 26, RED, 900, 'center'); g.restore();
  }
}
/** Signal settings on Leo's phone: page 0 = Settings list (tap Account), page 1 = Account with Registration Lock toggle */
function settings(g, w, h, page, tap, on) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); statusBar(g, w, false);
  if (page === 0) {
    T(g, 'Settings', 24, 110, 34, INK, 900);
    ['Account', 'Linked devices', 'Appearance', 'Chats', 'Privacy', 'Notifications'].forEach((s, i) => { const y = 170 + i * 82; if (i === 0 && tap > 0) rr(g, 12, y, w - 24, 72, 14, `rgba(58,118,240,${0.18 * tap})`); T(g, s, 40, y + 36, 26, INK, 800); T(g, '›', w - 40, y + 36, 30, '#9AA3B5', 700); });
    if (tap > 0) finger(g, 120, 206, tap);
  } else {
    T(g, '‹ Account', 24, 110, 30, INK, 900);
    T(g, 'Signal PIN', 40, 200, 24, INK, 800); T(g, 'Change your PIN', 40, 234, 18, '#5B6577', 700);
    rr(g, 16, 280, w - 32, 130, 18, on > 0 ? `rgba(46,158,91,${0.12 * on})` : '#F4F6FA');
    T(g, 'Registration Lock', 40, 322, 26, INK, 900); T(g, 'PIN needed to register', 40, 360, 18, '#5B6577', 700); T(g, 'your number again', 40, 384, 18, '#5B6577', 700);
    const x = w - 100; rr(g, x, 314, 72, 40, 20, on > 0.5 ? GREEN : '#C9CED8'); g.fillStyle = '#FFF'; g.beginPath(); g.arc(x + lerp(20, 52, eo(on)), 334, 16, 0, 7); g.fill();
    if (on > 0 && on < 1) finger(g, x + 36, 334, 1 - on);
  }
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('DAY 26/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const DIM = { ...IN, exposure: 0.76, warm: -0.02, vignette: 0.4 };
  const look = { skin: '#B98563', shirt: '#E08A2E', pants: '#2F3A55', hair: '#1E140C', iris: '#3A2618' };
  const R = CY.studyRoom(E), leo = new Human(look); R.scene.add(leo.group);
  const HF = CY.houseFront(E, { doorNum: '26' }), leo2 = new Human(look); HF.scene.add(leo2.group);
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#D9A882', shirt: '#3B3F47', pants: '#22283A', hair: '#3A2A1A', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (o = {}) => { leo.group.position.set(0.3, 0, -0.2); leo.group.rotation.set(0, Math.PI, 0); sit(leo, o); };
  const face = (lt, d, o = {}) => { seat({ head: [10, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.8, 1.49, -1.36), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65); };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  const badFace = (lt, d) => { sit(bad, { shR: [62, 0, 18], elR: 100, head: [16, 6, 0] }); cam.position.copy(lerpV(V3(1.75, 1.5, -1.25), V3(1.55, 1.45, -1.15), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); E.render(Q.scene, cam, { ...DIM, focus: 1.65 }); BL(); };
  const badBlur = (t) => { sit(bad); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); E.render(Q.scene, cam, { ...DIM, focus: 9, aperture: 0.01, maxblur: 0.016 }); BL(); };
  R.laptop.draw((g, w, h) => { g.fillStyle = '#EAF2FB'; g.fillRect(0, 0, w, h); T(g, '📅 2027 plans', 40, 60, 34, INK, 900); });
  Q.laptop.draw((g, w, h) => { g.fillStyle = '#20242C'; g.fillRect(0, 0, w, h); T(g, 'SIM: active', 40, 60, 34, '#7EE2A0', 900); });

  // 0 · A scammer has stolen your phone number. Can he open your chats too?
  { const st = cut(0);
    add({ id: 'S01', at: st, note: 'frame 1: bright room soft; big phone: Leo\'s lock screen, red "SOS only", No service card; hook A SCAMMER HAS YOUR NUMBER / CAN HE OPEN YOUR CHATS?', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 1010 - lt * 8, 0.78, (g, w, h) => noService(g, w, h)); hookCard('A SCAMMER HAS YOUR NUMBER', 'CAN HE OPEN YOUR CHATS?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); }

  // 1 · Leo's number is on a stranger's SIM now. He tries it in a chat app on his own phone.
  { const st = cut(1), he = Wd('he', 1) - st, ap = Wd('app', 1) - st;
    add({ id: 'S02', at: st, note: 'dim room: scammer at his desk; big phone: New SIM active, LEO\'S NUMBER; pill LEO\'S NUMBER, HIS SIM; on "He" his phone: chat app set-up, Leo\'s number typed in; pill TRYING LEO\'S CHATS', draw(lt, d, t) {
      if (lt < he - 0.15) { badFace(lt, he); phone2d(540, 1000, 0.86, (g, w, h) => hisSim(g, w, h, seg(lt, 0.2, 0.6))); pill("LEO'S NUMBER, HIS SIM", 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', RED, 58); }
      else { badBlur(t); phone2d(540, 990 - (lt - he) * 6, 0.95, (g, w, h) => setup(g, w, h, 0, seg(lt, ap - 0.2, d - 0.2))); pill("TRYING LEO'S CHATS", 540, 340, eob(seg(lt, he - 0.15, he + 0.15)), '#FFFFFF', RED, 60); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 0.4, 'pop', { gain: 0.35 }); cue(st + he - 0.15, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 5; i++) cue(st + ap - 0.2 + i * 0.25, 'tock', { gain: 0.2 }); }

  // 2 · But Leo uses Signal, with Registration Lock switched on. No PIN, no way in.
  { const st = cut(2), re = Wd('registration', 2) - st, no = Wd('no', 2) - st;
    add({ id: 'S03', at: st, note: 'bright room: Leo at his desk, calm; pill LEO USES SIGNAL (green); on "Registration" scammer\'s phone: code arrives, then REGISTRATION LOCK PIN wall; on "No" wrong-PIN shake + stamp NO PIN, NO WAY IN', draw(lt, d, t) {
      if (lt < re - 0.2) { face(lt, re, { head: [6, -6, 0] }); pill('LEO USES SIGNAL', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', GREEN, 70); }
      else { badBlur(t + 2); const lock = lt > re + 0.5; phone2d(540, 960, 0.92, (g, w, h) => lock ? setup(g, w, h, 2, 1, lt > no ? 1 : 0, seg(lt, no, no + 0.5)) : setup(g, w, h, 1, 1, seg(lt, re - 0.2, re + 0.1)));
        pill("LEO'S REGISTRATION LOCK: ON", 540, 340, eob(seg(lt, re - 0.2, re + 0.1)), '#FFFFFF', GREEN, 50); stamp('NO PIN, NO WAY IN', 540, 1110, seg(lt, no + 0.1, no + 0.5), 70, RED); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + re - 0.2, 'whoosh', { gain: 0.4 }); cue(st + re + 0.5, 'pop', { gain: 0.35 }); cue(st + no + 0.1, 'tock', { gain: 0.4 }); }

  // 3 · And every Signal chat is end-to-end encrypted, so only Leo and the person he's messaging can read it.
  { const st = cut(3), en = Wd('encrypted', 3) - st, on = Wd('only', 3) - st;
    add({ id: 'S04', at: st, note: 'room soft; two phones LEO (left) and FRIEND (right); a message bubble flies across, padlocked scrambled text in the middle (pill END-TO-END ENCRYPTED); on "only" it arrives readable; pill ONLY THE TWO OF THEM CAN READ IT', draw(lt, d, t) {
      blurRoom(t + 4);
      const msg = (g, w, h, who, k, mine) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); statusBar(g, w, false); g.fillStyle = BLUE; g.fillRect(0, 62, w, 80); T(g, who, 24, 102, 26, '#FFF', 900); if (k > 0) { g.save(); g.globalAlpha = clamp(k * 3); rr(g, 30, 220, w - 60, 110, 24, mine ? BLUE : '#EEF1F6'); T(g, 'See you at 7?', 54, 275, 30, mine ? '#FFF' : INK, 800); g.restore(); } };
      phone2d(260, 960, 0.5, (g, w, h) => msg(g, w, h, 'To: Sam', 1, true), -0.05); phone2d(820, 960, 0.5, (g, w, h) => msg(g, w, h, 'From: Leo', seg(lt, on - 0.3, on), false), 0.05);
      pill('LEO', 260, 700, 1, '#FFFFFF', DARK, 48); pill('FRIEND', 820, 700, 1, '#FFFFFF', DARK, 48);
      const k = clamp(seg(lt, 0.3, on - 0.3)), x = lerp(400, 680, eio(k)), y = 1000 - Math.sin(k * Math.PI) * 70;
      if (k > 0 && k < 1) { ctx.save(); ctx.translate(x, y); const locked = k > 0.15 && k < 0.88; rr(ctx, -140, -48, 280, 96, 28, locked ? '#2A2F3A' : '#FFFFFF'); T(ctx, locked ? '🔒 x7#q9@Lk' : 'See you at 7?', 0, 2, 28, locked ? '#7EE2A0' : INK, 900, 'center'); ctx.restore(); }
      pill('END-TO-END ENCRYPTED', 540, 340, eob(seg(lt, Math.max(0.05, en - 0.4), en - 0.1)), '#FFFFFF', GREEN, 60);
      if (lt > on - 0.2) pill('ONLY THE TWO OF THEM CAN READ IT', 540, 460, eob(seg(lt, on - 0.2, on + 0.1)), INK, YEL, 42);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 0.4, 'zip', { gain: 0.35 }); cue(st + en - 0.4, 'pop', { gain: 0.4 }); cue(st + on - 0.2, 'sparkle', { gain: 0.35 }); }

  // 4 · Set it up: in Signal settings, tap Account, and switch on Registration Lock.
  { const st = cut(4), ac = Wd('account', 4) - st, re = Wd('registration', 4) - st;
    add({ id: 'S05', at: st, note: 'room soft; big phone: Signal Settings list, finger taps Account on "Account"; then Account page, Registration Lock toggle slides green on "Registration"; pill SETTINGS › ACCOUNT, then ✓ REGISTRATION LOCK ON', draw(lt, d, t) {
      blurRoom(t + 7); const p2 = lt > ac + 0.4;
      phone2d(540, 960, 0.92, (g, w, h) => p2 ? settings(g, w, h, 1, 0, seg(lt, re - 0.2, re + 0.3)) : settings(g, w, h, 0, seg(lt, ac - 0.3, ac + 0.1), 0));
      pill('SETTINGS › ACCOUNT', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 62);
      if (lt > re + 0.2) pill('✓ REGISTRATION LOCK ON', 540, 1110, eob(seg(lt, re + 0.2, re + 0.5)), '#FFFFFF', GREEN, 56);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + ac, 'tock', { gain: 0.35 }); cue(st + ac + 0.4, 'whoosh', { gain: 0.3 }); cue(st + re, 'tock', { gain: 0.35 }); cue(st + re + 0.2, 'sparkle', { gain: 0.4 }); }

  // 5 · Comment SIGNAL and I'll send you the steps.
  { const st = cut(5), ky = Wd('signal', 5) - st;
    add({ id: 'S06', at: st, note: 'room soft; COMMENT SIGNAL card ("I\'ll DM you the steps")', draw(lt, d, t) { blurRoom(t + 9); commentCard('SIGNAL', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the steps"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); }

  // 6 · That's Day twenty-six. Tomorrow: what did you just agree to? Follow for more.
  { const st = cut(6), dy = Wd('day', 6) - st, tm = Wd('tomorrow', 6) - st, fo = Wd('follow', 6) - st;
    add({ id: 'S07', at: st, note: 'sunny street: Leo walks from his front door (26) towards us; pills DAY 26 ✓, TOMORROW: WHAT DID YOU AGREE TO?, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      leo2.group.rotation.set(0, 0, 0); leo2.group.position.set(0.1, 0, 0.6 + lt * 0.55); walkPose(leo2, lt * 5); cam.position.set(0.5, 1.6, 8.2 + lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) { pill('DAY 26 ✓', 540, 340, eob(seg(lt, dy - 0.1, dy + 0.2)), '#FFFFFF', GREEN, 70); if (lt > tm - 0.15) { pill('TOMORROW:', 540, 470, eob(seg(lt, tm - 0.15, tm + 0.1)), INK, YEL, 56); pill('WHAT DID YOU AGREE TO?', 540, 580, eob(seg(lt, tm + 0.3, tm + 0.6)), '#FFFFFF', DARK, 54); } }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy, 'sparkle', { gain: 0.35 }); cue(st + tm, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
