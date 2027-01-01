// SCAM ALERT · FAKE WEIGHT-LOSS JABS FROM SOCIAL MEDIA ADS (UK, MHRA warnings) : SecureWithVikash, Deep Dive 3D (bright study room, sunny front door, bright pharmacy).
// Frame 1 = phone with a made-up "SlimPen" social ad (no prescription, £49) + hook WOULD YOU BUY THIS JAB? / FROM A SOCIAL MEDIA AD.
// Priya and "SlimPen" are made up. Figures: MHRA seized 5,851 falsified or unlicensed weight-loss injections in 2025 (FOI, via The Independent).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, lineWords } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, stamp, checkRow, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, screenCard, finger, walkPose, sit, longHair } from './core/reelkit.js';

const WX = (w, l) => lineWords(l).find((x) => x.w.replace(/[^a-z0-9]/gi, '').toLowerCase() === w).s;
const CYAN = '#4FD1E8';
function statusBar(g, w) { T(g, '9:41', 30, 34, 20, INK, 800); for (let i = 0; i < 4; i++) { g.fillStyle = INK; g.fillRect(w - 110 + i * 14, 44 - i * 6, 9, 6 + i * 6); } T(g, '5G', w - 40, 34, 18, INK, 900); }
/** a pen drawn in 2D: x = 0 normal, 1 = x-ray glass with a red "?" inside */
function pen(g, cx, cy, len, rot, x = 0) {
  g.save(); g.translate(cx, cy); g.rotate(rot); const w = len * 0.16;
  if (x > 0) { g.shadowColor = CYAN; g.shadowBlur = 30 * x; }
  rr(g, -len / 2, -w / 2, len * 0.78, w, w / 2, x > 0.5 ? 'rgba(79,209,232,0.35)' : '#F2F4F7'); g.shadowBlur = 0;
  g.strokeStyle = x > 0.5 ? CYAN : '#9AA3B5'; g.lineWidth = 4; g.beginPath(); g.roundRect(-len / 2, -w / 2, len * 0.78, w, w / 2); g.stroke();
  rr(g, len * 0.28, -w * 0.42, len * 0.2, w * 0.84, w * 0.3, x > 0.5 ? 'rgba(79,209,232,0.5)' : '#6C7A96');
  rr(g, -len * 0.3, -w * 0.28, len * 0.34, w * 0.56, 8, x > 0.5 ? 'rgba(214,40,57,0.85)' : '#CFE3F3');
  if (x > 0.5) { g.shadowColor = RED; g.shadowBlur = 24; T(g, '?', -len * 0.13, 4, w * 0.9, '#FFFFFF', 900, 'center'); g.shadowBlur = 0; }
  g.restore();
}
/** the social feed with the made-up advert */
function ad(g, w, h, tap = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); statusBar(g, w);
  T(g, 'Feed', 24, 100, 30, INK, 900); rr(g, 16, 140, w - 32, 540, 22, '#F4F6FA');
  g.fillStyle = '#E5578A'; g.beginPath(); g.arc(50, 178, 20, 0, 7); g.fill(); T(g, 'SlimPen Direct', 82, 172, 20, INK, 900); T(g, 'Sponsored', 82, 196, 15, '#5B6577', 700);
  const gr = g.createLinearGradient(0, 220, 0, 470); gr.addColorStop(0, '#FDE7EF'); gr.addColorStop(1, '#F9D0DF'); g.fillStyle = gr; g.fillRect(16, 220, w - 32, 250);
  pen(g, w / 2, 330, 230, -0.35); T(g, 'NEW YEAR, NEW YOU', w / 2, 440, 22, '#B0245B', 900, 'center');
  T(g, 'Weight-loss jab · £49', 34, 508, 24, INK, 900); T(g, '✓ No prescription needed', 34, 546, 19, '#2E9E5B', 800); T(g, '✓ Fast delivery · pay by bank transfer', 34, 578, 19, '#2E9E5B', 800);
  rr(g, 34, 606, w - 68, 56, 28, tap > 0.5 ? '#A91F50' : '#E5578A'); T(g, 'Order now', w / 2, 634, 24, '#FFF', 900, 'center'); if (tap > 0) finger(g, w / 2 + 30, 634, tap);
}
/** the opened plain envelope with a pen and nothing else; rows reveal */
function parcel(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h);
  rr(g, 90, 110, 700, 380, 18, '#EFE6D4'); g.fillStyle = '#E3D6BD'; g.beginPath(); g.moveTo(90, 110); g.lineTo(440, 300); g.lineTo(790, 110); g.closePath(); g.fill();
  pen(g, 440, 380, 380, -0.08);
  T(g, 'no box · no label · no leaflet', 440, 530, 26, '#8A6500', 900, 'center');
}
/** the GPhC register check on a phone (illustrative) */
function register(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); statusBar(g, w); g.fillStyle = '#2B3550'; g.fillRect(0, 62, w, 80); T(g, 'GPhC · Check the register', 24, 102, 22, '#FFF', 900);
  T(g, 'Search for a pharmacy', 24, 190, 24, INK, 900); rr(g, 24, 220, w - 48, 64, 14, '#EEF1F6'); const s = 'High Street Pharmacy'; T(g, s.slice(0, Math.ceil(s.length * clamp(k * 2))), 40, 252, 22, INK, 800);
  if (k > 0.55) { g.save(); g.globalAlpha = clamp((k - 0.55) * 4); rr(g, 24, 320, w - 48, 170, 18, '#E8F6EE'); T(g, '✓ Registered pharmacy', 44, 362, 24, GREEN, 900); T(g, 'High Street Pharmacy', 44, 404, 20, INK, 800); T(g, 'Premises registration · current', 44, 440, 18, '#5B6577', 700); g.restore(); }
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const look = { skin: '#8D5A3B', shirt: '#7A5BC4', pants: '#2F3A55', hair: '#140E0A', iris: '#3A2618' };
  const R = CY.studyRoom(E), pr = new Human(look); R.scene.add(pr.group); longHair(pr, look.hair);
  const HF = CY.houseFront(E, { doorNum: '9' }), pr2 = new Human(look); HF.scene.add(pr2.group); longHair(pr2, look.hair);
  const env = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.012, 0.16), new THREE.MeshStandardMaterial({ color: '#EFE6D4', roughness: 0.7 })); env.castShadow = true; pr2.arm.R.el.add(env.group || env); (env.group || env).position.set(0, -0.36, 0.08); (env.group || env).rotation.set(-1.1, 0, 0);
  const SH = CY.shopTill(E), pr3 = new Human(look); SH.scene.add(pr3.group); longHair(pr3, look.hair);
  const chem = new Human({ skin: '#E2B596', shirt: '#F4F6F8', pants: '#2E3550', hair: '#4A3020', iris: '#3A2618' }); SH.scene.add(chem.group);
  { const c = document.createElement('canvas'); c.width = 512; c.height = 160; const x = c.getContext('2d'); x.fillStyle = '#1F7A4A'; x.fillRect(0, 0, 512, 160); x.fillStyle = '#FFF'; x.fillRect(38, 62, 84, 36); x.fillRect(62, 38, 36, 84); x.font = '900 64px Inter, sans-serif'; x.textBaseline = 'middle'; x.fillText('PHARMACY', 150, 84);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.5), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); sg.position.set(0.9, 2.42, -2.08); SH.scene.add(sg); }
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (o = {}) => { pr.group.position.set(0.3, 0, -0.2); pr.group.rotation.set(0, Math.PI, 0); sit(pr, o); };
  const face = (lt, d, o = {}) => { seat({ head: [10, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.8, 1.49, -1.36), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65); };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  const door = (lt, d) => { pr2.group.rotation.set(0, 0, 0); pr2.group.position.set(0.1, 0, 0.9); pr2.pose({ shR: [58, 0, 10], elR: 70, shL: [10, 0, 8], elL: 12, head: [22, 0, 0] }); cam.position.copy(lerpV(V3(0.9, 1.55, 3.6), V3(0.7, 1.5, 3.1), eio(clamp(lt / d)))); cam.lookAt(0.1, 1.25, 0.9); E.render(HF.scene, cam, { ...OUT, focus: 2.4, aperture: 0.003 }); BL(); };
  const doorBlur = (t) => { pr2.group.rotation.set(0, 0, 0); pr2.group.position.set(0.1, 0, 0.9); pr2.pose({ shR: [58, 0, 10], elR: 70, head: [22, 0, 0] }); const a = Math.sin(t * 0.3) * 0.12; cam.position.set(0.7 + a, 1.55, 3.4); cam.lookAt(0.1, 1.3, 0.9); E.render(HF.scene, cam, { ...OUT, focus: 9, aperture: 0.009, maxblur: 0.015 }); BL(); };
  const shop = (lt, d, x = {}) => { chem.group.position.set(1.5, 0, 0); chem.group.rotation.set(0, -Math.PI / 2, 0); chem.pose({ shL: [30, 0, 6], elL: 40, shR: [30, 0, -6], elR: 40, head: [8, 0, 0] });
    pr3.group.position.set(0.42, 0, 0.1); pr3.group.rotation.set(0, Math.PI / 2, 0); pr3.pose({ shR: [40, 0, -4], elR: 30, head: [0, 0, 0] });
    cam.position.copy(lerpV(V3(0.9, 1.75, 5.6), V3(0.95, 1.65, 4.9), eio(clamp(lt / d)))); cam.lookAt(0.95, 1.35, 0); E.render(SH.scene, cam, { ...IN, focus: 5.1, exposure: 0.9, ...x }); BL(); };
  R.laptop.draw((g, w, h) => { g.fillStyle = '#EAF2FB'; g.fillRect(0, 0, w, h); T(g, '🏃 January plan', 40, 60, 34, INK, 900); });

  // 0 · Would you buy a weight-loss jab from a social media advert?
  { const st = cut(0);
    add({ id: 'S01', at: st, note: 'frame 1: bright room soft; big phone: feed with a made-up "SlimPen Direct" sponsored ad: weight-loss jab £49, ✓ no prescription needed, bank transfer, Order now; hook WOULD YOU BUY THIS JAB? / FROM A SOCIAL MEDIA AD', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 950 - lt * 8, 0.96, (g, w, h) => ad(g, w, h)); hookCard('WOULD YOU BUY THIS JAB?', 'FROM A SOCIAL MEDIA AD', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); }

  // 1 · Priya sees one in January. No prescription, half the usual price.
  { const st = cut(1), no = WX('no', 1) - st, hf = WX('half', 1) - st;
    add({ id: 'S02', at: st, note: 'bright room: Priya at her desk looking at her phone; pill JANUARY; on "No" big phone (the ad), red rows ✕ NO PRESCRIPTION, then ✕ HALF THE USUAL PRICE on "half"', draw(lt, d, t) {
      if (lt < no - 0.15) { face(lt, no, { shR: [60, 0, 14], elR: 95, head: [18, -8, 0] }); pill('JANUARY', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 70); }
      else { blurRoom(t); phone2d(540, 760, 0.6, (g, w, h) => ad(g, w, h, seg(lt, d - 0.5, d - 0.1))); checkRow('NO PRESCRIPTION', 1100, seg(lt, no - 0.15, no + 0.15), false, 50); checkRow('HALF THE USUAL PRICE', 1260, seg(lt, hf - 0.15, hf + 0.15), false, 50); pill('WARNING SIGNS', 540, 340, eob(seg(lt, no - 0.15, no + 0.1)), '#FFFFFF', RED, 62); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + no - 0.15, 'whoosh', { gain: 0.4 }); cue(st + no, 'pop', { gain: 0.4 }); cue(st + hf, 'pop', { gain: 0.4 }); }

  // 2 · The pen arrives in a plain envelope. No leaflet, and not kept cold.
  { const st = cut(2), pl = WX('plain', 2) - st, lf = WX('leaflet', 2) - st, cd = WX('cold', 2) - st;
    add({ id: 'S03', at: st, note: 'sunny front door (9): Priya holds a plain envelope; pill IT ARRIVES; on "plain" card: opened plain envelope with a bare pen, "no box · no label · no leaflet"; rows ✕ NO LEAFLET on "leaflet", ✕ NOT KEPT COLD on "cold"', draw(lt, d, t) {
      if (lt < pl - 0.1) { door(lt, pl); pill('IT ARRIVES…', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 66); }
      else { doorBlur(t); screenCard((g, w, h) => parcel(g, w, h, 1), seg(lt, pl - 0.1, pl + 0.2), 760); pill('A PLAIN ENVELOPE', 540, 340, eob(seg(lt, pl - 0.1, pl + 0.2)), '#FFFFFF', DARK, 62);
        checkRow('NO LEAFLET', 1150, seg(lt, lf - 0.15, lf + 0.15), false, 50); checkRow('NOT KEPT COLD', 1300, seg(lt, cd - 0.15, cd + 0.15), false, 50); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + pl - 0.1, 'whoosh', { gain: 0.4 }); cue(st + lf, 'pop', { gain: 0.4 }); cue(st + cd, 'pop', { gain: 0.4 }); }

  // 3 · And that's the danger: it could be fake, the wrong dose.
  { const st = cut(3), fk = WX('fake', 3) - st, wr = WX('wrong', 3) - st;
    add({ id: 'S04', at: st, note: 'front door soft; the pen turns to x-ray glass (cyan) with a red glowing "?" inside on "danger"; stamps FAKE? on "fake", WRONG DOSE? on "wrong"; pill WHAT\'S REALLY INSIDE?', draw(lt, d, t) {
      doorBlur(t + 2); ctx.save(); ctx.fillStyle = 'rgba(12,18,30,0.55)'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
      pen(ctx, 540, 860, 820, -0.12, seg(lt, 0.3, 0.8)); pill("WHAT'S REALLY INSIDE?", 540, 380, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 56);
      stamp('FAKE?', 330, 1170, seg(lt, fk - 0.1, fk + 0.25), 96, RED, -0.1); stamp('WRONG DOSE?', 700, 1300, seg(lt, wr - 0.1, wr + 0.25), 80, RED, 0.06);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 0.35, 'zip', { gain: 0.35 }); cue(st + fk, 'tock', { gain: 0.45 }); cue(st + wr, 'tock', { gain: 0.45 }); }

  // 4 · In twenty twenty-five, the UK's medicines regulator seized nearly six thousand fake or unlicensed weight-loss pens.
  { const st = cut(4), sz = WX('seized', 4) - st, sx = WX('six', 4) - st;
    add({ id: 'S05', at: st, note: 'front door soft (dimmed); pill 2025 · UK MEDICINES REGULATOR (MHRA); on "seized" a counter runs up to 5,851 landing on "six"; label FAKE OR UNLICENSED WEIGHT-LOSS PENS SEIZED; rows of small pens stack up', draw(lt, d, t) {
      doorBlur(t + 4); ctx.save(); ctx.fillStyle = 'rgba(12,18,30,0.5)'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
      pill('2025 · UK MEDICINES REGULATOR (MHRA)', 540, 380, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 44);
      const k = seg(lt, sz - 0.2, sx + 0.4), n = Math.round(5851 * eo(k));
      if (k > 0) { ctx.save(); ctx.globalAlpha = clamp(k * 4); T(ctx, n.toLocaleString('en-GB'), 540, 760, 230, YEL, 900, 'center'); ctx.restore(); pill('FAKE OR UNLICENSED', 540, 940, eob(seg(lt, sz, sz + 0.3)), '#FFFFFF', RED, 54); pill('WEIGHT-LOSS PENS SEIZED', 540, 1050, eob(seg(lt, sz + 0.15, sz + 0.45)), '#FFFFFF', RED, 54);
        const m = Math.floor(18 * eo(k)); for (let i = 0; i < m; i++) pen(ctx, 220 + (i % 6) * 128, 1170 + Math.floor(i / 6) * 60, 120, 0, 0); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 8; i++) cue(st + sz - 0.1 + i * 0.12, 'tock', { gain: 0.18 }); cue(st + sx + 0.4, 'pop', { gain: 0.45 }); }

  // 5 · Real jabs need a prescription, from a registered pharmacy.
  { const st = cut(5), pe = WX('prescription', 5) - st, rg = WX('registered', 5) - st;
    add({ id: 'S06', at: st, note: 'bright pharmacy (green PHARMACY sign): Priya at the counter with the pharmacist; pill THE SAFE WAY (green); rows ✓ A PRESCRIPTION on "prescription", ✓ A REGISTERED PHARMACY on "registered"', draw(lt, d, t) {
      shop(lt, d); pill('THE SAFE WAY', 540, 380, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', GREEN, 66);
      checkRow('A PRESCRIPTION', 1100, seg(lt, pe - 0.15, pe + 0.15), true, 50); checkRow('A REGISTERED PHARMACY', 1260, seg(lt, rg - 0.15, rg + 0.15), true, 50);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + pe, 'sparkle', { gain: 0.35 }); cue(st + rg, 'sparkle', { gain: 0.35 }); }

  // 6 · Check the pharmacy on the GPhC register first.
  { const st = cut(6), gp = WX('gphc', 6) - st;
    add({ id: 'S07', at: st, note: 'pharmacy soft; big phone: GPhC "Check the register" search, pharmacy name typed, ✓ Registered pharmacy; pill CHECK THE GPhC REGISTER (pharmacyregulation.org)', draw(lt, d, t) {
      shop(d, d, { focus: 12, aperture: 0.009, maxblur: 0.015 }); phone2d(540, 960, 1.08, (g, w, h) => register(g, w, h, seg(lt, 0.2, d - 0.3)));
      pill('CHECK THE GPhC REGISTER', 540, 380, eob(seg(lt, gp - 0.3, gp)), '#FFFFFF', GREEN, 56);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + 0.3 + i * 0.2, 'tock', { gain: 0.18 }); cue(st + (L(7) - L(6)) * 0.6, 'sparkle', { gain: 0.35 }); }

  // 7 · Comment JAB and I'll send you the safe-buying checklist.
  { const st = cut(7), ky = WX('jab', 7) - st;
    add({ id: 'S08', at: st, note: 'pharmacy soft; COMMENT JAB card ("I\'ll DM you the checklist")', draw(lt, d, t) { shop(d, d, { focus: 12, aperture: 0.009, maxblur: 0.015 }); commentCard('JAB', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the checklist"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); }

  // 8 · Send this to someone starting a new year diet. Follow for more.
  { const st = cut(8), fo = WX('follow', 8) - st;
    add({ id: 'S09', at: st, note: 'sunny street: Priya walks from her front door (9) towards us; pill SEND THIS TO SOMEONE STARTING A DIET, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      pr2.group.rotation.set(0, 0, 0); pr2.group.position.set(0.1, 0, 0.6 + lt * 0.55); walkPose(pr2, lt * 5); (env.group || env).visible = false; cam.position.set(0.5, 1.6, 8.2 + lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL(); (env.group || env).visible = true;
      if (lt < fo - 0.1) { pill('SEND THIS TO SOMEONE', 540, 340, eob(seg(lt, 0.05, 0.35)), INK, YEL, 60); pill('STARTING A NEW YEAR DIET', 540, 450, eob(seg(lt, 0.25, 0.55)), '#FFFFFF', DARK, 54); }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
