// HOW HACKERS STEAL YOUR PASSWORD : the shot list (Night File 3D).
// Red = the hacker (the subject glows solid red). You = a dark witness silhouette. One light per scene: a monitor.
import * as THREE from 'three';
import { ctx, setCtx, W, H, clamp, lerp, seg, eo, eio, eob, rr } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets3d.js';
import * as K from './core/kit.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z), lerpV = (a, b, k) => a.clone().lerp(b, k);
const NIGHT = { exposure: 1.25, bloom: 0.85, bloomThreshold: 0.55, vignette: 0.6, grain: 0.05, warm: 0 };
const PW = 'Sunny2019!';

// ---------- what the monitors show (1024x640 canvas) ----------
const SCODE = ['> session open', '  user: you@mail.com', '> waiting for login...', '  page: yourbank-login.co', '> listening', '  [ok] form live', '> 3 visitors', '  [..] waiting'];
function screen(scr, mode, lt, o = {}) {
  const g = scr.g; g.setTransform(1, 0, 0, 1, 0, 0); const M = (s) => `700 ${s}px FreeMono`;
  if (mode === 'code' || mode === 'loot') {
    g.fillStyle = '#0B1020'; g.fillRect(0, 0, 1024, 640); g.font = M(34); g.textBaseline = 'top';
    if (mode === 'code') { const off = Math.floor(lt * 3); for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#7F8BA6' : '#EAE3D2'; g.fillText(SCODE[(i + off) % SCODE.length], 40, 40 + i * 64); } }
    else {
      g.textAlign = 'center'; g.fillStyle = '#EAE3D2'; g.font = M(52); g.fillText('NEW LOGIN', 512, 60); g.font = M(48); g.fillStyle = '#7F8BA6'; g.fillText('you@mail.com', 512, 200);
      g.fillStyle = '#E4322B'; g.font = M(100); g.fillText(PW.slice(0, Math.ceil(PW.length * clamp(o.p ?? 1))), 512, 320); g.textAlign = 'left';
    }
  } else if (mode === 'inbox') {
    g.fillStyle = '#EAE3D2'; g.fillRect(0, 0, 1024, 640); g.fillStyle = '#2B3343'; g.fillRect(0, 0, 1024, 90); g.font = M(40); g.textBaseline = 'middle'; g.fillStyle = '#EAE3D2'; g.fillText('INBOX', 40, 45);
    ['YOUR BANK   Account LOCKED', 'Mum         Sunday?', 'Store       Your order', 'Work        Rota'].forEach((r, i) => { if (!i) { g.fillStyle = '#D8CFBA'; g.fillRect(0, 100, 1024, 120); } g.fillStyle = '#06070A'; g.font = M(i ? 38 : 44); g.fillText(r, 40, 160 + i * 130); });
  } else if (mode === 'login' || mode === 'pw') {
    g.fillStyle = '#EAE3D2'; g.fillRect(0, 0, 1024, 640); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#06070A'; g.font = M(66); g.fillText(mode === 'pw' ? 'PASSWORD' : 'YOUR BANK', 512, 150);
    g.fillStyle = '#FFFDF6'; g.fillRect(162, 270, 700, 120); g.strokeStyle = '#5B6577'; g.lineWidth = 6; g.strokeRect(162, 270, 700, 120);
    g.textAlign = 'left'; g.fillStyle = '#06070A'; g.font = M(80); const dots = '•'.repeat(o.n || 0); g.fillText(dots, 200, 332);
    if (Math.floor(lt * 2.4) % 2 === 0) g.fillRect(200 + g.measureText(dots).width + 6, 290, 8, 80);
    g.textAlign = 'left';
  }
  scr.tex.needsUpdate = true;
}

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.1);
  const cam = camera(34);
  const toScreen = (v) => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; };

  const HR = SETS.deskRoom({ glow: '#A9C8FF' });                       // the hacker's room
  const VR = SETS.deskRoom({ glow: '#D6E2FF', wall: '#2E3546', window: true, screenDim: 0.32 });   // your room
  const CO = SETS.corridor();
  const SITES = ['EMAIL', 'SHOP', 'PASSWORD', 'SOCIAL', 'BANK'];
  const CW = SETS.caseWall(SITES.map((name, k) => { const c = document.createElement('canvas'); c.width = 360; c.height = 420; const g = c.getContext('2d'), prev = ctx; setCtx(g);
    g.fillStyle = '#D8CFBA'; g.fillRect(0, 0, 360, 420); g.fillStyle = '#1B212D'; g.fillRect(30, 30, 300, 280);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    if (name === 'PASSWORD') { g.fillStyle = '#E4322B'; g.font = '700 50px FreeMono'; g.fillText(PW, 180, 170); }
    else { g.strokeStyle = '#EAE3D2'; g.lineWidth = 8; g.strokeRect(110, 110, 140, 100); g.fillStyle = '#EAE3D2'; g.font = '700 34px FreeMono'; g.fillText('LOG IN', 180, 250); }
    g.fillStyle = '#06070A'; g.font = '700 46px FreeMono'; g.fillText(name, 180, 362); setCtx(prev); return c; }));

  const person = (kind) => { const h = new Human({ face: false }); h.setAllMaterial(kind === 'subject' ? SETS.subjectMat() : SETS.witnessMat()); return h; };
  const hacker = person('subject'), you = person('witness'), walker = person('subject');
  HR.scene.add(hacker.group); VR.scene.add(you.group); CO.scene.add(walker.group);
  const seat = (h, type = 0) => { h.group.position.set(0, 0, -0.32); h.group.rotation.set(0, Math.PI, 0); h.hips.position.y = 0.66;
    const tp = Math.sin(type * 22) * 4; h.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, spine: [8, 0, 0], head: [6, 0, 0], shL: [34 + tp, 0, 12], shR: [34 - tp, 0, 12], elL: 78, elR: 78 }); };
  seat(hacker); seat(you);

  const render = (scene, focusP, extra = {}) => { const fov = extra.fov || 34; if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } E.render(scene, cam, { ...NIGHT, focus: cam.position.distanceTo(focusP), aperture: 0.0012, ...extra }); };
  const BLUR = { aperture: 0.012, maxblur: 0.016, exposure: 0.8 };
  const hackerWide = (lt, d, mode = 'code', o = {}) => { seat(hacker, lt); screen(HR.screen, mode, lt, o); cam.position.copy(lerpV(V3(2.5, 1.75, 1.9), V3(1.9, 1.55, 1.2), eio(clamp(lt / d)))); cam.lookAt(-0.1, 0.95, -0.85); };
  const youShoulder = (lt, d, mode, o = {}) => { seat(you, lt); screen(VR.screen, mode, lt, o); cam.position.copy(lerpV(V3(1.15, 1.65, 1.25), V3(0.8, 1.52, 0.7), eio(clamp(lt / d)))); cam.lookAt(-0.1, 1.05, -1.3); };

  // 1 · the hacker, lit by one monitor
  add({ id: 'S01', at: 0, note: 'hacker (red) at the desk, slow push-in, time types on', draw(lt, d, t, blit) {
    hackerWide(lt, d); render(HR.scene, V3(0, 1.1, -0.4)); blit();
    K.dateStamp('02:13 A.M.', 'SOMEWHERE ONLINE', clamp(lt / 1.6), 80, 330);
  } });
  cue(0.3, 'tock', { gain: 0.4 }); for (let k = 0; k < 6; k++) cue(0.6 + k * 0.13, 'tock', { gain: 0.15 });

  // 2 · never guessing your password: the password box, circled
  { const st = cut(1), gs = Wd('guessing', 1) - st;
    add({ id: 'S02', at: st, note: 'password box over the blurred room; red circle on "guessing"', draw(lt, d, t, blit) {
      hackerWide(lt + 3, 6); render(HR.scene, V3(0, 1, 3), BLUR); blit();
      const k = eo(clamp(lt / 0.45)); K.pwField(540, lerp(1000, 860, k), lerp(0.8, 1.05, k), 10, { cursor: true, t: lt });
      if (lt > gs) K.redCircle(540, 880, 470, 170, seg(lt, gs, gs + 0.5));
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + gs, 'slide', { dur: 0.5, gain: 0.4 }); }

  // 3 · you hand it over yourself: you, at your own desk
  { const st = cut(2);
    add({ id: 'S03', at: st, note: 'you (dark, red rim) at your laptop, over the shoulder: inbox', draw(lt, d, t, blit) {
      youShoulder(lt, d, 'inbox'); render(VR.scene, V3(0, 1.17, -0.6), { bloomThreshold: 0.8 }); blit();
    } });
    cue(st, 'whoosh', { gain: 0.5 }); }

  // 4 · an email that looks just like your bank
  { const st = cut(3), bk = Wd('bank', 3) - st;
    add({ id: 'S04', at: st, note: 'phishing email card; sender circled on "bank"', draw(lt, d, t, blit) {
      youShoulder(lt + 2, 6, 'inbox'); render(VR.scene, V3(0, 1, 3), BLUR); blit();
      const k = eob(clamp(lt / 0.5)); K.emailCard(540, lerp(1150, 860, eo(clamp(lt / 0.5))), lerp(0.85, 1.05, k), -0.02);
      if (lt > bk) K.redCircle(455, 732, 300, 70, seg(lt, bk, bk + 0.5));
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + bk, 'slide', { dur: 0.5, gain: 0.4 }); }

  // 5 · a link, a login page: the button gets clicked, the sign-in page arrives, dots type in
  { const st = cut(4), lk = Wd('link', 4) - st, pg = Wd('page', 4) - st;
    add({ id: 'S05', at: st, note: 'VERIFY NOW pressed on "link", login page slides in on "page", typing', draw(lt, d, t, blit) {
      youShoulder(lt + 3, 6, 'login', { n: Math.floor(clamp((lt - pg) / 1.2) * 10) }); render(VR.scene, V3(0, 1, 3), BLUR); blit();
      if (lt < pg + 0.3) { ctx.save(); ctx.globalAlpha = 1 - seg(lt, pg, pg + 0.3); K.emailCard(540, 860, 1.05, -0.02); const c = seg(lt, lk, lk + 0.25); if (c > 0) { rr(340, 1020, 400, 130, 16); ctx.strokeStyle = '#EAE3D2'; ctx.lineWidth = 8 * (1 - c * 0.5); ctx.stroke(); } ctx.restore(); }
      if (lt > pg) { const k = eo(seg(lt, pg, pg + 0.45)); K.loginCard(540, lerp(1400, 860, k), 1.0, Math.floor(clamp((lt - pg - 0.3) / 1.0) * 10)); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + lk, 'pop', { gain: 0.45 }); cue(st + pg, 'whoosh', { gain: 0.4 });
    for (let k = 0; k < 10; k++) cue(st + pg + 0.3 + k * 0.1, 'tock', { gain: 0.14 }); }

  // 6 · but the page is fake: FAKE stamp
  { const st = cut(5), fk = Wd('fake', 5) - st;
    add({ id: 'S06', at: st, note: 'login card, FAKE stamp slams on "fake"', draw(lt, d, t, blit) {
      youShoulder(lt + 4, 6, 'login', { n: 10 }); render(VR.scene, V3(0, 1, 3), BLUR); blit();
      K.loginCard(540, 860, lerp(1.0, 1.04, clamp(lt / d)), 10, { click: seg(lt, 0.1, 0.4) });
      K.stamp(560, 820, 'FAKE', seg(lt, fk - 0.05, fk + 0.2), -0.2, 170);
    } });
    cue(st + 0.1, 'pop', { gain: 0.4 }); cue(st + fk, 'slam'); }

  // 7 · every letter goes straight to them: the hacker's screen fills with your password
  { const st = cut(6), lt0 = Wd('letter', 6) - st, th = Wd('them', 6) - st;
    add({ id: 'S07', at: st, note: 'over the hacker\'s shoulder: your password types onto his screen in red', draw(lt, d, t, blit) {
      seat(hacker, lt); screen(HR.screen, 'loot', lt, { p: seg(lt, lt0, th + 0.2) });
      cam.position.copy(lerpV(V3(0.45, 1.5, 0.75), V3(0.35, 1.45, 0.45), eio(clamp(lt / d)))); cam.lookAt(-0.05, 1.12, -1.5);
      render(HR.scene, V3(0, 1.17, -1.47), { fov: 52 }); blit();
    } });
    cue(st, 'whoosh', { gain: 0.5 }); for (let k = 0; k < PW.length; k++) cue(st + lt0 + k * (th + 0.2 - lt0) / PW.length, 'tock', { gain: 0.22 }); }

  // 8 · same password everywhere: the card copies itself into a stack
  { const st = cut(7), ev = Wd('everywhere', 7) - st;
    add({ id: 'S08', at: st, note: 'password card; fans into 5 copies on "everywhere"', draw(lt, d, t, blit) {
      hackerWide(lt + 5, 8, 'loot'); render(HR.scene, V3(0, 1, 3), BLUR); blit();
      const k = eo(seg(lt, ev, ev + 0.6));
      for (let i = 4; i >= 0; i--) { const a = (i - 2) * 0.16 * k, dy = Math.abs(i - 2) * 40 * k; K.pwCard(540 + (i - 2) * 150 * k, 880 + dy, 1.05, PW, a + (i === 2 ? -0.03 : 0), i === 2 ? clamp(lt / 0.8) : 1); if (i !== 2 && k < 0.02) break; }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + ev, 'slide', { dur: 0.6, gain: 0.45 }); }

  // 9 · bots try it on hundreds of sites: the case wall, ACCESS stamps one by one
  { const st = cut(8), en = Le(8) - st;
    const spots = [[-1.0, 0.98], [0.9, 1.18], [-1.1, -1.62], [1.0, -1.42]];
    add({ id: 'S09', at: st, note: 'case wall: your password in the middle, strings to sites, ACCESS stamps land', draw(lt, d, t, blit) {
      cam.position.copy(lerpV(V3(0.4, 0.2, 10.8), V3(0.15, 0.1, 8.8), eio(clamp(lt / d)))); cam.lookAt(0, -0.2, 0); render(CW.scene, V3(0, 0, 0), { bloom: 0.4 }); blit();
      spots.forEach(([x, y], i) => { const at = 0.5 + i * (en - 0.8) / 4; const [sx, sy] = toScreen(V3(x, y + 0.28, 0)); K.stamp(sx, sy, 'ACCESS', seg(lt, at, at + 0.2), (i % 2 ? 0.15 : -0.15), 66); });
    } });
    cue(st, 'whoosh', { gain: 0.5 }); for (let i = 0; i < 4; i++) cue(st + 0.5 + i * (en - 0.8) / 4, 'thud', { gain: 0.35 }); }

  // 10 · just numbers: 123456 types on
  { const st = cut(9), on = Wd('one', 9) - st, six = Wd('six', 9, 'e') - st;
    add({ id: 'S10', at: st, note: 'password box: 1 2 3 4 5 6 types on as it is said', draw(lt, d, t, blit) {
      hackerWide(lt + 2, 8); render(HR.scene, V3(0, 1, 3), BLUR); blit();
      const n = Math.floor(clamp((lt - on) / Math.max(0.3, six - on)) * 6 + 0.001);
      K.pwField(540, 860, 1.1, lt > on ? Math.max(1, n) : 0, { text: '123456', cursor: true, t: lt });
    } });
    cue(st, 'whoosh', { gain: 0.5 }); for (let k = 0; k < 6; k++) cue(st + on + k * (six - on) / 6, 'tock', { gain: 0.3 }); }

  // 11 · cracked instantly
  { const st = cut(10), cr = Wd('cracked', 10) - st;
    add({ id: 'S11', at: st, note: 'CRACKED stamp on the 123456 box, then the time: 0.00 s', draw(lt, d, t, blit) {
      hackerWide(lt + 4, 8); render(HR.scene, V3(0, 1, 3), BLUR); blit();
      K.pwField(540, 860, 1.1, 6, { text: '123456' });
      K.stamp(560, 870, 'CRACKED', seg(lt, cr - 0.05, cr + 0.2), -0.16, 120);
      const k = seg(lt, cr + 0.5, cr + 0.9); if (k > 0) K.dateStamp('0.00 SEC', '', k, 300, 1180);
    } });
    cue(st + cr, 'slam'); cue(st + cr + 0.5, 'tock', { gain: 0.4 }); }

  // 12 · turn on two-factor login: a code on your phone
  { const st = cut(11), tf = Wd('two', 11) - st;
    add({ id: 'S12', at: st, note: 'phone rises in front of your desk; sign-in code appears on "two-factor"', draw(lt, d, t, blit) {
      youShoulder(lt + 1, 6, 'login', { n: 10 }); render(VR.scene, V3(0, 1, 3), BLUR); blit();
      K.phone(540, lerp(1500, 860, eo(clamp(lt / 0.5))), 1.15, '482 913', seg(lt, tf, tf + 0.3));
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + tf, 'pop', { gain: 0.45 }); }

  // 13 · it blocks 99.9%: the hacker hits a locked door, the lights die
  { const st = cut(12), bl = Wd('blocks', 12) - st, nn = Wd('ninety', 12) - st;
    add({ id: 'S13', at: st, note: 'hacker walks to the end door; on "blocks" he stops, lights cut, DENIED; 99.9% types', draw(lt, d, t, blit) {
      const stop = clamp(lt / bl); walker.group.rotation.set(0, Math.PI, 0); walker.group.position.set(0, 0, lerp(-12.5, -17.6, eo(stop)));
      if (lt < bl) walker.walk(lt * 5.2, 0.8); else walker.pose({ head: [-6, 0, 0], shL: [4, 0, 6], shR: [4, 0, 6] });
      const off = lt > bl ? 1 : 0; CO.lights[0].intensity = 22 * (1 - off); CO.lights[1].intensity = off ? 0 : 9;
      cam.position.copy(lerpV(V3(0.25, 1.6, -10.2), V3(0.18, 1.57, -11.6), eio(clamp(lt / d)))); cam.lookAt(0, 1.1, -18.5);
      render(CO.scene, walker.group.position.clone().add(V3(0, 1.1, 0)), { fov: 40 }); blit();
      K.stamp(540, 600, 'DENIED', seg(lt, bl, bl + 0.22), -0.12, 90);
      const k = seg(lt, nn, nn + 1.0); if (k > 0) { K.dateStamp('99.9%', 'AUTOMATED ATTACKS', k, 80, 330); ctx.font = '700 34px FreeMono'; ctx.fillStyle = 'rgba(234,227,210,0.8)'; ctx.textAlign = 'left'; ctx.fillText('SOURCE: MICROSOFT', 84, 465); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + bl, 'slam'); cue(st + nn, 'tock', { gain: 0.4 }); }

  // 14 · which password did you just think of? (push in on you, the empty box blinking)
  { const st = cut(13), end = Le(13) - st;
    add({ id: 'S14', at: st, note: 'slow push-in over your shoulder to the blinking password box; handle types on', draw(lt, d, t, blit) {
      seat(you, 0); screen(VR.screen, 'pw', lt, { n: 0 });
      cam.position.copy(lerpV(V3(0.6, 1.5, 0.6), V3(0.3, 1.36, -0.15), eio(clamp(lt / d)))); cam.lookAt(-0.05, 1.15, -1.5);
      render(VR.scene, V3(0, 1.17, -1.47), { fov: 44, bloomThreshold: 0.8 }); blit();
      const k = seg(lt, end + 0.1, end + 1.0); if (k > 0) { ctx.font = '700 48px FreeMono'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#EAE3D2'; ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 14; const s = '@SecureWithVikash'; ctx.fillText(s.slice(0, Math.ceil(s.length * k)), 540, 1380); ctx.shadowBlur = 0; }
    } });
    cue(st, 'slide', { dur: 2, gain: 0.35 }); }

  return { shots: S, cues: CUES };
}
