// SCAM ALERT · FAKE AMAZON CALL ("You bought an iPhone. Press 1 to cancel") : SecureWithVikash, Deep Dive 3D (bright study room, sunny street, dim scammer room).
// Frame 1 = the call on a big phone + WOULD YOU PRESS 1?; twist at 13 s, the rule at ~54%. Dave and the £899 are made up.
// SOUND TEST day 3 (15-17 Dec): script.json "drama": true + drop cues before the twist and the fix + a riser into the CTA.
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { ellipsoid, smin, mesh } from './core/sdf.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
const DARK = 'rgba(12,14,20,0.85)';
function hookCard(l1, l2, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 4); const s = lerp(0.9, 1, eob(clamp(k * 2))); ctx.translate(540, 370); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(12,14,20,0.86)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-470, -130, 940, 260, 48); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 0, -48, 70, '#FFFFFF', 900, 'center'); T(ctx, l2, 0, 52, 56, YEL, 900, 'center'); ctx.restore();
}
function fitCard(l1, l2, k, c2 = RED, y0 = 640) {
  if (k <= 0) return; ctx.save(); const y = lerp(y0 + 80, y0, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3);
  ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(90, y - 190, 900, 380, 46); ctx.fill(); ctx.shadowBlur = 0;
  const fit = (txt, max) => { let sz = max; ctx.font = `900 ${sz}px Inter`; while (ctx.measureText(txt).width > 820 && sz > 30) { sz -= 2; ctx.font = `900 ${sz}px Inter`; } return sz; };
  T(ctx, l1, 540, y - 75, fit(l1, 72), INK, 900, 'center'); T(ctx, l2, 540, y + 60, fit(l2, 84), c2, 900, 'center'); ctx.restore();
}
const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
/** a fingertip: soft ring + dot, p = press 0..1 */
function finger(g, x, y, p) { g.save(); g.globalAlpha = 0.85; g.strokeStyle = '#1D70B8'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, lerp(34, 26, p), 0, 7); g.stroke(); g.fillStyle = `rgba(29,112,184,${0.25 + 0.4 * p})`; g.beginPath(); g.arc(x, y, 20, 0, 7); g.fill(); g.restore(); }
/** long hair: a soft bob behind the head and over the ears, added to human.head */
let BOB = null;
function longHair(h, col) { BOB ||= mesh((p) => smin(ellipsoid(p, [0, 0.07, -0.05], [0.115, 0.16, 0.065]), smin(ellipsoid(p, [-0.098, 0.05, -0.015], [0.03, 0.14, 0.05]), ellipsoid(p, [0.098, 0.05, -0.015], [0.03, 0.14, 0.05]), 0.03), 0.04), [[-0.17, -0.15, -0.16], [0.17, 0.27, 0.08]], 0.008); const m = new THREE.Mesh(BOB, new THREE.MeshStandardMaterial({ color: col, roughness: 0.65 })); m.castShadow = true; m.receiveShadow = true; h.head.add(m); }
const walkPose = (h, ph, extra = {}) => { const s = Math.sin(ph); h.pose({ hipL: [s * 26, 0, 2], hipR: [-s * 26, 0, 2], knL: Math.max(0, -Math.sin(ph + 0.6)) * 40 + 4, knR: Math.max(0, Math.sin(ph + 0.6)) * 40 + 4, shL: [-s * 20, 0, 6], shR: [s * 20, 0, 6], elL: 18, elR: 18, spine: [3, s * 4, 0], ...extra }); h.hips.position.y = 0.93 - Math.abs(Math.cos(ph)) * 0.012; };

