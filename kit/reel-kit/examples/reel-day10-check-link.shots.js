// DAY 10/30 · WOULD YOU TAP THIS LINK? (copy it, check it on VirusTotal, open the real app) : SecureWithVikash, Deep Dive 3D (sunny campus, phone in hand).
// Frame 1 = the fake Netflix text + WOULD YOU TAP THIS LINK?; the DAY 10/30 pill from 3 s. Scan numbers on the result screens are examples.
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
const SERIES = 'DAY 10/30 · SECURE YOURSELF';
const LINK = 'netflix-billing-help.***';

// ── phone screens (360 x 740) ──
/** the scam text. o: { hl: link highlight, fx, fy, fp: finger, menu: long-press menu k, copy: "Copy Link" pressed k } */
function sms(g, w, h, o = {}) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, 120);
  g.fillStyle = '#9AA3B2'; g.beginPath(); g.arc(w / 2, 52, 26, 0, 7); g.fill(); T(g, 'N', w / 2, 53, 24, '#FFF', 900, 'center'); T(g, 'NETFLIX  ›', w / 2, 100, 18, INK, 700, 'center');
  rr(g, 14, 150, 320, 200, 22, '#E9E9EB');
  ['Your payment failed.', 'Update your details to keep', 'watching:'].forEach((s, i) => T(g, s, 30, 184 + i * 34, 21, INK, 650));
  if (o.hl > 0) { g.fillStyle = `rgba(255,212,59,${0.85 * clamp(o.hl * 2)})`; g.fillRect(24, 290, 296, 40); }
  T(g, LINK, 30, 311, 22, '#2F6FB5', 900); g.fillStyle = '#2F6FB5'; g.fillRect(30, 325, 262, 2);
  if (o.menu > 0) { g.save(); g.globalAlpha = clamp(o.menu * 3); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, 365, w, h); const s = lerp(0.85, 1, eob(clamp(o.menu))); g.translate(180, 400); g.scale(s, s); rr(g, -150, 0, 300, 216, 22, '#FFFFFF');
    if (o.copy > 0) { g.fillStyle = `rgba(46,158,91,${0.28 * clamp(o.copy * 2)})`; g.fillRect(-150, 72, 300, 72); }
    [['Open Link', '#9AA3B2'], ['Copy Link', GREEN], ['Share…', '#9AA3B2']].forEach(([s2, c], i) => { T(g, s2, -124, 36 + i * 72, 26, c, i === 1 ? 900 : 600); if (i) { g.fillStyle = '#E3E7EE'; g.fillRect(-150, i * 72, 300, 2); } }); g.restore(); }
  if (o.fx != null) finger(g, o.fx, o.fy, o.fp || 0);
}
function vtTop(g, w) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, 740); g.fillStyle = '#1B2B4B'; g.fillRect(0, 0, w, 120); T(g, 'VirusTotal', w / 2, 76, 32, '#FFFFFF', 900, 'center'); }
/** paste + scan. k = paste 0..1, sc = scanners 0..1 */
function vt(g, w, h, k, sc = 0) {
  vtTop(g, w); ['FILE', 'URL', 'SEARCH'].forEach((s, i) => { T(g, s, 66 + i * 114, 160, 21, i === 1 ? '#1D70B8' : '#8A93A5', 900, 'center'); }); g.fillStyle = '#1D70B8'; g.fillRect(140, 180, 80, 5);
  g.strokeStyle = k > 0 ? '#1D70B8' : '#C3CBD8'; g.lineWidth = 3; g.beginPath(); g.roundRect(20, 210, w - 40, 62, 12); g.stroke();
  if (k > 0) T(g, ('https://' + LINK).slice(0, Math.ceil(32 * clamp(k * 1.4))), 32, 242, 19, INK, 800); else T(g, 'Paste a link here', 34, 242, 20, '#9AA3B2', 600);
  if (sc <= 0) { rr(g, 100, 300, 160, 56, 28, '#1D70B8'); T(g, 'Check', 180, 329, 24, '#FFF', 900, 'center'); }
  else { const n = Math.round(72 * clamp(sc)); T(g, 'Checking…', w / 2, 312, 22, '#5B6577', 800, 'center');
    for (let i = 0; i < 72; i++) { const x = 48 + (i % 8) * 38, y = 360 + Math.floor(i / 8) * 38; rr(g, x - 14, y - 14, 28, 28, 7, i < n ? (rnd(i * 3.3) > 0.8 ? '#E5484D' : '#7FC79B') : '#E3E7EE'); } }
}
function result(g, w, h, bad, k) {
  vtTop(g, w); const c = bad ? '#E5484D' : GREEN; g.lineWidth = 18; g.strokeStyle = '#E3E7EE'; g.beginPath(); g.arc(w / 2, 250, 82, 0, 7); g.stroke(); g.strokeStyle = c; g.beginPath(); g.arc(w / 2, 250, 82, -1.57, -1.57 + 6.28 * clamp(k) * (bad ? 0.2 : 1)); g.stroke();
  T(g, bad ? String(Math.round(14 * clamp(k))) : '0', w / 2, 240, 56, c, 900, 'center'); T(g, 'flagged it', w / 2, 284, 18, '#5B6577', 800, 'center');
  rr(g, 20, 365, w - 40, 60, 12, bad ? '#FDE7E9' : '#E4F5EB'); T(g, bad ? 'Flagged as malicious' : 'No scanner flagged it', w / 2, 396, 23, c, 900, 'center');
  ['Scanner A', 'Scanner B', 'Scanner C', 'Scanner D'].forEach((s, i) => { const y = 470 + i * 58; T(g, s, 30, y, 20, INK, 700); T(g, bad ? ['Phishing', 'Malicious', 'Phishing', 'Phishing'][i] : ['Clean', 'Unrated', 'Clean', 'Unrated'][i], w - 30, y, 20, bad ? '#E5484D' : i % 2 ? '#8A93A5' : GREEN, 900, 'right'); g.fillStyle = '#EEF1F5'; g.fillRect(24, y + 27, w - 48, 2); });
}
/** the home screen, then the real app */
function app(g, w, h, k) {
  if (k < 0.5) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7FB2E5'); gr.addColorStop(1, '#D8E6F3'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const cs = ['#3BA55C', '#F2B233', '#3E7CC9', '#8E5EA2', '#14161C', '#E87A8C', '#5E9A50', '#FFFFFF', '#C8734A'];
    cs.forEach((c, i) => { const x = 70 + (i % 3) * 110, y = 170 + Math.floor(i / 3) * 130; rr(g, x - 38, y - 38, 76, 76, 18, c); }); T(g, 'TV', 180, 301, 30, '#FFFFFF', 900, 'center'); T(g, 'Netflix app', 180, 358, 18, INK, 800, 'center'); finger(g, 196, 322, clamp(k * 3)); }
  else { g.fillStyle = '#14161C'; g.fillRect(0, 0, w, h); T(g, 'Account', 30, 100, 32, '#FFF', 900); [['Plan', 'Standard'], ['Payment', 'OK ✓'], ['Next bill', '2 January']].forEach(([a, b], i) => { rr(g, 20, 150 + i * 100, w - 40, 82, 14, '#232733'); T(g, a, 40, 191 + i * 100, 20, '#9AA3B2', 800); T(g, b, w - 40, 191 + i * 100, 24, i === 1 ? '#7CE0A3' : '#FFF', 900, 'right'); }); }
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill(SERIES); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const C = CY.campus(E, { sticks: 0 });
  const pri = new Human({ skin: '#B98263', shirt: '#E0913A', pants: '#2B3550', hair: '#1A1009', iris: '#3A2618' }); C.scene.add(pri.group); longHair(pri, '#1A1009'); pri.spine.add(CY.backpack('#3E7CC9'));
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); pri.arm.R.el.add(ph.group);
  const B = V3(0.1, 0, 3);
  const hold = (o = {}) => { pri.group.position.copy(B); pri.group.rotation.set(0, 0, 0); pri.pose({ shR: [38, -32, 8], elR: 98, head: [30, -12, 0], spine: [8, -4, 0], ...o }); pri.hips.position.y = 0.93; };
  const out = (focus, x = {}) => { E.render(C.scene, cam, { ...OUT, focus, ...x }); BL(); };
  const headW = () => pri.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.1, 0));
  const blur = (t, o = {}) => { hold(o); const a = 0.6 - t * 0.03, r = 2.6 - 0.25 * Math.sin(t * 0.7); cam.position.set(B.x + Math.sin(a) * r, 1.5 + 0.1 * Math.sin(t * 0.5), B.z + Math.cos(a) * r); cam.lookAt(B.x, 1.25, B.z); out(7, { aperture: 0.01, maxblur: 0.016 }); };
  const med = (lt, d, o = {}) => { hold(o); const F = B.clone().add(V3(0, 1.35, 0)); cam.position.copy(B).add(lerpV(V3(1.25, 1.62, 3.3), V3(0.95, 1.55, 2.7), eio(lt / d))); cam.lookAt(F.x + 0.15, F.y - 0.05, F.z); out(cam.position.distanceTo(F)); };
  const face = (lt, d, o = {}) => { hold(o); const Hh = headW(); cam.position.copy(B).add(lerpV(V3(-1.0, 1.5, 2.3), V3(-0.82, 1.46, 1.95), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.14, Hh.z); out(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const scr = (fn) => ph.draw(fn);

  // 0 · Would you tap this link? Netflix says your payment failed.
  { const st = cut(0), sw = 1.6, fl = Wd('failed', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: hook card WOULD YOU TAP THIS LINK? / FAKE NETFLIX TEXT · UK over a big phone with the scam text; 1.6 s cut to Priya on a sunny campus path reading it; pill "YOUR PAYMENT FAILED" on "failed"', draw(lt, d, t) {
      const f = (g, w, h) => sms(g, w, h, { hl: seg(lt, 0.7, 1.1) }); scr(f);
      if (lt < sw) { blur(t); phone2d(540, 980, 1.05, f); hookCard('WOULD YOU TAP', 'THIS LINK?', 1); pill('FAKE NETFLIX TEXT · UK', 540, 1310, 1, '#FFFFFF', RED, 44); }
      else { med(lt - sw, d - sw); phone2d(800, 980, 0.6, f, 0.03); pill('"YOUR PAYMENT FAILED"', 540, 305, eob(seg(lt, fl - 0.5, fl - 0.2)), '#FF8A8A', DARK, 46); }
    } });
    cue(st, 'pop', { gain: 0.6 }); cue(st + sw, 'whoosh', { gain: 0.45 }); cue(st + fl - 0.3, 'tock', { gain: 0.4 }); }

  // 1 · Priya nearly does. But there's a way to check a link, without opening it.
  { const st = cut(1), bt = Wd('but', 1) - st, ck = Wd('check', 1) - st, wo = Wd('without', 1) - st;
    add({ id: 'S02', at: st, note: 'big phone: a fingertip slides toward the link and stops just short (PRIYA NEARLY TAPS); on "But" cut to her face, thinking; card CHECK THE LINK / WITHOUT OPENING IT', draw(lt, d, t) {
      const k = eo(clamp(lt / 0.95)), f = (g, w, h) => sms(g, w, h, { hl: 1, fx: lerp(300, 200, k), fy: lerp(640, 366, k), fp: 0 });
      if (lt < bt - 0.08) { scr(f); blur(t); phone2d(540, 900, 1.05, f); pill('PRIYA NEARLY TAPS IT', 540, 390, eob(seg(lt, 0.15, 0.45)), '#FFFFFF', DARK, 48); }
      else { scr((g, w, h) => sms(g, w, h)); const q = lt - bt; face(q, d - bt, { head: [lerp(26, 4, eo(clamp(q / 1.2))), -8, 5 * Math.sin(q * 2)] }); fitCard('CHECK THE LINK', 'WITHOUT OPENING IT', seg(lt, ck - 0.2, ck + 0.2), GREEN, 1130); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + bt, 'whoosh', { gain: 0.4 }); cue(st + ck, 'pop', { gain: 0.45 }); }

  // 2 · Don't tap. Press and hold it, and copy the link.
  { const st = cut(2), pr = Wd('press', 2) - st, cp = Wd('copy', 2) - st;
    add({ id: 'S03', at: st, note: 'phone: ✗ DON\'T TAP; on "Press" the finger holds the link and the menu opens (PRESS AND HOLD); on "copy" COPY LINK goes green', draw(lt, d, t) {
      const mk = seg(lt, pr + 0.35, pr + 0.65), ck = seg(lt, cp, cp + 0.25), f = (g, w, h) => sms(g, w, h, { hl: 1, menu: mk, copy: ck, fx: lerp(200, 250, seg(lt, cp - 0.35, cp)), fy: lerp(312, 510, eio(seg(lt, cp - 0.35, cp))), fp: lt < pr ? 0 : lt < cp - 0.35 ? 1 : ck });
      scr(f); if (lt < pr - 0.1) med(lt, 2); else blur(t); phone2d(540, 930, lerp(1.0, 1.1, eio(lt / d)), f);
      if (lt < pr - 0.05) checkRow("DON'T TAP IT", 380, seg(lt, 0.05, 0.3), false, 60);
      else if (lt < cp - 0.1) pill('1 · PRESS AND HOLD', 540, 370, eob(seg(lt, pr - 0.05, pr + 0.25)), YEL, DARK, 56);
      else pill('2 · COPY THE LINK', 540, 370, eob(seg(lt, cp - 0.1, cp + 0.2)), '#FFFFFF', GREEN, 56);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + pr, 'tock', { gain: 0.4 }); cue(st + pr + 0.4, 'pop', { gain: 0.4 }); cue(st + cp, 'pop', { gain: 0.5 }); }

  // 3 · Paste it into VirusTotal. It's free, and over seventy security scanners take a look.
  { const st = cut(3), vi = Wd('virustotal', 3) - st, fr = Wd('free', 3) - st, sv = Wd('seventy', 3) - st, lk = Wd('look', 3) - st;
    add({ id: 'S04', at: st, note: 'phone: VirusTotal, URL tab; the link pastes in; FREE stamp on "free"; from "over" the grid of scanners lights up, counter runs to 70+', draw(lt, d, t) {
      const f = (g, w, h) => vt(g, w, h, seg(lt, 0.25, 0.8), seg(lt, sv - 0.35, lk)); scr(f); blur(t); phone2d(540, 930, lt < sv - 0.35 ? lerp(1.02, 1.1, eio(lt / sv)) : lerp(1.1, 1.0, eio(seg(lt, sv - 0.35, sv + 0.1))), f);
      if (lt < sv - 0.35) { pill('3 · PASTE IT INTO VIRUSTOTAL', 540, 370, eob(seg(lt, vi - 0.5, vi - 0.2)), YEL, DARK, 46); stamp('FREE', 800, 1120, seg(lt, fr - 0.1, fr + 0.2), 90, GREEN, -0.1); }
      else pill('70+ SCANNERS CHECK IT', 540, 370, eob(seg(lt, sv - 0.2, sv + 0.1)), '#FFFFFF', '#1D70B8', 56);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 0.3, 'tock', { gain: 0.35 }); cue(st + fr, 'pop', { gain: 0.45 }); for (let i = 0; i < 6; i++) cue(st + sv - 0.3 + i * 0.25, 'tock', { gain: 0.2 }); }

  // 4 · Flagged as phishing? Don't open it.
  { const st = cut(4), pi = Wd('phishing', 4) - st, dn = Wd('don', 4) - st;
    add({ id: 'S05', at: st, note: 'Priya + phone result: red ring, scanners say PHISHING; stamp FLAGGED on "phishing"; ✗ DON\'T OPEN IT', draw(lt, d, t) {
      const f = (g, w, h) => result(g, w, h, true, seg(lt, 0, 0.6)); scr(f); blur(t); phone2d(540, 880, 1.0, f);
      pill('EXAMPLE: A SCAM LINK', 540, 370, eob(seg(lt, 0.05, 0.3)), '#FF8A8A', DARK, 44); stamp('PHISHING', 700, 690, seg(lt, pi - 0.1, pi + 0.2), 84);
      checkRow("DON'T OPEN IT", 1190, seg(lt, dn - 0.15, dn + 0.15), false, 60);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + pi, 'pop', { gain: 0.5 }); cue(st + dn, 'tock', { gain: 0.45 }); }

  // 5 · But all clear doesn't mean safe. Brand new scams slip through. So open the real app yourself.
  { const st = cut(5), sf = Wd('safe', 5) - st, br = Wd('brand', 5) - st, so = Wd('so', 5) - st, ap = Wd('app', 5) - st;
    add({ id: 'S06', at: st, note: 'phone: green ring, 0 flagged; stamp NOT PROOF on "safe"; on "Brand" Priya frowns, card BRAND NEW SCAM SITES / CAN SLIP THROUGH; on "So" the finger opens the real app: payment OK ✓', draw(lt, d, t) {
      if (lt < br - 0.08) { const f = (g, w, h) => result(g, w, h, false, seg(lt, 0, 0.6)); scr(f); blur(t); phone2d(540, 900, 1.05, f); pill('ALL CLEAR?', 540, 370, eob(seg(lt, 0.2, 0.5)), '#FFFFFF', GREEN, 58); stamp('NOT PROOF', 540, 800, seg(lt, sf - 0.2, sf + 0.1), 100); }
      else if (lt < so - 0.08) { const q = lt - br; scr((g, w, h) => result(g, w, h, false, 1)); face(q, so - br, { head: [22, -10 + 8 * Math.sin(q * 5), 0] }); fitCard('BRAND NEW SCAM SITES', 'CAN SLIP THROUGH', seg(lt, br - 0.08, br + 0.3), RED, 1130); }
      else { const f = (g, w, h) => app(g, w, h, lt < ap ? 0.49 * seg(lt, so, ap) : 1); scr(f); blur(t); phone2d(540, 930, lerp(1.0, 1.08, eio(seg(lt, so, d))), f); pill('OPEN THE REAL APP YOURSELF', 540, 370, eob(seg(lt, so - 0.05, so + 0.25)), '#FFFFFF', GREEN, 48); stamp('PAYMENT IS FINE', 540, 1140, seg(lt, ap + 0.2, ap + 0.45), 70, GREEN, -0.05); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + sf, 'pop', { gain: 0.5 }); cue(st + br, 'whoosh', { gain: 0.4 }); cue(st + so, 'whoosh', { gain: 0.4 }); cue(st + ap, 'tock', { gain: 0.4 }); cue(st + ap + 0.25, 'sparkle', { gain: 0.4 }); }

  // 6 · Comment SCAN
  { const st = cut(6), ky = Wd('scan', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred campus; COMMENT SCAN card ("I\'ll DM you the steps")', draw(lt, d, t) { scr((g, w, h) => app(g, w, h, 1)); blur(t); commentCard('SCAN', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the steps"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 7 · That's Day ten. Tomorrow: who's on your Wi-Fi? Follow for more.
  { const st = cut(7), tm = Wd('tomorrow', 7) - st, fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'wide campus: Priya walks off toward the library; DAY 10 ✓ DONE; card TOMORROW · DAY 11 / WHO IS ON YOUR WI-FI?; FOLLOW @SecureWithVikash', draw(lt, d, t) {
      pri.group.rotation.set(0, Math.PI, 0); pri.group.position.set(0.1, 0, 2.6 - lt * 1.1); walkPose(pri, lt * 7);
      cam.position.set(0.9 + lt * 0.05, 1.7 + lt * 0.08, 6.8); cam.lookAt(0.1, 1.5, 0); out(5, { aperture: 0.0012 });
      if (lt < tm - 0.1) pill('DAY 10 ✓ DONE', 540, 560, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', GREEN, 70);
      else if (lt < fo - 0.1) fitCard('TOMORROW · DAY 11', 'WHO IS ON YOUR WI-FI?', seg(lt, tm - 0.1, tm + 0.25), RED, 560);
      else { pill('FOLLOW', 540, 500, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 640, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + tm, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
