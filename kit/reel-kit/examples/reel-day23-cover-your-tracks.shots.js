// DAY 23/30 · SECURE YOURSELF · HOW MUCH DOES YOUR BROWSER LEAK? (EFF Cover Your Tracks) : SecureWithVikash, Deep Dive 3D (bright study room, sunny street).
// Frame 1 = a phone browsing a shop with a red "tracker" eye trailing the page + WOULD YOU LET A STRANGER / FOLLOW YOU INTO EVERY SHOP?; DAY pill from 3 s.
// Priya and the trainers are made up. Sources: coveryourtracks.eff.org (home, /about, /learn).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, finger, longHair, walkPose, sit } from './core/reelkit.js';

/** a little browser chrome with an address */
function chrome(g, w, url) { g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, 76); rr(g, 12, 18, w - 24, 44, 22, '#E3E7EE'); T(g, '🔒 ' + url, 30, 41, 17, INK, 700); }
/** a red tracker eye that trails behind the page */
function eye(g, x, y, k = 1) { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); g.fillStyle = RED; g.beginPath(); g.ellipse(x, y, 34, 22, 0, 0, 7); g.fill(); g.fillStyle = '#FFF'; g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill(); g.fillStyle = '#1B1F2A'; g.beginPath(); g.arc(x + 3, y, 6, 0, 7); g.fill(); rr(g, x - 46, y + 28, 92, 26, 13, RED); T(g, 'TRACKER', x, y + 42, 13, '#FFF', 900, 'center'); g.restore(); }
/** a trainers advert block */
function trainersAd(g, x, y, w, h) { rr(g, x, y, w, h, 16, '#FFF1E6'); g.strokeStyle = '#F08C2E'; g.lineWidth = 3; g.beginPath(); g.roundRect(x, y, w, h, 16); g.stroke(); T(g, '👟', x + 50, y + h / 2, 46, INK, 900, 'center'); T(g, 'Still thinking about these?', x + 96, y + h / 2 - 14, 18, INK, 900); T(g, 'Trainers · £79', x + 96, y + h / 2 + 16, 17, '#B45A12', 800); rr(g, x + w - 60, y + 8, 50, 22, 11, '#9AA3B2'); T(g, 'Ad', x + w - 35, y + 19, 13, '#FFF', 900, 'center'); }
/** a shop page: trainers product (frame 1) */
function shop(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); chrome(g, w, 'trendykicks.shop'); T(g, '👟 trendykicks', 24, 116, 26, INK, 900);
  rr(g, 24, 150, w - 48, 300, 22, '#FFF1E6'); T(g, '👟', w / 2, 300, 150, INK, 900, 'center'); T(g, 'Runner trainers', 24, 494, 26, INK, 900); T(g, '£79', 24, 534, 24, '#B45A12', 900);
  rr(g, 24, 566, w - 48, 60, 30, INK); T(g, 'Add to basket', w / 2, 597, 22, '#FFF', 900, 'center');
  eye(g, w - 70 + Math.sin(k * 9) * 8, lerp(700, 210, eio(clamp(k))), clamp(k * 4 + 0.3));
}
/** other sites, each showing the same trainers ad (which = 0 news, 1 recipes, 2 weather) */
function site(g, w, h, which, k) {
  const S = [['dailynews.example', '📰 Daily News', 'Storm warning for the weekend'], ['easyrecipes.example', '🍝 Easy Recipes', 'Ten-minute pasta'], ['weather.example', '⛅ Weather', 'London: 8°C, cloudy']][which];
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); chrome(g, w, S[0]); T(g, S[1], 24, 120, 28, INK, 900); T(g, S[2], 24, 170, 20, '#5B6577', 700);
  for (let i = 0; i < 3; i++) rr(g, 24, 210 + i * 60, w - 48 - i * 60, 30, 10, '#EDF0F5');
  const y = lerp(h, 420, eo(clamp(k * 2))); trainersAd(g, 20, y, w - 40, 120); eye(g, w - 64, y - 40, clamp(k * 3));
}
/** trackers phoning home (k), then the fingerprint card (f) with wf traits shown (0..3, continuous) */
function leak(g, w, h, k, f, wf = 0) {
  g.fillStyle = '#F4F7FB'; g.fillRect(0, 0, w, h); chrome(g, w, 'any website');
  if (f <= 0) {
    rr(g, w / 2 - 110, 190, 220, 150, 22, '#FFFFFF'); g.strokeStyle = '#C9D1E0'; g.lineWidth = 3; g.beginPath(); g.roundRect(w / 2 - 110, 190, 220, 150, 22); g.stroke(); T(g, '🌐', w / 2, 255, 60, INK, 900, 'center'); T(g, 'your browser', w / 2, 316, 17, '#5B6577', 800, 'center');
    for (let i = 0; i < 3; i++) { const x = 80 + i * ((w - 160) / 2), y = 620, kk = clamp(k * 3 - i * 0.6);
      if (kk <= 0) continue; g.save(); g.strokeStyle = RED; g.lineWidth = 5; g.setLineDash([12, 10]); g.beginPath(); g.moveTo(w / 2, 340); g.lineTo(lerp(w / 2, x, kk), lerp(340, y - 40, kk)); g.stroke(); g.setLineDash([]); g.restore(); eye(g, x, y, kk); }
    return;
  }
  g.save(); g.translate(w / 2, 290); g.strokeStyle = '#6E3FD8'; g.lineWidth = 6; for (let r = 20; r < 150; r += 22) { g.globalAlpha = clamp(f * 4 - r / 150); g.beginPath(); g.ellipse(0, 0, r * 0.78, r, 0, Math.PI * 0.15, Math.PI * 1.95); g.stroke(); } g.restore();
  const tr = [['🖥️', 'Screen size', '1920 × 1080'], ['🔤', 'Fonts', '214 installed'], ['🕒', 'Time zone', 'Europe/London']];
  tr.forEach((x, i) => { const kk = clamp(wf - i); if (kk <= 0) return; const y = 480 + i * 92; g.save(); g.globalAlpha = kk; rr(g, 24, y, w - 48, 78, 18, '#FFFFFF'); T(g, x[0], 62, y + 40, 30, INK, 900, 'center'); T(g, x[1], 104, y + 28, 17, '#5B6577', 800); T(g, x[2], 104, y + 56, 21, INK, 900); g.restore(); });
}
/** coveryourtracks.eff.org: step 0 = home with Test Your Browser (tap k), 1 = results appearing (k), badger = after Privacy Badger */
function cyt(g, w, h, step, k, badger = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); chrome(g, w, 'coveryourtracks.eff.org');
  T(g, 'Cover Your Tracks', 24, 124, 32, INK, 900); T(g, 'See how trackers view your browser', 24, 162, 18, '#5B6577', 700);
  if (step === 0) {
    rr(g, 24, 196, w - 48, 200, 20, '#F1F4F9'); T(g, 'Test your browser to see how', 44, 240, 18, INK, 700); T(g, 'well you are protected from', 44, 268, 18, INK, 700); T(g, 'tracking and fingerprinting.', 44, 296, 18, INK, 700);
    const p = k > 0.45; rr(g, 24, 430, w - 48, 72, 36, p ? '#B81F2E' : RED); T(g, 'TEST YOUR BROWSER', w / 2, 467, 24, '#FFF', 900, 'center');
    if (k > 0) finger(g, w / 2 + 70, 467, clamp(k * 2));
    return;
  }
  T(g, 'Your results', 24, 228, 26, INK, 900); T(g, 'Is your browser:', 24, 266, 18, '#5B6577', 800);
  const ok = badger > 0.5, rows = [['Blocking tracking ads?', ok ? ['Yes', GREEN] : ['No', RED]], ['Blocking invisible trackers?', ok ? ['Yes', GREEN] : ['No', RED]], ['Protecting you from fingerprinting?', ok ? ['Partial', '#E08A00'] : ['No', RED]]];
  rows.forEach((r, i) => { const kk = clamp(k * 3 - i * 0.7); if (kk <= 0) return; const y = 300 + i * 112; g.save(); g.globalAlpha = kk; rr(g, 20, y, w - 40, 98, 18, '#F4F6FA'); T(g, r[0], 40, y + 36, 17, INK, 800); rr(g, 40, y + 54, 120, 34, 17, r[1][1]); T(g, r[1][0], 100, y + 72, 18, '#FFF', 900, 'center'); g.restore(); });
}
/** Privacy Badger add-on card (k = tap to add) */
function badgerCard(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); chrome(g, w, 'privacybadger.org');
  rr(g, 24, 110, w - 48, 300, 24, '#FFF7EC'); T(g, '🦡', w / 2, 220, 110, INK, 900, 'center'); T(g, 'Privacy Badger', w / 2, 330, 32, INK, 900, 'center'); T(g, 'Free · from EFF', w / 2, 370, 19, '#5B6577', 800, 'center');
  const added = k > 0.5; rr(g, 24, 440, w - 48, 72, 36, added ? GREEN : '#E36B1E'); T(g, added ? 'Added ✓' : 'Add to browser', w / 2, 477, 24, '#FFF', 900, 'center');
  if (k > 0 && k < 0.8) finger(g, w / 2 + 70, 477, clamp(k * 2));
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('DAY 23/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const look = { skin: '#B9805C', shirt: '#7A4FB5', pants: '#2F3A55', hair: '#1E1612', iris: '#3A2A1A' };
  const R = CY.studyRoom(E), pri = new Human(look); R.scene.add(pri.group); longHair(pri, look.hair);
  const HF = CY.houseFront(E, { doorNum: '23' }), pri2 = new Human(look); HF.scene.add(pri2.group); longHair(pri2, look.hair);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (o = {}) => { pri.group.position.set(0.3, 0, -0.2); pri.group.rotation.set(0, Math.PI, 0); sit(pri, o); };
  const face = (lt, d, o = {}) => { seat({ head: [16, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.75, 1.48, -1.3), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.2, -0.2); room(1.65, { aperture: 0.003 }); };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  R.laptop.draw((g, w, h) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, '👟 trendykicks', 40, 60, 34, INK, 900); T(g, 'Runner trainers £79', 40, 140, 44, '#B45A12', 900); });

  // 0 · Would you let a stranger follow you into every shop?
  { const st = cut(0);
    add({ id: 'S01', at: st, note: 'frame 1: room soft; big phone: a trainers shop page, a red TRACKER eye trails up the page; hook WOULD YOU LET A STRANGER / FOLLOW YOU INTO EVERY SHOP?', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 960 - lt * 8, 1.05, (g, w, h) => shop(g, w, h, seg(lt, 0.4, d))); hookCard('WOULD YOU LET A STRANGER', 'FOLLOW YOU INTO EVERY SHOP?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + 0.5, 'whoosh', { gain: 0.25 }); }

  // 1 · Priya looks at trainers once. Now they follow her everywhere.
  { const st = cut(1), on = Wd('once', 1) - st, fo = Wd('follow', 1) - st, e1 = L(2) - 0.08 - st;
    add({ id: 'S02', at: st, note: 'Priya at her desk, laptop shows the trainers (pill PRIYA LOOKS ONCE); on "follow" phone: news, recipes, weather sites each slide up the SAME trainers ad with the red tracker (pill THE SAME AD, EVERY SITE)', draw(lt, d, t) {
      if (lt < fo - 0.3) { face(lt, fo); pill('PRIYA LOOKS ONCE', 540, 340, eob(seg(lt, on - 0.3, on)), '#FFFFFF', DARK, 60); }
      else { blurRoom(t + 2); const q = clamp((lt - (fo - 0.3)) / Math.max(0.6, e1 - fo + 0.3)), which = Math.min(2, Math.floor(q * 3)); phone2d(540, 950, 1.1, (g, w, h) => site(g, w, h, which, clamp(q * 3 - which) * 1.6)); pill('THE SAME AD, EVERY SITE', 540, 340, eob(seg(lt, fo - 0.3, fo)), '#FFFFFF', RED, 54); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); const q0 = st + fo - 0.3, dd = (L(2) - 0.08) - q0; for (let i = 0; i < 3; i++) cue(q0 + i * dd / 3, 'pop', { gain: 0.3 }); }

  // 2 · That's trackers. Your browser also leaves a fingerprint: screen size, fonts, time zone.
  { const st = cut(2), tr = Wd('trackers', 2) - st, fp = Wd('fingerprint', 2) - st, sc = Wd('screen', 2) - st, fn = Wd('fonts', 2) - st, tz = Wd('time', 2) - st;
    add({ id: 'S03', at: st, note: 'phone: "your browser" with red dashed lines out to three TRACKER eyes (pill TRACKERS); on "fingerprint" a purple fingerprint draws and the traits pop on their words: SCREEN SIZE, FONTS, TIME ZONE (pill YOUR BROWSER\'S FINGERPRINT)', draw(lt, d, t) {
      blurRoom(t + 4); const f = seg(lt, fp - 0.3, fp + 0.6), wf = seg(lt, sc - 0.1, sc + 0.25) + seg(lt, fn - 0.1, fn + 0.25) + seg(lt, tz - 0.1, tz + 0.25);
      phone2d(540, 950, 1.12, (g, w, h) => leak(g, w, h, seg(lt, 0, Math.max(0.5, fp - 0.6)), f, wf));
      if (lt < fp - 0.3) pill('TRACKERS', 540, 330, eob(seg(lt, tr - 0.3, tr)), '#FFFFFF', RED, 76);
      else pill("YOUR BROWSER'S FINGERPRINT", 540, 330, eob(seg(lt, fp - 0.3, fp)), '#FFFFFF', '#6E3FD8', 50);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + tr, 'pop', { gain: 0.3 }); cue(st + fp - 0.3, 'whoosh', { gain: 0.3 }); for (const w of [sc, fn, tz]) cue(st + w, 'tock', { gain: 0.3 }); }

  // 3 · Want to see what they see?
  { const st = cut(3);
    add({ id: 'S04', at: st, note: 'Priya leans to her laptop, camera pushes in; pill SEE WHAT THEY SEE', draw(lt, d, t) {
      seat({ head: [24, -6, 0], spine: [14, 0, 0] }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.6, 1.45, -1.15), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.15, -0.3); room(1.5);
      pill('SEE WHAT THEY SEE 👀', 540, 340, eob(seg(lt, 0.1, 0.4)), INK, YEL, 60);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.15, 'sparkle', { gain: 0.3 }); }

  // 4 · Go to cover your tracks dot E F F dot org, and tap Test Your Browser.
  { const st = cut(4), te = Wd('test', 4) - st;
    add({ id: 'S05', at: st, note: 'phone: coveryourtracks.eff.org home (pills COVERYOURTRACKS.EFF.ORG, FREE · FROM EFF); finger taps TEST YOUR BROWSER on "test", results rows appear: Blocking tracking ads? No / invisible trackers? No / fingerprinting? No', draw(lt, d, t) {
      blurRoom(t + 6); const step = lt < te + 0.5 ? 0 : 1;
      phone2d(540, 950, 1.15, (g, w, h) => cyt(g, w, h, step, step === 0 ? seg(lt, te - 0.3, te + 0.3) : seg(lt, te + 0.5, d)));
      pill('COVERYOURTRACKS.EFF.ORG', 540, 300, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 48); pill('FREE · FROM EFF', 540, 410, eob(seg(lt, 0.4, 0.7)), INK, YEL, 46);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + te, 'tock', { gain: 0.4 }); for (let i = 0; i < 3; i++) cue(st + te + 0.6 + i * 0.3, 'pop', { gain: 0.25 }); }

  // 5 · If trackers get through, add EFF's free Privacy Badger.
  { const st = cut(5), th = Wd('through', 5) - st, pb = Wd('privacy', 5) - st, e5 = L(6) - 0.08 - st;
    add({ id: 'S06', at: st, note: 'results stay red (pill TRACKERS GET THROUGH ✗); on "Privacy" Privacy Badger card, Add to browser tapped → Added ✓; then results re-run: Yes / Yes / Partial (pill TRACKERS BLOCKED ✓)', draw(lt, d, t) {
      blurRoom(t + 8);
      if (lt < pb - 0.3) { phone2d(540, 950, 1.15, (g, w, h) => cyt(g, w, h, 1, 1, 0)); pill('TRACKERS GET THROUGH ✗', 540, 330, eob(seg(lt, th - 0.4, th)), '#FFFFFF', RED, 54); }
      else if (lt < e5 - 1.0) { phone2d(540, 950, 1.15, (g, w, h) => badgerCard(g, w, h, seg(lt, pb + 0.2, e5 - 1.1))); pill('FREE ADD-ON · PRIVACY BADGER', 540, 330, eob(seg(lt, pb - 0.3, pb)), INK, YEL, 46); }
      else { phone2d(540, 950, 1.15, (g, w, h) => cyt(g, w, h, 1, seg(lt, e5 - 1.0, e5 - 0.3), 1)); pill('TRACKERS BLOCKED ✓', 540, 330, eob(seg(lt, e5 - 1.0, e5 - 0.7)), '#FFFFFF', GREEN, 56); }
    } });
    cue(st, 'whoosh', { gain: 0.35 }); cue(st + pb - 0.3, 'whoosh', { gain: 0.35 }); cue(st + e5 - 1.0, 'sparkle', { gain: 0.35 }); }

  // 6 · Comment TRACKS and I'll send you the link.
  { const st = cut(6), ky = Wd('tracks', 6) - st;
    add({ id: 'S07', at: st, note: 'room soft; COMMENT TRACKS card ("I\'ll DM you the link")', draw(lt, d, t) { blurRoom(t + 10); commentCard('TRACKS', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the link"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); }

  // 7 · That's Day twenty-three. Tomorrow: stop SIM-swap fraud. Follow for more.
  { const st = cut(7), dy = Wd('day', 7) - st, tm = Wd('tomorrow', 7) - st, fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'sunny street: Priya walks from her front door (23) towards us; pills DAY 23 ✓, TOMORROW: / STOP SIM-SWAP FRAUD, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      pri2.group.rotation.set(0, 0, 0); pri2.group.position.set(0.1, 0, 0.6 + lt * 0.55); walkPose(pri2, lt * 5); cam.position.set(0.5, 1.6, 8.2 + lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) { pill('DAY 23 ✓', 540, 340, eob(seg(lt, dy - 0.1, dy + 0.2)), '#FFFFFF', GREEN, 70); if (lt > tm - 0.15) { pill('TOMORROW:', 540, 470, eob(seg(lt, tm - 0.15, tm + 0.1)), INK, YEL, 56); pill('STOP SIM-SWAP FRAUD', 540, 580, eob(seg(lt, tm + 0.3, tm + 0.6)), '#FFFFFF', DARK, 50); } }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy, 'sparkle', { gain: 0.35 }); cue(st + tm, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