// ── phone screens (360 x 740) ──
/** the call. o: { b: bubble lines, bk, pad: 0..1 show keypad, press: 0..1 finger on 1, hang: 0..1 } */
function call(g, w, h, t, { b = null, bk = 1, pad = 0, press = 0, hang = 0 } = {}) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2B2F3A'); gr.addColorStop(1, '#14161C'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  T(g, '"Amazon"', w / 2, 92, 38, '#FFFFFF', 900, 'center'); T(g, hang > 0.5 ? 'Call ended' : `0:${String(4 + Math.floor(t)).padStart(2, '0')}`, w / 2, 132, 21, hang > 0.5 ? '#FF8A8A' : '#9AA3B2', 800, 'center');
  if (b && bk > 0) { g.save(); g.globalAlpha = clamp(bk * 3); rr(g, 20, 160, w - 40, 30 + b.length * 34, 22, '#FFFFFF'); b.forEach((s, i) => T(g, s, w / 2, 192 + i * 34, 23, i ? INK : RED, 900, 'center')); g.restore(); }
  if (pad > 0) { g.save(); g.globalAlpha = clamp(pad * 2); for (let i = 0; i < 9; i++) { const x = 80 + (i % 3) * 100, y = 345 + Math.floor(i / 3) * 88, on = i === 0; g.fillStyle = on ? (press > 0.6 ? RED : YEL) : '#3A404E'; g.beginPath(); g.arc(x, y, on ? 40 - 5 * Math.sin(clamp(press) * Math.PI) : 36, 0, 7); g.fill(); T(g, String(i + 1), x, y + 1, 32, on && press <= 0.6 ? INK : '#FFF', 900, 'center'); } g.restore(); if (press > 0) finger(g, 96, 362, press); }
  const r = 38 * (1 + 0.25 * Math.sin(clamp(hang) * Math.PI)); g.fillStyle = '#E5484D'; g.beginPath(); g.arc(w / 2, 664, r, 0, 7); g.fill(); g.save(); g.translate(w / 2, 668); g.strokeStyle = '#FFF'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.arc(0, 14, 24, -Math.PI * 0.82, -Math.PI * 0.18); g.stroke(); g.restore(); if (hang > 0 && hang < 1) finger(g, w / 2 + 12, 680, hang);
}
const BUB = ['You bought an iPhone.', '£899.00', 'Press 1 to cancel.'];
/** the real app: his orders, no iPhone */
function orders(g, w, h, k, ok) { g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.fillRect(0, 0, w, 130); T(g, 'Amazon app', 26, 66, 21, '#C9D3E6', 800); T(g, 'Your Orders', 26, 100, 32, '#FFF', 900);
  [['🧦', 'Warm socks', '9 Dec'], ['☕', 'Kettle', '2 Dec'], ['📖', 'Crime novel', '24 Nov']].forEach(([e, n, s], i) => { const kk = clamp(k * 3 - i); if (kk <= 0) return; const y = 156 + i * 128; g.save(); g.globalAlpha = kk; rr(g, 18, y, w - 36, 110, 18, '#FFFFFF'); T(g, e, 62, y + 56, 42, INK, 700, 'center'); T(g, n, 110, y + 40, 26, INK, 900); T(g, s, 110, y + 74, 20, '#5B6577', 700); g.restore(); });
  if (ok > 0) { g.save(); g.globalAlpha = clamp(ok * 3); rr(g, 18, 566, w - 36, 110, 18, '#E3F5EA'); T(g, 'iPhone orders: 0 ✓', w / 2, 622, 30, GREEN, 900, 'center'); g.restore(); } }
