// DAY 12/30 · YOUR ROUTER'S FORGOTTEN PASSWORD : SecureWithVikash, Deep Dive 3D (bright study room, sunny street, dim stranger's room, x-ray router).
// Frame 1 = an email login on a laptop with the RIGHT address + WOULD YOU LOG IN HERE?; the DAY 12/30 pill from 3 s. Mail, router and card are simplified examples.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import { xrayMaterial } from './core/sets.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, fitCard, screenCard, finger, longHair, walkPose, sit } from './core/reelkit.js';

const URL1 = 'yourmail.example', IP = '192.168.1.254';
// ── laptop screens (880 x 560) ──
function bar(g, w, txt, ok = 0, caret = false) { g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 92); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(34 + i * 30, 46, 10, 0, 7); g.fill(); }); rr(g, 130, 16, w - 160, 60, 30, '#FFFFFF'); if (ok > 0) { g.strokeStyle = GREEN; g.lineWidth = 7; g.globalAlpha = clamp(ok * 2); g.beginPath(); g.roundRect(130, 16, w - 160, 60, 30); g.stroke(); g.globalAlpha = 1; } T(g, txt + (caret ? '|' : ''), 160, 48, 36, INK, 800); if (ok > 0) T(g, '✓', w - 66, 48, 42, GREEN, 900, 'center'); }
function mail(g, w, h, { txt = URL1, ok = 0, k = 0, caret = false, blank = false } = {}) { g.fillStyle = '#EEF3FA'; g.fillRect(0, 0, w, h); bar(g, w, txt, ok, caret); if (blank) return;
  rr(g, 190, 120, 500, 410, 26, '#FFFFFF'); T(g, '✉', 440, 172, 60, '#1D70B8', 900, 'center'); T(g, 'Sign in to your email', 440, 232, 36, INK, 900, 'center'); rr(g, 230, 268, 420, 66, 12, '#F1F3F7'); T(g, 'priya@yourmail', 252, 302, 29, INK, 800); rr(g, 230, 350, 420, 66, 12, '#F1F3F7'); T(g, '•'.repeat(Math.ceil(10 * k)), 252, 385, 38, INK, 900); rr(g, 230, 440, 420, 66, 33, '#1D70B8'); T(g, 'Sign in', 440, 475, 32, '#FFF', 900, 'center'); }
function stolen(g, w, h, k) { g.fillStyle = '#14161C'; g.fillRect(0, 0, w, h); g.fillStyle = RED; g.fillRect(0, 0, w, 90); T(g, 'NEW LOGIN RECEIVED', w / 2, 48, 46, '#FFF', 900, 'center'); rr(g, 60, 140, w - 120, 130, 18, '#232733'); T(g, 'Email', 90, 175, 26, '#9AA3B2', 800); T(g, 'priya@yourmail', 90, 225, 46, '#FFF', 900); rr(g, 60, 300, w - 120, 130, 18, '#232733'); T(g, 'Password', 90, 335, 26, '#9AA3B2', 800); T(g, '•'.repeat(Math.ceil(10 * clamp(k))), 90, 388, 56, '#FF8A8A', 900); T(g, 'This is not her email company', w / 2, 496, 34, '#FF8A8A', 900, 'center'); }
/** the router page. step 0 login, 1 admin password, 2 wifi password; k typing 0..1; done */
function router(g, w, h, step, k, done) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); bar(g, w, IP); g.fillStyle = INK; g.fillRect(0, 92, w, 74); T(g, step === 0 ? 'Your router  ›  Sign in' : 'Your router  ›  Settings', 44, 131, 34, '#FFF', 900);
  T(g, step === 0 ? 'Admin password (from the card)' : step === 1 ? 'New ADMIN password' : 'New WI-FI password', 60, 215, 32, '#5B6577', 900); g.strokeStyle = '#1D70B8'; g.lineWidth = 5; g.beginPath(); g.roundRect(60, 246, w - 120, 92, 16); g.stroke(); const q = step === 0 ? '••••••••' : step === 1 ? 'tulip-anchor-biscuit' : 'kettle-rocket-violin'; T(g, q.slice(0, Math.ceil(q.length * clamp(k))), 88, 295, 46, INK, 900);
  rr(g, 60, 400, w - 120, 100, 50, done ? GREEN : '#1D70B8'); T(g, done ? (step === 0 ? "You're in ✓" : 'Saved ✓') : step === 0 ? 'Sign in' : 'Save', w / 2, 452, 44, '#FFF', 900, 'center'); }
