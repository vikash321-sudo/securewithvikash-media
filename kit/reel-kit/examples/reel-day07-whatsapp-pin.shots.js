// DAY 7/30 · STOP WHATSAPP TAKEOVERS (two-step verification PIN) : SecureWithVikash, Deep Dive 3D.
// Series reel opens as a scam moment (frame 1: "Would your WhatsApp open on HIS phone?"); the DAY 7/30 pill appears from 3 s.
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
const SERIES = 'DAY 7/30 · SECURE YOURSELF';
const WAG = '#25D366', WAD = '#075E54', WAB = '#ECE5DD', ME = '#DCF8C6';

function hookCard(l1, l2, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 4); const s = lerp(0.9, 1, eob(clamp(k * 2))); ctx.translate(540, 370); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(12,14,20,0.86)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-470, -130, 940, 260, 48); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 0, -48, 76, '#FFFFFF', 900, 'center'); T(ctx, l2, 0, 52, 76, YEL, 900, 'center'); ctx.restore();
}
/** two-line white card; each line shrinks to fit 820 px */
function fitCard(l1, l2, k, c2 = RED, y0 = 640) {
  if (k <= 0) return; ctx.save(); const y = lerp(y0 + 80, y0, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3);
  ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(90, y - 190, 900, 380, 46); ctx.fill(); ctx.shadowBlur = 0;
  const fit = (txt, max) => { let sz = max; ctx.font = `900 ${sz}px Inter`; while (ctx.measureText(txt).width > 820 && sz > 30) { sz -= 2; ctx.font = `900 ${sz}px Inter`; } return sz; };
  T(ctx, l1, 540, y - 75, fit(l1, 72), INK, 900, 'center'); T(ctx, l2, 540, y + 60, fit(l2, 84), c2, 900, 'center'); ctx.restore();
}

