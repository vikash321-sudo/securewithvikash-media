// DAY 18/30 · WOULD YOUR HOME WI-FI STOP THIS LINK? (Quad9 safe DNS) : SecureWithVikash, Deep Dive 3D (bright study room, x-ray router).
// Frame 1 = Leo's laptop with a game chat "FREE COINS" link + hook WOULD YOUR WI-FI / STOP THIS LINK?; DAY 18/30 pill from 3 s.
// Leo, the chat and the site name are made-up examples. Steps from docs.quad9.net (Android Private DNS) and quad9.net service addresses (22 Dec 2026).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import { xrayMaterial } from './core/sets.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, screenCard, finger, sit } from './core/reelkit.js';

const BAD = 'free-coins-now.xyz', GREY = '#F2F2F7';
function bar(g, w, txt, col = INK) { g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 92); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(34 + i * 30, 46, 10, 0, 7); g.fill(); }); rr(g, 130, 16, w - 160, 60, 30, '#FFFFFF'); T(g, txt, 160, 48, 34, col, 800); }
/** game chat with a link bubble; hot = link glow, tap = finger */
function chat(g, w, h, hot = 0, tap = 0) {
  g.fillStyle = '#2B2D42'; g.fillRect(0, 0, w, h); g.fillStyle = '#3D405B'; g.fillRect(0, 0, w, 80); T(g, '🎮  Squad chat', 30, 42, 34, '#FFF', 900);
  rr(g, 30, 110, 470, 76, 22, '#4A4E69'); T(g, 'Max: gg that was close 😂', 54, 148, 28, '#FFF', 700);
  rr(g, 30, 210, 600, 76, 22, '#4A4E69'); T(g, 'Ty: anyone up for another round?', 54, 248, 28, '#FFF', 700);
  rr(g, 30, 312, 760, 200, 26, '#FFFFFF'); if (hot > 0) { g.strokeStyle = `rgba(255,212,59,${clamp(hot)})`; g.lineWidth = 10; g.beginPath(); g.roundRect(30, 312, 760, 200, 26); g.stroke(); }
  T(g, 'Giveaway_Bot:', 60, 352, 26, '#7A7F99', 800); T(g, '🪙 FREE COINS! Claim 10,000 now', 60, 400, 34, INK, 900); T(g, BAD + '/claim', 60, 456, 32, '#1D70B8', 800); g.fillStyle = '#1D70B8'; g.fillRect(60, 476, 420, 3);
  if (tap > 0) finger(g, 300, 456, tap);
}
/** the scam page that opens */
function scam(g, w, h) { g.fillStyle = '#FFF6E5'; g.fillRect(0, 0, w, h); bar(g, w, BAD + '/claim', RED); T(g, '🪙 CLAIM 10,000 COINS', w / 2, 160, 46, '#C77700', 900, 'center'); rr(g, 190, 210, 500, 66, 12, '#FFFFFF'); T(g, 'Game username', 212, 244, 28, '#8A8F99', 700); rr(g, 190, 292, 500, 66, 12, '#FFFFFF'); T(g, 'Password', 212, 326, 28, '#8A8F99', 700); rr(g, 190, 374, 500, 66, 12, '#FFFFFF'); T(g, "Parent's card number", 212, 408, 28, '#8A8F99', 700); rr(g, 190, 462, 500, 70, 35, '#F08C00'); T(g, 'CLAIM NOW', w / 2, 497, 32, '#FFF', 900, 'center'); }
/** the blocked page */
function blocked(g, w, h) { g.fillStyle = '#F4F7F5'; g.fillRect(0, 0, w, h); bar(g, w, BAD + '/claim', '#8A8F99'); g.fillStyle = GREEN; g.beginPath(); g.arc(w / 2, 220, 70, 0, 7); g.fill(); T(g, '🛡', w / 2, 224, 70, '#FFF', 900, 'center'); T(g, "This site can't be reached", w / 2, 350, 40, INK, 900, 'center'); T(g, 'Blocked: known scam site', w / 2, 410, 32, GREEN, 900, 'center'); }
/** router admin page: DNS fields; k typing 0..1, done */
function routerDns(g, w, h, k, done) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); bar(g, w, '192.168.1.1'); g.fillStyle = INK; g.fillRect(0, 92, w, 74); T(g, 'Your router  ›  Internet  ›  DNS', 44, 131, 32, '#FFF', 900);
  T(g, 'Primary DNS', 60, 212, 30, '#5B6577', 900); g.strokeStyle = '#1D70B8'; g.lineWidth = 5; g.beginPath(); g.roundRect(60, 236, w - 120, 84, 16); g.stroke(); const a = '9.9.9.9'; T(g, a.slice(0, Math.ceil(a.length * clamp(k * 1.6))), 88, 280, 46, INK, 900);
  T(g, 'Secondary DNS', 60, 352, 30, '#5B6577', 900); g.beginPath(); g.roundRect(60, 376, w - 120, 70, 16); g.stroke(); const b = '149.112.112.112'; T(g, b.slice(0, Math.ceil(b.length * clamp(k * 1.6 - 0.6))), 88, 413, 38, INK, 900);
  rr(g, 60, 470, w - 120, 70, 35, done ? GREEN : '#1D70B8'); T(g, done ? 'Saved ✓' : 'Save', w / 2, 505, 34, '#FFF', 900, 'center'); }
