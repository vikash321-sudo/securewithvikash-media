// DAY 11/30 · IS A STRANGER ON YOUR WI-FI? (scan with Fing, rule out your own gadgets, change the Wi-Fi password) : SecureWithVikash, Deep Dive 3D.
// Frame 1 = a stranger outside the house using the Wi-Fi + the hook card; the DAY 11/30 pill from 3 s. App and router screens are simplified examples.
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

function screen(p, cam) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }
// ── phone screens (360 x 740) ──
const ICON = { phone: (g, x, y) => { g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x - 9, y - 16, 18, 32); }, laptop: (g, x, y) => { g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x - 15, y - 12, 30, 20); g.beginPath(); g.moveTo(x - 20, y + 13); g.lineTo(x + 20, y + 13); g.stroke(); }, tv: (g, x, y) => { g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x - 18, y - 13, 36, 22); g.beginPath(); g.moveTo(x - 8, y + 15); g.lineTo(x + 8, y + 15); g.stroke(); }, q: (g, x, y) => T(g, '?', x, y + 1, 32, RED, 900, 'center') };
/** device list: rows = [icon, name, sub, k, state]; state: ok | bad | gone */
function list(g, w, h, rows, head = 'Maya\'s Wi-Fi') {
  g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); g.fillStyle = '#1D70B8'; g.fillRect(0, 0, w, 150); T(g, 'Fing', 28, 78, 28, '#FFF', 900); T(g, head, 28, 118, 22, '#D6E8F8', 700);
  rows.forEach(([ic, n, s, k, st], i) => { if (k <= 0) return; const y = 176 + i * 122; g.save(); g.globalAlpha = clamp(k * 3) * (st === 'gone' ? 0.45 : 1); g.translate((1 - eo(clamp(k * 1.5))) * 60, 0); rr(g, 18, y, w - 36, 104, 18, st === 'bad' ? '#FDE7E9' : '#FFFFFF'); if (st === 'bad') { g.strokeStyle = RED; g.lineWidth = 5; g.beginPath(); g.roundRect(18, y, w - 36, 104, 18); g.stroke(); }
    ICON[ic](g, 58, y + 52); T(g, n, 92, y + 38, st === 'bad' ? 23 : 25, st === 'bad' ? RED : INK, 900); T(g, s, 96, y + 72, 19, '#5B6577', 700); g.fillStyle = st === 'gone' ? '#9AA3B2' : st === 'bad' ? RED : GREEN; g.beginPath(); g.arc(w - 40, y + 72, 10, 0, 7); g.fill(); g.restore(); });
}
/** home: one big SCAN button; p = press, k = radar sweep 0..1 */
function scanScr(g, w, h, p, t) {
  g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); g.fillStyle = '#1D70B8'; g.fillRect(0, 0, w, 150); T(g, 'Fing', 28, 78, 28, '#FFF', 900); T(g, "Who's on your Wi-Fi?", 28, 118, 22, '#D6E8F8', 700);
  const on = p >= 1; for (let i = 0; i < 3; i++) { const r = on ? 90 + ((t * 90 + i * 45) % 135) : 100 + i * 22; g.strokeStyle = `rgba(29,112,184,${on ? clamp(1 - (r - 90) / 135) * 0.8 : 0.16})`; g.lineWidth = 6; g.beginPath(); g.arc(w / 2, 400, r, 0, 7); g.stroke(); }
  g.fillStyle = on ? GREEN : '#1D70B8'; g.beginPath(); g.arc(w / 2, 400, 88 - 8 * Math.sin(clamp(p) * Math.PI), 0, 7); g.fill(); T(g, on ? 'Scanning' : 'SCAN', w / 2, 402, on ? 30 : 42, '#FFF', 900, 'center'); if (!on) finger(g, w / 2 + 34, 440, clamp(p));
}
function wifiScr(g, w, h, on, t) { // the stranger's phone
  g.fillStyle = '#14161C'; g.fillRect(0, 0, w, h); T(g, 'Wi-Fi', w / 2, 100, 30, '#FFF', 900, 'center'); wifiIcon(g, w / 2, 330, 1.5, on ? '#7CE0A3' : '#FF6B6B', on ? 3 : 0);
  rr(g, 24, 420, w - 48, 130, 20, '#232733'); T(g, "Maya's Wi-Fi", w / 2, 462, 27, '#FFF', 900, 'center'); T(g, on ? 'Connected ✓' : 'Wrong password', w / 2, 512, 27, on ? '#7CE0A3' : '#FF8A8A', 900, 'center');
}
function wifiIcon(g, x, y, s, c, n = 3) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 13; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 10, 0, 7); g.fill(); for (let i = 0; i < 3; i++) { g.globalAlpha = i < n ? 1 : 0.22; g.beginPath(); g.arc(0, 0, 32 + i * 27, -Math.PI * 0.75, -Math.PI * 0.25); g.stroke(); } if (!n) { g.globalAlpha = 1; g.beginPath(); g.moveTo(-60, -70); g.lineTo(60, 14); g.stroke(); } g.restore(); }
// ── laptop screens (880 x 560) ──
function film(g, w, h, t, stuck) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#24406B'); gr.addColorStop(1, '#E8935A'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#F6E3B0'; g.beginPath(); g.arc(620, 230, 60, 0, 7); g.fill(); g.fillStyle = '#1B2A44'; g.beginPath(); g.moveTo(0, 420); g.lineTo(240, 240); g.lineTo(430, 400); g.lineTo(640, 290); g.lineTo(880, 430); g.lineTo(880, 560); g.lineTo(0, 560); g.fill();
  rr(g, 40, 508, w - 80, 12, 6, 'rgba(255,255,255,0.35)'); rr(g, 40, 508, 270, 12, 6, RED);
  if (stuck) { g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, 0, w, h); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillStyle = `rgba(255,255,255,${((i + Math.floor(t * 12)) % 12) / 12})`; g.beginPath(); g.arc(440 + Math.cos(a) * 62, 250 + Math.sin(a) * 62, 12, 0, 7); g.fill(); } T(g, 'Buffering…', 440, 375, 42, '#FFF', 900, 'center'); } }
