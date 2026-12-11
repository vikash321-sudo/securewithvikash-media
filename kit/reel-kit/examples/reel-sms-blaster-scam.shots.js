// SCAM ALERT · THE FAKE PHONE MAST TEXT SCAM (UK) : SecureWithVikash, Deep Dive 3D (sunny street + parked car).
// Story: a scam text that never touched your network. Police stop a car in Waltham Cross with an SMS blaster inside;
// the giveaway is the officers' own phones getting the texts. Fix: never tap links in texts, open the app; Android: 2G off.
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Le, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets.js';
import * as CY from './core/cyber.js';
import { pill, label } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
const BANK = '#0E4C8A';

function hookCard(l1, l2, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 4); const s = lerp(0.9, 1, eob(clamp(k * 2))); ctx.translate(540, 370); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(12,14,20,0.86)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-460, -130, 920, 260, 48); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 0, -48, 84, '#FFFFFF', 900, 'center'); T(ctx, l2, 0, 52, 84, YEL, 900, 'center'); ctx.restore();
}

// ── phone screens (360 x 740) ──
const PARCEL = ['Parcels: your parcel is', 'held. Pay £1.45 to', 'rebook delivery:'];
/** the scam text in Messages. k = bubble in, cross = red ✗ over it */
function sms(g, w, h, k = 1, cross = 0, from = 'YourBank', lines = ['YourBank: a payment of', '£249.00 to AMZ-PAY was', 'made from your account.', 'Not you? Cancel it now:'], link = 'cancel-payment-help.***') {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F2F3F7'; g.fillRect(0, 0, w, 140);
  g.fillStyle = '#9AA3B2'; g.beginPath(); g.arc(w / 2, 62, 30, 0, 7); g.fill(); T(g, from[0], w / 2, 63, 28, '#FFF', 900, 'center'); T(g, from, w / 2, 116, 19, INK, 800, 'center');
  T(g, 'Text message · Today 18:42', w / 2, 175, 14, '#8A93A3', 700, 'center');
  if (k <= 0) return; const y = lerp(760, 205, eo(clamp(k * 2))); g.save(); g.globalAlpha = clamp(k * 3);
  const bh = 52 + lines.length * 30 + 20; g.fillStyle = '#E9EAEE'; g.beginPath(); g.roundRect(16, y, 316, bh, 22); g.fill();
  lines.forEach((s, i) => T(g, s, 32, y + 30 + i * 30, 17, INK, 600)); T(g, link, 32, y + 30 + lines.length * 30, 17, '#1A5FD0', 800);
  if (cross > 0) { const yy = y + 8, hh = bh - 16; g.strokeStyle = RED; g.lineWidth = 12; g.lineCap = 'round'; const c = clamp(cross * 2); g.beginPath(); g.moveTo(40, yy); g.lineTo(lerp(40, 300, c), lerp(yy, yy + hh, c)); g.stroke();
    if (cross > 0.5) { const c2 = clamp(cross * 2 - 1); g.beginPath(); g.moveTo(300, yy); g.lineTo(lerp(300, 40, c2), lerp(yy, yy + hh, c2)); g.stroke(); } }
  g.restore();
}
/** home screen: tap the bank app (tap 0-1), then the real app opens (open 0-1) */
function home(g, w, h, tap, open) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5B8FD6'); gr.addColorStop(1, '#9CC6F0'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  T(g, '18:44', w / 2, 70, 30, '#FFF', 800, 'center');
  const apps = [['Phone', '#2E9E5B'], ['Messages', '#34C759'], ['Camera', '#5B6577'], ['Maps', '#E8A23A'], ['YourBank', BANK], ['Mail', '#2F80ED'], ['Photos', '#E85D75'], ['Clock', '#222']];
  apps.forEach(([n, c], i) => { const x = 50 + (i % 4) * 87, y = 170 + Math.floor(i / 4) * 120; const big = n === 'YourBank' ? 1 + 0.15 * Math.sin(tap * Math.PI) : 1;
    g.save(); g.translate(x, y); g.scale(big, big); g.fillStyle = c; g.beginPath(); g.roundRect(-32, -32, 64, 64, 16); g.fill(); if (n === 'YourBank') T(g, '£', 0, 2, 34, '#FFF', 900, 'center'); g.restore(); T(g, n, x, y + 50, 13, '#FFF', 700, 'center'); });
  if (tap > 0 && tap < 1) { g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.arc(50, 290, 40 * tap, 0, 7); g.fill(); }
  if (open > 0) { g.save(); g.globalAlpha = clamp(open * 3); g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = BANK; g.fillRect(0, 0, w, 150);
    T(g, 'YourBank', w / 2, 70, 28, '#FFF', 900, 'center'); T(g, 'Opened from your home screen', w / 2, 112, 14, '#BFD3FF', 700, 'center');
    T(g, 'Recent payments', 24, 200, 20, INK, 900); [['Tesco', '£23.40'], ['TfL travel', '£8.10'], ['Netflix', '£10.99']].forEach(([a, b], i) => { T(g, a, 24, 250 + i * 50, 18, INK, 700); T(g, b, w - 24, 250 + i * 50, 18, INK, 700, 'right'); });
    if (open > 0.4) { g.fillStyle = '#E8F7EE'; g.beginPath(); g.roundRect(20, 430, w - 40, 120, 20); g.fill(); T(g, '✓ No £249 payment', w / 2, 470, 22, GREEN, 900, 'center'); T(g, 'The text was fake', w / 2, 512, 20, GREEN, 800, 'center'); }
    g.restore(); }
}
/** Android settings: Network & internet > SIMs > Allow 2G; off = 0-1 toggles it off */
function android(g, w, h, step, off) {
  g.fillStyle = '#F6F8FC'; g.fillRect(0, 0, w, h); const hd = ['Settings', 'Network & internet', 'SIMs'][Math.min(2, step)];
  T(g, hd, 24, 90, 26, INK, 900);
  const rows = step === 0 ? ['Network & internet', 'Connected devices', 'Apps', 'Battery'] : step === 1 ? ['Internet', 'SIMs', 'Airplane mode', 'Hotspot'] : ['Mobile data', 'Roaming', 'Preferred network', 'Allow 2G'];
  rows.forEach((r, i) => { const y = 160 + i * 86, hi = (step === 0 && i === 0) || (step === 1 && i === 1) || (step === 2 && i === 3);
    g.fillStyle = hi ? '#FFF4C2' : '#FFFFFF'; g.beginPath(); g.roundRect(14, y - 34, w - 28, 72, 16); g.fill(); T(g, r, 34, y, 20, INK, hi ? 900 : 700);
    if (step === 2 && i === 3) { const on = 1 - off; g.fillStyle = on > 0.5 ? '#2F6FE0' : '#B9C0CC'; g.beginPath(); g.roundRect(w - 96, y - 18, 64, 36, 18); g.fill(); g.fillStyle = '#FFF'; g.beginPath(); g.arc(lerp(w - 78, w - 50, on), y, 14, 0, 7); g.fill(); } });
  if (step === 2) { T(g, 'Name differs by phone, e.g.', 24, 540, 15, '#5B6577', 700); T(g, '"2G network protection"', 24, 566, 15, '#5B6577', 700); }
}
/** expanding red signal rings around a 2D point */
function rings(x, y, t, k = 1, col = '255,59,74') { if (k <= 0) return; ctx.save(); for (let i = 0; i < 4; i++) { const p = (t * 0.7 + i / 4) % 1; ctx.strokeStyle = `rgba(${col},${(1 - p) * 0.9 * k})`; ctx.lineWidth = 10 * (1 - p) + 2; ctx.beginPath(); ctx.arc(x, y, 30 + p * 420, 0, 7); ctx.stroke(); } ctx.restore(); }
/** the 2D "how it works" diagram: real mast → spam filter → phone (green); the car → straight to the phone (red) */
function diagram(k, skip, t) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 3);
  ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(70, 520, 940, 680, 44); ctx.fill(); ctx.shadowBlur = 0;
  ctx.strokeStyle = GREEN; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(190, 760); ctx.lineTo(230, 600); ctx.lineTo(270, 760); ctx.moveTo(205, 700); ctx.lineTo(255, 700); ctx.stroke(); T(ctx, 'YOUR NETWORK', 230, 810, 30, GREEN, 900, 'center');
  ctx.fillStyle = GREEN; ctx.beginPath(); ctx.moveTo(540, 600); ctx.lineTo(620, 630); ctx.lineTo(610, 720); ctx.lineTo(540, 770); ctx.lineTo(470, 720); ctx.lineTo(460, 630); ctx.closePath(); ctx.fill(); T(ctx, '✓', 540, 690, 70, '#FFF', 900, 'center'); T(ctx, 'SPAM FILTER', 540, 810, 30, GREEN, 900, 'center');
  ctx.fillStyle = '#16191F'; ctx.beginPath(); ctx.roundRect(820, 600, 110, 200, 22); ctx.fill(); ctx.fillStyle = '#DDE6F2'; ctx.fillRect(832, 620, 86, 160); T(ctx, 'YOU', 875, 840, 30, INK, 900, 'center');
  ctx.strokeStyle = GREEN; ctx.lineWidth = 8; ctx.setLineDash([18, 14]); ctx.beginPath(); ctx.moveTo(290, 690); ctx.lineTo(450, 690); ctx.moveTo(630, 690); ctx.lineTo(810, 690); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(150, 1000, 200, 70, 22); ctx.fill(); ctx.beginPath(); ctx.roundRect(190, 955, 110, 60, 18); ctx.fill(); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(195, 1075, 24, 0, 7); ctx.arc(305, 1075, 24, 0, 7); ctx.fill();
  T(ctx, 'FAKE MAST IN A CAR', 250, 1140, 30, RED, 900, 'center');
  const s = eio(clamp(skip)); if (s > 0) { ctx.strokeStyle = RED; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(360, 1010); const ex = lerp(360, 860, s), ey = lerp(1010, 810, s); ctx.quadraticCurveTo(lerp(360, 760, s), 1010, ex, ey); ctx.stroke();
    if (s > 0.95) { ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(875, 700, 34 + 4 * Math.sin(t * 9), 0, 7); ctx.fill(); T(ctx, '!', 875, 702, 44, '#FFF', 900, 'center'); } }
  ctx.restore();
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.01, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.22, warm: 0.02 };
  const HF = CY.houseFront(E); const XM = SETS.xrayMaterial('#4FD1E8', 1), XM2 = SETS.xrayMaterial('#4FD1E8', 0.5);
  const CAR = CY.car('#3E6FB0'); CAR.group.position.set(2.6, 0, 8.6); HF.scene.add(CAR.group);
  const jess = new Human({ skin: '#C98E6B', shirt: '#2F9E8F', pants: '#2B3550', hair: '#2A1C14', iris: '#3A2A1A' }); HF.scene.add(jess.group);
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); jess.arm.R.el.add(ph.group);
  const cop = new Human({ skin: '#E8B996', shirt: '#D9E23A', pants: '#1E2433', hair: '#4A3426', iris: '#3A5A7A' }); HF.scene.add(cop.group);
  const ph2 = CY.phone3d(); ph2.group.rotation.set(-1.2, 0, 0); ph2.group.position.set(0, -0.36, 0.06); cop.arm.R.el.add(ph2.group);
  const posJ = (o = {}) => { jess.group.position.set(-0.6, 0, 5.2); jess.group.rotation.set(0, -2.17, 0); jess.pose({ shR: [38, -32, 8], elR: 98, head: [30, -12, 0], spine: [6, -4, 0], ...o }); };
  const posC = (o = {}) => { cop.group.position.set(2.2, 0, 10.0); cop.group.rotation.set(0, Math.PI * 0.85, 0); cop.pose({ shR: [10, 0, 8], elR: 20, head: [14, 0, 0], ...o }); };
  const rend = (focus, x = {}) => { E.render(HF.scene, cam, { ...OUT, focus, ...x }); BL(); };
  const scrP = (v) => { cam.updateMatrixWorld(); const p = v.clone().project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; };
  const blurSt = (t) => { posJ(); posC(); CAR.xray(0, XM); const a = t * 0.04; cam.position.set(1.2 + a, 1.6, 6.4); cam.lookAt(0.4, 1.5, -1.0); rend(9, { aperture: 0.012, maxblur: 0.018 }); };
  ph.draw((g, w, h) => sms(g, w, h, 1)); ph2.draw((g, w, h) => sms(g, w, h, 1, 0, 'Parcels', PARCEL, 'redelivery-fee.***'));

  // 0 · HOOK: frame 1 = IS THIS TEXT REAL? over the bank text; "network" pill; just before "car" cut to the street, red rings from the car
  { const st = cut(0), nw = Wd('network', 0) - st, cr = Wd('car', 0) - st - 0.35;
    add({ id: 'S01', at: st, note: 'frame 1: hook card IS THIS TEXT REAL? + big phone with a "YourBank £249" text; NOT FROM YOUR NETWORK pill on "network"; cut just before "car" to the sunny street: Jess on her path reading the text, a parked blue car behind with red signal rings, pill IT CAME FROM THIS CAR', draw(lt, d, t) {
      if (lt < cr) { blurSt(t); phone2d(540, lerp(1010, 990, lt / cr), 0.95, (g, w, h) => sms(g, w, h, seg(lt, 0, 0.35))); hookCard('IS THIS', 'TEXT REAL?', 1);
        pill('NOT FROM YOUR NETWORK', 540, 565, eob(seg(lt, nw - 0.2, nw + 0.1)), '#FF8A8A', 'rgba(12,14,20,0.85)', 50); }
      else { posJ({ head: [30 + 3 * Math.sin(lt * 3), -12, 0] }); posC(); CAR.xray(0, XM);
        const k = eio(seg(lt, cr, d)); cam.position.copy(lerpV(V3(-3.7, 1.7, 3.0), V3(-3.3, 1.65, 3.4), k)); cam.lookAt(1.2, 1.0, 7.4); rend(cam.position.distanceTo(V3(-0.6, 1.3, 5.2)), { aperture: 0.0015 });
        const [cx, cy] = scrP(V3(2.6, 0.9, 8.6)); rings(cx, cy, t, seg(lt, cr, cr + 0.3));
        pill('IT CAME FROM THIS CAR', 540, 330, eob(seg(lt, cr + 0.05, cr + 0.35)), '#FFD43B'); }
    } });
    cue(st, 'pop', { gain: 0.6 }); cue(st + nw, 'tock', { gain: 0.6 }); cue(st + cr, 'whoosh', { gain: 0.45 }); }

  // 1 · Police stopped a driver in Waltham Cross, and found a fake phone mast in his car (x-ray the car on "fake")
  { const st = cut(1), cx0 = Wd('cross', 1) - st, fk = Wd('fake', 1) - st - 0.15;
    add({ id: 'S02', at: st, note: 'officer in hi-vis beside the parked car, camera pushes in; pills POLICE STOP / WALTHAM CROSS, HERTS; on "fake" the car turns to cyan x-ray glass and the box on the back seat glows red; label FAKE PHONE MAST points at it', draw(lt, d, t) {
      posJ(); posC({ head: [18, 0, 0] }); const xr = lt > fk ? 1 : 0; CAR.xray(xr, XM2);
      cam.position.copy(lerpV(V3(6.2, 1.7, 5.6), V3(5.0, 1.55, 6.3), eio(lt / d))); cam.lookAt(2.4, 0.95, 8.9); rend(cam.position.distanceTo(V3(2.5, 0.9, 8.8)), { aperture: 0.0025, bloom: xr ? 0.22 : 0.1, bloomThreshold: xr ? 0.85 : 0.9, exposure: xr ? 0.8 : 0.9 });
      pill('POLICE STOP', 540, 330, eob(seg(lt, 0.05, 0.35)), '#9FD0FF'); pill('WALTHAM CROSS, HERTS', 540, 410, eob(seg(lt, cx0 - 0.3, cx0)), '#FFFFFF', 'rgba(12,14,20,0.8)', 46);
      if (xr) { const [bx, by] = scrP(V3(2.05, 1.0, 8.6)); rings(bx, by, t, 0.8); label('FAKE PHONE MAST', 540, 1220, bx, by, eob(seg(lt, fk, fk + 0.3))); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + fk, 'sparkle', { gain: 0.5 }); }

  // 2 · The giveaway? The officers' own phones started getting the scam texts.
  { const st = cut(2), ow = Wd('own', 2) - st, tx = Wd('texts', 2) - st;
    add({ id: 'S03', at: st, note: "close on the officer looking down at his own phone; inset phone: a scam parcel text arrives on \"own\"; pill THE GIVEAWAY; stamps SCAM TEXT ON A / POLICE PHONE on \"texts\"", draw(lt, d, t) {
      posJ(); posC({ shR: [38, -32, 8], elR: 98, head: [30, -12, 0], spine: [6, -4, 0] }); cop.group.rotation.set(0, 0.2, 0); CAR.xray(0, XM);
      const Hh = cop.head.getWorldPosition(new THREE.Vector3()); cam.position.copy(lerpV(V3(1.9, 1.6, 12.7), V3(2.2, 1.6, 12.35), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.1, Hh.z); rend(cam.position.distanceTo(Hh), { aperture: 0.005 });
      pill('THE GIVEAWAY', 540, 330, eob(seg(lt, 0.0, 0.3)), '#FFD43B');
      phone2d(820, 1060, 0.6, (g, w, h) => sms(g, w, h, seg(lt, ow - 0.2, ow + 0.4), 0, 'Parcels', PARCEL, 'redelivery-fee.***'));
      stamp('SCAM TEXT ON A', 330, 1160, seg(lt, tx - 0.3, tx), 54); stamp('POLICE PHONE', 330, 1260, seg(lt, tx - 0.15, tx + 0.15), 54);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ow, 'pop', { gain: 0.6 }); cue(st + tx, 'tock', { gain: 0.6 }); }

  // 3 · It tricks nearby phones into connecting, then sends texts that skip your network's spam filters.
  { const st = cut(3), cn = Wd('connecting', 3) - st, th = Wd('then', 3) - st - 0.1, sk = Wd('skip', 3) - st;
    add({ id: 'S04', at: st, note: "high wide shot of the street, car in x-ray with red rings; phones around connect with red lines on \"connecting\" (pill NEARBY PHONES CONNECT TO IT); cut on \"then\" to a white diagram: your network → spam filter → you (green); the fake mast's red line skips the filter straight to you on \"skip\"", draw(lt, d, t) {
      posJ(); posC(); CAR.xray(1, XM);
      cam.position.copy(lerpV(V3(-4.5, 5.2, 2.0), V3(-3.8, 4.6, 2.8), eio(lt / d))); cam.lookAt(1.6, 0.6, 8.0); rend(8, { aperture: 0.002, bloom: 0.3, bloomThreshold: 0.75 });
      const [cx, cy] = scrP(V3(2.0, 1.0, 8.6)); rings(cx, cy, t, 1);
      if (lt < th) { const P = [[-0.6, 1.3, 5.2], [2.2, 1.6, 10.0], [-5, 1.3, 7.0], [6.5, 1.3, 6.8], [7, 1.3, 11.5]]; P.forEach((p, i) => { const [x, y] = scrP(V3(...p)); const kk = seg(lt, cn - 0.6 + i * 0.12, cn - 0.3 + i * 0.12);
          if (kk > 0) { ctx.strokeStyle = `rgba(255,59,74,${0.8 * kk})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(lerp(cx, x, kk), lerp(cy, y, kk)); ctx.stroke(); ctx.fillStyle = '#16191F'; ctx.beginPath(); ctx.roundRect(x - 18, y - 32, 36, 64, 8); ctx.fill(); ctx.fillStyle = kk > 0.9 ? RED : '#DDE6F2'; ctx.fillRect(x - 13, y - 26, 26, 50); } });
        pill('NEARBY PHONES CONNECT TO IT', 540, 330, eob(seg(lt, cn - 0.5, cn - 0.2)), '#FF8A8A', 'rgba(12,14,20,0.85)', 48); }
      else { diagram(seg(lt, th, th + 0.25), seg(lt, sk - 0.3, sk + 0.5), t); pill('SKIPS YOUR SPAM FILTER', 540, 330, eob(seg(lt, sk - 0.1, sk + 0.2)), '#FF8A8A', 'rgba(12,14,20,0.85)', 52); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + cn, 'pop', { gain: 0.45 }); cue(st + th, 'whoosh', { gain: 0.4 }); cue(st + sk, 'zip', { gain: 0.6 }); }

  // 4 · So never tap a link in a text. Open the app yourself.
  { const st = cut(4), nv = Wd('never', 4) - st, op = Wd('open', 4) - st - 0.1;
    add({ id: 'S05', at: st, note: 'Jess on her path, big phone: the bank text gets a red ✗ on "never" (pill NEVER TAP A LINK IN A TEXT); cut on "Open" to the home screen: she taps the real bank app, it opens: no £249 payment ✓ (pill OPEN THE APP YOURSELF)', draw(lt, d, t) {
      posJ({ head: [30, -12, 0] }); posC(); CAR.xray(0, XM);
      cam.position.copy(lerpV(V3(-1.9, 1.62, 4.1), V3(-1.7, 1.58, 4.4), eio(lt / d))); cam.lookAt(-0.6, 1.3, 5.2); rend(cam.position.distanceTo(V3(-0.6, 1.3, 5.2)), { aperture: 0.006, maxblur: 0.014 });
      if (lt < op) { phone2d(540, 900, 1.08, (g, w, h) => sms(g, w, h, 1, seg(lt, nv - 0.1, nv + 0.4))); pill('NEVER TAP A LINK IN A TEXT', 540, 330, eob(seg(lt, nv - 0.1, nv + 0.2)), '#FF8A8A', 'rgba(12,14,20,0.85)', 52); }
      else { phone2d(540, 900, 1.08, (g, w, h) => home(g, w, h, seg(lt, op + 0.1, op + 0.6), seg(lt, op + 0.65, op + 1.0))); pill('OPEN THE APP YOURSELF', 540, 330, eob(seg(lt, op, op + 0.3)), '#7CE0A3', 'rgba(12,14,20,0.85)', 54); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + nv, 'tock', { gain: 0.8 }); cue(st + op, 'whoosh', { gain: 0.4 }); cue(st + op + 0.6, 'sparkle', { gain: 0.5 }); }

  // 5 · On many Android phones, you can switch off 2G to block them.
  { const st = cut(5), an = Wd('android', 5) - st, of = Wd('off', 5) - st, bk = Wd('block', 5) - st;
    add({ id: 'S06', at: st, note: 'blurred street; Android settings walk: Settings > Network & internet > SIMs > Allow 2G, toggle flips OFF on "off"; pills MANY ANDROID PHONES / SWITCH OFF 2G; green row BLOCKS FAKE MASTS on "block"', draw(lt, d, t) {
      blurSt(t + 3); const step = lt < an + 0.4 ? 0 : lt < of - 0.7 ? 1 : 2;
      phone2d(540, 880, 1.0, (g, w, h) => android(g, w, h, step, seg(lt, of - 0.1, of + 0.2)));
      pill('MANY ANDROID PHONES:', 540, 300, eob(seg(lt, an - 0.2, an + 0.1)), '#FFFFFF', 'rgba(12,14,20,0.85)', 48); pill('SWITCH OFF 2G', 540, 375, eob(seg(lt, of - 0.2, of + 0.1)), '#FFD43B', 'rgba(12,14,20,0.85)', 56);
      checkRow('BLOCKS FAKE MASTS', 1300, seg(lt, bk - 0.15, bk + 0.15), true, 50);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + of, 'tock', { gain: 0.7 }); cue(st + bk, 'pop', { gain: 0.5 }); }

  // 6 · Comment MAST (+ send prompt)
  { const st = cut(6), ky = Wd('mast', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred street; COMMENT MAST card; pill SEND THIS TO MUM OR DAD', draw(lt, d, t) {
      blurSt(t + 5); commentCard('MAST', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you how to switch off 2G");
      pill('↗ SEND THIS TO MUM OR DAD', 540, 1190, eob(seg(lt, 0.6, 0.9)), '#FFD43B', 'rgba(12,14,20,0.8)', 44);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 7 · Follow (wide street pull-back)
  { const st = cut(7);
    add({ id: 'S08', at: st, note: 'wide sunny street pull-back, Jess puts her phone away; FOLLOW @SecureWithVikash', draw(lt, d, t) {
      posJ({ shR: [12, -10, 8], elR: 40, head: [8, 0, 0] }); posC(); CAR.xray(0, XM);
      cam.position.copy(lerpV(V3(-3.2, 2.5, 2.4), V3(-3.9, 2.9, 1.4), eio(lt / d))); cam.lookAt(1.0, 0.7, 7.4); rend(6, { aperture: 0.0015 });
      pill('FOLLOW', 540, 600, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 740, eob(seg(lt, 0.3, 0.6)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.15, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