/** the settings card from the back of the router, drawn flat; hi = which row glows */
function setCard(cx, cy, s, k, hi) { if (k <= 0) return; ctx.save(); ctx.translate(cx, cy + (1 - eo(clamp(k))) * 220); ctx.rotate(-0.03); ctx.scale(s, s); ctx.globalAlpha = clamp(k * 3); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; rr(ctx, -420, -270, 840, 540, 36, '#FFFFFF'); ctx.shadowBlur = 0; ctx.save(); ctx.beginPath(); ctx.roundRect(-420, -270, 840, 540, 36); ctx.clip(); ctx.fillStyle = '#5B3FA0'; ctx.fillRect(-420, -270, 840, 110); ctx.restore(); T(ctx, 'ROUTER SETTINGS CARD', 0, -212, 48, '#FFF', 900, 'center');
  [['Wi-Fi password', 'a7f-k2m-9qd'], ['Router address', IP], ['Admin password', 'x4h8r2wz']].forEach(([a, b], i) => { const y = -88 + i * 122; if (i === hi) rr(ctx, -395, y - 52, 790, 104, 20, '#FFF0A8'); T(ctx, a, -370, y, 34, '#5B6577', 800); T(ctx, b, 375, y, 44, i === hi ? RED : INK, 900, 'right'); }); ctx.restore(); }
/** where the router sends her: laptop → router → real email (grey) or a stranger (red). k = the switch */
function routes(k, t) { const P = { lap: [200, 800], r: [540, 800], ok: [850, 600], bad: [850, 1010] }; ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(50, 440, 980, 780, 46); ctx.fill(); ctx.shadowBlur = 0;
  const ln = (a, b, c, w, dash) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); ctx.setLineDash([]); };
  ln(P.lap, P.r, INK, 14); ln(P.r, P.ok, k < 0.5 ? GREEN : '#CBD2DC', 14, k < 0.5 ? null : [4, 30]); if (k > 0.5) ln(P.r, P.bad, RED, 18); const dst = k > 0.5 ? P.bad : P.ok; for (let i = 0; i < 5; i++) { const q = ((i / 5) + t * 0.7) % 1, a = q < 0.5 ? P.lap : P.r, b = q < 0.5 ? P.r : dst, u = (q % 0.5) * 2; ctx.fillStyle = YEL; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(lerp(a[0], b[0], u), lerp(a[1], b[1], u), 17, 0, 7); ctx.fill(); ctx.stroke(); }
  const node = ([x, y], c, e, l) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 84, 0, 7); ctx.fill(); T(ctx, e, x, y + 4, 74, '#FFF', 900, 'center'); T(ctx, l, x, y + 122, 34, INK, 900, 'center'); };
  node(P.lap, '#1D70B8', '💻', 'PRIYA'); node(P.r, INK, '📶', 'HER ROUTER'); node(P.ok, k < 0.5 ? GREEN : '#AEB6C2', '✉️', 'HER EMAIL'); node(P.bad, k > 0.5 ? RED : '#CBD2DC', '👤', 'A STRANGER'); ctx.restore(); }