// ── phone screens (360 x 740) ──
function waHead(g, w, title, sub = '') {
  g.fillStyle = WAD; g.fillRect(0, 0, w, 130); T(g, title, sub ? 80 : 24, sub ? 78 : 90, 24, '#FFF', 800);
  if (sub) { g.fillStyle = '#CFD8DC'; g.beginPath(); g.arc(44, 88, 22, 0, 7); g.fill(); T(g, sub, 80, 108, 15, '#CDEDE6', 600); }
}
/** WhatsApp chat: list = [[text, mine, k(0-1 pop)]] */
function waChat(g, w, h, name, list, warn = 0) {
  g.fillStyle = WAB; g.fillRect(0, 0, w, h); waHead(g, w, name, 'online');
  let y = 170; for (const [txt, mine, k = 1] of list) { if (k <= 0) continue; const lines = txt.split('\n'); const bh = 26 + lines.length * 30; g.save(); g.globalAlpha = clamp(k * 3);
    g.font = '700 19px Inter'; const bw = Math.min(w - 70, Math.max(...lines.map((s) => g.measureText(s).width)) + 32); const x = mine ? w - 14 - bw : 14;
    g.fillStyle = mine ? ME : '#FFFFFF'; g.beginPath(); g.roundRect(x, y, bw, bh, 14); g.fill(); lines.forEach((s, i) => T(g, s, x + 16, y + 28 + i * 30, 19, INK, 700)); g.restore(); y += bh + 14; }
  if (warn > 0) { g.save(); g.globalAlpha = clamp(warn * 3); g.fillStyle = RED; g.beginPath(); g.roundRect(30, h - 150, w - 60, 70, 35); g.fill(); T(g, 'Not really Ben', w / 2, h - 115, 24, '#FFF', 900, 'center'); g.restore(); }
}
/** Ben's chat list (his real WhatsApp) */
function waList(g, w, h) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); waHead(g, w, 'WhatsApp');
  [['Mum', 'See you Sunday ❤️', '#E87A8C'], ['Football lads', 'Who\'s in Thursday?', '#3E7CC9'], ['Sophie', 'Haha yes!', '#F2B233'], ['Work', 'Rota for next week', '#5E9A50']].forEach(([n, m, c], i) => {
    const y = 190 + i * 100; g.fillStyle = c; g.beginPath(); g.arc(50, y, 30, 0, 7); g.fill(); T(g, n, 96, y - 14, 21, INK, 800); T(g, m, 96, y + 16, 16, '#667781', 600); });
}
function verifying(g, w, h) { g.fillStyle = '#22262E'; g.fillRect(0, 0, w, h); T(g, 'Verifying…', w / 2, 370, 26, '#FFF', 800, 'center'); }
/** live call with a caller bubble */
function callScr(g, w, h, t, bubble = null) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2B2F3A'); gr.addColorStop(1, '#14161C'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  T(g, 'Unknown caller', w / 2, 120, 22, '#C9CED8', 700, 'center'); T(g, '07••• ••• 219', w / 2, 165, 30, '#FFFFFF', 900, 'center'); T(g, `0:${String(Math.floor(t) % 60).padStart(2, '0')}`, w / 2, 205, 20, '#9AA3B2', 800, 'center');
  if (bubble) { g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(24, 260, w - 48, 170, 24); g.fill(); bubble.forEach((s, i) => T(g, s, w / 2, 305 + i * 40, 22, INK, 800, 'center')); }
  g.fillStyle = '#E5484D'; g.beginPath(); g.arc(w / 2, 640, 40, 0, 7); g.fill(); T(g, '✆', w / 2, 642, 34, '#FFF', 900, 'center');
}
/** the WhatsApp registration code text; read = the code being read out (highlight sweep 0-1) */
function codeSms(g, w, h, read = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, 120); T(g, 'Messages', w / 2, 80, 22, INK, 800, 'center');
  const y = 190; g.fillStyle = '#E9E9EB'; g.beginPath(); g.roundRect(16, y, 320, 200, 22); g.fill();
  T(g, 'Your WhatsApp code:', 32, y + 40, 20, INK, 700);
  if (read > 0) { g.fillStyle = '#FFE08A'; g.fillRect(28, y + 66, 200 * clamp(read), 50); }
  T(g, '739-204', 32, y + 92, 44, INK, 900); T(g, "Don't share this code", 32, y + 150, 18, RED, 800);
}
/** Ben's phone after the takeover: logged out */
function loggedOut(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); waHead(g, w, 'WhatsApp');
  g.save(); g.globalAlpha = clamp(k * 3); g.fillStyle = '#FDECEC'; g.beginPath(); g.roundRect(20, 200, w - 40, 300, 26); g.fill();
  T(g, '⚠', w / 2, 260, 56, RED, 900, 'center'); T(g, 'Your number is now', w / 2, 340, 21, INK, 800, 'center'); T(g, 'on another phone.', w / 2, 372, 21, INK, 800, 'center'); T(g, 'You are logged out.', w / 2, 430, 21, RED, 900, 'center'); g.restore();
}
/** WhatsApp settings walk: 0 Settings (Account), 1 Account (Two-step verification), 2 Two-step page (Turn on), 3 turned on */
function waSet(g, w, h, step, tap = 0) {
  g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, h); const hd = ['Settings', 'Account', 'Two-step verification', 'Two-step verification'][step]; T(g, hd, 24, 92, step >= 2 ? 24 : 30, INK, 900);
  if (step < 2) { const rows = step === 0 ? ['Account', 'Privacy', 'Chats', 'Notifications'] : ['Security notifications', 'Two-step verification', 'Email address', 'Change number'];
    const hi = step === 0 ? 0 : 1; rows.forEach((r, i) => { const y = 170 + i * 80; g.fillStyle = i === hi ? '#FFF4C2' : '#FFFFFF'; g.beginPath(); g.roundRect(14, y - 32, w - 28, 66, 14); g.fill(); T(g, r, 32, y, 19, INK, i === hi ? 900 : 700); T(g, '›', w - 34, y, 28, '#9AA3B2', 700, 'right'); }); return; }
  g.fillStyle = WAG; g.beginPath(); g.arc(w / 2, 230, 60, 0, 7); g.fill(); T(g, step === 3 ? '✓' : '•••', w / 2, 232, step === 3 ? 60 : 40, '#FFF', 900, 'center');
  T(g, 'Add extra security with', w / 2, 340, 18, '#5B6577', 700, 'center'); T(g, 'a PIN for your account', w / 2, 366, 18, '#5B6577', 700, 'center');
  if (step === 2) { g.fillStyle = tap > 0 ? '#1DA851' : WAG; g.beginPath(); g.roundRect(60, 440, w - 120, 64, 32); g.fill(); T(g, 'Turn on', w / 2, 472, 24, '#FFF', 900, 'center');
    if (tap > 0 && tap < 1) { g.fillStyle = 'rgba(0,0,0,0.22)'; g.beginPath(); g.arc(w / 2, 472, 40 * tap, 0, 7); g.fill(); } }
  else T(g, 'Two-step verification is on', w / 2, 470, 19, '#1DA851', 900, 'center');
}
/** PIN + email: n = digits typed (0-6), em = email typed (0-1) */
function pinScr(g, w, h, n, em) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, 'Create a 6-digit PIN', w / 2, 110, 24, INK, 900, 'center');
  for (let i = 0; i < 6; i++) { const x = w / 2 - 125 + i * 50; g.fillStyle = i < n ? WAD : '#D7DCE2'; g.beginPath(); g.arc(x, 190, i < n ? 14 : 10, 0, 7); g.fill(); }
  if (em > 0) { g.save(); g.globalAlpha = clamp(em * 3); T(g, 'Add your email address', w / 2, 300, 21, INK, 900, 'center'); T(g, 'so you can reset the PIN', w / 2, 330, 17, '#5B6577', 700, 'center');
    g.strokeStyle = WAG; g.lineWidth = 3; g.beginPath(); g.roundRect(30, 370, w - 60, 58, 14); g.stroke(); const s = 'ben@email.co.uk'; T(g, s.slice(0, Math.ceil(s.length * clamp(em * 1.4))), 46, 400, 19, INK, 700); g.restore(); }
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const x = 70 + c * 110, y = 500 + r * 58; g.fillStyle = '#F2F3F5'; g.beginPath(); g.roundRect(x - 44, y - 22, 88, 46, 12); g.fill(); const lab = r < 3 ? String(r * 3 + c + 1) : ['', '0', '⌫'][c]; T(g, lab, x, y + 2, 20, INK, 800, 'center'); }
}
/** the scammer's phone: asked for the PIN, blocked */
function pinWall(g, w, h, tries) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); waHead(g, w, 'Verifying +44 7•••');
  T(g, 'Two-step verification', w / 2, 200, 22, INK, 900, 'center'); T(g, 'Enter your 6-digit PIN', w / 2, 236, 18, '#5B6577', 700, 'center');
  for (let i = 0; i < 6; i++) { const x = w / 2 - 125 + i * 50; g.fillStyle = tries > 0 ? '#E5484D' : '#D7DCE2'; g.beginPath(); g.arc(x, 300, 11, 0, 7); g.fill(); }
  if (tries > 0) T(g, 'Wrong PIN', w / 2, 360, 22, RED, 900, 'center');
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill(SERIES); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const DIM = { ...IN, exposure: 0.72, warm: -0.02, vignette: 0.4 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.01, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.22, warm: 0.02 };
  // kitchen: Ben on his phone
  const K = SETS.kitchen(E);
  const ben = new Human({ skin: '#C68A64', shirt: '#3E7CC9', pants: '#2B3550', hair: '#2A1A10', iris: '#3A2618' }); K.scene.add(ben.group);
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); ben.arm.R.el.add(ph.group);
  const hold = (o = {}) => { ben.group.position.set(0.25, 0, -0.85); ben.group.rotation.set(0, 0, 0); ben.pose({ shR: [38, -32, 8], elR: 98, head: [30, -12, 0], spine: [6, -4, 0], ...o }); };
  const call = (o = {}) => { ben.group.position.set(0.25, 0, -0.85); ben.group.rotation.set(0, 0, 0); ben.pose({ shR: [-20, -40, 60], elR: 150, head: [6, -8, 4], spine: [4, -4, 0], ...o }); };
  const kit = (focus, x = {}) => { E.render(K.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.1, 0));
  const kBlur = (t, o = {}, x = {}) => { hold(o); const a = 0.75 - t * 0.055, r = 2.3 - 0.25 * Math.sin(t * 0.7); cam.position.set(0.25 + Math.sin(a) * r, 1.5 + 0.12 * Math.sin(t * 0.5), -0.85 + Math.cos(a) * r); cam.lookAt(0.25, 1.2, -0.85); kit(6, { aperture: 0.01, maxblur: 0.016, ...x }); };
  const kMed = (lt, d, pose = hold, o = {}) => { pose(o); const F = V3(0.25, 1.35, -0.85); cam.position.copy(lerpV(V3(1.3, 1.6, 2.3), V3(1.0, 1.55, 1.75), eio(lt / d))); cam.lookAt(F.x, F.y - 0.1, F.z); kit(cam.position.distanceTo(F)); };
  const kFace = (lt, d, o = {}) => { hold(o); const Hh = headW(ben); cam.position.copy(lerpV(V3(1.0, 1.42, 0.75), V3(0.85, 1.4, 0.45), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.18, Hh.z); kit(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const scr = (fn) => ph.draw(fn);
  // scammer's room: dim study, red-shirt figure with a phone on the desk
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#D9A07E', shirt: '#8E1D2C', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  const bph = CY.phone3d(); bph.group.rotation.x = -Math.PI / 2; bph.group.position.set(0.62, 0.785, -0.72); Q.scene.add(bph.group);
  const seated = (h, o = {}) => { h.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, shL: [42, 0, 10], shR: [42, 0, 10], elL: 55, elR: 55, spine: [6, 0, 0], head: [14, -14, 0], ...o }); h.hips.position.y = 0.66; };
  const lair = (lt, d) => { seated(bad); cam.position.copy(lerpV(V3(2.1, 1.75, 1.3), V3(1.8, 1.65, 1.0), eio(lt / d))); cam.lookAt(0.35, 1.0, -0.5); E.render(Q.scene, cam, { ...DIM, focus: 2.2, aperture: 0.003 }); BL(); };
  // Ben's mum at her front door with her phone
  const HF = CY.houseFront(E);
  const mum = new Human({ skin: '#E8B996', shirt: '#8E5EA2', pants: '#3A3F4F', hair: '#B9B4AE', iris: '#4A6A8A' }); mum.group.position.set(0.2, 0, 0.15); HF.scene.add(mum.group);
  const mph = CY.phone3d(); mph.group.rotation.set(-1.2, 0, 0); mph.group.position.set(0, -0.36, 0.06); mum.arm.R.el.add(mph.group);
  const SCAMCHAT = (k1, k2) => [['Hi Mum, it\'s me 👋', false, k1], ['Can you send me £400?\nIt\'s urgent', false, k2]];

  // 0 · HOOK
  { const st = cut(0), sw = 2.2;
    add({ id: 'S01', at: st, note: 'frame 1: hook card WOULD YOUR WHATSAPP OPEN ON HIS PHONE? over two phones: YOUR PHONE (Ben\'s chats) and A STRANGER\'S PHONE (red frame) that starts showing the same chats at 1 s; 2.2 s cut to Ben in the kitchen', draw(lt, d, t) {
      scr((g, w, h) => waList(g, w, h));
      if (lt < sw) { kBlur(t + 4); phone2d(300, 950, 0.78, (g, w, h) => waList(g, w, h)); phone2d(790, 950, 0.78, (g, w, h) => (lt > 1.0 ? waList(g, w, h) : verifying(g, w, h)));
        ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(790 - 160, 950 - 318, 320, 636, 46); ctx.stroke(); ctx.restore();
        pill('YOUR PHONE', 300, 1290, 1, '#FFFFFF', 'rgba(12,14,20,0.85)', 40); pill("A STRANGER'S PHONE", 790, 1290, 1, '#FF8A8A', 'rgba(12,14,20,0.85)', 40);
        hookCard('WOULD YOUR WHATSAPP', 'OPEN ON HIS PHONE?', 1); }
      else { kMed(lt - sw, d - sw, hold, { head: [28, -12, 0] }); pill('THIS IS BEN', 540, 330, eob(seg(lt, sw, sw + 0.3)), '#FFFFFF'); }
    } });
    cue(st, 'pop', { gain: 0.6 }); cue(st + 1.0, 'tock', { gain: 0.6 }); cue(st + sw, 'whoosh', { gain: 0.45 }); }

  // 1 · Ben read out a six-digit code to a friendly caller.
  { const st = cut(1), cd = Wd('code', 1) - st, fr = Wd('friendly', 1) - st;
    add({ id: 'S02', at: st, note: 'Ben on a call (phone at ear), medium push-in; insets: the WhatsApp code text 739-204 being read out (yellow sweep on "code") + the caller "Just read me the code, mate"; pills', draw(lt, d, t) {
      kMed(lt, d, call, { head: [6 + 2 * Math.sin(lt * 3), -8, 4] });
      phone2d(300, 1010, 0.6, (g, w, h) => codeSms(g, w, h, seg(lt, cd - 0.2, cd + 0.9)));
      phone2d(790, 1010, 0.6, (g, w, h) => callScr(g, w, h, lt + 12, ['"Just read me', 'the code, mate"']));
      pill('A "FRIENDLY" CALLER', 540, 330, eob(seg(lt, fr - 0.3, fr)), '#FFFFFF'); pill('BEN READS OUT THE CODE', 540, 410, eob(seg(lt, cd - 0.1, cd + 0.2)), '#FFD43B', 'rgba(12,14,20,0.85)', 46);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + cd, 'tock', { gain: 0.5 }); }

  // 2 · Seconds later, his WhatsApp opened on the scammer's phone.
  { const st = cut(2), op = Wd('opened', 2) - st;
    add({ id: 'S03', at: st, note: 'scammer\'s dim room (red-shirt figure at a desk); 2D: scammer phone fills with Ben\'s chats on "opened", Ben\'s phone shows LOGGED OUT', draw(lt, d, t) {
      bph.draw((g, w, h) => waList(g, w, h)); lair(lt, d);
      phone2d(320, 980, 0.66, (g, w, h) => loggedOut(g, w, h, seg(lt, op, op + 0.3))); pill('BEN', 320, 1300, 1, '#FFFFFF', 'rgba(12,14,20,0.85)', 40);
      phone2d(770, 980, 0.66, (g, w, h) => (lt > op - 0.1 ? waList(g, w, h) : verifying(g, w, h))); pill('SCAMMER', 770, 1300, 1, '#FF8A8A', 'rgba(12,14,20,0.85)', 40);
      pill("BEN'S WHATSAPP, ON HIS PHONE", 540, 330, eob(seg(lt, op - 0.1, op + 0.2)), '#FF8A8A');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + op, 'pop', { gain: 0.5 }); }

  // 3 · Then his chats asked his mum for money.
  { const st = cut(3), mu = Wd('mum', 3) - st, mo = Wd('money', 3) - st;
    add({ id: 'S04', at: st, note: 'Ben\'s mum at her front door reading her phone; 2D chat from "Ben": Hi Mum / Can you send me £400? It\'s urgent (on "money"), red NOT REALLY BEN', draw(lt, d, t) {
      mph.draw((g, w, h) => waChat(g, w, h, 'Ben', SCAMCHAT(1, 1)));
      mum.pose({ shR: [38, -32, 8], elR: 98, head: [30, -10, 0], spine: [6, -4, 0] });
      const F = V3(0.2, 1.35, 0.15); cam.position.copy(lerpV(V3(1.6, 1.55, 3.2), V3(1.2, 1.5, 2.4), eio(lt / d))); cam.lookAt(F.x, F.y - 0.1, F.z); E.render(HF.scene, cam, { ...OUT, focus: cam.position.distanceTo(F) }); BL();
      phone2d(790, 1000, 0.72, (g, w, h) => waChat(g, w, h, 'Ben', SCAMCHAT(seg(lt, mu - 0.5, mu - 0.2), seg(lt, mo - 0.3, mo)), seg(lt, mo + 0.5, mo + 0.8)));
      pill('A MESSAGE FROM "BEN"', 540, 330, eob(seg(lt, 0.05, 0.3)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + mu - 0.4, 'pop', { gain: 0.4 }); cue(st + mo, 'pop', { gain: 0.5 }); }

  // 4 · Day seven: stop WhatsApp takeovers.
  { const st = cut(4);
    add({ id: 'S05', at: st, note: 'Ben close, calm, in his kitchen; title card DAY 7: STOP WHATSAPP TAKEOVERS', draw(lt, d, t) {
      scr((g, w, h) => waList(g, w, h)); kFace(lt, d, { head: [24, -10, 0] }); fitCard('DAY 7: STOP', 'WHATSAPP TAKEOVERS', seg(lt, 0.05, 0.4), GREEN, 1020);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 0.3, 'sparkle', { gain: 0.45 }); }

  // 5 · Settings, Account, Two-step verification, Turn on.
  { const st = cut(5), w1 = Wd('account', 5) - st, w2 = Wd('verification', 5) - st, w3 = Wd('on', 5) - st;
    add({ id: 'S06', at: st, note: 'blurred kitchen; big phone walks WhatsApp: Settings → Account → Two-step verification → Turn on (tap on "on")', draw(lt, d, t) {
      kBlur(t + 3); const step = lt < w1 - 0.1 ? 0 : lt < w2 - 0.5 ? 1 : lt < w3 + 0.4 ? 2 : 3;
      phone2d(540, 900, 1.08, (g, w, h) => waSet(g, w, h, step, seg(lt, w3 - 0.1, w3 + 0.35)));
      pill('WHATSAPP', 540, 300, eob(seg(lt, 0, 0.3)), '#7CE0A3', 'rgba(12,14,20,0.85)', 52);
      pill(['Settings', 'Settings › Account', 'Account › Two-step verification', 'Two-step verification: ON'][step], 540, 375, 1, '#FFD43B', 'rgba(12,14,20,0.85)', 40);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + w1, 'tock', { gain: 0.4 }); cue(st + w2, 'tock', { gain: 0.4 }); cue(st + w3, 'pop', { gain: 0.6 }); }

  // 6 · Pick a six-digit PIN, and add your email as a backup.
  { const st = cut(6), pn = Wd('pin', 6) - st, em = Wd('email', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred kitchen; big phone: Create a 6-digit PIN, dots fill up to "PIN"; email field types on "email"', draw(lt, d, t) {
      kBlur(t + 5); const n = Math.min(6, Math.floor(6 * clamp((lt - 0.1) / Math.max(0.4, pn - 0.1))));
      phone2d(540, 880, 1.04, (g, w, h) => pinScr(g, w, h, n, seg(lt, em - 0.2, em + 0.9)));
      pill('6-DIGIT PIN', 540, 300, eob(seg(lt, pn - 0.2, pn + 0.1)), '#FFFFFF', 'rgba(12,14,20,0.85)', 52);
      pill('+ EMAIL, IN CASE YOU FORGET IT', 540, 375, eob(seg(lt, em - 0.1, em + 0.2)), '#7CE0A3', 'rgba(12,14,20,0.85)', 40);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 6; i++) cue(st + 0.15 + i * Math.max(0.4, pn - 0.1) / 6, 'tock', { gain: 0.3 }); cue(st + em, 'pop', { gain: 0.5 }); }

  // 7 · Now a text code alone can't open your WhatsApp.
  { const st = cut(7), al = Wd('alone', 7) - st, cn = Wd("can't", 7) - st;
    add({ id: 'S08', at: st, note: 'scammer\'s dim room; his phone asks for the 6-digit PIN, red dots WRONG PIN; stamp BLOCKED on "can\'t"', draw(lt, d, t) {
      bph.draw((g, w, h) => pinWall(g, w, h, lt > cn ? 1 : 0)); lair(lt, d);
      phone2d(540, 880, 0.95, (g, w, h) => pinWall(g, w, h, lt > cn - 0.1 ? 1 : 0)); pill('SCAMMER', 540, 470, 1, '#FF8A8A', 'rgba(12,14,20,0.85)', 40);
      checkRow('HE HAS THE TEXT CODE…', 1250, seg(lt, al - 0.3, al), true, 46); stamp('BLOCKED', 540, 880, seg(lt, cn, cn + 0.35), 120);
      pill('…BUT NOT YOUR PIN', 540, 330, eob(seg(lt, cn + 0.3, cn + 0.6)), '#7CE0A3');
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + cn, 'pop', { gain: 0.6 }); }

  // 8 · Comment PIN
  { const st = cut(8), ky = Wd('pin', 8) - st;
    add({ id: 'S09', at: st, note: 'blurred kitchen; COMMENT PIN card; pill SEND TO SOMEONE WHO LIVES ON WHATSAPP', draw(lt, d, t) {
      kBlur(t + 6); commentCard('PIN', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the steps");
      pill('↗ SEND TO SOMEONE WHO LIVES ON WHATSAPP', 540, 1190, eob(seg(lt, 0.8, 1.1)), '#FFD43B', 'rgba(12,14,20,0.8)', 38);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 9 · Tomorrow, Day eight + Follow
  { const st = cut(9), fo = Wd('follow', 9) - st;
    add({ id: 'S10', at: st, note: 'wide kitchen pull-back, Ben relaxed; card TOMORROW, DAY 8: THAT PARCEL TEXT IS FAKE; on "Follow" FOLLOW @SecureWithVikash', draw(lt, d, t) {
      scr((g, w, h) => waSet(g, w, h, 3)); hold({ shR: [12, -10, 8], elR: 40, head: [8, 0, 0] });
      cam.position.copy(lerpV(V3(1.4, 1.7, 2.4), V3(1.7, 1.95, 3.2), eio(lt / d))); cam.lookAt(0.25, 1.1, -0.85); kit(3.4, { aperture: 0.0015 });
      if (lt < fo - 0.1) fitCard('TOMORROW, DAY 8:', 'THAT PARCEL TEXT IS FAKE', seg(lt, 0.05, 0.4), RED, 960);
      else { pill('FOLLOW', 540, 900, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1040, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