/** Android Private DNS screen. step 0 options, 1 hostname typing k, done */
function privDns(g, w, h, step, k, done) { g.fillStyle = GREY; g.fillRect(0, 0, w, h); T(g, '‹  Private DNS', 24, 100, 32, '#111', 900);
  const opt = (y, txt, on) => { g.strokeStyle = on ? '#1A73E8' : '#9AA0A6'; g.lineWidth = 4; g.beginPath(); g.arc(46, y, 14, 0, 7); g.stroke(); if (on) { g.fillStyle = '#1A73E8'; g.beginPath(); g.arc(46, y, 8, 0, 7); g.fill(); } T(g, txt, 76, y, 20, '#111', 700); };
  rr(g, 12, 150, w - 24, 300, 20, '#FFF'); opt(200, 'Off', false); opt(262, 'Automatic', step === 0); opt(324, 'Private DNS provider hostname', step > 0);
  if (step > 0) { g.strokeStyle = '#1A73E8'; g.lineWidth = 3; g.beginPath(); g.roundRect(40, 356, w - 80, 56, 10); g.stroke(); const s = 'dns.quad9.net'; T(g, s.slice(0, Math.ceil(s.length * clamp(k))), 56, 385, 22, '#111', 800); }
  rr(g, w - 140, 480, 116, 54, 27, done ? GREEN : '#1A73E8'); T(g, done ? 'Saved' : 'Save', w - 82, 507, 20, '#FFF', 900, 'center'); }
