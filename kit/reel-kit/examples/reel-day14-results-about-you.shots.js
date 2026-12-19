// DAY 14/30 · IS YOUR HOME ADDRESS ON GOOGLE? (Results about you) : SecureWithVikash, Deep Dive 3D (sunny street, bright study room, dim buyer's room).
// Frame 1 = Priya's front door + a search bar typing her name + IS YOUR ADDRESS ONE GOOGLE SEARCH AWAY?; DAY 14/30 pill from 3 s. Names, site and numbers are a made-up example.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, fitCard, screenCard, finger, longHair, walkPose, sit } from './core/reelkit.js';

const NAME = 'Priya Shah', GB = '#1A73E8';
// ── laptop screens (880 x 560) ──
function bar(g, w, txt) { g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 92); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(34 + i * 30, 46, 10, 0, 7); g.fill(); }); rr(g, 130, 16, w - 160, 60, 30, '#FFFFFF'); T(g, txt, 160, 48, 32, '#4A5468', 700); }
/** marketplace: sofa sold + chat with the buyer */
function market(g, w, h, k) { g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); bar(g, w, 'marketplace.example');
  rr(g, 40, 120, 360, 400, 24, '#FFFFFF'); rr(g, 60, 140, 320, 210, 16, '#C9B8A6'); rr(g, 90, 230, 260, 90, 30, '#7A5A44'); rr(g, 110, 200, 220, 50, 20, '#8E6A50'); T(g, 'Grey sofa · £120', 60, 390, 32, INK, 900); rr(g, 60, 430, 150, 54, 27, GREEN); T(g, 'SOLD', 135, 458, 30, '#FFF', 900, 'center');
  rr(g, 430, 120, 410, 400, 24, '#FFFFFF'); T(g, 'Chat with buyer', 460, 165, 28, '#5B6577', 800);
  if (k > 0) { g.globalAlpha = clamp(k * 3); rr(g, 460, 210, 340, 110, 22, '#E9E9EB'); T(g, 'Thanks Priya Shah!', 482, 250, 28, INK, 800); T(g, 'Collecting Saturday', 482, 292, 26, INK, 600); g.globalAlpha = 1; } }
/** search + people-finder result; q = typing 0..1, r = result 0..1, hp/ha = highlight phone / address */
function search(g, w, h, q, r, hp = 0, ha = 0) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); bar(g, w, 'search');
  T(g, 'Search', 60, 145, 40, GB, 900); rr(g, 60, 180, w - 120, 76, 38, '#F1F3F7'); const s = NAME + ' Leeds'; T(g, s.slice(0, Math.ceil(s.length * clamp(q))) + (q < 1 ? '|' : ''), 100, 218, 36, INK, 800);
  if (r <= 0) return; g.save(); g.globalAlpha = clamp(r * 3); const y = lerp(320, 290, eo(clamp(r * 2)));
  T(g, 'people-finder.example', 60, y, 24, '#2E7D32', 700); T(g, 'Priya Shah, Leeds: phone, address', 60, y + 40, 32, '#1A0DAB', 800);
  if (hp > 0) rr(g, 52, y + 74, 520, 54, 10, `rgba(255,212,59,${clamp(hp)})`); T(g, 'Phone: 07••• 482 116', 64, y + 101, 32, INK, 800);
  if (ha > 0) rr(g, 52, y + 136, 560, 54, 10, `rgba(255,138,138,${clamp(ha)})`); T(g, 'Address: 12 Elm Road, Leeds', 64, y + 163, 32, INK, 800); g.restore(); }
// ── phone screens (360 x 740) ──
function gTop(g, w, tap = 0) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, 740); T(g, 'Google', w / 2, 150, 44, GB, 900, 'center'); rr(g, 24, 200, w - 48, 54, 27, '#F1F3F7'); T(g, 'Search', 50, 227, 18, '#5B6577', 700);
  g.fillStyle = '#8E5EA2'; g.beginPath(); g.arc(w - 40, 70, 22, 0, 7); g.fill(); T(g, 'P', w - 40, 71, 22, '#FFF', 900, 'center'); if (tap > 0) finger(g, w - 40, 70, tap); }
