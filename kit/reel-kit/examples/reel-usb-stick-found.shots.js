// WOULD YOU PLUG IN A USB STICK YOU FOUND? : the shot list (Night File 3D).
// Red = the threat (the USB stick, the hacker). You = a dark witness silhouette. 4:5-safe: key content between y 230 and 1520.
import * as THREE from 'three';
import { ctx, setCtx, W, H, clamp, lerp, seg, eo, eio, eob, rr } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets3d.js';
import * as K from './core/kit.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z), lerpV = (a, b, k) => a.clone().lerp(b, k);
const NIGHT = { exposure: 1.25, bloom: 0.85, bloomThreshold: 0.55, vignette: 0.6, grain: 0.05, warm: 0 };

function screen(scr, mode, lt, o = {}) {
  const g = scr.g; g.setTransform(1, 0, 0, 1, 0, 0); g.textAlign = 'left'; g.textBaseline = 'middle'; const M = (s) => `700 ${s}px FreeMono`;
  if (mode === 'usbfiles') {
    g.fillStyle = '#EAE3D2'; g.fillRect(0, 0, 1024, 640); g.fillStyle = '#2B3343'; g.fillRect(0, 0, 1024, 90); g.fillStyle = '#EAE3D2'; g.font = M(40); g.fillText('USB DRIVE (E:)', 40, 46);
    ['winter break pictures', 'documents', 'math notes'].forEach((f, i) => { const y = 170 + i * 130; g.fillStyle = '#C9B27A'; g.fillRect(50, y - 35, 80, 62); g.fillStyle = '#06070A'; g.font = M(44); g.fillText(f, 160, y); });
    if (o.open) { g.fillStyle = 'rgba(142,29,26,0.9)'; g.fillRect(40, 120, 944, 110); g.fillStyle = '#EAE3D2'; g.font = M(44); g.fillText('opening "winter break pictures"', 60, 175); }
  } else if (mode === 'device') {
    g.fillStyle = '#0B1020'; g.fillRect(0, 0, 1024, 640); g.textAlign = 'center'; g.fillStyle = '#E4322B'; g.font = M(64); g.fillText('NEW DEVICE', 512, 230); g.fillText('CONNECTED', 512, 320);
    g.fillStyle = '#7F8BA6'; g.font = M(40); g.fillText('waiting...', 512, 450);
  } else if (mode === 'typing') {
    g.fillStyle = '#0B1020'; g.fillRect(0, 0, 1024, 640); g.fillStyle = '#2B3343'; g.fillRect(0, 0, 1024, 80); g.fillStyle = '#EAE3D2'; g.font = M(36); g.fillText('typing by itself...', 30, 40);
    const n = Math.floor(clamp(o.p ?? 1) * 7); for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? '#E4322B' : '#EAE3D2'; g.fillRect(40, 130 + i * 66, 200 + ((i * 197) % 600), 30); }
  } else if (mode === 'desktop') {
    g.fillStyle = '#1B2230'; g.fillRect(0, 0, 1024, 640); for (let i = 0; i < 4; i++) { g.fillStyle = '#C9B27A'; g.fillRect(60, 60 + i * 130, 80, 62); }
  }
  scr.tex.needsUpdate = true;
}

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.1);
  const cam = camera(34);
  const CP = SETS.carPark();
  const HR = SETS.deskRoom({ glow: '#A9C8FF' });
  const VR = SETS.deskRoom({ glow: '#D6E2FF', wall: '#2E3546', window: true, screenDim: 0.32 });
  const person = (kind) => { const h = new Human({ face: false }); h.setAllMaterial(kind === 'subject' ? SETS.subjectMat() : SETS.witnessMat()); return h; };
  const hacker = person('subject'), you = person('witness'), finder = person('witness');
  HR.scene.add(hacker.group); VR.scene.add(you.group); CP.scene.add(finder.group);
  const seat = (h, type = 0) => { h.group.position.set(0, 0, -0.32); h.group.rotation.set(0, Math.PI, 0); h.hips.position.y = 0.66;
    const tp = Math.sin(type * 22) * 4; h.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, spine: [8, 0, 0], head: [6, 0, 0], shL: [34 + tp, 0, 12], shR: [34 - tp, 0, 12], elL: 78, elR: 78 }); };
  seat(hacker); seat(you);

  const render = (scene, focusP, extra = {}) => { const fov = extra.fov || 34; if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } E.render(scene, cam, { ...NIGHT, focus: cam.position.distanceTo(focusP), aperture: 0.0012, ...extra }); };
  const BLUR = { aperture: 0.012, maxblur: 0.016, exposure: 0.8 };
  const BIG = (txt, y, size, col = K.P.cream) => { ctx.save(); ctx.font = `700 ${size}px FreeMono`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(0,0,0,0.95)'; ctx.shadowBlur = 24; ctx.fillStyle = col; ctx.fillText(txt, 540, y); ctx.restore(); };
  const band = (y0, h, a = 0.75) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#06070A'; ctx.fillRect(0, y0, W, h); ctx.restore(); };
  const youShoulder = (lt, d, mode, o = {}) => { seat(you, lt); screen(VR.screen, mode, lt, o); cam.position.copy(lerpV(V3(1.15, 1.65, 1.25), V3(0.8, 1.52, 0.7), eio(clamp(lt / d)))); cam.lookAt(-0.1, 1.05, -1.3); };
  const parkBlur = () => { finder.group.visible = false; CP.update(0, {}); cam.position.set(2.6, 1.8, 2.4); cam.lookAt(0, 0.4, -3); render(CP.scene, V3(0, 1, 6), BLUR); };

  // 1 · you find a USB stick on the ground: crane down from the car park to the red stick under the streetlight
  add({ id: 'S01', at: 0, note: 'night car park, camera cranes down to a red USB stick under the streetlight', draw(lt, d, t, blit) {
    finder.group.visible = false; CP.update(t, {});
    cam.position.copy(lerpV(V3(3.2, 3.4, 4.2), V3(0.55, 0.42, -0.7), eio(clamp(lt / d)))); cam.lookAt(lerpV(V3(0, 0.4, -3.5), V3(0.15, 0.03, -1.6), eio(clamp(lt / d))));
    render(CP.scene, V3(0.15, 0.03, -1.6), { fov: 40 }); blit();
  } });
  cue(0.1, 'slide', { dur: 2.5, gain: 0.3 });

  // 2 · would you plug it in? low angle: you standing over it
  { const st = cut(1);
    add({ id: 'S02', at: st, note: 'low angle from behind the stick: you (dark) standing over it, looking down', draw(lt, d, t, blit) {
      CP.update(t, {}); finder.group.visible = true; finder.group.position.set(0.1, 0, -0.75); finder.group.rotation.set(0, Math.PI, 0);
      finder.pose({ head: [28, 0, 0], spine: [6, 0, 0], shL: [8, 0, 6], shR: [8, 0, 6] });
      cam.position.copy(lerpV(V3(0.7, 0.3, -3.9), V3(0.6, 0.32, -3.5), eio(clamp(lt / d)))); cam.lookAt(0.1, 0.45, -1.2);
      render(CP.scene, V3(0.15, 0.05, -1.6), { fov: 58, aperture: 0.002 }); blit();
    } });
    cue(st, 'whoosh', { gain: 0.4 }); }

  // 3 · researchers tested this: research file + date
  { const st = cut(2);
    add({ id: 'S03', at: st, note: 'research file drops in over the blurred car park; 2016 · UNIVERSITY OF ILLINOIS types on', draw(lt, d, t, blit) {
      parkBlur(); blit();
      K.caseFile(540, lerp(1300, 900, eob(clamp(lt / 0.5))), 1.25, 'USB DROP TEST', 0, -0.04);
      K.dateStamp('2016', 'UNIVERSITY OF ILLINOIS', clamp(lt / 1.2), 80, 360);
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.45, 'thud', { gain: 0.4 }); }

  // 4 · they dropped nearly 300: sticks appear across the car park, counter
  { const st = cut(3), en = Le(3) - st;
    add({ id: 'S04', at: st, note: 'high view of the car park; red sticks appear everywhere; 297 USB STICKS counter', draw(lt, d, t, blit) {
      finder.group.visible = false; CP.update(t, { show: clamp(lt / (en * 0.85)) });
      cam.position.copy(lerpV(V3(0.5, 8.5, 5.0), V3(0.3, 9.5, 3.6), eio(clamp(lt / d)))); cam.lookAt(0, 0, -5.5); render(CP.scene, V3(0, 0, -5.5), { fov: 46, aperture: 0.0008 }); blit();
      const n = Math.round(297 * clamp(lt / (en * 0.85))); band(250, 210, 0.6); BIG(String(n), 330, 120); BIG('USB STICKS DROPPED', 420, 46, K.P.red);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let k = 0; k < 10; k++) cue(st + 0.2 + k * en * 0.08, 'tock', { gain: 0.15 }); }

  // 5 · almost every one got picked up: they vanish, 98%
  { const st = cut(4), pk = Wd('picked', 4) - st;
    add({ id: 'S05', at: st, note: 'same view; sticks vanish one by one; 98% PICKED UP', draw(lt, d, t, blit) {
      finder.group.visible = false; CP.update(t, { show: 1, picked: clamp(lt / (pk + 0.4)) * 0.98, hideMain: lt > pk });
      cam.position.copy(lerpV(V3(0.3, 9.5, 3.6), V3(0.2, 10, 3.0), eio(clamp(lt / d)))); cam.lookAt(0, 0, -5.5); render(CP.scene, V3(0, 0, -5.5), { fov: 46, aperture: 0.0008 }); blit();
      const k = seg(lt, 0.3, 0.8); if (k > 0) { band(250, 210, 0.6 * k); ctx.save(); ctx.globalAlpha = k; BIG('98%', 330, 120); BIG('PICKED UP', 420, 46, K.P.red); ctx.restore(); }
    } });
    for (let k = 0; k < 8; k++) cue(st + 0.2 + k * (pk + 0.2) / 8, 'pop', { gain: 0.12 }); }

  // 6 · people opened the files on nearly half: your laptop shows the stick's files, one opens
  { const st = cut(5), op = Wd('opened', 5) - st, hf = Wd('half', 5) - st;
    add({ id: 'S06', at: st, note: 'over your shoulder: USB DRIVE (E:) files, one opens on "opened"; 45% OPENED FILES on "half"', draw(lt, d, t, blit) {
      youShoulder(lt, d, 'usbfiles', { open: lt > op }); render(VR.scene, V3(0, 1.17, -0.6), { bloomThreshold: 0.8 }); blit();
      const k = seg(lt, hf - 0.2, hf + 0.3); if (k > 0) { band(250, 210, 0.7 * k); ctx.save(); ctx.globalAlpha = k; BIG('45%', 330, 120); BIG('OPENED THE FILES', 420, 46, K.P.red); ctx.restore(); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + op, 'pop', { gain: 0.4 }); }

  // 7 · within six minutes: a clock spins
  { const st = cut(6), sx = Wd('six', 6) - st;
    add({ id: 'S07', at: st, note: 'clock spins forward; UNDER 6 MINUTES on "six"', draw(lt, d, t, blit) {
      youShoulder(lt + 3, 6, 'usbfiles', { open: true }); render(VR.scene, V3(0, 1, 3), BLUR); blit();
      const m = 6 * clamp(lt / (sx + 0.2)); K.clock(540, 860, 1.6, 10, m * 1.0);
      const k = seg(lt, sx - 0.1, sx + 0.3); if (k > 0) { band(1140, 140, 0.8 * k); ctx.save(); ctx.globalAlpha = k; BIG('UNDER 6 MINUTES', 1210, 64, K.P.red); ctx.restore(); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let k = 0; k < 12; k++) cue(st + k * (sx + 0.2) / 12, 'tock', { gain: 0.25 }); }

  // 8 · most just wanted to find the owner: a "lost" note
  { const st = cut(7);
    add({ id: 'S08', at: st, note: 'quote card: "I just wanted to find the owner."', draw(lt, d, t, blit) {
      parkBlur(); blit();
      const k = eo(clamp(lt / 0.45)); ctx.save(); ctx.translate(540, lerp(1100, 860, k)); ctx.rotate(-0.03); ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 50; rr(-410, -220, 820, 440, 10); ctx.fillStyle = K.P.paper; ctx.fill(); ctx.shadowBlur = 0;
      ctx.font = '700 34px FreeMono'; ctx.fillStyle = '#6A6458'; ctx.textAlign = 'center'; ctx.fillText('MOST PEOPLE SAID:', 0, -130);
      ctx.font = '700 56px FreeMono'; ctx.fillStyle = K.P.ink; ctx.fillText('"I just wanted', 0, -30); ctx.fillText('to find the owner."', 0, 50);
      ctx.restore();
    } });
    cue(st, 'whoosh', { gain: 0.4 }); }

  // 9 · that kindness is what hackers count on: the hacker waits for a device to connect
  { const st = cut(8), hk = Wd('hackers', 8) - st;
    add({ id: 'S09', at: st, note: 'the hacker (red) at his monitor: NEW DEVICE CONNECTED', draw(lt, d, t, blit) {
      seat(hacker, lt); screen(HR.screen, lt > hk - 0.2 ? 'device' : 'desktop', lt);
      cam.position.copy(lerpV(V3(1.9, 1.7, 1.7), V3(1.4, 1.55, 1.1), eio(clamp(lt / d)))); cam.lookAt(-0.35, 1.05, -1.1); render(HR.scene, V3(0, 1.1, -0.6)); blit();
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + hk - 0.2, 'thud', { gain: 0.5 }); }

  // 10 · a stick can hide malware: x-ray the USB stick
  { const st = cut(9), mw = Wd('malware', 9) - st;
    add({ id: 'S10', at: st, note: 'big USB stick; on "malware" it x-rays open to show a hidden red chip', draw(lt, d, t, blit) {
      seat(hacker, 0); screen(HR.screen, 'device', lt); cam.position.set(1.9, 1.55, 1.2); cam.lookAt(-0.1, 0.95, -0.85); render(HR.scene, V3(0, 1, 4), BLUR); blit();
      K.usbStick(560, lerp(1150, 860, eo(clamp(lt / 0.4))), 1.6, -0.12, { xray: seg(lt, mw - 0.2, mw + 0.3) });
      const k = seg(lt, mw, mw + 0.3); if (k > 0) { band(1090, 140, 0.8 * k); ctx.save(); ctx.globalAlpha = k; BIG('HIDDEN MALWARE', 1160, 64, K.P.red); ctx.restore(); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + mw, 'slam', { gain: 0.6 }); }

  // 11 · pretend to be a keyboard and type commands by itself: your screen types on its own
  { const st = cut(10), kb = Wd('keyboard', 10) - st, ty = Wd('type', 10) - st;
    add({ id: 'S11', at: st, note: 'over your shoulder, hands off: your screen types by itself; ACTS LIKE A KEYBOARD', draw(lt, d, t, blit) {
      you.group.position.set(0, 0, -0.32); you.group.rotation.set(0, Math.PI, 0); you.hips.position.y = 0.66;
      you.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, spine: [-4, 0, 0], head: [0, 0, 0], shL: [4, 0, 14], shR: [4, 0, 14], elL: 20, elR: 20 });
      screen(VR.screen, 'typing', lt, { p: seg(lt, ty - 0.2, d) });
      cam.position.copy(lerpV(V3(0.6, 1.5, 0.6), V3(0.35, 1.42, 0.1), eio(clamp(lt / d)))); cam.lookAt(-0.05, 1.15, -1.5); render(VR.scene, V3(0, 1.17, -1.47), { fov: 44, bloomThreshold: 0.8 }); blit();
      const k = seg(lt, kb - 0.1, kb + 0.3); if (k > 0) { band(250, 170, 0.65 * k); ctx.save(); ctx.globalAlpha = k; BIG('ACTS LIKE A KEYBOARD', 335, 56, K.P.red); ctx.restore(); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let k = 0; k < 14; k++) cue(st + ty + k * 0.13, 'tock', { gain: 0.18 }); }

  // 12 · hand it in, don't plug it in: no-sign over the stick + stamp
  { const st = cut(11), hd = Wd('hand', 11) - st, dn = Wd("don't", 11) - st;
    add({ id: 'S12', at: st, note: 'USB stick; HAND IT IN stamp on "hand"; red no-sign on "Don\'t"', draw(lt, d, t, blit) {
      parkBlur(); blit();
      K.usbStick(560, 820, 1.3, -0.12, { ban: seg(lt, dn - 0.05, dn + 0.35) });
      K.stamp(540, 1220, 'HAND IT IN', seg(lt, hd - 0.05, hd + 0.2), -0.06, 90);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + hd, 'slam', { gain: 0.7 }); cue(st + dn, 'thud', { gain: 0.5 }); }

  // 13 · would you have plugged it in? comments
  { const st = cut(12), ys = Wd('yes', 12) - st, no = Wd('no', 12) - st;
    add({ id: 'S13', at: st, note: 'comment box: "no" and "yes" replies pop in on the words', draw(lt, d, t, blit) {
      parkBlur(); blit();
      const posted = [['@sam_k', 'no', eob(seg(lt, ys - 0.6, ys - 0.3))], ['@alex.r', 'yes', eob(seg(lt, ys, ys + 0.3))], ['@priya.d', 'no', eob(seg(lt, no, no + 0.3))]].filter((p) => p[2] > 0);
      K.commentCard(540, lerp(1100, 860, eo(clamp(lt / 0.45))), 1.0, '', posted);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ys, 'pop', { gain: 0.45 }); cue(st + no, 'pop', { gain: 0.45 }); }

  // 14 · follow for more
  { const st = cut(13), en = Le(13) - st;
    add({ id: 'S14', at: st, note: 'follow card with @SecureWithVikash; FOLLOW flips to FOLLOWING', draw(lt, d, t, blit) {
      parkBlur(); blit();
      K.followCard(540, lerp(1100, 860, eo(clamp(lt / 0.4))), 1.05, clamp((lt - 0.1) / 0.6), seg(lt, en + 0.2, en + 0.35));
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + en + 0.3, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