/** website check list: a site name, then a tick (allowed) or red BLOCKED */
function siteRow(txt, y, p, ok) { checkRow(txt + (ok ? '' : '  ·  BLOCKED'), y, p, ok, 46); }

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('DAY 18/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.03 };
  const look = { skin: '#E2B596', shirt: '#E2703A', pants: '#3A3F55', hair: '#6B4226', iris: '#3A5A2E' };
  const R = CY.studyRoom(E), LT = R.laptop, leo = new Human(look); R.scene.add(leo.group);
  const RT = CY.router3d(); RT.group.position.set(0.95, 0.775, -1.05); RT.group.rotation.y = -0.3; R.scene.add(RT.group);
  const XS = new THREE.Scene(); XS.background = new THREE.Color('#0D2A3C'); const XR = CY.router3d(xrayMaterial('#4FD1E8', 1.5)); XS.add(XR.group);
  const xl = new THREE.HemisphereLight('#FFFFFF', '#203040', 1.2); XS.add(xl);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (a = 0, o = {}) => { leo.group.position.set(0.3, 0, -0.2); leo.group.rotation.set(0, Math.PI, 0); sit(leo, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], ...o }); };
  const shoulder = (lt, d, type = 1) => { seat(type * Math.sin(lt * 18) * 4); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.72, 1.48, 0), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.92, -1.0); room(1.4, { aperture: 0.004 }); };
  const face = (lt, d, o = {}) => { seat(0, { head: [12, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.75, 1.5, -1.25), V3(1.6, 1.46, -1.2), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65, { aperture: 0.003 }); };
  const rclose = (lt, d, x = 0) => { seat(); RT.leds(lt + x); cam.position.copy(lerpV(V3(1.15, 1.2, 0.6), V3(1.05, 1.08, 0.25), eio(clamp(lt / d)))); cam.lookAt(0.95, 0.9, -1.05); room(1.45, { aperture: 0.006 }); };
  const xray = (lt, d, col) => { XR.group.rotation.y = -0.5 + lt * 0.35; XR.threat.visible = !!col; if (col) XR.threat.material.color.set(col); XR.threat.scale.setScalar(1 + 0.15 * Math.sin(lt * 8)); cam.position.copy(lerpV(V3(0, 0.2, 0.9), V3(0, 0.18, 0.7), eio(clamp(lt / d)))); cam.lookAt(0, 0.15, 0); E.render(XS, cam, { exposure: 1.0, bloom: 0.5, bloomThreshold: 0.5, vignette: 0.4, focus: 0.75, aperture: 0.002, maxblur: 0.008 }); BL(); };

  // 0 · Would your home Wi-Fi stop this link?
  { const st = cut(0), li = Wd('link', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: over Leo\'s shoulder, a game chat on his laptop with a FREE COINS link (glows on "link"); hook WOULD YOUR WI-FI / STOP THIS LINK?', draw(lt, d, t) {
      const f = (g, w, h) => chat(g, w, h, seg(lt, li - 0.4, li)); LT.draw(f); shoulder(lt, d); const z = lerp(1, 1.04, lt / d); ctx.save(); ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-540, -960); screenCard(f, 1, 960); ctx.restore();
      hookCard('WOULD YOUR WI-FI', 'STOP THIS LINK?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + li - 0.3, 'tock', { gain: 0.35 }); }

  // 1 · Leo taps a link in a game chat. Free coins.
  { const st = cut(1), tp = Wd('taps', 1) - st, fr = Wd('free', 1) - st;
    add({ id: 'S02', at: st, note: 'Leo\'s face lit by the laptop; then the chat close-up, his finger taps the link; pill FREE COINS 🪙', draw(lt, d, t) {
      if (lt < tp + 0.1) { LT.draw((g, w, h) => chat(g, w, h, 1)); face(lt, tp + 0.1, { head: [14, 0, 0] }); pill('LEO, 14', 540, 340, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', DARK, 60); }
      else { const f = (g, w, h) => chat(g, w, h, 1, seg(lt, tp + 0.2, tp + 0.5)); LT.draw(f); shoulder(lt + 1, d + 1); screenCard(f, 1, 960); pill('FREE COINS 🪙', 540, 400, eob(seg(lt, fr - 0.2, fr + 0.1)), INK, YEL, 64); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + tp + 0.3, 'tock', { gain: 0.45 }); cue(st + fr, 'pop', { gain: 0.4 }); }

  // 2 · But it's a known scam site, and it just opens.
  { const st = cut(2), sc = Wd('scam', 2) - st, op = Wd('opens', 2) - st;
    add({ id: 'S03', at: st, note: 'the scam page opens on his screen asking for username, password and a parent\'s card; stamp KNOWN SCAM SITE; pill IT JUST OPENS', draw(lt, d, t) {
      LT.draw(scam); shoulder(lt + 2, d + 2); screenCard(scam, seg(lt, 0, 0.25), 960); stamp('KNOWN SCAM SITE', 540, 620, seg(lt, sc - 0.15, sc + 0.15), 70);
      pill('…AND IT JUST OPENS', 540, 400, eob(seg(lt, op - 0.2, op + 0.1)), '#FFFFFF', RED, 60);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + sc - 0.1, 'pop', { gain: 0.45 }); cue(st + op, 'tock', { gain: 0.35 }); }

  // 3 · One free setting could have stopped it.
  { const st = cut(3), fr = Wd('free', 3) - st, sp = Wd('stopped', 3) - st;
    add({ id: 'S04', at: st, note: 'push in on the family router on the desk, LEDs blinking; pill ONE FREE SETTING; green tick ring on "stopped"', draw(lt, d, t) {
      rclose(lt, d); pill('ONE FREE SETTING', 540, 400, eob(seg(lt, fr - 0.2, fr + 0.1)), '#FFFFFF', GREEN, 64); pill('IN YOUR ROUTER', 540, 520, eob(seg(lt, sp - 0.3, sp)), INK, YEL, 54);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + fr, 'pop', { gain: 0.4 }); cue(st + sp, 'sparkle', { gain: 0.35 }); }

  // 4 · It checks every website against lists of known scam sites, and blocks the bad ones.
  { const st = cut(4), ch = Wd('checks', 4) - st, ls = Wd('lists', 4) - st, bl = Wd('blocks', 4) - st;
    add({ id: 'S05', at: st, note: 'x-ray: the router turns to cyan glass; three website rows check in: bbc.co.uk ✓, nhs.uk ✓, then free-coins-now.xyz ✗ BLOCKED on "blocks" (the core inside glows red then green)', draw(lt, d, t) {
      const bad = lt > bl; xray(lt, d, bad ? '#37C871' : lt > ls ? '#FF3B3B' : null);
      pill('CHECKS EVERY WEBSITE', 540, 340, eob(seg(lt, ch - 0.2, ch + 0.1)), '#FFFFFF', DARK, 58);
      siteRow('bbc.co.uk', 820, seg(lt, ch + 0.2, ch + 0.5), true); siteRow('nhs.uk', 990, seg(lt, ls - 0.3, ls), true); siteRow(BAD, 1160, seg(lt, bl - 0.25, bl + 0.05), false);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + ch + 0.2, 'pop', { gain: 0.35 }); cue(st + ls - 0.3, 'pop', { gain: 0.35 }); cue(st + bl - 0.2, 'tock', { gain: 0.45 }); }

  // 5 · It's called Quad9. In your router settings, if it lets you, set the DNS to nine, nine, nine, nine.
  { const st = cut(5), q9 = Wd('quad9', 5) - st, ro = Wd('router', 5) - st, ifw = Wd('if', 5) - st, ni = Wd('nine', 5) - st;
    add({ id: 'S06', at: st, note: 'Leo at the laptop: big pill QUAD9 · FREE; then the router page Internet › DNS, Primary DNS types 9.9.9.9 and secondary 149.112.112.112, Save → Saved ✓; small pill IF YOUR ROUTER LETS YOU', draw(lt, d, t) {
      if (lt < ro - 0.2) { LT.draw((g, w, h) => routerDns(g, w, h, 0, false)); face(lt, ro, { head: [8, -8, 0] }); pill('QUAD9', 540, 380, eob(seg(lt, q9 - 0.25, q9)), '#FFFFFF', GREEN, 96); pill('FREE · BLOCKS SCAM SITES', 540, 520, eob(seg(lt, q9 + 0.1, q9 + 0.4)), INK, YEL, 50); }
      else { const k = seg(lt, ni - 0.1, d - 1.2), f = (g, w, h) => routerDns(g, w, h, k, lt > d - 0.9); LT.draw(f); shoulder(lt, d); screenCard(f, 1, 960); pill('ROUTER SETTINGS › DNS', 540, 400, eob(seg(lt, ro - 0.2, ro + 0.1)), '#FFFFFF', GREEN, 56); pill('IF YOUR ROUTER LETS YOU', 540, 520, eob(seg(lt, ifw - 0.2, ifw + 0.1)), INK, YEL, 44); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + q9, 'sparkle', { gain: 0.4 }); cue(st + ro - 0.2, 'whoosh', { gain: 0.3 }); for (let i = 0; i < 6; i++) cue(st + ni + i * 0.25, 'tock', { gain: 0.2 }); cue(cut(6) - 0.9, 'sparkle', { gain: 0.35 }); }

  // 6 · On Android, search Settings for Private DNS, and type dns dot quad9 dot net.
  { const st = cut(6), pr = Wd('private', 6) - st, ty = Wd('type', 6) - st;
    add({ id: 'S07', at: st, note: 'room blurred; big Android phone: Private DNS screen, "Private DNS provider hostname" gets picked on "Private", hostname types dns.quad9.net, Save → Saved; pill ANDROID: PRIVATE DNS', draw(lt, d, t) {
      seat(); cam.position.set(1.4, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 });
      const step = lt < pr + 0.2 ? 0 : 1; phone2d(540, 980, 1.04, (g, w, h) => privDns(g, w, h, step, seg(lt, ty, d - 0.9), lt > d - 0.7));
      if (step === 1 && lt < pr + 0.8) finger(ctx, 400, 980 + (324 - 370) * 1.04, seg(lt, pr + 0.2, pr + 0.5));
      pill(lt < pr - 0.2 ? 'ANDROID' : 'SETTINGS › PRIVATE DNS', 540, 360, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', GREEN, 56);
      if (lt > d - 0.7) stamp('ON ✓', 830, 1300, seg(lt, d - 0.7, d - 0.4), 80, GREEN, 0.08);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + pr + 0.3, 'tock', { gain: 0.35 }); for (let i = 0; i < 6; i++) cue(st + ty + i * 0.2, 'tock', { gain: 0.18 }); cue(cut(7) - 0.7, 'sparkle', { gain: 0.4 }); }

  // 7 · Comment SHIELD
  { const st = cut(7), ky = Wd('shield', 7) - st, ip = Wd('iphone', 7) - st;
    add({ id: 'S08', at: st, note: 'room blurred; COMMENT SHIELD card ("I\'ll DM you the steps"); pill + iPHONE STEPS on "iPhone"', draw(lt, d, t) {
      seat(); cam.position.set(1.4 - lt * 0.05, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 });
      commentCard('SHIELD', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the steps"); pill('+ iPHONE STEPS', 540, 1300, eob(seg(lt, ip - 0.2, ip + 0.1)), INK, YEL, 54);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 6; i++) cue(st + ky - 0.2 + i * 0.07, 'tock', { gain: 0.25 }); cue(st + ip, 'pop', { gain: 0.35 }); }

  // 8 · That's Day eighteen. Tomorrow: the bank will never ask you this. Follow for more.
  { const st = cut(8), dy = Wd('day', 8) - st, tm = Wd('tomorrow', 8) - st, fo = Wd('follow', 8) - st;
    add({ id: 'S09', at: st, note: 'Leo taps the same link again: his laptop now shows the green "blocked: known scam site" page; camera pulls back wide over the room; pills DAY 18 ✓ DONE, TOMORROW: THE BANK WILL NEVER ASK YOU THIS, FOLLOW @SecureWithVikash', draw(lt, d, t) {
      LT.draw(blocked);
      if (lt < tm - 0.15) { shoulder(lt, tm); screenCard(blocked, seg(lt, 0, 0.25), 960); pill('DAY 18 ✓ DONE', 540, 400, eob(seg(lt, dy - 0.15, dy + 0.15)), '#FFFFFF', GREEN, 70); }
      else { const q = lt - tm; seat(); cam.position.copy(lerpV(V3(1.6, 1.7, 1.6), V3(1.9, 1.85, 2.4), eio(clamp(q / (d - tm))))); cam.lookAt(0.3, 1.0, -0.7); room(2.4, { aperture: 0.002 });
        if (lt < fo - 0.1) { pill('TOMORROW:', 540, 360, eob(seg(lt, tm - 0.15, tm + 0.15)), INK, YEL, 60); pill('THE BANK WILL NEVER', 540, 480, eob(seg(lt, tm + 0.2, tm + 0.5)), '#FFFFFF', DARK, 54); pill('ASK YOU THIS', 540, 580, eob(seg(lt, tm + 0.35, tm + 0.65)), '#FFFFFF', DARK, 54); }
        else { pill('FOLLOW', 540, 400, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 540, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); } }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy, 'sparkle', { gain: 0.4 }); cue(st + tm, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
