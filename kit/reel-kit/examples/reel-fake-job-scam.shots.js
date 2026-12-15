// SCAM ALERT · FAKE CHRISTMAS JOB ("You've got the job! Just pay £45 for your uniform") : SecureWithVikash, Deep Dive 3D (bright study room, sunny street, dim scammer room).
// Frame 1 = the scammer's chat + WOULD YOU PAY FOR THIS UNIFORM?; twist at 15 s, the rule at ~57%. BrightBox Gifts is fictional.
// SOUND TEST day 2 (15-17 Dec): script.json "drama": true + drop cues before the twist and the fix + a riser into the CTA.
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { ellipsoid, smin, mesh } from './core/sdf.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
const DARK = 'rgba(12,14,20,0.85)';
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
const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
/** a fingertip: soft ring + dot, p = press 0..1 */
function finger(g, x, y, p) { g.save(); g.globalAlpha = 0.85; g.strokeStyle = '#1D70B8'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, lerp(34, 26, p), 0, 7); g.stroke(); g.fillStyle = `rgba(29,112,184,${0.25 + 0.4 * p})`; g.beginPath(); g.arc(x, y, 20, 0, 7); g.fill(); g.restore(); }
/** long hair: a soft bob behind the head and over the ears, added to human.head */
let BOB = null;
function longHair(h, col) { BOB ||= mesh((p) => smin(ellipsoid(p, [0, 0.07, -0.05], [0.115, 0.16, 0.065]), smin(ellipsoid(p, [-0.098, 0.05, -0.015], [0.03, 0.14, 0.05]), ellipsoid(p, [0.098, 0.05, -0.015], [0.03, 0.14, 0.05]), 0.03), 0.04), [[-0.17, -0.15, -0.16], [0.17, 0.27, 0.08]], 0.008); const m = new THREE.Mesh(BOB, new THREE.MeshStandardMaterial({ color: col, roughness: 0.65 })); m.castShadow = true; m.receiveShadow = true; h.head.add(m); }
const walkPose = (h, ph, extra = {}) => { const s = Math.sin(ph); h.pose({ hipL: [s * 26, 0, 2], hipR: [-s * 26, 0, 2], knL: Math.max(0, -Math.sin(ph + 0.6)) * 40 + 4, knR: Math.max(0, Math.sin(ph + 0.6)) * 40 + 4, shL: [-s * 20, 0, 6], shR: [s * 20, 0, 6], elL: 18, elR: 18, spine: [3, s * 4, 0], ...extra }); h.hips.position.y = 0.93 - Math.abs(Math.cos(ph)) * 0.012; };

