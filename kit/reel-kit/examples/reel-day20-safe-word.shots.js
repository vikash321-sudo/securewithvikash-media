// DAY 20/30 · SECURE YOURSELF · AI CAN CLONE YOUR VOICE (family safe word) : SecureWithVikash, Deep Dive 3D (bright study room, dim scammer room, sunny house front).
// Frame 1 = an incoming call "Tom (son)" with a crying face + YOUR SON IS CALLING, CRYING / WOULD YOU SEND MONEY?; DAY pill from 3 s.
// Linda, Tom and the safe word are made up. Sources: Starling Bank Safe Phrases (18 Sep 2024) + safe-phrases page.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, screenCard, finger, longHair, walkPose, sit } from './core/reelkit.js';

/** incoming call from "Tom (son)" (360x740) */
function incoming(g, w, h, tap = 0) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2A5C8F'); gr.addColorStop(1, '#13253D'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  T(g, 'Incoming call', w / 2, 110, 20, '#BFD0E6', 700, 'center'); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(w / 2, 200, 54, 0, 7); g.fill(); T(g, '😢', w / 2, 204, 54, INK, 900, 'center');
  T(g, 'Tom (son)', w / 2, 300, 34, '#FFF', 900, 'center'); T(g, 'mobile', w / 2, 340, 22, '#BFD0E6', 700, 'center');
  g.fillStyle = '#E5484D'; g.beginPath(); g.arc(90, 620, 42, 0, 7); g.fill(); T(g, '✕', 90, 622, 34, '#FFF', 900, 'center');
  g.fillStyle = '#37A35B'; g.beginPath(); g.arc(w - 90, 620, 42, 0, 7); g.fill(); T(g, '📞', w - 90, 622, 34, '#FFF', 900, 'center'); if (tap > 0) finger(g, w - 90, 620, tap);
}
/** call screen with stacked bubbles */
function call(g, w, h, s, name, bubbles) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2A5C8F'); gr.addColorStop(1, '#13253D'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(w / 2, 140, 50, 0, 7); g.fill(); T(g, name.icon, w / 2, 144, 46, INK, 900, 'center'); T(g, name.t, w / 2, 230, 26, '#FFF', 900, 'center'); T(g, '0:' + String(Math.floor(s)).padStart(2, '0'), w / 2, 266, 18, '#BFD0E6', 700, 'center');
  let y = 310; for (const b of bubbles) { if (b.k <= 0) continue; g.save(); g.globalAlpha = clamp(b.k * 3); const hh = 30 + b.ls.length * 38; rr(g, 22, y, w - 44, hh, 20, b.c); b.ls.forEach((x, i) => T(g, x, 44, y + 36 + i * 38, 26, b.tc, 800)); g.restore(); y += hh + 16; }
  g.fillStyle = '#E5484D'; g.beginPath(); g.arc(w / 2, 650, 40, 0, 7); g.fill(); T(g, '✕', w / 2, 652, 34, '#FFF', 900, 'center');
}
/** scammer's voice tool (880x560): k1 clip loads, k2 waveform grows, k3 voice ready + typed line */
function cloneTool(g, w, h, k1, k2, k3) {
  g.fillStyle = '#14161C'; g.fillRect(0, 0, w, h); g.fillStyle = RED; g.fillRect(0, 0, w, 76); T(g, 'Voice copy tool', 30, 40, 32, '#FFF', 900);
  if (k1 > 0) { g.save(); g.globalAlpha = clamp(k1 * 3); rr(g, 40, 110, 300, 180, 16, '#2B3242'); T(g, '▶', 190, 190, 60, '#FFF', 900, 'center'); rr(g, 40, 250, 300, 40, 0, 'rgba(0,0,0,0.5)'); T(g, "Tom's video · 0:03", 56, 270, 22, YEL, 800); g.restore(); }
  if (k2 > 0) { const n = Math.floor(40 * clamp(k2)); for (let i = 0; i < n; i++) { const a = 18 + 60 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)); g.fillStyle = '#4FD1E8'; g.fillRect(380 + i * 11, 200 - a / 2, 7, a); } T(g, 'copying voice…', 380, 280, 24, '#9AA3B2', 700); }
  if (k3 > 0) { g.save(); g.globalAlpha = clamp(k3 * 3); rr(g, 40, 330, w - 80, 90, 16, '#232833'); const s = '"Mum, I\'ve crashed the car…"'; T(g, s.slice(0, Math.ceil(s.length * clamp(k3 * 1.5))), 66, 376, 34, '#FFF', 800); rr(g, 40, 450, 320, 64, 32, GREEN); T(g, '✓ Voice ready', 200, 482, 30, '#FFF', 900, 'center'); g.restore(); }
}
/** dial back screen: calling Tom, then his reply */
function dial(g, w, h, ok) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2E9E5B'); gr.addColorStop(1, '#1D5E3A'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  T(g, ok > 0 ? 'Connected' : 'Calling…', w / 2, 110, 22, '#D7F2E1', 700, 'center'); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(w / 2, 200, 54, 0, 7); g.fill(); T(g, '🙂', w / 2, 204, 52, INK, 900, 'center');
  T(g, 'Tom (son)', w / 2, 300, 34, '#FFF', 900, 'center'); T(g, 'saved number', w / 2, 340, 22, '#D7F2E1', 700, 'center');
  if (ok > 0) { g.save(); g.globalAlpha = clamp(ok * 3); rr(g, 24, 400, w - 48, 120, 24, '#FFFFFF'); T(g, '"I\'m fine, Mum!', w / 2, 440, 28, INK, 900, 'center'); T(g, 'I\'m at work."', w / 2, 480, 28, INK, 900, 'center'); g.restore(); }
}
/** safe word card */
function safeCard(lt, a, b) {
  ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(110, 560, 860, 230, 46); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, '🤫 FAMILY', 540, 630, 56, '#5B6577', 900, 'center'); T(ctx, 'SAFE WORD', 540, 715, 74, GREEN, 900, 'center'); ctx.restore();
  checkRow('AGREE IT FACE TO FACE', 920, 1, true, 54); checkRow('NEVER TEXT OR POST IT', 1120, seg(lt, b - 0.2, b + 0.1), false, 54);
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('DAY 20/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const DIM = { ...IN, exposure: 0.76, warm: -0.02, vignette: 0.4 };
  const look = { skin: '#E0B08E', shirt: '#C2457A', pants: '#3A3F55', hair: '#9A9A9A', iris: '#3A2618' };
  const tlook = { skin: '#E0B08E', shirt: '#2F6FB5', pants: '#2A3550', hair: '#4A2E1A', iris: '#3A2618' };
  const R = CY.studyRoom(E), linda = new Human(look); R.scene.add(linda.group); longHair(linda, look.hair);
  const EP = CY.phone3d(); EP.group.position.set(0.137, 0.085, 0.03); EP.group.rotation.set(0.35, Math.PI / 2, 0, 'YXZ'); linda.head.add(EP.group); EP.group.visible = false;
  const HF = CY.houseFront(E, { doorNum: '20' }), linda2 = new Human(look), tom = new Human(tlook); HF.scene.add(linda2.group); HF.scene.add(tom.group); longHair(linda2, look.hair);
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#D9A888', shirt: '#3B3F47', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  { const m = new THREE.MeshStandardMaterial({ color: '#15181D', roughness: 0.4 }), r = new THREE.MeshStandardMaterial({ color: '#D62839', roughness: 0.4 }); const hb = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.012, 10, 32, Math.PI), m); hb.position.set(0, 0.1, 0); bad.head.add(hb); for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.03, 20), r); e.rotation.z = Math.PI / 2; e.position.set(s * 0.13, 0.08, 0); bad.head.add(e); } }
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (o = {}) => { linda.group.position.set(0.3, 0, -0.2); linda.group.rotation.set(0, Math.PI, 0); sit(linda, o); };
  const ear = { shR: [85, -10, 30], elR: 135 };
  const face = (lt, d, o = {}, phone = false) => { EP.group.visible = phone; seat({ head: [10, 0, 0], ...(phone ? ear : {}), ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.8, 1.49, -1.36), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65, { aperture: 0.003 }); EP.group.visible = false; };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  R.laptop.draw((g, w, h) => { g.fillStyle = '#FFF6E8'; g.fillRect(0, 0, w, h); T(g, '🎄 Boxing Day recipes', 40, 60, 34, INK, 900); });
  const SON = { icon: '😢', t: 'Tom (son)' };

  // 0 · Your son is calling, crying. Would you send the money?
  { const st = cut(0);
    add({ id: 'S01', at: st, note: 'frame 1: room soft; big phone: incoming call "Tom (son)" with a crying face; hook YOUR SON IS CALLING, CRYING / WOULD YOU SEND MONEY?', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 1000 - lt * 8, 0.72, (g, w, h) => incoming(g, w, h)); hookCard('YOUR SON IS CALLING, CRYING', 'WOULD YOU SEND MONEY?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); }

  // 1 · Linda answers. "Mum, I've crashed the car. I need five hundred pounds now."
  { const st = cut(1), cr = Wd('crashed', 1) - st, ne = Wd('need', 1) - st;
    add({ id: 'S02', at: st, note: 'Linda at her desk lifts the phone (pill LINDA ANSWERS); then the call screen: "Mum, I\'ve crashed the car" on "crashed", red "I need £500 NOW" on "need"; pill SOUNDS JUST LIKE HIM', draw(lt, d, t) {
      if (lt < cr - 0.3) { face(lt, cr, { head: [6, 8, 0] }, true); pill('LINDA ANSWERS', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 64); }
      else { face(lt, d, { head: [14, -6, 6] }, true); phone2d(540, 960, 0.95, (g, w, h) => call(g, w, h, 2 + lt, SON, [{ ls: ['"Mum, I\'ve crashed', 'the car…"'], k: seg(lt, cr - 0.3, cr), c: '#FFFFFF', tc: INK }, { ls: ['"I need £500', 'NOW"'], k: seg(lt, ne - 0.3, ne), c: RED, tc: '#FFFFFF' }])); pill('SOUNDS JUST LIKE HIM', 540, 340, 1, '#FFFFFF', DARK, 58); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + cr - 0.3, 'pop', { gain: 0.4 }); cue(st + ne - 0.3, 'pop', { gain: 0.45 }); }

  // 2 · But it isn't him. AI can copy a voice from just three seconds of audio.
  { const st = cut(2), is = Wd("isn't", 2) - st, co = Wd('copy', 2) - st, th = Wd('three', 2) - st, au = Wd('audio', 2) - st;
    add({ id: 'S03', at: st, note: 'DIM room: a scammer in a headset at his laptop (pill NOT HER SON); then his screen as a card: "Tom\'s video · 0:03" loads, a cyan waveform grows (copying voice), "Mum, I\'ve crashed the car…" types, ✓ Voice ready; pill 3 SECONDS OF AUDIO', draw(lt, d, t) {
      const a = Math.sin(t * 16) * 4; sit(bad, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], head: [8, 0, 0] }); const f = (g, w, h) => cloneTool(g, w, h, seg(lt, co - 0.4, co), seg(lt, th - 0.2, au), seg(lt, au, d)); Q.laptop.draw(f);
      if (lt < co - 0.4) { cam.position.copy(lerpV(V3(1.75, 1.5, -1.25), V3(1.55, 1.45, -1.15), eio(clamp(lt / co)))); cam.lookAt(0.28, 1.28, -0.2); E.render(Q.scene, cam, { ...DIM, focus: 1.65 }); BL(); pill('NOT HER SON', 540, 340, eob(seg(lt, is - 0.15, is + 0.15)), '#FFFFFF', RED, 72); }
      else { cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.75, 1.5, 0.05), eio(clamp((lt - co) / (d - co))))); cam.lookAt(0.3, 0.92, -1.0); E.render(Q.scene, cam, { ...DIM, focus: 1.4, aperture: 0.004 }); BL(); screenCard(f, 1, 960); pill(lt < th - 0.2 ? 'AI COPIES HIS VOICE' : '3 SECONDS OF AUDIO', 540, 400, 1, lt < th - 0.2 ? '#FFFFFF' : INK, lt < th - 0.2 ? RED : YEL, 56); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + is, 'pop', { gain: 0.4 }); cue(st + co - 0.4, 'whoosh', { gain: 0.35 }); cue(st + th, 'pop', { gain: 0.4 }); cue(st + au, 'sparkle', { gain: 0.3 }); }

  // 3 · So agree a family safe word, face to face. Never text it.
  { const st = cut(3), sw = Wd('safe', 3) - st, fa = Wd('face', 3) - st, te = Wd('text', 3) - st;
    add({ id: 'S04', at: st, note: 'sunny house front: Linda and Tom stand face to face by the door (pill AGREE A SAFE WORD, speech bubble 🤫 "pineapple"); then the card FAMILY SAFE WORD with ✓ AGREE IT FACE TO FACE (on "face") and ✕ NEVER TEXT OR POST IT (on "text")', draw(lt, d, t) {
      linda2.group.position.set(-0.32, 0, 1.0); linda2.group.rotation.set(0, Math.PI / 2, 0); tom.group.position.set(0.36, 0, 1.0); tom.group.rotation.set(0, -Math.PI / 2, 0);
      linda2.pose({ head: [4, 0, 0], shL: [10, 0, 6], shR: [10, 0, 6] }); tom.pose({ head: [6, 0, 0], shR: [40, 0, 10], elR: 60, shL: [8, 0, 6] });
      cam.position.copy(lerpV(V3(0.02, 1.45, 6.2), V3(0.02, 1.42, 5.5), eio(clamp(lt / d)))); cam.lookAt(0.02, 1.15, 1.0); E.render(HF.scene, cam, { ...OUT, focus: 5.0, aperture: 0.0015 }); BL();
      if (lt < te - 0.7) { pill('AGREE A SAFE WORD', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', GREEN, 66); pill('FACE TO FACE', 540, 470, eob(seg(lt, fa - 0.2, fa + 0.1)), INK, YEL, 56); if (lt > sw - 0.2) { ctx.save(); ctx.globalAlpha = clamp((lt - sw + 0.2) * 4); rr(ctx, 330, 600, 420, 110, 40, '#FFFFFF'); T(ctx, '🤫 "pineapple"', 540, 656, 46, INK, 900, 'center'); ctx.restore(); } }
      else safeCard(lt, fa, te);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + sw, 'pop', { gain: 0.4 }); cue(st + fa - 0.2, 'pop', { gain: 0.35 }); cue(st + te - 0.7, 'whoosh', { gain: 0.35 }); cue(st + te - 0.15, 'pop', { gain: 0.4 }); }

  // 4 · If the caller can't say it, hang up and ring them back yourself.
  { const st = cut(4), cs = Wd("can't", 4) - st, hu = Wd('hang', 4) - st, ri = Wd('ring', 4) - st, yo = Wd('yourself', 4) - st;
    add({ id: 'S05', at: st, note: 'Linda on the phone: call screen with her bubble "What\'s our safe word?" then red "…umm" + pill CAN\'T SAY IT; stamp HANG UP; then calling Tom\'s saved number, green screen "I\'m fine, Mum! I\'m at work." on "yourself"; pill RING BACK YOURSELF', draw(lt, d, t) {
      if (lt < hu - 0.1) { face(lt, d, { head: [12, 4, 0] }, true); phone2d(540, 960, 0.95, (g, w, h) => call(g, w, h, 18 + lt, SON, [{ ls: ['You: "What\'s our', 'safe word?"'], k: seg(lt, 0, 0.3), c: '#E7F4EC', tc: INK }, { ls: ['"…umm…', 'just send it, Mum"'], k: seg(lt, cs - 0.3, cs), c: RED, tc: '#FFFFFF' }])); pill("CAN'T SAY IT", 540, 340, eob(seg(lt, cs - 0.1, cs + 0.2)), '#FFFFFF', RED, 70); }
      else if (lt < ri - 0.1) { const k = seg(lt, hu, hu + 0.4); face(lt, d, { shR: [lerp(85, 40, k), lerp(-10, 0, k), lerp(30, 10, k)], elR: lerp(135, 55, k), head: [10, 0, 0] }, k < 0.5); stamp('HANG UP', 540, 400, seg(lt, hu - 0.1, hu + 0.2), 100, GREEN); }
      else { blurRoom(t); phone2d(540, 960, 0.98, (g, w, h) => dial(g, w, h, seg(lt, yo - 0.4, yo))); pill('RING BACK YOURSELF', 540, 340, eob(seg(lt, ri - 0.1, ri + 0.2)), '#FFFFFF', GREEN, 62); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + cs - 0.1, 'pop', { gain: 0.4 }); cue(st + hu, 'pop', { gain: 0.4 }); cue(st + ri - 0.1, 'whoosh', { gain: 0.35 }); cue(st + yo - 0.4, 'sparkle', { gain: 0.4 }); }

  // 5 · Comment SAFEWORD for the guide.
  { const st = cut(5), ky = Wd('safeword', 5) - st;
    add({ id: 'S06', at: st, note: 'room soft; COMMENT SAFEWORD card ("I\'ll DM you the safe word guide")', draw(lt, d, t) { blurRoom(t + 6); commentCard('SAFEWORD', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the safe word guide"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); }

  // 6 · That's Day twenty. Tomorrow: apps that spy on you. Follow for more.
  { const st = cut(6), dy = Wd('day', 6) - st, tm = Wd('tomorrow', 6) - st, fo = Wd('follow', 6) - st;
    add({ id: 'S07', at: st, note: 'sunny street: Linda walks away from her front door (20) towards us, relaxed; pills DAY 20 ✓, TOMORROW: APPS THAT SPY ON YOU, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      tom.group.position.set(50, 0, 0); linda2.group.rotation.set(0, 0, 0); linda2.group.position.set(0.1, 0, 0.6 + lt * 0.55); walkPose(linda2, lt * 5); cam.position.set(0.5, 1.6, 8.2 + lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) { pill('DAY 20 ✓', 540, 340, eob(seg(lt, dy - 0.1, dy + 0.2)), '#FFFFFF', GREEN, 70); if (lt > tm - 0.15) { pill('TOMORROW:', 540, 470, eob(seg(lt, tm - 0.15, tm + 0.1)), INK, YEL, 56); pill('APPS THAT SPY ON YOU', 540, 580, eob(seg(lt, tm + 0.3, tm + 0.6)), '#FFFFFF', DARK, 52); } }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy, 'sparkle', { gain: 0.35 }); cue(st + tm, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
