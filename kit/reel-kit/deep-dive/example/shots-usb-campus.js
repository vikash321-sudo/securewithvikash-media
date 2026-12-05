// WOULD YOU PLUG IN A USB STICK YOU FOUND? : SecureWithVikash, Deep Dive 3D (bright campus look).
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets.js';
import * as CY from './core/cyber.js';
import { label, pill, warning } from './core/look2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
function screen(p, cam) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z]; }

// ── laptop screen pictures ──
function desktop(g, w, h) { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#3E7CC9'); gr.addColorStop(1, '#7FC1E8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, h - 44, w, 44); }
function toast(g, w, h, k) { if (k <= 0) return; g.save(); g.globalAlpha = Math.min(1, k); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(w - 380, h - 150 + (1 - k) * 40, 350, 90, 14); g.fill(); g.fillStyle = '#1F2A44'; g.font = '700 30px Inter'; g.fillText('USB drive connected', w - 355, h - 98 + (1 - k) * 40); g.restore(); }
function explorer(g, w, h, open = 1, sel = -1) {
  desktop(g, w, h); if (open <= 0) return; g.save(); g.globalAlpha = Math.min(1, open * 1.5);
  const x = 60, y = 50 + (1 - open) * 30, ww = w - 120, hh = h - 140;
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(x, y, ww, hh, 16); g.fill(); g.fillStyle = '#E9EEF5'; g.beginPath(); g.roundRect(x, y, ww, 64, [16, 16, 0, 0]); g.fill();
  g.fillStyle = '#1F2A44'; g.font = '800 32px Inter'; g.fillText('USB DRIVE (E:)', x + 28, y + 43);
  const files = [['Photos', '#F2B233'], ['CV_2016.docx', '#3E7CC9'], ['Exam results', '#F2B233'], ['Private.pdf', '#D62839']];
  files.forEach(([n, c], i) => { const fy = y + 100 + i * 74; if (i === sel) { g.fillStyle = '#D6E6FA'; g.fillRect(x + 12, fy - 8, ww - 24, 66); } g.fillStyle = c; g.beginPath(); g.roundRect(x + 30, fy, 56, 48, 8); g.fill(); g.fillStyle = '#1F2A44'; g.font = '600 32px Inter'; g.fillText(n, x + 110, fy + 36); });
  g.restore();
}
function photos(g, w, h) { desktop(g, w, h); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(60, 50, w - 120, h - 140, 16); g.fill(); g.fillStyle = '#1F2A44'; g.font = '800 32px Inter'; g.fillText('Photos · Holiday 2016', 88, 95);
  const cols = ['#F2B233', '#7FC1E8', '#E87A8C', '#5E9A50', '#8E5EA2', '#F29AA7']; for (let i = 0; i < 6; i++) { const px = 90 + (i % 3) * 240, py = 130 + Math.floor(i / 3) * 170; g.fillStyle = cols[i]; g.beginPath(); g.roundRect(px, py, 220, 150, 10); g.fill(); g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.arc(px + 70, py + 60, 24, 0, 7); g.fill(); g.beginPath(); g.moveTo(px, py + 150); g.lineTo(px + 90, py + 80); g.lineTo(px + 160, py + 130); g.lineTo(px + 220, py + 90); g.lineTo(px + 220, py + 150); g.fill(); } }
function hacked(g, w, h, t) { g.fillStyle = '#7A0E16'; g.fillRect(0, 0, w, h); const p = 0.5 + 0.5 * Math.sin(t * 9); g.fillStyle = `rgba(255,40,55,${0.25 + p * 0.25})`; g.fillRect(0, 0, w, h);
  g.fillStyle = '#FFFFFF'; g.textAlign = 'center'; g.font = '900 150px Inter'; g.fillText('⚠', w / 2, h / 2 - 20); g.font = '900 54px Inter'; g.fillText('SYSTEM COMPROMISED', w / 2, h / 2 + 90); g.textAlign = 'left'; }
const CMDS = ['> open powershell', '> download payload.exe', '> copy passwords', '> send to 185.***.***.12', '> delete logs'];
function terminal(g, w, h, k) { g.fillStyle = '#0B1220'; g.fillRect(0, 0, w, h); g.fillStyle = '#1C2638'; g.fillRect(0, 0, w, 48); g.fillStyle = '#9FB3C8'; g.font = '700 26px Inter'; g.fillText('Command Prompt', 20, 33);
  let chars = Math.floor(k * CMDS.join('').length); g.font = '600 38px monospace';
  CMDS.forEach((c, i) => { const n = Math.max(0, Math.min(c.length, chars)); chars -= c.length; if (n > 0) { g.fillStyle = i >= 3 ? '#FF6B6B' : '#5CF29B'; g.fillText(c.slice(0, n) + (n < c.length ? '█' : ''), 30, 110 + i * 70); } }); }

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const OUT = { exposure: 1.12, aperture: 0.0025, maxblur: 0.01, bloom: 0.18, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const IN = { exposure: 1.12, aperture: 0.003, maxblur: 0.012, bloom: 0.25, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };

  // ── worlds ──
  const C = CY.campus(E, { sticks: 60 }), R = CY.studyRoom(E), X = SETS.xrayStage(E);
  const xmat = SETS.xrayMaterial('#4FD1E8'); const XU = CY.xrayUsb(xmat); XU.group.position.set(0, 1.2, 0); X.scene.add(XU.group);
  const hero = new Human({ skin: '#C68A64', shirt: '#F2B233', pants: '#2B3550', hair: '#2A1A10', iris: '#3A2618' }); hero.spine.add(CY.backpack('#2F6FB5')); C.scene.add(hero.group);
  const held = CY.usbStick('#E0313B'); held.rotation.set(0, Math.PI / 2, Math.PI / 2); held.position.set(0, -0.37, 0.05); hero.arm.R.el.add(held);
  const prof = new Human({ skin: '#F0C3A4', shirt: '#F4F6F8', pants: '#3A3F4A', hair: '#B9B9B9', iris: '#4A6A8A' }); C.scene.add(prof.group);
  const profStick = CY.usbStick('#3BA55C'); profStick.rotation.set(0, Math.PI / 2, Math.PI / 2); profStick.position.set(0, -0.37, 0.05); prof.arm.R.el.add(profStick);
  const looks = [{ skin: '#8D5A3B', shirt: '#E87A8C', pants: '#2B3550', hair: '#1A1009' }, { skin: '#E3A988', shirt: '#5E9A50', pants: '#3A3F4A', hair: '#C48A3A' }, { skin: '#B97A56', shirt: '#8E5EA2', pants: '#22283A', hair: '#24160D' }];
  const crowd = looks.map((o, i) => { const h = new Human({ ...o, iris: '#3A2618' }); h.spine.add(CY.backpack(['#D9534F', '#F2B233', '#3E7CC9'][i])); const s = CY.usbStick(['#2F6FB5', '#F2B233', '#3BA55C'][i]); s.rotation.set(0, Math.PI / 2, Math.PI / 2); s.position.set(0, -0.37, 0.05); h.arm.R.el.add(s); C.scene.add(h.group); return h; });
  const staff = new Human({ skin: '#D9A07E', shirt: '#3E7CC9', pants: '#2B3550', hair: '#4A2E1A' }); C.scene.add(staff.group);
  // lost property desk by the library
  const desk = new THREE.Group(); desk.position.set(3.2, 0, -10.6); C.scene.add(desk);
  { const m = new THREE.MeshStandardMaterial({ color: '#F4F1EA', roughness: 0.5 }); const b = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.05, 0.6), m); b.position.y = 0.525; b.castShadow = b.receiveShadow = true; desk.add(b);
    const t = CY.canvasTex(1024, 220, (g, w, h) => { g.fillStyle = '#2E8B57'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFFFFF'; g.font = '900 110px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LOST PROPERTY', w / 2, h / 2 + 6); });
    const s = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.36), new THREE.MeshStandardMaterial({ map: t })); s.position.set(0, 0.62, 0.305); desk.add(s); }
  // study-room hero (seated) and a second stick for the plug-in close-up
  const sit = new Human({ skin: '#C68A64', shirt: '#F2B233', pants: '#2B3550', hair: '#2A1A10', iris: '#3A2618' }); sit.group.position.set(0.3, 0, -0.2); sit.group.rotation.y = Math.PI; R.scene.add(sit.group);
  const plugStick = CY.usbStick('#E0313B'); plugStick.rotation.y = Math.PI; R.scene.add(plugStick);
  const LT = R.laptop; R.scene.updateMatrixWorld(true);
  const PORT = LT.portPos(); const plugAt = (k) => plugStick.position.set(PORT.x + 0.058 + (1 - k) * 0.12, PORT.y + 0.0005, PORT.z);
  const seated = (o = {}) => { sit.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, shL: [42, 0, 10], shR: [42, 0, 10], elL: 55, elR: 55, spine: [6, 0, 0], head: [8, 0, 0], ...o }); sit.hips.position.y = 0.66; };
  const reset = () => {
    hero.pose({}); hero.group.position.set(0.35, 0, 2.6); hero.group.rotation.set(0, 0, 0); held.visible = false; hero.group.visible = true;
    prof.pose({}); prof.group.position.set(-40, 0, 0); profStick.visible = false;
    crowd.forEach((h) => { h.pose({}); h.group.position.set(-40, 0, 0); }); staff.group.position.set(-40, 0, 0);
    C.sticks.forEach((s) => (s.visible = true)); seated(); plugAt(1); plugStick.visible = true; LT.press(new Set()); LT.glow.intensity = 0.6; LT.glow.color.set('#BFD9FF');
  };
  const out = (focus, x = {}) => { E.render(C.scene, cam, { ...OUT, focus, ...x }); BL(); };
  const inside = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const STK = C.sticks[0].position.clone();
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.12, 0));
  const walkPose = (h, ph, extra = {}) => { const s = Math.sin(ph); h.pose({ hipL: [s * 26, 0, 2], hipR: [-s * 26, 0, 2], knL: Math.max(0, -Math.sin(ph + 0.6)) * 40 + 4, knR: Math.max(0, Math.sin(ph + 0.6)) * 40 + 4, shL: [-s * 20, 0, 6], shR: [s * 20, 0, 6], elL: 18, elR: 18, spine: [3, s * 4, 0], ...extra }); h.hips.position.y = 0.93 - Math.abs(Math.cos(ph)) * 0.012; };

  // 0 · HOOK: a USB stick on a sunny campus path, feet walk in and stop
  { const st = cut(0);
    add({ id: 'S01', at: st, note: 'ground level: red stick on the path, student walks up and stops', draw(lt, d) {
      reset(); const k = eo(seg(lt, 0, 1.6)); hero.group.position.set(0.3, 0, lerp(-1.5, 2.62, k));
      if (lt < 1.6) walkPose(hero, lt * 7.5); else hero.pose({ head: [22, 0, 0], spine: [6, 0, 0] });
      cam.position.copy(lerpV(STK.clone().add(V3(0.08, 0.16, 0.5)), STK.clone().add(V3(0.04, 0.12, 0.36)), eio(lt / d))); cam.lookAt(STK.x, STK.y + 0.025, STK.z); out(cam.position.distanceTo(STK), { aperture: 0.003 });
    } });
    cue(st + 0.05, 'pop', { gain: 0.4 }); }

  // 1 · would you plug it in? (he holds it up, curious)
  { const st = cut(1);
    add({ id: 'S02', at: st, note: 'medium: student holds the stick up and looks at it', draw(lt, d) {
      reset(); C.sticks[0].visible = false; held.visible = true; const k = eob(seg(lt, 0, 0.5));
      hero.group.position.set(0.3, 0, 2.72); hero.pose({ shR: [20 + 35 * k, -25, 14], elR: 30 + 45 * k, head: [24, -10, 2], spine: [6, -6, 0], lid: -0.15, look: [-6, -8] });
      const F = V3(0.3, 1.35, 2.75); cam.position.copy(lerpV(V3(1.3, 1.45, 4.9), V3(1.0, 1.42, 4.45), eio(lt / d))); cam.lookAt(F); out(cam.position.distanceTo(F));
    } });
    cue(st, 'whoosh'); }

  // 2 · researchers actually tested this (a researcher places a stick on the grass)
  { const st = cut(2), dd = L(3) - L(2);
    add({ id: 'S03', at: st, note: 'researcher in white bends and places a stick on the lawn; pill REAL STUDY', draw(lt, d) {
      reset(); hero.group.visible = false; prof.group.position.set(-1.6, 0, 1.2); prof.group.rotation.y = Math.PI / 2;
      const b = Math.sin(clamp(lt / (d * 0.8)) * Math.PI); prof.pose({ spine: [38 * b, 0, 0], head: [10 * b, 0, 0], shR: [30 + 45 * b, 0, 8], elR: 20, hipL: [10 * b, 0, 2], hipR: [10 * b, 0, 2], knL: 20 * b, knR: 20 * b });
      profStick.visible = lt < d * 0.42; C.sticks[1].position.set(-1.05, 0.0135, 1.2); C.sticks[1].visible = lt >= d * 0.42;
      const F = V3(-1.3, 0.75, 1.2); cam.position.copy(lerpV(V3(1.0, 1.25, 4.9), V3(0.7, 1.1, 4.3), eio(lt / d))); cam.lookAt(F); out(cam.position.distanceTo(F));
      pill('REAL STUDY · 2016', 540, 330, eob(seg(lt, 0.15, 0.45)), '#FFD43B');
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'pop', { gain: 0.5 }); cue(st + dd * 0.42, 'tock'); }

  // 3 · nearly 300 sticks around campus (crane up, pins pop on every stick, counter)
  { const st = cut(3);
    add({ id: 'S04', at: st, note: 'aerial crane-up over the campus, a red pin on every stick, counter to 297', draw(lt, d) {
      reset(); hero.group.visible = false; const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0, 4, 12), V3(0, 24, 16), k)); cam.lookAt(0, 0, -3); out(20, { aperture: 0 });
      C.sticks.forEach((s, i) => { const a = seg(lt, 0.2 + rnd(i) * (d * 0.6), 0.45 + rnd(i) * (d * 0.6)); if (a <= 0) return; const [x, y, z] = screen(s.position, cam); if (z > 1 || y < 420 || y > 1330) return; const sc = eob(a) * 0.9;
        ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.fillStyle = '#E0313B'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, -34, 18, Math.PI * 0.85, Math.PI * 2.15); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(0, -34, 7, 0, 7); ctx.fill(); ctx.restore(); });
      const n = Math.round(297 * eo(seg(lt, 0.2, d * 0.85))); pill(`${n} USB STICKS`, 540, 330, eob(seg(lt, 0.1, 0.4)), '#FFD43B');
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 10; i++) cue(st + 0.4 + i * 0.32, 'pop', { gain: 0.35 }); }

  // 4 · almost every one got picked up (students stroll past, each carrying a stick)
  { const st = cut(4);
    add({ id: 'S05', at: st, note: 'three students walk toward camera on the path, each holding a found stick; 98% pill', draw(lt, d) {
      reset(); hero.group.visible = false; C.sticks.forEach((s, i) => (s.visible = i > 40));
      crowd.forEach((h, i) => { const ph = lt * 7 + i * 2; h.group.position.set(-0.7 + i * 0.7, 0, -6 + i * 1.6 + lt * 1.25); walkPose(h, ph, { shR: [50, -10, 10], elR: 85, head: [16, -10, 0] }); });
      const F = V3(0, 1.2, -2.5 + lt * 1.25); cam.position.copy(lerpV(V3(1.4, 1.5, 3.2), V3(1.1, 1.45, 3.8), eio(lt / d))); cam.lookAt(F); out(cam.position.distanceTo(F));
      pill('98% PICKED UP', 540, 330, eob(seg(lt, 0.2, 0.5)), '#FFD43B');
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); }

  // 5 · files opened on nearly half (study room, over the shoulder, explorer opens)
  { const st = cut(5);
    add({ id: 'S06', at: st, note: 'study room over the shoulder: USB DRIVE window opens, files highlighted; 45% pill', draw(lt, d) {
      reset(); const o = eo(seg(lt, 0.2, 0.7)), sel = Math.floor(seg(lt, 0.9, d) * 3.99); LT.draw((g, w, h) => explorer(g, w, h, o, lt > 0.9 ? sel : -1));
      const F = V3(0.3, 0.92, -1.0); cam.position.copy(lerpV(V3(0.95, 1.62, 0.2), V3(0.78, 1.5, -0.05), eio(lt / d))); cam.lookAt(F); inside(cam.position.distanceTo(F), { aperture: 0.002 });
      pill('45% OPENED THE FILES', 540, 330, eob(seg(lt, 0.3, 0.6)), '#FFD43B');
    } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop', { gain: 0.5 }); }

  // 6 · plugged in within six minutes (side close-up: stick slides into the port, toast)
  { const st = cut(6), inT = Wd('plugged', 6) - st;
    add({ id: 'S07', at: st, note: 'macro side view: stick slides into the laptop port on "plugged"; UNDER 6 MINUTES pill', draw(lt, d) {
      reset(); const k = eio(seg(lt, inT - 0.45, inT)); plugAt(k); LT.draw((g, w, h) => { desktop(g, w, h); toast(g, w, h, seg(lt, inT, inT + 0.3)); });
      const F = PORT.clone().add(V3(0.05, 0, 0)); cam.position.copy(lerpV(F.clone().add(V3(0.22, 0.08, 0.3)), F.clone().add(V3(0.15, 0.05, 0.2)), eio(lt / d))); cam.lookAt(F); inside(cam.position.distanceTo(F), { aperture: 0.006 });
      pill('⏱ UNDER 6 MINUTES', 540, 330, eob(seg(lt, inT + 0.1, inT + 0.4)), '#FFD43B');
    } });
    cue(st, 'whoosh'); cue(st + inT, 'tock', { gain: 1.2 }); cue(st + inT + 0.1, 'pop', { gain: 0.4 }); }

  // 7 · most wanted to find the owner (front view of the student, kind smile, photos on screen)
  { const st = cut(7);
    add({ id: 'S08', at: st, note: 'front: student looks at holiday photos, wants to return it; 68% pill', draw(lt, d) {
      reset(); seated({ head: [6, 6 * Math.sin(lt * 1.5), 0], lid: 0.05, look: [0, 4] }); LT.draw((g, w, h) => photos(g, w, h));
      const Hh = headW(sit); cam.position.copy(lerpV(V3(0.1, 1.15, -1.55), V3(0.18, 1.2, -1.35), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.05, Hh.z); inside(cam.position.distanceTo(Hh), { aperture: 0.004 });
      pill('68%: TO RETURN IT', 540, 330, eob(seg(lt, 0.25, 0.55)), '#7CE0A3');
    } });
    cue(st, 'whoosh'); cue(st + 0.25, 'pop', { gain: 0.5 }); }

  // 8 · kindness is what hackers count on (screen turns red, he leans back shocked)
  { const st = cut(8), hk = Wd('hackers', 8) - st;
    add({ id: 'S09', at: st, note: 'screen flips to red SYSTEM COMPROMISED on "hackers"; shock, push-in', draw(lt, d) {
      reset(); const s = seg(lt, hk - 0.1, hk + 0.3); seated({ head: [6 - 14 * s, 0, 0], spine: [6 - 10 * s, 0, 0], lid: -0.4 * s, look: [0, 0] });
      const red = lt >= hk - 0.1; LT.draw((g, w, h) => (red ? hacked(g, w, h, lt) : photos(g, w, h))); LT.glow.color.set(red ? '#FF3344' : '#BFD9FF'); LT.glow.intensity = red ? 0.45 : 0.6;
      const Hh = headW(sit); cam.position.copy(lerpV(V3(-0.15, 1.2, -1.5), V3(0.05, 1.25, -1.0), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.08, Hh.z); inside(cam.position.distanceTo(Hh), { aperture: 0.004 });
    } });
    cue(st, 'whoosh'); cue(st + hk - 0.05, 'alarm', { dur: 1.4, gain: 0.45 }); cue(st + hk - 0.05, 'slam', { gain: 0.6 }); }

  // 9 · a stick can hide malware (x-ray stick, red virus pulses inside)
  { const st = cut(9);
    add({ id: 'S10', at: st, note: 'x-ray USB stick, glowing chip, red virus pulsing inside; MALWARE label', draw(lt, d) {
      reset(); const p = 0.5 + 0.5 * Math.sin(lt * 8); XU.virus.scale.setScalar(1 + 0.15 * p); XU.virus.rotation.set(lt * 0.8, lt * 1.3, 0); XU.red.intensity = 0.4 + 0.4 * p;
      const a = lerp(0.9, 0.35, eio(lt / d)); cam.position.set(Math.sin(a) * 1.35, 1.5, Math.cos(a) * 1.35); cam.lookAt(0.05, 1.2, 0); E.render(X.scene, cam, { aperture: 0.0015, bloom: 0.45, bloomThreshold: 0.6, vignette: 0.4, focus: 1.35 }); BL();
      const [lx, ly] = screen(V3(0.08, 1.25, 0), cam); label('MALWARE', 760, 560, lx, ly, eob(seg(lt, 0.25, 0.55)));
    } });
    cue(st, 'zip'); cue(st + 0.25, 'pop', { gain: 0.5 }); }

  // 10 · pretends to be a keyboard and types by itself (keys press on their own, terminal fills)
  { const st = cut(10);
    add({ id: 'S11', at: st, note: 'keyboard close-up, keys press by themselves, terminal types commands', draw(lt, d) {
      reset(); const k = seg(lt, 0.3, d - 0.2); const on = new Set(); for (let j = 0; j < 3; j++) on.add(Math.floor(rnd(Math.floor(lt * 14) + j * 31) * 48)); if (lt > 0.3) LT.press(on);
      LT.draw((g, w, h) => terminal(g, w, h, k)); seated({ shL: [10, 0, 8], shR: [10, 0, 8], elL: 20, elR: 20, head: [-4, 0, 0], lid: -0.3 });
      const F = V3(0.3, 0.86, -0.95); cam.position.copy(lerpV(V3(0.62, 1.15, -0.55), V3(0.52, 1.08, -0.62), eio(lt / d))); cam.lookAt(F); inside(cam.position.distanceTo(F), { aperture: 0.005 });
      pill('TYPING BY ITSELF', 540, 330, eob(seg(lt, 0.3, 0.6)), '#FF8A8A');
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 22; i++) cue(st + 0.35 + i * 0.14, 'tock', { gain: 0.35 }); }

  // 11 · hand it in (lost property desk) … don't plug it in (stick held away from the port, red X)
  { const st = cut(11), dn = Wd('Don', 11) - st - 0.08;
    add({ id: 'S12', at: st, note: 'hand it in at the LOST PROPERTY desk; cut on "Don\'t" to the stick by the port with a red cross', draw(lt, d) {
      reset();
      if (lt < dn) {
        hero.group.position.set(3.2, 0, -9.65); hero.group.rotation.y = Math.PI; held.visible = true; const k = eio(seg(lt, 0.1, 0.8)); hero.pose({ shR: [30 + 50 * k, 0, 8], elR: 30, head: [6, 0, 0] });
        staff.group.position.set(3.2, 0, -11.25); staff.pose({ shL: [40 * k, 0, 8], elL: 30, head: [4, 0, 0] });
        const F = V3(3.3, 1.15, -10.4); cam.position.copy(lerpV(V3(1.6, 1.6, -6.9), V3(1.9, 1.5, -7.5), eio(lt / dn))); cam.lookAt(F); out(cam.position.distanceTo(F));
        pill('✓ HAND IT IN', 540, 330, eob(seg(lt, 0.3, 0.6)), '#7CE0A3');
      } else {
        const l2 = lt - dn; plugAt(0); plugStick.position.x += 0.04; LT.draw((g, w, h) => desktop(g, w, h));
        const F = PORT.clone().add(V3(0.07, 0, 0)); cam.position.copy(lerpV(F.clone().add(V3(0.2, 0.07, 0.28)), F.clone().add(V3(0.16, 0.06, 0.22)), eio(l2 / (d - dn)))); cam.lookAt(F); inside(cam.position.distanceTo(F), { aperture: 0.006 });
        const s = eob(seg(l2, 0.05, 0.35)); if (s > 0) { ctx.save(); ctx.translate(540, 820); ctx.scale(s, s); ctx.strokeStyle = '#D62839'; ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 24; ctx.beginPath(); ctx.moveTo(-150, -150); ctx.lineTo(150, 150); ctx.moveTo(150, -150); ctx.lineTo(-150, 150); ctx.stroke(); ctx.restore(); }
        pill("DON'T PLUG IT IN", 540, 330, eob(seg(l2, 0.1, 0.4)), '#FF8A8A');
      }
    } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop', { gain: 0.5 }); cue(st + dn + 0.05, 'slam', { gain: 0.7 }); }

  // 12 · would you have? YES / NO (back to the stick on the path, slow orbit)
  { const st = cut(12);
    add({ id: 'S13', at: st, note: 'the stick on the path again, low orbit; YES / NO pills', draw(lt, d) {
      reset(); hero.group.visible = false; const a = lerp(-0.5, 0.4, eio(lt / d)); cam.position.set(STK.x + Math.sin(a) * 0.38, 0.16, STK.z + Math.cos(a) * 0.38); cam.lookAt(STK.x, 0.02, STK.z); out(0.41, { aperture: 0.004 });
      pill('YES', 360, 330, eob(seg(lt, 0.9, 1.2)), '#7CE0A3', 'rgba(12,14,20,0.8)', 80); pill('NO', 720, 330, eob(seg(lt, 1.4, 1.7)), '#FF8A8A', 'rgba(12,14,20,0.8)', 80);
    } });
    cue(st, 'whoosh'); cue(st + 0.9, 'pop', { gain: 0.6 }); cue(st + 1.4, 'pop', { gain: 0.6 }); }

  // 13 · follow (wide campus, he walks away toward the library)
  { const st = cut(13);
    add({ id: 'S14', at: st, note: 'wide: student walks away up the path toward the library; handle pill', draw(lt, d) {
      reset(); hero.group.rotation.y = Math.PI; hero.group.position.set(0.3, 0, 1.5 - lt * 1.2); walkPose(hero, lt * 7);
      cam.position.copy(lerpV(V3(0.6, 1.7, 6.0), V3(0.4, 2.6, 7.5), eio(lt / d))); cam.lookAt(0, 1.4, -4); out(6, { aperture: 0.0015 });
      pill('@SecureWithVikash', 540, 330, eob(seg(lt, 0.15, 0.45)), '#FFFFFF');
    } });
    cue(st, 'whoosh'); }

  return { shots: S, cues: CUES };
}
