// DAY 2/30 · HAS YOUR EMAIL ALREADY LEAKED? (Have I Been Pwned + Notify me) : SecureWithVikash, Deep Dive 3D (bright study room).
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
function signinAlert(g, w, h, k) { // phone: "New sign-in to ShopNow" from far away
  g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); T(g, '9:41', 30, 40, 22, INK, 800);
  if (k <= 0) return; const y = lerp(-140, 90, eo(clamp(k * 2)));
  g.fillStyle = '#FFFFFF'; g.shadowColor = 'rgba(0,0,0,0.2)'; g.shadowBlur = 20; g.beginPath(); g.roundRect(16, y, w - 32, 180, 26); g.fill(); g.shadowBlur = 0;
  g.fillStyle = RED; g.beginPath(); g.arc(56, y + 46, 22, 0, 7); g.fill(); T(g, '!', 56, y + 47, 28, '#FFF', 900, 'center');
  T(g, 'ShopNow', 92, y + 46, 24, INK, 900); T(g, 'New sign-in to your', 34, y + 100, 24, INK, 700); T(g, 'account · 3:12am', 34, y + 136, 24, INK, 700);
  // map with a far pin
  const m = clamp(k * 2 - 0.6); if (m <= 0) return; g.globalAlpha = m; g.fillStyle = '#DCEBF7'; g.beginPath(); g.roundRect(16, 300, w - 32, 380, 26); g.fill();
  g.fillStyle = '#BFD9A8'; for (const [x, y2, r] of [[90, 420, 60], [220, 520, 90], [120, 600, 40]]) { g.beginPath(); g.arc(x, y2, r, 0, 7); g.fill(); }
  g.fillStyle = '#3E7CC9'; g.beginPath(); g.arc(80, 640, 12, 0, 7); g.fill(); T(g, 'You', 100, 640, 20, INK, 800);
  g.setLineDash([10, 8]); g.strokeStyle = RED; g.lineWidth = 4; g.beginPath(); g.moveTo(80, 640); g.lineTo(270, 380); g.stroke(); g.setLineDash([]);
  g.fillStyle = RED; g.beginPath(); g.arc(270, 360, 22, Math.PI, 0); g.lineTo(270, 400); g.closePath(); g.fill(); T(g, '???', 270, 330, 24, RED, 900, 'center'); g.globalAlpha = 1;
}
function hackedSite(g, w, h, k) { // an old forum page cracks, data rows pour out
  g.fillStyle = '#F3EFE6'; g.fillRect(0, 0, w, h); bar(g, w, 'oldforum.example · 2016', '#E4DCCB');
  T(g, 'Welcome back!', 40, 120, 40, INK, 900); for (let i = 0; i < 4; i++) { g.fillStyle = '#E1D8C6'; g.fillRect(40, 170 + i * 60, 520, 34); }
  if (k > 0) { g.strokeStyle = RED; g.lineWidth = 8; g.beginPath(); g.moveTo(600, 64); g.lineTo(560, 200); g.lineTo(640, 260); g.lineTo(580, 400); g.lineTo(650, 560); g.stroke();
    g.fillStyle = 'rgba(214,40,57,0.92)'; g.beginPath(); g.roundRect(80, 430, 460, 90, 18); g.fill(); T(g, 'DATABASE HACKED', 310, 476, 36, '#FFF', 900, 'center');
    for (let i = 0; i < 8; i++) { const p = (k * 2 + i * 0.13) % 1; T(g, '@  ••••', 640 + p * 220, 150 + i * 50, 26, RED, 800); } }
}
function pwnedSite(g, w, h, typed, res, notify = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#1F3A5F'; g.fillRect(0, 0, w, 64); T(g, 'haveibeenpwned.com', 28, 33, 28, '#FFFFFF', 800);
  T(g, "Have I Been Pwned?", w / 2, 120, 40, INK, 900, 'center');
  g.strokeStyle = '#9AA5B8'; g.lineWidth = 3; g.beginPath(); g.roundRect(80, 165, 560, 64, 12); g.stroke(); const em = 'tom@email.com'.slice(0, Math.ceil(13 * clamp(typed)));
  T(g, em || 'email address', 100, 198, 28, em ? INK : '#9AA5B8', 700); g.fillStyle = '#2F6FB5'; g.beginPath(); g.roundRect(655, 165, 150, 64, 12); g.fill(); T(g, 'Check', 730, 198, 28, '#FFF', 800, 'center');
  if (res > 0) { g.globalAlpha = clamp(res * 3); g.fillStyle = RED; g.fillRect(0, 260, w, 130); T(g, 'Oh no — pwned!', w / 2, 305, 44, '#FFF', 900, 'center'); T(g, 'Found in 3 data breaches', w / 2, 357, 28, '#FFE3E6', 700, 'center');
    ['OldForum (2016)', 'ShopNow (2019)', 'PhotoApp (2023)'].forEach((n, i) => { const kk = clamp(res * 3 - 0.6 - i * 0.4); if (kk <= 0) return; g.globalAlpha = kk; g.fillStyle = '#FDECEE'; g.beginPath(); g.roundRect(80, 410 + i * 48, 720, 40, 10); g.fill(); T(g, '⚠ ' + n, 100, 430 + i * 48, 24, RED, 800); }); g.globalAlpha = 1; }
  if (notify > 0) { const k = clamp(notify); g.fillStyle = k > 0.5 ? GREEN : '#F2B233'; g.beginPath(); g.roundRect(240, 410, 400, 120, 60); g.fill(); g.globalAlpha = 1;
    T(g, k > 0.5 ? '✓ Alerts on' : '🔔 Notify me', 440, 470, 40, '#FFF', 900, 'center'); }
}
function changePw(g, w, h, k) {
  g.fillStyle = '#F4F7FB'; g.fillRect(0, 0, w, h); bar(g, w, 'Change password');
  [['ShopNow', 0], ['Email', 0.33], ['Socials', 0.66]].forEach(([n, o], i) => { const y = 110 + i * 140, kk = clamp((k - o) * 3);
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(60, y, 760, 110, 18); g.fill(); T(g, n, 90, y + 36, 30, INK, 900);
    T(g, kk > 0.5 ? 'New, unique password ✓' : 'Old reused password', 90, y + 78, 26, kk > 0.5 ? GREEN : RED, 800);
    g.fillStyle = kk > 0.5 ? GREEN : '#E1E5EC'; g.beginPath(); g.roundRect(640, y + 30, 150, 50, 25); g.fill(); T(g, kk > 0.5 ? 'Done' : 'Change', 715, y + 56, 24, kk > 0.5 ? '#FFF' : INK, 800, 'center'); });
}
function alertMail(g, w, h, k) { // phone: email from the alert service
  g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); T(g, 'Inbox', 30, 60, 34, INK, 900); if (k <= 0) return;
  const y = lerp(-160, 110, eo(clamp(k * 2))); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(16, y, w - 32, 210, 26); g.fill();
  g.fillStyle = '#1F3A5F'; g.beginPath(); g.arc(56, y + 50, 24, 0, 7); g.fill(); T(g, '🔔', 56, y + 51, 24, '#FFF', 900, 'center');
  T(g, 'Breach alert', 92, y + 50, 26, INK, 900); T(g, 'Your email just turned', 34, y + 110, 23, INK, 700); T(g, 'up in a new breach.', 34, y + 144, 23, INK, 700); T(g, 'Change that password.', 34, y + 178, 23, RED, 800);
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); seriesPill(SERIES); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const R = CY.studyRoom(E); const LT = R.laptop;
  const tom = new Human({ skin: '#E0B08C', shirt: '#3E7CC9', pants: '#2B3550', hair: '#5A3A22', iris: '#3A5A7A' }); tom.group.position.set(0.3, 0, -0.2); tom.group.rotation.y = Math.PI; R.scene.add(tom.group);
  const ph = CY.phone3d(); ph.group.rotation.x = -Math.PI / 2; ph.group.position.set(0.78, 0.785, -0.78); R.scene.add(ph.group);
  const seated = (h, o = {}) => { h.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, shL: [42, 0, 10], shR: [42, 0, 10], elL: 55, elR: 55, spine: [6, 0, 0], head: [8, 0, 0], ...o }); h.hips.position.y = 0.66; };
  const typing = (h, lt) => { const a = Math.sin(lt * 18) * 4; seated(h, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); };
  const inside = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.12, 0));
  const shoulder = (lt, d) => { cam.position.copy(lerpV(V3(0.95, 1.62, 0.25), V3(0.75, 1.48, -0.05), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); inside(1.4, { aperture: 0.002 }); };
  const face = (lt, d, h = tom) => { const Hh = headW(h); cam.position.copy(lerpV(V3(0.05, 1.15, -1.55), V3(0.2, 1.2, -1.3), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.06, Hh.z); return cam.position.distanceTo(Hh); };
  const card = (fn, k = 1) => { if (k <= 0) return; const sc = lerp(0.92, 1, eob(clamp(k))); ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(540, 770); ctx.scale(sc, sc);
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.fillStyle = '#1E2229'; ctx.beginPath(); ctx.roundRect(-505, -330, 1010, 660, 34); ctx.fill(); ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.roundRect(-480, -306, 960, 611, 14); ctx.clip(); ctx.translate(-480, -306); ctx.scale(960 / 880, 611 / 560); fn(ctx, 880, 560); ctx.restore(); };
  const scr = (lt, d, fn) => { LT.draw(fn); cam.position.copy(lerpV(V3(1.0, 1.6, 0.3), V3(0.72, 1.42, -0.1), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); inside(1.3, { aperture: 0.005, maxblur: 0.012 }); card(fn, seg(lt, 0, 0.25)); };
  const blurRoom = (lt) => { seated(tom); const a = lerp(0, 0.15, lt / 3); cam.position.set(1.9 - a, 1.55, 1.2 - a); cam.lookAt(-0.1, 0.95, -0.85); inside(5, { aperture: 0.012, maxblur: 0.016 }); };
  const MAIL = [['Mum', 'Sunday lunch?', 1], ['Delivery', 'Your parcel is on its way', 1], ['Work', 'Meeting moved to 3pm', 1]];

  // 0 · HOOK: push in over Tom's shoulder; envelope icon gets a red LEAKED? stamp
  { const st = cut(0), em = Wd('email', 0) - st, lk = Wd('leaked', 0) - st;
    add({ id: 'S01', at: st, note: 'fast push-in over Tom to his inbox; on "email" a big envelope pops; on "leaked" red data spills out + LEAKED stamp', draw(lt, d) {
      typing(tom, lt); LT.draw((g, w, h) => inbox(g, w, h, MAIL));
      cam.position.copy(lerpV(V3(1.5, 1.9, 1.2), V3(0.7, 1.4, -0.15), eo(clamp(lt / 1.4)))); cam.lookAt(0.3, 0.92, -1.0); inside(1.4, { aperture: 0.002 });
      const k = seg(lt, em - 0.1, em + 0.25); if (k > 0) { ctx.save(); ctx.globalAlpha = k; const s = eob(k); ctx.translate(540, 780); ctx.scale(s, s);
        ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-220, -150, 440, 300, 30); ctx.fill(); ctx.shadowBlur = 0;
        ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-190, -120); ctx.lineTo(0, 20); ctx.lineTo(190, -120); ctx.stroke(); T(ctx, 'you@email.com', 0, 100, 40, INK, 900, 'center');
        const r = seg(lt, lk - 0.1, lk + 0.6); for (let i = 0; i < 10; i++) { const a = -0.6 + i * 0.13, p = clamp(r * 1.4 - i * 0.04); if (p <= 0) continue; T(ctx, ['@', '•••', '✉', '#'][i % 4], 200 + p * 260 * Math.cos(a), -60 + p * 300 * Math.sin(a), 48, RED, 900, 'center'); }
        ctx.restore(); }
      stamp('LEAKED?', 540, 1130, seg(lt, lk - 0.05, lk + 0.2), 100);
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + em, 'pop', { gain: 0.5 }); cue(st + lk, 'slam', { gain: 0.6 }); }

  // 1 · one free button warns you next time … at the end: a covered button with a "?" (open loop)
  { const st = cut(1), bt = Wd('button', 1) - st, en = Wd('end', 1) - st;
    add({ id: 'S02', at: st, note: 'blurred room; a glowing button hidden under a "?" cover; on "end" a WATCH TO THE END pill', draw(lt, d) {
      blurRoom(lt); const k = seg(lt, bt - 0.3, bt + 0.1); if (k > 0) { ctx.save(); ctx.globalAlpha = clamp(k * 2); const s = eob(k) * (1 + 0.03 * Math.sin(lt * 6)); ctx.translate(540, 780); ctx.scale(s, s);
        ctx.shadowColor = 'rgba(255,212,59,0.9)'; ctx.shadowBlur = 60; ctx.fillStyle = '#FFD43B'; ctx.beginPath(); ctx.roundRect(-300, -110, 600, 220, 110); ctx.fill(); ctx.shadowBlur = 0;
        ctx.fillStyle = '#1F2A44'; ctx.beginPath(); ctx.roundRect(-280, -90, 560, 180, 90); ctx.fill(); T(ctx, '?', 0, 6, 150, '#FFD43B', 900, 'center'); ctx.restore(); }
      pill('1 FREE BUTTON', 540, 330, eob(seg(lt, bt - 0.1, bt + 0.2)), '#FFD43B');
      pill('REVEALED AT THE END ⏳', 540, 1110, eob(seg(lt, en - 0.3, en)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + bt, 'pop', { gain: 0.5 }); cue(st + en, 'thud', { gain: 0.45 }); }

  // 2 · Tom used the same password for years: 3 sign-in pages, same dots, calendar years flip
  { const st = cut(2), sm = Wd('same', 2) - st, yr = Wd('years', 2) - st;
    add({ id: 'S03', at: st, note: 'front: Tom typing happily; three login cards ShopNow/Email/Socials all with the SAME password Liverpool1; years count 2016→2026', draw(lt, d) {
      typing(tom, lt); LT.draw((g, w, h) => login(g, w, h, 'ShopNow', 0)); inside(face(lt, d), { aperture: 0.004 });
      ['ShopNow', 'Email', 'Socials'].forEach((n, i) => { const k = seg(lt, sm - 0.5 + i * 0.18, sm - 0.2 + i * 0.18); if (k <= 0) return; const y = 560 + i * 170;
        ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.beginPath(); ctx.roundRect(150, y - 65, 780, 130, 30); ctx.fill(); T(ctx, n, 200, y, 44, INK, 900); T(ctx, 'Liverpool1', 880, y, 44, RED, 900, 'right'); ctx.restore(); });
      const yk = seg(lt, yr - 0.4, yr + 0.5); if (yk > 0) pill('SAME PASSWORD · FOR YEARS', 540, 330, eob(yk), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + sm - 0.4 + i * 0.18, 'pop', { gain: 0.4 }); cue(st + yr, 'tock', { gain: 0.5 }); }

  // 3+4 · his shopping account signed in … from a city he'd never visited: phone alert + far-away map pin
  { const st = cut(3), sg = Wd('signed', 3) - st, en4 = Le(4) - st, nv = Wd('never', 4) - st;
    add({ id: 'S04', at: st, note: 'phone on the desk buzzes; cut to phone2d: "New sign-in to ShopNow 3:12am"; on "city" a map with a red pin far away', draw(lt, d) {
      seated(tom, { head: [18, 18, 0], spine: [8, 8, 0] }); ph.draw((g, w, h) => signinAlert(g, w, h, seg(lt, 0.15, 0.9)));
      if (lt < 1.0) { cam.position.copy(lerpV(V3(1.1, 1.5, -0.25), V3(1.0, 1.35, -0.45), eio(lt))); cam.lookAt(0.78, 0.8, -0.78); inside(0.45, { aperture: 0.004 }); }
      else { blurRoom(lt); phone2d(540, 800, lerp(0.95, 1.05, eio((lt - 1) / (d - 1))), (g, w, h) => signinAlert(g, w, h, seg(lt, 0.15, 0.9)), Math.sin(lt * 40) * 0.015 * (lt < sg + 0.5 ? 1 : 0)); }
      pill('NEW SIGN-IN: NOT TOM', 540, 330, eob(seg(lt, sg, sg + 0.3)), '#FF8A8A');
      stamp('NEVER BEEN THERE', 540, 1220, seg(lt, nv - 0.05, nv + 0.2), 64);
    } });
    cue(st, 'alarm', { dur: 0.9, gain: 0.22 }); cue(st + 1.0, 'whoosh', { gain: 0.4 }); cue(st + sg, 'pop', { gain: 0.5 }); cue(st + nv, 'slam', { gain: 0.5 }); }
  cue(Le(4) + 0.05, 'drop', { dur: Math.max(0.5, L(5) - Le(4)) + 0.1 });

  // 5 · a site he'd used years ago was hacked: x-ray of an old forum page cracking
  { const st = cut(5), hk = Wd('hacked', 5) - st;
    add({ id: 'S05', at: st, note: 'slow push-in (silence) on the laptop: an old forum page from 2016; on "hacked" it cracks red, DATABASE HACKED, data pours out', draw(lt, d) {
      seated(tom, { spine: [-4, 0, 0], head: [2, 0, 0] }); const k = seg(lt, hk - 0.1, hk + 0.8); LT.glow.color.set(k > 0 ? '#FF5566' : '#BFD9FF');
      scr(lt, d, (g, w, h) => hackedSite(g, w, h, k));
      pill('A SITE FROM YEARS AGO', 540, 330, eob(seg(lt, 0.3, 0.6)), '#FFFFFF');
    } });
    cue(st + hk, 'slam', { gain: 0.6 }); cue(st + hk + 0.1, 'zip', { gain: 0.4 }); }

  // 6 · his password was on a list online: leaked list scrolls, Tom's row red
  { const st = cut(6), pw = Wd('password', 6) - st, ol = Wd('online', 6) - st;
    add({ id: 'S06', at: st, note: 'screen: leaked_logins.txt scrolling, tom@ row highlighted red with Liverpool1; ON A LIST ONLINE', draw(lt, d) {
      seated(tom, { spine: [-6, 0, 0], head: [0, 0, 0] }); LT.glow.color.set('#FF5566');
      const lst = (g, w, h) => { leak(g, w, h, lt); }; scr(lt, d, lst);
      pill('HIS PASSWORD, ONLINE', 540, 330, eob(seg(lt, pw - 0.1, pw + 0.2)), '#FF8A8A');
      stamp('FOR SALE', 540, 1190, seg(lt, ol - 0.05, ol + 0.2), 90);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + pw, 'alarm', { dur: 0.7, gain: 0.25 }); cue(st + ol, 'slam', { gain: 0.5 }); }

  // 7 · Day two: go to Have I Been Pwned (title card, then the site)
  { const st = cut(7), dy = Wd('day', 7) - st, hv = Wd('have', 7) - st;
    add({ id: 'S07', at: st, note: 'front: Tom sits up; DAY 2 card; on "Have I Been Pwned" the laptop shows the site', draw(lt, d) {
      LT.glow.color.set('#BFD9FF'); const k = seg(lt, 0.1, 0.6); seated(tom, { spine: [6 - 6 * k, 0, 0], head: [8 - 10 * k, 0, 0] });
      if (lt < hv - 0.2) { LT.draw((g, w, h) => pwnedSite(g, w, h, 0, 0)); inside(face(lt, d), { aperture: 0.004 }); titleCard('DAY 2', 'CHECK IF YOU LEAKED', seg(lt, dy - 0.1, dy + 0.3), GREEN, 1000); }
      else { scr(lt - hv + 0.2, d, (g, w, h) => pwnedSite(g, w, h, 0, 0)); pill('HAVEIBEENPWNED.COM · FREE', 540, 330, 1, '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy, 'thud', { gain: 0.6 }); cue(st + hv - 0.2, 'whoosh', { gain: 0.4 }); }

  // 8 · type in your email: typing, Check → red "pwned"
  { const st = cut(8), em = Wd('email', 8) - st;
    add({ id: 'S08', at: st, note: 'screen: tom@email.com typed letter by letter, Check pressed, red OH NO — PWNED! found in 3 breaches', draw(lt, d) {
      typing(tom, lt); const ty = seg(lt, 0, em + 0.1), rs = seg(lt, em + 0.15, d + 0.6);
      scr(lt, d, (g, w, h) => pwnedSite(g, w, h, ty, rs));
      pill('TYPE YOUR EMAIL', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 6; i++) cue(st + 0.1 + i * 0.12, 'tock', { gain: 0.25 }); cue(st + em + 0.2, 'alarm', { dur: 0.6, gain: 0.25 }); }

  // 9 · Red? change that password everywhere you used it
  { const st = cut(9), rd = Wd('red', 9) - st, ch = Wd('change', 9) - st, ev = Wd('everywhere', 9) - st;
    add({ id: 'S09', at: st, note: 'screen: pwned result (red) → change-password list: ShopNow, Email, Socials flip to green "New, unique password ✓"', draw(lt, d) {
      typing(tom, lt);
      if (lt < ch - 0.1) scr(lt, d, (g, w, h) => pwnedSite(g, w, h, 1, 1)); else scr(lt - ch + 0.1, d, (g, w, h) => changePw(g, w, h, seg(lt, ch, ev + 0.9)));
      pill(lt < ch - 0.1 ? 'RED = YOU LEAKED' : 'CHANGE IT EVERYWHERE', 540, 330, eob(seg(lt, rd - 0.1, rd + 0.2)), lt < ch - 0.1 ? '#FF8A8A' : '#7CE0A3');
    } });
    cue(st + rd, 'thud', { gain: 0.5 }); cue(st + ch - 0.1, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 3; i++) cue(st + ch + 0.25 + i * (ev + 0.9 - ch) / 3, 'pop', { gain: 0.45 }); }

  // 10 · now, that button: the "?" cover again, slow push
  { const st = cut(10), bt = Wd('button', 10) - st;
    add({ id: 'S10', at: st, note: 'the hidden "?" button returns, slow push-in, shaking slightly', draw(lt, d) {
      blurRoom(lt); ctx.save(); const s = lerp(1, 1.12, eio(lt / d)) * (1 + 0.02 * Math.sin(lt * 30) * seg(lt, bt, bt + 0.2)); ctx.translate(540, 780); ctx.scale(s, s);
      ctx.shadowColor = 'rgba(255,212,59,0.9)'; ctx.shadowBlur = 60; ctx.fillStyle = '#FFD43B'; ctx.beginPath(); ctx.roundRect(-300, -110, 600, 220, 110); ctx.fill(); ctx.shadowBlur = 0;
      ctx.fillStyle = '#1F2A44'; ctx.beginPath(); ctx.roundRect(-280, -90, 560, 180, 90); ctx.fill(); T(ctx, '?', 0, 6, 150, '#FFD43B', 900, 'center'); ctx.restore();
      pill('THE FREE BUTTON', 540, 330, eob(seg(lt, bt - 0.1, bt + 0.2)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); }
  cue(Le(10) + 0.03, 'drop', { dur: Math.max(0.5, L(11) - Le(10)) + 0.1 });

  // 11 · Notify me: the cover flips to the real button, pressed → alerts on; later an alert email lands
  { const st = cut(11), nt = Wd('notify', 11) - st, em = Wd('emails', 11) - st;
    add({ id: 'S11', at: st, note: 'reveal: the "?" flips to 🔔 NOTIFY ME on "notify", pressed → ✓ Alerts on; on "emails" a phone shows Breach alert email', draw(lt, d) {
      blurRoom(lt);
      if (lt < em + 0.15) { ctx.save(); const f = seg(lt, nt - 0.2, nt + 0.02), s = 1.12 * (lt > nt + 0.3 && lt < nt + 0.45 ? 0.94 : 1); ctx.translate(540, 780); ctx.scale(s, s * Math.abs(Math.cos(f * Math.PI)) + 0.001);
        const on = lt > nt + 0.4, rev = f > 0.5; ctx.fillStyle = on ? GREEN : rev ? '#F2B233' : '#FFD43B'; ctx.beginPath(); ctx.roundRect(-300, -110, 600, 220, 110); ctx.fill();
        if (!rev) { ctx.fillStyle = '#1F2A44'; ctx.beginPath(); ctx.roundRect(-280, -90, 560, 180, 90); ctx.fill(); T(ctx, '?', 0, 6, 150, '#FFD43B', 900, 'center'); }
        else T(ctx, on ? '✓ ALERTS ON' : '🔔 NOTIFY ME', 0, 6, 76, '#FFFFFF', 900, 'center'); ctx.restore(); }
      else phone2d(540, lerp(1300, 800, eo(seg(lt, em + 0.15, em + 0.45))), 0.95, (g, w, h) => alertMail(g, w, h, seg(lt, em + 0.3, em + 0.8)));
      pill('FREE · ON HAVE I BEEN PWNED', 540, 330, eob(seg(lt, nt + 0.2, nt + 0.5)), '#7CE0A3');
    } });
    cue(st + nt, 'pop', { gain: 0.6 }); cue(st + nt + 0.35, 'tock', { gain: 0.8 }); cue(st + em + 0.15, 'whoosh', { gain: 0.4 }); cue(st + em + 0.3, 'pop', { gain: 0.45 }); }

  // 12 · send this to the person who'd never check: share sheet
  { const st = cut(12), sn = Wd('send', 12) - st;
    add({ id: 'S12', at: st, note: 'front: Tom relaxed; share sheet Mum / Dad / Best mate flip to Sent', draw(lt, d) {
      seated(tom, { head: [4, 6 * Math.sin(lt * 1.5), 0] }); LT.draw((g, w, h) => pwnedSite(g, w, h, 1, 0, 1)); inside(face(lt, d), { aperture: 0.004 });
      phone2d(540, lerp(1150, 800, eo(seg(lt, 0, 0.4))), 0.95, (g, w, h) => { g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); T(g, 'Send to…', 30, 120, 34, INK, 900);
        [['Mum', '#E87A8C'], ['Dad', '#3E7CC9'], ['Best mate', '#F2B233']].forEach(([n, c], i) => { const y = 200 + i * 120, k = seg(lt, 0.5 + i * 0.3, 0.8 + i * 0.3); g.fillStyle = c; g.beginPath(); g.arc(70, y + 30, 36, 0, 7); g.fill(); T(g, n, 124, y + 30, 30, INK, 800);
          g.fillStyle = k > 0.5 ? GREEN : '#DDE2EA'; g.beginPath(); g.roundRect(250, y + 8, 84, 46, 23); g.fill(); T(g, k > 0.5 ? 'Sent' : 'Send', 292, y + 31, 20, k > 0.5 ? '#FFF' : INK, 800, 'center'); }); });
      pill('SEND THIS ↗', 540, 330, eob(seg(lt, sn, sn + 0.3)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + 0.65 + i * 0.3, 'pop', { gain: 0.35 }); }

  // 13 · comment LEAKED
  { const st = cut(13), ky = Wd('leaked', 13) - st;
    add({ id: 'S13', at: st, note: 'blurred room; COMMENT LEAKED card', draw(lt, d) {
      blurRoom(lt); commentCard('LEAKED', seg(lt, ky - 0.4, ky + 0.6), "I'll DM you the link");
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 6; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 14 · tomorrow, Day three: stop remembering passwords
  { const st = cut(14), th = Wd('three', 14) - st;
    add({ id: 'S14', at: st, note: 'over the shoulder; card TOMORROW · DAY 3 / STOP REMEMBERING PASSWORDS', draw(lt, d) {
      typing(tom, 0); LT.draw((g, w, h) => pwnedSite(g, w, h, 1, 0, 1)); shoulder(lt, d);
      { const k = seg(lt, th - 0.2, th + 0.3); if (k > 0) { ctx.save(); const y = lerp(880, 800, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3);
        ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(90, y - 230, 900, 460, 46); ctx.fill(); ctx.shadowBlur = 0;
        T(ctx, 'TOMORROW · DAY 3', 540, y - 120, 66, INK, 900, 'center'); T(ctx, 'STOP REMEMBERING', 540, y + 10, 80, GREEN, 900, 'center'); T(ctx, 'PASSWORDS', 540, y + 115, 80, GREEN, 900, 'center'); ctx.restore(); } }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + th, 'thud', { gain: 0.5 }); }

  // 15 · follow: wide room, pull back
  { const st = cut(15);
    add({ id: 'S15', at: st, note: 'wide room, slow pull back, Tom leans back; FOLLOW @SecureWithVikash', draw(lt, d) {
      seated(tom, { spine: [-6, 0, 0], head: [-6, 12, 0] }); LT.draw((g, w, h) => pwnedSite(g, w, h, 1, 0, 1));
      cam.position.copy(lerpV(V3(1.3, 1.7, 1.6), V3(1.6, 1.95, 2.4), eio(lt / d))); cam.lookAt(0.3, 1.0, -0.7); inside(2.4, { aperture: 0.0015 });
      pill('FOLLOW', 540, 1030, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1180, eob(seg(lt, 0.3, 0.6)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.15, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
