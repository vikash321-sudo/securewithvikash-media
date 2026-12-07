// DAY 2/30 · RUN A PASSWORD CHECK (Google Password Checkup / Apple Passwords › Security) : SecureWithVikash, Deep Dive 3D (bright study room).
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Le, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, titleCard, stamp, RED, GREEN, INK } from './core/ui2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
const SERIES = 'DAY 2/30 · SECURE YOURSELF';

// ── laptop screens (880 x 560) ──
const bar = (g, w, title, col = '#F1F3F7') => { g.fillStyle = col; g.fillRect(0, 0, w, 64); T(g, title, 28, 33, 28, INK, 800); };
function inbox(g, w, h, rows, hi = -1) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); bar(g, w, 'Inbox · you@email.com');
  rows.forEach(([from, subj, k], i) => { if (!(k > 0)) return; const y = 80 + i * 92 + (1 - eo(clamp(k))) * -40; g.save(); g.globalAlpha = clamp(k * 2);
    if (i === hi || hi === 9) { g.fillStyle = '#FFE8EA'; g.fillRect(0, y, w, 86); } g.fillStyle = ['#3E7CC9', '#F2B233', '#E87A8C', '#5E9A50', '#8E5EA2'][i % 5]; g.beginPath(); g.arc(50, y + 43, 26, 0, 7); g.fill();
    T(g, from, 96, y + 28, 28, INK, 800); T(g, subj, 96, y + 62, 26, '#4A5468', 600); g.restore(); g.fillStyle = '#E4E7EE'; g.fillRect(0, y + 88, w, 2); });
}
function login(g, w, h, site, click) {
  g.fillStyle = '#EEF3FA'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(180, 40, 520, 480, 24); g.fill();
  T(g, site, 440, 105, 40, INK, 900, 'center'); T(g, 'Sign in', 440, 155, 28, '#5B6577', 600, 'center');
  for (const [y, t] of [[210, 'Email'], [300, 'Password']]) { g.strokeStyle = '#C3CBD8'; g.lineWidth = 3; g.beginPath(); g.roundRect(230, y, 420, 64, 12); g.stroke(); T(g, t, 252, y + 33, 26, '#8A93A6', 600); }
  if (click > 0) { g.fillStyle = '#FFE08A'; g.beginPath(); g.roundRect(300, 395, 280, 52, 10); g.fill(); }
  T(g, 'Forgot password?', 440, 421, 30, '#2F6FB5', 800, 'center');
  const cx = lerp(640, 470, eo(clamp(click * 1.5))), cy = lerp(500, 432, eo(clamp(click * 1.5))); g.fillStyle = '#111'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx, cy + 44); g.lineTo(cx + 12, cy + 33); g.lineTo(cx + 30, cy + 40); g.closePath(); g.fill();
}
const RESETS = [['MyBank', 'Reset your password'], ['ShopNow', 'Reset your password'], ['Socials', 'Reset your password'], ['Photos Cloud', 'Reset your password'], ['Work email', 'Reset your password']];
function leak(g, w, h, t) {
  g.fillStyle = '#0E1420'; g.fillRect(0, 0, w, h); bar(g, w, '', '#1C2638');
  T(g, 'leaked_logins.txt', 28, 33, 28, '#CFE0F5', 800);
  const off = (t * 90) % 46; for (let i = 0; i < 12; i++) { const y = 100 + i * 46 - off; if (y < 80) continue; const me = i === 6; const u = me ? 'tom@email.com  :  Liverpool1' : `${'abcdefghijklmnop'[(i * 5) % 16]}***${i}@mail.com  :  ${['sunshine1', 'Password!', 'qwerty12', 'liverpool9', 'dragon77'][i % 5]}`;
    if (me) { g.fillStyle = 'rgba(214,40,57,0.45)'; g.fillRect(0, y - 22, w, 44); } T(g, u, 36, y, 28, me ? '#FFFFFF' : '#5CF29B', 700); }
}
function googleSec(g, w, h, step, on) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); bar(g, w, 'Google Account');
  ['Home', 'Personal info', 'Data & privacy', 'Security', 'People & sharing'].forEach((n, i) => { const y = 110 + i * 70, hl = i === 3 && step > 0;
    if (hl) { g.fillStyle = '#D6E6FA'; g.beginPath(); g.roundRect(14, y - 28, 250, 56, 28); g.fill(); } T(g, n, 40, y, 27, hl ? '#1A56B0' : INK, hl ? 900 : 600); });
  g.fillStyle = '#E4E7EE'; g.fillRect(280, 64, 2, h);
  if (step > 0) { T(g, 'How you sign in to Google', 310, 110, 30, INK, 800);
    g.fillStyle = step > 1 ? '#FFF4D6' : '#F6F7FA'; g.beginPath(); g.roundRect(300, 150, 560, 110, 16); g.fill();
    T(g, '2-Step Verification', 326, 190, 30, INK, 800); T(g, on > 0.5 ? 'On' : 'Off', 326, 230, 26, on > 0.5 ? GREEN : RED, 800);
    if (step > 1) { g.fillStyle = on > 0.5 ? GREEN : '#1A73E8'; g.beginPath(); g.roundRect(320, 300, 520, 80, 40); g.fill(); T(g, on > 0.5 ? '✓ 2-Step Verification is on' : 'Turn on 2-Step Verification', 580, 342, 27, '#FFFFFF', 800, 'center'); } }
}
function msSec(g, w, h, on) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); bar(g, w, 'Microsoft account');
  ['Home', 'Your info', 'Privacy', 'Security', 'Payment'].forEach((n, i) => { const x = 40 + i * 166, hl = i === 3; if (hl) { g.fillStyle = '#0F6CBD'; g.fillRect(x - 8, 128, 140, 6); } T(g, n, x, 104, 27, hl ? '#0F6CBD' : INK, hl ? 900 : 600); });
  g.fillStyle = '#F6F7FA'; g.beginPath(); g.roundRect(60, 190, 760, 150, 18); g.fill(); T(g, 'Two-step verification', 96, 240, 34, INK, 800);
  T(g, on > 0.5 ? 'On' : 'Off', 96, 290, 30, on > 0.5 ? GREEN : RED, 900);
  g.fillStyle = on > 0.5 ? GREEN : '#C9CED8'; g.beginPath(); g.roundRect(680, 240, 100, 54, 27); g.fill(); g.fillStyle = '#FFF'; g.beginPath(); g.arc(lerp(707, 753, on), 267, 21, 0, 7); g.fill();
}
function scammerLogin(g, w, h, k, blocked) {
  g.fillStyle = '#EEF3FA'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(180, 40, 520, 480, 24); g.fill();
  T(g, 'Sign in', 440, 100, 38, INK, 900, 'center'); T(g, 'you@email.com', 440, 175, 30, INK, 700, 'center');
  const pw = '••••••••••'.slice(0, Math.ceil(10 * clamp(k * 2))); g.strokeStyle = '#C3CBD8'; g.lineWidth = 3; g.beginPath(); g.roundRect(230, 215, 420, 64, 12); g.stroke(); T(g, pw, 252, 249, 30, INK, 800);
  if (k > 0.55) T(g, '✓ Password correct', 440, 320, 28, GREEN, 800, 'center');
  if (k > 0.75) { g.fillStyle = blocked ? '#FDE3E6' : '#FFF4D6'; g.beginPath(); g.roundRect(220, 360, 440, 120, 16); g.fill(); T(g, blocked ? '✗ Sign-in blocked' : 'Check your phone...', 440, 420, 32, blocked ? RED : '#9A6A00', 900, 'center'); }
}
// phone screen: "Is it you trying to sign in?" with a big No
function promptScreen(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, 'Is it you trying', w / 2, 200, 30, INK, 900, 'center'); T(g, 'to sign in?', w / 2, 240, 30, INK, 900, 'center');
  T(g, 'Somewhere new · just now', w / 2, 290, 20, '#5B6577', 600, 'center');
  g.fillStyle = k > 0.5 ? RED : '#F1F3F7'; g.beginPath(); g.roundRect(40, 400, w - 80, 80, 40); g.fill(); T(g, "No, it's not me", w / 2, 441, 26, k > 0.5 ? '#FFF' : INK, 900, 'center');
  g.fillStyle = '#F1F3F7'; g.beginPath(); g.roundRect(40, 500, w - 80, 80, 40); g.fill(); T(g, 'Yes', w / 2, 541, 26, INK, 800, 'center');
}