// ── laptop screens (880 x 560) ──
function install(g, w, h, k) { g.fillStyle = '#E9EEF5'; g.fillRect(0, 0, w, h); rr(g, 110, 70, 660, 420, 28, '#FFFFFF'); g.fillStyle = '#E07A3F'; g.beginPath(); g.roundRect(390, 110, 100, 100, 24); g.fill(); T(g, '⇄', 440, 162, 64, '#FFF', 900, 'center'); T(g, 'Remote Help app', 440, 252, 42, INK, 900, 'center'); rr(g, 180, 310, 520, 34, 17, '#DDE2EA'); if (k > 0) rr(g, 180, 310, Math.max(34, 520 * clamp(k)), 34, 17, k >= 1 ? GREEN : '#1D70B8'); T(g, k >= 1 ? 'Installed ✓' : `Installing… ${Math.round(clamp(k) * 100)}%`, 440, 400, 38, k >= 1 ? GREEN : '#5B6577', 900, 'center'); }
/** Dave's bank, moved by someone else's cursor. k 0..1 */
function bank(g, w, h, k) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#B3202E'; g.fillRect(0, 0, w, 64); T(g, 'THE CALLER IS CONTROLLING THIS COMPUTER', w / 2, 34, 31, '#FFF', 900, 'center'); T(g, "Dave's bank", 50, 120, 38, INK, 900); rr(g, 50, 156, w - 100, 120, 20, '#F1F3F7'); T(g, 'Savings', 84, 217, 32, '#5B6577', 800); T(g, '£6,240.00', w - 84, 217, 48, INK, 900, 'right');
  rr(g, 50, 310, w - 100, 78, 14, '#F1F3F7'); const q = 'Send to: new payee'; T(g, q.slice(0, Math.ceil(q.length * clamp(k * 2.2))), 80, 351, 32, INK, 800); rr(g, 50, 424, 360, 90, 45, k > 0.85 ? RED : '#1D70B8'); T(g, 'Send money', 230, 471, 36, '#FFF', 900, 'center');
  const cx = lerp(760, 300, eio(clamp(k * 1.15))), cy = lerp(220, 480, eio(clamp(k * 1.15))) + Math.sin(k * 9) * 20; g.save(); g.translate(cx, cy); g.scale(1.9, 1.9); g.fillStyle = RED; g.strokeStyle = '#FFF'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 34); g.lineTo(9, 26); g.lineTo(16, 40); g.lineTo(22, 37); g.lineTo(15, 23); g.lineTo(27, 22); g.closePath(); g.fill(); g.stroke(); g.restore(); }
