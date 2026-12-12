// SCAM ALERT · "MUM, I'VE BROKEN MY PHONE" (new number / family impersonation) : SecureWithVikash, Deep Dive 3D.
// Frame 1 = the scammer's own words on a phone + "Is this really your son?"; the fix lands by ~60% (Ofcom advice).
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
const WAD = '#075E54', WAB = '#ECE5DD', ME = '#DCF8C6';

function hookCard(l1, l2, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 4); const s = lerp(0.9, 1, eob(clamp(k * 2))); ctx.translate(540, 370); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(12,14,20,0.86)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-460, -130, 920, 260, 48); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 0, -48, 80, '#FFFFFF', 900, 'center'); T(ctx, l2, 0, 52, 80, YEL, 900, 'center'); ctx.restore();
}
function fitCard(l1, l2, k, c2 = RED, y0 = 640) {
  if (k <= 0) return; ctx.save(); const y = lerp(y0 + 80, y0, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3);
  ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(90, y - 190, 900, 380, 46); ctx.fill(); ctx.shadowBlur = 0;
  const fit = (txt, max) => { let sz = max; ctx.font = `900 ${sz}px Inter`; while (ctx.measureText(txt).width > 820 && sz > 30) { sz -= 2; ctx.font = `900 ${sz}px Inter`; } return sz; };
  T(ctx, l1, 540, y - 75, fit(l1, 72), INK, 900, 'center'); T(ctx, l2, 540, y + 60, fit(l2, 84), c2, 900, 'center'); ctx.restore();
}

