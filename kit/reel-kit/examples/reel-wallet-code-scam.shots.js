// SCAM ALERT · THE BANK CODE THAT PUTS YOUR CARD ON A SCAMMER'S PHONE (digital wallet fraud) : SecureWithVikash, Deep Dive 3D (bright room, shop till, dim scammer room, sunny street).
// Frame 1 = the code text on a big phone + WOULD YOU TYPE THIS CODE?; twist at 10 s, the rule at ~55%. Owen, the shop and the prices are made up. Calm sound (the 3-day sound test ended 17 Dec).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, fitCard, finger, walkPose, sit, screen } from './core/reelkit.js';

const CODE = '482913';
// ── phone screens (360 x 740) ──
function sms(g, w, h, k = 1) { g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, 150); g.fillStyle = '#1D70B8'; g.beginPath(); g.arc(w / 2, 78, 30, 0, 7); g.fill(); T(g, '£', w / 2, 80, 34, '#FFF', 900, 'center'); T(g, 'Your bank', w / 2, 128, 24, INK, 900, 'center');
  if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); rr(g, 20, 190, w - 40, 300, 26, '#E3E7EE'); T(g, 'Your one-time code is', 44, 236, 25, INK, 700); rr(g, 40, 268, w - 80, 92, 18, YEL); T(g, '482 913', w / 2, 317, 62, INK, 900, 'center'); T(g, 'Never share this code', 44, 404, 25, RED, 900); T(g, 'with anyone.', 44, 440, 25, RED, 900); g.restore(); }
/** a winter coat drawn flat, about 200 x 230 around (x, y) */
function coat(g, x, y, s, c = '#2F6FB5') { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = c; g.beginPath(); g.moveTo(-45, -105); g.lineTo(45, -105); g.lineTo(98, -70); g.lineTo(112, 70); g.lineTo(76, 76); g.lineTo(66, -10); g.lineTo(72, 115); g.lineTo(-72, 115); g.lineTo(-66, -10); g.lineTo(-76, 76); g.lineTo(-112, 70); g.lineTo(-98, -70); g.closePath(); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -80); g.lineTo(0, 115); g.stroke(); for (const yy of [-35, 15, 65]) { g.beginPath(); g.moveTo(-68, yy); g.lineTo(68, yy); g.stroke(); } g.fillStyle = '#E8D5B5'; g.beginPath(); g.ellipse(0, -103, 58, 24, 0, 0, 7); g.fill(); g.fillStyle = '#23405F'; g.beginPath(); g.ellipse(0, -98, 34, 13, 0, 0, 7); g.fill(); g.restore(); }
function ad(g, w, h, k = 1) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, 'WinterBargains', 24, 74, 26, INK, 900); T(g, 'Sponsored ad', 24, 106, 19, '#5B6577', 700); g.fillStyle = '#DDEBF7'; g.fillRect(0, 130, w, 350); coat(g, w / 2, 305, 1.25); g.save(); g.translate(286, 190); g.rotate(0.12); rr(g, -62, -38, 124, 76, 16, RED); T(g, '-85%', 0, 2, 40, '#FFF', 900, 'center'); g.restore();
  T(g, 'Warm winter coat', 24, 516, 28, INK, 900); T(g, '£19.99', 24, 564, 48, RED, 900); T(g, '£135', 206, 568, 30, '#9AA3B2', 800); g.fillStyle = '#9AA3B2'; g.fillRect(202, 566, 78, 4); rr(g, 24, 610, w - 48, 82, 41, INK); T(g, 'Buy now', w / 2, 652, 32, '#FFF', 900, 'center'); }