/** profile menu with "Results about you" highlighted on hi */
function gMenu(g, w, h, k, hi = 0, tap = 0) { gTop(g, w); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, 0, w, h); const y = lerp(740, 110, eo(clamp(k * 2))); rr(g, 14, y, w - 28, 470, 26, '#FFFFFF');
  T(g, 'priya@gmail.example', w / 2, y + 44, 17, '#5B6577', 700, 'center'); const items = ['Search history', 'Results about you', 'SafeSearch', 'Settings', 'Help'];
  items.forEach((s, i) => { const yy = y + 100 + i * 70; if (i === 1 && hi > 0) rr(g, 24, yy - 30, w - 48, 60, 14, `rgba(26,115,232,${0.18 * clamp(hi)})`); T(g, s, 50, yy, 21, i === 1 ? GB : INK, i === 1 ? 900 : 700); });
  if (tap > 0) finger(g, 160, y + 170, tap); }
/** Results about you: add details (k typing), then results list (r), request (rq), removed (rm) */
function rayu(g, w, h, k, r = 0, rq = 0, rm = 0) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F1F5FE'; g.fillRect(0, 0, w, 130); T(g, 'Results about you', 24, 80, 26, INK, 900);
  if (r <= 0) { const f = [['Name', NAME, 0], ['Phone', '07••• 482 116', 0.3], ['Home address', '12 Elm Road, Leeds', 0.6]];
    f.forEach(([l, v, o], i) => { const y = 180 + i * 110, kk = clamp((k - o) * 3); T(g, l, 24, y, 17, '#5B6577', 800); g.strokeStyle = kk > 0 && kk < 1 ? GB : '#C3CBD8'; g.lineWidth = 3; g.beginPath(); g.roundRect(24, y + 16, w - 48, 54, 10); g.stroke(); T(g, v.slice(0, Math.ceil(v.length * kk)), 40, y + 44, 19, INK, 700); });
    rr(g, 24, 560, w - 48, 60, 30, GB); T(g, 'Save', w / 2, 590, 22, '#FFF', 900, 'center'); return; }
  T(g, '1 result with your info', 24, 175, 19, '#5B6577', 800); rr(g, 16, 200, w - 32, 280, 20, rm > 0 ? '#E3F6EA' : '#F7F8FA');
  T(g, 'people-finder.example', 34, 240, 17, '#2E7D32', 700); T(g, 'Contains: phone, address', 34, 276, 18, INK, 800);
  if (rm > 0) { T(g, 'Removed from', 34, 340, 24, GREEN, 900); T(g, 'Google Search ✓', 34, 374, 24, GREEN, 900); T(g, 'The site itself may still', 34, 424, 15, '#5B6577', 700); T(g, 'have it: ask the site too.', 34, 446, 15, '#5B6577', 700); }
  else { rr(g, 34, 330, w - 68, 60, 30, GB); T(g, 'Request to remove', w / 2, 360, 21, '#FFF', 900, 'center'); if (rq > 0) finger(g, w / 2, 360, rq); } }
