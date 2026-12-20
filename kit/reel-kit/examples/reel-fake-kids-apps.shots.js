// SCAM ALERT · THE FAKE ROBLOX APP ON YOUR KID'S PHONE (McAfee: 1,900 fake Google Play apps) : SecureWithVikash, Deep Dive 3D (bright study room, sunny street).
// Frame 1 = a store listing of a copycat block game on a phone + WOULD YOU LET YOUR KID / DOWNLOAD THIS?; SCAM ALERT pill from 3 s.
// Jake, his son and the app are a made-up example; the app icon is original (no real logo).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, fitCard, finger, walkPose, sit } from './core/reelkit.js';

// ── phone screens (360 x 740) ──
function icon(g, x, y, s) { rr(g, x, y, s, s, s * 0.22, '#3FA34D'); const b = s / 4; [['#E5484D', 0.5, 0.5], ['#F2B233', 1.5, 0.5], ['#1D70B8', 0.5, 1.5], ['#FFFFFF', 1.5, 1.5]].forEach(([c, i, j]) => rr(g, x + b * (i + 0.25) - b * 0.25 + b * 0.25, y + b * (j + 0.25) + b * 0.25, b * 1.1, b * 1.1, b * 0.2, c)); }
/** store listing; tap = finger on Install */
function store(g, w, h, tap = 0, inst = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, '← Apps', 24, 70, 20, '#5B6577', 800);
  icon(g, 24, 110, 110); T(g, 'Blox World', 150, 140, 26, INK, 900); T(g, 'Builder Free', 150, 174, 26, INK, 900); T(g, 'FunGamez Studio', 150, 210, 17, '#2E7D32', 700);
  T(g, '4.8 ★   10K+ downloads   PEGI 3', 24, 270, 17, '#5B6577', 700);
  rr(g, 24, 300, w - 48, 60, 30, inst > 0.5 ? '#C3CBD8' : '#01875F'); T(g, inst > 0.5 ? 'Installing…' : 'Install', w / 2, 330, 24, '#FFF', 900, 'center');
  ['#9FC5E8', '#F6B26B', '#B6D7A8'].forEach((c, i) => { rr(g, 24 + i * 108, 390, 98, 190, 12, c); for (let k = 0; k < 4; k++) rr(g, 34 + i * 108 + (k % 2) * 40, 440 + Math.floor(k / 2) * 50, 34, 34, 6, ['#3FA34D', '#E5484D', '#F2B233', '#1D70B8'][(k + i) % 4]); });
  if (tap > 0) finger(g, w / 2, 330, tap);
}
/** full-screen ad (k = pulse) then the "free trial" card page (tr 0..1), card typing ty */
function adTrial(g, w, h, tr = 0, ty = 0, tap = 0) {
  if (tr < 0.5) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5B21B6'); gr.addColorStop(1, '#DB2777'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    T(g, 'AD', 24, 50, 18, '#FFF', 900); T(g, '✕', w - 34, 50, 26, 'rgba(255,255,255,0.5)', 900, 'center');
    T(g, '🪙🪙🪙', w / 2, 220, 60, '#FFF', 900, 'center'); T(g, 'WIN 50,000', w / 2, 330, 40, YEL, 900, 'center'); T(g, 'COINS DAILY!', w / 2, 380, 40, YEL, 900, 'center');
    rr(g, 40, 480, w - 80, 70, 35, YEL); T(g, 'CLAIM NOW', w / 2, 515, 28, INK, 900, 'center'); if (tap > 0) finger(g, w / 2, 515, tap); return; }
  g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); T(g, 'Start your', w / 2, 120, 30, INK, 900, 'center'); T(g, 'FREE trial 🎁', w / 2, 162, 34, '#DB2777', 900, 'center');
  rr(g, 20, 210, w - 40, 300, 20, '#FFFFFF'); T(g, 'Card number', 40, 250, 17, '#5B6577', 800);
  const cn = '4929 1234 5678 9012'; g.strokeStyle = ty > 0 && ty < 1 ? '#1D70B8' : '#C3CBD8'; g.lineWidth = 3; g.beginPath(); g.roundRect(40, 268, w - 80, 54, 10); g.stroke(); T(g, cn.slice(0, Math.ceil(cn.length * clamp(ty))), 56, 296, 21, INK, 700);
  T(g, 'Expiry', 40, 350, 17, '#5B6577', 800); rr(g, 40, 366, 120, 50, 10, '#EEF1F6'); T(g, 'CVC', 190, 350, 17, '#5B6577', 800); rr(g, 190, 366, 100, 50, 10, '#EEF1F6');
  rr(g, 40, 436, w - 80, 56, 28, '#DB2777'); T(g, 'Start free trial', w / 2, 464, 21, '#FFF', 900, 'center');
  T(g, 'Then billed monthly. Cancel anytime.', w / 2, 535, 13, '#9AA3B2', 700, 'center');
}
/** bank app: the same charge repeats every month; k shows rows */
function bank(g, w, h, k = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#12355B'; g.fillRect(0, 0, w, 140); T(g, 'Your bank', 24, 70, 22, '#FFF', 900); T(g, 'Current account', 24, 108, 17, '#BFD0E6', 700);
  const mo = ['Oct', 'Nov', 'Dec', 'Jan']; mo.forEach((m, i) => { const kk = clamp((k - i * 0.2) * 4); if (kk <= 0) return; const y = 180 + i * 110; g.save(); g.globalAlpha = kk;
    rr(g, 16, y, w - 32, 92, 16, '#FDECEC'); T(g, '🔁', 40, y + 46, 28, INK, 700); T(g, 'Game trial · ' + m, 80, y + 34, 19, INK, 900); T(g, 'Monthly payment', 80, y + 64, 15, RED, 800); g.restore(); });
}
/** parental controls: two approvals switch on (a downloads, b purchases); req = an approval request pops */
function parental(g, w, h, a = 0, b = 0, req = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#E8F5EC'; g.fillRect(0, 0, w, 140); T(g, 'Parental controls', 24, 80, 26, INK, 900);
  const row = (y, l1, l2, k) => { rr(g, 16, y, w - 32, 120, 18, k > 0.5 ? '#E3F6EA' : '#F7F8FA'); T(g, l1, 32, y + 46, 21, INK, 900); T(g, l2, 32, y + 80, 21, INK, 900);
    const x = lerp(262, 298, eio(clamp(k))); rr(g, 244, y + 40, 84, 42, 21, k > 0.5 ? GREEN : '#C3CBD8'); g.fillStyle = '#FFF'; g.beginPath(); g.arc(x, y + 61, 17, 0, 7); g.fill(); if (k > 0 && k < 1) finger(g, 286, y + 61, k); };
  row(170, 'Ask me before', 'downloads', a); row(310, 'Ask me before', 'purchases', b);
  if (req > 0) { g.save(); g.globalAlpha = clamp(req * 3); const y = lerp(760, 470, eo(clamp(req * 2))); g.shadowColor = 'rgba(0,0,0,0.25)'; g.shadowBlur = 20; rr(g, 16, y, w - 32, 200, 20, '#FFFFFF'); g.shadowBlur = 0;
    T(g, 'Your son wants to', 34, y + 42, 18, INK, 900); T(g, 'start a free trial', 34, y + 70, 18, INK, 900); rr(g, 34, y + 110, 130, 56, 28, '#E5484D'); T(g, 'Deny', 99, y + 138, 20, '#FFF', 900, 'center'); rr(g, 180, y + 110, 130, 56, 28, '#C3CBD8'); T(g, 'Approve', 245, y + 138, 20, '#FFF', 900, 'center'); g.restore(); }
}
/** a grid of copycat app icons for the McAfee stat */
function iconWall(k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const n = i * 5 + j, kid = n % 5 === 2; const x = 110 + j * 180, y = 620 + i * 150; const s = lerp(0, 1, eob(clamp(k * 3 - n * 0.04)));
  if (s <= 0) continue; ctx.save(); ctx.translate(x + 60, y + 60); ctx.scale(s, s); ctx.translate(-60, -60); rr(ctx, 0, 0, 120, 120, 26, kid ? '#F2B233' : ['#3FA34D', '#1D70B8', '#8134AF', '#E5484D'][n % 4]); T(ctx, kid ? '🧸' : ['🎮', '💳', '🎬', '🎲'][n % 4], 60, 62, 56, '#FFF', 900, 'center');
  ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(14, 14); ctx.lineTo(106, 106); ctx.stroke(); ctx.restore(); } ctx.restore(); }

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const kidL = { skin: '#8D5A3B', shirt: '#F2B233', pants: '#2F5D8A', hair: '#140E0A', iris: '#2E1B10' }, dadL = { skin: '#8D5A3B', shirt: '#5C7FA8', pants: '#33384A', hair: '#140E0A', iris: '#2E1B10' };
  const R = CY.studyRoom(E), kid = new Human(kidL); kid.group.scale.setScalar(0.78); R.scene.add(kid.group);
  const PH = CY.phone3d(); kid.arm.R.el.add(PH.group); PH.group.position.set(0, -0.37, 0.05); PH.group.rotation.set(-1.2, 0, 0);
  const R2 = CY.studyRoom(E), dad = new Human(dadL); R2.scene.add(dad.group);
  const HF = CY.houseFront(E), dad2 = new Human(dadL), kid2 = new Human(kidL); kid2.group.scale.setScalar(0.78); HF.scene.add(dad2.group); HF.scene.add(kid2.group);
  const seatKid = (o = {}) => { kid.group.position.set(0.3, 0, -0.2); kid.group.rotation.set(0, Math.PI, 0); sit(kid, { shL: [30, 0, 10], shR: [62, 0, -8], elL: 40, elR: 85, head: [26, 0, 0], ...o }); };
  const kidFace = (lt, d) => { seatKid(); cam.position.copy(lerpV(V3(1.6, 1.1, -1.35), V3(1.45, 1.05, -1.2), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.92, -0.2); E.render(R.scene, cam, { ...IN, focus: 1.5, aperture: 0.003 }); BL(); };
  const kidBlur = (t) => { seatKid(); const a = Math.sin(t * 0.25) * 0.1; cam.position.set(1.5 + a, 1.25, -1.2 + a); cam.lookAt(0.28, 1.0, -0.2); E.render(R.scene, cam, { ...IN, focus: 6, aperture: 0.01, maxblur: 0.016 }); BL(); };
  const dadBlur = (t) => { dad.group.position.set(0.3, 0, -0.2); dad.group.rotation.set(0, Math.PI, 0); sit(dad, { head: [16, 0, 0] }); const a = Math.sin(t * 0.25) * 0.12; cam.position.set(1.7 + a, 1.5, -1.25 + a); cam.lookAt(0.28, 1.25, -0.2); E.render(R2.scene, cam, { ...IN, focus: 6, aperture: 0.01, maxblur: 0.016 }); BL(); };
  const dadFace = (lt, d) => { dad.group.position.set(0.3, 0, -0.2); dad.group.rotation.set(0, Math.PI, 0); sit(dad, { head: [8, -8, 0] }); cam.position.copy(lerpV(V3(1.75, 1.5, -1.25), V3(1.6, 1.46, -1.2), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); E.render(R2.scene, cam, { ...IN, focus: 1.65, aperture: 0.003 }); BL(); };

  // 0 · Would you let your kid download this Roblox app?
  { const st = cut(0), rb = Wd('roblox', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: Jake\'s son at the desk with a phone (blurred), big phone: store listing "Blox World Builder Free" (original block icon) with Install; hook WOULD YOU LET YOUR KID / DOWNLOAD THIS?; pill LOOKS LIKE ROBLOX on "Roblox"', draw(lt, d, t) {
      kidBlur(t); phone2d(540, 1040, 1.05, (g, w, h) => store(g, w, h)); hookCard('WOULD YOU LET YOUR KID', 'DOWNLOAD THIS?', 1);
      pill('LOOKS LIKE ROBLOX…', 540, 560, eob(seg(lt, rb - 0.2, rb + 0.1)), '#FFFFFF', DARK, 50);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + rb, 'tock', { gain: 0.35 }); }

  // 1 · Jake's son did. Same logo, same colours.
  { const st = cut(1), di = Wd('did', 1) - st, lg = Wd('logo', 1) - st;
    add({ id: 'S02', at: st, note: 'the boy\'s face, happy, phone in hand; on "did" big phone: Install tapped → Installing…; pill SAME LOGO ✓ SAME COLOURS ✓', draw(lt, d, t) {
      if (lt < di + 0.1) { kidFace(lt, d); pill('JAKE\'S SON', 540, 400, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 60); }
      else { kidBlur(t); phone2d(540, 900, 1.12, (g, w, h) => store(g, w, h, seg(lt, di + 0.1, di + 0.4), seg(lt, di + 0.45, di + 0.5))); pill('SAME LOGO ✓  SAME COLOURS ✓', 540, 330, eob(seg(lt, lg - 0.2, lg + 0.1)), '#FFFFFF', DARK, 50); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + di + 0.3, 'pop', { gain: 0.4 }); }

  // 2 · But it just showed ads, then a free trial page asking for a card.
  { const st = cut(2), ad = Wd('ads', 2) - st, fr = Wd('free', 2) - st, cd = Wd('card', 2) - st;
    add({ id: 'S03', at: st, note: 'big phone: on "ads" a full-screen ad WIN 50,000 COINS DAILY; on "free" the FREE trial page; card number types in on "card"; pills JUST ADS / THEN: "ENTER A CARD"', draw(lt, d, t) {
      kidBlur(t + 3); phone2d(540, 900, 1.12, (g, w, h) => adTrial(g, w, h, lt > fr - 0.15 ? 1 : 0, seg(lt, cd - 0.6, cd + 0.3), seg(lt, fr - 0.5, fr - 0.2)));
      pill(lt < fr - 0.15 ? 'IT\'S JUST ADS' : 'THEN: "ENTER A CARD"', 540, 330, eob(seg(lt, ad - 0.25, ad)), '#FFFFFF', RED, 54);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ad, 'pop', { gain: 0.4 }); cue(st + fr - 0.15, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 6; i++) cue(st + cd - 0.5 + i * 0.12, 'tock', { gain: 0.2 }); }

  // 3 · And that free trial bills every month.
  { const st = cut(3), bi = Wd('bills', 3) - st, mo = Wd('month', 3) - st;
    add({ id: 'S04', at: st, note: 'Jake at his desk (face), worried; big phone: bank app, "Game trial · Oct / Nov / Dec / Jan, Monthly payment" rows stack up on "bills"; stamp EVERY MONTH on "month"', draw(lt, d, t) {
      dadFace(lt, d); phone2d(540, 980, 0.9, (g, w, h) => bank(g, w, h, seg(lt, 0.1, mo + 0.2)));
      stamp('EVERY MONTH', 540, 420, seg(lt, mo - 0.1, mo + 0.2), 72);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + bi, 'pop', { gain: 0.35 }); cue(st + mo, 'tock', { gain: 0.45 }); }

  // 4 · Security firm McAfee found nineteen hundred fake apps like this. Nearly one in five were aimed at kids.
  { const st = cut(4), mc = Wd('mcafee', 4) - st, nh = Wd('nineteen', 4) - st, on = Wd('one', 4) - st, kd = Wd('kids', 4) - st;
    add({ id: 'S05', at: st, note: 'blurred room; a wall of copycat app icons pops in, each crossed out in red; pill 1,900 FAKE APPS on "nineteen"; on "one in five" the yellow kids icons glow and pill NEARLY 1 IN 5 AIMED AT KIDS; small McAFEE RESEARCH label', draw(lt, d, t) {
      kidBlur(t + 6); iconWall(seg(lt, nh - 0.3, nh + 1.2));
      pill('McAFEE RESEARCH', 540, 330, eob(seg(lt, mc - 0.2, mc + 0.1)), '#FFFFFF', DARK, 44);
      if (lt < on - 0.15) pill('1,900 FAKE APPS', 540, 470, eob(seg(lt, nh - 0.1, nh + 0.2)), '#FFFFFF', RED, 80);
      else pill('NEARLY 1 IN 5 AIMED AT KIDS', 540, 470, eob(seg(lt, on - 0.15, on + 0.15)), INK, YEL, 56);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + nh, 'pop', { gain: 0.45 }); cue(st + on, 'pop', { gain: 0.4 }); cue(st + kd, 'tock', { gain: 0.35 }); }

  // 5 · The fix. Turn on parental controls, so every download and purchase needs your OK.
  { const st = cut(5), fx = Wd('fix', 5) - st, pa = Wd('parental', 5) - st, dl = Wd('download', 5) - st, pu = Wd('purchase', 5) - st, ok = Wd('ok', 5) - st;
    add({ id: 'S06', at: st, note: 'Jake relaxed (blurred room); big phone: Parental controls: "Ask me before downloads" switches on at "download", "Ask me before purchases" on "purchase"; on "OK" an approval request pops: "Your son wants to start a free trial" Deny / Approve; pills THE FIX: PARENTAL CONTROLS / YOU APPROVE EVERYTHING ✓', draw(lt, d, t) {
      dadBlur(t); phone2d(540, 900, 1.12, (g, w, h) => parental(g, w, h, seg(lt, dl - 0.3, dl + 0.1), seg(lt, pu - 0.3, pu + 0.1), seg(lt, ok - 0.4, ok)));
      pill(lt < ok - 0.4 ? 'THE FIX: PARENTAL CONTROLS' : 'YOU APPROVE EVERYTHING ✓', 540, 330, eob(seg(lt, fx - 0.1, fx + 0.2)), '#FFFFFF', GREEN, 50);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + dl, 'sparkle', { gain: 0.35 }); cue(st + pu, 'sparkle', { gain: 0.35 }); cue(st + ok, 'pop', { gain: 0.4 }); }

  // 6 · Comment APPS
  { const st = cut(6), ky = Wd('apps', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred room; COMMENT APPS card ("I\'ll DM you how")', draw(lt, d, t) { dadBlur(t + 5); commentCard('APPS', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you how"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.3 }); }

  // 7 · Send this to a parent, and follow for more.
  { const st = cut(7), pa = Wd('parent', 7) - st, fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'sunny street: Jake and his son walk out toward us; SEND THIS TO A PARENT 📲, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      dad2.group.position.set(-0.35, 0, 0.1 + lt * 0.55); dad2.group.rotation.set(0, 0.05, 0); walkPose(dad2, lt * 5); kid2.group.position.set(0.35, 0, 0.15 + lt * 0.55); kid2.group.rotation.set(0, -0.05, 0); walkPose(kid2, lt * 6 + 1);
      cam.position.set(0.3 + lt * 0.03, 1.5, 7.8 + lt * 0.25); cam.lookAt(0, 1.3, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) pill('SEND THIS TO A PARENT 📲', 540, 420, eob(seg(lt, pa - 0.4, pa - 0.1)), '#FFFFFF', DARK, 62);
      else { pill('FOLLOW', 540, 420, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 560, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + pa, 'pop', { gain: 0.45 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