// ── phone screens (360 x 740) ──
/** the "recruiter" chat; msgs = [text lines[], k, mine?] */
function chat(g, w, h, msgs) {
  g.fillStyle = '#EFE9E1'; g.fillRect(0, 0, w, h); g.fillStyle = '#2B5F58'; g.fillRect(0, 0, w, 112); g.fillStyle = '#F2B233'; g.beginPath(); g.arc(50, 72, 24, 0, 7); g.fill(); T(g, 'B', 50, 73, 24, '#FFF', 900, 'center'); T(g, 'BrightBox Gifts', 86, 62, 22, '#FFF', 900); T(g, 'Hiring team', 86, 90, 16, '#CFE3DF', 700);
  let y = 136; msgs.forEach(([ls, k, mine]) => { if (k <= 0) return; const bh = 26 + ls.length * 32; g.save(); g.globalAlpha = clamp(k * 3); g.translate(0, (1 - eo(clamp(k * 2))) * 30); rr(g, mine ? 70 : 16, y, 274, bh, 18, mine ? '#D7F5CC' : '#FFFFFF'); ls.forEach((s, i) => T(g, s.replace('!!', ''), mine ? 86 : 32, y + 30 + i * 32, 21, s.includes('!!') ? RED : INK, s.includes('!!') ? 900 : 650)); g.restore(); y += bh + 14; });
}
const M1 = ["You've got the job! 🎉"], M2 = ['Just send £45 first!!', 'for your uniform.'];
/** the job advert. k reveals the three perks */
function advert(g, w, h, k1, k2, k3) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#D62839'; g.fillRect(0, 0, w, 190); T(g, 'CHRISTMAS', w / 2, 86, 36, '#FFF', 900, 'center'); T(g, 'TEAM WANTED', w / 2, 134, 36, YEL, 900, 'center'); T(g, 'BrightBox Gifts', w / 2, 226, 22, INK, 800, 'center');
  [['Easy shifts', k1], ['£19 an hour', k2], ['Start Monday', k3]].forEach(([s, k], i) => { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); const y = 270 + i * 105; rr(g, 24, y, w - 48, 84, 16, '#FFF6DC'); g.fillStyle = GREEN; g.beginPath(); g.arc(66, y + 42, 20, 0, 7); g.fill(); T(g, '✓', 66, y + 43, 24, '#FFF', 900, 'center'); T(g, s, 102, y + 43, 28, INK, 900); g.restore(); });
  rr(g, 24, 610, w - 48, 74, 37, '#1D70B8'); T(g, 'Apply now', w / 2, 648, 28, '#FFF', 900, 'center');
}
function pay(g, w, h, k) { g.fillStyle = '#F6F7F9'; g.fillRect(0, 0, w, h); T(g, 'Send money', w / 2, 100, 26, INK, 900, 'center'); rr(g, 24, 150, w - 48, 190, 22, '#FFFFFF'); T(g, 'BrightBox uniform', w / 2, 196, 21, '#5B6577', 800, 'center'); T(g, '£45.00', w / 2, 270, 64, INK, 900, 'center');
  const on = k > 0.5; rr(g, 24, 390, w - 48, 80, 40, on ? GREEN : '#1D70B8'); T(g, on ? 'Sent ✓' : 'Send', w / 2, 431, 30, '#FFF', 900, 'center'); if (!on) finger(g, 250, 436, clamp(k * 2)); if (on) { T(g, 'Balance', w / 2, 540, 20, '#5B6577', 800, 'center'); T(g, '£61.20', w / 2, 590, 42, RED, 900, 'center'); } }
/** the scammer's list of victims; k reveals */
function loot(g, w, h, k) { g.fillStyle = '#14161C'; g.fillRect(0, 0, w, h); T(g, 'FAKE JOB · TODAY', w / 2, 90, 26, '#FF6B6B', 900, 'center');
  ['Jade', 'Tom', 'Aisha', 'Luke', 'Megan'].forEach((n, i) => { const kk = clamp(k * 5 - i); if (kk <= 0) return; g.save(); g.globalAlpha = kk; rr(g, 20, 130 + i * 92, w - 40, 78, 14, '#232733'); T(g, n, 40, 170 + i * 92, 25, '#FFF', 900); T(g, i ? '+ £45' : '+ £105', w - 40, 170 + i * 92, 27, '#7CE0A3', 900, 'right'); g.restore(); }); T(g, 'Jobs: 0', w / 2, 650, 34, '#FF8A8A', 900, 'center'); }
// ── laptop screen (880 x 560) ──
function careers(g, w, h, k) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F1F3F7'; g.fillRect(0, 0, w, 66); rr(g, 60, 14, w - 120, 40, 20, '#FFFFFF'); T(g, 'the company\'s real website  ›  Jobs', w / 2, 35, 22, '#4A5468', 700, 'center');
  T(g, 'BrightBox Gifts · Jobs', 50, 125, 38, INK, 900); g.strokeStyle = '#1D70B8'; g.lineWidth = 4; g.beginPath(); g.roundRect(50, 170, w - 100, 70, 14); g.stroke(); const q = 'Christmas team'; T(g, q.slice(0, Math.ceil(q.length * clamp(k * 2))), 76, 207, 30, INK, 800);
  if (k > 0.6) { rr(g, 50, 280, w - 100, 180, 20, '#FDE7E9'); T(g, '0 jobs found', w / 2, 345, 54, RED, 900, 'center'); T(g, "We don't have this job.", w / 2, 415, 28, INK, 700, 'center'); } }
