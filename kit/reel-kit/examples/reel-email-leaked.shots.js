// YOUR EMAIL HAS PROBABLY ALREADY BEEN LEAKED : the shot list (Night File 3D).
// Red = the hacker (glows solid red). You = a dark witness silhouette. One light per scene.
// 4:5-safe layout: everything important sits between y 230 and 1520 (the 4:5 version is a crop at y 200..1550).
import * as THREE from 'three';
import { ctx, setCtx, W, H, clamp, lerp, seg, eo, eio, eob, rr } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets3d.js';
import * as K from './core/kit.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z), lerpV = (a, b, k) => a.clone().lerp(b, k);
const NIGHT = { exposure: 1.25, bloom: 0.85, bloomThreshold: 0.55, vignette: 0.6, grain: 0.05, warm: 0 };
const EMAIL = 'you@mail.com';

// ---------- monitor content (1024x640) ----------
function screen(scr, mode, lt, o = {}) {
  const g = scr.g; g.setTransform(1, 0, 0, 1, 0, 0); g.textAlign = 'left'; const M = (s) => `700 ${s}px FreeMono`;
  if (mode === 'inbox') {
    g.fillStyle = '#EAE3D2'; g.fillRect(0, 0, 1024, 640); g.fillStyle = '#2B3343'; g.fillRect(0, 0, 1024, 90); g.font = M(40); g.textBaseline = 'middle'; g.fillStyle = '#EAE3D2'; g.fillText('INBOX', 40, 45);
    ['Mum         Sunday?', 'Store       Your order', 'Work        Rota', 'Gym         Class moved'].forEach((r, i) => { g.fillStyle = '#06070A'; g.font = M(40); g.fillText(r, 40, 160 + i * 130); });
  } else if (mode === 'market') {
    g.fillStyle = '#0B1020'; g.fillRect(0, 0, 1024, 640); g.textBaseline = 'top'; g.fillStyle = '#EAE3D2'; g.font = M(54); g.fillText('LOGINS FOR SALE', 50, 40);
    for (let i = 0; i < 6; i++) { const k = clamp((o.p ?? 1) * 6 - i); if (k <= 0) continue; g.globalAlpha = k; g.fillStyle = i % 2 ? '#7F8BA6' : '#EAE3D2'; g.font = M(38); g.fillText(['combo_list_01.txt   BUY', 'mail_dump_2025      SELL', 'fresh_logins.zip    SWAP', 'shop_breach.csv     BUY', 'stealer_logs_06     SELL', 'bank_logins.txt     SWAP'][i], 50, 150 + i * 72); g.globalAlpha = 1; }
  } else if (mode === 'check') {
    g.fillStyle = '#EAE3D2'; g.fillRect(0, 0, 1024, 640); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#06070A'; g.font = M(56); g.fillText('Have I Been Pwned?', 512, 140);
    g.fillStyle = '#FFFDF6'; g.fillRect(132, 250, 760, 110); g.strokeStyle = '#5B6577'; g.lineWidth = 6; g.strokeRect(132, 250, 760, 110);
    g.textAlign = 'left'; g.fillStyle = '#06070A'; g.font = M(60); const tx = EMAIL.slice(0, o.n ?? 0); g.fillText(tx, 170, 307);
    if (o.pwned) { g.fillStyle = '#8E1D1A'; g.fillRect(0, 430, 1024, 210); g.fillStyle = '#EAE3D2'; g.textAlign = 'center'; g.font = M(70); g.fillText('Oh no, pwned!', 512, 535); }
  }
  scr.tex.needsUpdate = true;
}

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.1);
  const cam = camera(34);
  const toScreen = (v) => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; };

  const HR = SETS.deskRoom({ glow: '#A9C8FF' });
  const VR = SETS.deskRoom({ glow: '#D6E2FF', wall: '#2E3546', window: true, screenDim: 0.32 });
  const SR = SETS.serverRoom();
  const SITES = ['SHOP', 'GAMES', 'YOUR EMAIL', 'FORUM', 'FITNESS APP'];
  const CW = SETS.caseWall(SITES.map((name) => { const c = document.createElement('canvas'); c.width = 360; c.height = 420; const g = c.getContext('2d'), prev = ctx; setCtx(g);
    g.fillStyle = '#D8CFBA'; g.fillRect(0, 0, 360, 420); g.fillStyle = '#1B212D'; g.fillRect(30, 30, 300, 280); g.textAlign = 'center'; g.textBaseline = 'middle';
    if (name === 'YOUR EMAIL') { g.fillStyle = '#E4322B'; g.font = '700 40px FreeMono'; g.fillText(EMAIL, 180, 170); }
    else { g.fillStyle = '#EAE3D2'; g.font = '700 40px FreeMono'; g.fillText('BREACHED', 180, 150); g.fillStyle = '#7F8BA6'; g.font = '700 30px FreeMono'; g.fillText('20XX', 180, 210); }
    g.fillStyle = '#06070A'; g.font = `700 ${name.length > 8 ? 36 : 46}px FreeMono`; g.fillText(name, 180, 362); setCtx(prev); return c; }));

  const person = (kind) => { const h = new Human({ face: false }); h.setAllMaterial(kind === 'subject' ? SETS.subjectMat() : SETS.witnessMat()); return h; };
  const hacker = person('subject'), you = person('witness'), thief = person('subject');
  HR.scene.add(hacker.group); VR.scene.add(you.group); SR.scene.add(thief.group);
  const seat = (h, type = 0) => { h.group.position.set(0, 0, -0.32); h.group.rotation.set(0, Math.PI, 0); h.hips.position.y = 0.66;
    const tp = Math.sin(type * 22) * 4; h.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, spine: [8, 0, 0], head: [6, 0, 0], shL: [34 + tp, 0, 12], shR: [34 - tp, 0, 12], elL: 78, elR: 78 }); };
  seat(hacker); seat(you);

  const render = (scene, focusP, extra = {}) => { const fov = extra.fov || 34; if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } E.render(scene, cam, { ...NIGHT, focus: cam.position.distanceTo(focusP), aperture: 0.0012, ...extra }); };
  const BLUR = { aperture: 0.012, maxblur: 0.016, exposure: 0.8 };
  const youWide = (lt, d, mode, o = {}) => { seat(you, lt); screen(VR.screen, mode, lt, o); cam.position.copy(lerpV(V3(1.6, 1.7, 1.6), V3(1.15, 1.6, 1.05), eio(clamp(lt / d)))); cam.lookAt(-0.1, 1.0, -1.0); };
  const youShoulder = (lt, d, mode, o = {}) => { seat(you, lt); screen(VR.screen, mode, lt, o); cam.position.copy(lerpV(V3(1.15, 1.65, 1.25), V3(0.8, 1.52, 0.7), eio(clamp(lt / d)))); cam.lookAt(-0.1, 1.05, -1.3); };
  const hackerWide = (lt, d, mode = 'market', o = {}) => { seat(hacker, lt); screen(HR.screen, mode, lt, o); cam.position.copy(lerpV(V3(2.5, 1.75, 1.9), V3(1.9, 1.55, 1.2), eio(clamp(lt / d)))); cam.lookAt(-0.1, 0.95, -0.85); };
  const BIG = (txt, y, size, col = K.P.cream) => { ctx.save(); ctx.font = `700 ${size}px FreeMono`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 20; ctx.fillStyle = col; ctx.fillText(txt, 540, y); ctx.restore(); };

  // 1 · your email has probably already been leaked
  { const lk = Wd('leaked', 0);
    add({ id: 'S01', at: 0, note: 'you at your desk (blurred); your email box slides up; LEAKED stamp on "leaked"', draw(lt, d, t, blit) {
      youWide(lt, 6, 'inbox'); render(VR.scene, V3(0, 1, 3), BLUR); blit();
      const k = eo(clamp(lt / 0.5)); K.pwField(540, lerp(1000, 820, k), lerp(0.85, 1.05, k), EMAIL.length, { label: 'EMAIL', text: EMAIL });
      K.stamp(580, 850, 'LEAKED', seg(lt, lk - 0.05, lk + 0.2), -0.16, 110);
    } });
    cue(0.05, 'whoosh', { gain: 0.5 }); cue(lk, 'slam'); }

  // 2 · and you don't even know it (you, calm, checking your normal inbox)
  { const st = cut(1);
    add({ id: 'S02', at: st, note: 'you (dark, red rim) at the laptop, normal inbox, slow drift', draw(lt, d, t, blit) {
      youShoulder(lt, d, 'inbox'); render(VR.scene, V3(0, 1.17, -0.6), { bloomThreshold: 0.8 }); blit();
    } });
    cue(st, 'slide', { dur: 1.2, gain: 0.3 }); }

  // 3 · every time a website gets hacked: server room, LEDs go red, a red figure in the aisle
  { const st = cut(2), hk = Wd('hacked', 2) - st;
    add({ id: 'S03', at: st, note: 'server room aisle; on "hacked" the LEDs turn red and the hacker appears', draw(lt, d, t, blit) {
      const r = seg(lt, hk, hk + 0.5); SR.update(t, { red: r, light: lt > hk ? 0.35 : 1 });
      thief.group.visible = lt > hk; thief.group.rotation.set(0, 0, 0); thief.group.position.set(0, 0, -8.5); thief.pose({ head: [4, 0, 0] });
      cam.position.copy(lerpV(V3(0.2, 1.6, 1.8), V3(0.1, 1.5, 0.4), eio(clamp(lt / d)))); cam.lookAt(0, 1.2, -9); render(SR.scene, V3(0, 1.1, -8.5), { fov: 44 }); blit();
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + hk, 'thud', { gain: 0.6 }); }

  // 4 · its list of emails and passwords ends up online: the dump sheet scrolls, your row in red
  { const st = cut(3), on = Wd('online', 3) - st;
    add({ id: 'S04', at: st, note: 'users_dump.txt rows type on; your row is red; ONLINE stamp', draw(lt, d, t, blit) {
      SR.update(t, { red: 1, light: 0.35 }); thief.group.visible = false; cam.position.set(0.1, 1.5, 0.4); cam.lookAt(0, 1.2, -9); render(SR.scene, V3(0, 1, 3), { ...BLUR, fov: 44 }); blit();
      K.dumpSheet(540, lerp(1050, 860, eo(clamp(lt / 0.45))), 0.98, clamp(lt / (on + 0.2)), 0, -0.02);
      K.stamp(600, 1120, 'ONLINE', seg(lt, on - 0.05, on + 0.2), -0.14, 100);
    } });
    cue(st, 'whoosh', { gain: 0.5 }); for (let k = 0; k < 8; k++) cue(st + 0.3 + k * on / 8, 'tock', { gain: 0.15 }); cue(st + on, 'slam', { gain: 0.8 }); }

  // 5 · where hackers buy, sell and swap them: the hacker's screen, a market list
  { const st = cut(4), by = Wd('buy', 4) - st, sw = Wd('swap', 4) - st;
    add({ id: 'S05', at: st, note: 'hacker (red) at his monitor: LOGINS FOR SALE list fills; BUY · SELL · SWAP types on', draw(lt, d, t, blit) {
      hackerWide(lt, d, 'market', { p: clamp(lt / (sw + 0.3)) }); render(HR.scene, V3(0, 1.1, -0.4)); blit();
      K.dateStamp('DARK WEB', 'BUY · SELL · SWAP', clamp((lt - by + 0.2) / (sw - by + 0.6)), 80, 330);
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + by, 'tock', { gain: 0.4 }); cue(st + Wd('sell', 4) - st, 'tock', { gain: 0.4 }); cue(st + sw, 'tock', { gain: 0.4 }); }

  // 6 · but one free website tracks these leaks: case wall, breached sites strung to your email
  { const st = cut(5);
    add({ id: 'S06', at: st, note: 'case wall: breached sites joined by red string to YOUR EMAIL', draw(lt, d, t, blit) {
      cam.position.copy(lerpV(V3(0.4, 0.2, 10.8), V3(0.15, 0.1, 8.8), eio(clamp(lt / d)))); cam.lookAt(0, -0.2, 0); render(CW.scene, V3(0, 0, 0), { bloom: 0.4 }); blit();
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.2, 'slide', { dur: 1.5, gain: 0.3 }); }

  // 7 · over fifteen billion hacked accounts: the number types on
  { const st = cut(6), ov = Wd('over', 6) - st;
    const spots = [[-1.0, 0.98], [0.9, 1.18], [-1.1, -1.62], [1.0, -1.42]];
    add({ id: 'S07', at: st, note: 'case wall darkens; 15,000,000,000+ types on with HACKED ACCOUNTS, source', draw(lt, d, t, blit) {
      cam.position.copy(lerpV(V3(0.15, 0.1, 8.8), V3(0.1, 0.05, 8.0), eio(clamp(lt / d)))); cam.lookAt(0, -0.2, 0); render(CW.scene, V3(0, 0, 0), { ...BLUR, bloom: 0.4 }); blit();
      spots.forEach(([x, y], i) => { const at = 0.1 + i * 0.25; const [sx, sy] = toScreen(V3(x, y + (y < 0 ? 0.62 : 0.28), 0)); K.stamp(sx, sy, 'BREACHED', seg(lt, at, at + 0.2), (i % 2 ? 0.15 : -0.15), 50); });
      const k = seg(lt, ov, ov + 1.1); if (k > 0) { ctx.save(); ctx.globalAlpha = 0.78 * clamp(k * 3); ctx.fillStyle = '#06070A'; ctx.fillRect(0, 730, W, 320); ctx.restore(); const s = '15,000,000,000+'; BIG(s.slice(0, Math.ceil(s.length * k)), 820, 92); if (k > 0.6) { BIG('HACKED ACCOUNTS', 930, 52, K.P.red); ctx.save(); ctx.globalAlpha = seg(k, 0.6, 1); BIG('SOURCE: HAVEIBEENPWNED.COM', 1010, 30, 'rgba(234,227,210,0.85)'); ctx.restore(); } }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 4; i++) cue(st + 0.1 + i * 0.25, 'thud', { gain: 0.3 }); for (let k = 0; k < 8; k++) cue(st + ov + k * 0.13, 'tock', { gain: 0.2 }); }

  // 8 · it's called Have I Been Pwned: over your shoulder, the site on your screen
  { const st = cut(7);
    add({ id: 'S08', at: st, note: 'over your shoulder, push-in: the breach-check site on your laptop', draw(lt, d, t, blit) {
      seat(you, 0); screen(VR.screen, 'check', lt, { n: 0 });
      cam.position.copy(lerpV(V3(0.6, 1.5, 0.6), V3(0.35, 1.4, 0.05), eio(clamp(lt / d)))); cam.lookAt(-0.05, 1.15, -1.5);
      render(VR.scene, V3(0, 1.17, -1.47), { fov: 44, bloomThreshold: 0.8 }); blit();
    } });
    cue(st, 'whoosh', { gain: 0.5 }); }

  // 9 · P, W, N, E, D: letters type on, one per spoken letter
  { const st = cut(8), Ls = ['P', 'W', 'N', 'E', 'D'].map((c) => Wd(c, 8) - st);
    add({ id: 'S09', at: st, note: 'big typed letters P-W-N-E-D on the beat of each letter', draw(lt, d, t, blit) {
      seat(you, 0); screen(VR.screen, 'check', lt, { n: 0 }); cam.position.set(0.35, 1.4, 0.05); cam.lookAt(-0.05, 1.15, -1.5); render(VR.scene, V3(0, 1, 3), { ...BLUR, fov: 44, bloomThreshold: 0.8 }); blit();
      const n = Ls.filter((x) => lt >= x - 0.03).length; BIG('PWNED'.slice(0, n).split('').join(' '), 860, 170, K.P.cream);
      if (n === 5) BIG('= "OWNED"', 1040, 54, K.P.red);
    } });
    Ls.forEach((x) => cue(st + x, 'tock', { gain: 0.45 })); }

  // 10 · type in your email: the search card, email types in
  { const st = cut(9), em = Wd('email', 9) - st;
    add({ id: 'S10', at: st, note: 'breach-check card, your email types into the box', draw(lt, d, t, blit) {
      const n = Math.floor(clamp((lt - 0.2) / Math.max(0.5, em + 0.2)) * EMAIL.length);
      youShoulder(lt + 3, 6, 'check', { n }); render(VR.scene, V3(0, 1, 3), BLUR); blit();
      K.searchCard(540, lerp(1050, 840, eo(clamp(lt / 0.4))), 1.0, n);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let k = 0; k < 12; k++) cue(st + 0.2 + k * (Wd('email', 9) - st + 0.2) / 12, 'tock', { gain: 0.13 }); }

  // 11 · if it says pwned: CHECK pressed, PWNED stamp
  { const st = cut(10), pw = Wd('pwned', 10) - st, br = Wd('breach', 10) - st;
    add({ id: 'S11', at: st, note: 'CHECK pressed; PWNED stamp slams on "pwned"; "found in breaches" on "breach"', draw(lt, d, t, blit) {
      youShoulder(lt + 4, 6, 'check', { n: 12, pwned: lt > pw }); render(VR.scene, V3(0, 1, 3), BLUR); blit();
      K.searchCard(540, 840, 1.0, 12, { press: seg(lt, 0.05, 0.3), result: seg(lt, br - 0.1, br + 0.3) });
      K.stamp(560, 760, 'PWNED', seg(lt, pw - 0.05, pw + 0.2), -0.18, 150);
    } });
    cue(st + 0.05, 'pop', { gain: 0.4 }); cue(st + pw, 'slam'); }

  // 12 · change that password on every site: old card struck out, new strong one
  { const st = cut(11), ch = Wd('change', 11) - st, ev = Wd('every', 11) - st;
    add({ id: 'S12', at: st, note: 'old password card gets struck through on "change"; a new long one slides in; copies fan out on "every"', draw(lt, d, t, blit) {
      youShoulder(lt + 2, 6, 'inbox'); render(VR.scene, V3(0, 1, 3), BLUR); blit();
      const out = seg(lt, ch + 0.2, ch + 0.6);
      ctx.save(); ctx.globalAlpha = 1 - seg(lt, ch + 0.9, ch + 1.3); const cy = lerp(840, 640, eo(out)), cs = 1.05 - out * 0.15; K.pwCard(540, cy, cs, 'Sunny2019!', -0.04); const sk = seg(lt, ch, ch + 0.3); if (sk > 0) { ctx.strokeStyle = K.P.red; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(540 - 240 * cs, cy + 30 * cs); ctx.lineTo(540 - 240 * cs + 440 * cs * sk, cy + 30 * cs - 30 * cs * sk); ctx.stroke(); } ctx.restore();
      const nk = eo(seg(lt, ch + 0.5, ch + 1.0)); if (nk > 0) { const fan = eo(seg(lt, ev, ev + 0.6)); for (const [i, a] of [[-1, -0.12], [1, 0.12], [0, 0]]) { if (i && fan < 0.02) continue; K.pwCard(540 + i * 170 * fan, lerp(1300, 960, nk) + Math.abs(i) * 40 * fan, 1.05, 'Maple-Tide-42!', a * fan + (i ? 0 : 0.02)); } }
    } });
    cue(st + ch, 'slide', { dur: 0.3, gain: 0.4 }); cue(st + ch + 0.5, 'whoosh', { gain: 0.4 }); cue(st + ev, 'slide', { dur: 0.5, gain: 0.4 }); }

  // 13 · turn on two-factor login: phone with code
  { const st = cut(12), tf = Wd('two', 12) - st;
    add({ id: 'S13', at: st, note: 'phone rises; sign-in code on "two-factor"', draw(lt, d, t, blit) {
      youShoulder(lt + 1, 6, 'check', { n: 12 }); render(VR.scene, V3(0, 1, 3), BLUR); blit();
      K.phone(540, lerp(1500, 860, eo(clamp(lt / 0.5))), 1.1, '482 913', seg(lt, tf, tf + 0.3));
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + tf, 'pop', { gain: 0.45 }); }

  // 14 · comment pwned or safe: the comment box, replies pop in
  { const st = cut(13), pw = Wd('pwned', 13) - st, sf = Wd('safe', 13) - st, gt = Wd('got', 13) - st;
    add({ id: 'S14', at: st, note: 'comment box: "pwned" pops in on "pwned", "safe" on "safe", "pwned" again on "got"', draw(lt, d, t, blit) {
      hackerWide(lt + 4, 8, 'market'); render(HR.scene, V3(0, 1, 3), BLUR); blit();
      const posted = [['@alex.r', 'pwned', eob(seg(lt, pw, pw + 0.3))], ['@sam_k', 'safe', eob(seg(lt, sf, sf + 0.3))], ['@priya.d', 'pwned', eob(seg(lt, gt, gt + 0.3))]].filter((p) => p[2] > 0);
      K.commentCard(540, lerp(1100, 860, eo(clamp(lt / 0.45))), 1.0, lt > gt + 0.4 ? 'pwned'.slice(0, Math.floor((lt - gt - 0.4) * 10)) : '', posted);
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + pw, 'pop', { gain: 0.45 }); cue(st + sf, 'pop', { gain: 0.45 }); cue(st + gt, 'pop', { gain: 0.45 }); }

  // 15 · follow for more: follow card, button flips
  { const st = cut(14), fo = Wd('follow', 14) - st, en = Le(14) - st;
    add({ id: 'S15', at: st, note: 'follow card with @SecureWithVikash; FOLLOW flips to FOLLOWING', draw(lt, d, t, blit) {
      seat(you, 0); screen(VR.screen, 'check', lt, { n: 12, pwned: true });
      cam.position.copy(lerpV(V3(1.15, 1.65, 1.25), V3(0.9, 1.58, 0.95), eio(clamp(lt / d)))); cam.lookAt(-0.1, 1.05, -1.3); render(VR.scene, V3(0, 1, 3), BLUR); blit();
      K.followCard(540, lerp(1100, 860, eo(clamp(lt / 0.4))), 1.05, clamp((lt - 0.1) / 0.6), seg(lt, en + 0.2, en + 0.35));
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + en + 0.3, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