/** generic smartphone, drawn flat, with a price tag */
function device(cx, cy, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.08); ctx.scale(s * eob(clamp(k)), s * eob(clamp(k))); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; rr(ctx, -95, -190, 190, 380, 34, '#2B3550'); ctx.shadowBlur = 0; rr(ctx, -82, -177, 164, 354, 24, '#8FC7F2'); ctx.fillStyle = '#F2B233'; ctx.beginPath(); ctx.arc(10, 40, 70, 0, 7); ctx.fill(); rr(ctx, 10, 90, 190, 84, 16, '#FFFFFF'); T(ctx, '£899', 105, 134, 56, RED, 900, 'center'); ctx.restore(); }

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const DIM = { ...IN, exposure: 0.74, warm: -0.02, vignette: 0.4 };
  const look = { skin: '#E6B594', shirt: '#3E7CC9', pants: '#4A4033', hair: '#B9BCC2', iris: '#3A5A7A' };
  const R = CY.studyRoom(E), LT = R.laptop, dave = new Human(look); R.scene.add(dave.group);
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); dave.arm.R.el.add(ph.group);
  const HF = CY.houseFront(E), dave2 = new Human(look); HF.scene.add(dave2.group);
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#D9A07E', shirt: '#3B3F47', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  const sit = (h, o = {}) => { h.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, shL: [42, 0, 10], shR: [42, 0, 10], elL: 55, elR: 55, spine: [6, 0, 0], head: [8, 0, 0], ...o }); h.hips.position.y = 0.66; };
  const B = V3(-0.9, 0, 0.5);
  const hold = (o = {}) => { ph.group.visible = true; dave.group.position.copy(B); dave.group.rotation.set(0, 0.25, 0); dave.pose({ shR: [38, -32, 8], elR: 98, head: [30, -12, 0], spine: [8, -4, 0], ...o }); dave.hips.position.y = 0.93; };
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.1, 0));
  const blur = (t, o = {}) => { hold(o); const a = 0.75 - t * 0.03, r = 2.3 - 0.2 * Math.sin(t * 0.7); cam.position.set(B.x + Math.sin(a) * r, 1.5 + 0.1 * Math.sin(t * 0.5), B.z + Math.cos(a) * r); cam.lookAt(B.x, 1.22, B.z); room(6, { aperture: 0.01, maxblur: 0.016 }); };
  const med = (lt, d, o = {}, dy = 0) => { hold(o); const F = B.clone().add(V3(0, 1.35, 0)); cam.position.copy(B).add(lerpV(V3(1.35, 1.6, 2.9), V3(1.05, 1.55, 2.35), eio(lt / d))); cam.lookAt(F.x + 0.12, F.y - 0.08 + dy, F.z); room(cam.position.distanceTo(F)); };
  const face = (lt, d, o = {}) => { hold(o); const Hh = headW(dave); cam.position.copy(B).add(lerpV(V3(0.95, 1.48, 2.2), V3(0.8, 1.45, 1.85), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.12, Hh.z); room(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const scr = (fn) => ph.draw(fn);
  /** over Dave's shoulder; hands: 1 typing, 0 lifted off the keys */
  const shoulder = (lt, d, hands = 1) => { ph.group.visible = false; dave.group.position.set(0.3, 0, -0.2); dave.group.rotation.set(0, Math.PI, 0); const a = hands * Math.sin(lt * 18) * 4; sit(dave, hands ? { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] } : { shL: [-4, 0, 14], shR: [-4, 0, 14], elL: 12, elR: 12, spine: [-4, 0, 0] }); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.75, 1.48, 0), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); room(1.4, { aperture: 0.004 }); };
  const dim = (q, d) => { const a = Math.sin(q * 16) * 4; sit(bad, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); cam.position.copy(lerpV(V3(2.1, 1.75, 1.3), V3(1.85, 1.66, 1.05), eio(q / d))); cam.lookAt(0.35, 1.13, -0.5); E.render(Q.scene, cam, { ...DIM, focus: 2.2 }); BL(); };
  const card = (fn, k, cy) => { if (k <= 0) return; const sc = lerp(0.92, 1, eob(clamp(k))); ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(540, cy); ctx.scale(sc, sc); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; rr(ctx, -505, -330, 1010, 660, 34, '#1E2229'); ctx.shadowBlur = 0; ctx.beginPath(); ctx.roundRect(-480, -306, 960, 611, 14); ctx.clip(); ctx.translate(-480, -306); ctx.scale(960 / 880, 611 / 560); fn(ctx, 880, 560); ctx.restore(); };
  const speech = (l1, l2, y, k, col = INK) => { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 3); const s = lerp(0.9, 1, eob(clamp(k))); ctx.translate(540, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 30; rr(ctx, -430, -95, 860, 180, 46, '#FFFFFF'); ctx.shadowBlur = 0; ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(170, 80); ctx.lineTo(270, 80); ctx.lineTo(275, 150); ctx.fill(); T(ctx, l1, 0, -42, 54, col, 900, 'center'); T(ctx, l2, 0, 30, 54, col, 900, 'center'); ctx.restore(); };

  // 0 · Would you press one? It's Amazon calling, about the iPhone you just bought.
  { const st = cut(0), sw = Wd("it's", 0) - st + 0.3, ip = Wd('iphone', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: big phone, a call from "Amazon": You bought an iPhone, £899, Press 1 to cancel, yellow 1; hook WOULD YOU PRESS 1?; then Dave listening, the £899 phone pops on "iPhone"', draw(lt, d, t) {
      const f = (g, w, h) => call(g, w, h, t, { b: BUB, pad: 1 }); scr(f);
      if (lt < sw) { blur(t, { head: [24, -10, 0] }); phone2d(540, 935, lerp(1.04, 1.1, eio(lt / sw)), f); hookCard('WOULD YOU PRESS 1?', 'FAKE AMAZON CALL · UK', 1); }
      else { face(lt - sw, d - sw, { head: [22, -10 + 5 * Math.sin(lt * 3), 0], lid: -0.2 }); pill('"IT\'S AMAZON CALLING"', 540, 340, eob(seg(lt, sw, sw + 0.25)), '#FFFFFF', DARK, 56); device(800, 1050, 1.0, seg(lt, ip - 0.15, ip + 0.15)); }
    } });
    cue(st + sw, 'whoosh', { gain: 0.45 }); cue(st + ip - 0.1, 'pop', { gain: 0.5 }); }

  // 1 · Dave never ordered it. So he presses one, to cancel.
  { const st = cut(1), nv = Wd('never', 1) - st, so = Wd('so', 1) - st, on = Wd('one', 1) - st;
    add({ id: 'S02', at: st, note: 'Dave shakes his head, pill DAVE NEVER ORDERED IT; on "So" the big phone: a finger presses 1 (turns red) on "one"', draw(lt, d, t) {
      const f = (g, w, h) => call(g, w, h, t, { b: BUB, pad: 1, press: lt < so ? 0 : seg(lt, so + 0.2, on + 0.15) }); scr(f);
      if (lt < so - 0.08) { med(lt, so, { head: [14, -10 + 16 * Math.sin(lt * 9), 0] }); pill('DAVE NEVER ORDERED IT', 540, 340, eob(seg(lt, nv - 0.15, nv + 0.15)), YEL, DARK, 54); }
      else { blur(t); phone2d(540, 890, lerp(1.1, 1.28, eio(seg(lt, so, d))), f); pill('HE PRESSES 1', 540, 330, eob(seg(lt, on - 0.1, on + 0.2)), '#FFFFFF', RED, 66); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + so - 0.08, 'whoosh', { gain: 0.35 }); cue(st + on + 0.1, 'tock', { gain: 0.6 }); }

  // 2 · A friendly man offers a refund. He just needs Dave to install a little app.
  { const st = cut(2), rf = Wd('refund', 2) - st, he = Wd('he', 2) - st, ins = Wd('install', 2) - st;
    add({ id: 'S03', at: st, note: 'Dave relieved, the caller\'s speech bubble "No problem, sir. / Here\'s your refund."; on "He just needs" over Dave\'s shoulder: the Remote Help app installs to 100%', draw(lt, d, t) {
      if (lt < he - 0.08) { const f = (g, w, h) => call(g, w, h, t, { b: ['Connected', 'Refund team'] }); scr(f); med(lt, he, { head: [18, -8, 0] }, 0.11); speech('"No problem, sir.', 'I\'ll refund you."', 330, seg(lt, 0.15, 0.4)); phone2d(810, 960, 0.66, f, 0.03); pill('REFUND: £899', 540, 1290, eob(seg(lt, rf - 0.1, rf + 0.2)), '#FFFFFF', GREEN, 58); }
      else { const f = (g, w, h) => install(g, w, h, seg(lt, ins - 0.3, d - 0.35)); LT.draw(f); shoulder(lt - he, d - he); card(f, seg(lt, he - 0.08, he + 0.2), 860); pill('"JUST INSTALL THIS APP"', 540, 400, eob(seg(lt, he, he + 0.3)), '#FFFFFF', DARK, 56); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + rf, 'pop', { gain: 0.45 }); cue(st + he - 0.08, 'whoosh', { gain: 0.35 }); }

  // 3 · But it isn't Amazon. And that app lets him control Dave's whole computer. (TWIST)
  { const st = cut(3), nt = Wd("isn't", 3) - st, an = Wd('and', 3) - st, wh = Wd('whole', 3) - st;
    add({ id: 'S04', at: st, note: 'the caller\'s dim room, stamp NOT AMAZON; on "And that app" Dave\'s laptop: red banner, a red cursor moves by itself, opens his bank, Send money; Dave\'s hands are off the keys', draw(lt, d, t) {
      if (lt < an - 0.08) { dim(lt, an); stamp('NOT AMAZON', 540, 1200, seg(lt, nt - 0.1, nt + 0.15), 108); pill('THE CALLER IS A SCAMMER', 540, 305, eob(seg(lt, nt + 0.3, nt + 0.6)), '#FF8A8A', DARK, 50); }
      else { const f = (g, w, h) => bank(g, w, h, seg(lt, an + 0.1, d - 0.3)); LT.draw(f); shoulder(lt - an, d - an, 0); card(f, seg(lt, an - 0.08, an + 0.2), 860); pill("DAVE ISN'T TOUCHING IT", 540, 400, eob(seg(lt, wh - 0.9, wh - 0.6)), '#FFFFFF', RED, 56); }
    } });
    cue(st + nt, 'tock', { gain: 0.5 }); cue(st + an - 0.08, 'whoosh', { gain: 0.45 }); }

  // 4 · Amazon will never ask you to install an app to get help. (THE RULE)
  { const st = cut(4), ins = Wd('install', 4) - st;
    add({ id: 'S05', at: st, note: 'bright room, Dave looks up; big card AMAZON WILL NEVER ASK YOU / TO INSTALL AN APP FOR HELP; row ✗ "INSTALL THIS APP"', draw(lt, d, t) {
      scr((g, w, h) => call(g, w, h, t, { b: ['"Install this app', 'to get your refund"'] })); med(lt, d, { shR: [24, -22, 8], elR: 78, head: [10, -6, 0] }); fitCard('AMAZON WILL NEVER ASK YOU', 'TO INSTALL AN APP FOR HELP', seg(lt, 0.1, 0.5), RED, 960); checkRow('"INSTALL THIS APP"', 1270, seg(lt, ins - 0.1, ins + 0.15), false, 54);
    } });
    cue(st + 0.15, 'pop', { gain: 0.45 }); cue(st + ins, 'tock', { gain: 0.4 }); }

  // 5 · So hang up. Open the Amazon app yourself, and check your orders. No iPhone? No problem.
  { const st = cut(5), hg = Wd('hang', 5) - st, op = Wd('open', 5) - st, od = Wd('orders', 5) - st, no = Wd('no', 5) - st, pr = Wd('problem', 5) - st;
    add({ id: 'S06', at: st, note: 'finger on the red button, Call ended, pill HANG UP; on "Open" the real app: Your Orders (socks, kettle, novel), iPhone orders: 0 ✓; on "No iPhone?" Dave smiles at it, stamp NO PROBLEM', draw(lt, d, t) {
      if (lt < op - 0.08) { const f = (g, w, h) => call(g, w, h, t, { b: ['"Install this app', 'to get your refund"'], hang: seg(lt, hg - 0.1, hg + 0.35) }); scr(f); blur(t); phone2d(540, 890, 1.12, f); pill('HANG UP', 540, 330, eob(seg(lt, hg - 0.1, hg + 0.15)), '#FFFFFF', RED, 80); }
      else { const f = (g, w, h) => orders(g, w, h, seg(lt, op + 0.2, od), seg(lt, od + 0.1, od + 0.35)); scr(f);
        if (lt < no - 0.1) { blur(t); phone2d(540, 910, lerp(1.04, 1.14, eio(seg(lt, op, no))), f); pill('CHECK THE REAL APP YOURSELF', 540, 340, eob(seg(lt, op, op + 0.3)), '#FFFFFF', GREEN, 50); }
        else { face(lt - no, d - no, { head: [16, -8, 0], spine: [2, -4, 0] }); phone2d(800, 1010, 0.62, f, 0.03); stamp('NO iPHONE? NO PROBLEM', 540, 350, seg(lt, pr - 0.15, pr + 0.1), 66, GREEN, -0.04); } }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + hg + 0.2, 'tock', { gain: 0.5 }); cue(st + op - 0.08, 'whoosh', { gain: 0.4 }); cue(st + od + 0.1, 'pop', { gain: 0.45 }); cue(st + pr, 'sparkle', { gain: 0.4 }); }

  // 6 · Comment ORDER
  { const st = cut(6), ky = Wd('order', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred room; COMMENT ORDER card ("I\'ll DM you the checks")', draw(lt, d, t) { blur(t); commentCard('ORDER', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the checks"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 5; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 7 · Send this to someone who shops on Amazon. Follow for more.
  { const st = cut(7), fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'sunny street: Dave walks out toward us, relaxed; card SEND THIS TO SOMEONE / WHO SHOPS ON AMAZON ↗; FOLLOW @SecureWithVikash', draw(lt, d, t) {
      dave2.group.rotation.set(0, 0.1, 0); dave2.group.position.set(0, 0, 0.4 + lt * 0.8); walkPose(dave2, lt * 6); cam.position.set(0.45 + lt * 0.03, 1.6, 7.6 + lt * 0.35); cam.lookAt(0.1, 1.45, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) fitCard('SEND THIS TO SOMEONE', 'WHO SHOPS ON AMAZON ↗', seg(lt, 0.05, 0.35), RED, 480);
      else { pill('FOLLOW', 540, 420, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 560, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  // SOUND TEST cues (kit/SKILL.md, 15-17 Dec only)
  cue(L(3) - 0.6, 'drop', { dur: 0.6, hit: true });
  cue(L(4) - 0.6, 'drop', { dur: 0.6, hit: true });
  cue(L(6) - 1.2, 'riser', { dur: 1.2 });

  return { shots: S, cues: CUES };
}
