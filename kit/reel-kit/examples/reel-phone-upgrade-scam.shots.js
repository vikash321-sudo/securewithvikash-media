// SCAM ALERT · THE FAKE PHONE UPGRADE CALL (UK) : SecureWithVikash, Deep Dive 3D (bright kitchen + front door).
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Le, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
const NET = '#6B3FA0';

/** frame-1 hook question: big white text on a dark pill, top third */
function hookCard(l1, l2, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 4); const s = lerp(0.9, 1, eob(clamp(k * 2))); ctx.translate(540, 345); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(12,14,20,0.86)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-460, -130, 920, 260, 48); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 0, -48, 80, '#FFFFFF', 900, 'center'); T(ctx, l2, 0, 52, 80, YEL, 900, 'center'); ctx.restore();
}

// ── phone screens (360 x 740) ──
/** incoming / live call from the "upgrades team"; bubble = what the caller says; hang = red button pressed */
function callScr(g, w, h, t, bubble = null, hang = 0) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2B2F3A'); gr.addColorStop(1, '#14161C'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  T(g, 'Mobile · Upgrades team', w / 2, 120, 22, '#C9CED8', 700, 'center'); T(g, '0800 ••• •••', w / 2, 165, 30, '#FFFFFF', 900, 'center'); T(g, hang > 0.5 ? 'Call ended' : `0:${String(Math.floor(t) % 60).padStart(2, '0')}`, w / 2, 205, 20, hang > 0.5 ? '#FF8A8A' : '#9AA3B2', 800, 'center');
  if (bubble) { g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(24, 260, w - 48, 170, 24); g.fill(); bubble.forEach((s, i) => T(g, s, w / 2, 305 + i * 40, 23, INK, 800, 'center')); }
  const r = 40 * (1 + 0.25 * Math.sin(clamp(hang) * Math.PI)); g.fillStyle = '#E5484D'; g.beginPath(); g.arc(w / 2, 640, r, 0, 7); g.fill(); T(g, '✆', w / 2, 642, 34, '#FFF', 900, 'center');
}
/** the "deal" card on screen */
function deal(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = NET; g.fillRect(0, 0, w, 150); T(g, 'EXCLUSIVE OFFER', w / 2, 70, 22, '#E6D9F5', 900, 'center'); T(g, 'for you only', w / 2, 110, 18, '#E6D9F5', 700, 'center');
  T(g, '📱', w / 2, 260, 110, INK, 700, 'center'); T(g, 'NEW PHONE', w / 2, 370, 30, INK, 900, 'center');
  if (k > 0) { g.save(); g.globalAlpha = clamp(k * 3); g.fillStyle = RED; g.beginPath(); g.roundRect(40, 420, w - 80, 90, 45); g.fill(); T(g, 'HALF PRICE', w / 2, 466, 38, '#FFF', 900, 'center'); g.restore(); }
  g.fillStyle = '#FFF2C2'; g.beginPath(); g.roundRect(40, 560, w - 80, 70, 35); g.fill(); T(g, '⏱ Today only', w / 2, 596, 26, INK, 900, 'center');
}
function codeSms(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, 120); T(g, 'Messages', w / 2, 80, 22, INK, 800, 'center');
  const y = 200; g.fillStyle = '#E9E9EB'; g.beginPath(); g.roundRect(16, y, 310, 170, 22); g.fill();
  T(g, 'Your security code:', 32, y + 40, 20, INK, 600); T(g, '739 204', 32, y + 88, 40, INK, 900); T(g, 'Never share this code.', 32, y + 140, 18, RED, 800);
  if (k > 0) { g.save(); g.globalAlpha = clamp(k * 3); g.fillStyle = 'rgba(20,22,28,0.85)'; g.beginPath(); g.roundRect(24, 460, w - 48, 150, 24); g.fill(); T(g, '"Can you read me', w / 2, 510, 22, '#FFF', 800, 'center'); T(g, 'the code we sent?"', w / 2, 550, 22, '#FFF', 800, 'center'); g.restore(); }
}
function share(g, w, h, t) {
  g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); T(g, 'Send to…', 30, 120, 34, INK, 900);
  [['Mum', '#E87A8C'], ['Dad', '#3E7CC9'], ['Nan', '#F2B233'], ['Work', '#5E9A50']].forEach(([n, c], i) => { const y = 190 + i * 115, k = seg(t, 0.3 + i * 0.25, 0.5 + i * 0.25); g.fillStyle = c; g.beginPath(); g.arc(70, y + 30, 36, 0, 7); g.fill(); T(g, n, 124, y + 30, 28, INK, 800);
    g.fillStyle = k > 0.5 ? GREEN : '#DDE2EA'; g.beginPath(); g.roundRect(250, y + 8, 84, 46, 23); g.fill(); T(g, k > 0.5 ? 'Sent' : 'Send', 292, y + 31, 20, k > 0.5 ? '#FFF' : INK, 800, 'center'); });
}
/** 2D: chips (his details) fly from the phone to the caller card */
function detailsFly(k) {
  const cx = 800, cy = 640; ctx.save(); ctx.fillStyle = '#1E2229'; ctx.beginPath(); ctx.roundRect(cx - 170, cy - 110, 340, 220, 26); ctx.fill();
  T(ctx, '📞', cx, cy - 30, 70, '#FFF', 700, 'center'); T(ctx, 'THE CALLER', cx, cy + 60, 34, '#FFFFFF', 900, 'center');
  ['Name', 'Address', 'Date of birth', 'Bank card'].forEach((s, i) => { const kk = eio(clamp(k * 1.6 - i * 0.2)); if (kk <= 0) return; const x = lerp(300, cx, kk), y = lerp(980 - i * 10, cy + 150 + i * 62, kk);
    ctx.font = '900 34px Inter'; const ww = ctx.measureText(s).width + 40; ctx.fillStyle = i === 3 ? '#FF8A8A' : YEL; ctx.beginPath(); ctx.roundRect(x - ww / 2, y - 26, ww, 52, 26); ctx.fill(); T(ctx, s, x, y, 34, INK, 900, 'center'); });
  ctx.restore();
}
/** 2D: the order paperwork in Sam's name */
function orderCard(k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 3); const y = lerp(900, 840, eo(clamp(k * 2)));
  ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(140, y - 230, 800, 400, 36); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, 'NEW PHONE CONTRACT', 540, y - 160, 44, INK, 900, 'center'); ctx.fillStyle = '#E4E7EE'; ctx.fillRect(200, y - 120, 680, 4);
  T(ctx, 'Customer:', 200, y - 60, 40, '#5B6577', 800); T(ctx, 'SAM', 880, y - 60, 46, RED, 900, 'right');
  T(ctx, 'Delivered to:', 200, y + 10, 40, '#5B6577', 800); T(ctx, 'Sam', 880, y + 10, 40, INK, 900, 'right');
  T(ctx, 'Phone kept by:', 200, y + 80, 40, '#5B6577', 800); T(ctx, 'THE CALLER', 880, y + 80, 40, RED, 900, 'right');
  ctx.restore();
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.01, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.22, warm: 0.02 };
  const K = SETS.kitchen(E);
  const look = { skin: '#E8B996', shirt: '#E07A3F', pants: '#2B3550', hair: '#C98A4B', iris: '#3A5A7A' };
  const sam = new Human(look); K.scene.add(sam.group);
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); sam.arm.R.el.add(ph.group);
  const hold = (o = {}) => { sam.group.position.set(0.25, 0, -0.85); sam.group.rotation.set(0, 0, 0); sam.pose({ shR: [38, -32, 8], elR: 98, head: [30, -12, 0], spine: [6, -4, 0], ...o }); };
  const kit = (focus, x = {}) => { E.render(K.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.1, 0));
  const kBlur = (t, o = {}) => { hold(o); const a = 0.75 - t * 0.055, r = 2.3 - 0.25 * Math.sin(t * 0.7); cam.position.set(0.25 + Math.sin(a) * r, 1.5 + 0.12 * Math.sin(t * 0.5), -0.85 + Math.cos(a) * r); cam.lookAt(0.25, 1.2, -0.85); kit(6, { aperture: 0.01, maxblur: 0.016 }); };
  const kMed = (lt, d, o = {}) => { hold(o); const F = V3(0.25, 1.35, -0.85); cam.position.copy(lerpV(V3(1.3, 1.6, 2.3), V3(1.0, 1.55, 1.75), eio(lt / d))); cam.lookAt(F.x, F.y - 0.1, F.z); kit(cam.position.distanceTo(F)); };
  const kFace = (lt, d, o = {}, near = 0) => { hold(o); const Hh = headW(sam); cam.position.copy(lerpV(V3(1.0, 1.42, 0.75), V3(0.85, 1.4, 0.45 - near), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.18, Hh.z); kit(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const scr = (fn) => ph.draw(fn);

  // front door set: Sam (a second figure, same look) holds a parcel on the step
  const HF = CY.houseFront(E);
  const sam2 = new Human(look); sam2.group.position.set(0.2, 0, 0.15); HF.scene.add(sam2.group);
  const brown = new THREE.MeshStandardMaterial({ color: '#C79A5B', roughness: 0.85 }), tape = new THREE.MeshStandardMaterial({ color: '#E8D9B0', roughness: 0.6 });
  const parcel = new THREE.Group(); const pb = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.24), brown); pb.castShadow = true; parcel.add(pb); const tp = new THREE.Mesh(new THREE.BoxGeometry(0.345, 0.165, 0.05), tape); parcel.add(tp);
  parcel.position.set(0.35, 0.08, 0.85); parcel.rotation.y = 0.3; HF.scene.add(parcel);
  const door = (lt, d) => { sam2.pose({ head: [34, 0, 0], spine: [10, 0, 0], elL: 20, elR: 20 });
    cam.position.copy(lerpV(V3(2.3, 1.5, 4.2), V3(1.8, 1.4, 3.4), eio(lt / d))); cam.lookAt(0.25, 0.95, 0.35); E.render(HF.scene, cam, { ...OUT, focus: cam.position.distanceTo(V3(0.25, 1.0, 0.2)) }); BL(); };

  // 0 · HOOK: frame 1 = "WOULD YOU TAKE THIS UPGRADE?" over the deal on a big phone; 2.1 s cut to Sam on the call
  { const st = cut(0), hp = Wd('half', 0) - st, sw = 2.1;
    add({ id: 'S01', at: st, note: 'frame 1: hook card WOULD YOU TAKE THIS UPGRADE? + phone2d deal (HALF PRICE pops on "Half"); 2.1 s cut to Sam on the call in the kitchen; pill FROM "YOUR NETWORK"', draw(lt, d, t) {
      scr((g, w, h) => callScr(g, w, h, lt));
      if (lt < sw) { kBlur(t); phone2d(540, lerp(1000, 980, lt / sw), 1.12, (g, w, h) => deal(g, w, h, seg(lt, hp - 0.2, hp + 0.2))); hookCard('WOULD YOU TAKE', 'THIS UPGRADE?', 1); }
      else { kMed(lt - sw, d - sw, { head: [26 + 3 * Math.sin(lt * 3), -12, 0] }); phone2d(760, 1000, 0.62, (g, w, h) => callScr(g, w, h, lt, ['"Half-price upgrade,', 'today only!"']));
        pill('A CALL FROM "YOUR NETWORK"', 540, 330, eob(seg(lt, sw, sw + 0.3)), '#FFFFFF', 'rgba(12,14,20,0.8)', 52); }
    } });
    cue(st, 'pop', { gain: 0.6 }); cue(st + hp, 'tock', { gain: 0.7 }); cue(st + sw, 'whoosh', { gain: 0.45 }); }

  // 1 · Sam says yes, and gives his details (chips fly from his phone to the caller)
  { const st = cut(1), ys = Wd('yes', 1) - st, dt = Wd('details', 1) - st;
    add({ id: 'S02', at: st, note: 'close Sam nods on "yes"; then blurred kitchen and his details (name, address, DOB, bank card) fly to THE CALLER card', draw(lt, d, t) {
      scr((g, w, h) => callScr(g, w, h, lt + 4));
      if (lt < ys + 0.5) { kFace(lt, ys + 0.5, { head: [30 + 8 * Math.sin(seg(lt, ys - 0.2, ys + 0.4) * Math.PI * 2), -12, 0] }); pill('SAM SAYS YES', 540, 330, eob(seg(lt, ys - 0.1, ys + 0.2)), '#FFFFFF'); }
      else { kBlur(t); phone2d(300, 1000, 0.6, (g, w, h) => callScr(g, w, h, lt + 4)); detailsFly(seg(lt, ys + 0.5, d)); pill('HE GIVES HIS DETAILS', 540, 330, eob(seg(lt, dt - 0.3, dt)), '#FF8A8A'); }
    } });
    cue(st + ys, 'tock', { gain: 0.6 }); cue(st + ys + 0.5, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 4; i++) cue(st + ys + 0.7 + i * 0.22, 'zip', { gain: 0.3 }); }

  // 2 · A box arrives. Wrong phone. They call: post it back to us.
  { const st = cut(2), wr = Wd('wrong', 2) - st, cl = Wd('call', 2) - st - 0.08;
    add({ id: 'S03', at: st, note: 'front door, sunny: Sam holds a parcel on the step; WRONG PHONE stamp on "Wrong"; cut on "call" to phone2d call: "Post it back to us" + address', draw(lt, d, t) {
      if (lt < cl) { door(lt, cl); pill('A BOX ARRIVES', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFFFFF'); stamp('WRONG PHONE', 540, 1260, seg(lt, wr - 0.1, wr + 0.15), 84); }
      else { kBlur(t + 2); scr((g, w, h) => callScr(g, w, h, lt)); phone2d(540, 880, 1.3, (g, w, h) => callScr(g, w, h, lt, ['"Sorry, wrong phone!', 'Post it back to:', 'Unit 4, Mill Lane"']));
        pill('"POST IT BACK TO US"', 540, 330, eob(seg(lt, cl + 0.1, cl + 0.4)), '#FFD43B'); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + wr, 'tock', { gain: 0.8 }); cue(st + cl, 'whoosh', { gain: 0.4 }); }

  // 3 · reveal: it wasn't his network. They ordered that phone in his name. (+ the 85% pill)
  { const st = cut(3), nw = Wd('network', 3) - st, od = Wd('ordered', 3) - st - 0.1;
    add({ id: 'S04', at: st, note: 'Sam freezes (face); NOT HIS NETWORK red row; cut on "ordered" to the contract card: customer SAM, phone kept by THE CALLER; pill UP 85% IN 2026 (HOME OFFICE)', draw(lt, d, t) {
      scr((g, w, h) => callScr(g, w, h, lt + 9));
      if (lt < od) { kFace(lt, od, { head: [24, -12, 0], spine: [2, -4, 0], lid: -0.35 }, 0.15); checkRow("IT WASN'T HIS NETWORK", 960, seg(lt, nw - 0.3, nw), false, 50); }
      else { kBlur(t + 3); orderCard(seg(lt, od, od + 0.4)); stamp('IN HIS NAME', 540, 1260, seg(lt, Wd('name', 3) - st - 0.1, Wd('name', 3) - st + 0.15), 84); pill('UP 85% IN 2026 · HOME OFFICE', 540, 330, eob(seg(lt, od + 0.3, od + 0.6)), '#FF8A8A', 'rgba(12,14,20,0.8)', 46); }
    } });
    cue(st + nw, 'tock', { gain: 0.7 }); cue(st + od, 'whoosh', { gain: 0.45 }); }

  // 4 · Got a call like this? Hang up, and call your network on its official number.
  { const st = cut(4), hg = Wd('hang', 4) - st, of = Wd('official', 4) - st;
    add({ id: 'S05', at: st, note: 'Sam calm (medium); phone2d: red hang-up pressed on "Hang"; then OFFICIAL NUMBER card: from the website or app; green tick', draw(lt, d, t) {
      scr((g, w, h) => callScr(g, w, h, lt, null, seg(lt, hg - 0.1, hg + 0.3)));
      if (lt < hg + 0.6) { kBlur(t + 4); phone2d(540, 880, 1.3, (g, w, h) => callScr(g, w, h, lt, ['"Shall I go ahead', 'with your order?"'], seg(lt, hg - 0.1, hg + 0.3))); pill('HANG UP', 540, 330, eob(seg(lt, hg - 0.1, hg + 0.2)), '#7CE0A3', 'rgba(12,14,20,0.8)', 64); }
      else { kMed(lt, d, { head: [26, -10, 0] }); checkRow('CALL THE NUMBER ON ITS WEBSITE', 900, seg(lt, hg + 0.6, hg + 0.9), true, 44); checkRow('OR USE ITS OFFICIAL APP', 1080, seg(lt, of - 0.2, of + 0.1), true, 44); pill('CALL YOUR NETWORK YOURSELF', 540, 330, 1, '#7CE0A3', 'rgba(12,14,20,0.8)', 50); }
    } });
    cue(st + hg, 'tock', { gain: 0.8 }); cue(st + hg + 0.6, 'whoosh', { gain: 0.4 }); cue(st + hg + 0.75, 'pop', { gain: 0.5 }); cue(st + of, 'pop', { gain: 0.5 }); }

  // 5 · Never read out a code or password.
  { const st = cut(5), cd = Wd('code', 5) - st;
    add({ id: 'S06', at: st, note: 'blurred kitchen; phone2d: security code text + the caller asking "Can you read me the code?"; NEVER SAY IT stamp on "code"', draw(lt, d, t) {
      kBlur(t + 5); phone2d(540, 880, lerp(1.3, 1.36, eio(lt / d)), (g, w, h) => codeSms(g, w, h, seg(lt, 0.05, 0.4)));
      stamp('NEVER SAY IT', 540, 1280, seg(lt, cd - 0.1, cd + 0.15), 84); pill('CODES + PASSWORDS: NEVER', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + cd, 'tock', { gain: 0.8 }); }

  // 6 · Send this to someone due an upgrade
  { const st = cut(6);
    add({ id: 'S07', at: st, note: 'share sheet Mum / Dad / Nan / Work group flip to Sent', draw(lt, d, t) {
      kBlur(t + 5); phone2d(540, lerp(1100, 880, eo(seg(lt, 0, 0.35))), 1.25, (g, w, h) => share(g, w, h, lt)); pill('SEND THIS ↗', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + 0.45 + i * 0.25, 'pop', { gain: 0.35 }); }

  // 7 · comment UPGRADE
  { const st = cut(7), ky = Wd('upgrade', 7) - st;
    add({ id: 'S08', at: st, note: 'blurred kitchen; COMMENT UPGRADE card', draw(lt, d, t) {
      kBlur(t + 6); commentCard('UPGRADE', seg(lt, ky - 0.4, ky + 0.6), "I'll DM you the warning signs");
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 7; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 8 · follow (wide kitchen, Sam puts the phone down)
  { const st = cut(8);
    add({ id: 'S09', at: st, note: 'wide kitchen pull-back, Sam relaxed; FOLLOW @SecureWithVikash', draw(lt, d, t) {
      scr((g, w, h) => { g.fillStyle = '#10131A'; g.fillRect(0, 0, w, h); }); hold({ shR: [12, -10, 8], elR: 40, head: [8, 0, 0] });
      cam.position.copy(lerpV(V3(1.4, 1.7, 2.4), V3(1.7, 1.95, 3.2), eio(lt / d))); cam.lookAt(0.25, 1.1, -0.85); kit(3.4, { aperture: 0.0015 });
      pill('FOLLOW', 540, 1030, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1180, eob(seg(lt, 0.3, 0.6)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.15, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