function notif(g, w, k) { if (k <= 0) return; const y = lerp(-140, 20, eo(clamp(k * 2))); g.save(); g.shadowColor = 'rgba(0,0,0,0.25)'; g.shadowBlur = 20; rr(g, 12, y, w - 24, 110, 22, '#FFFFFF'); g.restore(); g.fillStyle = GB; g.beginPath(); g.arc(48, y + 55, 20, 0, 7); g.fill(); T(g, 'G', 48, y + 56, 20, '#FFF', 900, 'center'); T(g, 'Results about you', 80, y + 40, 16, INK, 900); T(g, 'New result with your', 80, y + 66, 15, '#5B6577', 700); T(g, 'info found. Review it.', 80, y + 88, 15, '#5B6577', 700); }

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('DAY 14/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const DIM = { ...IN, exposure: 0.74, warm: -0.02, vignette: 0.4 };
  const look = { skin: '#A86F4A', shirt: '#E0815A', pants: '#3A3F55', hair: '#17100C', iris: '#2E1B10' };
  const R = CY.studyRoom(E), LT = R.laptop, pri = new Human(look); R.scene.add(pri.group); longHair(pri, look.hair);
  const HF = CY.houseFront(E), pri2 = new Human(look); HF.scene.add(pri2.group); longHair(pri2, look.hair);
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#D9A07E', shirt: '#3B3F47', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (a = 0, o = {}) => { pri.group.position.set(0.3, 0, -0.2); pri.group.rotation.set(0, Math.PI, 0); sit(pri, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], ...o }); };
  const shoulder = (lt, d, type = 1) => { seat(type * Math.sin(lt * 18) * 4); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.72, 1.48, 0), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.92, -1.0); room(1.4, { aperture: 0.004 }); };
  const face = (lt, d, o = {}) => { seat(0, { head: [12, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.75, 1.5, -1.25), V3(1.6, 1.46, -1.2), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65, { aperture: 0.003 }); };
  const blurRoom = (t) => { seat(0, { head: [16, 0, 0] }); const a = Math.sin(t * 0.25) * 0.12; cam.position.set(1.7 + a, 1.5, -1.25 + a); cam.lookAt(0.28, 1.25, -0.2); room(6, { aperture: 0.01, maxblur: 0.016 }); };
  const dim = (q, d) => { const a = Math.sin(q * 16) * 4; sit(bad, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.75, 1.5, 0.05), eio(clamp(q / d)))); cam.lookAt(0.3, 0.92, -1.0); E.render(Q.scene, cam, { ...DIM, focus: 1.4, aperture: 0.004 }); BL(); };
  const street = (lt, d, x0 = -1.2, x1 = 0.9) => { pri2.group.visible = false; cam.position.set(lerp(x0, x1, lt / d), 1.8, lerp(9.5, 8.6, lt / d)); cam.lookAt(lerp(-0.4, 0.3, lt / d), 1.6, 0); E.render(HF.scene, cam, { ...OUT, focus: 5, aperture: 0.004 }); BL(); };
  const pin = (x, y, k) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y - (1 - eob(clamp(k))) * 120); ctx.globalAlpha = clamp(k * 3); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(0, -90, 60, Math.PI, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.arc(0, -90, 60, 0, 7); ctx.fill(); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(0, -90, 24, 0, 7); ctx.fill(); ctx.restore(); };

  // 0 · Is your home address one Google search away?
  { const st = cut(0), sr = Wd('search', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: sunny street, Priya\'s front door (12); hook card IS YOUR HOME ADDRESS / ONE GOOGLE SEARCH AWAY?; a search card types her name and the address result pops on "search"; red pin drops on the house', draw(lt, d, t) {
      street(lt + 1, d + 2, -0.4, 0.4); const f = (g, w, h) => search(g, w, h, seg(lt, 0.2, 1.6), seg(lt, sr - 0.3, sr), 0, seg(lt, sr, sr + 0.3));
      ctx.save(); ctx.translate(540, 980); ctx.scale(0.8, 0.8); ctx.translate(-540, -980); screenCard(f, 1, 980); ctx.restore();
      hookCard('IS YOUR HOME ADDRESS', 'ONE GOOGLE SEARCH AWAY?', 1); pin(880, 700, seg(lt, sr + 0.1, sr + 0.4));
    } });
    cue(st, 'pop', { gain: 0.5 }); for (let i = 0; i < 6; i++) cue(st + 0.25 + i * 0.2, 'tock', { gain: 0.15 }); cue(st + sr, 'pop', { gain: 0.45 }); }

  // 1 · Priya sold a sofa online. The buyer only knew her name.
  { const st = cut(1), so = Wd('sofa', 1) - st, nm = Wd('name', 1) - st;
    add({ id: 'S02', at: st, note: 'Priya at her laptop, face; on "sofa" over-the-shoulder: marketplace listing Grey sofa £120 SOLD + buyer chat "Thanks Priya Shah!"; pill HE ONLY KNOWS HER NAME on "name"', draw(lt, d, t) {
      const f = (g, w, h) => market(g, w, h, seg(lt, nm - 1.0, nm - 0.6)); LT.draw(f);
      if (lt < so - 0.1) { face(lt, so, { head: [10, 6, 0] }); pill('PRIYA SELLS HER SOFA', 540, 400, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 56); }
      else { shoulder(lt - so, d - so, 0.5); screenCard(f, seg(lt, so - 0.1, so + 0.15), 900); pill('THE BUYER ONLY KNOWS HER NAME', 540, 400, eob(seg(lt, nm - 0.3, nm)), YEL, DARK, 48); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + so - 0.1, 'whoosh', { gain: 0.35 }); cue(st + nm, 'tock', { gain: 0.4 }); }

  // 2 · He searched it, and found her phone number and her home address.
  { const st = cut(2), se = Wd('searched', 2) - st, ph = Wd('phone', 2) - st, ho = Wd('home', 2) - st;
    add({ id: 'S03', at: st, note: 'DIM (the stranger\'s room): over the buyer\'s shoulder, he types her name; people-finder result: phone glows yellow on "phone", address red on "home"; then the sunny street with a red pin on her house: HE KNOWS WHERE SHE LIVES', draw(lt, d, t) {
      if (lt < ho + 0.2) { const f = (g, w, h) => search(g, w, h, seg(lt, 0, ph - 0.5), seg(lt, ph - 0.45, ph - 0.15), seg(lt, ph - 0.1, ph + 0.1), seg(lt, ho - 0.1, ho + 0.1)); Q.laptop.draw(f); dim(lt, d); screenCard(f, 1, 900); pill('HE SEARCHES HER NAME', 540, 400, eob(seg(lt, se - 0.1, se + 0.2)), '#FFFFFF', DARK, 54); }
      else { street(lt, d, 0.2, -0.2); pin(540, 760, seg(lt, ho + 0.2, ho + 0.45)); stamp('HE KNOWS WHERE SHE LIVES', 540, 430, seg(lt, ho + 0.25, ho + 0.5), 50); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 6; i++) cue(st + 0.1 + i * 0.13, 'tock', { gain: 0.2 }); cue(st + ph, 'tock', { gain: 0.4 }); cue(st + ho + 0.2, 'whoosh', { gain: 0.4 }); }

  // 3 · Here's the fix. In the Google app, tap your picture, then Results about you.
  { const st = cut(3), fx = Wd('fix', 3) - st, pc = Wd('picture', 3) - st, rs = Wd('results', 3) - st;
    add({ id: 'S04', at: st, note: 'Priya relaxed at her desk (blurred); big phone: Google app; on "picture" the profile circle is tapped, the menu slides up; on "Results" RESULTS ABOUT YOU glows and is tapped; pills THE FIX · FREE / 1. YOUR PICTURE / 2. RESULTS ABOUT YOU', draw(lt, d, t) {
      blurRoom(t);
      phone2d(540, 900, 1.0, (g, w, h) => lt < pc + 0.3 ? gTop(g, w, seg(lt, pc - 0.1, pc + 0.2)) : gMenu(g, w, h, seg(lt, pc + 0.3, pc + 0.8), seg(lt, rs - 0.1, rs + 0.2), seg(lt, rs + 0.1, rs + 0.4)));
      if (lt < pc - 0.2) pill('THE FIX: FREE, IN THE GOOGLE APP', 540, 330, eob(seg(lt, fx - 0.1, fx + 0.2)), '#FFFFFF', GREEN, 46);
      else pill(lt < rs - 0.1 ? '1. TAP YOUR PICTURE' : '2. RESULTS ABOUT YOU', 540, 330, 1, '#FFFFFF', GREEN, 56);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + pc, 'pop', { gain: 0.4 }); cue(st + rs + 0.1, 'pop', { gain: 0.4 }); }

  // 4 · Add your phone and address, then tap Request to remove.
  { const st = cut(4), ph = Wd('phone', 4) - st, ad = Wd('address', 4) - st, rq = Wd('request', 4) - st;
    add({ id: 'S05', at: st, note: 'big phone: Results about you form, name, phone and address type in; then 1 result with your info (people-finder) and REQUEST TO REMOVE tapped on "Request"', draw(lt, d, t) {
      blurRoom(t + 4);
      phone2d(540, 900, 1.0, (g, w, h) => rayu(g, w, h, seg(lt, ph - 0.7, ad + 0.4), lt > rq - 0.6 ? 1 : 0, seg(lt, rq, rq + 0.3)));
      pill(lt < rq - 0.6 ? '3. ADD YOUR PHONE + ADDRESS' : '4. REQUEST TO REMOVE', 540, 330, 1, '#FFFFFF', GREEN, 50);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 6; i++) cue(st + ph - 0.5 + i * 0.2, 'tock', { gain: 0.2 }); cue(st + rq, 'pop', { gain: 0.45 }); }

  // 5 · Google hides those results, and alerts you if new ones appear.
  { const st = cut(5), hd = Wd('hides', 5) - st, al = Wd('alerts', 5) - st;
    add({ id: 'S06', at: st, note: 'big phone: result turns green REMOVED FROM GOOGLE SEARCH ✓ (small print: the site may still have it) on "hides"; on "alerts" a notification drops: new result with your info found', draw(lt, d, t) {
      blurRoom(t + 7);
      phone2d(540, 900, 1.0, (g, w, h) => { rayu(g, w, h, 1, 1, 0, seg(lt, hd - 0.2, hd)); notif(g, w, seg(lt, al - 0.1, al + 0.3)); });
      pill(lt < al - 0.1 ? 'HIDDEN FROM GOOGLE ✓' : 'ALERTS FOR NEW ONES', 540, 330, eob(seg(lt, hd - 0.2, hd + 0.1)), '#FFFFFF', GREEN, 56);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + hd, 'sparkle', { gain: 0.4 }); cue(st + al, 'pop', { gain: 0.4 }); }

  // 6 · Comment REMOVE
  { const st = cut(6), ky = Wd('remove', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred room; COMMENT REMOVE card ("I\'ll DM you the steps")', draw(lt, d, t) { blurRoom(t + 9); commentCard('REMOVE', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the steps"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 6; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.3 }); }

  // 7 · That's Day fourteen. Tomorrow: who can see your Instagram and Facebook? Follow for more.
  { const st = cut(7), tm = Wd('tomorrow', 7) - st, fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'sunny street: Priya walks out toward us; DAY 14: DONE ✓, then TOMORROW · DAY 15 / WHO CAN SEE YOUR INSTAGRAM & FACEBOOK?, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      pri2.group.visible = true; pri2.group.rotation.set(0, 0.1, 0); pri2.group.position.set(0, 0, 0.1 + lt * 0.55); walkPose(pri2, lt * 5); cam.position.set(0.45 + lt * 0.03, 1.6, 7.8 + lt * 0.25); cam.lookAt(0.1, 1.5, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < tm - 0.1) pill('DAY 14: DONE ✓', 540, 420, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', GREEN, 78);
      else if (lt < fo - 0.1) { fitCard('WHO CAN SEE YOUR', 'INSTAGRAM & FACEBOOK?', seg(lt, tm - 0.1, tm + 0.25), RED, 560); pill('TOMORROW · DAY 15', 540, 310, eob(seg(lt, tm - 0.1, tm + 0.2)), YEL, DARK, 52); }
      else { pill('FOLLOW', 540, 420, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 560, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + tm, 'pop', { gain: 0.45 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
