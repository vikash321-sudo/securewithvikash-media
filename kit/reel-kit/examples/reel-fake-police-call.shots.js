// SCAM ALERT · THE FAKE POLICE CALL (courier fraud) : SecureWithVikash, Deep Dive 3D (bright kitchen + sunny street).
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, titleCard, stamp, RED, GREEN, INK } from './core/ui2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);

// ── phone screens (360 x 740) ──
function callScreen(g, w, h, t, o = {}) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1F3A5F'); gr.addColorStop(1, '#0E1A2B'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  T(g, o.live ? 'On call · 02:14' : 'Incoming call', w / 2, 120, 22, '#B8C7DA', 700, 'center');
  const p = 1 + (o.live ? 0 : 0.06 * Math.sin(t * 14)); g.save(); g.translate(w / 2, 240); g.scale(p, p); g.fillStyle = '#3E6EA8'; g.beginPath(); g.arc(0, 0, 66, 0, 7); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(-30, -26); g.lineTo(0, -40); g.lineTo(30, -26); g.lineTo(26, 18); g.lineTo(0, 36); g.lineTo(-26, 18); g.closePath(); g.fill(); g.restore();
  T(g, 'POLICE', w / 2, 360, 40, '#FFFFFF', 900, 'center'); T(g, 'Fraud team', w / 2, 404, 24, '#B8C7DA', 700, 'center');
  if (o.tick > 0) { g.globalAlpha = clamp(o.tick * 2); g.fillStyle = 'rgba(46,158,91,0.9)'; g.beginPath(); g.roundRect(60, 436, w - 120, 44, 22); g.fill(); T(g, '✓ Number looks real', w / 2, 459, 20, '#FFFFFF', 800, 'center'); g.globalAlpha = 1; }
  const hang = o.hang || 0;
  if (o.live) { g.fillStyle = RED; g.beginPath(); g.arc(w / 2, 620, 46 * (1 + 0.15 * hang), 0, 7); g.fill(); T(g, '✆', w / 2, 622, 44, '#FFF', 900, 'center'); }
  else { g.fillStyle = RED; g.beginPath(); g.arc(90, 620, 42, 0, 7); g.fill(); g.fillStyle = GREEN; g.beginPath(); g.arc(w - 90, 620, 42, 0, 7); g.fill(); T(g, '✆', 90, 622, 40, '#FFF', 900, 'center'); T(g, '✆', w - 90, 622, 40, '#FFF', 900, 'center'); }
  if (hang > 0.5) { g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillRect(0, 0, w, h); T(g, 'Call ended', w / 2, 360, 36, '#FFFFFF', 900, 'center'); }
}
function dialScreen(g, w, h, n) {
  g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); T(g, '101'.slice(0, n), w / 2, 150, 72, INK, 900, 'center'); T(g, n >= 3 ? 'Police non-emergency' : ' ', w / 2, 210, 20, '#5B6577', 700, 'center');
  for (let i = 0; i < 12; i++) { const x = 70 + (i % 3) * 110, y = 290 + Math.floor(i / 3) * 90; g.fillStyle = '#E3E7EE'; g.beginPath(); g.arc(x, y, 36, 0, 7); g.fill(); T(g, '123456789*0#'[i], x, y + 2, 30, INK, 800, 'center'); }
  g.fillStyle = GREEN; g.beginPath(); g.arc(w / 2, 670, 40, 0, 7); g.fill(); T(g, '✆', w / 2, 672, 36, '#FFF', 900, 'center');
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const OUT = { exposure: 0.9, aperture: 0.0025, maxblur: 0.01, bloom: 0.1, bloomThreshold: 0.95, vignette: 0.25, warm: 0.02 };
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const K = SETS.kitchen(E), HF = CY.houseFront(E);
  const nanLook = { skin: '#F0C3A4', shirt: '#8E5EA2', pants: '#3A3F4A', hair: '#D8D8D8', iris: '#4A6A8A' };
  const nan = new Human(nanLook); K.scene.add(nan.group);
  const nan2 = new Human(nanLook); HF.scene.add(nan2.group);
  const cour = new Human({ skin: '#D9A07E', shirt: '#3B3F47', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); HF.scene.add(cour.group);
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); nan.arm.R.el.add(ph.group);
  ph.draw((g, w, h) => callScreen(g, w, h, 0));
  const env = CY.cashEnvelope(); K.scene.add(env); const envHand = CY.cashEnvelope(); envHand.rotation.set(Math.PI / 2, 0, 0); envHand.position.set(0, -0.37, 0.06); nan2.arm.R.el.add(envHand);
  const envC = CY.cashEnvelope(); envC.rotation.set(Math.PI / 2, 0, 0); envC.position.set(0, -0.37, 0.06); cour.arm.R.el.add(envC);
  const stacks = []; for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.03, 0.07), new THREE.MeshStandardMaterial({ color: '#6DAE6A', roughness: 0.6 })); b.castShadow = true; K.scene.add(b); stacks.push(b); }
  const walkPose = (h, ph, extra = {}) => { const s = Math.sin(ph); h.pose({ hipL: [s * 26, 0, 2], hipR: [-s * 26, 0, 2], knL: Math.max(0, -Math.sin(ph + 0.6)) * 40 + 4, knR: Math.max(0, Math.sin(ph + 0.6)) * 40 + 4, shL: [-s * 20, 0, 6], shR: [s * 20, 0, 6], elL: 18, elR: 18, spine: [3, s * 4, 0], ...extra }); h.hips.position.y = 0.93 - Math.abs(Math.cos(ph)) * 0.012; };
  const holdPhone = (o = {}) => { nan.group.position.set(0.25, 0, -0.85); nan.group.rotation.set(0, 0, 0); nan.pose({ shR: [58, -22, 12], elR: 78, head: [22, -8, 0], spine: [6, -4, 0], ...o }); };
  const resetK = () => { holdPhone(); env.position.set(-40, 0, 0); stacks.forEach((b) => b.position.set(-40, 0, 0)); };
  const resetH = () => { nan2.group.position.set(-40, 0, 0); cour.group.position.set(-40, 0, 0); envHand.visible = false; envC.visible = false; nan2.pose({}); cour.pose({}); };
  const kit = (focus, x = {}) => { E.render(K.scene, cam, { ...IN, focus, ...x }); BL(); };
  const out = (focus, x = {}) => { E.render(HF.scene, cam, { ...OUT, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.1, 0));
  const kBlur = (t) => { resetK(); const a = 0.75 - t * 0.055, r = 2.3 - 0.25 * Math.sin(t * 0.7); cam.position.set(0.25 + Math.sin(a) * r, 1.5 + 0.12 * Math.sin(t * 0.5), -0.85 + Math.cos(a) * r); cam.lookAt(0.25, 1.2, -0.85); kit(6, { aperture: 0.01, maxblur: 0.016 }); };
  const kMed = (lt, d) => { resetK(); const F = V3(0.25, 1.35, -0.85); cam.position.copy(lerpV(V3(1.3, 1.6, 2.3), V3(1.0, 1.55, 1.75), eio(lt / d))); cam.lookAt(F.x, F.y - 0.1, F.z); kit(cam.position.distanceTo(F)); };

  // 0 · HOOK: her phone rings in the kitchen; "This is the police… your card has been cloned"
  { const st = cut(0), rg = Wd('rings', 0) - st, pl = Wd('police', 0) - st, cl = Wd('cloned', 0) - st;
    add({ id: 'S01', at: st, note: 'kitchen, gran holds her phone; it rings (POLICE · Fraud team) and slides up; on "cloned" stamp CARD CLONED?', draw(lt, d, t) {
      kMed(lt, d); const k = seg(lt, rg - 0.5, rg);
      if (k > 0) phone2d(700, lerp(1500, 1010, eo(k)), 0.72, (g, w, h) => callScreen(g, w, h, lt), Math.sin(lt * 30) * 0.02 * (lt < pl ? 1 : 0));
      pill('📞 "THIS IS THE POLICE"', 540, 330, eob(seg(lt, pl - 0.1, pl + 0.2)), '#FFFFFF');
      stamp('CARD CLONED?', 390, 660, seg(lt, cl - 0.05, cl + 0.2), 66);
    } });
    cue(st + 0.1, 'alarm', { dur: 1.2, gain: 0.25 }); cue(st + rg - 0.4, 'whoosh', { gain: 0.45 }); cue(st + cl, 'slam', { gain: 0.6 }); }

  // 1 · the number even looks real (caller ID ✓) → CAN BE FAKED
  { const st = cut(1), rl = Wd('real', 1) - st;
    add({ id: 'S02', at: st, note: 'phone close: caller ID POLICE with green "Number looks real"; on "real" red stamp CAN BE FAKED', draw(lt, d, t) {
      kBlur(t); phone2d(540, 800, lerp(1.0, 1.08, eio(lt / d)), (g, w, h) => callScreen(g, w, h, lt + 3, { tick: seg(lt, 0.3, 0.6) }));
      pill('CALLER ID CAN BE FAKED', 540, 330, eob(seg(lt, rl - 0.1, rl + 0.2)), '#FF8A8A');
      stamp('FAKED', 540, 1180, seg(lt, rl, rl + 0.2), 90);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.35, 'pop', { gain: 0.4 }); cue(st + rl, 'slam', { gain: 0.55 }); }

  // 2 · they've arrested someone with your details: case-file card with ticks
  { const st = cut(2), ar = Wd('arrested', 2) - st, dt = Wd('details', 2) - st;
    add({ id: 'S03', at: st, note: 'blurred kitchen; CASE FILE card: SUSPECT ARRESTED, had: your name / your card / your address ticked', draw(lt, d, t) {
      kBlur(t); const k = seg(lt, ar - 0.3, ar + 0.1); if (k > 0) { ctx.save(); ctx.globalAlpha = clamp(k * 2); const y = lerp(840, 800, eo(k));
        ctx.fillStyle = '#F6EFD9'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(140, y - 330, 800, 660, 24); ctx.fill(); ctx.shadowBlur = 0;
        T(ctx, 'CASE FILE', 200, y - 260, 44, '#8A6D3B', 900); stamp('SUSPECT ARRESTED', 540, y - 150, seg(lt, ar, ar + 0.2), 54);
        ['Your name', 'Your bank card', 'Your address'].forEach((n, i) => { const kk = seg(lt, dt - 0.4 + i * 0.25, dt - 0.2 + i * 0.25); if (kk <= 0) return; T(ctx, '✓', 220, y - 20 + i * 100, 56, RED, 900); T(ctx, n, 290, y - 18 + i * 100, 52, INK, 800); });
        ctx.restore(); }
      pill('WHAT THE "POLICE" SAY', 540, 330, eob(seg(lt, 0.1, 0.4)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ar, 'slam', { gain: 0.5 }); for (let i = 0; i < 3; i++) cue(st + dt - 0.3 + i * 0.25, 'pop', { gain: 0.4 }); }

  // 3 · they need your help to catch them: close on gran, worried, nodding
  { const st = cut(3), hp = Wd('help', 3) - st;
    add({ id: 'S04', at: st, note: 'close-up of gran with the phone, worried, nodding; pill "HELP US CATCH THEM"', draw(lt, d, t) {
      resetK(); holdPhone({ head: [16 + 6 * Math.sin(lt * 6), -6, 0], lid: -0.2 }); const Hh = headW(nan);
      cam.position.copy(lerpV(V3(0.85, 1.58, 0.35), V3(0.7, 1.55, 0.05), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.05, Hh.z); kit(cam.position.distanceTo(Hh), { aperture: 0.004 });
      pill('"HELP US CATCH THEM"', 540, 330, eob(seg(lt, hp - 0.1, hp + 0.2)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + hp, 'pop', { gain: 0.4 }); }

  // 4 · take your cash out of the bank, keep it secret: cash stacks pile onto the worktop beside an envelope
  { const st = cut(4), cs = Wd('cash', 4) - st, sc = Wd('secret', 4) - st;
    add({ id: 'S05', at: st, note: 'worktop close: cash bundles drop in one by one next to an envelope; on "secret" stamp KEEP IT SECRET', draw(lt, d, t) {
      resetK(); env.position.set(0.55, 0.962, -1.6); stacks.forEach((b, i) => { const k = eo(seg(lt, cs - 0.2 + i * 0.2, cs + i * 0.2)); if (k <= 0) return; b.position.set(0.12 + (i % 2) * 0.17, 0.97 + Math.floor(i / 2) * 0.031 + (1 - k) * 0.3, -1.62); b.rotation.y = rnd(i) * 0.3; });
      const F = V3(0.3, 0.98, -1.6); cam.position.copy(lerpV(V3(0.95, 1.6, -0.25), V3(0.8, 1.5, -0.45), eio(lt / d))); cam.lookAt(F); kit(cam.position.distanceTo(F), { aperture: 0.004 });
      pill('"TAKE YOUR CASH OUT"', 540, 330, eob(seg(lt, cs - 0.1, cs + 0.2)), '#FFD43B');
      stamp('🤫 KEEP IT SECRET', 540, 1180, seg(lt, sc - 0.05, sc + 0.2), 70);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 6; i++) cue(st + cs + i * 0.2, 'tock', { gain: 0.45 }); cue(st + sc, 'slam', { gain: 0.5 }); }

  // 5 · a courier will collect it, for safekeeping: a courier walks up the street to her door
  { const st = cut(5), cr = Wd('courier', 5) - st, sf = Wd('safekeeping', 5) - st;
    add({ id: 'S06', at: st, note: 'sunny street: a courier walks along the pavement and turns up the path to No.12; pills', draw(lt, d, t) {
      resetH(); const k = clamp(lt / d); cour.group.position.set(lerp(-5, 0, eo(clamp(k * 1.6))), 0, k < 0.6 ? 6 : lerp(6, 3.6, seg(k, 0.6, 1))); cour.group.rotation.y = k < 0.6 ? Math.PI / 2 : Math.PI; walkPose(cour, lt * 7);
      const F = cour.group.position.clone().add(V3(0, 1.1, 0)); cam.position.copy(F.clone().add(lerpV(V3(3.0, 0.5, 5.5), V3(2.4, 0.4, 4.6), eio(k)))); cam.lookAt(F); out(cam.position.distanceTo(F));
      pill('A "COURIER" COMES TO YOUR DOOR', 540, 330, eob(seg(lt, cr - 0.1, cr + 0.2)), '#FFD43B', 'rgba(12,14,20,0.8)', 50);
      pill('"FOR SAFEKEEPING"', 540, 450, eob(seg(lt, sf - 0.1, sf + 0.2)), '#FFFFFF', 'rgba(12,14,20,0.8)', 50);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 8; i++) cue(st + 0.2 + i * 0.28, 'tock', { gain: 0.15 }); }

  // 6 · the courier knocks… and your money is gone: she hands over the envelope; he walks off
  { const st = cut(6), kn = Wd('knocks', 6) - st, gn = Wd('gone', 6) - st;
    add({ id: 'S07', at: st, note: 'doorstep: courier knocks, gran opens and hands the envelope; on "gone" he walks off with it; MONEY GONE', draw(lt, d, t) {
      resetH(); nan2.group.position.set(0, 0, -0.75); nan2.group.rotation.y = 0;
      const give = seg(lt, kn + 0.3, gn - 0.4), off = seg(lt, gn - 0.4, d);
      nan2.pose({ shR: [lerp(10, 55, eo(give)), -10, 10], elR: lerp(20, 40, give), head: [10, 0, 0] }); envHand.visible = give < 0.95 && lt > kn;
      cour.group.position.set(lerp(0, 0.8, off), 0, lerp(0.15, 2.5, off)); cour.group.rotation.y = off > 0 ? Math.PI * 0.15 : Math.PI;
      if (off > 0) walkPose(cour, lt * 7, { shR: [30, 0, 8], elR: 60 }); else cour.pose({ shR: [lt < kn + 0.2 ? 70 + 10 * Math.sin(lt * 30) : lerp(10, 50, give), 0, 8], elR: lt < kn + 0.2 ? 80 : 30 });
      envC.visible = give >= 0.95;
      const F = V3(0, 1.3, -0.3); cam.position.copy(lerpV(V3(2.2, 1.6, 3.2), V3(1.7, 1.5, 2.6), eio(lt / d))); cam.lookAt(F); out(cam.position.distanceTo(F));
      stamp('MONEY GONE', 540, 1180, seg(lt, gn - 0.05, gn + 0.2), 90);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 3; i++) cue(st + kn + i * 0.13, 'thud', { gain: 0.6 }); cue(st + gn, 'slam', { gain: 0.6 }); }

  // 7 · it's called courier fraud: wide street, he walks away; title stamp
  { const st = cut(7), cf = Wd('courier', 7) - st;
    add({ id: 'S08', at: st, note: 'wide street crane-up: courier walks off down the pavement; COURIER FRAUD stamp', draw(lt, d, t) {
      resetH(); nan2.group.position.set(0, 0, -0.75); nan2.pose({ head: [6, 20, 0] }); cour.group.position.set(1.5 + lt * 1.3, 0, 6); cour.group.rotation.y = Math.PI / 2; walkPose(cour, lt * 7); envC.visible = true;
      const F = cour.group.position.clone().add(V3(0, 1.0, 0)); cam.position.copy(lerpV(V3(-1.5, 2.0, 13), V3(-2.0, 3.5, 14.5), eio(lt / d))); cam.lookAt(F); out(cam.position.distanceTo(F), { aperture: 0.001 });
      stamp('COURIER FRAUD', 540, 800, seg(lt, cf - 0.1, cf + 0.15), 100);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + cf, 'slam', { gain: 0.7 }); }

  // 8 · real police will NEVER: withdraw cash / hand over your card / send a courier
  { const st = cut(8), nv = Wd('never', 8) - st, a = Wd('withdraw', 8) - st, b = Wd('card', 8) - st, c = Wd('courier', 8) - st;
    add({ id: 'S09', at: st, note: 'blurred kitchen; REAL POLICE WILL NEVER… three red-cross rows land on withdraw / card / courier', draw(lt, d, t) {
      kBlur(t); pill('REAL POLICE WILL NEVER', 540, 330, eob(seg(lt, nv - 0.1, nv + 0.2)), '#FF8A8A');
      checkRow('ASK YOU TO WITHDRAW CASH', 620, seg(lt, a - 0.1, a + 0.2), false, 48); checkRow('ASK FOR YOUR BANK CARD', 820, seg(lt, b - 0.1, b + 0.2), false, 48); checkRow('SEND A COURIER', 1020, seg(lt, c - 0.1, c + 0.2), false, 48);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); [nv, a, b, c].forEach((x, i) => cue(st + x, i ? 'pop' : 'thud', { gain: 0.55 })); }

  // 9 · so hang up, and call 101 from a different phone
  { const st = cut(9), hg = Wd('hang', 9) - st, ca = Wd('101', 9) - st;
    add({ id: 'S10', at: st, note: 'phone: red hang-up pressed on "hang" (Call ended); then a second phone dials 101', draw(lt, d, t) {
      kBlur(t);
      if (lt < ca - 0.35) phone2d(540, 800, 1.0, (g, w, h) => callScreen(g, w, h, 0, { live: true, hang: seg(lt, hg, hg + 0.25) }));
      else { const k = seg(lt, ca - 0.35, ca); phone2d(lerp(1300, 540, eo(k)), 800, 1.0, (g, w, h) => dialScreen(g, w, h, Math.floor(seg(lt, ca - 0.1, ca + 0.4) * 3.99))); }
      pill('HANG UP ✆', 540, 330, eob(seg(lt, hg - 0.1, hg + 0.2)), '#FF8A8A');
      if (lt > ca - 0.35) pill('CALL 101 · ANOTHER PHONE', 540, 330, 1, '#7CE0A3');
    } });
    cue(st + hg, 'slam', { gain: 0.5 }); cue(st + ca - 0.35, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ca + i * 0.15, 'tock', { gain: 0.5 }); }

  // 10 · scammers can keep your line open: diagram, your phone still connected to the scammer after you hang up
  { const st = cut(10), op = Wd('open', 10) - st;
    add({ id: 'S11', at: st, note: 'blurred kitchen; diagram YOUR PHONE —red line— SCAMMER, "still connected" pulses; same line = risky', draw(lt, d, t) {
      kBlur(t); const k = seg(lt, 0.1, 0.5); ctx.save(); ctx.globalAlpha = k;
      ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.roundRect(90, 520, 900, 560, 40); ctx.fill();
      const dash = (lt * 120) % 40; ctx.setLineDash([24, 16]); ctx.lineDashOffset = -dash; ctx.strokeStyle = RED; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(310, 760); ctx.lineTo(770, 760); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#3E6EA8'; ctx.beginPath(); ctx.roundRect(190, 650, 120, 220, 20); ctx.fill(); T(ctx, 'YOUR LINE', 250, 920, 34, INK, 900, 'center');
      ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(830, 720, 50, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(770, 770, 120, 100, 30); ctx.fill(); T(ctx, 'SCAMMER', 830, 920, 34, INK, 900, 'center');
      const p = 0.5 + 0.5 * Math.sin(lt * 8); T(ctx, 'STILL CONNECTED', 540, 700, 40, `rgba(214,40,57,${0.6 + 0.4 * p})`, 900, 'center');
      T(ctx, 'even after you hang up', 540, 1010, 36, '#5B6577', 700, 'center'); ctx.restore();
      pill('USE A DIFFERENT PHONE', 540, 330, eob(seg(lt, op - 0.1, op + 0.2)), '#7CE0A3');
    } });
    cue(st, 'zip', { gain: 0.4 }); cue(st + op, 'pop', { gain: 0.5 }); }

  // 11 · send this to your mum, your dad, your nan
  { const st = cut(11), m = Wd('mum', 11) - st, dd = Wd('dad', 11) - st, n = Wd('nan', 11) - st;
    add({ id: 'S12', at: st, note: 'share sheet: Mum / Dad / Nan each flip to Sent on their word', draw(lt, d, t) {
      kBlur(t); const ks = [m, dd, n].map((x) => seg(lt, x - 0.05, x + 0.1));
      phone2d(540, lerp(1150, 800, eo(seg(lt, 0, 0.35))), 0.95, (g, w, h) => { g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); T(g, 'Send to…', 30, 120, 34, INK, 900);
        [['Mum', '#E87A8C'], ['Dad', '#3E7CC9'], ['Nan', '#5E9A50']].forEach(([nm, c], i) => { const y = 200 + i * 120; g.fillStyle = c; g.beginPath(); g.arc(70, y + 30, 36, 0, 7); g.fill(); T(g, nm, 126, y + 30, 32, INK, 800);
          g.fillStyle = ks[i] > 0.5 ? GREEN : '#DDE2EA'; g.beginPath(); g.roundRect(246, y + 7, 90, 48, 24); g.fill(); T(g, ks[i] > 0.5 ? 'Sent' : 'Send', 291, y + 31, 22, ks[i] > 0.5 ? '#FFF' : INK, 800, 'center'); }); });
      pill('SEND THIS ↗', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.45 }); [m, dd, n].forEach((x) => cue(st + x, 'pop', { gain: 0.45 })); }

  // 12 · comment POLICE
  { const st = cut(12), pk = Wd('police', 12) - st;
    add({ id: 'S13', at: st, note: 'blurred kitchen; COMMENT POLICE card', draw(lt, d, t) {
      kBlur(t); commentCard('POLICE', seg(lt, pk - 0.4, pk + 0.6), "I'll DM you the warning signs");
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 6; i++) cue(st + pk - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 13 · follow: the street, gran safe at her door, slow pull back
  { const st = cut(13);
    add({ id: 'S14', at: st, note: 'wide sunny street, gran at her door (no courier); FOLLOW @SecureWithVikash', draw(lt, d, t) {
      resetH(); nan2.group.position.set(0, 0, -0.75); nan2.pose({ shR: [150, 0, 20], elR: 20 + 15 * Math.sin(lt * 8), head: [4, 0, 0] });
      cam.position.copy(lerpV(V3(1.5, 1.6, 6.5), V3(1.8, 2.2, 8.5), eio(lt / d))); cam.lookAt(0, 1.3, -0.5); out(7, { aperture: 0.0015 });
      pill('FOLLOW', 540, 1030, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1180, eob(seg(lt, 0.3, 0.6)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.15, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