/** 10 little routers, 8 turn red */
function grid(k) { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(60, 560, 960, 560, 46); ctx.fill(); ctx.shadowBlur = 0; const n = Math.floor(clamp(k) * 8.01);
  for (let i = 0; i < 10; i++) { const x = 170 + (i % 5) * 185, y = 720 + Math.floor(i / 5) * 190, c = i < n ? RED : '#AEB6C2'; rr(ctx, x - 66, y - 36, 132, 76, 18, c); ctx.strokeStyle = c; ctx.lineWidth = 10; ctx.lineCap = 'round'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * 44, y - 36); ctx.lineTo(x + s * 56, y - 88); ctx.stroke(); } for (let j = 0; j < 3; j++) { ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(x - 30 + j * 30, y + 8, 7, 0, 7); ctx.fill(); } }
  T(ctx, 'UK survey of 3,242 people, Oct 2025', 540, 1062, 32, '#5B6577', 800, 'center'); ctx.restore(); }

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('DAY 12/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const DIM = { ...IN, exposure: 0.74, warm: -0.02, vignette: 0.4 };
  const look = { skin: '#A86F4A', shirt: '#2F9E8F', pants: '#3A3F55', hair: '#17100C', iris: '#2E1B10' };
  const R = CY.studyRoom(E), LT = R.laptop, pri = new Human(look); R.scene.add(pri.group); longHair(pri, look.hair);
  const RT = CY.router3d(); RT.group.position.set(0.82, 0.775, -1.0); RT.group.rotation.y = -0.25; R.scene.add(RT.group);
  const HF = CY.houseFront(E), pri2 = new Human(look); HF.scene.add(pri2.group); longHair(pri2, look.hair);
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#D9A07E', shirt: '#3B3F47', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  const XS = new THREE.Scene(); XS.background = new THREE.Color('#0D2A3C'); const XR = CY.router3d(xrayMaterial('#4FD1E8', 1.5)); XS.add(XR.group);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (a = 0, o = {}) => { pri.group.position.set(0.3, 0, -0.2); pri.group.rotation.set(0, Math.PI, 0); sit(pri, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], ...o }); };
  /** over her shoulder, blurred, as the backdrop of a screen card */
  const shoulder = (lt, d, type = 1) => { seat(type * Math.sin(lt * 18) * 4); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.72, 1.48, 0), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); room(1.4, { aperture: 0.004 }); };
  /** her face across the desk, laptop from behind */
  const face = (lt, d, o = {}) => { seat(0, { head: [12, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.75, 1.5, -1.25), V3(1.6, 1.46, -1.2), eio(lt / d))); cam.lookAt(0.28, 1.28, -0.2); room(1.65, { aperture: 0.003 }); };
  /** close on the real router */
  const rclose = (lt, d, x = 0) => { seat(); RT.leds(lt + x); cam.position.copy(lerpV(V3(0.98, 1.25, 0.75), V3(0.92, 1.12, 0.42), eio(clamp(lt / d)))); cam.lookAt(0.82, 0.9, -1.0); room(1.5, { aperture: 0.006 }); };
  const stand = (lt, d, o = {}) => { pri.group.position.set(-0.9, 0, 0.5); pri.group.rotation.set(0, 0.25, 0); pri.pose({ shL: [6, 0, 8], shR: [6, 0, 8], elL: 14, elR: 14, ...o }); pri.hips.position.y = 0.93; cam.position.copy(lerpV(V3(0.45, 1.6, 3.4), V3(0.15, 1.55, 2.85), eio(lt / d))); cam.lookAt(-0.78, 1.42, 0.5); room(2.6, { aperture: 0.01, maxblur: 0.016 }); };
  const dim = (q, d) => { const a = Math.sin(q * 16) * 4; sit(bad, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); cam.position.copy(lerpV(V3(2.1, 1.75, 1.3), V3(1.85, 1.66, 1.05), eio(q / d))); cam.lookAt(0.35, 1.13, -0.5); E.render(Q.scene, cam, { ...DIM, focus: 2.2 }); BL(); };

  // 0 · Would you log in here? Right address. But it goes to a stranger.
  { const st = cut(0), ri = Wd('right', 0) - st, bu = Wd('but', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: over Priya\'s shoulder, an email sign-in page, hook WOULD YOU LOG IN HERE?; on "Right address" the address bar glows green ✓; on "But" the stranger\'s dim room: NEW LOGIN RECEIVED', draw(lt, d, t) {
      if (lt < bu - 0.06) { const f = (g, w, h) => mail(g, w, h, { ok: seg(lt, ri - 0.1, ri + 0.15), k: seg(lt, 0.3, bu) }); LT.draw(f); shoulder(lt, bu); ctx.save(); const z = lerp(1, 1.04, lt / bu); ctx.translate(540, 900); ctx.scale(z, z); ctx.translate(-540, -900); screenCard(f, 1, 900); ctx.restore(); hookCard('WOULD YOU LOG IN HERE?', lt < ri - 0.1 ? 'LOOK CLOSELY' : 'RIGHT ADDRESS ✓', 1); }
      else { const f = (g, w, h) => stolen(g, w, h, seg(lt, bu + 0.1, d - 0.3)); Q.laptop.draw(f); dim(lt - bu, d - bu); screenCard(f, seg(lt, bu - 0.06, bu + 0.2), 930); stamp('IT GOES TO A STRANGER', 540, 420, seg(lt, bu + 0.35, bu + 0.6), 66); }
    } });
    cue(st + ri, 'pop', { gain: 0.4 }); cue(st + bu - 0.06, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 6; i++) cue(st + 0.35 + i * 0.2, 'tock', { gain: 0.15 }); }

  // 1 · Priya typed it herself. No bad link.
  { const st = cut(1), he = Wd('herself', 1) - st, no = Wd('no', 1) - st;
    add({ id: 'S02', at: st, note: 'the address bar types letter by letter: SHE TYPED IT HERSELF; on "No bad link" her puzzled face, row ✓ NO BAD LINK', draw(lt, d, t) {
      if (lt < no - 0.1) { const n = Math.ceil(URL1.length * seg(lt, 0.05, he + 0.35)), f = (g, w, h) => mail(g, w, h, { txt: URL1.slice(0, n), caret: true, blank: true }); LT.draw(f); shoulder(lt, no); screenCard(f, 1, 900); pill('SHE TYPED IT HERSELF', 540, 400, eob(seg(lt, he - 0.35, he - 0.05)), YEL, DARK, 58); }
      else { LT.draw((g, w, h) => mail(g, w, h)); face(lt - no, d - no, { head: [10, 8 * Math.sin((lt - no) * 4), 4], lid: -0.2 }); checkRow('NO BAD LINK', 1200, seg(lt, no - 0.05, no + 0.2), true, 62); pill('SO WHAT WENT WRONG?', 540, 340, eob(seg(lt, no + 0.35, no + 0.6)), '#FFFFFF', DARK, 54); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 8; i++) cue(st + 0.1 + i * 0.13, 'tock', { gain: 0.2 }); cue(st + no, 'pop', { gain: 0.45 }); }

  // 2 · Someone got into her router, and changed where it sends her. (TWIST)
  { const st = cut(2), ro = Wd('router', 2) - st, ch = Wd('changed', 2) - st, wh = Wd('where', 2) - st;
    add({ id: 'S03', at: st, note: 'push in on the home router on the desk; on "router" it turns to cyan glass with a red threat pulsing inside; on "changed" the map: laptop → router → her email, then the arrow flips to A STRANGER', draw(lt, d, t) {
      if (lt < ro - 0.1) { LT.draw((g, w, h) => mail(g, w, h)); rclose(lt, ro); pill('HER HOME ROUTER', 540, 400, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', DARK, 58); }
      else if (lt < ch - 0.1) { const q = lt - ro; XR.leds(t, '#FF6B6B'); XR.threat.scale.setScalar(0.85 + 0.25 * Math.sin(q * 12)); XR.threat.rotation.set(q * 2, q * 3, 0); XR.group.rotation.y = -0.25 + q * 0.5; cam.position.set(0.06, 0.3, lerp(1.1, 0.95, clamp(q))); cam.lookAt(0, 0.12, 0); E.render(XS, cam, { ...IN, exposure: 1, bloom: 0.45, bloomThreshold: 0.6, aperture: 0, focus: 1 }); BL(); pill('SOMEONE GOT IN', 540, 400, eob(seg(lt, ro, ro + 0.25)), '#FFFFFF', RED, 70); }
      else { rclose(2, 2, lt); routes(seg(lt, wh - 0.1, wh + 0.1), t); pill(lt < wh - 0.05 ? 'IT SENDS HER HERE' : 'NOW IT SENDS HER THERE', 540, 350, 1, '#FFFFFF', lt < wh - 0.05 ? GREEN : RED, 54); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ro - 0.1, 'zip', { gain: 0.4 }); cue(st + ch - 0.1, 'whoosh', { gain: 0.4 }); cue(st + wh, 'tock', { gain: 0.55 }); }

  // 3 · In one UK survey, most people had never changed that login.
  { const st = cut(3), mo = Wd('most', 3) - st, nv = Wd('never', 3) - st;
    add({ id: 'S04', at: st, note: 'sunny street of houses; ten little routers, eight turn red one by one; MORE THAN 8 IN 10 / KEPT THE DEFAULT LOGIN', draw(lt, d, t) {
      pri2.group.visible = false; cam.position.set(lerp(-1.2, 0.9, lt / d), 1.9, 10.5); cam.lookAt(lerp(-0.6, 0.5, lt / d), 1.7, 0); E.render(HF.scene, cam, { ...OUT, focus: 5, aperture: 0.004 }); BL();
      grid(seg(lt, mo - 0.1, nv + 0.5)); if (lt < mo) pill('HOW MANY CHANGED IT?', 540, 420, eob(seg(lt, 0.1, 0.4)), YEL, DARK, 56); else { pill('MORE THAN 8 IN 10', 540, 360, eob(seg(lt, mo, mo + 0.3)), '#FFFFFF', RED, 74); pill('KEPT THE DEFAULT LOGIN', 540, 485, eob(seg(lt, nv - 0.1, nv + 0.2)), '#FFFFFF', DARK, 50); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 8; i++) cue(st + mo + i * 0.17, 'tock', { gain: 0.25 }); cue(st + nv, 'pop', { gain: 0.45 }); }

  // 4 · So find the card on your router. Type its address in your browser, and sign in.
  { const st = cut(4), ca = Wd('card', 4) - st, ty = Wd('type', 4) - st, br = Wd('browser', 4) - st, si = Wd('sign', 4) - st;
    add({ id: 'S05', at: st, note: 'the router; on "card" its settings card slides out: router address + admin password; on "Type" the laptop: 192.168.1.254 types into the address bar; on "sign in" the router page opens, You\'re in ✓', draw(lt, d, t) {
      if (lt < ty - 0.08) { rclose(lt, ty); setCard(540, 850, 1.04, seg(lt, ca - 0.25, ca + 0.1), lt > ca + 0.55 ? 1 : -1); pill('1. FIND THE CARD', 540, 370, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', GREEN, 66); }
      else { const f = (g, w, h) => lt < br + 0.35 ? mail(g, w, h, { txt: IP.slice(0, Math.ceil(IP.length * seg(lt, ty + 0.1, br + 0.1))), caret: true, blank: true }) : router(g, w, h, 0, seg(lt, br + 0.35, si), lt > si + 0.15); LT.draw(f); shoulder(lt - ty, d - ty); screenCard(f, seg(lt, ty - 0.08, ty + 0.15), 900); pill(lt < si - 0.1 ? '2. TYPE ITS ADDRESS' : '3. SIGN IN', 540, 400, 1, '#FFFFFF', GREEN, 64); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + ca - 0.2, 'zip', { gain: 0.35 }); cue(st + ty - 0.08, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 7; i++) cue(st + ty + 0.15 + i * 0.14, 'tock', { gain: 0.2 }); cue(st + si + 0.15, 'pop', { gain: 0.45 }); }

  // 5 · Change the admin password, then the Wi-Fi one. Use three random words.
  { const st = cut(5), pw = Wd('password', 5) - st, th = Wd('then', 5) - st, on = Wd('one', 5) - st, us = Wd('use', 5) - st, ra = Wd('random', 5) - st, wo = Wd('words', 5) - st, tr = Wd('three', 5) - st;
    add({ id: 'S06', at: st, note: 'router page: new ADMIN password types, Saved ✓; on "then" the new WI-FI password, Saved ✓; on "Use" Priya relaxed, three word tiles pop: TULIP · ANCHOR · BISCUIT', draw(lt, d, t) {
      if (lt < us - 0.1) { const a = lt < th - 0.05, f = (g, w, h) => router(g, w, h, a ? 1 : 2, a ? seg(lt, 0.1, pw + 0.3) : seg(lt, th, on + 0.1), a ? lt > pw + 0.4 : lt > on + 0.18); LT.draw(f); shoulder(lt, us); screenCard(f, 1, 900); pill(a ? 'FIRST: ADMIN PASSWORD' : 'THEN: WI-FI PASSWORD', 540, 400, 1, '#FFFFFF', GREEN, 56); }
      else { stand(lt - us, d - us, { head: [2, -8, 0] }); [['TULIP', tr], ['ANCHOR', ra], ['BISCUIT', wo]].forEach(([w, a], i) => { const k = eob(seg(lt, a - 0.1, a + 0.15)); if (k > 0) { ctx.save(); ctx.translate(540, 900 + i * 165); ctx.rotate([-0.03, 0.02, -0.02][i]); ctx.scale(k, k); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 26; rr(ctx, -270, -68, 540, 136, 34, YEL); ctx.shadowBlur = 0; T(ctx, w, 0, 5, 88, INK, 900, 'center'); ctx.restore(); } }); pill('3 RANDOM WORDS', 540, 340, eob(seg(lt, us, us + 0.3)), '#FFFFFF', GREEN, 70); }
    } });
    cue(st, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 6; i++) cue(st + 0.15 + i * 0.15, 'tock', { gain: 0.2 }); cue(st + pw + 0.4, 'pop', { gain: 0.4 }); cue(st + on + 0.18, 'pop', { gain: 0.4 }); cue(st + us - 0.1, 'whoosh', { gain: 0.35 }); [tr, ra, wo].forEach((x) => cue(st + x, 'pop', { gain: 0.35 })); }

  // 6 · Comment ROUTER
  { const st = cut(6), ky = Wd('router', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred room; COMMENT ROUTER card ("I\'ll DM you the steps")', draw(lt, d, t) { stand(lt, d); commentCard('ROUTER', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the steps"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 6; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.3 }); }

  // 7 · That's Day twelve. Tomorrow: lose your phone, keep your photos. Follow for more.
  { const st = cut(7), tm = Wd('tomorrow', 7) - st, fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'sunny street: Priya walks out toward us; DAY 12: DONE ✓, then TOMORROW · DAY 13 / LOSE YOUR PHONE, KEEP YOUR PHOTOS, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      pri2.group.visible = true; pri2.group.rotation.set(0, 0.1, 0); pri2.group.position.set(0, 0, 0.1 + lt * 0.55); walkPose(pri2, lt * 5); cam.position.set(0.45 + lt * 0.03, 1.6, 7.8 + lt * 0.25); cam.lookAt(0.1, 1.5, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < tm - 0.1) pill('DAY 12: DONE ✓', 540, 420, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', GREEN, 78);
      else if (lt < fo - 0.1) { fitCard('LOSE YOUR PHONE,', 'KEEP YOUR PHOTOS', seg(lt, tm - 0.1, tm + 0.25), RED, 560); pill('TOMORROW · DAY 13', 540, 310, eob(seg(lt, tm - 0.1, tm + 0.2)), YEL, DARK, 52); }
      else { pill('FOLLOW', 540, 420, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 560, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + tm, 'pop', { gain: 0.45 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
