// SCAM ALERT · FAKE NATIONWIDE TEXT ("Transaction for £944.82 requires confirmation" + a number to call) : SecureWithVikash,
// Deep Dive 3D (bright kitchen + dim scammer room). Frame 1 = the scam text + WOULD YOU CALL THIS NUMBER?; the defence lands at ~53%.
// SOUND TEST (15-17 Dec, Vikash 13 Dec): script.json "drama": true + drop cues before the twist and the fix + a riser into the CTA.
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
const NUM = '0333 ••• ••71';

function hookCard(l1, l2, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 4); const s = lerp(0.9, 1, eob(clamp(k * 2))); ctx.translate(540, 370); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(12,14,20,0.86)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-470, -130, 940, 260, 48); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 0, -48, 70, '#FFFFFF', 900, 'center'); T(ctx, l2, 0, 52, 56, YEL, 900, 'center'); ctx.restore();
}
function fitCard(l1, l2, k, c2 = RED, y0 = 640) {
  if (k <= 0) return; ctx.save(); const y = lerp(y0 + 80, y0, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3);
  ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(90, y - 190, 900, 380, 46); ctx.fill(); ctx.shadowBlur = 0;
  const fit = (txt, max) => { let sz = max; ctx.font = `900 ${sz}px Inter`; while (ctx.measureText(txt).width > 820 && sz > 30) { sz -= 2; ctx.font = `900 ${sz}px Inter`; } return sz; };
  T(ctx, l1, 540, y - 75, fit(l1, 72), INK, 900, 'center'); T(ctx, l2, 540, y + 60, fit(l2, 84), c2, 900, 'center'); ctx.restore();
}

