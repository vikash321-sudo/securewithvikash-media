// DAY 17/30 · COULD YOU FIND YOUR PHONE IF IT VANISHED? (Find My iPhone / Find Hub) : SecureWithVikash, Deep Dive 3D (bright café).
// Frame 1 = café table close-up, the phone vanishes + COULD YOU FIND / YOUR PHONE RIGHT NOW?; DAY 17/30 pill from 3 s.
// Tom and the café are a made-up example. Menu paths from Apple 102648 and Google Find Hub help (22 Dec 2026).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, finger, walkPose, sit, screen } from './core/reelkit.js';

const GREY = '#F2F2F7', BLUE = '#0A84FF';
const toggle = (g, x, y, k) => { rr(g, x, y, 84, 48, 24, k > 0.5 ? '#34C759' : '#D1D1D6'); g.fillStyle = '#FFF'; g.beginPath(); g.arc(lerp(x + 24, x + 60, eio(clamp(k))), y + 24, 20, 0, 7); g.fill(); };
const row = (g, w, y, txt, hot = 0, ic = null) => { if (hot > 0) rr(g, 14, y - 34, w - 28, 68, 14, `rgba(255,212,59,${0.6 * clamp(hot)})`); if (ic) rr(g, 26, y - 20, 40, 40, 10, ic); T(g, txt, ic ? 80 : 30, y, 21, '#111', 700); T(g, '›', w - 30, y, 26, '#B0B0B8', 700, 'right'); g.fillStyle = '#E3E3E8'; g.fillRect(ic ? 80 : 30, y + 34, w, 1.5); };
/** lock screen for the 3D phone */
const lock = (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5C8FD6'); gr.addColorStop(1, '#2A3F7A'); g.fillStyle = gr; g.fillRect(0, 0, w, h); T(g, '10:42', w / 2, 170, 96, '#FFF', 900, 'center'); };
/** Find My settings screen: k = Find My iPhone switch */
function findMy(g, w, h, k = 0) {
  g.fillStyle = GREY; g.fillRect(0, 0, w, h); T(g, '‹ Apple Account', 20, 80, 19, BLUE, 700); T(g, 'Find My', 20, 140, 36, '#111', 900);
  rr(g, 12, 190, w - 24, 76, 18, '#FFF'); T(g, 'Find My iPhone', 30, 228, 22, '#111', 800); T(g, k > 0.5 ? 'On' : 'Off', w - 40, 228, 22, k > 0.5 ? '#2E9E5B' : RED, 900, 'right');
  rr(g, 12, 300, w - 24, 150, 18, '#FFF'); T(g, 'Find My iPhone', 30, 340, 21, '#111', 700); toggle(g, w - 112, 316, k); g.fillStyle = '#E3E3E8'; g.fillRect(30, 374, w, 1.5); T(g, 'Find My network', 30, 412, 19, '#555', 700); toggle(g, w - 112, 388, k);
  T(g, 'Locate, lock or erase this', 24, 500, 17, '#6E6E73', 700); T(g, 'iPhone if it\'s lost.', 24, 526, 17, '#6E6E73', 700);
}
/** Settings list: hot = your name row */
function settings(g, w, h, hot = 0, tap = 0) {
  g.fillStyle = GREY; g.fillRect(0, 0, w, h); T(g, 'Settings', 20, 110, 38, '#111', 900);
  rr(g, 12, 160, w - 24, 110, 18, '#FFF'); if (hot > 0) rr(g, 12, 160, w - 24, 110, 18, `rgba(255,212,59,${0.6 * clamp(hot)})`); g.fillStyle = '#8E8E93'; g.beginPath(); g.arc(62, 215, 34, 0, 7); g.fill(); T(g, 'TS', 62, 216, 24, '#FFF', 900, 'center'); T(g, 'Tom Smith', 112, 200, 24, '#111', 900); T(g, 'Apple Account, iCloud…', 112, 234, 16, '#6E6E73', 700); T(g, '›', w - 30, 215, 26, '#B0B0B8', 700, 'right');
  rr(g, 12, 300, w - 24, 290, 18, '#FFF'); [['Wi-Fi', '#0A84FF'], ['Bluetooth', '#0A84FF'], ['Mobile Service', '#34C759'], ['General', '#8E8E93']].forEach(([s, c], i) => row(g, w, 338 + i * 72, s, 0, c));
  if (tap > 0) finger(g, 180, 215, tap);
}
/** Apple Account page: hot = Find My row */
function account(g, w, h, hot = 0, tap = 0) {
  g.fillStyle = GREY; g.fillRect(0, 0, w, h); T(g, '‹ Settings', 20, 80, 19, BLUE, 700); g.fillStyle = '#8E8E93'; g.beginPath(); g.arc(w / 2, 160, 50, 0, 7); g.fill(); T(g, 'TS', w / 2, 162, 34, '#FFF', 900, 'center'); T(g, 'Tom Smith', w / 2, 240, 26, '#111', 900, 'center');
  rr(g, 12, 280, w - 24, 430, 18, '#FFF'); ['Personal Information', 'Sign-In & Security', 'Payment & Shipping', 'iCloud', 'Find My', 'Family Sharing'].forEach((s, i) => row(g, w, 316 + i * 70, s, s === 'Find My' ? hot : 0));
  if (tap > 0) finger(g, 120, 596, tap);
}
/** Android Find Hub: device card hot, buttons pop */
function hub(g, w, h, hot = 0, btn = 0) {
  g.fillStyle = '#E8F0E4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-20, 60 + i * 80); g.lineTo(w + 20, 20 + i * 95); g.stroke(); } g.lineWidth = 16; g.strokeStyle = '#F7D774'; g.beginPath(); g.moveTo(140, 0); g.lineTo(220, 460); g.stroke();
  rr(g, 0, 0, w, 100, 0, '#FFFFFF'); T(g, 'Find Hub', 24, 64, 28, '#1F1F1F', 900);
  g.fillStyle = 'rgba(26,115,232,0.2)'; g.beginPath(); g.arc(190, 270, 60, 0, 7); g.fill(); g.fillStyle = '#1A73E8'; g.beginPath(); g.arc(190, 270, 16, 0, 7); g.fill(); g.strokeStyle = '#FFF'; g.lineWidth = 5; g.stroke();
  rr(g, 0, 440, w, 300, 28, '#FFFFFF'); if (hot > 0) { g.strokeStyle = `rgba(46,158,91,${clamp(hot)})`; g.lineWidth = 8; g.beginPath(); g.roundRect(14, 454, w - 28, 104, 20); g.stroke(); }
  rr(g, 30, 470, 46, 72, 10, '#3C4043'); T(g, 'Tom\'s phone', 92, 488, 23, '#1F1F1F', 900); T(g, 'This device · Found now', 92, 524, 17, '#2E9E5B', 800); if (hot > 0.5) T(g, '✓', w - 36, 506, 34, GREEN, 900, 'right');
  ['🔊 Play sound', '🔒 Mark as lost', '🗑 Factory reset'].forEach((s, i) => { const k = seg(btn, i * 0.25, i * 0.25 + 0.3); if (k <= 0) return; g.save(); g.globalAlpha = k; rr(g, 26, 580 + i * 52, w - 52, 44, 22, i === 2 ? '#FCE8E6' : '#E8F0FE'); T(g, s, 46, 602 + i * 52, 18, i === 2 ? '#C5221F' : '#1A73E8', 800); g.restore(); });
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('DAY 17/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.9, vignette: 0.26, warm: 0.03 };
  const look = { skin: '#C99474', shirt: '#3F7FB5', pants: '#3A3F55', hair: '#2A1C12', iris: '#3A2618' };
  const C = CY.cafe(E), tom = new Human(look); C.scene.add(tom.group);
  const PH = CY.phone3d(); PH.draw(lock); C.scene.add(PH.group); PH.group.rotation.set(-Math.PI / 2, 0, 0.4); PH.group.position.set(0.13, 0.766, -0.08);
  const HP = CY.phone3d(); HP.draw(lock); tom.arm.R.el.add(HP.group); HP.group.position.set(0, -0.37, 0.05); HP.group.rotation.set(-1.2, 0, 0); HP.group.visible = false;
  const seat = (o = {}) => { tom.group.position.set(0, 0, 0.5); tom.group.rotation.set(0, Math.PI, 0); sit(tom, { shL: [50, 0, 10], shR: [40, 0, -4], elL: 80, elR: 60, head: [14, 0, 0], ...o }); };
  const standAt = (o = {}) => { tom.group.position.set(0, 0, 0.6); tom.group.rotation.set(0, Math.PI, 0); tom.pose({ shL: [6, 0, 8], shR: [6, 0, 8], elL: 14, elR: 14, head: [30, 0, 0], ...o }); tom.hips.position.y = 0.93; };
  const R = (focusP, x = {}) => { E.render(C.scene, cam, { ...IN, focus: cam.position.distanceTo(focusP), ...x }); BL(); };
  const tableTop = (lt, d) => { cam.position.copy(lerpV(V3(0.95, 1.5, -1.25), V3(0.8, 1.42, -1.05), eio(clamp(lt / d)))); cam.lookAt(0.05, 0.85, 0.1); R(V3(0.1, 0.77, 0), { aperture: 0.006 }); };
  const blurCafe = (t) => { standAt({ head: [22, 0, 0] }); PH.group.visible = false; const a = Math.sin(t * 0.25) * 0.12; cam.position.set(0.9 + a, 1.5, -1.6); cam.lookAt(0, 1.2, 0.5); R(V3(0, 1, 9), { aperture: 0.009, maxblur: 0.016 }); PH.group.visible = true; };

  // 0 · If your phone vanished right now, could you find it?
  { const st = cut(0), va = Wd('vanished', 0) - st, fi = Wd('find', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: café table close-up, coffee cup and the phone; on "vanished" the phone blinks away (a red dashed outline is left); hook COULD YOU FIND / YOUR PHONE RIGHT NOW?; red ? on "find"', draw(lt, d, t) {
      tom.group.visible = false; PH.group.visible = lt < va; tableTop(lt, d); tom.group.visible = true; PH.group.visible = true;
      const p = screen(V3(0.13, 0.77, -0.08), cam); if (lt >= va) { ctx.save(); ctx.setLineDash([16, 12]); ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.globalAlpha = clamp((lt - va) * 4); ctx.translate(p[0], p[1]); ctx.rotate(-0.4); ctx.strokeRect(-70, -130, 140, 260); ctx.restore(); }
      if (lt >= fi - 0.1) { const k = eob(seg(lt, fi - 0.1, fi + 0.2)); ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(k, k); T(ctx, '?', 0, 6, 150, RED, 900, 'center'); ctx.restore(); }
      hookCard('COULD YOU FIND', 'YOUR PHONE RIGHT NOW?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + va, 'zip', { gain: 0.35 }); cue(st + fi, 'tock', { gain: 0.35 }); }

  // 1 · Tom leaves his phone on a café table. When he goes back, it's gone.
  { const st = cut(1), lv = Wd('leaves', 1) - st, wh = Wd('when', 1) - st, gn = Wd('gone', 1) - st;
    add({ id: 'S02', at: st, note: 'Tom at the café table, phone beside his coffee; then wide from the front: he walks out towards us, the phone left behind on the table (red ring); on "When" he is back at the table looking down at the empty spot; stamp GONE', draw(lt, d, t) {
      if (lt < lv + 0.5) { seat({ head: [10, -10, 0] }); cam.position.copy(lerpV(V3(1.2, 1.55, -2.0), V3(1.0, 1.5, -1.75), eio(clamp(lt / 1.2)))); cam.lookAt(0.0, 1.05, 0.4); R(V3(0, 1.1, 0.5), { aperture: 0.004 }); pill('TOM\'S PHONE…', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 62); }
      else if (lt < wh - 0.1) { const q = lt - lv - 0.5, z = 1.0 + q * 0.75; tom.group.position.set(0.15, 0, z); tom.group.rotation.set(0, 0, 0); walkPose(tom, q * 5.5); cam.position.set(0.7, 1.55, 4.6); cam.lookAt(0, 0.95, 0); R(V3(0, 0.9, 0), { aperture: 0.0015 });
        const p = screen(V3(0.13, 0.77, -0.08), cam); ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 9; ctx.globalAlpha = clamp(q * 3); ctx.beginPath(); ctx.ellipse(p[0], p[1], 70, 46, 0, 0, 7); ctx.stroke(); ctx.restore(); pill('…LEFT ON THE TABLE', 540, 340, 1, '#FFFFFF', DARK, 60); }
      else { standAt(); tom.group.position.set(0.66, 0, 0.18); tom.group.rotation.set(0, -Math.PI / 2, 0); PH.group.visible = false; cam.position.copy(lerpV(V3(2.5, 1.8, -1.6), V3(2.25, 1.72, -1.4), eio(clamp((lt - wh) / (d - wh))))); cam.lookAt(0.05, 1.15, 0.3); R(V3(0.05, 1.0, 0.4), { aperture: 0.004 }); PH.group.visible = true; stamp('GONE', 540, 620, seg(lt, gn - 0.15, gn + 0.15), 120); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + lv + 0.5, 'whoosh', { gain: 0.35 }); cue(st + wh - 0.1, 'whoosh', { gain: 0.35 }); cue(st + gn - 0.1, 'pop', { gain: 0.45 }); }

  // 2 · But Find My was off. So he can't see it, lock it, or wipe it.
  { const st = cut(2), of = Wd('off', 2) - st, se = Wd('see', 2) - st, lk = Wd('lock', 2) - st, wp = Wd('wipe', 2) - st;
    add({ id: 'S03', at: st, note: 'café blurred, Tom standing; his phone settings show Find My iPhone OFF (red); then three red-cross rows on their words: SEE IT ON A MAP, LOCK IT, WIPE IT', draw(lt, d, t) {
      blurCafe(t); if (lt < se - 0.3) { phone2d(540, 930, 1.0, (g, w, h) => findMy(g, w, h, 0)); pill('FIND MY: OFF', 540, 360, eob(seg(lt, of - 0.2, of + 0.1)), '#FFFFFF', RED, 70); }
      else { pill('SO HE CAN\'T…', 540, 360, 1, '#FFFFFF', DARK, 64); checkRow('SEE IT ON A MAP', 600, seg(lt, se - 0.3, se)); checkRow('LOCK IT', 800, seg(lt, lk - 0.2, lk + 0.1)); checkRow('WIPE IT', 1000, seg(lt, wp - 0.2, wp + 0.1)); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + of, 'tock', { gain: 0.4 }); for (const x of [se - 0.3, lk - 0.2, wp - 0.2]) cue(st + x, 'pop', { gain: 0.4 }); }

  // 3 · The fix. On iPhone: Settings, tap your name, Find My, and turn on Find My iPhone.
  { const st = cut(3), fx = Wd('fix', 3) - st, sg = Wd('settings', 3) - st, nm = Wd('name', 3) - st, fm = Wd('find', 3) - st, tu = Wd('turn', 3) - st;
    add({ id: 'S04', at: st, note: 'café blurred; big iPhone: Settings (your name row glows, tapped) → Apple Account (Find My row glows, tapped) → Find My: the Find My iPhone switch slides green ON; pill names each step', draw(lt, d, t) {
      blurCafe(t + 3); const scr = lt < fm - 0.35 ? 0 : lt < tu - 0.3 ? 1 : 2;
      phone2d(540, 960, 1.04, (g, w, h) => { if (scr === 0) settings(g, w, h, seg(lt, nm - 0.3, nm), seg(lt, nm + 0.1, nm + 0.4)); else if (scr === 1) account(g, w, h, seg(lt, fm - 0.35, fm), seg(lt, fm + 0.05, fm + 0.35)); else findMy(g, w, h, seg(lt, tu + 0.3, tu + 0.9)); });
      pill(lt < sg - 0.2 ? 'THE FIX' : ['SETTINGS › YOUR NAME', 'TAP FIND MY', 'FIND MY iPHONE: ON'][scr], 540, 360, eob(seg(lt, fx - 0.1, fx + 0.2)), '#FFFFFF', GREEN, 56);
      if (scr === 2 && lt > tu + 1.0) stamp('ON ✓', 830, 1180, seg(lt, tu + 1.0, tu + 1.3), 80, GREEN, 0.08);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + nm + 0.1, 'tock', { gain: 0.35 }); cue(st + fm - 0.35, 'whoosh', { gain: 0.25 }); cue(st + fm + 0.05, 'tock', { gain: 0.35 }); cue(st + tu - 0.3, 'whoosh', { gain: 0.25 }); cue(st + tu + 0.6, 'sparkle', { gain: 0.4 }); }

  // 4 · On Android, it's called Find Hub. Check your phone is listed there.
  { const st = cut(4), hb = Wd('hub', 4) - st, ls = Wd('listed', 4) - st;
    add({ id: 'S05', at: st, note: 'café blurred; big Android phone: Find Hub map with a blue dot, the card "Tom\'s phone · Found now" gets a green ring + tick on "listed"; then three buttons pop: Play sound, Mark as lost, Factory reset; pill ANDROID: FIND HUB', draw(lt, d, t) {
      blurCafe(t + 6); phone2d(540, 960, 1.04, (g, w, h) => hub(g, w, h, seg(lt, ls - 0.3, ls), seg(lt, ls + 0.3, d - 0.2)));
      pill(lt < hb - 0.2 ? 'ANDROID' : 'ANDROID: FIND HUB', 540, 360, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', GREEN, 60);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + hb, 'tock', { gain: 0.35 }); cue(st + ls - 0.2, 'sparkle', { gain: 0.4 }); }

  // 5 · Comment FIND
  { const st = cut(5), ky = Wd('find', 5) - st;
    add({ id: 'S06', at: st, note: 'café blurred; COMMENT FIND card ("I\'ll DM you the steps")', draw(lt, d, t) { blurCafe(t + 9); commentCard('FIND', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the steps"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.2 + i * 0.07, 'tock', { gain: 0.25 }); }

  // 6 · That's Day seventeen. Tomorrow: block dangerous websites for the whole house. Follow for more.
  { const st = cut(6), dy = Wd('day', 6) - st, tm = Wd('tomorrow', 6) - st, fo = Wd('follow', 6) - st;
    add({ id: 'S07', at: st, note: 'Tom walks out of the café towards us, phone safe in his hand; pills DAY 17 ✓ DONE, then TOMORROW: BLOCK DANGEROUS WEBSITES, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      PH.group.visible = false; HP.group.visible = true; const z = 0.6 + lt * 0.42; tom.group.position.set(0.1, 0, z); tom.group.rotation.set(0, 0, 0); walkPose(tom, lt * 5, { shR: [38, 0, -6], elR: 88, head: [8, 0, 0] });
      cam.position.set(0.5, 1.55, 5.2 + lt * 0.1); cam.lookAt(0, 1.3, 0); R(V3(0.1, 1.3, z), { aperture: 0.0015 }); HP.group.visible = false; PH.group.visible = true;
      if (lt < tm - 0.15) pill('DAY 17 ✓ DONE', 540, 360, eob(seg(lt, dy - 0.15, dy + 0.15)), '#FFFFFF', GREEN, 70);
      else if (lt < fo - 0.1) { pill('TOMORROW:', 540, 340, eob(seg(lt, tm - 0.15, tm + 0.15)), INK, YEL, 60); pill('BLOCK DANGEROUS WEBSITES', 540, 460, eob(seg(lt, tm + 0.2, tm + 0.5)), '#FFFFFF', DARK, 52); }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy, 'sparkle', { gain: 0.4 }); cue(st + tm, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
