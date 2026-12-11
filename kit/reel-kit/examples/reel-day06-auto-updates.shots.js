// DAY 6/30 · LET YOUR PHONE UPDATE ITSELF : SecureWithVikash, Deep Dive 3D (bright kitchen).
// Series reel opens as a scam moment ("Would you tap Later?"); the DAY 6/30 pill appears from 3 s.
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Le, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, titleCard, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
const SERIES = 'DAY 6/30 · SECURE YOURSELF';
const IOSG = '#34C759', BLUE = '#0A84FF';

function hookCard(l1, l2, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 4); const s = lerp(0.9, 1, eob(clamp(k * 2))); ctx.translate(540, 370); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(12,14,20,0.86)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-460, -130, 920, 260, 48); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 0, -48, 84, '#FFFFFF', 900, 'center'); T(ctx, l2, 0, 52, 84, YEL, 900, 'center'); ctx.restore();
}

// ── phone screens (360 x 740) ──
/** lock screen with the update pop-up; tap = thumb on "Later" (0-1); n = how many times skipped (badge) */
function popup(g, w, h, tap = 0, n = 0) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6A8FD8'); gr.addColorStop(1, '#B9D3F2'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  T(g, '21:14', w / 2, 90, 54, '#FFF', 800, 'center');
  g.fillStyle = 'rgba(255,255,255,0.97)'; g.beginPath(); g.roundRect(24, 220, w - 48, 300, 26); g.fill();
  T(g, 'Software Update', w / 2, 262, 22, INK, 900, 'center'); T(g, 'A security update is', w / 2, 302, 17, '#5B6577', 700, 'center'); T(g, 'ready to install.', w / 2, 326, 17, '#5B6577', 700, 'center');
  g.fillStyle = BLUE; g.beginPath(); g.roundRect(44, 360, w - 88, 56, 28); g.fill(); T(g, 'Install Now', w / 2, 389, 20, '#FFF', 900, 'center');
  g.fillStyle = tap > 0 ? '#FFE08A' : '#EEF1F6'; g.beginPath(); g.roundRect(44, 430, w - 88, 56, 28); g.fill(); T(g, 'Later', w / 2, 459, 20, INK, 900, 'center');
  if (tap > 0 && tap < 1) { g.fillStyle = 'rgba(0,0,0,0.22)'; g.beginPath(); g.arc(w / 2, 459, 38 * tap, 0, 7); g.fill(); }
  if (n > 0) { g.fillStyle = RED; g.beginPath(); g.roundRect(w / 2 - 110, 560, 220, 56, 28); g.fill(); T(g, `Skipped ${n}×`, w / 2, 589, 24, '#FFF', 900, 'center'); }
}
/** iPhone settings walk: step 0 Settings, 1 General, 2 Software Update, 3 Automatic Updates (toggles on with on 0-1) */
function ios(g, w, h, step, on) {
  g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, h); const hd = ['Settings', 'General', 'Software Update', 'Automatic Updates'][step];
  T(g, hd, 24, 92, step === 3 ? 24 : 30, INK, 900);
  const rows = [['Wi-Fi', 'Bluetooth', 'General', 'Battery'], ['About', 'Software Update', 'Storage', 'AirDrop'], ['Automatic Updates', 'Beta Updates', '', ''], ['Automatically Install', 'Security Responses', '& System Files', '']][step];
  const hi = [2, 1, 0, 0][step];
  rows.forEach((r, i) => { if (!r) return; const y = 170 + i * 80; g.fillStyle = i === hi && step < 3 ? '#FFF4C2' : '#FFFFFF'; g.beginPath(); g.roundRect(14, y - 32, w - 28, 66, 14); g.fill(); T(g, r, 32, y, 19, INK, i === hi ? 900 : 700);
    if (step < 3) T(g, '›', w - 34, y, 28, '#9AA3B2', 700, 'right'); });
  if (step === 3) { const y = 170; g.fillStyle = on > 0.5 ? IOSG : '#D1D5DB'; g.beginPath(); g.roundRect(w - 100, y - 18, 64, 36, 18); g.fill(); g.fillStyle = '#FFF'; g.beginPath(); g.arc(lerp(w - 82, w - 54, eio(on)), y, 15, 0, 7); g.fill();
    T(g, 'Installs overnight while', 24, 450, 16, '#5B6577', 700); T(g, 'charging on Wi-Fi.', 24, 474, 16, '#5B6577', 700); }
}
/** overnight: dark lock screen, charging, Wi-Fi, progress bar p (0-1) */
function night(g, w, h, p) {
  g.fillStyle = '#121828'; g.fillRect(0, 0, w, h); T(g, '02:00', w / 2, 120, 58, '#E8ECF4', 800, 'center'); T(g, '☾', w / 2, 190, 40, '#FFD43B', 700, 'center');
  T(g, '⚡ Charging', w / 2 - 70, 260, 18, IOSG, 800, 'center'); T(g, '📶 Wi-Fi', w / 2 + 80, 260, 18, '#8FC3FF', 800, 'center');
  T(g, 'Installing update…', w / 2, 360, 22, '#FFFFFF', 800, 'center'); g.fillStyle = '#2A3346'; g.beginPath(); g.roundRect(50, 400, w - 100, 18, 9); g.fill(); g.fillStyle = IOSG; g.beginPath(); g.roundRect(50, 400, (w - 100) * p, 18, 9); g.fill();
  if (p > 0.95) { T(g, '✓ Up to date', w / 2, 470, 24, IOSG, 900, 'center'); }
}
/** Play Store walk: step 0 store + profile picture, 1 menu (Settings), 2 Settings (Network preferences), 3 Auto-update apps choices */
function play(g, w, h, step, pick) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h);
  if (step === 0) { g.fillStyle = '#F1F3F4'; g.beginPath(); g.roundRect(16, 60, w - 90, 48, 24); g.fill(); T(g, 'Search apps & games', 40, 84, 16, '#5F6368', 700);
    g.fillStyle = '#E8A23A'; g.beginPath(); g.arc(w - 40, 84, 24, 0, 7); g.fill(); T(g, 'P', w - 40, 85, 22, '#FFF', 900, 'center');
    g.strokeStyle = RED; g.lineWidth = 5; g.beginPath(); g.arc(w - 40, 84, 32, 0, 7); g.stroke();
    T(g, 'Google Play', 24, 160, 26, INK, 900); for (let i = 0; i < 3; i++) { g.fillStyle = ['#4285F4', '#34A853', '#FBBC05'][i]; g.beginPath(); g.roundRect(24 + i * 110, 200, 90, 90, 20); g.fill(); } return; }
  const hd = ['', 'Your account', 'Settings', 'Auto-update apps'][step]; T(g, hd, 24, 90, 26, INK, 900);
  const rows = step === 1 ? ['Manage apps & device', 'Payments', 'Play Protect', 'Settings'] : step === 2 ? ['General', 'Network preferences', 'Family', 'About'] : ['Over any network', 'Over Wi-Fi only', "Don't auto-update apps"];
  const hi = [0, 3, 1, 1][step];
  rows.forEach((r, i) => { const y = 170 + i * 82; g.fillStyle = i === hi && step < 3 ? '#FFF4C2' : '#F8F9FA'; g.beginPath(); g.roundRect(14, y - 32, w - 28, 66, 14); g.fill(); T(g, r, step === 3 ? 70 : 32, y, 18, INK, i === hi ? 900 : 700);
    if (step === 3) { g.strokeStyle = '#1A73E8'; g.lineWidth = 3; g.beginPath(); g.arc(42, y, 13, 0, 7); g.stroke(); if (i === 1 && pick > 0) { g.fillStyle = '#1A73E8'; g.beginPath(); g.arc(42, y, 8 * pick, 0, 7); g.fill(); } } });
}
/** x-ray phone: cyan glass outline with a red security hole; crim 0-1 = the red threat creeping in; fix 0-1 = green patch */
function xrayPhone(cx, cy, s, t, crim, fix = 0) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(10,40,60,0.55)'; ctx.strokeStyle = '#4FD1E8'; ctx.lineWidth = 8; ctx.shadowColor = '#4FD1E8'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-200, -390, 400, 780, 56); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(79,209,232,0.35)'; ctx.lineWidth = 2; for (let y = -340; y < 360; y += 60) { ctx.beginPath(); ctx.moveTo(-170, y); ctx.lineTo(170, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(79,209,232,0.6)'; ctx.lineWidth = 4; ctx.strokeRect(-110, -200, 220, 140); ctx.strokeRect(-110, 0, 100, 100); ctx.strokeRect(20, 0, 90, 100);
  const hx = 120, hy = 180; const pulse = 1 + 0.1 * Math.sin(t * 8);
  if (fix < 1) { ctx.fillStyle = `rgba(255,40,60,${0.9 * (1 - fix)})`; ctx.shadowColor = '#FF2030'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.arc(hx, hy, 40 * pulse, 0, 7); ctx.fill(); ctx.shadowBlur = 0; }
  if (fix > 0) { ctx.fillStyle = `rgba(46,158,91,${fix})`; ctx.beginPath(); ctx.roundRect(hx - 55, hy - 55, 110, 110, 20); ctx.fill(); T(ctx, '✓', hx, hy + 4, 70, '#FFF', 900, 'center'); }
  if (crim > 0) { const k = eio(clamp(crim)); const x = lerp(420, hx + 30, k), y = lerp(420, hy + 20, k); ctx.fillStyle = '#B8283A'; ctx.beginPath(); ctx.arc(x, y - 60, 34, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(x - 44, y - 26, 88, 110, 30); ctx.fill(); ctx.fillStyle = '#FFF'; ctx.fillRect(x - 18, y - 66, 10, 8); ctx.fillRect(x + 8, y - 66, 10, 8); }
  ctx.restore();
}