// ── Day 2 screens ──
const SAVED = ['Amazon', 'Email', 'Netflix', 'MyBank', 'Instagram', 'ShopNow', 'Spotify', 'Council tax', 'Gym', 'Pizza app', 'eBay', 'Work VPN'];
function savedList(g, w, h, t, bad = 0) { // phone: scrolling saved passwords; bad>0 flags some rows red
  g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); T(g, 'Passwords', 26, 70, 34, INK, 900); T(g, `${Math.round(lerp(12, 64, clamp(t / 1.6)))} saved`, w - 26, 72, 20, '#5B6577', 800, 'right');
  const off = (t * 40) % 62; for (let i = 0; i < 11; i++) { const y = 120 + i * 62 - off, n = SAVED[(i + Math.floor(t * 40 / 62)) % SAVED.length], r = bad > 0 && [1, 3, 6].includes((i + Math.floor(t * 40 / 62)) % SAVED.length);
    if (y < 100 || y > h - 30) continue; g.fillStyle = r ? `rgba(214,40,57,${0.16 * clamp(bad * 2)})` : '#FFFFFF'; g.fillRect(14, y, w - 28, 56);
    g.fillStyle = ['#3E7CC9', '#F2B233', '#E87A8C', '#5E9A50', '#8E5EA2'][i % 5]; g.beginPath(); g.arc(44, y + 28, 16, 0, 7); g.fill(); T(g, n, 72, y + 22, 21, INK, 800); T(g, '••••••••', 72, y + 44, 16, '#8A93A6', 700);
    if (r && bad > 0.3) { g.fillStyle = RED; g.beginPath(); g.roundRect(w - 110, y + 14, 90, 28, 14); g.fill(); T(g, 'LEAKED', w - 65, y + 29, 15, '#FFF', 900, 'center'); } }
}
function gCheckup(g, w, h, step, res = 0) { // laptop: passwords.google.com
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); bar(g, w, 'passwords.google.com');
  T(g, 'Password Manager', 40, 115, 38, INK, 900);
  g.fillStyle = step > 0 ? '#D6E6FA' : '#F1F3F7'; g.beginPath(); g.roundRect(40, 160, 800, 110, 18); g.fill();
  T(g, 'Password Checkup', 70, 200, 32, step > 0 ? '#1A56B0' : INK, 900); T(g, 'Check your saved passwords', 70, 240, 24, '#5B6577', 600);
  if (step > 0) { const cx = lerp(700, 560, eo(clamp(step * 2))), cy = lerp(420, 220, eo(clamp(step * 2))); g.fillStyle = '#111'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx, cy + 44); g.lineTo(cx + 12, cy + 33); g.lineTo(cx + 30, cy + 40); g.closePath(); g.fill(); }
  if (res > 0) resultsRows(g, 40, 300, 800, res, 'Compromised');
}
function resultsRows(g, x, y, w, k, first = 'Leaked') {
  [[first, '3 passwords', RED], ['Reused', '7 passwords', '#C98A00'], ['Weak', '5 passwords', '#C98A00']].forEach(([n, c, col], i) => { const kk = clamp(k * 3 - i); if (kk <= 0) return; g.save(); g.globalAlpha = kk;
    g.fillStyle = i ? '#FFF6E0' : '#FDE3E6'; g.beginPath(); g.roundRect(x, y + i * 80, w, 68, 14); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(x + 34, y + i * 80 + 34, 16, 0, 7); g.fill(); T(g, '!', x + 34, y + i * 80 + 35, 20, '#FFF', 900, 'center');
    T(g, n, x + 64, y + i * 80 + 34, Math.min(30, w / 18), INK, 900); T(g, c, x + w - 24, y + i * 80 + 34, Math.min(26, w / 20), col, 800, 'right'); g.restore(); });
}
function applePw(g, w, h, tap, res = 0) { // phone: Passwords app home, tap Security
  g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, h); T(g, 'Passwords', 24, 90, 36, INK, 900);
  [['All', '#3E7CC9', '64'], ['Passkeys', '#5E9A50', '2'], ['Codes', '#8E5EA2', '5'], ['Wi-Fi', '#2F6FB5', '9'], ['Security', RED, '15']].forEach(([n, c, k], i) => { const x = 16 + (i % 2) * 168, y = 130 + Math.floor(i / 2) * 110, hl = i === 4 && tap > 0;
    g.fillStyle = hl ? '#FDE3E6' : '#FFFFFF'; g.beginPath(); g.roundRect(x, y, 160, 96, 16); g.fill(); if (hl) { g.strokeStyle = RED; g.lineWidth = 4; g.stroke(); }
    g.fillStyle = c; g.beginPath(); g.arc(x + 30, y + 30, 16, 0, 7); g.fill(); T(g, n, x + 14, y + 72, 20, INK, 800); T(g, k, x + 146, y + 30, 22, '#5B6577', 900, 'right'); });
  if (res > 0) { g.fillStyle = 'rgba(242,242,247,0.97)'; g.fillRect(0, 100, w, h); T(g, 'Security', 24, 150, 30, INK, 900); resultsRows(g, 16, 190, w - 32, res); }
  if (tap > 0 && res <= 0) { g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.arc(100, 400, 30 * tap, 0, 7); g.fill(); }
}
function changePw(g, w, h, k) {
  g.fillStyle = '#F4F7FB'; g.fillRect(0, 0, w, h); bar(g, w, 'Leaked passwords');
  [['Email', 0], ['MyBank', 0.33], ['ShopNow', 0.66]].forEach(([n, o], i) => { const y = 110 + i * 140, kk = clamp((k - o) * 3);
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(60, y, 760, 110, 18); g.fill(); T(g, n, 90, y + 36, 30, INK, 900);
    T(g, kk > 0.5 ? 'New, unique password ✓' : 'Leaked password', 90, y + 78, 26, kk > 0.5 ? GREEN : RED, 800);
    g.fillStyle = kk > 0.5 ? GREEN : '#E1E5EC'; g.beginPath(); g.roundRect(640, y + 30, 150, 50, 25); g.fill(); T(g, kk > 0.5 ? 'Done' : 'Change', 715, y + 56, 24, kk > 0.5 ? '#FFF' : INK, 800, 'center'); });
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); seriesPill(SERIES); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const R = CY.studyRoom(E); const LT = R.laptop;
  const amy = new Human({ skin: '#D9A07E', shirt: '#5E9A50', pants: '#2B3550', hair: '#7A4A22', iris: '#3A5A7A' }); amy.group.position.set(0.3, 0, -0.2); amy.group.rotation.y = Math.PI; R.scene.add(amy.group);
  const ph = CY.phone3d(); ph.group.rotation.x = -Math.PI / 2; ph.group.position.set(0.78, 0.785, -0.78); R.scene.add(ph.group);
  const seated = (h, o = {}) => { h.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, shL: [42, 0, 10], shR: [42, 0, 10], elL: 55, elR: 55, spine: [6, 0, 0], head: [8, 0, 0], ...o }); h.hips.position.y = 0.66; };
  const typing = (h, lt) => { const a = Math.sin(lt * 18) * 4; seated(h, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); };
  const inside = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.12, 0));
  const shoulder = (lt, d) => { cam.position.copy(lerpV(V3(0.95, 1.62, 0.25), V3(0.75, 1.48, -0.05), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); inside(1.4, { aperture: 0.002 }); };
  const face = (lt, d, h = amy) => { const Hh = headW(h); cam.position.copy(lerpV(V3(0.05, 1.15, -1.55), V3(0.2, 1.2, -1.3), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.06, Hh.z); return cam.position.distanceTo(Hh); };
  const card = (fn, k = 1) => { if (k <= 0) return; const sc = lerp(0.92, 1, eob(clamp(k))); ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(540, 770); ctx.scale(sc, sc);
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.fillStyle = '#1E2229'; ctx.beginPath(); ctx.roundRect(-505, -330, 1010, 660, 34); ctx.fill(); ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.roundRect(-480, -306, 960, 611, 14); ctx.clip(); ctx.translate(-480, -306); ctx.scale(960 / 880, 611 / 560); fn(ctx, 880, 560); ctx.restore(); };
  const scr = (lt, d, fn) => { LT.draw(fn); cam.position.copy(lerpV(V3(1.0, 1.6, 0.3), V3(0.72, 1.42, -0.1), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); inside(1.3, { aperture: 0.005, maxblur: 0.012 }); card(fn, seg(lt, 0, 0.25)); };
  const blurRoom = (lt) => { seated(amy); const a = lerp(0, 0.15, lt / 3); cam.position.set(1.9 - a, 1.55, 1.2 - a); cam.lookAt(-0.1, 0.95, -0.85); inside(5, { aperture: 0.012, maxblur: 0.016 }); };
  const phoneDesk = (lt, d) => { cam.position.copy(lerpV(V3(1.1, 1.5, -0.25), V3(1.0, 1.35, -0.45), eio(lt / d))); cam.lookAt(0.78, 0.8, -0.78); inside(0.45, { aperture: 0.004 }); };
  const MAIL = [['Mum', 'Sunday lunch?', 1], ['Delivery', 'Your parcel is on its way', 1], ['Work', 'Meeting moved to 3pm', 1]];

  // 0 · HOOK: phone on the desk, push in; it pops up big, saved passwords scroll, the count climbs to 64
  { const st = cut(0), dz = Wd('dozens', 0) - st;
    add({ id: 'S01', at: st, note: 'push-in on the phone on Amy\'s desk; phone2d: Passwords list scrolling, count climbs 12→64 on "dozens"', draw(lt, d) {
      typing(amy, lt); ph.draw((g, w, h) => savedList(g, w, h, lt)); LT.draw((g, w, h) => inbox(g, w, h, MAIL));
      if (lt < 0.7) phoneDesk(lt, 0.7); else { blurRoom(lt); phone2d(540, lerp(1100, 800, eo(seg(lt, 0.7, 1.0))), 1.0, (g, w, h) => savedList(g, w, h, lt)); }
      pill('DOZENS OF SAVED PASSWORDS', 540, 330, eob(seg(lt, dz - 0.1, dz + 0.2)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.7, 'whoosh', { gain: 0.4 }); cue(st + dz, 'pop', { gain: 0.5 }); }

  // 1 · some may have already leaked: rows flag red LEAKED
  { const st = cut(1), lk = Wd('leaked', 1) - st;
    add({ id: 'S02', at: st, note: 'same list, three rows turn red with LEAKED badges on "leaked"; stamp', draw(lt, d) {
      blurRoom(lt + 2); phone2d(540, 800, lerp(1.0, 1.06, eio(lt / d)), (g, w, h) => savedList(g, w, h, 1.6 + lt * 0.2, seg(lt, lk - 0.3, lk + 0.2)));
      stamp('LEAKED?', 540, 1240, seg(lt, lk - 0.05, lk + 0.2), 90);
    } });
    cue(st + lk, 'alarm', { dur: 0.6, gain: 0.25 }); cue(st + lk + 0.05, 'slam', { gain: 0.5 }); }

  // 2 · Google and Apple can check them all, free, about a minute
  { const st = cut(2), gg = Wd('google', 2) - st, ap = Wd('apple', 2) - st, fr = Wd('free', 2) - st, mn = Wd('minute', 2) - st;
    add({ id: 'S03', at: st, note: 'front: Amy looks up; two cards GOOGLE PASSWORD MANAGER and APPLE PASSWORDS pop on their words; FREE · ~1 MINUTE', draw(lt, d) {
      seated(amy, { head: [2, 0, 0] }); LT.draw((g, w, h) => inbox(g, w, h, MAIL)); inside(face(lt, d), { aperture: 0.004 });
      [['Google Password Manager', gg, 900], ['Apple Passwords app', ap, 1070]].forEach(([n, x, y]) => { const k = seg(lt, x - 0.1, x + 0.2); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k;
        ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.beginPath(); ctx.roundRect(150, y - 70, 780, 140, 34); ctx.fill(); T(ctx, '🔑  ' + n, 540, y + 3, 48, INK, 900, 'center'); ctx.restore(); });
      pill('FREE', 540, 330, eob(seg(lt, fr - 0.1, fr + 0.2)), '#7CE0A3'); pill('⏱ ABOUT 1 MINUTE', 540, 1240, eob(seg(lt, mn - 0.2, mn + 0.1)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + gg, 'pop', { gain: 0.5 }); cue(st + ap, 'pop', { gain: 0.5 }); cue(st + mn, 'tock', { gain: 0.6 }); }

  // 3 · Day two: run a password check
  { const st = cut(3), dy = Wd('day', 3) - st;
    add({ id: 'S04', at: st, note: 'front: Amy sits up; DAY 2 / RUN A PASSWORD CHECK card', draw(lt, d) {
      const k = seg(lt, 0.1, 0.6); seated(amy, { spine: [6 - 6 * k, 0, 0], head: [8 - 10 * k, 0, 0] }); LT.draw((g, w, h) => gCheckup(g, w, h, 0)); inside(face(lt + 1, d + 1), { aperture: 0.004 });
      titleCard('DAY 2', 'RUN A PASSWORD CHECK', seg(lt, dy - 0.1, dy + 0.3), GREEN, 1000);
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy, 'thud', { gain: 0.6 }); }

  // 4 · Android/Chrome: passwords.google.com → Password Checkup
  { const st = cut(4), pc = Wd('checkup', 4) - st;
    add({ id: 'S05', at: st, note: 'laptop screen card: passwords.google.com; cursor clicks Password Checkup on "Checkup"', draw(lt, d) {
      typing(amy, lt); scr(lt, d, (g, w, h) => gCheckup(g, w, h, seg(lt, pc - 0.6, pc)));
      pill('PASSWORDS.GOOGLE.COM', 540, 330, eob(seg(lt, 0.2, 0.5)), '#FFFFFF');
      pill('› PASSWORD CHECKUP', 540, 1170, eob(seg(lt, pc - 0.1, pc + 0.2)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + pc, 'tock', { gain: 0.9 }); }

  // 5 · iPhone: Passwords app → Security
  { const st = cut(5), sc = Wd('security', 5) - st;
    add({ id: 'S06', at: st, note: 'phone: Passwords app home tiles; on "Security" the red Security tile is tapped', draw(lt, d) {
      blurRoom(lt); phone2d(540, 800, 1.0, (g, w, h) => applePw(g, w, h, seg(lt, sc - 0.1, sc + 0.2)));
      pill('IPHONE: PASSWORDS APP', 540, 330, eob(seg(lt, 0.1, 0.4)), '#FFFFFF'); pill('› SECURITY', 540, 1250, eob(seg(lt, sc - 0.1, sc + 0.2)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + sc, 'tock', { gain: 0.9 }); }

  // 6 · leaked, reused, or weak: results rows land on each word
  { const st = cut(6), a = Wd('leaked', 6) - st, b = Wd('reused', 6) - st, c = Wd('weak', 6) - st;
    add({ id: 'S07', at: st, note: 'laptop card: Password Checkup results, Compromised 3 / Reused 7 / Weak 5 land on each word', draw(lt, d) {
      typing(amy, 0); const k = lt < b - 0.1 ? 0.34 * seg(lt, a - 0.25, a) : lt < c - 0.1 ? 0.34 + 0.33 * seg(lt, b - 0.25, b - 0.1) : 0.67 + 0.33 * seg(lt, c - 0.25, c - 0.1);
      scr(lt, d, (g, w, h) => gCheckup(g, w, h, 1, k));
      pill('LEAKED · REUSED · WEAK', 540, 330, eob(seg(lt, a - 0.1, a + 0.2)), '#FF8A8A');
    } });
    cue(st, 'whoosh', { gain: 0.35 }); [a, b, c].forEach((x) => cue(st + x, 'pop', { gain: 0.5 })); }

  // 7 · start with the leaked ones, change each to a new unique password
  { const st = cut(7), ch = Wd('change', 7) - st;
    add({ id: 'S08', at: st, note: 'laptop card: Leaked passwords list: Email, MyBank, ShopNow flip to green New, unique password ✓', draw(lt, d) {
      typing(amy, lt); scr(lt, d, (g, w, h) => changePw(g, w, h, seg(lt, ch, d)));
      pill('LEAKED ONES FIRST', 540, 330, eob(seg(lt, 0.1, 0.4)), '#FF8A8A'); if (lt > ch) pill('NEW + UNIQUE', 540, 1170, eob(seg(lt, ch, ch + 0.3)), '#7CE0A3');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 3; i++) cue(st + Wd('change', 7) - st + 0.2 + i * 0.5, 'pop', { gain: 0.45 }); }

  // 8 · email and bank first
  { const st = cut(8), em = Wd('email', 8) - st, bk = Wd('bank', 8) - st;
    add({ id: 'S09', at: st, note: 'over the shoulder; two green rows: 1 EMAIL ✓ / 2 BANK ✓ on their words', draw(lt, d) {
      typing(amy, lt); LT.draw((g, w, h) => changePw(g, w, h, 1)); shoulder(lt, d);
      checkRow('1. YOUR EMAIL', 700, seg(lt, em - 0.1, em + 0.2), true); checkRow('2. YOUR BANK', 900, seg(lt, bk - 0.1, bk + 0.2), true);
      pill('DO THESE FIRST', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFD43B');
    } });
    cue(st + em, 'pop', { gain: 0.5 }); cue(st + bk, 'pop', { gain: 0.5 }); }

  // 9 · send this
  { const st = cut(9), sn = Wd('send', 9) - st;
    add({ id: 'S10', at: st, note: 'front: Amy relaxed; share sheet Mum / Dad / Best mate flip to Sent', draw(lt, d) {
      seated(amy, { head: [4, 6 * Math.sin(lt * 1.5), 0] }); LT.draw((g, w, h) => changePw(g, w, h, 1)); inside(face(lt, d), { aperture: 0.004 });
      phone2d(540, lerp(1150, 800, eo(seg(lt, 0, 0.4))), 0.95, (g, w, h) => { g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); T(g, 'Send to…', 30, 120, 34, INK, 900);
        [['Mum', '#E87A8C'], ['Dad', '#3E7CC9'], ['Best mate', '#F2B233']].forEach(([n, c], i) => { const y = 200 + i * 120, k = seg(lt, 0.5 + i * 0.3, 0.8 + i * 0.3); g.fillStyle = c; g.beginPath(); g.arc(70, y + 30, 36, 0, 7); g.fill(); T(g, n, 124, y + 30, 30, INK, 800);
          g.fillStyle = k > 0.5 ? GREEN : '#DDE2EA'; g.beginPath(); g.roundRect(250, y + 8, 84, 46, 23); g.fill(); T(g, k > 0.5 ? 'Sent' : 'Send', 292, y + 31, 20, k > 0.5 ? '#FFF' : INK, 800, 'center'); }); });
      pill('SEND THIS ↗', 540, 330, eob(seg(lt, sn, sn + 0.3)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + 0.65 + i * 0.3, 'pop', { gain: 0.35 }); }

  // 10 · comment CHECKUP
  { const st = cut(10), ky = Wd('checkup', 10) - st;
    add({ id: 'S11', at: st, note: 'blurred room; COMMENT CHECKUP card', draw(lt, d) {
      blurRoom(lt); commentCard('CHECKUP', seg(lt, ky - 0.4, ky + 0.6), "I'll DM you the steps");
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 7; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 11 · tomorrow, Day three
  { const st = cut(11), th = Wd('three', 11) - st;
    add({ id: 'S12', at: st, note: 'over the shoulder; card TOMORROW · DAY 3 / STOP REMEMBERING PASSWORDS', draw(lt, d) {
      typing(amy, 0); LT.draw((g, w, h) => changePw(g, w, h, 1)); shoulder(lt, d);
      { const k = seg(lt, th - 0.2, th + 0.3); if (k > 0) { ctx.save(); const y = lerp(880, 800, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3);
        ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(90, y - 230, 900, 460, 46); ctx.fill(); ctx.shadowBlur = 0;
        T(ctx, 'TOMORROW · DAY 3', 540, y - 120, 66, INK, 900, 'center'); T(ctx, 'STOP REMEMBERING', 540, y + 10, 80, GREEN, 900, 'center'); T(ctx, 'PASSWORDS', 540, y + 115, 80, GREEN, 900, 'center'); ctx.restore(); } }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + th, 'thud', { gain: 0.5 }); }

  // 12 · follow
  { const st = cut(12);
    add({ id: 'S13', at: st, note: 'wide room, slow pull back; FOLLOW @SecureWithVikash', draw(lt, d) {
      seated(amy, { spine: [-6, 0, 0], head: [-6, 12, 0] }); LT.draw((g, w, h) => changePw(g, w, h, 1));
      cam.position.copy(lerpV(V3(1.3, 1.7, 1.6), V3(1.6, 1.95, 2.4), eio(lt / d))); cam.lookAt(0.3, 1.0, -0.7); inside(2.4, { aperture: 0.0015 });
      pill('FOLLOW', 540, 1030, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1180, eob(seg(lt, 0.3, 0.6)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.15, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