function router(g, w, h, k, done) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.fillRect(0, 0, w, 84); T(g, 'Your router  ›  Wi-Fi settings', 44, 44, 34, '#FFF', 900);
  T(g, 'Network name', 60, 130, 28, '#5B6577', 800); rr(g, 60, 154, w - 120, 70, 14, '#F1F3F7'); T(g, "Maya's Wi-Fi", 86, 191, 32, INK, 800);
  T(g, 'New Wi-Fi password', 60, 270, 28, '#5B6577', 800); g.strokeStyle = '#1D70B8'; g.lineWidth = 5; g.beginPath(); g.roundRect(60, 294, w - 120, 78, 14); g.stroke(); const q = 'mango-kettle-comet'; T(g, q.slice(0, Math.ceil(q.length * clamp(k))), 86, 335, 40, INK, 900);
  rr(g, 60, 420, w - 120, 90, 45, done ? GREEN : '#1D70B8'); T(g, done ? 'Saved ✓' : 'Save', w / 2, 467, 40, '#FFF', 900, 'center'); }
/** smart plug drawn flat; on = LED + switch state */
function plug(cx, cy, s, k, on) { if (k <= 0) return; ctx.save(); ctx.translate(cx, cy); ctx.scale(s * eob(clamp(k)), s * eob(clamp(k))); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; rr(ctx, -190, -230, 380, 460, 60, '#FFFFFF'); ctx.shadowBlur = 0; ctx.strokeStyle = '#D5DAE2'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-190, -230, 380, 460, 60); ctx.stroke();
  ctx.fillStyle = '#EDF0F5'; ctx.beginPath(); ctx.arc(0, -50, 140, 0, 7); ctx.fill(); ctx.fillStyle = '#2E3238'; ctx.fillRect(-16, -132, 32, 60); ctx.fillRect(-92, -36, 60, 28); ctx.fillRect(32, -36, 60, 28);
  rr(ctx, -70, 122, 140, 66, 33, on ? GREEN : '#AEB6C2'); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(on ? 37 : -37, 155, 26, 0, 7); ctx.fill(); ctx.restore(); }

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('DAY 11/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const look = { skin: '#C98F68', shirt: '#E5A823', pants: '#2F3E5C', hair: '#2A1A12', iris: '#4A3020' };
  const R = CY.studyRoom(E), LT = R.laptop, maya = new Human(look); R.scene.add(maya.group); longHair(maya, look.hair);
  const ph = CY.phone3d(); ph.group.rotation.set(-1.2, 0, 0); ph.group.position.set(0, -0.36, 0.06); maya.arm.R.el.add(ph.group);
  const HF = CY.houseFront(E), maya2 = new Human(look); HF.scene.add(maya2.group); longHair(maya2, look.hair);
  const man = new Human({ skin: '#E0AC86', shirt: '#4A5160', pants: '#23283A', hair: '#2B1B10', iris: '#3A4A5A' }); HF.scene.add(man.group);
  const mp = CY.phone3d(); mp.group.rotation.set(-1.2, 0, 0); mp.group.position.set(0, -0.36, 0.06); man.arm.R.el.add(mp.group);
  const sit = (h, o = {}) => { h.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, shL: [42, 0, 10], shR: [42, 0, 10], elL: 55, elR: 55, spine: [6, 0, 0], head: [8, 0, 0], ...o }); h.hips.position.y = 0.66; };
  const B = V3(-0.9, 0, 0.5);
  const hold = (o = {}) => { ph.group.visible = true; maya.group.position.copy(B); maya.group.rotation.set(0, 0.25, 0); maya.pose({ shR: [38, -32, 8], elR: 98, head: [30, -12, 0], spine: [8, -4, 0], ...o }); maya.hips.position.y = 0.93; };
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.1, 0));
  const blur = (t, o = {}) => { hold(o); const a = 0.75 - t * 0.03, r = 2.3 - 0.2 * Math.sin(t * 0.7); cam.position.set(B.x + Math.sin(a) * r, 1.5 + 0.1 * Math.sin(t * 0.5), B.z + Math.cos(a) * r); cam.lookAt(B.x, 1.22, B.z); room(6, { aperture: 0.01, maxblur: 0.016 }); };
  const med = (lt, d, o = {}) => { hold(o); const F = B.clone().add(V3(0, 1.35, 0)); cam.position.copy(B).add(lerpV(V3(1.35, 1.6, 2.9), V3(1.05, 1.55, 2.35), eio(lt / d))); cam.lookAt(F.x + 0.12, F.y - 0.08, F.z); room(cam.position.distanceTo(F)); };
  const face = (lt, d, o = {}) => { hold(o); const Hh = headW(maya); cam.position.copy(B).add(lerpV(V3(0.95, 1.48, 2.2), V3(0.8, 1.45, 1.85), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.12, Hh.z); room(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const shoulder = (lt, d, type = 1) => { ph.group.visible = false; maya.group.position.set(0.3, 0, -0.2); maya.group.rotation.set(0, Math.PI, 0); const a = type * Math.sin(lt * 18) * 4; sit(maya, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.75, 1.48, 0), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); room(1.4, { aperture: 0.004 }); };
  const card = (fn, k, cy) => { if (k <= 0) return; const sc = lerp(0.92, 1, eob(clamp(k))); ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(540, cy); ctx.scale(sc, sc); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; rr(ctx, -505, -330, 1010, 660, 34, '#1E2229'); ctx.shadowBlur = 0; ctx.beginPath(); ctx.roundRect(-480, -306, 960, 611, 14); ctx.clip(); ctx.translate(-480, -306); ctx.scale(960 / 880, 611 / 560); fn(ctx, 880, 560); ctx.restore(); };
  /** the stranger on the garden path, phone in hand; signal line from the house to his phone while on */
  const outside = (lt, d, on, t) => { man.group.visible = true; maya2.group.visible = false; man.group.position.set(0.38, 0, 3.2); man.group.rotation.set(0, -0.35, 0); man.pose({ shR: [38, -30, 8], elR: 98, head: [on ? 24 : 18 + 6 * Math.sin(lt * 6), on ? -10 : 8 * Math.sin(lt * 7), 0], spine: [6, -3, 0], shL: [4, 0, 8] }); man.hips.position.y = 0.93;
    cam.position.copy(lerpV(V3(-0.15, 1.65, 8.9), V3(-0.1, 1.6, 8.2), eio(lt / d))); cam.lookAt(0.2, 1.28, 0); E.render(HF.scene, cam, { ...OUT, focus: 5.3, aperture: 0.0015 }); BL();
    const a = [215, 720], b = mp.group.getWorldPosition(new THREE.Vector3()), c = screen(b, cam); ctx.save(); wifiIcon(ctx, a[0], a[1], 1.05, on ? '#FFFFFF' : '#FF6B6B', on ? 1 + Math.floor((t * 4) % 3) : 0);
    if (on) for (let i = 0; i < 9; i++) { const k = ((i / 9) + t * 0.55) % 1, x = lerp(a[0] + 30, c[0] - 20, k), y = lerp(a[1], c[1], k) - Math.sin(k * Math.PI) * 60; ctx.fillStyle = YEL; ctx.globalAlpha = Math.sin(k * Math.PI); ctx.beginPath(); ctx.arc(x, y, 13, 0, 7); ctx.fill(); } ctx.restore(); };
  const base = (kn, st = 'bad', sub = 'Never seen before') => [['phone', "Maya's phone", 'Online', 1, 'ok'], ['laptop', "Maya's laptop", 'Online', 1, 'ok'], ['tv', 'Living room TV', 'Online', 1, 'ok'], ['q', 'Unknown device', sub, kn, st]];

  // 0 · hook: the stranger outside
  { const st = cut(0), sg = Wd('stranger', 0);
    add({ id: 'S01', at: st, note: 'frame 1: sunny front garden, a stranger with a phone; signal dots fly from the house Wi-Fi to his phone; hook card IS A STRANGER ON YOUR WI-FI?; his phone screen: Connected ✓', draw(lt, d, t) {
      const f = (g, w, h) => wifiScr(g, w, h, true, t); mp.draw(f); outside(lt, d, true, t); hookCard('IS A STRANGER', 'ON YOUR WI-FI?', 1); phone2d(225, 1090, 0.56, f, -0.04); } });
    cue(sg, 'pop', { gain: 0.45 }); }

  // 1 · Maya's films keep freezing. So she checks who's connected.
  { const st = cut(1), so = Wd('so', 1) - st, fz = Wd('freezing', 1) - st;
    add({ id: 'S02', at: st, note: 'over Maya\'s shoulder, the film plays then freezes: Buffering… on "freezing"; on "So" she picks up her phone: pill WHO\'S CONNECTED?', draw(lt, d, t) {
      if (lt < so - 0.08) { const f = (g, w, h) => film(g, w, h, t, lt > fz - 0.35); LT.draw(f); shoulder(lt, so, 0); card(f, 1, 850); pill("MAYA'S FILM FREEZES. AGAIN.", 540, 400, eob(seg(lt, 0.15, 0.4)), '#FFFFFF', DARK, 46); }
      else { ph.draw((g, w, h) => scanScr(g, w, h, 0, t)); med(lt - so, d - so); pill("WHO'S CONNECTED?", 540, 340, eob(seg(lt, so + 0.1, so + 0.4)), YEL, DARK, 60); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + fz - 0.3, 'tock', { gain: 0.4 }); cue(st + so, 'whoosh', { gain: 0.35 }); }

  // 2 · She opens Fing, a free app, and taps scan.
  { const st = cut(2), fi = Wd('fing', 2) - st, fr = Wd('free', 2) - st, sc = Wd('scan', 2) - st;
    add({ id: 'S03', at: st, note: 'big phone: the Fing app, a finger presses SCAN, radar rings sweep; pills THE APP: FING / FREE', draw(lt, d, t) {
      const f = (g, w, h) => scanScr(g, w, h, seg(lt, sc - 0.5, sc), t); ph.draw(f); blur(t); phone2d(540, 890, lerp(1.0, 1.12, eio(lt / d)), f); pill('APP: FING', 540, 330, eob(seg(lt, fi - 0.1, fi + 0.2)), '#FFFFFF', DARK, 60); pill('FREE', 880, 480, eob(seg(lt, fr - 0.1, fr + 0.2)), '#FFFFFF', GREEN, 60); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + fr, 'pop', { gain: 0.4 }); cue(st + sc, 'tock', { gain: 0.5 }); cue(st + sc + 0.15, 'sparkle', { gain: 0.3 }); }

  // 3 · Her phone. Her laptop. Her telly. And one she's never seen.
  { const st = cut(3), p = Wd('phone', 3) - st, l = Wd('laptop', 3) - st, v = Wd('telly', 3) - st, o = Wd('and', 3) - st, n = Wd('never', 3) - st;
    add({ id: 'S04', at: st, note: 'the device list fills: phone, laptop, TV each on its word (green); on "And one" Unknown device slides in red; cut to her worried face, stamp WHO IS THIS? on "never"', draw(lt, d, t) {
      const f = (g, w, h) => list(g, w, h, [['phone', "Maya's phone", 'Online', seg(lt, p - 0.15, p + 0.15), 'ok'], ['laptop', "Maya's laptop", 'Online', seg(lt, l - 0.15, l + 0.15), 'ok'], ['tv', 'Living room TV', 'Online', seg(lt, v - 0.15, v + 0.15), 'ok'], ['q', 'Unknown device', 'Never seen before', seg(lt, o - 0.05, o + 0.25), 'bad']]); ph.draw(f);
      if (lt < n - 0.12) { blur(t); phone2d(540, 890, lerp(1.06, 1.14, eio(lt / d)), f); const c = lt > o ? 4 : lt > v ? 3 : lt > l ? 2 : lt > p ? 1 : 0; pill(`ON HER WI-FI: ${c}`, 540, 340, 1, c === 4 ? '#FFFFFF' : YEL, c === 4 ? RED : DARK, 56); }
      else { face(lt - n, d - n, { head: [20, -8, 0], lid: -0.3 }); phone2d(800, 1010, 0.62, f, 0.03); stamp('WHO IS THIS?', 540, 340, seg(lt, n - 0.05, n + 0.18), 88); }
    } });
    cue(st, 'whoosh', { gain: 0.35 }); [p, l, v].forEach((x) => cue(st + x, 'tock', { gain: 0.4 })); cue(st + o + 0.1, 'pop', { gain: 0.55 }); cue(st + n, 'whoosh', { gain: 0.35 }); }

  // 4 · Don't panic. It could be your own smart plug. Switch yours off, and scan again.
  { const st = cut(4), co = Wd('could', 4) - st, sw = Wd('switch', 4) - st, of = Wd('off', 4) - st, sc = Wd('scan', 4) - st;
    add({ id: 'S05', at: st, note: 'Maya calmer, pill DON\'T PANIC; a smart plug card YOUR OWN SMART PLUG?; its switch flips off on "off"; then the list again: scanning, the unknown one is STILL ONLINE', draw(lt, d, t) {
      const f = (g, w, h) => list(g, w, h, base(1)); ph.draw(f);
      if (lt < co - 0.1) { med(lt, co, { head: [16, -8, 0] }); pill("DON'T PANIC", 540, 340, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', GREEN, 72); }
      else if (lt < sc - 0.15) { blur(t); plug(540, 860, lerp(1.25, 1.4, eio(seg(lt, co, sc))), seg(lt, co - 0.1, co + 0.2), lt < of); if (lt > sw && lt < of + 0.15) { ctx.save(); ctx.translate(590, 1075); ctx.scale(2, 2); finger(ctx, 0, 0, seg(lt, sw, of)); ctx.restore(); } pill(lt < sw ? 'YOUR OWN SMART PLUG?' : lt < of ? 'SWITCH IT OFF' : 'OFF', 540, 400, 1, lt < sw ? YEL : '#FFFFFF', lt < sw ? DARK : lt < of ? DARK : GREEN, 60); }
      else { blur(t); const q = lt - sc, g2 = (g, w, h) => (q < 0.45 ? scanScr(g, w, h, 1, t) : list(g, w, h, base(1, 'bad', 'Still online'))); phone2d(540, 890, 1.1, g2); pill('SCAN AGAIN', 540, 340, 1, '#FFFFFF', DARK, 60); }
    } });
    cue(st, 'whoosh', { gain: 0.35 }); cue(st + co - 0.1, 'pop', { gain: 0.45 }); cue(st + of, 'tock', { gain: 0.55 }); cue(st + sc - 0.15, 'whoosh', { gain: 0.35 }); }

  // 5 · Still there? Change your Wi-Fi password. That kicks everyone off, until you let them back in.
  { const st = cut(5), ch = Wd('change', 5) - st, pw = Wd('password', 5) - st, ki = Wd('that', 5) - st, un = Wd('until', 5) - st;
    add({ id: 'S06', at: st, note: 'list, the red row, stamp STILL THERE?; on "Change" over the shoulder, router page: new Wi-Fi password types, Saved ✓; on "That kicks" the stranger outside: signal cut, Wrong password; on "until" the list: only her 3 devices, all green', draw(lt, d, t) {
      if (lt < ch - 0.1) { const f = (g, w, h) => list(g, w, h, base(1, 'bad', 'Still online')); ph.draw(f); med(lt, ch, { head: [24, -10, 0] }); phone2d(780, 960, 0.75, f, 0.02); stamp('STILL THERE?', 540, 345, seg(lt, 0.05, 0.3), 88); }
      else if (lt < ki - 0.1) { const f = (g, w, h) => router(g, w, h, seg(lt, ch, pw + 0.25), lt > pw + 0.45); LT.draw(f); shoulder(lt - ch, ki - ch); card(f, seg(lt, ch - 0.1, ch + 0.2), 850); pill('CHANGE THE WI-FI PASSWORD', 540, 400, eob(seg(lt, ch, ch + 0.3)), '#FFFFFF', GREEN, 48); }
      else if (lt < un - 0.08) { const f = (g, w, h) => wifiScr(g, w, h, false, t); mp.draw(f); outside(lt - ki, un - ki, false, t); phone2d(225, 1090, 0.56, f, -0.04); stamp('KICKED OFF', 540, 400, seg(lt, ki + 0.05, ki + 0.3), 100); }
      else { const f = (g, w, h) => list(g, w, h, base(1).slice(0, 3).map((r, i) => { const x = [...r]; x[3] = seg(lt, un + i * 0.22, un + 0.3 + i * 0.22); return x; })); ph.draw(f); med(lt - un, d - un, { head: [18, -10, 0] }); phone2d(770, 950, 0.82, f, 0.02); pill('ONLY YOUR DEVICES ✓', 540, 340, eob(seg(lt, un, un + 0.3)), '#FFFFFF', GREEN, 56); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ch - 0.1, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 6; i++) cue(st + ch + 0.1 + i * 0.16, 'tock', { gain: 0.2 }); cue(st + pw + 0.45, 'pop', { gain: 0.45 }); cue(st + ki, 'zip', { gain: 0.4 }); cue(st + un, 'sparkle', { gain: 0.4 }); }

  // 6 · Comment WIFI
  { const st = cut(6), ky = Wd('wifi', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred room; COMMENT WIFI card ("I\'ll DM you the steps")', draw(lt, d, t) { blur(t); commentCard('WIFI', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the steps"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 7 · That's Day eleven. Tomorrow: your router's default password. Follow for more.
  { const st = cut(7), tm = Wd('tomorrow', 7) - st, fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'sunny street: Maya walks out toward us, the garden is empty; DAY 11 DONE ✓, then TOMORROW · DAY 12 / ROUTER\'S DEFAULT PASSWORD, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      man.group.visible = false; maya2.group.visible = true; maya2.group.rotation.set(0, 0.1, 0); maya2.group.position.set(0, 0, 0.2 + lt * 0.62); walkPose(maya2, lt * 5); cam.position.set(0.45 + lt * 0.03, 1.6, 7.6 + lt * 0.3); cam.lookAt(0.1, 1.45, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < tm - 0.1) pill('DAY 11: DONE ✓', 540, 420, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', GREEN, 78);
      else if (lt < fo - 0.1) fitCard('TOMORROW · DAY 12', "YOUR ROUTER'S PASSWORD", seg(lt, tm - 0.1, tm + 0.25), RED, 480);
      else { pill('FOLLOW', 540, 420, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 560, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + tm, 'pop', { gain: 0.45 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
