// DAY 19/30 · SECURE YOURSELF · THE BANK WILL NEVER ASK YOU THIS (159) : SecureWithVikash, Deep Dive 3D (bright study room, dim scammer room, sunny house front).
// Frame 1 = an incoming call from "Your Bank" whose number matches the back of the card + YOUR BANK IS CALLING / WOULD YOU TRUST IT?; DAY pill from 3 s.
// Raj, the bank name and every number are made up (numbers are from Ofcom's drama range). Sources: Malwarebytes 17 Dec 2026, Lloyds, Stop Scams UK 159.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, screenCard, finger, walkPose, sit } from './core/reelkit.js';

const NUM = '0113 496 0000';
/** incoming call (360x740): glow = number highlight */
function incoming(g, w, h, glow = 0, tap = 0) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2A5C8F'); gr.addColorStop(1, '#13253D'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  T(g, 'Incoming call', w / 2, 110, 20, '#BFD0E6', 700, 'center'); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(w / 2, 200, 54, 0, 7); g.fill(); T(g, '🏦', w / 2, 204, 52, INK, 900, 'center');
  T(g, 'Your Bank', w / 2, 300, 34, '#FFF', 900, 'center'); if (glow > 0) rr(g, 40, 318, w - 80, 46, 23, `rgba(255,212,59,${0.45 * clamp(glow)})`); T(g, NUM, w / 2, 341, 22, '#FFF', 800, 'center');
  g.fillStyle = '#E5484D'; g.beginPath(); g.arc(90, 620, 42, 0, 7); g.fill(); T(g, '✕', 90, 622, 34, '#FFF', 900, 'center');
  g.fillStyle = '#37A35B'; g.beginPath(); g.arc(w - 90, 620, 42, 0, 7); g.fill(); T(g, '📞', w - 90, 622, 34, '#FFF', 900, 'center'); if (tap > 0) finger(g, w - 90, 620, tap);
}
/** the back of a bank card with the same number */
function cardBack(k, glow) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(540, 1190); ctx.rotate(-0.04); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 30; rr(ctx, -330, -100, 660, 200, 26, '#2B3F63'); ctx.shadowBlur = 0;
  ctx.fillStyle = '#111'; ctx.fillRect(-330, -70, 660, 46); rr(ctx, -300, -6, 300, 34, 6, '#F2F2F2');
  if (glow > 0) rr(ctx, -310, 38, 420, 50, 12, `rgba(255,212,59,${0.55 * clamp(glow)})`); T(ctx, 'Call us: ' + NUM, -296, 63, 30, '#FFF', 900); T(ctx, 'BACK OF YOUR CARD', 310, 10, 22, '#BFD0E6', 800, 'right'); ctx.restore();
}
/** call screen: s secs, two scammer bubbles */
function call(g, w, h, s, k1 = 0, k2 = 0) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2A5C8F'); gr.addColorStop(1, '#13253D'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(w / 2, 140, 50, 0, 7); g.fill(); T(g, '🏦', w / 2, 144, 46, INK, 900, 'center'); T(g, '"Your Bank"', w / 2, 230, 26, '#FFF', 900, 'center'); T(g, '0:' + String(Math.floor(s)).padStart(2, '0'), w / 2, 266, 18, '#BFD0E6', 700, 'center');
  const b = (y, ls, k, c, tc) => { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); rr(g, 22, y, w - 44, 30 + ls.length * 38, 20, c); ls.forEach((x, i) => T(g, x, 44, y + 36 + i * 38, 26, tc, 800)); g.restore(); };
  b(320, ['"A suspicious', 'payment: £649"'], k1, '#FFFFFF', INK); b(446, ['"We need to', 'act NOW"'], k2, RED, '#FFFFFF');
  g.fillStyle = '#E5484D'; g.beginPath(); g.arc(w / 2, 650, 40, 0, 7); g.fill(); T(g, '✕', w / 2, 652, 34, '#FFF', 900, 'center');
}
/** scammer's screen (880x560): caller ID field set to "Your Bank" */
function fakeId(g, w, h, k) {
  g.fillStyle = '#14161C'; g.fillRect(0, 0, w, h); g.fillStyle = RED; g.fillRect(0, 0, w, 76); T(g, 'Calling software', 30, 40, 32, '#FFF', 900);
  T(g, 'Show caller as:', 50, 150, 34, '#9AA3B2', 800); rr(g, 50, 180, w - 100, 90, 16, '#232833'); const s = 'Your Bank  ' + NUM; T(g, s.slice(0, Math.ceil(s.length * clamp(k * 1.4))), 76, 226, 40, YEL, 900);
  T(g, 'Real number:', 50, 340, 34, '#9AA3B2', 800); rr(g, 50, 370, w - 100, 90, 16, '#232833'); T(g, 'hidden', 76, 416, 40, '#6B7385', 900);
  if (k > 0.8) { rr(g, 50, 480, 300, 60, 30, GREEN); T(g, 'Dialling…', 200, 510, 28, '#FFF', 900, 'center'); }
}
/** dial pad typing 159, then connected */
function dial(g, w, h, n, ok) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, '159'.slice(0, n), w / 2, 130, 64, INK, 900, 'center');
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']; keys.forEach((c, i) => { const x = 70 + (i % 3) * 110, y = 250 + Math.floor(i / 3) * 100, hot = n > 0 && c === '159'[n - 1]; g.fillStyle = hot ? YEL : '#EEF1F6'; g.beginPath(); g.arc(x, y, 40, 0, 7); g.fill(); T(g, c, x, y + 2, 34, INK, 900, 'center'); });
  if (ok > 0) { g.save(); g.globalAlpha = clamp(ok * 3); rr(g, 24, 560, w - 48, 120, 24, GREEN); T(g, '✓ Connected to', w / 2, 600, 24, '#FFF', 800, 'center'); T(g, 'YOUR REAL BANK', w / 2, 642, 30, '#FFF', 900, 'center'); g.restore(); }
  else { g.fillStyle = '#37A35B'; g.beginPath(); g.arc(w / 2, 640, 42, 0, 7); g.fill(); T(g, '📞', w / 2, 642, 34, '#FFF', 900, 'center'); }
}
/** NEVER ASKS card */
function never(lt, a, b) {
  ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(110, 560, 860, 230, 46); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, 'YOUR BANK WILL', 540, 630, 52, '#5B6577', 900, 'center'); T(ctx, 'NEVER ASK YOU TO', 540, 715, 66, RED, 900, 'center'); ctx.restore();
  checkRow('MOVE YOUR MONEY', 920, seg(lt, a - 0.2, a + 0.1), false, 60); checkRow('READ OUT A CODE', 1120, seg(lt, b - 0.2, b + 0.1), false, 60);
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('DAY 19/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const DIM = { ...IN, exposure: 0.76, warm: -0.02, vignette: 0.4 };
  const look = { skin: '#B9805A', shirt: '#2F6FB5', pants: '#3A3F55', hair: '#1A1009', iris: '#3A2618' };
  const R = CY.studyRoom(E), raj = new Human(look); R.scene.add(raj.group);
  const EP = CY.phone3d(); EP.group.position.set(0.137, 0.085, 0.03); EP.group.rotation.set(0.35, Math.PI / 2, 0, 'YXZ'); raj.head.add(EP.group); EP.group.visible = false;
  const HF = CY.houseFront(E, { doorNum: '19' }), raj2 = new Human(look); HF.scene.add(raj2.group);
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#D9A888', shirt: '#3B3F47', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  { const m = new THREE.MeshStandardMaterial({ color: '#15181D', roughness: 0.4 }), r = new THREE.MeshStandardMaterial({ color: '#D62839', roughness: 0.4 }); const hb = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.012, 10, 32, Math.PI), m); hb.position.set(0, 0.1, 0); bad.head.add(hb); for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.03, 20), r); e.rotation.z = Math.PI / 2; e.position.set(s * 0.13, 0.08, 0); bad.head.add(e); } const mc = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.11, 4, 10), m); mc.position.set(0.1, 0.0, 0.08); mc.rotation.set(Math.PI / 2.4, 0, 0.35); bad.head.add(mc); }
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (o = {}) => { raj.group.position.set(0.3, 0, -0.2); raj.group.rotation.set(0, Math.PI, 0); sit(raj, o); };
  const ear = { shR: [85, -10, 30], elR: 135 };
  const face = (lt, d, o = {}, phone = false) => { EP.group.visible = phone; seat({ head: [10, 0, 0], ...(phone ? ear : {}), ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.8, 1.49, -1.36), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65, { aperture: 0.003 }); EP.group.visible = false; };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  R.laptop.draw((g, w, h) => { g.fillStyle = '#EAF2FB'; g.fillRect(0, 0, w, h); T(g, '🎄 Christmas playlist', 40, 60, 34, INK, 900); });

  // 0 · Your bank's number is calling. Would you trust it?
  { const st = cut(0), nu = Wd('number', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: room soft; big phone: incoming call "Your Bank 0113 496 0000"; the back of a bank card below with the SAME number, both glow on "number"; hook YOUR BANK IS CALLING / WOULD YOU TRUST IT?', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 810 - lt * 6, 0.72, (g, w, h) => incoming(g, w, h, seg(lt, nu - 0.2, nu + 0.2))); cardBack(1, seg(lt, nu - 0.2, nu + 0.2)); hookCard('YOUR BANK IS CALLING', 'WOULD YOU TRUST IT?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + nu, 'tock', { gain: 0.35 }); }

  // 1 · Raj answers. "Suspicious payment. We need to act now."
  { const st = cut(1), su = Wd('suspicious', 1) - st, ac = Wd('act', 1) - st;
    add({ id: 'S02', at: st, note: 'Raj at his desk lifts the phone to his ear (pill RAJ ANSWERS); then the big call screen: "A suspicious payment: £649" on "Suspicious", red "We need to act NOW" on "act"; Raj worried behind', draw(lt, d, t) {
      if (lt < su - 0.25) { face(lt, su, { head: [6, 8, 0] }, true); pill('RAJ ANSWERS', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 64); }
      else { face(lt, d, { head: [14, -6, 6] }, true); phone2d(540, 930, 0.95, (g, w, h) => call(g, w, h, 3 + lt, seg(lt, su - 0.25, su + 0.05), seg(lt, ac - 0.3, ac))); pill(lt < ac - 0.3 ? 'SOUNDS URGENT' : 'PRESSURE', 540, 340, 1, '#FFFFFF', lt < ac - 0.3 ? DARK : RED, 60); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + su - 0.25, 'pop', { gain: 0.4 }); cue(st + ac - 0.3, 'pop', { gain: 0.45 }); }

  // 2 · But scammers can fake the number on your screen.
  { const st = cut(2), sc = Wd('scammers', 2) - st, fk = Wd('fake', 2) - st;
    add({ id: 'S03', at: st, note: 'DIM room: a scammer in a headset at his laptop (pill NOT YOUR BANK); over his shoulder his screen as a card: "Show caller as: Your Bank 0113 496 0000" types itself, real number hidden, Dialling…; pill THEY CAN FAKE THE NUMBER', draw(lt, d, t) {
      const a = Math.sin(t * 16) * 4; sit(bad, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], head: [8, 0, 0] }); const f = (g, w, h) => fakeId(g, w, h, seg(lt, fk - 0.3, d)); Q.laptop.draw(f);
      if (lt < fk - 0.35) { cam.position.copy(lerpV(V3(1.75, 1.5, -1.25), V3(1.55, 1.45, -1.15), eio(clamp(lt / fk)))); cam.lookAt(0.28, 1.28, -0.2); E.render(Q.scene, cam, { ...DIM, focus: 1.65 }); BL(); pill('NOT YOUR BANK', 540, 340, eob(seg(lt, sc - 0.15, sc + 0.15)), '#FFFFFF', RED, 72); }
      else { cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.75, 1.5, 0.05), eio(clamp((lt - fk) / (d - fk))))); cam.lookAt(0.3, 0.92, -1.0); E.render(Q.scene, cam, { ...DIM, focus: 1.4, aperture: 0.004 }); BL(); screenCard(f, 1, 960); pill('THEY CAN FAKE THE NUMBER', 540, 400, eob(seg(lt, fk - 0.3, fk)), '#FFFFFF', RED, 54); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + sc, 'pop', { gain: 0.4 }); cue(st + fk - 0.35, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 8; i++) cue(st + fk - 0.2 + i * 0.12, 'tock', { gain: 0.2 }); }

  // 3 · Your bank will never ask you to move money, or read out a code.
  { const st = cut(3), mv = Wd('move', 3) - st, co = Wd('code', 3) - st;
    add({ id: 'S04', at: st, note: 'bright room soft; card YOUR BANK WILL NEVER ASK YOU TO; red-cross rows MOVE YOUR MONEY (on "move") and READ OUT A CODE (on "code")', draw(lt, d, t) { blurRoom(t + 3); never(lt, mv, co); } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + mv - 0.15, 'pop', { gain: 0.4 }); cue(st + co - 0.15, 'pop', { gain: 0.4 }); }

  // 4 · So hang up, and dial one five nine. It puts you through to your real bank.
  { const st = cut(4), hu = Wd('hang', 4) - st, di = Wd('dial', 4) - st, rl = Wd('real', 4) - st;
    add({ id: 'S05', at: st, note: 'Raj lowers the phone from his ear (stamp HANG UP); then the dial pad types 1, 5, 9; green ✓ CONNECTED TO YOUR REAL BANK on "real"; pill DIAL 159 (green)', draw(lt, d, t) {
      if (lt < di - 0.1) { const k = seg(lt, hu, hu + 0.4); face(lt, di, { shR: [lerp(85, 40, k), lerp(-10, 0, k), lerp(30, 10, k)], elR: lerp(135, 55, k), head: [10, 0, 0] }, k < 0.5); stamp('HANG UP', 540, 400, seg(lt, hu - 0.1, hu + 0.2), 100, GREEN); }
      else { blurRoom(t); const n = lt < di + 0.5 ? 0 : Math.min(3, 1 + Math.floor((lt - di - 0.5) / 0.3)); phone2d(540, 960, 0.98, (g, w, h) => dial(g, w, h, n, seg(lt, rl - 0.3, rl))); pill('DIAL 159', 540, 340, eob(seg(lt, di - 0.1, di + 0.2)), '#FFFFFF', GREEN, 80); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + hu, 'pop', { gain: 0.4 }); for (let i = 0; i < 3; i++) cue(st + di + 0.5 + i * 0.3, 'tock', { gain: 0.35 }); cue(st + rl - 0.3, 'sparkle', { gain: 0.4 }); }

  // 5 · Comment BANK for the never-ask list.
  { const st = cut(5), ky = Wd('bank', 5) - st;
    add({ id: 'S06', at: st, note: 'room soft; COMMENT BANK card ("I\'ll DM you the never-ask list")', draw(lt, d, t) { blurRoom(t + 6); commentCard('BANK', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the never-ask list"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); }

  // 6 · That's Day nineteen. Tomorrow: AI can clone your voice. Follow for more.
  { const st = cut(6), dy = Wd('day', 6) - st, tm = Wd('tomorrow', 6) - st, fo = Wd('follow', 6) - st;
    add({ id: 'S07', at: st, note: 'sunny street: Raj walks away from his front door (19) towards us, relaxed; pills DAY 19 ✓, then TOMORROW: AI CAN CLONE YOUR VOICE, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      raj2.group.rotation.set(0, 0, 0); raj2.group.position.set(0.1, 0, 0.6 + lt * 0.55); walkPose(raj2, lt * 5); cam.position.set(0.5, 1.6, 8.2 + lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) { pill('DAY 19 ✓', 540, 340, eob(seg(lt, dy - 0.1, dy + 0.2)), '#FFFFFF', GREEN, 70); if (lt > tm - 0.15) { pill('TOMORROW:', 540, 470, eob(seg(lt, tm - 0.15, tm + 0.1)), INK, YEL, 56); pill('AI CAN CLONE YOUR VOICE', 540, 580, eob(seg(lt, tm + 0.3, tm + 0.6)), '#FFFFFF', DARK, 52); } }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy, 'sparkle', { gain: 0.35 }); cue(st + tm, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
