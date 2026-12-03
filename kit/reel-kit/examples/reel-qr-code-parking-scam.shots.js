// THE PARKING QR CODE SCAM ("quishing") : the shot list (Night File 3D).
// Red = the scammer. You = dark witness. 4:5-safe: key content between y 230 and 1520.
import * as THREE from 'three';
import { ctx, setCtx, W, H, clamp, lerp, seg, eo, eio, eob, rr } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets3d.js';
import * as K from './core/kit.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z), lerpV = (a, b, k) => a.clone().lerp(b, k);
const NIGHT = { exposure: 1.25, bloom: 0.85, bloomThreshold: 0.55, vignette: 0.6, grain: 0.05, warm: 0 };
const M = K.monoText;

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.1);
  const cam = camera(34);
  const CP = SETS.carPark(), HR = SETS.deskRoom({ glow: '#A9C8FF' });
  { const up = CP.update.bind(CP); CP.update = (t, o = {}) => up(t, { ...o, hideMain: true }); } CP.update(0, {});
  // a 3D pay machine under the streetlight, its face is a live canvas drawn with K.payMachine
  const face = document.createElement('canvas'); face.width = 512; face.height = 940; const fg = face.getContext('2d'); const ftex = new THREE.CanvasTexture(face); ftex.colorSpace = THREE.SRGBColorSpace;
  const drawFace = (o) => { const prev = ctx; setCtx(fg); fg.setTransform(1, 0, 0, 1, 0, 0); fg.fillStyle = '#2E3850'; fg.fillRect(0, 0, 512, 940); K.payMachine(256, 470, 1.08, o); setCtx(prev); ftex.needsUpdate = true; };
  const mach = new THREE.Group(); const bodyM = new THREE.MeshStandardMaterial({ color: '#2E3850', roughness: 0.5, metalness: 0.3 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.6, 0.36), bodyM); body.position.y = 0.8; body.castShadow = true; mach.add(body);
  const fp = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.88), new THREE.MeshStandardMaterial({ map: ftex, roughness: 0.6, emissive: '#ffffff', emissiveMap: ftex, emissiveIntensity: 0.25 })); fp.position.set(0, 1.0, 0.181); mach.add(fp);
  mach.position.set(-0.35, 0, -1.7); mach.rotation.y = 0.15; CP.scene.add(mach); drawFace({});

  const person = (kind) => { const h = new Human({ face: false }); h.setAllMaterial(kind === 'subject' ? SETS.subjectMat() : SETS.witnessMat()); return h; };
  const hacker = person('subject'), scammer = person('subject'), driver = person('witness');
  HR.scene.add(hacker.group); CP.scene.add(scammer.group, driver.group);
  hacker.group.position.set(0, 0, -0.32); hacker.group.rotation.set(0, Math.PI, 0); hacker.hips.position.y = 0.66;
  hacker.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, spine: [8, 0, 0], head: [6, 0, 0], shL: [34, 0, 12], shR: [34, 0, 12], elL: 78, elR: 78 });

  const render = (scene, focusP, extra = {}) => { const fov = extra.fov || 34; if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } E.render(scene, cam, { ...NIGHT, focus: cam.position.distanceTo(focusP), aperture: 0.0012, ...extra }); };
  const BLUR = { aperture: 0.012, maxblur: 0.016, exposure: 0.8 };
  const BIG = (txt, y, size, col = K.P.cream) => { ctx.save(); ctx.font = `700 ${size}px FreeMono`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(0,0,0,0.95)'; ctx.shadowBlur = 24; ctx.fillStyle = col; ctx.fillText(txt, 540, y); ctx.restore(); };
  const band = (y0, h, a = 0.75) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#06070A'; ctx.fillRect(0, y0, W, h); ctx.restore(); };
  const hide = () => { scammer.group.visible = driver.group.visible = false; };
  const parkBlur = () => { hide(); CP.update(0, {}); cam.position.set(2.6, 1.8, 2.4); cam.lookAt(-0.2, 0.8, -2); render(CP.scene, V3(0, 1, 8), BLUR); };
  const roomBlur = () => { cam.position.set(1.9, 1.55, 1.2); cam.lookAt(-0.1, 0.95, -0.85); render(HR.scene, V3(0, 1, 5), BLUR); };
  const paySite = (w, h, n, fake) => { ctx.fillStyle = '#EAE3D2'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#2B3343'; ctx.fillRect(0, 0, w, 120); M('Pay for parking', w / 2, 85, 30, '#EAE3D2', 'center');
    M('1 hour  £2.00', w / 2, 190, 34, K.P.ink, 'center'); M('CARD NUMBER', 30, 270, 22, '#6A6458'); rr(30, 290, w - 60, 70, 8); ctx.fillStyle = '#FFFDF6'; ctx.fill(); ctx.strokeStyle = K.P.steel; ctx.lineWidth = 3; ctx.stroke();
    M('•'.repeat(n), 50, 326, 30, K.P.ink); M('EXPIRY   CVV', 30, 400, 22, '#6A6458'); rr(30, 420, w - 60, 70, 8); ctx.fillStyle = '#FFFDF6'; ctx.fill(); ctx.stroke(); M(n > 12 ? '•• / ••   •••' : '', 50, 456, 30, K.P.ink);
    rr(30, 540, w - 60, 80, 14); ctx.fillStyle = '#2B3343'; ctx.fill(); M('PAY £2.00', w / 2, 582, 32, '#EAE3D2', 'center'); };

  // 1 · you park; a QR code on the pay machine. Crane in to the machine face
  add({ id: 'S01', at: 0, note: 'night car park; camera glides to the pay machine and its SCAN TO PAY code', draw(lt, d, t, blit) {
    hide(); CP.update(t, {}); drawFace({});
    const k = eio(clamp(lt / d)); cam.position.copy(lerpV(V3(3.4, 2.6, 3.6), V3(0.1, 1.35, -0.35), k)); cam.lookAt(lerpV(V3(-0.4, 0.8, -2.5), V3(-0.35, 1.05, -1.7), k));
    render(CP.scene, V3(-0.35, 1.0, -1.7), { fov: 40 }); blit();
  } });
  cue(0.1, 'slide', { dur: 3, gain: 0.3 });

  // 2 · scan it, pay, done: phone camera on the code, then PAID
  { const st = cut(1), dn = Wd('done', 1) - st;
    add({ id: 'S02', at: st, note: 'phone viewfinder frames the QR; PAID ✓ on "done"', draw(lt, d, t, blit) {
      parkBlur(); blit();
      K.phoneWith(540, lerp(1150, 880, eo(clamp(lt / 0.4))), 1.05, -0.04, (w, h) => {
        if (lt < dn - 0.05) { ctx.fillStyle = '#0B1020'; ctx.fillRect(0, 0, w, h); K.qrPattern(w / 2, 330, 190, 7, '#EAE3D2', '#0B1020'); ctx.strokeStyle = '#EAE3D2'; ctx.lineWidth = 6; for (const [cx, cy, sx, sy] of [[60, 200, 1, 1], [280, 200, -1, 1], [60, 460, 1, -1], [280, 460, -1, -1]]) { ctx.beginPath(); ctx.moveTo(cx, cy + 40 * sy); ctx.lineTo(cx, cy); ctx.lineTo(cx + 40 * sx, cy); ctx.stroke(); } M('Scanning...', w / 2, 560, 28, '#EAE3D2', 'center'); }
        else { ctx.fillStyle = '#EAE3D2'; ctx.fillRect(0, 0, w, h); ctx.beginPath(); ctx.arc(w / 2, 280, 80, 0, Math.PI * 2); ctx.fillStyle = '#2B3343'; ctx.fill(); ctx.strokeStyle = '#EAE3D2'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(w / 2 - 36, 282); ctx.lineTo(w / 2 - 8, 310); ctx.lineTo(w / 2 + 40, 250); ctx.stroke(); M('PAID', w / 2, 420, 52, K.P.ink, 'center'); M('£2.00', w / 2, 480, 32, '#6A6458', 'center'); }
      });
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + dn, 'pop', { gain: 0.45 }); }

  // 3 · but that code might be a sticker: big machine insert, red circle around the code
  { const st = cut(2), sk = Wd('sticker', 2) - st;
    add({ id: 'S03', at: st, note: 'pay machine close-up; red circle around the QR on "sticker"', draw(lt, d, t, blit) {
      parkBlur(); blit(); K.payMachine(540, 860, 1.05, { fake: 1 });
      if (lt > sk - 0.1) K.redCircle(548, 776, 175, 175, seg(lt, sk - 0.1, sk + 0.4));
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + sk, 'slide', { dur: 0.4, gain: 0.4 }); }

  // 4 · stuck over the real one by a scammer: the red scammer at the machine, sticker slaps on
  { const st = cut(3), sc = Wd('scammer', 3) - st;
    add({ id: 'S04', at: st, note: 'the scammer (red) at the machine, arm up, the sticker slaps on', draw(lt, d, t, blit) {
      driver.group.visible = false; scammer.group.visible = true; CP.update(t, {});
      scammer.group.position.set(-0.3, 0, -1.05); scammer.group.rotation.set(0, Math.PI + 0.15, 0); const reach = eio(seg(lt, 0.1, 0.7));
      scammer.pose({ head: [6, 0, 0], shR: [lerp(10, 80, reach), 0, 10], elR: lerp(10, 25, reach), shL: [6, 0, 6] });
      drawFace({ fake: seg(lt, 0.6, 0.9) });
      cam.position.copy(lerpV(V3(2.3, 1.45, 1.2), V3(2.0, 1.4, 0.85), eio(clamp(lt / d)))); cam.lookAt(-0.3, 1.0, -1.5);
      render(CP.scene, V3(-0.3, 1.0, -1.3), { fov: 44 }); blit();
      const k = seg(lt, sc - 0.1, sc + 0.2); K.stamp(540, 380, 'FAKE STICKER', k, -0.08, 70);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.75, 'thud', { gain: 0.5 }); cue(st + sc, 'slam', { gain: 0.6 }); }

  // 5 · it opens a fake payment page: phone with the page, FAKE stamp
  { const st = cut(4), fk = Wd('fake', 4) - st;
    add({ id: 'S05', at: st, note: 'phone shows "Pay for parking" form; FAKE stamp on "fake"', draw(lt, d, t, blit) {
      parkBlur(); blit();
      K.phoneWith(540, lerp(1150, 880, eo(clamp(lt / 0.4))), 1.05, 0.03, (w, h) => paySite(w, h, 0));
      K.stamp(560, 820, 'FAKE', seg(lt, fk - 0.05, fk + 0.2), -0.18, 120);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + fk, 'slam'); }

  // 6 · your card details go straight to the scammer: typing, then the hacker's screen
  { const st = cut(5), sg = Wd('straight', 5) - st;
    add({ id: 'S06', at: st, note: 'card number types into the fake form; on "straight" cut to the hacker reading CARD DETAILS', draw(lt, d, t, blit) {
      if (lt < sg) { parkBlur(); blit(); K.phoneWith(540, 880, 1.05, 0.03, (w, h) => paySite(w, h, Math.floor(clamp(lt / sg) * 16))); }
      else {
        const g = HR.screen.g; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#0B1020'; g.fillRect(0, 0, 1024, 640); g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillStyle = '#EAE3D2'; g.font = '700 54px FreeMono'; g.fillText('NEW CARD', 512, 150); g.fillStyle = '#E4322B'; g.font = '700 70px FreeMono'; g.fillText('•••• •••• •••• ••••', 512, 300); g.fillStyle = '#7F8BA6'; g.font = '700 44px FreeMono'; g.fillText('exp ••/••   cvv •••', 512, 430); HR.screen.tex.needsUpdate = true;
        cam.position.copy(lerpV(V3(0.45, 1.5, 0.75), V3(0.35, 1.45, 0.45), eio(seg(lt, sg, d)))); cam.lookAt(-0.05, 1.12, -1.5); render(HR.scene, V3(0, 1.17, -1.47), { fov: 52 }); blit();
      }
    } });
    for (let k = 0; k < 12; k++) cue(st + 0.1 + k * (sg - 0.2) / 12, 'tock', { gain: 0.14 }); cue(st + sg, 'whoosh', { gain: 0.5 }); }

  // 7 · it's called quishing
  { const st = cut(6), qs = Wd('quishing', 6) - st;
    add({ id: 'S07', at: st, note: 'QUISHING types on; = QR + PHISHING', draw(lt, d, t, blit) {
      roomBlur(); blit(); band(700, 360, 0.7);
      const k = clamp((lt - qs + 0.1) / 0.5), wd = 'QUISHING'; BIG(wd.slice(0, Math.ceil(wd.length * k)), 840, 130); if (k >= 1) BIG('QR CODE + PHISHING', 970, 50, K.P.red);
    } });
    cue(st + qs, 'tock', { gain: 0.4 }); }

  // 8 · £3.5 million lost in a year (Action Fraud)
  { const st = cut(7), al = Wd('almost', 7) - st, yr = Wd('year', 7) - st;
    add({ id: 'S08', at: st, note: '£3,500,000 counts up; LOST TO QR CODE SCAMS IN A YEAR; source line', draw(lt, d, t, blit) {
      roomBlur(); blit(); band(680, 440, 0.72);
      const k = eo(seg(lt, al, al + 1.6)); const v = Math.round(3500000 * k); BIG('£' + v.toLocaleString('en-GB'), 820, 104);
      if (lt > al + 0.8) { BIG('LOST TO QR CODE SCAMS', 940, 46, K.P.red); }
      if (lt > yr - 0.2) BIG('IN ONE YEAR', 1010, 46, K.P.red);
      if (lt > al + 0.8) { ctx.save(); ctx.globalAlpha = 0.85; BIG('SOURCE: ACTION FRAUD (APR 2024 - APR 2025)', 1080, 26); ctx.restore(); }
    } });
    for (let k = 0; k < 10; k++) cue(st + al + k * 0.16, 'tock', { gain: 0.18 }); }

  // 9 · car parks are where it happens most: high view of the car park
  { const st = cut(8), mo = Wd('most', 8) - st;
    add({ id: 'S09', at: st, note: 'high view over the car park; on "most" CAR PARKS = #1 PLACE', draw(lt, d, t, blit) {
      hide(); CP.update(t, {}); drawFace({ fake: 1 });
      cam.position.copy(lerpV(V3(0.5, 8.5, 5.0), V3(0.3, 9.5, 3.6), eio(clamp(lt / d)))); cam.lookAt(0, 0, -4.5); render(CP.scene, V3(0, 0, -4.5), { fov: 46, aperture: 0.0008 }); blit();
      const k = seg(lt, mo - 0.3, mo + 0.2); if (k > 0) { band(250, 210, 0.65 * k); ctx.save(); ctx.globalAlpha = k; BIG('#1 PLACE', 330, 110); BIG('FOR QR CODE SCAMS', 420, 46, K.P.red); ctx.restore(); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + mo, 'thud', { gain: 0.5 }); }

  // 10 · before you scan, touch the code: you at the machine, hand up to the code
  { const st = cut(9), tc = Wd('touch', 9) - st;
    add({ id: 'S10', at: st, note: 'you (dark) at the machine reaching to touch the code; TOUCH IT FIRST', draw(lt, d, t, blit) {
      scammer.group.visible = false; driver.group.visible = true; CP.update(t, {}); drawFace({ fake: 1 });
      driver.group.position.set(-0.3, 0, -1.05); driver.group.rotation.set(0, Math.PI + 0.15, 0); const reach = eio(seg(lt, tc - 0.3, tc + 0.4));
      driver.pose({ head: [10, 0, 0], shR: [lerp(10, 75, reach), 0, 10], elR: lerp(10, 20, reach), shL: [6, 0, 6] });
      cam.position.copy(lerpV(V3(1.4, 1.3, 0.4), V3(1.15, 1.25, 0.05), eio(clamp(lt / d)))); cam.lookAt(-0.3, 1.0, -1.5); render(CP.scene, V3(-0.3, 1.0, -1.3), { fov: 44 }); blit();
      const k = seg(lt, tc, tc + 0.3); if (k > 0) { band(250, 170, 0.65 * k); ctx.save(); ctx.globalAlpha = k; BIG('TOUCH IT FIRST', 335, 64); ctx.restore(); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); }

  // 11 · a sticker you can peel off: the fake peels away revealing the real code; DON'T USE IT
  { const st = cut(10), pl = Wd('peel', 10) - st, dn = Wd("don't", 10) - st;
    add({ id: 'S11', at: st, note: 'machine close-up; sticker peels on "peel"; DON\'T USE IT stamp on "don\'t"', draw(lt, d, t, blit) {
      parkBlur(); blit(); K.payMachine(540, 860, 1.05, { fake: 1, peel: seg(lt, pl - 0.1, pl + 0.6) });
      K.stamp(540, 1260, "DON'T USE IT", seg(lt, dn - 0.05, dn + 0.2), -0.06, 80);
    } });
    cue(st + pl, 'slide', { dur: 0.6, gain: 0.5 }); cue(st + dn, 'slam'); }

  // 12 · pay with the official app, or at the machine: phone with the official app, card slot highlighted
  { const st = cut(11), ap = Wd('official', 11) - st, mc = Wd('machine', 11) - st;
    add({ id: 'S12', at: st, note: 'phone: OFFICIAL PARKING APP ✓; then the machine with the CARD/COINS slots circled', draw(lt, d, t, blit) {
      parkBlur(); blit();
      if (lt < mc - 0.15) K.phoneWith(540, lerp(1150, 880, eo(clamp(lt / 0.4))), 1.05, -0.03, (w, h) => { ctx.fillStyle = '#EAE3D2'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#2B3343'; ctx.fillRect(0, 0, w, 120); M('Parking app', w / 2, 85, 30, '#EAE3D2', 'center');
        ctx.beginPath(); ctx.arc(w / 2, 280, 80, 0, Math.PI * 2); ctx.fillStyle = '#2B3343'; ctx.fill(); ctx.strokeStyle = '#EAE3D2'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(w / 2 - 36, 282); ctx.lineTo(w / 2 - 8, 310); ctx.lineTo(w / 2 + 40, 250); ctx.stroke();
        M('Downloaded from', w / 2, 420, 26, '#6A6458', 'center'); M('the official store', w / 2, 460, 26, '#6A6458', 'center'); M('or the council\'s site', w / 2, 500, 26, '#6A6458', 'center'); });
      else { K.payMachine(540, 860, 1.05, { fake: 0 }); K.redCircle(540, 1035, 230, 70, seg(lt, mc - 0.1, mc + 0.4)); }
      const k = seg(lt, ap - 0.1, ap + 0.3); if (k > 0 && lt < mc - 0.15) { band(250, 170, 0.65 * k); ctx.save(); ctx.globalAlpha = k; BIG('OFFICIAL APP', 335, 64); ctx.restore(); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + mc - 0.15, 'whoosh', { gain: 0.4 }); }

  // 13 · seen one? comment below
  { const st = cut(12), sn = Wd('seen', 12) - st, cm = Wd('comment', 12) - st;
    add({ id: 'S13', at: st, note: 'comment box; replies pop in', draw(lt, d, t, blit) {
      parkBlur(); blit();
      const posted = [['@jade.w', 'yes, in Derby', eob(seg(lt, sn, sn + 0.3))], ['@tom_b', 'not yet', eob(seg(lt, cm - 0.4, cm - 0.1))], ['@priya.d', 'checking now', eob(seg(lt, cm + 0.3, cm + 0.6))]].filter((p) => p[2] > 0);
      K.commentCard(540, lerp(1100, 860, eo(clamp(lt / 0.45))), 1.0, '', posted);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + sn, 'pop', { gain: 0.45 }); cue(st + cm, 'pop', { gain: 0.45 }); }

  // 14 · follow for more
  { const st = cut(13), en = Le(13) - st;
    add({ id: 'S14', at: st, note: 'follow card; FOLLOW flips to FOLLOWING', draw(lt, d, t, blit) {
      parkBlur(); blit(); K.followCard(540, lerp(1100, 860, eo(clamp(lt / 0.4))), 1.05, clamp((lt - 0.1) / 0.6), seg(lt, en + 0.2, en + 0.35));
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + en + 0.3, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