/** two-line white card; each line shrinks to fit 820 px */
function fitCard(l1, l2, k, c2 = RED, y0 = 640) {
  if (k <= 0) return; ctx.save(); const y = lerp(y0 + 80, y0, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3);
  ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(90, y - 190, 900, 380, 46); ctx.fill(); ctx.shadowBlur = 0;
  const fit = (txt, max) => { let sz = max; ctx.font = `900 ${sz}px Inter`; while (ctx.measureText(txt).width > 820 && sz > 30) { sz -= 2; ctx.font = `900 ${sz}px Inter`; } return sz; };
  T(ctx, l1, 540, y - 75, fit(l1, 72), INK, 900, 'center'); T(ctx, l2, 540, y + 60, fit(l2, 84), c2, 900, 'center'); ctx.restore();
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill(SERIES); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const K = SETS.kitchen(E);
  const priya = new Human({ skin: '#B67A56', shirt: '#E0A43A', pants: '#2B3550', hair: '#1E1410', iris: '#3A2A1A' }); K.scene.add(priya.group);
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); priya.arm.R.el.add(ph.group);
  const hold = (o = {}) => { priya.group.position.set(0.25, 0, -0.85); priya.group.rotation.set(0, 0, 0); priya.pose({ shR: [38, -32, 8], elR: 98, head: [30, -12, 0], spine: [6, -4, 0], ...o }); };
  const kit = (focus, x = {}) => { E.render(K.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.1, 0));
  const kBlur = (t, o = {}, x = {}) => { hold(o); const a = 0.75 - t * 0.055, r = 2.3 - 0.25 * Math.sin(t * 0.7); cam.position.set(0.25 + Math.sin(a) * r, 1.5 + 0.12 * Math.sin(t * 0.5), -0.85 + Math.cos(a) * r); cam.lookAt(0.25, 1.2, -0.85); kit(6, { aperture: 0.01, maxblur: 0.016, ...x }); };
  const kMed = (lt, d, o = {}) => { hold(o); const F = V3(0.25, 1.35, -0.85); cam.position.copy(lerpV(V3(1.3, 1.6, 2.3), V3(1.0, 1.55, 1.75), eio(lt / d))); cam.lookAt(F.x, F.y - 0.1, F.z); kit(cam.position.distanceTo(F)); };
  const kFace = (lt, d, o = {}, near = 0) => { hold(o); const Hh = headW(priya); cam.position.copy(lerpV(V3(1.0, 1.42, 0.75), V3(0.85, 1.4, 0.45 - near), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.18, Hh.z); kit(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const scr = (fn) => ph.draw(fn);

  // 0 · HOOK: frame 1 = WOULD YOU TAP LATER? over the update pop-up; thumb taps Later on "Later"
  { const st = cut(0), lt0 = Wd('later', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: hook card WOULD YOU / TAP "LATER"? over a big phone with the Software Update pop-up (Install Now / Later); the thumb taps Later on "Later"', draw(lt, d, t) {
      scr((g, w, h) => popup(g, w, h)); kBlur(t + 5); phone2d(540, lerp(1010, 990, lt / d), 0.95, (g, w, h) => popup(g, w, h, seg(lt, lt0 - 0.05, lt0 + 0.3))); hookCard('WOULD YOU', 'TAP "LATER"?', 1);
    } });
    cue(st, 'pop', { gain: 0.6 }); cue(st + lt0, 'tock', { gain: 0.7 }); }

  // 1 · Priya does, for three weeks (she taps Later again and again; day counter 1 → 21)
  { const st = cut(1), wk = Wd('weeks', 1) - st;
    add({ id: 'S02', at: st, note: 'Priya in the kitchen with her phone (medium push-in); inset phone: the pop-up with a red "Skipped N×" badge counting up; pill DAY 1 → DAY 21 counter; pill 3 WEEKS OF "LATER" on "weeks"', draw(lt, d, t) {
      const n = Math.max(1, Math.round(lerp(1, 21, eio(seg(lt, 0.2, d - 0.2))))); scr((g, w, h) => popup(g, w, h, 0, n));
      kMed(lt, d, { head: [30 + 2 * Math.sin(lt * 3), -12, 0] }); phone2d(780, 1000, 0.6, (g, w, h) => popup(g, w, h, (lt * 2.5) % 1, n));
      pill(`DAY ${n}: "LATER"`, 540, 330, eob(seg(lt, 0.05, 0.3)), '#FFFFFF'); pill('3 WEEKS WITHOUT THE UPDATE', 540, 410, eob(seg(lt, wk - 0.2, wk + 0.1)), '#FF8A8A', 'rgba(12,14,20,0.85)', 46);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 5; i++) cue(st + 0.3 + i * 0.35, 'tock', { gain: 0.3 }); }

  // 2 · But updates fix security holes, and criminals go after phones that skip them. (x-ray phone, red hole, criminal creeps in)
  { const st = cut(2), ho = Wd('holes', 2) - st, cr = Wd('criminals', 2) - st, sk = Wd('skip', 2) - st;
    add({ id: 'S03', at: st, note: 'blurred kitchen; the phone turns into cyan x-ray glass, a red glowing SECURITY HOLE on "holes"; a red figure creeps toward the hole from "criminals"; pill CRIMINALS LOOK FOR PHONES THAT SKIP UPDATES on "skip"', draw(lt, d, t) {
      kBlur(t + 2, {}, { exposure: 0.8 }); xrayPhone(540, 900, 0.95, t, seg(lt, cr, sk + 0.4));
      pill('SECURITY HOLE', 540, 330, eob(seg(lt, ho - 0.2, ho + 0.1)), '#FF8A8A'); pill('UPDATES FIX THESE', 540, 410, eob(seg(lt, ho, ho + 0.3)), '#7CE0A3', 'rgba(12,14,20,0.85)', 48);
      pill('CRIMINALS GO AFTER PHONES', 540, 1260, eob(seg(lt, cr - 0.1, cr + 0.2)), '#FFFFFF', 'rgba(12,14,20,0.85)', 46); pill('THAT SKIP UPDATES', 540, 1335, eob(seg(lt, sk - 0.2, sk + 0.1)), '#FF8A8A', 'rgba(12,14,20,0.85)', 46);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ho, 'pop', { gain: 0.5 }); cue(st + sk, 'tock', { gain: 0.5 }); }

  // 3 · Day six: let your phone update itself. (the hole is patched green, title card)
  { const st = cut(3), up = Wd('update', 3) - st;
    add({ id: 'S04', at: st, note: 'Priya close, calm; title card DAY 6: LET YOUR PHONE UPDATE ITSELF; on "update" a green patch closes the red hole (small x-ray phone, lower right)', draw(lt, d, t) {
      kFace(lt, d, { head: [24, -10, 0] }); fitCard('DAY 6: LET YOUR', 'PHONE UPDATE ITSELF', seg(lt, 0.05, 0.4), GREEN, 1020);
      xrayPhone(860, 560, 0.36, t, 0, seg(lt, up - 0.1, up + 0.4));
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + up, 'sparkle', { gain: 0.5 }); }

  // 4 · iPhone: Settings, General, Software Update, Automatic Updates. Switch it on.
  { const st = cut(4), w1 = Wd('general', 4) - st, w2 = Wd('software', 4) - st, w3 = Wd('automatic', 4) - st, on = Wd('on', 4) - st;
    add({ id: 'S05', at: st, note: 'blurred kitchen; big phone walks the iPhone path on each spoken word: Settings → General → Software Update → Automatic Updates; the switch turns green on "on"; breadcrumb pills', draw(lt, d, t) {
      kBlur(t + 3); const step = lt < w1 - 0.1 ? 0 : lt < w2 - 0.1 ? 1 : lt < w3 - 0.1 ? 2 : 3;
      phone2d(540, 900, 1.08, (g, w, h) => ios(g, w, h, step, seg(lt, on - 0.1, on + 0.25)));
      pill('iPHONE', 540, 300, eob(seg(lt, 0.0, 0.3)), '#FFFFFF', 'rgba(12,14,20,0.85)', 52);
      pill(['Settings', 'Settings › General', 'General › Software Update', 'Software Update › Automatic'][step], 540, 375, 1, '#FFD43B', 'rgba(12,14,20,0.85)', 40);
      checkRow('AUTOMATIC UPDATES: ON', 1250, seg(lt, on, on + 0.3), true, 48);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + w1, 'tock', { gain: 0.4 }); cue(st + w2, 'tock', { gain: 0.4 }); cue(st + w3, 'tock', { gain: 0.4 }); cue(st + on, 'pop', { gain: 0.6 }); }

  // 5 · It installs overnight, while it charges on Wi-Fi. (night-time kitchen, phone on charge)
  { const st = cut(5), ov = Wd('overnight', 5) - st;
    add({ id: 'S06', at: st, note: 'the kitchen at night (darker but clear), Priya gone to bed; big phone on charge: 02:00, charging + Wi-Fi, "Installing update…" bar fills, "✓ Up to date"; pills OVERNIGHT / CHARGING + WI-FI', draw(lt, d, t) {
      priya.group.visible = false; scr((g, w, h) => night(g, w, h, seg(lt, 0.3, d - 0.3)));
      const a = 0.6 - lt * 0.03; cam.position.set(0.25 + Math.sin(a) * 2.0, 1.45, -0.85 + Math.cos(a) * 2.0); cam.lookAt(0.25, 1.1, -0.85); kit(5, { exposure: 0.55, aperture: 0.01, maxblur: 0.016, warm: 0 }); priya.group.visible = true;
      phone2d(540, 880, 1.0, (g, w, h) => night(g, w, h, seg(lt, 0.3, d - 0.3)));
      pill('☾ OVERNIGHT', 540, 300, eob(seg(lt, ov - 0.2, ov + 0.1)), '#FFD43B'); pill('⚡ WHILE CHARGING ON WI-FI', 540, 380, eob(seg(lt, ov + 0.6, ov + 0.9)), '#7CE0A3', 'rgba(12,14,20,0.85)', 44);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(Le(5) - 0.2, 'sparkle', { gain: 0.5 }); }

  // 6 · Android: Play Store, your picture, Settings, Network preferences, Auto-update apps.
  { const st = cut(6), w1 = Wd('picture', 6) - st, w2 = Wd('settings', 6) - st, w3 = Wd('network', 6) - st, w4 = Wd('auto', 6) - st;
    add({ id: 'S07', at: st, note: 'morning kitchen, blurred; big phone walks the Play Store path on the words: profile picture circled → Settings → Network preferences → Auto-update apps → "Over Wi-Fi only" picked', draw(lt, d, t) {
      kBlur(t + 7); const step = lt < w2 - 0.1 ? 0 : lt < w3 - 0.1 ? 1 : lt < w4 - 0.1 ? 2 : 3;
      phone2d(540, 900, 1.08, (g, w, h) => play(g, w, h, step, seg(lt, w4 + 0.4, w4 + 0.7)));
      pill('ANDROID APPS', 540, 300, eob(seg(lt, 0.0, 0.3)), '#FFFFFF', 'rgba(12,14,20,0.85)', 52);
      pill(['Play Store › your picture', 'Your picture › Settings', 'Settings › Network preferences', 'Auto-update apps'][step], 540, 375, eob(seg(lt, w1 - 0.3, w1)), '#FFD43B', 'rgba(12,14,20,0.85)', 40);
      checkRow('APPS UPDATE THEMSELVES', 1250, seg(lt, w4 + 0.5, w4 + 0.8), true, 48);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + w1, 'tock', { gain: 0.4 }); cue(st + w2, 'tock', { gain: 0.4 }); cue(st + w3, 'tock', { gain: 0.4 }); cue(st + w4 + 0.5, 'pop', { gain: 0.6 }); }

  // 7 · Comment UPDATE (+ send prompt)
  { const st = cut(7), ky = Wd('update', 7) - st;
    add({ id: 'S08', at: st, note: 'blurred kitchen; COMMENT UPDATE card; pill SEND TO SOMEONE WHO ALWAYS TAPS LATER', draw(lt, d, t) {
      kBlur(t + 6); commentCard('UPDATE', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the steps");
      pill('↗ SEND TO SOMEONE WHO ALWAYS TAPS LATER', 540, 1190, eob(seg(lt, 0.8, 1.1)), '#FFD43B', 'rgba(12,14,20,0.8)', 38);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 5; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 8 · Tomorrow, Day seven: stop WhatsApp takeovers. Follow so you don't miss it.
  { const st = cut(8), fo = Wd('follow', 8) - st;
    add({ id: 'S09', at: st, note: 'wide kitchen pull-back, Priya relaxed; card TOMORROW: DAY 7 / STOP WHATSAPP TAKEOVERS; on "Follow" FOLLOW @SecureWithVikash', draw(lt, d, t) {
      scr((g, w, h) => ios(g, w, h, 3, 1)); hold({ shR: [12, -10, 8], elR: 40, head: [8, 0, 0] });
      cam.position.copy(lerpV(V3(1.4, 1.7, 2.4), V3(1.7, 1.95, 3.2), eio(lt / d))); cam.lookAt(0.25, 1.1, -0.85); kit(3.4, { aperture: 0.0015 });
      if (lt < fo - 0.1) fitCard('TOMORROW, DAY 7:', 'STOP WHATSAPP TAKEOVERS', seg(lt, 0.05, 0.4), RED, 640);
      else { pill('FOLLOW', 540, 600, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 740, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