function pay(g, w, h, k, press) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, 'WinterBargains', 24, 74, 26, INK, 900); T(g, 'Pay £19.99', 24, 138, 40, INK, 900); [['Card number', '5200 •••• •••• 0042', 0], ['Expiry', '09/29', 0.5], ['Security code', '•••', 0.75]].forEach(([a, b, o], i) => { const y = 190 + i * 118; T(g, a, 24, y, 21, '#5B6577', 800); rr(g, 24, y + 18, w - 48, 66, 12, '#F1F3F7'); T(g, b.slice(0, Math.ceil(b.length * seg(k, o, o + 0.25 + (i ? 0 : 0.25)))), 42, y + 53, 27, INK, 800); }); rr(g, 24, 580, w - 48, 86, 43, press > 0.6 ? GREEN : '#1D70B8'); T(g, 'Pay £19.99', w / 2, 624, 33, '#FFF', 900, 'center'); if (press > 0) finger(g, w / 2 + 70, 636, press); }
function otp(g, w, h, n, caret = true, cross = 0) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, 'WinterBargains', 24, 74, 26, INK, 900); T(g, 'Almost done!', 24, 160, 38, INK, 900); T(g, 'Enter the code your', 24, 216, 25, '#5B6577', 800); T(g, 'bank just texted you', 24, 250, 25, '#5B6577', 800); for (let i = 0; i < 6; i++) { const x = 20 + i * 54; g.strokeStyle = i < n ? RED : '#1D70B8'; g.lineWidth = 4; g.beginPath(); g.roundRect(x, 300, 47, 76, 10); g.stroke(); if (i < n) T(g, CODE[i], x + 23, 341, 38, INK, 900, 'center'); } rr(g, 24, 430, w - 48, 82, 41, n >= 6 ? RED : '#AEB6C2'); T(g, 'Confirm', w / 2, 472, 32, '#FFF', 900, 'center'); }
/** bank card drawn flat, ~320 x 200 at scale 1 */
function bcard(g, x, y, s, rot = 0, c = '#7A3FB0', ice = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.shadowColor = 'rgba(0,0,0,0.3)'; g.shadowBlur = 20; rr(g, -160, -100, 320, 200, 22, c); g.shadowColor = 'transparent'; if (ice > 0) { g.globalAlpha = clamp(ice); rr(g, -160, -100, 320, 200, 22, '#9ED8F5'); g.globalAlpha = 1; } rr(g, -130, -50, 52, 40, 8, '#F2C94C'); T(g, "OWEN'S CARD", -130, 62, 28, ice > 0.5 ? INK : '#FFF', 900); T(g, '•••• 0042', -130, 25, 26, ice > 0.5 ? INK : '#E8DDF5', 800); if (ice > 0.5) T(g, '❄', 110, -50, 60, '#FFFFFF', 900, 'center'); g.restore(); }
/** the scammer's phone wallet; k = the card drops in, ok = added */
function wallet(g, w, h, k, ok, tap = 0) { g.fillStyle = '#14161C'; g.fillRect(0, 0, w, h); T(g, "Scammer's wallet", w / 2, 92, 29, '#FFF', 900, 'center'); if (k > 0) bcard(g, w / 2, lerp(-140, 260, eo(clamp(k))), 0.98); else { g.strokeStyle = '#4A5160'; g.lineWidth = 4; g.setLineDash([14, 12]); g.beginPath(); g.roundRect(24, 162, w - 48, 196, 22); g.stroke(); g.setLineDash([]); T(g, 'Add a card', w / 2, 262, 28, '#9AA3B2', 800, 'center'); }
  if (ok > 0) { g.save(); g.globalAlpha = clamp(ok * 3); rr(g, 24, 440, w - 48, 110, 22, RED); T(g, tap ? 'Ready to pay' : 'Card added ✓', w / 2, 497, 38, '#FFF', 900, 'center'); g.restore(); } if (tap) for (let i = 0; i < 3; i++) { g.strokeStyle = '#FFF'; g.globalAlpha = 0.4 + 0.2 * i; g.lineWidth = 8; g.beginPath(); g.arc(w / 2, 660, 26 + i * 26, -Math.PI * 0.8, -Math.PI * 0.2); g.stroke(); } g.globalAlpha = 1; }
