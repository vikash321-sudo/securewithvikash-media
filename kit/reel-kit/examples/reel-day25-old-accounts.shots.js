// DAY 25/30 · SECURE YOURSELF · DELETE OLD ACCOUNTS : SecureWithVikash, Deep Dive 3D (bright study room, dim scammer room, sunny house front).
// Frame 1 = Ben's phone: "New sign-in to your email" from a site he forgot + hook YOU FORGOT THIS ACCOUNT / HACKERS DIDN'T; DAY pill from 3 s.
// Ben, "ShopZone" and every address are made up. Sources: Privacy Guides (account deletion), JustDeleteMe (justdeleteme.xyz), NCSC.
// The JustDeleteMe screen is a simple drawn directory card, not a copy of the real site.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, titleCard, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, screenCard, finger, walkPose, sit } from './core/reelkit.js';

/** Ben's phone lock screen with alerts (360x740); n = how many alerts */
function alerts(g, w, h, n = 2) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7FB3E0'); gr.addColorStop(1, '#3D6E9E'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  T(g, '9:41', w / 2, 170, 88, '#FFF', 300, 'center'); T(g, 'Thursday 31 December', w / 2, 236, 22, '#EAF2FB', 700, 'center');
  const a = (y, ic, t1, t2, red) => { rr(g, 16, y, w - 32, 136, 24, 'rgba(255,255,255,0.95)'); T(g, ic, 52, y + 68, 40, INK, 900, 'center'); T(g, t1, 88, y + 50, 25, red ? RED : INK, 900); T(g, t2, 88, y + 92, 19, '#5B6577', 800); };
  if (n >= 1) a(320, '🛒', 'Password changed', 'ShopZone · joined 2015', false);
  if (n >= 2) a(472, '✉️', 'New sign-in: email', 'Unknown device · 03:12', true);
}
/** ShopZone sign-up page on the laptop (880x560); dust = 0..1 greys it out */
function signup(g, w, h, dust = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 70); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 26, 35, 9, 0, 7); g.fill(); });
  rr(g, 0, 70, w, 80, 0, '#F28C28'); T(g, '🛒 ShopZone', 30, 110, 34, '#FFF', 900); T(g, 'Create your account', 60, 200, 34, INK, 900);
  rr(g, 60, 240, 520, 60, 14, '#F1F4F8'); T(g, 'ben.c@email.co.uk', 80, 270, 26, INK, 700); rr(g, 60, 320, 520, 60, 14, '#F1F4F8'); T(g, '••••••••••', 80, 352, 30, INK, 900);
  rr(g, 60, 410, 260, 64, 32, GREEN); T(g, 'Sign up ✓', 190, 442, 28, '#FFF', 900, 'center'); T(g, 'Joined: 2015', 640, 270, 26, '#5B6577', 800);
  if (dust > 0) { g.fillStyle = `rgba(120,120,120,${0.55 * clamp(dust)})`; g.fillRect(0, 0, w, h); }
}
/** scammer's screen (880x560): a leaked user list; hi = highlight Ben's row */
function leak(g, w, h, hi = 0) {
  g.fillStyle = '#14161C'; g.fillRect(0, 0, w, h); g.fillStyle = RED; g.fillRect(0, 0, w, 70); T(g, 'shopzone_users.csv', 30, 36, 30, '#FFF', 900); T(g, 'LEAKED', w - 30, 36, 24, '#FFD9DD', 900, 'right');
  const rows = [['anna.k@…', 'sunflower88'], ['ben.c@email.co.uk', 'Rover2015!'], ['chris.p@…', 'qwerty123'], ['dev.s@…', 'letmein22'], ['ella.m@…', 'Summer#1']];
  rows.forEach(([e, p], i) => { const y = 110 + i * 84; if (i === 1 && hi > 0) rr(g, 20, y - 8, w - 40, 72, 14, `rgba(255,212,59,${0.85 * clamp(hi)})`); T(g, e, 40, y + 28, 30, i === 1 && hi > 0 ? INK : '#C9D3E6', 800); T(g, p, w - 40, y + 28, 30, i === 1 && hi > 0 ? INK : '#7FD1FF', 800, 'right'); });
}
/** same password card (2D): ShopZone = Email */
function samePw(k, k2) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 3);
  const box = (x, lab, ic) => { rr(ctx, x - 200, 760, 400, 250, 34, '#FFFFFF'); T(ctx, ic + ' ' + lab, x, 830, 38, INK, 900, 'center'); rr(ctx, x - 160, 880, 320, 80, 20, '#F1F4F8'); T(ctx, 'Rover2015!', x, 920, 36, INK, 900, 'center'); };
  box(290, 'ShopZone', '🛒'); box(790, 'Email', '✉️'); pill('=', 540, 885, 1, '#FFFFFF', RED, 70);
  if (k2 > 0) { ctx.globalAlpha = clamp(k2 * 3); pill('EMAIL BROKEN INTO', 540, 1130, eob(clamp(k2 * 2)), '#FFFFFF', RED, 58); }
  ctx.restore();
}
/** email search (360x740): q = how much of "welcome" is typed; n = results shown */
function search(g, w, h, q, n) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); rr(g, 0, 0, w, 120, 0, '#F1F4F8'); rr(g, 18, 50, w - 36, 56, 28, '#FFFFFF'); const s = 'welcome'.slice(0, Math.ceil(7 * clamp(q)));
  T(g, '🔍 ' + s + (q < 1 ? '|' : ''), 40, 78, 24, INK, 800);
  const res = [['ShopZone', 'Welcome to ShopZone!', '2015'], ['PhotoPrint', 'Welcome aboard', '2016'], ['QuizDaily', 'Welcome, Ben', '2017'], ['GigTickets', 'Welcome to GigTickets', '2018'], ['RecipeBox', 'Welcome!', '2019']];
  res.slice(0, n).forEach(([a, b, y], i) => { const yy = 140 + i * 110; rr(g, 12, yy, w - 24, 98, 16, i === 0 ? '#FFF6DA' : '#F7F9FC'); T(g, a, 30, yy + 34, 22, INK, 900); T(g, b, 30, yy + 70, 18, '#5B6577', 700); T(g, y, w - 30, yy + 34, 18, '#5B6577', 800, 'right'); });
}
/** JustDeleteMe-style directory card (880x560); k = click, done = deleted */
function jdm(g, w, h, k = 0, done = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 70); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 26, 35, 9, 0, 7); g.fill(); });
  T(g, 'justdeleteme.xyz', w / 2, 36, 24, '#5B6577', 800, 'center'); T(g, 'JustDeleteMe', 40, 120, 38, INK, 900); T(g, 'Direct links to delete your accounts', 40, 165, 24, '#5B6577', 700);
  rr(g, 40, 200, w - 80, 64, 32, '#F1F4F8'); T(g, '🔍 shopzone', 70, 232, 26, INK, 800);
  rr(g, 40, 290, w - 80, 120, 20, '#F7F9FC'); T(g, '🛒 ShopZone', 70, 330, 30, INK, 900); rr(g, 70, 360, 110, 36, 18, GREEN); T(g, 'EASY', 125, 378, 20, '#FFF', 900, 'center');
  rr(g, w - 330, 315, 270, 70, 35, done > 0.5 ? GREEN : k > 0.5 ? '#B71F30' : RED); T(g, done > 0.5 ? 'Account deleted ✓' : 'Delete account →', w - 195, 350, 24, '#FFF', 900, 'center');
  ['📸 PhotoPrint · MEDIUM', '🎟️ GigTickets · EASY'].forEach((s, i) => { rr(g, 40, 430 + i * 60, w - 80, 50, 14, '#FAFBFD'); T(g, s, 70, 455 + i * 60, 22, '#5B6577', 800); });
  if (k > 0 && done < 0.5) finger(g, w - 195, 350, k);
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('DAY 25/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const DIM = { ...IN, exposure: 0.76, warm: -0.02, vignette: 0.4 };
  const look = { skin: '#E8BFA0', shirt: '#3E7CC9', pants: '#3A3F55', hair: '#6B4226', iris: '#3A5A7E' };
  const R = CY.studyRoom(E), LT = R.laptop, ben = new Human(look); R.scene.add(ben.group);
  const HF = CY.houseFront(E, { doorNum: '7' }), ben2 = new Human(look); HF.scene.add(ben2.group);
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#D9A07E', shirt: '#3B3F47', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (a = 0, o = {}) => { ben.group.position.set(0.3, 0, -0.2); ben.group.rotation.set(0, Math.PI, 0); sit(ben, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], ...o }); };
  const shoulder = (lt, d) => { seat(Math.sin(lt * 10) * 2); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.72, 1.48, 0), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.92, -1.0); room(1.4, { aperture: 0.004 }); };
  const face = (lt, d, o = {}) => { seat(0, { head: [12, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.8, 1.49, -1.36), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65, { aperture: 0.003 }); };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  const dim = (q, d) => { const a = Math.sin(q * 16) * 4; sit(bad, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); cam.position.copy(lerpV(V3(2.1, 1.75, 1.3), V3(1.85, 1.66, 1.05), eio(clamp(q / d)))); cam.lookAt(0.35, 1.13, -0.5); E.render(Q.scene, cam, { ...DIM, focus: 2.2 }); BL(); };

  // 0 · A forgotten account can still be hacked. Would you even notice?
  { const st = cut(0), ha = Wd('hacked', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: room soft; Ben\'s phone: "ShopZone: password changed · an account from 2015" and red "New sign-in to your email"; hook YOU FORGOT THIS ACCOUNT / HACKERS DIDN\'T', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 1000 - lt * 8, 1.15 * lerp(1, 1.04, lt / d), (g, w, h) => alerts(g, w, h, 2)); hookCard('YOU FORGOT THIS ACCOUNT', "HACKERS DIDN'T", 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + ha, 'tock', { gain: 0.35 }); }

  // 1 · Ben joined a shopping site years ago, and forgot it.
  { const st = cut(1), sh = Wd('shopping', 1) - st, fo = Wd('forgot', 1) - st;
    add({ id: 'S02', at: st, note: 'Ben at his laptop (pill BEN), then over his shoulder the ShopZone sign-up "Joined: 2015"; on "forgot" the page greys out; pill LAST VISIT: 2015', draw(lt, d, t) {
      const f = (g, w, h) => signup(g, w, h, seg(lt, fo - 0.1, fo + 0.4)); LT.draw(f);
      if (lt < sh - 0.15) { face(lt, sh, { head: [10, 6, -4] }); pill('BEN', 540, 340, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', DARK, 64); }
      else { shoulder(lt, d); screenCard(f, seg(lt, sh - 0.15, sh + 0.1), 960); pill(lt < fo - 0.1 ? 'SIGNED UP IN 2015' : 'NEVER WENT BACK', 540, 400, 1, lt < fo - 0.1 ? INK : '#FFFFFF', lt < fo - 0.1 ? YEL : DARK, 56); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + sh - 0.15, 'whoosh', { gain: 0.3 }); cue(st + fo - 0.1, 'pop', { gain: 0.35 }); }

  // 2 · It got breached. Same password as his email, so they got in there too.
  { const st = cut(2), sa = Wd('Same', 2) - st, gi = Wd('got', 2) - st, too = Wd('too', 2) - st;
    add({ id: 'S03', at: st, note: 'DIM room: a criminal scrolls a leaked ShopZone user list, Ben\'s row lights up; stamp BREACHED; on "Same" a card ShopZone password = Email password; on "too" red pill EMAIL BROKEN INTO', draw(lt, d, t) {
      if (lt < sa - 0.15) { const f = (g, w, h) => leak(g, w, h, seg(lt, 0.3, 0.6)); Q.laptop.draw(f); dim(lt, sa); screenCard(f, seg(lt, 0, 0.25), 1000); stamp('BREACHED', 540, 420, seg(lt, 0.15, 0.45), 120); }
      else { blurRoom(t); samePw(seg(lt, sa - 0.15, sa + 0.1), seg(lt, too - 0.6, too - 0.3)); pill('SAME PASSWORD', 540, 520, eob(seg(lt, sa - 0.1, sa + 0.2)), '#FFFFFF', RED, 60); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 6; i++) cue(st + 0.2 + i * 0.12, 'tock', { gain: 0.2 }); cue(st + 0.15, 'pop', { gain: 0.45 }); cue(st + sa - 0.15, 'whoosh', { gain: 0.35 }); cue(st + too - 0.6, 'pop', { gain: 0.45 }); }

  // 3 · Stop it today. Search your inbox for "welcome" to find old sign-ups.
  { const st = cut(3), se = Wd('Search', 3) - st, we = Wd('welcome', 3) - st, ol = Wd('old', 3) - st;
    add({ id: 'S04', at: st, note: 'room soft; pill STOP IT TODAY; on "Search" a phone email search types "welcome" (on "welcome") and five old "Welcome to…" emails from 2015-2019 appear; green row FIND YOUR OLD SIGN-UPS', draw(lt, d, t) {
      blurRoom(t + 3); const q = seg(lt, we - 0.2, we + 0.4), n = Math.floor(5 * seg(lt, we + 0.4, ol + 0.3));
      if (lt < se - 0.15) pill('STOP IT TODAY', 540, 700, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', GREEN, 80);
      else { phone2d(540, 1000, 1.12, (g, w, h) => search(g, w, h, q, n)); pill('SEARCH YOUR INBOX: "WELCOME"', 540, 340, eob(seg(lt, se - 0.15, se + 0.15)), INK, YEL, 48); checkRow('FIND YOUR OLD SIGN-UPS', 470, seg(lt, ol - 0.2, ol + 0.1), true, 46); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 0.1, 'sparkle', { gain: 0.3 }); cue(st + se - 0.15, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 7; i++) cue(st + we - 0.2 + i * 0.08, 'tock', { gain: 0.2 }); }

  // 4 · Then open JustDeleteMe, for the direct link to delete each one.
  { const st = cut(4), di = Wd('direct', 4) - st, de = Wd('delete', 4) - st;
    add({ id: 'S05', at: st, note: 'over the shoulder, the laptop card: JustDeleteMe directory, search "shopzone", ShopZone EASY with a red "Delete account →" button; finger taps on "delete"; it turns green "Account deleted ✓"; pill JUSTDELETEME (FREE)', draw(lt, d, t) {
      const f = (g, w, h) => jdm(g, w, h, seg(lt, di, de), lt > de + 0.35 ? 1 : 0); LT.draw(f); shoulder(lt, d); screenCard(f, seg(lt, 0, 0.2), 960);
      pill(lt < de + 0.35 ? 'JUSTDELETEME · FREE' : 'DELETED ✓', 540, 400, 1, '#FFFFFF', lt < de + 0.35 ? DARK : GREEN, 58);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + de, 'tock', { gain: 0.35 }); cue(st + de + 0.35, 'sparkle', { gain: 0.4 }); }

  // 5 · Comment DELETE, and I'll send you the link.
  { const st = cut(5), ky = Wd('DELETE', 5) - st;
    add({ id: 'S06', at: st, note: 'room soft; COMMENT DELETE card ("I\'ll DM you the link")', draw(lt, d, t) { blurRoom(t + 7); commentCard('DELETE', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the link"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); }

  // 6 · That's Day twenty-five. Tomorrow: Day twenty-six, private chats. Follow for more.
  { const st = cut(6), to = Wd('Tomorrow', 6) - st, fo = Wd('Follow', 6) - st;
    add({ id: 'S07', at: st, note: 'sunny street: Ben walks towards us; DAY 25 ✓ DONE, then TOMORROW: DAY 26 / PRIVATE CHATS, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      ben2.group.rotation.set(0, 0, 0); ben2.group.position.set(0.1, 0, 0.6 + lt * 0.45); walkPose(ben2, lt * 5); cam.position.set(0.5, 1.6, 8.2 + lt * 0.15); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < to - 0.1) pill('DAY 25 ✓ DONE', 540, 400, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', GREEN, 80);
      else if (lt < fo - 0.1) { pill('TOMORROW: DAY 26', 540, 360, eob(seg(lt, to - 0.1, to + 0.2)), INK, YEL, 64); pill('PRIVATE CHATS 💬', 540, 490, eob(seg(lt, to + 0.5, to + 0.8)), '#FFFFFF', DARK, 58); }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.1, 'sparkle', { gain: 0.35 }); cue(st + to, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
