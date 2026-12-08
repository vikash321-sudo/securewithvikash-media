// SCAM ALERT · THE FAKE EE POINTS TEXT (UK) : SecureWithVikash, Deep Dive 3D (bright kitchen).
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
const SCAM = '#5B2A86', SCAM2 = '#00A7A0';

/** frame-1 hook question: big white text on a dark pill, top third */
function hookCard(l1, l2, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 4); const s = lerp(0.9, 1, eob(clamp(k * 2))); ctx.translate(540, 440); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(12,14,20,0.86)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-460, -130, 920, 260, 48); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 0, -48, 84, '#FFFFFF', 900, 'center'); T(ctx, l2, 0, 52, 84, YEL, 900, 'center'); ctx.restore();
}

// ── phone screens (360 x 740) ──
function sms(g, w, h, k, tap = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, 120);
  g.fillStyle = '#9AA3B2'; g.beginPath(); g.arc(w / 2, 52, 26, 0, 7); g.fill(); T(g, 'EE', w / 2, 53, 20, '#FFF', 900, 'center'); T(g, 'EE-Rewards  ›', w / 2, 100, 18, INK, 700, 'center');
  if (k <= 0) return; const y = lerp(760, 170, eo(clamp(k * 2))); g.save(); g.globalAlpha = clamp(k * 3);
  g.fillStyle = '#E9E9EB'; g.beginPath(); g.roundRect(16, y, 300, 250, 22); g.fill();
  ['EE: You have 12,739 points', 'that expire in 3 days!', 'Redeem them for free', 'prizes before they go:'].forEach((s, i) => T(g, s, 32, y + 34 + i * 34, 19, INK, 600));
  if (tap) { g.fillStyle = '#FFE08A'; g.fillRect(30, y + 162, 260, 34); }
  T(g, 'ee-points-uk.***/redeem', 34, y + 180, 19, '#2F6FB5', 800);
  if (tap) { g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.arc(150, y + 180, 34 * tap, 0, 7); g.fill(); }
  g.restore();
}
function topBar(g, w, url) { g.fillStyle = '#F1F3F7'; g.fillRect(0, 0, w, 70); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(14, 16, w - 28, 40, 20); g.fill(); T(g, '🔒 ' + url, w / 2, 37, 16, '#4A5468', 700, 'center'); }
function prizes(g, w, h, k, t) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); topBar(g, w, 'ee-points-uk.***/redeem');
  g.fillStyle = SCAM; g.fillRect(0, 70, w, 170); T(g, 'YOUR POINTS', w / 2, 112, 20, '#E6D9F5', 800, 'center');
  T(g, Math.round(12739 * eo(clamp(k * 1.4))).toLocaleString('en-GB'), w / 2, 170, 56, '#FFFFFF', 900, 'center'); T(g, 'Expire in 3 days', w / 2, 218, 18, YEL, 800, 'center');
  [['📺', 'Smart TV'], ['🎧', 'Headphones'], ['🎁', '£100 voucher'], ['📱', 'New phone']].forEach(([e, n], i) => { const kk = clamp(k * 3 - 0.4 - i * 0.3); if (kk <= 0) return; const x = 16 + (i % 2) * 170, y = 260 + Math.floor(i / 2) * 190;
    g.save(); g.globalAlpha = kk; g.fillStyle = '#F6F2FB'; g.beginPath(); g.roundRect(x, y, 158, 176, 16); g.fill(); T(g, e, x + 79, y + 62, 54, INK, 700, 'center'); T(g, n, x + 79, y + 126, 18, INK, 800, 'center');
    g.fillStyle = GREEN; g.beginPath(); g.roundRect(x + 34, y + 142, 90, 26, 13); g.fill(); T(g, 'FREE', x + 79, y + 156, 15, '#FFF', 900, 'center'); g.restore(); });
  const tl = Math.max(0, 3 * 3600 - t * 977); const hh = String(Math.floor(tl / 3600)).padStart(2, '0'), mm = String(Math.floor(tl / 60) % 60).padStart(2, '0'), ss = String(Math.floor(tl) % 60).padStart(2, '0');
  g.fillStyle = RED; g.beginPath(); g.roundRect(30, 650, w - 60, 64, 32); g.fill(); T(g, `⏱ ${hh}:${mm}:${ss} left`, w / 2, 683, 24, '#FFF', 900, 'center');
}
function loginPg(g, w, h, k, crash = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); topBar(g, w, 'ee-points-uk.***/login');
  g.fillStyle = SCAM2; g.fillRect(0, 70, w, 120); T(g, 'EE', 40, 130, 46, '#FFF', 900);
  T(g, 'Log in to redeem', 30, 240, 26, INK, 900); T(g, 'your 12,739 points', 30, 274, 22, '#5B6577', 700);
  const em = 'dave.k@email.com', pw = '••••••••••';
  [['Email', em, 0], ['Password', pw, 0.5]].forEach(([l, v, o], i) => { const y = 320 + i * 120, kk = clamp((k - o) * 2);
    T(g, l, 30, y, 18, '#5B6577', 800); g.strokeStyle = kk > 0 && kk < 1 ? SCAM2 : '#C3CBD8'; g.lineWidth = 3; g.beginPath(); g.roundRect(30, y + 16, w - 60, 56, 12); g.stroke(); T(g, v.slice(0, Math.ceil(v.length * kk)), 46, y + 45, 20, INK, 700); });
  g.fillStyle = SCAM2; g.beginPath(); g.roundRect(30, 580, w - 60, 64, 32); g.fill(); T(g, 'Log in', w / 2, 613, 24, '#FFF', 900, 'center');
  if (crash > 0) { g.fillStyle = `rgba(122,14,22,${0.9 * clamp(crash * 2)})`; g.fillRect(0, 0, w, h); T(g, '0', w / 2, 330, 150, '#FFFFFF', 900, 'center'); T(g, 'POINTS', w / 2, 440, 40, '#FFB3BA', 900, 'center'); }
}
function forward(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, 120); T(g, 'To:  7726', 28, 80, 26, INK, 900);
  g.fillStyle = '#0A84FF'; g.beginPath(); g.roundRect(60, 180, 284, 210, 22); g.fill();
  ['EE: You have 12,739 points', 'that expire in 3 days!', 'Redeem them for free', 'ee-points-uk.***/redeem'].forEach((s, i) => T(g, s, 78, 216 + i * 34, 16, '#FFF', 600));
  if (k > 0.35) T(g, 'Delivered ✓', w - 20, 410, 18, '#5B6577', 800, 'right');
  if (k > 0.7) { const kk = clamp((k - 0.7) * 4); g.save(); g.globalAlpha = kk; g.fillStyle = '#FDE3E6'; g.beginPath(); g.roundRect(30, 600, w - 60, 72, 36); g.fill(); T(g, '🗑  Delete conversation', w / 2, 637, 22, RED, 900, 'center'); g.restore(); }
}
function share(g, w, h, t) {
  g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); T(g, 'Send to…', 30, 120, 34, INK, 900);
  [['Mum', '#E87A8C'], ['Dad', '#3E7CC9'], ['Nan', '#F2B233'], ['Work group', '#5E9A50']].forEach(([n, c], i) => { const y = 190 + i * 115, k = seg(t, 0.3 + i * 0.25, 0.5 + i * 0.25); g.fillStyle = c; g.beginPath(); g.arc(70, y + 30, 36, 0, 7); g.fill(); T(g, n, 124, y + 30, 28, INK, 800);
    g.fillStyle = k > 0.5 ? GREEN : '#DDE2EA'; g.beginPath(); g.roundRect(250, y + 8, 84, 46, 23); g.fill(); T(g, k > 0.5 ? 'Sent' : 'Send', 292, y + 31, 20, k > 0.5 ? '#FFF' : INK, 800, 'center'); });
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const K = SETS.kitchen(E);
  const dave = new Human({ skin: '#E3A988', shirt: '#3E7CC9', pants: '#2B3550', hair: '#6B4A2E', iris: '#3A5A7A' }); K.scene.add(dave.group);
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); dave.arm.R.el.add(ph.group);
  const hold = (o = {}) => { dave.group.position.set(0.25, 0, -0.85); dave.group.rotation.set(0, 0, 0); dave.pose({ shR: [38, -32, 8], elR: 98, head: [30, -12, 0], spine: [6, -4, 0], ...o }); };
  const kit = (focus, x = {}) => { E.render(K.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.1, 0));
  const kBlur = (t, o = {}) => { hold(o); const a = 0.75 - t * 0.055, r = 2.3 - 0.25 * Math.sin(t * 0.7); cam.position.set(0.25 + Math.sin(a) * r, 1.5 + 0.12 * Math.sin(t * 0.5), -0.85 + Math.cos(a) * r); cam.lookAt(0.25, 1.2, -0.85); kit(6, { aperture: 0.01, maxblur: 0.016 }); };
  const kMed = (lt, d, o = {}) => { hold(o); const F = V3(0.25, 1.35, -0.85); cam.position.copy(lerpV(V3(1.3, 1.6, 2.3), V3(1.0, 1.55, 1.75), eio(lt / d))); cam.lookAt(F.x, F.y - 0.1, F.z); kit(cam.position.distanceTo(F)); };
  const kFace = (lt, d, o = {}, near = 0) => { hold(o); const Hh = headW(dave); cam.position.copy(lerpV(V3(1.0, 1.42, 0.75), V3(0.85, 1.4, 0.45 - near), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.18, Hh.z); kit(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const scr = (fn) => ph.draw(fn);

  // 0 · HOOK: frame 1 = "IS THIS TEXT REAL?" over the scam text on a big phone; on "three days" a countdown pill
  { const st = cut(0), td = Wd('three', 0) - st, sw = 2.1;
    add({ id: 'S01', at: st, note: 'frame 1: hook card IS THIS TEXT REAL? + phone2d with the EE points text; cut at 2.1 s to Dave in the kitchen reading it; 3 DAYS pill', draw(lt, d, t) {
      scr((g, w, h) => sms(g, w, h, 1));
      if (lt < sw) { kBlur(t); phone2d(540, lerp(1020, 990, lt / sw), 0.95, (g, w, h) => sms(g, w, h, seg(lt, 0, 0.35))); hookCard('IS THIS', 'TEXT REAL?', 1); }
      else { kMed(lt - sw, d - sw, { head: [30 + 3 * Math.sin(lt * 3), -12, 0] }); phone2d(760, 1000, 0.62, (g, w, h) => sms(g, w, h, 1));
        pill('⏱ "EXPIRE IN 3 DAYS"', 540, 330, eob(seg(lt, td - 0.1, td + 0.2)), '#FF8A8A'); }
    } });
    cue(st, 'pop', { gain: 0.6 }); cue(st + sw, 'whoosh', { gain: 0.45 }); cue(st + td, 'tock', { gain: 0.7 }); }

  // 1 · over 12,000 points, free prizes, if he's quick: the prize page, counter rolls, timer ticks
  { const st = cut(1), pt = Wd('points', 1) - st, fr = Wd('free', 1) - st, qk = Wd('quick', 1) - st;
    add({ id: 'S02', at: st, note: 'blurred kitchen; phone2d prize page: points counter rolls to 12,739, FREE prizes pop, red countdown; HURRY stamp', draw(lt, d, t) {
      kBlur(t); phone2d(540, 860, lerp(1.0, 1.08, eio(lt / d)), (g, w, h) => prizes(g, w, h, seg(lt, 0, pt + 0.6) * 0.5 + seg(lt, fr - 0.3, fr + 0.6) * 0.5, lt));
      pill('12,739 "POINTS"', 540, 330, eob(seg(lt, pt - 0.1, pt + 0.2)), '#FFD43B'); stamp('HURRY!', 540, 1330, seg(lt, qk - 0.1, qk + 0.15), 80);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + pt, 'sparkle', { gain: 0.35 }); cue(st + qk, 'slam', { gain: 0.4 }); }

  // 2 · he taps the link; it looks just like EE (close-up tap, then the page)
  { const st = cut(2), tp = Wd('taps', 2) - st, lk = Wd('looks', 2) - st - 0.08;
    add({ id: 'S03', at: st, note: 'close-up Dave, thumb taps the link on "taps"; cut on "looks" to the EE-looking login page', draw(lt, d, t) {
      if (lt < lk) { scr((g, w, h) => sms(g, w, h, 1, seg(lt, tp - 0.1, tp + 0.25))); kFace(lt, lk, { lid: -0.1 }); phone2d(760, 1000, 0.66, (g, w, h) => sms(g, w, h, 1, seg(lt, tp - 0.1, tp + 0.25)));
        pill('DAVE TAPS THE LINK', 540, 330, eob(seg(lt, tp - 0.1, tp + 0.2)), '#FFFFFF'); }
      else { kBlur(t); phone2d(540, 860, 1.0, (g, w, h) => loginPg(g, w, h, 0)); pill('LOOKS JUST LIKE EE', 540, 330, eob(seg(lt, lk, lk + 0.3)), '#FFFFFF'); }
    } });
    cue(st + tp, 'tock', { gain: 0.9 }); cue(st + lk, 'whoosh', { gain: 0.4 }); }

  // 3 · it asks him to log in... (typing; then a held silence: the music drops)
  { const st = cut(3), en = Le(3) - st;
    add({ id: 'S04', at: st, note: 'phone2d login page: email + password type in; hold still in the pause (music drop), slow push-in', draw(lt, d, t) {
      kBlur(t); phone2d(540, 860, lerp(1.02, 1.14, eio(lt / d)), (g, w, h) => loginPg(g, w, h, seg(lt, 0.1, en)));
      pill('ENTER YOUR LOGIN', 540, 330, eob(seg(lt, 0.1, 0.4)), '#FFFFFF');
    } });
    for (let i = 0; i < 10; i++) cue(st + 0.15 + i * 0.13, 'tock', { gain: 0.25 }); cue(Le(3) + 0.02, 'drop', { dur: 0.6 }); }

  // 4 · reveal: EE doesn't run a points scheme. There are no points.
  { const st = cut(4), sc = Wd('scheme', 4) - st, np = Wd('there', 4) - st - 0.08;
    add({ id: 'S05', at: st, note: 'Dave freezes (face); NO POINTS SCHEME red row on "scheme"; cut on "There are" to the page crashing to 0 POINTS', draw(lt, d, t) {
      if (lt < np) { kFace(lt, np, { head: [24, -12, 0], spine: [2, -4, 0], lid: -0.35 }, 0.15); checkRow('EE HAS NO POINTS SCHEME', 960, seg(lt, sc - 0.15, sc + 0.15), false, 52); }
      else { kBlur(t); phone2d(540, 860, 1.06, (g, w, h) => loginPg(g, w, h, 1, seg(lt, np + 0.25, np + 0.6))); stamp('NO POINTS', 540, 1340, seg(lt, np + 0.35, np + 0.6), 90); }
      pill('SOURCE: EE HELP PAGE', 540, 330, eob(seg(lt, sc - 0.1, sc + 0.2)), '#FFFFFF');
    } });
    cue(st + sc, 'slam', { gain: 0.6 }); cue(st + np + 0.35, 'thud', { gain: 0.7 }); }

  // 5 · fake page, built to steal your login: the email + password fly off the phone to a scammer's laptop
  { const st = cut(5), stl = Wd('steal', 5) - st;
    add({ id: 'S06', at: st, note: 'blurred kitchen; email + password cards fly from the phone up into a red SCAMMER laptop card on "steal"', draw(lt, d, t) {
      kBlur(t + 3); phone2d(300, 1000, 0.62, (g, w, h) => loginPg(g, w, h, 1));
      const lx = 780, ly = 700; ctx.save(); ctx.fillStyle = '#1E2229'; ctx.beginPath(); ctx.roundRect(lx - 190, ly - 130, 380, 240, 18); ctx.fill(); ctx.fillStyle = '#7A0E16'; ctx.fillRect(lx - 172, ly - 112, 344, 204);
      T(ctx, 'SCAMMER', lx, ly - 70, 40, '#FFFFFF', 900, 'center'); ctx.fillStyle = '#2A2E35'; ctx.beginPath(); ctx.roundRect(lx - 220, ly + 110, 440, 26, 10); ctx.fill();
      [['dave.k@email.com', 0], ['Password: ••••••••', 0.25]].forEach(([s, o], i) => { const k = eio(seg(lt, stl - 0.5 + o, stl + 0.2 + o)); const x = lerp(300, lx, k), y = lerp(900, ly - 10 + i * 48, k);
        ctx.fillStyle = YEL; ctx.font = '900 28px Inter'; const ww = ctx.measureText(s).width + 30; ctx.beginPath(); ctx.roundRect(x - ww / 2, y - 22, ww, 44, 22); ctx.fill(); T(ctx, s, x, y, 28, INK, 900, 'center'); });
      ctx.restore(); pill('FAKE PAGE', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FF8A8A'); pill('STEALS YOUR LOGIN', 540, 1300, eob(seg(lt, stl, stl + 0.3)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + stl, 'zip', { gain: 0.6 }); }

  // 6 · EE never texts about points. Forward free to 7726, then delete
  { const st = cut(6), fw = Wd('forward', 6) - st - 0.08;
    add({ id: 'S07', at: st, note: 'Dave calm (medium): green rule card; cut on "Forward" to phone2d forwarding to 7726, Delivered, then Delete', draw(lt, d, t) {
      if (lt < fw) { kMed(lt, fw, { head: [26, -10, 0] }); checkRow('EE NEVER TEXTS ABOUT POINTS', 960, seg(lt, 0.1, 0.4), true, 46); }
      else { kBlur(t); phone2d(540, 860, 1.0, (g, w, h) => forward(g, w, h, seg(lt, fw + 0.1, d - 0.2))); pill('FORWARD TO 7726 · FREE', 540, 330, eob(seg(lt, fw + 0.1, fw + 0.4)), '#7CE0A3'); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.15, 'pop', { gain: 0.5 }); cue(st + fw, 'whoosh', { gain: 0.4 }); cue(Wd('delete', 6) + 0.05, 'pop', { gain: 0.5 }); }

  // 7 · send this to anyone on EE
  { const st = cut(7);
    add({ id: 'S08', at: st, note: 'share sheet Mum / Dad / Nan / Work group flip to Sent', draw(lt, d, t) {
      kBlur(t + 5); phone2d(540, lerp(1100, 860, eo(seg(lt, 0, 0.35))), 0.95, (g, w, h) => share(g, w, h, lt)); pill('SEND THIS ↗', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFD43B');
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + 0.45 + i * 0.25, 'pop', { gain: 0.35 }); }

  // 8 · comment POINTS
  { const st = cut(8), ky = Wd('points', 8) - st;
    add({ id: 'S09', at: st, note: 'blurred kitchen; COMMENT POINTS card', draw(lt, d, t) {
      kBlur(t + 6); commentCard('POINTS', seg(lt, ky - 0.4, ky + 0.6), "I'll DM you the warning signs");
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 6; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 9 · follow (wide kitchen, Dave puts the phone down)
  { const st = cut(9);
    add({ id: 'S10', at: st, note: 'wide kitchen pull-back, Dave relaxed; FOLLOW @SecureWithVikash', draw(lt, d, t) {
      scr((g, w, h) => { g.fillStyle = '#10131A'; g.fillRect(0, 0, w, h); }); hold({ shR: [12, -10, 8], elR: 40, head: [8, 0, 0] });
      cam.position.copy(lerpV(V3(1.4, 1.7, 2.4), V3(1.7, 1.95, 3.2), eio(lt / d))); cam.lookAt(0.25, 1.1, -0.85); kit(3.4, { aperture: 0.0015 });
      pill('FOLLOW', 540, 1030, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1180, eob(seg(lt, 0.3, 0.6)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.15, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