function bankApp(g, w, h, k) { g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.fillRect(0, 0, w, 130); T(g, "Owen's bank app", 24, 90, 29, '#FFF', 900); bcard(g, w / 2, 260, 0.95, 0, '#7A3FB0', k); rr(g, 18, 410, w - 36, 110, 20, '#FFFFFF'); T(g, 'Freeze card', 42, 466, 29, INK, 900); rr(g, 230, 434, 100, 62, 31, k > 0.5 ? GREEN : '#AEB6C2'); g.fillStyle = '#FFF'; g.beginPath(); g.arc(lerp(262, 298, clamp(k)), 465, 25, 0, 7); g.fill(); if (k < 1) finger(g, lerp(262, 298, clamp(k)) + 6, 478, 1); if (k > 0.6) T(g, 'Card frozen ✓', w / 2, 572, 25, GREEN, 900, 'center'); }
function dial(g, w, h, n, t) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#24507A'); gr.addColorStop(1, '#14263A'); g.fillStyle = gr; g.fillRect(0, 0, w, h); T(g, '159'.slice(0, n), w / 2, 200, 120, '#FFF', 900, 'center'); T(g, 'Your real bank', w / 2, 300, 34, '#BFE3FF', 900, 'center'); if (n >= 3) T(g, 'Calling' + '.'.repeat(1 + Math.floor(t * 3) % 3), w / 2 - 60, 360, 28, '#FFF', 800); g.fillStyle = '#37A35B'; g.beginPath(); g.arc(w / 2, 600, 58, 0, 7); g.fill(); T(g, '📞', w / 2, 604, 54, '#FFF', 900, 'center'); }
function term(g, w, h, ok, t) { g.fillStyle = ok ? '#2E9E5B' : '#0F1A2A'; g.fillRect(0, 0, w, h); T(g, '£640', w / 2, 80, 56, '#FFF', 900, 'center'); T(g, ok ? '✓' : ')))', w / 2, 175, 90, '#FFF', 900, 'center'); }

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const DIM = { ...IN, exposure: 0.74, warm: -0.02, vignette: 0.4 };
  const look = { skin: '#8A5A3C', shirt: '#E07A3F', pants: '#2F3E5C', hair: '#14100D', iris: '#2A1A10' };
  const R = CY.studyRoom(E), owen = new Human(look); R.scene.add(owen.group);
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); owen.arm.R.el.add(ph.group);
  const HF = CY.houseFront(E), owen2 = new Human(look); HF.scene.add(owen2.group);
  const blook = { skin: '#E0AC86', shirt: '#3B3F47', pants: '#22283A', hair: '#2B1B10', iris: '#3A4A5A' };
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A'); const bad = new Human(blook); Q.scene.add(bad.group);
  const bp = CY.phone3d(); bp.group.rotation.set(-1.2, 0, 0); bp.group.position.set(0, -0.36, 0.06); bad.arm.R.el.add(bp.group);
  const SH = CY.shopTill(E), bad2 = new Human(blook); SH.scene.add(bad2.group); const sp = CY.phone3d(); sp.group.rotation.set(-1.45, 0, 0); sp.group.position.set(0, -0.37, 0.03); bad2.arm.R.el.add(sp.group);
  const till = new Human({ skin: '#E6B594', shirt: '#2E9E5B', pants: '#2B3550', hair: '#7A4A22', iris: '#3A5A7A' }); till.group.position.copy(SH.cashier); till.group.rotation.y = -Math.PI / 2; SH.scene.add(till.group);
  const B = V3(-0.9, 0, 0.5);
  const holdP = (h, p, o = {}) => { h.group.position.copy(p); h.group.rotation.set(0, 0.25, 0); h.pose({ shR: [38, -32, 8], elR: 98, head: [30, -12, 0], spine: [8, -4, 0], ...o }); h.hips.position.y = 0.93; };
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.1, 0));
  const blur = (t, o = {}) => { holdP(owen, B, o); const a = 0.75 - t * 0.03, r = 2.3 - 0.2 * Math.sin(t * 0.7); cam.position.set(B.x + Math.sin(a) * r, 1.5 + 0.1 * Math.sin(t * 0.5), B.z + Math.cos(a) * r); cam.lookAt(B.x, 1.22, B.z); room(6, { aperture: 0.01, maxblur: 0.016 }); };
  const med = (lt, d, o = {}, dy = 0) => { holdP(owen, B, o); const F = B.clone().add(V3(0, 1.35, 0)); cam.position.copy(B).add(lerpV(V3(1.35, 1.6, 2.9), V3(1.05, 1.55, 2.35), eio(lt / d))); cam.lookAt(F.x + 0.12, F.y - 0.08 + dy, F.z); room(cam.position.distanceTo(F)); };
  const face = (lt, d, o = {}) => { holdP(owen, B, o); const Hh = headW(owen); cam.position.copy(B).add(lerpV(V3(0.95, 1.48, 2.2), V3(0.8, 1.45, 1.85), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.1, Hh.z); room(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const dim = (q, d) => { holdP(bad, B, { head: [26, -10, 0] }); cam.position.copy(B).add(lerpV(V3(1.35, 1.6, 2.9), V3(1.05, 1.55, 2.4), eio(q / d))); cam.lookAt(B.x + 0.12, 1.34, B.z); E.render(Q.scene, cam, { ...DIM, focus: 2.6 }); BL(); };
  /** the till: r = reach 0..1 */
  const shop = (lt, d, r, ok, t) => { SH.terminal.draw((g, w, h) => term(g, w, h, ok, t)); sp.draw((g, w, h) => wallet(g, w, h, 1, 1, 1)); bad2.group.position.set(0.2, 0, 0.04); bad2.group.rotation.set(0, Math.PI / 2, 0); bad2.pose({ shR: [lerp(18, 50, eio(r)), 0, 4], elR: lerp(72, 18, eio(r)), shL: [4, 0, 8], elL: 12, head: [14, 6, 0], spine: [4, 0, 0] }); bad2.hips.position.y = 0.93; till.pose({ shL: [16, 0, 8], shR: [16, 0, 8], elL: 50, elR: 50, head: [10, 0, 0] }); till.hips.position.y = 0.93;
    cam.position.copy(lerpV(V3(0.2, 1.8, 4.3), V3(0.35, 1.65, 3.75), eio(clamp(lt / d)))); cam.lookAt(0.47, 1.27, 0); E.render(SH.scene, cam, { ...IN, focus: 3.4, aperture: 0.002 }); BL(); };

  // 0 · Would you type in this code? Your bank just texted it.
  { const st = cut(0), yo = Wd('your', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: big phone, a text from "Your bank": one-time code 482 913, never share; hook WOULD YOU TYPE THIS CODE?; on "Your bank" Owen reading it, the phone beside him', draw(lt, d, t) {
      const f = (g, w, h) => sms(g, w, h); ph.draw(f);
      if (lt < yo + 0.1) { blur(t); phone2d(540, 935, lerp(1.04, 1.12, eio(lt / yo)), f); hookCard('WOULD YOU TYPE THIS CODE?', 'BANK CODE SCAM · UK', 1); }
      else { med(lt - yo, d - yo, { head: [24, -10 + 4 * Math.sin(lt * 3), 0] }, 0.12); phone2d(800, 960, 0.74, f, 0.03); hookCard('WOULD YOU TYPE THIS CODE?', '"IT REALLY IS FROM MY BANK"', 1); }
    } });
    cue(st + yo + 0.1, 'whoosh', { gain: 0.4 }); }

  // 1 · Owen finds a cheap coat in an ad. He pays, and the page wants a code.
  { const st = cut(1), ch = Wd('cheap', 1) - st, he = Wd('he', 1) - st, an = Wd('and', 1) - st, co = Wd('code', 1) - st;
    add({ id: 'S02', at: st, note: 'Owen with his phone, the ad beside him: coat £19.99, -85%; on "He pays" big phone: card details fill, Pay pressed; on "the page wants a code" six boxes, the code goes in', draw(lt, d, t) {
      if (lt < he - 0.06) { const f = (g, w, h) => ad(g, w, h); ph.draw(f); if (lt < ch - 0.1) med(lt, he, { head: [26, -10, 0] }, 0.1); else blur(t); const k = eio(seg(lt, ch - 0.2, ch + 0.15)); phone2d(lerp(800, 540, k), lerp(960, 900, k), lerp(0.74, 1.12, k), f, 0.03 * (1 - k)); pill('A COAT FOR £19.99', 540, 340, eob(seg(lt, ch - 0.1, ch + 0.2)), YEL, DARK, 60); }
      else if (lt < an + 0.05) { const f = (g, w, h) => pay(g, w, h, seg(lt, he - 0.05, he + 0.4), seg(lt, he + 0.4, he + 0.65)); ph.draw(f); blur(t); phone2d(540, 900, 1.12, f); pill('HE TYPES IN HIS CARD', 540, 340, 1, '#FFFFFF', DARK, 56); }
      else { const f = (g, w, h) => otp(g, w, h, Math.floor(seg(lt, co - 0.35, d - 0.2) * 6.01)); ph.draw(f); blur(t); phone2d(540, 900, lerp(1.12, 1.2, eio(seg(lt, an, d))), f); pill('NOW IT WANTS A CODE', 540, 340, eob(seg(lt, an, an + 0.3)), '#FFFFFF', RED, 56); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ch, 'pop', { gain: 0.4 }); cue(st + he - 0.06, 'whoosh', { gain: 0.35 }); cue(st + he + 0.6, 'tock', { gain: 0.5 }); cue(st + an, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 6; i++) cue(st + co - 0.3 + i * 0.14, 'tock', { gain: 0.25 }); }

  // 2 · But it wasn't for the coat. It put his card on a scammer's phone. (TWIST)
  { const st = cut(2), co = Wd('coat', 2) - st, it = Wd('put', 2) - st - 0.1, ca = Wd('card', 2) - st, sc = Wd("scammer's", 2) - st;
    add({ id: 'S03', at: st, note: 'Owen looks up, the coat crossed out, stamp NOT FOR THE COAT; on "It put" the scammer\'s dim room, his phone: Owen\'s card drops into the wallet, Card added ✓ on "scammer\'s"', draw(lt, d, t) {
      if (lt < it) { ph.draw((g, w, h) => otp(g, w, h, 6)); face(lt, it, { head: [12, -8, 0], lid: -0.3 }); ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 30; rr(ctx, 600, 840, 400, 400, 40, '#FFFFFF'); ctx.restore(); coat(ctx, 800, 1042, 1.35); const x = seg(lt, co - 0.15, co + 0.15); ctx.strokeStyle = RED; ctx.lineWidth = 30; ctx.lineCap = 'round'; if (x > 0) { ctx.beginPath(); ctx.moveTo(640, 880); ctx.lineTo(lerp(640, 960, x), lerp(880, 1200, x)); ctx.stroke(); } stamp('NOT FOR THE COAT', 540, 340, seg(lt, co - 0.1, co + 0.15), 74); }
      else { const f = (g, w, h) => wallet(g, w, h, seg(lt, ca - 0.25, ca + 0.25), seg(lt, sc, sc + 0.2)); bp.draw(f); dim(lt - it, d - it); phone2d(760, 930, lerp(0.9, 1.0, eio(seg(lt, it, d))), f, 0.03); pill("OWEN'S CARD, SCAMMER'S PHONE", 540, 340, eob(seg(lt, sc - 0.1, sc + 0.2)), '#FFFFFF', RED, 48); }
    } });
    cue(st, 'whoosh', { gain: 0.35 }); cue(st + co, 'tock', { gain: 0.5 }); cue(st + it, 'whoosh', { gain: 0.4 }); cue(st + ca, 'zip', { gain: 0.4 }); cue(st + sc, 'pop', { gain: 0.45 }); }

  // 3 · Now a stranger can tap and pay with it. And Owen's card never left his pocket.
  { const st = cut(3), tp = Wd('tap', 3) - st, py = Wd('pay', 3) - st, an = Wd('and', 3, 's') - st, ow = Wd("owen's", 3) - st - 0.15, nv = Wd('never', 3) - st;
    add({ id: 'S04', at: st, note: 'a bright shop: the scammer reaches his phone to the card machine, £640 turns green ✓; on "And Owen\'s card" Owen at home, his real card glowing in his pocket: STILL IN HIS POCKET', draw(lt, d, t) {
      if (lt < ow) { shop(lt, ow, seg(lt, tp - 0.45, tp + 0.1), lt > py, t); pill(lt < py ? 'A STRANGER TAPS…' : 'PAID: £640 ✓', 540, 340, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', lt < py ? DARK : RED, 64); const c = screen(SH.terminal.group.position.clone().add(V3(0, 0.12, 0)), cam); if (lt < py + 0.5 && lt > tp - 0.1) for (let i = 0; i < 3; i++) { const k = ((lt - tp) * 1.6 + i / 3) % 1; ctx.strokeStyle = `rgba(255,212,59,${1 - k})`; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(c[0], c[1], 30 + k * 110, 0, 7); ctx.stroke(); } }
      else { const q = lt - ow; owen.group.position.copy(B); owen.group.rotation.set(0, 0.2, 0); ph.group.visible = false; owen.pose({ shL: [4, 0, 10], shR: [4, 0, 12], elL: 14, elR: 14, head: [4, -6 + 5 * Math.sin(q * 3), 0] }); owen.hips.position.y = 0.93; cam.position.copy(B).add(lerpV(V3(0.6, 1.45, 3.5), V3(0.52, 1.38, 3.2), eio(clamp(q / (d - ow))))); cam.lookAt(B.x, 1.16, B.z); room(3); ph.group.visible = true;
        const c = screen(owen.hips.getWorldPosition(new THREE.Vector3()).add(V3(0.1, -0.04, 0.12)), cam), k = eob(seg(q, 0.1, 0.4)); ctx.save(); ctx.globalAlpha = 0.5 + 0.3 * Math.sin(q * 7); ctx.strokeStyle = YEL; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(c[0], c[1], 120, 0, 7); ctx.stroke(); ctx.restore(); if (k > 0) bcard(ctx, c[0], c[1], 0.5 * k, -0.15); pill('STILL IN HIS POCKET', 540, 830, eob(seg(lt, nv - 0.1, nv + 0.2)), YEL, DARK, 62); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + tp, 'tock', { gain: 0.4 }); cue(st + py, 'pop', { gain: 0.5 }); cue(st + ow, 'whoosh', { gain: 0.35 }); cue(st + nv, 'pop', { gain: 0.4 }); }

  // 4 · Treat that code like your PIN. Never type it into a page from an ad. (THE RULE)
  { const st = cut(4), pi = Wd('pin', 4) - st, nv = Wd('never', 4) - st, pg = Wd('page', 4) - st;
    add({ id: 'S05', at: st, note: 'bright room, card TREAT THE CODE LIKE YOUR PIN; on "Never" the fake page\'s code boxes with a red cross: NEVER ON A PAGE FROM AN AD', draw(lt, d, t) {
      if (lt < nv - 0.1) { ph.draw((g, w, h) => sms(g, w, h)); med(lt, nv, { shR: [24, -22, 8], elR: 78, head: [10, -6, 0] }, 0.08); fitCard('TREAT THAT CODE', 'LIKE YOUR PIN', seg(lt, 0.1, 0.5), GREEN, 1010); }
      else { const f = (g, w, h) => otp(g, w, h, 0); ph.draw(f); blur(t); phone2d(540, 900, lerp(1.08, 1.16, eio(seg(lt, nv, d))), f); const x = seg(lt, pg - 0.3, pg + 0.1); ctx.strokeStyle = RED; ctx.lineWidth = 34; ctx.lineCap = 'round'; if (x > 0) { const a = seg(x, 0, 0.5), b = seg(x, 0.5, 1); ctx.beginPath(); ctx.moveTo(370, 740); ctx.lineTo(lerp(370, 710, a), lerp(740, 1080, a)); ctx.stroke(); if (b > 0) { ctx.beginPath(); ctx.moveTo(710, 740); ctx.lineTo(lerp(710, 370, b), lerp(740, 1080, b)); ctx.stroke(); } } pill('NEVER ON A PAGE FROM AN AD', 540, 340, eob(seg(lt, nv - 0.1, nv + 0.2)), '#FFFFFF', RED, 52); }
    } });
    cue(st + 0.1, 'pop', { gain: 0.45 }); cue(st + nv - 0.1, 'whoosh', { gain: 0.35 }); cue(st + pg, 'tock', { gain: 0.5 }); }

  // 5 · Already did? Freeze your card, and call one five nine.
  { const st = cut(5), fr = Wd('freeze', 5) - st, cd = Wd('card', 5) - st, ca = Wd('call', 5) - st, o = Wd('one', 5) - st, fi = Wd('five', 5) - st, ni = Wd('nine', 5) - st;
    add({ id: 'S06', at: st, note: 'ALREADY TYPED IT IN?; the bank app: Freeze card switch flips, the card ices over; on "call" the dialler: 1, 5, 9, Your real bank, Calling…', draw(lt, d, t) {
      if (lt < ca - 0.08) { const f = (g, w, h) => bankApp(g, w, h, seg(lt, fr + 0.05, cd)); ph.draw(f); blur(t); phone2d(540, 900, 1.12, f); if (lt < fr - 0.05) pill('ALREADY TYPED IT IN?', 540, 340, 1, YEL, DARK, 58); else pill('1. FREEZE YOUR CARD', 540, 340, 1, '#FFFFFF', GREEN, 60); }
      else { const f = (g, w, h) => dial(g, w, h, lt < o ? 0 : lt < fi ? 1 : lt < ni ? 2 : 3, t); ph.draw(f); face(lt - ca, d - ca, { head: [20, -8, 0] }); phone2d(770, 960, 0.86, f, 0.03); pill('2. CALL 159', 540, 340, eob(seg(lt, ca - 0.08, ca + 0.2)), '#FFFFFF', GREEN, 76); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + cd - 0.1, 'tock', { gain: 0.5 }); cue(st + cd, 'sparkle', { gain: 0.35 }); cue(st + ca - 0.08, 'whoosh', { gain: 0.35 }); [o, fi, ni].forEach((x) => cue(st + x, 'tock', { gain: 0.4 })); }

  // 6 · Comment WALLET
  { const st = cut(6), ky = Wd('wallet', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred room; COMMENT WALLET card ("I\'ll DM you the checks")', draw(lt, d, t) { blur(t); commentCard('WALLET', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the checks"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 6; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.3 }); }

  // 7 · Send this to a bargain hunter. Follow for more.
  { const st = cut(7), fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'sunny street: Owen walks out toward us, relaxed; card SEND THIS TO / A BARGAIN HUNTER ↗; FOLLOW @SecureWithVikash', draw(lt, d, t) {
      owen2.group.rotation.set(0, 0.1, 0); owen2.group.position.set(0, 0, 0.4 + lt * 0.8); walkPose(owen2, lt * 6); cam.position.set(0.45 + lt * 0.03, 1.6, 7.8 + lt * 0.35); cam.lookAt(0.1, 1.5, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) fitCard('SEND THIS TO', 'A BARGAIN HUNTER ↗', seg(lt, 0.05, 0.35), RED, 480);
      else { pill('FOLLOW', 540, 420, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 560, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
