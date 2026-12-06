// DAY 1/30 · YOUR EMAIL IS THE MASTER KEY (turn on 2-Step Verification) : SecureWithVikash, Deep Dive 3D (bright study room).
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, titleCard, stamp, RED, GREEN, INK } from './core/ui2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
const SERIES = 'DAY 1/30 · SECURE YOURSELF';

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
  const off = (t * 90) % 46; for (let i = 0; i < 12; i++) { const y = 100 + i * 46 - off; if (y < 80) continue; const me = i === 6; const u = me ? 'you@email.com  :  ••••••••' : `${'abcdefghijklmnop'[(i * 5) % 16]}***${i}@mail.com  :  ${['sunshine1', 'Password!', 'qwerty12', 'liverpool9', 'dragon77'][i % 5]}`;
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

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); seriesPill(SERIES); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const DIM = { ...IN, exposure: 0.7, warm: -0.02, vignette: 0.42 };
  const R = CY.studyRoom(E), Q = CY.studyRoom(E); const LT = R.laptop, QL = Q.laptop;
  const sit = new Human({ skin: '#C68A64', shirt: '#F2B233', pants: '#2B3550', hair: '#2A1A10', iris: '#3A2618' }); sit.group.position.set(0.3, 0, -0.2); sit.group.rotation.y = Math.PI; R.scene.add(sit.group);
  const bad = new Human({ skin: '#D9A07E', shirt: '#8E1D2C', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  const ph = CY.phone3d(); ph.group.rotation.x = -Math.PI / 2; ph.group.position.set(0.78, 0.785, -0.78); R.scene.add(ph.group);
  Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const seated = (h, o = {}) => { h.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, shL: [42, 0, 10], shR: [42, 0, 10], elL: 55, elR: 55, spine: [6, 0, 0], head: [8, 0, 0], ...o }); h.hips.position.y = 0.66; };
  const typing = (h, lt) => { const a = Math.sin(lt * 18) * 4; seated(h, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); };
  const inside = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const dark = (focus, x = {}) => { E.render(Q.scene, cam, { ...DIM, focus, ...x }); BL(); };
  const SCR = V3(0.3, 0.94, -1.07); // laptop screen centre
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.12, 0));
  const screenShot = (lt, d, z0 = 0.62, z1 = 0.5) => { cam.position.copy(lerpV(V3(0.38, 1.02, SCR.z + z0), V3(0.3, 0.98, SCR.z + z1), eio(lt / d))); cam.lookAt(SCR); inside(cam.position.distanceTo(SCR), { aperture: 0.002 }); };
  const shoulder = (lt, d) => { cam.position.copy(lerpV(V3(0.95, 1.62, 0.25), V3(0.75, 1.48, -0.05), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); inside(1.4, { aperture: 0.002 }); };
  const face = (lt, d, h = sit) => { const Hh = headW(h); cam.position.copy(lerpV(V3(0.05, 1.15, -1.55), V3(0.2, 1.2, -1.3), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.06, Hh.z); return cam.position.distanceTo(Hh); };
  const card = (fn, k = 1) => { if (k <= 0) return; const sc = lerp(0.92, 1, eob(clamp(k))); ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(540, 770); ctx.scale(sc, sc);
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.fillStyle = '#1E2229'; ctx.beginPath(); ctx.roundRect(-505, -330, 1010, 660, 34); ctx.fill(); ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.roundRect(-480, -306, 960, 611, 14); ctx.clip(); ctx.translate(-480, -306); ctx.scale(960 / 880, 611 / 560); fn(ctx, 880, 560); ctx.restore(); };
  const scr = (lt, d, fn) => { LT.draw(fn); cam.position.copy(lerpV(V3(1.0, 1.6, 0.3), V3(0.72, 1.42, -0.1), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); inside(1.3, { aperture: 0.005, maxblur: 0.012 }); card(fn, seg(lt, 0, 0.25)); };
  const MAIL = [['Mum', 'Sunday lunch?', 1], ['Delivery', 'Your parcel is on its way', 1], ['Work', 'Meeting moved to 3pm', 1]];

  // 0 · HOOK: push in over the shoulder to the inbox; on "email" the envelope, on "everything" every account goes red
  { const st = cut(0), ev = Wd('everything', 0) - st, em = Wd('email', 0) - st;
    add({ id: 'S01', at: st, note: 'fast push-in to the inbox; on "email" the envelope icon, on "everything" 6 account tiles go red', draw(lt, d) {
      typing(sit, lt); LT.draw((g, w, h) => inbox(g, w, h, MAIL));
      cam.position.copy(lerpV(V3(1.5, 1.9, 1.2), V3(0.7, 1.4, -0.15), eo(clamp(lt / 1.4)))); cam.lookAt(0.3, 0.92, -1.0); inside(1.4, { aperture: 0.002 });
      const k = seg(lt, em - 0.1, em + 0.3); if (k > 0) { ctx.save(); ctx.globalAlpha = k;
        const tiles = ['BANK', 'SHOPPING', 'SOCIALS', 'PHOTOS', 'WORK', 'PAYMENTS'].map((n, i) => { const a = -Math.PI / 2 + i * Math.PI / 3; return [n, 540 + Math.cos(a) * 310, 800 + Math.sin(a) * 290]; });
        const r = seg(lt, ev - 0.15, ev + 0.5);
        tiles.forEach(([n, x, y], i) => { const on = r * 6 > i; ctx.strokeStyle = on ? RED : 'rgba(255,255,255,0.9)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(540, 800); ctx.lineTo(x, y); ctx.stroke(); });
        tiles.forEach(([n, x, y], i) => { const on = r * 6 > i; ctx.fillStyle = on ? RED : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(x - 125, y - 46, 250, 92, 24); ctx.fill(); T(ctx, n, x, y + 2, 34, on ? '#FFFFFF' : INK, 900, 'center'); });
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(400, 700, 280, 200, 26); ctx.fill(); ctx.strokeStyle = RED; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(420, 720); ctx.lineTo(540, 810); ctx.lineTo(660, 720); ctx.stroke(); T(ctx, 'YOUR EMAIL', 540, 865, 34, INK, 900, 'center'); ctx.restore(); }
      pill('YOUR EMAIL = MASTER KEY', 540, 330, eob(seg(lt, ev, ev + 0.3)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + em, 'pop', { gain: 0.5 }); for (let i = 0; i < 6; i++) cue(st + ev - 0.1 + i * 0.1, 'tock', { gain: 0.35 }); }

  // 1 · every "forgot password" link: a login page, the cursor clicks Forgot password?
  { const st = cut(1), fg = Wd('forgot', 1) - st;
    add({ id: 'S02', at: st, note: 'screen close-up: bank sign-in page; cursor clicks "Forgot password?" on "forgot"', draw(lt, d) {
      typing(sit, 0); scr(lt, d, (g, w, h) => login(g, w, h, 'MyBank', seg(lt, fg - 0.3, fg + 0.2)));
      pill('FORGOT PASSWORD?', 540, 330, eob(seg(lt, fg, fg + 0.3)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + fg + 0.15, 'tock', { gain: 0.9 }); }

  // 2 · bank, shopping, socials: reset emails drop into the inbox one by one
  { const st = cut(2), t1 = Wd('bank', 2) - st, t2 = Wd('shopping', 2) - st, t3 = Wd('socials', 2) - st;
    add({ id: 'S03', at: st, note: 'inbox: MyBank / ShopNow / Socials "Reset your password" land on each word', draw(lt, d) {
      typing(sit, 0); const ks = [t1, t2, t3].map((x) => seg(lt, x - 0.15, x + 0.15)); scr(lt, d, (g, w, h) => inbox(g, w, h, RESETS.slice(0, 3).map((r, i) => [...r, ks[i]])));
      pill('RESET LINKS → YOUR EMAIL', 540, 330, eob(seg(lt, t1, t1 + 0.3)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.35 }); [t1, t2, t3].forEach((x) => cue(st + x - 0.1, 'pop', { gain: 0.5 })); }

  // 3 · lands in that one inbox: over the shoulder, the inbox full of reset emails
  { const st = cut(3), on = Wd('one', 3) - st;
    add({ id: 'S04', at: st, note: 'over the shoulder, all 5 reset emails; ALL IN ONE INBOX', draw(lt, d) {
      typing(sit, 0); LT.draw((g, w, h) => inbox(g, w, h, RESETS.map((r) => [...r, 1]), lt > on ? 9 : -1)); shoulder(lt, d); card((g, w, h) => inbox(g, w, h, RESETS.map((r) => [...r, 1]), lt > on ? 9 : -1), seg(lt, on - 0.3, on));
      pill('ALL IN ONE INBOX', 540, 330, eob(seg(lt, on - 0.1, on + 0.2)), '#FF8A8A');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + on, 'thud', { gain: 0.5 }); }

  // 4 · and passwords leak all the time: a leaked-logins list scrolls, your line red
  { const st = cut(4), lk = Wd('leak', 4) - st;
    add({ id: 'S05', at: st, note: 'screen: leaked_logins.txt scrolling, your row red; PASSWORDS LEAK; YOURS TOO? stamp', draw(lt, d) {
      seated(sit, { spine: [-4, 0, 0], head: [2, 0, 0] }); LT.glow.color.set('#FF5566'); scr(lt, d, (g, w, h) => leak(g, w, h, lt));
      pill('PASSWORDS LEAK', 540, 330, eob(seg(lt, lk - 0.1, lk + 0.2)), '#FF8A8A');
      stamp('YOURS TOO?', 540, 1180, seg(lt, lk + 0.6, lk + 0.85), 80);
    } });
    cue(st, 'zip', { gain: 0.4 }); cue(st + lk, 'alarm', { dur: 0.9, gain: 0.3 }); cue(st + lk + 0.6, 'slam', { gain: 0.5 }); }

  // 5 · Day one: turn on two-step verification (front: student sits up; title card)
  { const st = cut(5), dy = Wd('day', 5) - st, tw = Wd('two-step', 5) - st;
    add({ id: 'S06', at: st, note: 'front close: student sits up; card DAY 1 / TURN ON 2-STEP VERIFICATION', draw(lt, d) {
      LT.glow.color.set('#BFD9FF'); const k = seg(lt, 0.1, 0.6); seated(sit, { spine: [6 - 6 * k, 0, 0], head: [8 - 10 * k, 0, 0], lid: -0.2 * k });
      LT.draw((g, w, h) => googleSec(g, w, h, 0, 0)); inside(face(lt, d), { aperture: 0.004 });
      titleCard('DAY 1', 'TURN ON 2-STEP VERIFICATION', seg(lt, dy - 0.1, dy + 0.4), GREEN, 1060);
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy, 'thud', { gain: 0.6 }); cue(st + tw, 'riser', { dur: 1.2, gain: 0.3 }); }

  // 6 · Gmail: Google Account → Security
  { const st = cut(6), sc = Wd('security', 6) - st;
    add({ id: 'S07', at: st, note: 'screen: Google Account; on "Security" the tab lights up and the sign-in panel opens', draw(lt, d) {
      typing(sit, 0); scr(lt, d, (g, w, h) => googleSec(g, w, h, lt > sc ? 1 : 0, 0));
      pill('GOOGLE ACCOUNT  ›  SECURITY', 540, 330, eob(seg(lt, 0.2, 0.5)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + sc, 'tock', { gain: 0.9 }); }

  // 7 · then 2-Step Verification, turn it on
  { const st = cut(7), tn = Wd('on', 7) - st;
    add({ id: 'S08', at: st, note: 'screen: 2-Step Verification row, blue Turn on button → green ✓ on "on"', draw(lt, d) {
      typing(sit, 0); const on = seg(lt, tn - 0.05, tn + 0.15); scr(lt, d, (g, w, h) => googleSec(g, w, h, 2, on));
      pill('2-STEP VERIFICATION › TURN ON', 540, 330, eob(seg(lt, 0.15, 0.45)), '#FFFFFF', 'rgba(12,14,20,0.8)', 54);
      checkRow('2-STEP: ON', 1190, seg(lt, tn, tn + 0.3), true);
    } });
    cue(st, 'whoosh', { gain: 0.35 }); cue(st + tn, 'pop', { gain: 0.6 }); }

  // 8 · Outlook: Microsoft account → Security → Two-step verification ON
  { const st = cut(8), sc = Wd('security', 8) - st;
    add({ id: 'S09', at: st, note: 'screen: Microsoft account, Security tab; two-step toggle flips ON', draw(lt, d) {
      typing(sit, 0); const on = seg(lt, sc + 0.3, sc + 0.6); scr(lt, d, (g, w, h) => msSec(g, w, h, on));
      pill('MICROSOFT ACCOUNT › SECURITY', 540, 330, eob(seg(lt, 0.15, 0.45)), '#FFFFFF', 'rgba(12,14,20,0.8)', 54);
    } });
    cue(st, 'whoosh', { gain: 0.35 }); cue(st + sc + 0.45, 'pop', { gain: 0.6 }); }

  // 9 · stolen password isn't enough → they'd need your phone (BLOCKED)
  { const st = cut(9), en = Wd('enough', 9) - st, pn = Wd("they'd", 9) - st + 0.25;
    add({ id: 'S10', at: st, note: 'dim room: scammer types your stolen password, correct, "Check your phone"; on "phone": your phone Is it you? → No → BLOCKED', draw(lt, d) {
      if (lt < pn - 0.25) {
        typing(bad, lt); QL.draw((g, w, h) => scammerLogin(g, w, h, seg(lt, 0.1, en + 0.4), false));
        cam.position.copy(lerpV(V3(1.0, 1.55, 0.15), V3(0.72, 1.4, -0.12), eio(lt / (pn - 0.25)))); cam.lookAt(0.3, 0.92, -1.0); dark(1.3, { aperture: 0.005, maxblur: 0.012 }); card((g, w, h) => scammerLogin(g, w, h, seg(lt, 0.1, en + 0.4), false), seg(lt, 0, 0.25));
        pill('STOLEN PASSWORD ✓', 540, 330, eob(seg(lt, 0.2, 0.5)), '#FF8A8A');
      } else {
        const l2 = lt - (pn - 0.25); typing(sit, 0); ph.draw((g, w, h) => promptScreen(g, w, h, seg(l2, 0.9, 1.1)));
        cam.position.copy(lerpV(V3(1.1, 1.5, -0.25), V3(1.0, 1.38, -0.4), eio(l2 / (d - pn + 0.25)))); cam.lookAt(0.78, 0.8, -0.78); inside(0.4, { aperture: 0.004 });
        phone2d(540, 800, 1.0, (g, w, h) => promptScreen(g, w, h, seg(l2, 0.9, 1.1)));
        stamp('BLOCKED', 540, 1150, seg(l2, 1.1, 1.35), 100, GREEN);
      }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 10; i++) cue(st + 0.15 + i * 0.08, 'tock', { gain: 0.2 }); cue(st + pn - 0.25, 'whoosh', { gain: 0.45 }); cue(st + pn + 0.7, 'pop', { gain: 0.6 }); cue(st + pn + 0.9, 'slam', { gain: 0.55 }); }

  // 10 · send this to someone who uses one password for everything
  { const st = cut(10), sn = Wd('send', 10) - st;
    add({ id: 'S11', at: st, note: 'front: student relaxed; share sheet: Send to Mum / Dad / Best mate / Nan', draw(lt, d) {
      seated(sit, { head: [4, 6 * Math.sin(lt * 1.5), 0], lid: 0.05 }); LT.draw((g, w, h) => googleSec(g, w, h, 2, 1)); inside(face(lt, d), { aperture: 0.004 });
      phone2d(540, lerp(1150, 800, eo(seg(lt, 0, 0.4))), 0.95, (g, w, h) => { g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); T(g, 'Send to…', 30, 120, 34, INK, 900);
        [['Mum', '#E87A8C'], ['Dad', '#3E7CC9'], ['Best mate', '#F2B233'], ['Nan', '#5E9A50']].forEach(([n, c], i) => { const y = 200 + i * 110, k = seg(lt, 0.5 + i * 0.25, 0.8 + i * 0.25); g.fillStyle = c; g.beginPath(); g.arc(70, y + 30, 34, 0, 7); g.fill(); T(g, n, 124, y + 30, 30, INK, 800);
          g.fillStyle = k > 0.5 ? GREEN : '#DDE2EA'; g.beginPath(); g.roundRect(250, y + 8, 84, 46, 23); g.fill(); T(g, k > 0.5 ? 'Sent' : 'Send', 292, y + 31, 20, k > 0.5 ? '#FFF' : INK, 800, 'center'); }); });
      pill('SEND THIS ↗', 540, 330, eob(seg(lt, sn, sn + 0.3)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + 0.65 + i * 0.25, 'pop', { gain: 0.35 }); }

  // 11 · comment KEY
  { const st = cut(11), ky = Wd('key', 11) - st;
    add({ id: 'S12', at: st, note: 'blurred room; COMMENT KEY card types the word on "KEY"', draw(lt, d) {
      seated(sit); const a = lerp(0, 0.15, eio(lt / d)); cam.position.set(1.9 - a, 1.55, 1.2 - a); cam.lookAt(-0.1, 0.95, -0.85); inside(5, { aperture: 0.012, maxblur: 0.016 });
      commentCard('KEY', seg(lt, ky - 0.4, ky + 0.6), "I'll DM you the step-by-step guide");
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ky - 0.2 + i * 0.12, 'tock', { gain: 0.4 }); }

  // 12 · tomorrow, Day two: has your email already leaked?
  { const st = cut(12), tw = Wd('two', 12) - st;
    add({ id: 'S13', at: st, note: 'screen: leaked list; card TOMORROW · DAY 2 / HAS YOUR EMAIL LEAKED?', draw(lt, d) {
      typing(sit, 0); LT.glow.color.set('#FF5566'); LT.draw((g, w, h) => leak(g, w, h, lt * 0.3)); shoulder(lt, d);
      titleCard('TOMORROW · DAY 2', 'HAS YOUR EMAIL LEAKED?', seg(lt, tw - 0.2, tw + 0.3), RED, 800);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + tw, 'thud', { gain: 0.5 }); }

  // 13 · follow: wide room, pull back; @SecureWithVikash
  { const st = cut(13);
    add({ id: 'S14', at: st, note: 'wide room, slow pull back; FOLLOW @SecureWithVikash', draw(lt, d) {
      LT.glow.color.set('#BFD9FF'); seated(sit, { spine: [-6, 0, 0], head: [-6, 12, 0] }); LT.draw((g, w, h) => googleSec(g, w, h, 2, 1));
      cam.position.copy(lerpV(V3(1.3, 1.7, 1.6), V3(1.6, 1.95, 2.4), eio(lt / d))); cam.lookAt(0.3, 1.0, -0.7); inside(2.4, { aperture: 0.0015 });
      pill('FOLLOW', 540, 1030, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1180, eob(seg(lt, 0.3, 0.6)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.15, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
