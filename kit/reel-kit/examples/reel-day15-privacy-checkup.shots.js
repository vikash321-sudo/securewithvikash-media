// DAY 15/30 · WHO CAN SEE YOUR FACEBOOK? (Privacy Checkup + Instagram private) : SecureWithVikash, Deep Dive 3D (bright study room, dim scammer room, café).
// Frame 1 = Emma's public profile on screen, with her birthday, town and mum highlighted + WOULD YOU TELL A STRANGER...?; DAY 15/30 pill from 3 s.
// Emma, her mum and the profile are a made-up example.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, fitCard, screenCard, finger, longHair, walkPose, sit } from './core/reelkit.js';

const FB = '#1877F2', WAD = '#075E54', WAB = '#ECE5DD';
// ── laptop screens (880 x 560) ──
function bar(g, w, txt) { g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 92); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(34 + i * 30, 46, 10, 0, 7); g.fill(); }); rr(g, 130, 16, w - 160, 60, 30, '#FFFFFF'); T(g, txt, 160, 48, 32, '#4A5468', 700); }
/** Emma's public profile; hb/ht/hm = highlight birthday / town / mum (0..1), lock = turns to Friends only */
function profile(g, w, h, hb = 0, ht = 0, hm = 0, lock = 0) {
  g.fillStyle = '#F0F2F5'; g.fillRect(0, 0, w, h); bar(g, w, 'facebook.com/emma');
  const cv = g.createLinearGradient(0, 92, w, 210); cv.addColorStop(0, '#7FB3E8'); cv.addColorStop(1, '#F4C98B'); g.fillStyle = cv; g.fillRect(0, 92, w, 120);
  g.fillStyle = '#C98A62'; g.beginPath(); g.arc(110, 225, 62, 0, 7); g.fill(); g.strokeStyle = '#FFF'; g.lineWidth = 8; g.stroke(); T(g, 'E', 110, 228, 56, '#FFF', 900, 'center');
  T(g, 'Emma Clarke', 196, 250, 40, INK, 900);
  rr(g, 600, 228, 230, 50, 25, lock > 0.5 ? '#E3F6EA' : '#FDE2E2'); T(g, lock > 0.5 ? '👥 Friends only' : '🌐 Public', 715, 254, 26, lock > 0.5 ? GREEN : RED, 900, 'center');
  const rows = [['🎂', 'Born 14 March', hb], ['📍', 'Lives in Leeds', ht], ['❤️', 'Mum: Sue Clarke', hm]];
  rows.forEach(([ic, s, k], i) => { const y = 340 + i * 72; if (k > 0) rr(g, 40, y - 30, 520, 60, 12, `rgba(255,212,59,${0.85 * clamp(k)})`); T(g, ic, 56, y, 30, INK, 700); T(g, s, 106, y, 32, INK, 800); });
  rr(g, 600, 310, 240, 200, 16, '#FFFFFF'); T(g, 'Photos', 620, 340, 24, '#5B6577', 800);
  ['#9FC5E8', '#F6B26B', '#B6D7A8', '#D5A6BD'].forEach((c, i) => rr(g, 620 + (i % 2) * 105, 362 + Math.floor(i / 2) * 70, 95, 62, 8, c));
}
// ── phone screens (360 x 740) ──
/** the scammer's chat to Emma's mum: k1, k2 message pops */
function chat(g, w, h, k1, k2) {
  g.fillStyle = WAB; g.fillRect(0, 0, w, h); g.fillStyle = WAD; g.fillRect(0, 0, w, 130);
  g.fillStyle = '#CFD8DC'; g.beginPath(); g.arc(44, 88, 22, 0, 7); g.fill(); T(g, '?', 44, 89, 22, '#6B7A82', 900, 'center');
  T(g, '+44 7••• ••• 913', 80, 78, 21, '#FFF', 800); T(g, 'Not in your contacts', 80, 108, 15, '#CDEDE6', 600);
  const msgs = [['Hi Mum, it\'s Emma ❤️', 'New number, lost', 'my phone 😩', k1], ['Can you send me', '£200 today? I\'ll', 'pay you back', k2]];
  let y = 170; for (const [a, b, c, k] of msgs) { if (k <= 0) continue; g.save(); g.globalAlpha = clamp(k * 3); rr(g, 12, y, 300, 130, 14, '#FFFFFF'); [a, b, c].forEach((s, i) => T(g, s, 28, y + 32 + i * 34, 24, INK, 700)); g.restore(); y += 146; }
}
function fbTop(g, w, title) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, 740); g.fillStyle = '#F0F2F5'; g.fillRect(0, 0, w, 120); T(g, title, 24, 82, 26, INK, 900); }
/** Facebook menu → Settings & privacy → Privacy Checkup; st 0 menu, 1 submenu; hi highlight, tap finger */
function fbMenu(g, w, h, st, hi = 0, tap = 0) {
  if (st < 1) { fbTop(g, w, 'Menu'); const it = ['Friends', 'Memories', 'Saved', 'Groups', 'Settings & privacy', 'Help & support'];
    it.forEach((s, i) => { const y = 180 + i * 76; if (i === 4 && hi > 0) rr(g, 14, y - 32, w - 28, 64, 14, `rgba(24,119,242,${0.18 * clamp(hi)})`); T(g, (i === 4 ? '⚙️ ' : '') + s, 30, y, 23, i === 4 ? FB : INK, i === 4 ? 900 : 700); });
    if (tap > 0) finger(g, 180, 180 + 4 * 76, tap); return; }
  fbTop(g, w, 'Settings & privacy'); const it = ['Settings', 'Privacy Checkup', 'Activity log', 'Device requests'];
  it.forEach((s, i) => { const y = 180 + i * 76; if (i === 1 && hi > 0) rr(g, 14, y - 32, w - 28, 64, 14, `rgba(24,119,242,${0.18 * clamp(hi)})`); T(g, (i === 1 ? '🔒 ' : '') + s, 30, y, 23, i === 1 ? FB : INK, i === 1 ? 900 : 700); });
  if (tap > 0) finger(g, 180, 256, tap);
}
/** Privacy Checkup: two settings flip from red to green; a = posts, b = look-up */
function checkup(g, w, h, a = 0, b = 0) {
  fbTop(g, w, 'Privacy Checkup');
  const row = (y, l1, l2, from, to, k) => { rr(g, 16, y, w - 32, 190, 20, k > 0.5 ? '#E3F6EA' : '#F7F8FA'); T(g, l1, 34, y + 40, 21, INK, 900); T(g, l2, 34, y + 72, 21, INK, 900);
    const on = k > 0.5; rr(g, 34, y + 110, w - 68, 56, 28, on ? GREEN : '#FDE2E2'); T(g, on ? '👥 ' + to + ' ✓' : '🌐 ' + from, w / 2, y + 138, 22, on ? '#FFF' : RED, 900, 'center'); if (k > 0 && k < 1) finger(g, w / 2, y + 138, k); };
  row(150, 'Who can see your', 'future posts?', 'Public', 'Friends', a);
  row(370, 'Who can look you up', 'by phone number?', 'Everyone', 'Friends', b);
}
/** Instagram: Account privacy, Private account toggle on k */
function insta(g, w, h, k = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#F58529'); gr.addColorStop(0.5, '#DD2A7B'); gr.addColorStop(1, '#8134AF'); g.fillStyle = gr; g.fillRect(0, 0, w, 10);
  T(g, 'Account privacy', 24, 90, 26, INK, 900); rr(g, 16, 150, w - 32, 120, 20, k > 0.5 ? '#E3F6EA' : '#F7F8FA'); T(g, 'Private account', 34, 210, 24, INK, 900);
  const x = lerp(258, 296, eio(clamp(k))); rr(g, 240, 190, 84, 42, 21, k > 0.5 ? GREEN : '#C3CBD8'); g.fillStyle = '#FFF'; g.beginPath(); g.arc(x, 211, 17, 0, 7); g.fill();
  T(g, 'Only people you approve', 34, 320, 18, '#5B6577', 700); T(g, 'can see your posts.', 34, 346, 18, '#5B6577', 700); if (k > 0 && k < 1) finger(g, 282, 211, k);
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('DAY 15/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const DIM = { ...IN, exposure: 0.74, warm: -0.02, vignette: 0.4 };
  const look = { skin: '#E0B08E', shirt: '#4FA3A5', pants: '#3A3F55', hair: '#6B3E22', iris: '#3A5A2E' };
  const R = CY.studyRoom(E), LT = R.laptop, em = new Human(look); R.scene.add(em.group); longHair(em, look.hair);
  const HF = CY.houseFront(E), em2 = new Human(look); HF.scene.add(em2.group); longHair(em2, look.hair);
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#C99474', shirt: '#3B3F47', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  const C = CY.cafe(E), mumL = { skin: '#E0B08E', shirt: '#B85C7A', pants: '#4A4E63', hair: '#C9C5C0', iris: '#3A5A2E' }, mum = new Human(mumL); C.scene.add(mum.group); longHair(mum, mumL.hair);
  mum.group.position.set(0, 0, 0.5); mum.group.rotation.set(0, Math.PI, 0); sit(mum, { shL: [50, 0, 10], shR: [55, 0, -6], elL: 70, elR: 80, head: [18, 0, 0] });
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (a = 0, o = {}) => { em.group.position.set(0.3, 0, -0.2); em.group.rotation.set(0, Math.PI, 0); sit(em, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], ...o }); };
  const shoulder = (lt, d, type = 1) => { seat(type * Math.sin(lt * 18) * 4); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.72, 1.48, 0), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.92, -1.0); room(1.4, { aperture: 0.004 }); };
  const face = (lt, d, o = {}) => { seat(0, { head: [12, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.75, 1.5, -1.25), V3(1.6, 1.46, -1.2), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65, { aperture: 0.003 }); };
  const blurRoom = (t) => { seat(0, { head: [16, 0, 0] }); const a = Math.sin(t * 0.25) * 0.12; cam.position.set(1.7 + a, 1.5, -1.25 + a); cam.lookAt(0.28, 1.25, -0.2); room(6, { aperture: 0.01, maxblur: 0.016 }); };
  const dim = (q, d) => { const a = Math.sin(q * 16) * 4; sit(bad, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.75, 1.5, 0.05), eio(clamp(q / d)))); cam.lookAt(0.3, 0.92, -1.0); E.render(Q.scene, cam, { ...DIM, focus: 1.4, aperture: 0.004 }); BL(); };
  const cafeShot = (lt, d) => { cam.position.copy(lerpV(V3(0.9, 1.45, -1.5), V3(0.6, 1.35, -1.15), eio(clamp(lt / d)))); cam.lookAt(0, 1.05, 0.45); E.render(C.scene, cam, { ...IN, focus: cam.position.distanceTo(V3(0, 1.1, 0.5)), aperture: 0.004 }); BL(); };

  // 0 · Would you tell a stranger your birthday, your town, and your mum's name?
  { const st = cut(0), bd = Wd('birthday', 0) - st, tw = Wd('town', 0) - st, nm = Wd('name', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: over Emma\'s shoulder, her PUBLIC profile as a screen card; hook WOULD YOU TELL A STRANGER / YOUR BIRTHDAY?; birthday, town and mum rows light up yellow on their words', draw(lt, d, t) {
      const f = (g, w, h) => profile(g, w, h, seg(lt, bd - 0.2, bd), seg(lt, tw - 0.2, tw), seg(lt, nm - 0.4, nm - 0.1)); LT.draw(f);
      shoulder(lt, d, 0); screenCard(f, 1, 1000); hookCard('WOULD YOU TELL A STRANGER', 'YOUR BIRTHDAY?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + bd, 'tock', { gain: 0.35 }); cue(st + tw, 'tock', { gain: 0.35 }); cue(st + nm - 0.3, 'tock', { gain: 0.35 }); }

  // 1 · Emma's Facebook did. It was public.
  { const st = cut(1), pu = Wd('public', 1) - st;
    add({ id: 'S02', at: st, note: 'Emma at her laptop (face, smiling, unaware); on "public" the screen card returns with a red 🌐 PUBLIC chip and stamp ANYONE CAN SEE IT', draw(lt, d, t) {
      const f = (g, w, h) => profile(g, w, h, 1, 1, 1); LT.draw(f);
      if (lt < pu - 0.35) { face(lt, d, { head: [10, 6, 0] }); pill('EMMA\'S PROFILE', 540, 400, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 60); }
      else { shoulder(lt, d, 0.4); screenCard(f, seg(lt, pu - 0.35, pu - 0.1), 980); pill('🌐 PUBLIC: ANYONE CAN SEE IT', 540, 400, eob(seg(lt, pu - 0.05, pu + 0.2)), '#FFFFFF', RED, 50); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + pu, 'tock', { gain: 0.45 }); }

  // 2 · A scammer read it all, then messaged her mum, pretending to be Emma.
  { const st = cut(2), mg = Wd('messaged', 2) - st, pr = Wd('pretending', 2) - st;
    add({ id: 'S03', at: st, note: 'DIM scammer room: over his shoulder, Emma\'s profile on HIS laptop (A STRANGER READS IT ALL); on "messaged" cut to a bright café: her mum with her phone; big phone: chat from an unknown number "Hi Mum, it\'s Emma ❤️ New number…" then "Can you send me £200 today?"; pill NOT EMMA: A SCAMMER', draw(lt, d, t) {
      if (lt < mg - 0.1) { const f = (g, w, h) => profile(g, w, h, 1, 1, 1); Q.laptop.draw(f); dim(lt, d); screenCard(f, 1, 960); pill('A STRANGER READS IT ALL', 540, 400, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 54); }
      else { cafeShot(lt - mg, d - mg); phone2d(600, 1050, 0.78, (g, w, h) => chat(g, w, h, seg(lt, mg, mg + 0.3), seg(lt, pr - 0.2, pr + 0.1)));
        pill(lt < pr ? 'EMMA\'S MUM GETS A MESSAGE' : 'NOT EMMA: A SCAMMER', 540, 400, 1, '#FFFFFF', lt < pr ? DARK : RED, 52); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + mg, 'whoosh', { gain: 0.4 }); cue(st + mg + 0.2, 'pop', { gain: 0.4 }); cue(st + pr, 'pop', { gain: 0.4 }); }

  // 3 · The fix. In Facebook, tap Menu, Settings and privacy, then Privacy Checkup.
  { const st = cut(3), fx = Wd('fix', 3) - st, mn = Wd('menu', 3) - st, se = Wd('settings', 3) - st, pc = Wd('checkup', 3) - st;
    add({ id: 'S04', at: st, note: 'Emma relaxed (blurred room); big phone: Facebook Menu, "Settings & privacy" glows + tapped on "Settings", submenu, "Privacy Checkup" glows + tapped on "Checkup"; pills THE FIX: 2 MINUTES / 1. MENU / 2. SETTINGS & PRIVACY / 3. PRIVACY CHECKUP', draw(lt, d, t) {
      blurRoom(t);
      phone2d(540, 900, 1.12, (g, w, h) => lt < se + 0.45 ? fbMenu(g, w, h, 0, seg(lt, se - 0.2, se), seg(lt, se, se + 0.3)) : fbMenu(g, w, h, 1, seg(lt, pc - 0.4, pc - 0.1), seg(lt, pc - 0.1, pc + 0.2)));
      const lab = lt < mn - 0.1 ? 'THE FIX: 2 MINUTES' : lt < se - 0.1 ? '1. TAP MENU' : lt < pc - 0.5 ? '2. SETTINGS & PRIVACY' : '3. PRIVACY CHECKUP';
      pill(lab, 540, 330, eob(seg(lt, fx - 0.1, fx + 0.2)), '#FFFFFF', GREEN, 54);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + se, 'pop', { gain: 0.4 }); cue(st + pc, 'pop', { gain: 0.4 }); }

  // 4 · Set your posts, and who can look you up, to Friends.
  { const st = cut(4), po = Wd('posts', 4) - st, fr = Wd('friends', 4) - st;
    add({ id: 'S05', at: st, note: 'big phone: Privacy Checkup: "Who can see your future posts?" 🌐 Public flips to green Friends ✓ on "posts"; "Who can look you up by phone number?" Everyone → Friends ✓ on "Friends"; pill 4. SET BOTH TO FRIENDS', draw(lt, d, t) {
      blurRoom(t + 4);
      phone2d(540, 900, 1.12, (g, w, h) => checkup(g, w, h, seg(lt, po - 0.1, po + 0.4), seg(lt, fr - 0.3, fr + 0.1)));
      pill('4. SET BOTH TO FRIENDS', 540, 330, 1, '#FFFFFF', GREEN, 54);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + po + 0.3, 'sparkle', { gain: 0.35 }); cue(st + fr, 'sparkle', { gain: 0.4 }); }

  // 5 · On Instagram, switch on Private account.
  { const st = cut(5), pv = Wd('private', 5) - st;
    add({ id: 'S06', at: st, note: 'big phone: Instagram Account privacy, the Private account toggle slides on (green) on "Private"; pill PRIVATE ACCOUNT ✓', draw(lt, d, t) {
      blurRoom(t + 7);
      phone2d(540, 900, 1.12, (g, w, h) => insta(g, w, h, seg(lt, pv - 0.2, pv + 0.25)));
      pill(lt < pv ? '5. ON INSTAGRAM' : 'PRIVATE ACCOUNT ✓', 540, 330, 1, '#FFFFFF', GREEN, 56);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + pv + 0.2, 'sparkle', { gain: 0.4 }); }

  // 6 · Comment PRIVATE
  { const st = cut(6), ky = Wd('private', 6) - st;
    add({ id: 'S07', at: st, note: 'over the shoulder: profile now 👥 Friends only, behind a COMMENT PRIVATE card ("I\'ll DM you the steps")', draw(lt, d, t) {
      const f = (g, w, h) => profile(g, w, h, 0, 0, 0, 1); LT.draw(f); shoulder(lt, d, 0.3); commentCard('PRIVATE', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the steps"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 7; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.3 }); }

  // 7 · That's Day fifteen. Tomorrow: your photos show where you live. Follow for more.
  { const st = cut(7), tm = Wd('tomorrow', 7) - st, fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'sunny street: Emma walks out toward us; DAY 15: DONE ✓, then TOMORROW · DAY 16 / YOUR PHOTOS SHOW / WHERE YOU LIVE, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      em2.group.visible = true; em2.group.rotation.set(0, 0.1, 0); em2.group.position.set(0, 0, 0.1 + lt * 0.55); walkPose(em2, lt * 5); cam.position.set(0.45 + lt * 0.03, 1.6, 7.8 + lt * 0.25); cam.lookAt(0.1, 1.5, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < tm - 0.1) pill('DAY 15: DONE ✓', 540, 420, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', GREEN, 78);
      else if (lt < fo - 0.1) { fitCard('YOUR PHOTOS SHOW', 'WHERE YOU LIVE', seg(lt, tm - 0.1, tm + 0.25), RED, 560); pill('TOMORROW · DAY 16', 540, 310, eob(seg(lt, tm - 0.1, tm + 0.2)), YEL, DARK, 52); }
      else { pill('FOLLOW', 540, 420, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 560, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + tm, 'pop', { gain: 0.45 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