/** a folded-out uniform tabard, drawn flat */
function uniform(cx, cy, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(cx, cy); ctx.scale(s * eob(clamp(k)), s * eob(clamp(k))); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.fillStyle = '#C8283C'; ctx.beginPath(); ctx.moveTo(-70, -150); ctx.lineTo(-170, -95); ctx.lineTo(-135, -10); ctx.lineTo(-100, -30); ctx.lineTo(-100, 160); ctx.lineTo(100, 160); ctx.lineTo(100, -30); ctx.lineTo(135, -10); ctx.lineTo(170, -95); ctx.lineTo(70, -150); ctx.quadraticCurveTo(0, -95, -70, -150); ctx.fill(); ctx.shadowBlur = 0;
  ctx.strokeStyle = '#F4F1EA'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-72, -148); ctx.quadraticCurveTo(0, -88, 72, -148); ctx.stroke(); rr(ctx, -75, -40, 150, 54, 8, '#F2B233'); T(ctx, 'JADE', 0, -12, 36, INK, 900, 'center');
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(40, 60, 170, 76, 14); ctx.fill(); T(ctx, '£45', 125, 100, 52, RED, 900, 'center'); ctx.restore(); }

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const DIM = { ...IN, exposure: 0.74, warm: -0.02, vignette: 0.4 };
  const look = { skin: '#E9B894', shirt: '#2E9C8F', pants: '#33415C', hair: '#8A4B2A', iris: '#4A6A4A' };
  const R = CY.studyRoom(E), LT = R.laptop, jade = new Human(look); R.scene.add(jade.group); longHair(jade, look.hair);
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); jade.arm.R.el.add(ph.group);
  const HF = CY.houseFront(E), jade2 = new Human(look); HF.scene.add(jade2.group); longHair(jade2, look.hair); jade2.spine.add(CY.backpack('#8E5EA2'));
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#D9A07E', shirt: '#3B3F47', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  const sit = (h, o = {}) => { h.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, shL: [42, 0, 10], shR: [42, 0, 10], elL: 55, elR: 55, spine: [6, 0, 0], head: [8, 0, 0], ...o }); h.hips.position.y = 0.66; };
  // Jade stands by the window side of the room, phone in hand
  const B = V3(-0.9, 0, 0.5);
  const hold = (o = {}) => { ph.group.visible = true; jade.group.position.copy(B); jade.group.rotation.set(0, 0.25, 0); jade.pose({ shR: [38, -32, 8], elR: 98, head: [30, -12, 0], spine: [8, -4, 0], ...o }); jade.hips.position.y = 0.93; };
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.1, 0));
  const blur = (t, o = {}) => { hold(o); const a = 0.75 - t * 0.03, r = 2.3 - 0.2 * Math.sin(t * 0.7); cam.position.set(B.x + Math.sin(a) * r, 1.5 + 0.1 * Math.sin(t * 0.5), B.z + Math.cos(a) * r); cam.lookAt(B.x, 1.22, B.z); room(6, { aperture: 0.01, maxblur: 0.016 }); };
  const med = (lt, d, o = {}) => { hold(o); const F = B.clone().add(V3(0, 1.35, 0)); cam.position.copy(B).add(lerpV(V3(1.35, 1.6, 2.9), V3(1.05, 1.55, 2.35), eio(lt / d))); cam.lookAt(F.x + 0.12, F.y - 0.08, F.z); room(cam.position.distanceTo(F)); };
  const face = (lt, d, o = {}) => { hold(o); const Hh = headW(jade); cam.position.copy(B).add(lerpV(V3(0.95, 1.48, 2.2), V3(0.8, 1.45, 1.85), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.12, Hh.z); room(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const scr = (fn) => ph.draw(fn);
  const shoulder = (lt, d) => { ph.group.visible = false; jade.group.position.set(0.3, 0, -0.2); jade.group.rotation.set(0, Math.PI, 0); const a = Math.sin(lt * 18) * 4; sit(jade, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.75, 1.48, 0), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); room(1.4, { aperture: 0.004 }); };
  const card = (fn, k, cy) => { if (k <= 0) return; const sc = lerp(0.92, 1, eob(clamp(k))); ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(540, cy); ctx.scale(sc, sc); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; rr(ctx, -505, -330, 1010, 660, 34, '#1E2229'); ctx.shadowBlur = 0; ctx.beginPath(); ctx.roundRect(-480, -306, 960, 611, 14); ctx.clip(); ctx.translate(-480, -306); ctx.scale(960 / 880, 611 / 560); fn(ctx, 880, 560); ctx.restore(); };

  // 0 · Would you pay for this uniform? You've got the job. Just send forty-five pounds first.
  { const st = cut(0), sw = 1.85, jb = Wd('job', 0) - st, ff = Wd('forty-five', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: hook card WOULD YOU PAY FOR THIS UNIFORM? / a red shop uniform with a £45 tag, pill FAKE JOB SCAM · UK; 1.85 s cut to Jade reading the chat, big phone: "You\'ve got the job!" then "Just send £45 first"', draw(lt, d, t) {
      const f = (g, w, h) => chat(g, w, h, [[M1, seg(lt, jb - 0.6, jb - 0.2)], [M2, seg(lt, ff - 0.5, ff - 0.1)]]); scr(f);
      if (lt < sw) { blur(t, { head: [24, -10, 0] }); uniform(540, 900, lerp(1.75, 1.9, eio(lt / sw)), 1); hookCard('WOULD YOU PAY', 'FOR THIS UNIFORM?', 1); pill('FAKE JOB SCAM · UK', 540, 1310, 1, '#FFFFFF', RED, 46); }
      else { med(lt - sw, d - sw, { head: [lerp(26, 16, seg(lt, jb, jb + 0.5)), -10, 0] }); phone2d(775, 960, 0.72, f, 0.02);
        if (lt < ff - 0.2) pill("YOU'VE GOT THE JOB!", 540, 305, eob(seg(lt, jb - 0.4, jb - 0.1)), '#FFFFFF', GREEN, 54); else pill('JUST SEND £45 FIRST', 540, 305, eob(seg(lt, ff - 0.2, ff + 0.1)), '#FFFFFF', RED, 54); }
    } });
    cue(st + sw, 'whoosh', { gain: 0.45 }); cue(st + jb - 0.3, 'pop', { gain: 0.5 }); cue(st + ff - 0.2, 'pop', { gain: 0.5 }); }

  // 1 · Jade needs Christmas money. Easy shifts, great pay, and she starts on Monday.
  { const st = cut(1), ea = Wd('easy', 1) - st, gr = Wd('great', 1) - st, mo = Wd('starts', 1) - st;
    add({ id: 'S02', at: st, note: 'Jade, face close, low balance pill (£106.20); on "Easy" the job advert: ✓ easy shifts, ✓ £19 an hour, ✓ start Monday, each on its word', draw(lt, d, t) {
      const f = (g, w, h) => advert(g, w, h, seg(lt, ea - 0.1, ea + 0.2), seg(lt, gr - 0.1, gr + 0.2), seg(lt, mo - 0.1, mo + 0.2)); scr(f);
      if (lt < ea - 0.15) { face(lt, ea); pill('JADE NEEDS CHRISTMAS MONEY', 540, 305, eob(seg(lt, 0.1, 0.4)), YEL, DARK, 46); pill('IN HER ACCOUNT: £106.20', 540, 1290, eob(seg(lt, 0.5, 0.8)), '#FFFFFF', DARK, 44); }
      else { blur(t); phone2d(540, 900, lerp(1.02, 1.12, eio(seg(lt, ea, d))), f); pill('THE ADVERT SHE FOUND', 540, 340, eob(seg(lt, ea - 0.1, ea + 0.2)), '#FFFFFF', DARK, 44); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ea - 0.15, 'whoosh', { gain: 0.35 }); [ea, gr, mo].forEach((x) => cue(st + x, 'tock', { gain: 0.4 })); }

  // 2 · So she pays. Then they want more money for training, and her bank details.
  { const st = cut(2), py = Wd('pays', 2) - st, th = Wd('then', 2) - st, tr = Wd('training', 2) - st, bk = Wd('bank', 2) - st;
    add({ id: 'S03', at: st, note: 'phone: she sends £45 (Sent ✓, balance drops); on "Then" back to the chat: "£60 more for training" on "training", "and your bank details" on "bank"; pills stack', draw(lt, d, t) {
      if (lt < th - 0.1) { const f = (g, w, h) => pay(g, w, h, seg(lt, 0.1, py + 0.35)); scr(f); blur(t); phone2d(540, 930, 1.05, f); pill('SHE PAYS £45', 540, 350, eob(seg(lt, py - 0.1, py + 0.2)), '#FF8A8A', DARK, 54); }
      else { const f = (g, w, h) => chat(g, w, h, [[['Thanks Jade! 👍'], 1], [['Now £60 more!!', 'for your training.'], seg(lt, tr - 0.7, tr - 0.3)], [['And your bank details!!', 'so we can pay you.'], seg(lt, bk - 0.4, bk)]]); scr(f);
        med(lt - th, d - th, { head: [26, -10 + 6 * Math.sin(lt * 4), 0] }); phone2d(775, 940, 0.8, f, 0.02); pill('+ £60 FOR "TRAINING"', 540, 305, eob(seg(lt, tr - 0.2, tr + 0.1)), '#FF8A8A', DARK, 50); pill('+ HER BANK DETAILS', 540, 1310, eob(seg(lt, bk - 0.1, bk + 0.2)), '#FFFFFF', RED, 50); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + py + 0.2, 'pop', { gain: 0.5 }); cue(st + th, 'whoosh', { gain: 0.35 }); cue(st + tr - 0.3, 'pop', { gain: 0.4 }); cue(st + bk, 'pop', { gain: 0.45 }); }

  // 3 · But there is no job. There never was. (TWIST)
  { const st = cut(3), nj = Wd('no', 3) - st, sp = Wd('never', 3) - st - 0.4;
    add({ id: 'S04', at: st, note: 'Monday 9:00: Jade arrives at the address, it is just a house (No. 12), she looks around; stamp NO SHOP. NO JOB. on "no"; on "There never was" the scammer\'s dim room: list of victims, Jobs: 0', draw(lt, d, t) {
      if (lt < sp) { jade2.group.position.set(0.3, 0, 1.2); jade2.group.rotation.set(0, Math.PI * 0.86, 0); jade2.pose({ head: [-4, 35 * Math.sin(lt * 3.2), 0], shL: [6, 0, 8], shR: [6, 0, 8], elL: 14, elR: 14 }); jade2.hips.position.y = 0.93;
        cam.position.copy(lerpV(V3(1.3, 1.7, 8.6), V3(1.1, 1.65, 7.7), eio(lt / sp))); cam.lookAt(0.42, 1.35, -0.6); E.render(HF.scene, cam, { ...OUT, focus: 6.8, aperture: 0.0015 }); BL();
        pill('MONDAY, 9:00 · "THE SHOP"', 540, 340, eob(seg(lt, 0.02, 0.25)), '#FFFFFF', DARK, 48); stamp('NO SHOP. NO JOB.', 540, 1230, seg(lt, nj - 0.12, nj + 0.15), 84); }
      else { const q = lt - sp, a = Math.sin(lt * 16) * 4; sit(bad, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); cam.position.copy(lerpV(V3(2.1, 1.75, 1.3), V3(1.9, 1.68, 1.1), eio(q / (d - sp)))); cam.lookAt(0.35, 1.0, -0.5); E.render(Q.scene, cam, { ...DIM, focus: 2.2 }); BL(); const f = (g, w, h) => loot(g, w, h, clamp(0.35 + q * 1.4)); phone2d(540, 930, 0.95, f); pill('THE "HIRING TEAM" IS A SCAMMER', 540, 340, eob(seg(q, 0, 0.2)), '#FF8A8A', DARK, 44); }
    } });
    cue(st + nj, 'tock', { gain: 0.5 }); cue(st + sp, 'whoosh', { gain: 0.45 }); }

  // 4 · You should never have to pay to get a job. (THE RULE)
  { const st = cut(4), nv = Wd('never', 4) - st;
    add({ id: 'S05', at: st, note: 'bright room again, Jade lowers the phone; big card YOU SHOULD NEVER HAVE / TO PAY TO GET A JOB; small row: uniform, training, checks crossed out', draw(lt, d, t) {
      scr((g, w, h) => chat(g, w, h, [[M1, 1], [M2, 1]])); med(lt, d, { shR: [22, -20, 8], elR: 70, head: [12, -6, 0] }); fitCard('YOU SHOULD NEVER HAVE', 'TO PAY TO GET A JOB', seg(lt, 0.1, 0.5), RED, 980);
      pill('NOT FOR A UNIFORM, TRAINING OR CHECKS', 540, 1270, eob(seg(lt, nv + 0.5, nv + 0.8)), '#FFFFFF', RED, 38);
    } });
    cue(st + 0.15, 'pop', { gain: 0.45 }); cue(st + nv + 0.6, 'tock', { gain: 0.4 }); }

  // 5 · Asked for money? Walk away. Then check the company's real website. Is the job even there?
  { const st = cut(5), wk = Wd('walk', 5) - st, th = Wd('then', 5) - st, is = Wd('is', 5) - st;
    add({ id: 'S06', at: st, note: '✗ ASKED FOR MONEY? / ✓ WALK AWAY rows over Jade; on "Then" over her shoulder at the laptop, the company\'s real jobs page: she types the job, "0 jobs found" on "Is the job even there"', draw(lt, d, t) {
      if (lt < th - 0.1) { scr((g, w, h) => chat(g, w, h, [[M1, 1], [M2, 1]])); face(lt, th, { shR: [22, -20, 8], elR: 70, head: [14, -8, 0] }); checkRow('ASKED FOR MONEY?', 1080, seg(lt, 0.02, 0.25), false, 56); checkRow('WALK AWAY', 1235, seg(lt, wk - 0.15, wk + 0.1), true, 56); }
      else { const k = lt < is - 0.1 ? 0.58 * seg(lt, th + 0.3, is - 0.3) : 1, f = (g, w, h) => careers(g, w, h, k); LT.draw(f); shoulder(lt - th, d - th); card(f, seg(lt, th, th + 0.3), 850); pill("CHECK THE COMPANY'S REAL WEBSITE", 540, 400, eob(seg(lt, th, th + 0.3)), '#FFFFFF', GREEN, 42); stamp("IT'S NOT THERE", 540, 1270, seg(lt, is + 0.45, is + 0.7), 80); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + wk, 'pop', { gain: 0.45 }); cue(st + th, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 4; i++) cue(st + th + 0.4 + i * 0.18, 'tock', { gain: 0.22 }); cue(st + is, 'pop', { gain: 0.5 }); }

  // 6 · Comment JOB
  { const st = cut(6), ky = Wd('job', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred room; COMMENT JOB card ("I\'ll DM you the checks")', draw(lt, d, t) { blur(t); commentCard('JOB', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the checks"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 7 · Send this to someone looking for work. Follow for more.
  { const st = cut(7), fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'sunny street: Jade walks away from the house, toward camera, relaxed; card SEND THIS TO SOMEONE / LOOKING FOR WORK ↗; FOLLOW @SecureWithVikash', draw(lt, d, t) {
      jade2.group.rotation.set(0, 0.1, 0); jade2.group.position.set(0, 0, 0.4 + lt * 0.9); walkPose(jade2, lt * 6.5); cam.position.set(0.45 + lt * 0.03, 1.6, 7.6 + lt * 0.35); cam.lookAt(0.1, 1.45, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) fitCard('SEND THIS TO SOMEONE', 'LOOKING FOR WORK ↗', seg(lt, 0.05, 0.35), RED, 500);
      else { pill('FOLLOW', 540, 420, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 560, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  // SOUND TEST cues (kit/SKILL.md, 15-17 Dec only)
  cue(L(3) - 0.6, 'drop', { dur: 0.6, hit: true });
  cue(L(4) - 0.6, 'drop', { dur: 0.6, hit: true });
  cue(L(6) - 1.2, 'riser', { dur: 1.2 });

  return { shots: S, cues: CUES };
}