// ── phone screens (360 x 740) ──
const SMS = ['NATIONWIDE: Transaction', 'for £944.82 requires', "confirmation. If this wasn't", 'you, call customer service:'];
function sms(g, w, h, k, hl = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, 120);
  g.fillStyle = '#9AA3B2'; g.beginPath(); g.arc(w / 2, 52, 26, 0, 7); g.fill(); T(g, 'N', w / 2, 53, 24, '#FFF', 900, 'center'); T(g, 'NATIONWIDE  ›', w / 2, 100, 18, INK, 700, 'center');
  if (k <= 0) return; const y = lerp(760, 170, eo(clamp(k * 2))); g.save(); g.globalAlpha = clamp(k * 3);
  g.fillStyle = '#E9E9EB'; g.beginPath(); g.roundRect(14, y, 320, 222, 22); g.fill();
  SMS.forEach((s, i) => T(g, s, 28, y + 34 + i * 34, 19, INK, 600));
  if (hl > 0) { g.fillStyle = `rgba(255,212,59,${0.85 * clamp(hl * 2)})`; g.fillRect(24, y + 160, 200, 36); }
  T(g, NUM, 30, y + 178, 21, '#2F6FB5', 900); g.restore();
}
/** outgoing call screen; lines = speech bubbles [text, k] */
function callScr(g, w, h, lt, lines = []) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2B2F3A'); gr.addColorStop(1, '#14161C'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  T(g, NUM, w / 2, 110, 30, '#FFFFFF', 800, 'center'); T(g, '(the number in the text)', w / 2, 150, 17, '#AAB2C0', 700, 'center');
  T(g, `00:${String(Math.min(59, Math.floor(lt + 12))).padStart(2, '0')}`, w / 2, 186, 20, '#7CE0A3', 700, 'center');
  lines.forEach(([s, k], i) => { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); const y = 250 + i * 110 + (1 - eo(clamp(k * 2))) * 30;
    g.fillStyle = i === lines.length - 1 && lines.length > 1 ? '#FFE3E6' : '#FFFFFF'; g.beginPath(); g.roundRect(20, y, w - 40, 88, 18); g.fill(); T(g, s, w / 2, y + 44, 19, INK, 800, 'center'); g.restore(); });
  g.fillStyle = '#E5484D'; g.beginPath(); g.arc(w / 2, h - 90, 40, 0, 7); g.fill(); T(g, '✆', w / 2, h - 88, 34, '#FFF', 900, 'center');
}
/** the scammer's screen: Margaret's call comes in, the "safe account" is his */
function loot(g, w, h, k) {
  g.fillStyle = '#14161C'; g.fillRect(0, 0, w, h); T(g, 'CALL IN: MARGARET', w / 2, 90, 24, '#FF6B6B', 900, 'center');
  [['Script', '"Fraud team here"'], ['Her savings', '£8,250'], ['"Safe account"', 'MINE ••• 2290']].forEach(([l, v], i) => { const kk = clamp(k * 3 - i * 0.5); if (kk <= 0) return; g.save(); g.globalAlpha = kk;
    g.fillStyle = '#232733'; g.beginPath(); g.roundRect(20, 140 + i * 110, w - 40, 90, 14); g.fill(); T(g, l, 40, 172 + i * 110, 16, '#9AA3B2', 800); T(g, v, 40, 206 + i * 110, 23, i === 2 ? '#FF8A8A' : '#FFFFFF', 900); g.restore(); });
}
/** the real fraud line: 159 dialled */
function dial159(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, '159', w / 2, 160, 70, INK, 900, 'center'); T(g, 'Calling your bank', w / 2, 220, 20, '#5B6577', 700, 'center');
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']; keys.forEach((n, i) => { const x = 70 + (i % 3) * 110, y = 300 + Math.floor(i / 3) * 95; const on = (n === '1' && k > 0.1) || (n === '5' && k > 0.4) || (n === '9' && k > 0.7);
    g.fillStyle = on ? '#BFE8CF' : '#F1F3F7'; g.beginPath(); g.arc(x, y, 38, 0, 7); g.fill(); T(g, n, x, y + 2, 30, INK, 800, 'center'); });
  g.fillStyle = GREEN; g.beginPath(); g.arc(w / 2, h - 70, 40, 0, 7); g.fill(); T(g, '✆', w / 2, h - 68, 34, '#FFF', 900, 'center');
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const DIM = { ...IN, exposure: 0.72, warm: -0.02, vignette: 0.4 };
  // Margaret in her kitchen
  const K = SETS.kitchen(E);
  const mag = new Human({ skin: '#EBC0A0', shirt: '#B0466A', pants: '#3A3F4F', hair: '#D9D6D2', iris: '#4A6A8A' }); K.scene.add(mag.group);
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); mag.arm.R.el.add(ph.group);
  const hold = (o = {}) => { mag.group.position.set(0.25, 0, -0.85); mag.group.rotation.set(0, 0, 0); mag.pose({ shR: [38, -32, 8], elR: 98, head: [30, -12, 0], spine: [8, -4, 0], ...o }); };
  const kit = (focus, x = {}) => { E.render(K.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.1, 0));
  const kBlur = (t, o = {}) => { hold(o); const a = 0.75 - t * 0.055, r = 2.3 - 0.25 * Math.sin(t * 0.7); cam.position.set(0.25 + Math.sin(a) * r, 1.5 + 0.12 * Math.sin(t * 0.5), -0.85 + Math.cos(a) * r); cam.lookAt(0.25, 1.2, -0.85); kit(6, { aperture: 0.01, maxblur: 0.016 }); };
  const kMed = (lt, d, o = {}) => { hold(o); const F = V3(0.25, 1.35, -0.85); cam.position.copy(lerpV(V3(1.3, 1.6, 2.3), V3(1.0, 1.55, 1.75), eio(lt / d))); cam.lookAt(F.x, F.y - 0.1, F.z); kit(cam.position.distanceTo(F)); };
  const kFace = (lt, d, o = {}) => { hold(o); const Hh = headW(mag); cam.position.copy(lerpV(V3(1.0, 1.42, 0.75), V3(0.85, 1.4, 0.45), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.18, Hh.z); kit(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const scr = (fn) => ph.draw(fn);
  // scammer's room: dim study, red-shirt figure at a laptop (the story needs it dark here)
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#D9A07E', shirt: '#8E1D2C', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  const seated = (h, lt) => { const a = Math.sin(lt * 16) * 4; h.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], elL: 55, elR: 55, spine: [6, 0, 0], head: [10, 0, 0] }); h.hips.position.y = 0.66; };
  const lair = (lt, d) => { seated(bad, lt); cam.position.copy(lerpV(V3(2.1, 1.75, 1.3), V3(1.8, 1.65, 1.0), eio(lt / d))); cam.lookAt(0.35, 1.0, -0.5); E.render(Q.scene, cam, { ...DIM, focus: 2.2, aperture: 0.003 }); BL(); };
  const CALL1 = [['"Nationwide fraud team."', 1]];

  // 0 · HOOK: frame 1 = the fake text + WOULD YOU CALL THIS NUMBER?; 2.6 s cut to Margaret reading it; £944.82 and the number on their words
  { const st = cut(0), sw = 2.6, fy = Wd('forty-four', 0) - st, cf = Wd('confirming', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: hook card WOULD YOU CALL THIS NUMBER? / FAKE NATIONWIDE TEXT · UK over a big phone with the £944.82 text and a number; 2.6 s cut to Margaret in her kitchen reading it; pills £944.82? on "forty-four", "REQUIRES CONFIRMATION" on "confirming"', draw(lt, d, t) {
      scr((g, w, h) => sms(g, w, h, 1));
      if (lt < sw) { kBlur(t + 3); phone2d(540, 1000, 1.05, (g, w, h) => sms(g, w, h, clamp(lt * 3 + 0.4), seg(lt, 1.2, 1.6))); hookCard('WOULD YOU CALL', 'THIS NUMBER?', 1); pill('FAKE NATIONWIDE TEXT · UK', 540, 540, 1, '#FFFFFF', RED, 44); }
      else { kMed(lt - sw, d - sw); phone2d(790, 1000, 0.58, (g, w, h) => sms(g, w, h, 1, 1));
        pill('£944.82 SPENT?', 540, 390, eob(seg(lt, fy - 0.2, fy + 0.1)), '#FF8A8A', 'rgba(12,14,20,0.85)', 46); pill('"REQUIRES CONFIRMATION"', 540, 500, eob(seg(lt, cf - 0.2, cf + 0.1)), '#FF8A8A', 'rgba(12,14,20,0.85)', 42); }
    } });
    cue(st, 'pop', { gain: 0.6 }); cue(st + sw, 'whoosh', { gain: 0.45 }); cue(st + fy, 'tock', { gain: 0.4 }); }

  // 1 · Margaret didn't spend that, so she rings the number in the text.
  { const st = cut(1), dn = Wd('didn', 1) - st, rg = Wd('rings', 1) - st;
    add({ id: 'S02', at: st, note: 'Margaret close, shaking her head on "didn\'t" (pill SHE DIDN\'T SPEND £944.82); on "rings" big phone: the number in the text highlighted, then CALLING 0333 ••• ••71', draw(lt, d, t) {
      if (lt < rg - 0.15) { scr((g, w, h) => sms(g, w, h, 1, 1)); kFace(lt, d, { head: [24, -10 + 14 * Math.sin(lt * 7) * seg(lt, dn - 0.1, dn + 0.2) * (1 - seg(lt, dn + 0.9, dn + 1.2)), 0] });
        pill("SHE DIDN'T SPEND £944.82", 540, 400, eob(seg(lt, dn - 0.2, dn + 0.1)), '#FFD43B', 'rgba(12,14,20,0.85)', 44); }
      else { scr((g, w, h) => callScr(g, w, h, lt)); kBlur(t + 5); phone2d(540, 940, 1.05, (g, w, h) => (lt < rg + 0.5 ? sms(g, w, h, 1, 1) : callScr(g, w, h, lt - rg)));
        pill('SHE CALLS THE NUMBER IN THE TEXT', 540, 330, eob(seg(lt, rg - 0.1, rg + 0.2)), '#FFFFFF', 'rgba(12,14,20,0.85)', 40); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + rg, 'pop', { gain: 0.5 }); cue(st + rg + 0.5, 'tock', { gain: 0.35 }); }

  // 2 · A calm "fraud team" says her money is at risk, and must move to a safe account.
  { const st = cut(2), fr = Wd('fraud', 2) - st, rk = Wd('risk', 2) - st, sf = Wd('safe', 2) - st;
    add({ id: 'S03', at: st, note: 'blurred kitchen; big phone on the call: speech bubbles "Nationwide fraud team." on "fraud", "Your money is at risk." on "risk", "Move it to a safe account." on "safe" (red); pill MOVE IT TO A "SAFE ACCOUNT"', draw(lt, d, t) {
      const b = [['"Nationwide fraud team."', seg(lt, fr - 0.2, fr + 0.1)], ['"Your money is at risk."', seg(lt, rk - 0.2, rk + 0.1)], ['"Move it to a safe account."', seg(lt, sf - 0.2, sf + 0.1)]];
      scr((g, w, h) => callScr(g, w, h, lt + 3, b)); kBlur(t + 7, { shR: [70, -40, 8], elR: 120, head: [10, -20, 0] });
      phone2d(540, 920, 1.05, (g, w, h) => callScr(g, w, h, lt + 3, b));
      if (lt < sf) pill('"FRAUD TEAM"', 540, 330, eob(seg(lt, fr - 0.1, fr + 0.2)), '#FFFFFF', 'rgba(12,14,20,0.85)', 48);
      else pill('MOVE IT TO A "SAFE ACCOUNT"', 540, 330, eob(seg(lt, sf, sf + 0.3)), '#FF8A8A', 'rgba(12,14,20,0.85)', 44);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + fr, 'pop', { gain: 0.4 }); cue(st + rk, 'pop', { gain: 0.4 }); cue(st + sf, 'pop', { gain: 0.45 }); }

  // 3 · But that number went straight to a scammer. (TWIST, dim room: the story needs it)
  { const st = cut(3), sc = Wd('scammer', 3) - st;
    add({ id: 'S04', at: st, note: 'REVEAL (dim room): a scammer with a laptop takes the call; his phone shows CALL IN: MARGARET, her savings, the "safe account" = MINE; stamp NOT NATIONWIDE on "scammer"', draw(lt, d, t) {
      lair(lt, d); phone2d(540, 1000, 0.62, (g, w, h) => loot(g, w, h, clamp(lt / 1.2)));
      pill('THE NUMBER WENT TO A SCAMMER', 540, 330, eob(seg(lt, 0.05, 0.3)), '#FF8A8A', 'rgba(12,14,20,0.85)', 42);
      stamp('NOT NATIONWIDE', 540, 560, seg(lt, sc - 0.15, sc + 0.15), 88);
    } });
    cue(st + 0.5, 'pop', { gain: 0.45 }); cue(st + sc, 'tock', { gain: 0.45 }); }

  // 4 · Nationwide says it will never ask you to move money to a safe account.
  { const st = cut(4), nv = Wd('never', 4) - st;
    add({ id: 'S05', at: st, note: 'back in the bright kitchen, Margaret lowers the phone; on "never" white card NATIONWIDE WILL NEVER ASK YOU / TO MOVE MONEY TO A "SAFE ACCOUNT"', draw(lt, d, t) {
      scr((g, w, h) => callScr(g, w, h, 0)); kMed(lt, d, { shR: [22, -20, 8], elR: 70, head: [16, -6, 0] });
      fitCard('NATIONWIDE WILL NEVER ASK YOU', 'TO MOVE MONEY TO A "SAFE ACCOUNT"', seg(lt, nv - 0.3, nv + 0.1), RED, 760);
      pill('THERE IS NO "SAFE ACCOUNT"', 540, 1080, eob(seg(lt, nv + 1.2, nv + 1.5)), '#FFFFFF', RED, 46);
    } });
    cue(st + nv, 'pop', { gain: 0.45 }); }

  // 5 · Never call a number from a text. Hang up, and call one five nine.
  { const st = cut(5), hg = Wd('hang', 5) - st, on = Wd('one', 5) - st;
    add({ id: 'S06', at: st, note: 'Margaret close, calm; rows ✗ NEVER CALL A NUMBER FROM A TEXT, ✓ HANG UP on "Hang", ✓ CALL 159 on "one"; then the phone dials 159; green 159 stamp', draw(lt, d, t) {
      scr((g, w, h) => dial159(g, w, h, seg(lt, on - 0.1, on + 0.8))); kFace(lt, d, { head: [14, -6, 0], shR: [22, -20, 8], elR: 70 });
      checkRow('NEVER CALL A NUMBER FROM A TEXT', 640, seg(lt, 0.05, 0.35), false, 40); checkRow('HANG UP', 790, seg(lt, hg - 0.2, hg + 0.1), true, 50); checkRow('CALL 159: YOUR REAL BANK', 940, seg(lt, on - 0.25, on), true, 44);
      stamp('159', 540, 1170, seg(lt, on + 0.2, on + 0.6), 110, GREEN, -0.05);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + hg, 'tock', { gain: 0.4 }); cue(st + on, 'tock', { gain: 0.4 }); cue(st + on + 0.4, 'pop', { gain: 0.5 }); }

  // 6 · Comment NUMBER
  { const st = cut(6), ky = Wd('number', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred kitchen; COMMENT NUMBER card ("I\'ll DM you the warning signs")', draw(lt, d, t) {
      kBlur(t + 6); commentCard('NUMBER', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the warning signs");
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 7 · Send this to someone who banks on their phone. Follow for more.
  { const st = cut(7), fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'wide kitchen pull-back, Margaret relaxed (phone lowered); card SEND THIS TO SOMEONE / WHO BANKS ON THEIR PHONE ↗; on "Follow" FOLLOW @SecureWithVikash', draw(lt, d, t) {
      scr((g, w, h) => dial159(g, w, h, 1)); hold({ shR: [12, -10, 8], elR: 40, head: [8, 0, 0] });
      cam.position.copy(lerpV(V3(1.4, 1.7, 2.4), V3(1.7, 1.95, 3.2), eio(lt / d))); cam.lookAt(0.25, 1.1, -0.85); kit(3.4, { aperture: 0.0015 });
      if (lt < fo - 0.1) fitCard('SEND THIS TO SOMEONE', 'WHO BANKS ON THEIR PHONE ↗', seg(lt, 0.05, 0.35), RED, 900);
      else { pill('FOLLOW', 540, 900, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1040, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  // SOUND TEST cues (kit/SKILL.md, 15-17 Dec only): music drops out just before the twist and before the fix, each coming back with a hit; a riser into the CTA
  cue(L(3) - 0.6, 'drop', { dur: 0.6, hit: true });
  cue(L(4) - 0.6, 'drop', { dur: 0.6, hit: true });
  cue(L(6) - 1.2, 'riser', { dur: 1.2 });

  return { shots: S, cues: CUES };
}