// ── phone screens (360 x 740) ──
/** chat from an unknown number; list = [[text, mine, k]] */
function chat(g, w, h, name, list, sub = 'Not in your contacts') {
  g.fillStyle = WAB; g.fillRect(0, 0, w, h); g.fillStyle = WAD; g.fillRect(0, 0, w, 130);
  g.fillStyle = '#CFD8DC'; g.beginPath(); g.arc(44, 88, 22, 0, 7); g.fill(); T(g, '?', 44, 89, 22, '#6B7A82', 900, 'center');
  T(g, name, 80, 78, 22, '#FFF', 800); T(g, sub, 80, 108, 15, '#CDEDE6', 600);
  let y = 165; for (const [txt, mine, k = 1] of list) { if (k <= 0) continue; const lines = txt.split('\n'); const bh = 24 + lines.length * 34; g.save(); g.globalAlpha = clamp(k * 3);
    g.font = '700 25px Inter'; const bw = Math.min(w - 24, Math.max(...lines.map((s) => g.measureText(s).width)) + 30); const x = mine ? w - 12 - bw : 12;
    g.fillStyle = mine ? ME : '#FFFFFF'; g.beginPath(); g.roundRect(x, y, bw, bh, 14); g.fill(); lines.forEach((s, i) => T(g, s, x + 15, y + 29 + i * 34, 25, INK, 700)); g.restore(); y += bh + 12; }
}
const NUM = '+44 7••• ••• 482';
const MSG = (k1, k2, k3 = 0, k4 = 0) => [['Mum, I\'ve broken\nmy phone 😩', false, k1], ['This is my\nnew number', false, k2], ['Oh no! Are you\nOK love? ❤️', true, k3], ['Can you send me\n£350? It\'s urgent.\nI\'ll pay you back', false, k4]];
/** son's real phone on his desk: fine, no messages sent */
function realPhone(g, w, h) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5C8FD6'); gr.addColorStop(1, '#BFD6F2'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  T(g, '13:42', w / 2, 120, 60, '#FFF', 800, 'center'); T(g, "Tom's phone", w / 2, 180, 20, '#FFF', 700, 'center');
  g.fillStyle = 'rgba(255,255,255,0.92)'; g.beginPath(); g.roundRect(30, 300, w - 60, 110, 22); g.fill(); T(g, '✓ Working fine', w / 2, 340, 24, GREEN, 900, 'center'); T(g, 'No messages to Mum', w / 2, 378, 18, '#5B6577', 700, 'center');
}
/** calling the saved number */
function callSaved(g, w, h, t, ans) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2B2F3A'); gr.addColorStop(1, '#14161C'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#3E7CC9'; g.beginPath(); g.arc(w / 2, 170, 56, 0, 7); g.fill(); T(g, 'T', w / 2, 172, 52, '#FFF', 900, 'center');
  T(g, 'Tom ❤️', w / 2, 270, 32, '#FFF', 900, 'center'); T(g, 'saved number', w / 2, 308, 18, '#9AA3B2', 700, 'center'); T(g, ans ? `0:0${Math.floor(t) % 10}` : 'calling…', w / 2, 345, 20, ans ? '#7CE0A3' : '#9AA3B2', 800, 'center');
  if (ans) { g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(24, 400, w - 48, 120, 24); g.fill(); T(g, '"Mum? My phone', w / 2, 440, 22, INK, 800, 'center'); T(g, 'is fine!"', w / 2, 478, 22, INK, 800, 'center'); }
  g.fillStyle = '#E5484D'; g.beginPath(); g.arc(w / 2, 640, 40, 0, 7); g.fill(); T(g, '✆', w / 2, 642, 34, '#FFF', 900, 'center');
}
/** the Ofcom warning card */
function ofcomCard(k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 3); const y = lerp(880, 840, eo(clamp(k * 2)));
  ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(110, y - 260, 860, 520, 40); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(110, y - 260, 860, 110, [40, 40, 0, 0]); ctx.fill(); T(ctx, 'OFCOM: FESTIVE SCAM WARNING', 540, y - 205, 46, '#FFF', 900, 'center');
  T(ctx, '"Mum, I\'ve broken', 540, y - 80, 62, INK, 900, 'center'); T(ctx, 'my phone…"', 540, y, 62, INK, 900, 'center');
  T(ctx, 'A new number, then an', 540, y + 110, 42, '#5B6577', 700, 'center'); T(ctx, 'urgent request for money', 540, y + 165, 42, RED, 900, 'center'); ctx.restore();
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  // Linda in her kitchen
  const K = SETS.kitchen(E);
  const linda = new Human({ skin: '#E8B996', shirt: '#C2475E', pants: '#3A3F4F', hair: '#C9C2B8', iris: '#4A6A8A' }); K.scene.add(linda.group);
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); linda.arm.R.el.add(ph.group);
  const hold = (o = {}) => { linda.group.position.set(0.25, 0, -0.85); linda.group.rotation.set(0, 0, 0); linda.pose({ shR: [38, -32, 8], elR: 98, head: [30, -12, 0], spine: [6, -4, 0], ...o }); };
  const kit = (focus, x = {}) => { E.render(K.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.1, 0));
  const kBlur = (t, o = {}) => { hold(o); const a = 0.75 - t * 0.055, r = 2.3 - 0.25 * Math.sin(t * 0.7); cam.position.set(0.25 + Math.sin(a) * r, 1.5 + 0.12 * Math.sin(t * 0.5), -0.85 + Math.cos(a) * r); cam.lookAt(0.25, 1.2, -0.85); kit(6, { aperture: 0.01, maxblur: 0.016 }); };
  const kMed = (lt, d, o = {}) => { hold(o); const F = V3(0.25, 1.35, -0.85); cam.position.copy(lerpV(V3(1.3, 1.6, 2.3), V3(1.0, 1.55, 1.75), eio(lt / d))); cam.lookAt(F.x, F.y - 0.1, F.z); kit(cam.position.distanceTo(F)); };
  const kFace = (lt, d, o = {}) => { hold(o); const Hh = headW(linda); cam.position.copy(lerpV(V3(1.0, 1.42, 0.75), V3(0.85, 1.4, 0.45), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.18, Hh.z); kit(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const scr = (fn) => ph.draw(fn);
  // her real son, Tom, at work: bright study/office, phone face-up on the desk
  const R = CY.studyRoom(E);
  const tom = new Human({ skin: '#E2AE8A', shirt: '#2F8F6B', pants: '#2B3550', hair: '#6B4226', iris: '#3A5A7A' }); tom.group.position.set(0.3, 0, -0.2); tom.group.rotation.y = Math.PI; R.scene.add(tom.group);
  const tph = CY.phone3d(); tph.group.rotation.x = -Math.PI / 2; tph.group.position.set(0.85, 0.785, -0.8); R.scene.add(tph.group); tph.draw(realPhone);
  R.laptop.draw((g, w, h) => { g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); g.fillStyle = '#3E7CC9'; g.fillRect(0, 0, w, 60); for (let i = 0; i < 6; i++) { g.fillStyle = '#DDE3EC'; g.fillRect(40, 100 + i * 60, w - 80 - (i % 3) * 90, 26); } });
  const typing = (lt) => { const a = Math.sin(lt * 18) * 4; tom.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], elL: 55, elR: 55, spine: [6, 0, 0], head: [8, 0, 0] }); tom.hips.position.y = 0.66; };

  // 0 · HOOK: frame 1 = the scammer's text on a big phone + IS THIS REALLY / YOUR SON?; 2.4 s cut to Linda reading it
  { const st = cut(0), nw = Wd('new', 0) - st, sw = 2.5;
    add({ id: 'S01', at: st, note: 'frame 1: hook card IS THIS REALLY YOUR SON? over a big phone: chat from an unknown number "Mum, I\'ve broken my phone 😩", "This is my new number" pops on "new"; 2.5 s cut to Linda in her kitchen reading it (medium push-in), pill NEW NUMBER, "IT\'S ME"', draw(lt, d, t) {
      scr((g, w, h) => chat(g, w, h, NUM, MSG(1, 1)));
      if (lt < sw) { kBlur(t + 3); phone2d(540, lerp(1010, 990, lt / sw), 1.05, (g, w, h) => chat(g, w, h, NUM, MSG(1, seg(lt, nw - 0.3, nw)))); hookCard('IS THIS REALLY', 'YOUR SON?', 1);
        ctx.save(); ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(150, 600, 780, 220, 40); ctx.fill(); ctx.shadowBlur = 0;
        ctx.beginPath(); ctx.moveTo(250, 815); ctx.lineTo(300, 815); ctx.lineTo(230, 870); ctx.fill(); ctx.restore();
        T(ctx, '"Mum, I\'ve broken my phone.', 540, 668, 50, INK, 900, 'center'); T(ctx, 'This is my new number"', 540, 752, 50, RED, 900, 'center'); }
      else { kMed(lt - sw, d - sw, { head: [30, -12, 0] }); phone2d(790, 1000, 0.58, (g, w, h) => chat(g, w, h, NUM, MSG(1, 1))); pill('A NEW NUMBER: "IT\'S ME"', 540, 330, eob(seg(lt, sw, sw + 0.3)), '#FFFFFF'); }
    } });
    cue(st, 'pop', { gain: 0.6 }); cue(st + nw, 'pop', { gain: 0.5 }); cue(st + sw, 'whoosh', { gain: 0.45 }); }

  // 1 · Linda smiles. It sounds just like her son.
  { const st = cut(1), sm = Wd('smiles', 1) - st, sn = Wd('son', 1) - st;
    add({ id: 'S02', at: st, note: 'Linda close, smiling, push-in; inset phone: she replies "Oh no! Are you OK love? ❤️"; pill SOUNDS JUST LIKE HIM on "son"', draw(lt, d, t) {
      scr((g, w, h) => chat(g, w, h, NUM, MSG(1, 1, 1)));
      kFace(lt, d, { head: [22 + 2 * Math.sin(lt * 2), -10, 0], lid: -0.1 }); phone2d(800, 1000, 0.55, (g, w, h) => chat(g, w, h, NUM, MSG(1, 1, seg(lt, sm, sm + 0.3))));
      pill('SHE REPLIES', 540, 1180, eob(seg(lt, sm, sm + 0.3)), '#FFFFFF'); pill('IT SOUNDS JUST LIKE HIM', 540, 1265, eob(seg(lt, sn - 0.3, sn)), '#FFD43B', 'rgba(12,14,20,0.85)', 46);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + sm + 0.1, 'pop', { gain: 0.4 }); }

  // 2 · Then: Can you send me some money? It's urgent.
  { const st = cut(2), mo = Wd('money', 2) - st, ur = Wd('urgent', 2) - st;
    add({ id: 'S03', at: st, note: 'blurred kitchen; big phone: the money request bubble pops on "money" (£350, urgent, pay you back tomorrow); red pills MONEY and URGENT on their words', draw(lt, d, t) {
      scr((g, w, h) => chat(g, w, h, NUM, MSG(1, 1, 1, 1))); kBlur(t + 5);
      phone2d(540, 960, 1.05, (g, w, h) => chat(g, w, h, NUM, MSG(1, 1, 1, seg(lt, mo - 0.5, mo - 0.2))));
      pill('ASKS FOR MONEY', 300, 330, eob(seg(lt, mo - 0.1, mo + 0.2)), '#FF8A8A', 'rgba(12,14,20,0.85)', 46); pill('"URGENT"', 790, 330, eob(seg(lt, ur - 0.1, ur + 0.2)), '#FF8A8A', 'rgba(12,14,20,0.85)', 46);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + mo - 0.4, 'pop', { gain: 0.5 }); cue(st + ur, 'tock', { gain: 0.5 }); }

  // 3 · But her son's phone is fine. He's at work, and has no idea. (the reveal)
  { const st = cut(3), fi = Wd('fine', 3) - st, wk = Wd('work', 3) - st, id = Wd('idea', 3) - st;
    add({ id: 'S04', at: st, note: 'REVEAL: her real son Tom at his desk at work (bright office), typing; his phone face-up on the desk "Working fine / No messages to Mum" (2D inset on "fine"); stamp IT WASN\'T HIM on "idea"', draw(lt, d, t) {
      typing(lt); const F = V3(0.4, 1.0, -0.6); cam.position.copy(lerpV(V3(1.6, 1.6, 0.9), V3(1.2, 1.45, 0.45), eio(lt / d))); cam.lookAt(F); E.render(R.scene, cam, { ...IN, focus: cam.position.distanceTo(F) }); BL();
      phone2d(790, 1000, 0.55, realPhone); pill('HER REAL SON, TOM', 540, 330, eob(seg(lt, 0.05, 0.3)), '#FFFFFF'); pill('HIS PHONE IS FINE', 540, 410, eob(seg(lt, fi - 0.2, fi + 0.1)), '#7CE0A3', 'rgba(12,14,20,0.85)', 46);
      stamp("IT WASN'T HIM", 400, 1000, seg(lt, id - 0.1, id + 0.3), 90);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + fi, 'tock', { gain: 0.4 }); cue(st + id, 'pop', { gain: 0.6 }); }

  // 4 · So if a new number says it's family, stop.
  { const st = cut(4), fa = Wd('family', 4) - st, sp = Wd('stop', 4) - st;
    add({ id: 'S05', at: st, note: 'Linda close, pausing, phone lowered; rows NEW NUMBER ✗ + "IT\'S FAMILY" ✗; big green STOP stamp on "stop"', draw(lt, d, t) {
      scr((g, w, h) => chat(g, w, h, NUM, MSG(1, 1, 1, 1))); kFace(lt, d, { head: [14, -6, 0], shR: [22, -20, 8], elR: 70 });
      checkRow('A NEW NUMBER', 760, seg(lt, 0.2, 0.5), false, 52); checkRow('SAYS IT\'S FAMILY', 920, seg(lt, fa - 0.3, fa), false, 52);
      stamp('STOP', 540, 1140, seg(lt, sp - 0.05, sp + 0.3), 130, GREEN, -0.06);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + fa, 'tock', { gain: 0.4 }); cue(st + sp, 'pop', { gain: 0.6 }); }

  // 5 · Call them on the number you already have, or ask something only they would know.
  { const st = cut(5), al = Wd('already', 5) - st, as = Wd('ask', 5) - st;
    add({ id: 'S06', at: st, note: 'blurred kitchen; big phone calls "Tom ❤️ saved number" → answers "Mum? My phone is fine!" on "already"; then on "ask" the chat: "What was our first dog called?"; tick rows', draw(lt, d, t) {
      kBlur(t + 2);
      if (lt < as - 0.2) phone2d(540, 820, 0.9, (g, w, h) => callSaved(g, w, h, lt, lt > al + 0.3));
      else phone2d(540, 820, 0.9, (g, w, h) => chat(g, w, h, NUM, [['Can you send me\n£350? It\'s urgent.', false, 1], ['What was our\nfirst dog called?', true, seg(lt, as - 0.1, as + 0.2)], ['…', false, seg(lt, as + 1.0, as + 1.2)]]));
      checkRow('CALL THE NUMBER YOU HAVE', 300 + 60, seg(lt, 0.1, 0.4), true, 44); checkRow("ASK WHAT ONLY THEY'D KNOW", 1225, seg(lt, as - 0.1, as + 0.2), true, 44);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + al + 0.3, 'pop', { gain: 0.5 }); cue(st + as, 'pop', { gain: 0.5 }); }

  // 6 · Ofcom is warning about this one this Christmas.
  { const st = cut(6), ch = Wd('christmas', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred kitchen; Ofcom warning card quoting "Mum, I\'ve broken my phone…"; pill CHRISTMAS 2026 on "Christmas"', draw(lt, d, t) {
      kBlur(t + 8); ofcomCard(seg(lt, 0.05, 0.4)); pill('🎄 CHRISTMAS 2026', 540, 1220, eob(seg(lt, ch - 0.2, ch + 0.1)), '#FFD43B', 'rgba(12,14,20,0.85)', 46);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + ch, 'sparkle', { gain: 0.4 }); }

  // 7 · Comment MUM
  { const st = cut(7), ky = Wd('mum', 7) - st;
    add({ id: 'S08', at: st, note: 'blurred kitchen; COMMENT MUM card ("I\'ll DM you the checklist")', draw(lt, d, t) {
      kBlur(t + 6); commentCard('MUM', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the checklist");
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 8 · Send this to your mum. Follow for more.
  { const st = cut(8), fo = Wd('follow', 8) - st;
    add({ id: 'S09', at: st, note: 'wide kitchen pull-back, Linda relaxed (phone lowered); pill ↗ SEND THIS TO YOUR MUM; on "Follow" FOLLOW @SecureWithVikash', draw(lt, d, t) {
      scr((g, w, h) => callSaved(g, w, h, 3, true)); hold({ shR: [12, -10, 8], elR: 40, head: [8, 0, 0] });
      cam.position.copy(lerpV(V3(1.4, 1.7, 2.4), V3(1.7, 1.95, 3.2), eio(lt / d))); cam.lookAt(0.25, 1.1, -0.85); kit(3.4, { aperture: 0.0015 });
      if (lt < fo - 0.1) fitCard('SEND THIS', 'TO YOUR MUM ↗', seg(lt, 0.05, 0.35), RED, 960);
      else { pill('FOLLOW', 540, 900, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1040, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
