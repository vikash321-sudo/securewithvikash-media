// THE WHATSAPP CODE SCAM (account takeover) : the shot list (Night File 3D).
// Red = the scammer. You = dark witness. 4:5-safe: key content between y 230 and 1520. Phone inserts span y ~480-1280.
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
const CODE = '482-913';

// ---------- phone screens (340 x 700) ----------
const GREY = '#6A6458';
function chatHead(w, name) {
  ctx.fillStyle = '#1C2230'; ctx.fillRect(0, 0, w, 120);
  ctx.beginPath(); ctx.arc(48, 80, 24, 0, Math.PI * 2); ctx.fillStyle = K.P.steel; ctx.fill();
  M(name, 86, 80, 28, K.P.cream); M('online', 86, 108, 18, '#7F8BA6');
}
// bubbles: [{ me, lines: [..], k }]; stacked from y0 down
function bubbles(w, list, y0 = 160) {
  let y = y0;
  for (const b of list) { if (!(b.k > 0)) continue; const n = b.lines.length, bw = Math.max(...b.lines.map((s) => s.length)) * 14.6 + 36, bh = n * 32 + 26;
    const x = b.me ? w - 16 - bw : 16; ctx.save(); ctx.globalAlpha = clamp(b.k * 2); ctx.translate(0, (1 - eo(clamp(b.k))) * 30);
    rr(x, y, bw, bh, 18); ctx.fillStyle = b.red ? K.P.redDeep : b.me ? '#3D5A4A' : '#EAE3D2'; ctx.fill();
    b.lines.forEach((s, i) => M(s, x + 18, y + 30 + i * 32, 24, b.me || b.red ? K.P.cream : K.P.ink));
    ctx.restore(); y += bh + 16; }
}
function chat(w, h, name, list, typed = '') {
  ctx.fillStyle = '#10141C'; ctx.fillRect(0, 0, w, h); chatHead(w, name); bubbles(w, list);
  rr(14, h - 78, w - 28, 56, 28); ctx.fillStyle = '#1C2230'; ctx.fill(); M(typed || 'Message', 36, h - 50, 24, typed ? K.P.cream : '#7F8BA6');
}
function smsCard(w, y, k = 1) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(0, (1 - eo(clamp(k))) * -60);
  rr(12, y, w - 24, 170, 22); ctx.fillStyle = K.P.cream; ctx.fill();
  M('MESSAGES · now', 30, y + 34, 18, GREY); M('Your verification', 30, y + 72, 24, K.P.ink); M('code: ' + CODE, 30, y + 104, 24, K.P.ink); M("Don't share this code.", 30, y + 140, 20, GREY);
  ctx.restore();
}
function lockScreen(w, h) { ctx.fillStyle = '#0B1020'; ctx.fillRect(0, 0, w, h); M('09:41', w / 2, 110, 64, K.P.cream, 'center'); M('Friday 4 December', w / 2, 160, 20, '#7F8BA6', 'center'); }

// red rubber stamp, measured and centred here (p 0..1 slams it down)
function STAMP(x, y, text, p = 1, rot = -0.1, size = 80) {
  if (p <= 0) return; const k = clamp(p); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const sc = lerp(1.9, 1, eo(k)); ctx.scale(sc, sc); ctx.globalAlpha = clamp(k * 2) * 0.95;
  ctx.letterSpacing = '0px'; ctx.font = `700 ${size}px FreeMono`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(text).width + size * 0.8, h = size * 1.35;
  rr(-w / 2, -h / 2, w, h, 12); ctx.strokeStyle = K.P.red; ctx.lineWidth = size * 0.1; ctx.stroke(); ctx.fillStyle = K.P.red; ctx.fillText(text, 0, 4); ctx.restore();
}

// ---------- monitor content (1024 x 640) ----------
function screen(scr, mode, o = {}) {
  const g = scr.g; g.setTransform(1, 0, 0, 1, 0, 0); g.textBaseline = 'middle'; const F = (s) => `700 ${s}px FreeMono`;
  if (mode === 'chatlist') { // the scammer, logged in as Sam
    g.fillStyle = '#10141C'; g.fillRect(0, 0, 1024, 640); g.fillStyle = '#1C2230'; g.fillRect(0, 0, 1024, 100); g.textAlign = 'left';
    g.fillStyle = '#E4322B'; g.font = F(44); g.fillText("LOGGED IN AS: SAM", 40, 52);
    ['Mum', 'Dad', 'Football lads', 'You', 'Priya', 'Work'].forEach((n, i) => { const y = 160 + i * 80; g.fillStyle = n === 'You' ? '#E4322B' : '#EAE3D2'; g.font = F(42); g.fillText(n, 60, y); g.fillStyle = '#7F8BA6'; g.font = F(30); g.fillText(n === 'You' ? 'sorry, sent my code...' : '...', 420, y); });
  } else if (mode === 'login') { // the scammer types YOUR code into a new phone login
    g.fillStyle = '#EAE3D2'; g.fillRect(0, 0, 1024, 640); g.textAlign = 'center'; g.fillStyle = '#06070A'; g.font = F(50); g.fillText('Verify your number', 512, 90);
    g.fillStyle = '#4A4640'; g.font = F(40); g.fillText('+44 7••• ••• 123', 512, 175); g.fillStyle = '#E4322B'; g.font = F(34); g.fillText('(YOUR NUMBER)', 512, 230);
    const typed = '482913'.slice(0, o.n || 0); for (let i = 0; i < 6; i++) { const x = 232 + i * 96 + (i > 2 ? 40 : 0); g.fillStyle = '#FFFDF6'; g.fillRect(x - 38, 290, 76, 110); g.strokeStyle = '#5B6577'; g.lineWidth = 5; g.strokeRect(x - 38, 290, 76, 110); if (typed[i]) { g.fillStyle = '#06070A'; g.font = F(70); g.fillText(typed[i], x, 348); } }
    if (o.ok) { g.fillStyle = '#8E1D1A'; g.fillRect(0, 450, 1024, 190); g.fillStyle = '#EAE3D2'; g.font = F(70); g.fillText("YOU'RE IN", 512, 545); }
  } else if (mode === 'inbox') { // your desk: just a quiet screen
    g.fillStyle = '#1B2230'; g.fillRect(0, 0, 1024, 640);
  }
  scr.tex.needsUpdate = true;
}

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.1);
  const cam = camera(34);
  const HR = SETS.deskRoom({ glow: '#A9C8FF' });
  const VR = SETS.deskRoom({ glow: '#D6E2FF', wall: '#2E3546', window: true, screenDim: 0.32 });

  const person = (kind) => { const h = new Human({ face: false }); h.setAllMaterial(kind === 'subject' ? SETS.subjectMat() : SETS.witnessMat()); return h; };
  const hacker = person('subject'), you = person('witness');
  HR.scene.add(hacker.group); VR.scene.add(you.group);
  const seat = (h, type = 0) => { h.group.position.set(0, 0, -0.32); h.group.rotation.set(0, Math.PI, 0); h.hips.position.y = 0.66;
    const tp = Math.sin(type * 22) * 4; h.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, spine: [8, 0, 0], head: [6, 0, 0], shL: [34 + tp, 0, 12], shR: [34 - tp, 0, 12], elL: 78, elR: 78 }); };
  seat(hacker); seat(you); screen(VR.screen, 'inbox');

  const render = (scene, focusP, extra = {}) => { const fov = extra.fov || 34; if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } E.render(scene, cam, { ...NIGHT, focus: cam.position.distanceTo(focusP), aperture: 0.0012, ...extra }); };
  const BLUR = { aperture: 0.012, maxblur: 0.016, exposure: 0.8 };
  const BIG = (txt, y, size, col = K.P.cream) => { ctx.save(); ctx.font = `700 ${size}px FreeMono`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(0,0,0,0.95)'; ctx.shadowBlur = 24; ctx.fillStyle = col; ctx.fillText(txt, 540, y); ctx.restore(); };
  const band = (y0, h, a = 0.75) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#06070A'; ctx.fillRect(0, y0, W, h); ctx.restore(); };
  const capBack = () => { const g = ctx.createLinearGradient(0, 1340, 0, 1580); g.addColorStop(0, 'rgba(6,7,10,0)'); g.addColorStop(0.35, 'rgba(6,7,10,0.85)'); g.addColorStop(0.75, 'rgba(6,7,10,0.85)'); g.addColorStop(1, 'rgba(6,7,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 1340, W, 240); };
  const youBlur = () => { seat(you, 0); cam.position.set(1.9, 1.55, 1.2); cam.lookAt(-0.1, 0.95, -0.85); render(VR.scene, V3(0, 1, 5), BLUR); };
  const HK = { exposure: 0.62, bloom: 0.4, bloomThreshold: 0.85 };
  const hackBlur = () => { seat(hacker, 0); cam.position.set(1.9, 1.55, 1.2); cam.lookAt(-0.1, 0.95, -0.85); render(HR.scene, V3(0, 1, 5), { ...BLUR, exposure: 0.45, bloom: 0.3 }); };
  const phoneIn = (lt) => lerp(1200, 900, eo(clamp(lt / 0.4)));
  const SAM1 = { lines: ['Hey! you there?'] };
  const SAM2 = { lines: ['Sorry, I sent you', 'my code by mistake'] };
  const SAM3 = { lines: ['Can you send it', 'back?'] };

  // 1 · a friend messages you: you at your desk at night, phone buzzes up with "Sam"
  { const wa = Wd('whatsapp', 0);
    add({ id: 'S01', at: 0, note: 'you (dark) at the desk, slow push-in; on "WhatsApp" the phone slides up: Sam "Hey! you there?"', draw(lt, d, t, blit) {
      seat(you, lt); cam.position.copy(lerpV(V3(1.7, 1.75, 1.7), V3(1.2, 1.6, 1.1), eio(clamp(lt / d)))); cam.lookAt(-0.1, 1.0, -1.0); render(VR.scene, V3(0, 1.0, -0.3), { fov: 40 }); blit();
      const k = seg(lt, wa - 0.5, wa); if (k > 0) K.phoneWith(540, lerp(1400, 900, eo(k)), 1.2, -0.03, (w, h) => chat(w, h, 'Sam', [{ ...SAM1, k: seg(lt, wa - 0.1, wa + 0.3) }]));
    } });
    cue(0.1, 'slide', { dur: 2, gain: 0.3 }); cue(wa - 0.4, 'whoosh', { gain: 0.4 }); cue(wa, 'pop', { gain: 0.45 }); }

  // 2 · "sorry, I sent you my code by mistake. can you send it back?"
  { const st = cut(1), cd = Wd('code', 1) - st , sb = Wd('send', 1) - st;
    add({ id: 'S02', at: st, note: 'chat: two new bubbles from Sam, on "code" and on "send it back"', draw(lt, d, t, blit) {
      youBlur(); blit();
      K.phoneWith(540, 900, 1.2, -0.03, (w, h) => chat(w, h, 'Sam', [{ ...SAM1, k: 1 }, { ...SAM2, k: seg(lt, cd - 0.5, cd - 0.1) }, { ...SAM3, k: seg(lt, sb - 0.3, sb + 0.1) }]));
    } });
    cue(st + cd - 0.4, 'pop', { gain: 0.4 }); cue(st + sb - 0.2, 'pop', { gain: 0.4 }); }

  // 3 · a six-digit code lands in your texts: SMS banner drops in, red circle on the code
  { const st = cut(2), sx = Wd('six', 2) - st, ld = Wd('landed', 2) - st;
    add({ id: 'S03', at: st, note: 'SMS banner drops over the chat on "landed"; red circle round 482-913', draw(lt, d, t, blit) {
      youBlur(); blit();
      K.phoneWith(540, 900, 1.2, -0.03, (w, h) => { chat(w, h, 'Sam', [{ ...SAM1, k: 1 }, { ...SAM2, k: 1 }, { ...SAM3, k: 1 }]); ctx.fillStyle = 'rgba(6,7,10,0.55)'; ctx.fillRect(0, 0, w, h); smsCard(w, 40, seg(lt, sx - 0.2, sx + 0.25)); });
      if (lt > ld) K.redCircle(495, 660, 165, 36, seg(lt, ld, ld + 0.4));
    } });
    cue(st + sx - 0.2, 'whoosh', { gain: 0.35 }); cue(st + sx, 'pop', { gain: 0.5 }); cue(st + ld, 'slide', { dur: 0.4, gain: 0.35 }); }

  // 4 · what would you do? you at the desk, close, title types on
  { const st = cut(3);
    add({ id: 'S04', at: st, note: 'close on you lit by the screen; WHAT WOULD YOU DO? types on', draw(lt, d, t, blit) {
      seat(you, lt); cam.position.copy(lerpV(V3(1.0, 1.55, 0.9), V3(0.85, 1.5, 0.7), eio(clamp(lt / d)))); cam.lookAt(-0.05, 1.15, -0.5); render(VR.scene, V3(0, 1.2, -0.3), { fov: 44 }); blit();
      band(280, 240, 0.65); const tx = 'WHAT WOULD', k = clamp(lt / 0.5); BIG(tx.slice(0, Math.ceil(tx.length * k)), 350, 84); if (lt > 0.45) BIG('YOU DO?', 450, 84, K.P.red);
    } });
    cue(st + 0.05, 'tock', { gain: 0.35 }); cue(st + 0.5, 'thud', { gain: 0.45 }); }

  // 5 · it's a friend, right? you type the code and send it
  { const st = cut(4), rt = Wd('right', 4) - st;
    add({ id: 'S05', at: st, note: 'you type 482913 into the chat; it sends on "right"', draw(lt, d, t, blit) {
      youBlur(); blit(); const n = Math.floor(clamp(lt / (rt - 0.05)) * 6), sent = lt > rt;
      K.phoneWith(540, 900, 1.2, -0.03, (w, h) => chat(w, h, 'Sam', [{ ...SAM1, k: 1 }, { ...SAM2, k: 1 }, { ...SAM3, k: 1 }, { me: true, lines: ['482913'], k: sent ? seg(lt, rt, rt + 0.25) : 0 }], sent ? '' : '482913'.slice(0, n)));
    } });
    for (let k = 0; k < 6; k++) cue(st + k * (rt - 0.1) / 6, 'tock', { gain: 0.16 }); cue(st + rt, 'whoosh', { gain: 0.45 }); }

  // 6 · but your friend's account was already hacked: the scammer (red) at his desk, logged in as Sam
  { const st = cut(5), hk = Wd('hacked', 5) - st;
    add({ id: 'S06', at: st, note: 'the red scammer at his screen: LOGGED IN AS: SAM; HACKED stamp on "hacked"', draw(lt, d, t, blit) {
      seat(hacker, lt); screen(HR.screen, 'chatlist'); cam.position.copy(lerpV(V3(2.5, 1.75, 1.9), V3(1.9, 1.6, 1.25), eio(clamp(lt / d)))); cam.lookAt(-0.1, 1.0, -0.9); render(HR.scene, V3(0, 1.0, -0.6), { fov: 40, ...HK }); blit(); capBack();
      STAMP(540, 380, "SAM'S ACCOUNT: HACKED", seg(lt, hk - 0.05, hk + 0.2), -0.06, 50);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + hk, 'slam', { gain: 0.6 }); }

  // 7 · and that code was for YOUR WhatsApp: the scammer's phone, "Verify your number" (YOUR number), your code types in
  const loginPhone = (n, ok) => (w, h) => { ctx.fillStyle = '#10141C'; ctx.fillRect(0, 0, w, h); M('Verify your', w / 2, 110, 30, K.P.cream, 'center'); M('number', w / 2, 148, 30, K.P.cream, 'center');
    M('+44 7••• ••• 123', w / 2, 220, 24, '#AEB6C8', 'center'); M('(YOUR NUMBER)', w / 2, 256, 22, K.P.red, 'center');
    const typed = '482913'.slice(0, n); for (let i = 0; i < 6; i++) { const x = 52 + i * 47 + (i > 2 ? 12 : 0); rr(x - 19, 300, 38, 56, 8); ctx.fillStyle = '#1C2230'; ctx.fill(); ctx.strokeStyle = '#5B6577'; ctx.lineWidth = 2; ctx.stroke(); if (typed[i]) M(typed[i], x, 330, 34, K.P.cream, 'center'); }
    if (ok) { rr(20, 420, w - 40, 130, 20); ctx.fillStyle = K.P.redDeep; ctx.fill(); M("YOU'RE IN", w / 2, 470, 38, K.P.cream, 'center'); M('Chats restored', w / 2, 515, 20, '#EAC9C4', 'center'); } };
  { const st = cut(6), yr = Wd('your', 6) - st;
    add({ id: 'S07', at: st, note: 'the scammer\'s phone over his dark room: Verify your number, +44 7... (YOUR NUMBER); your code types in', draw(lt, d, t, blit) {
      hackBlur(); blit(); capBack(); K.phoneWith(540, phoneIn(lt), 1.2, 0.03, loginPhone(Math.floor(clamp((lt - 0.2) / (d - 0.4)) * 6), false));
      const k = seg(lt, yr - 0.1, yr + 0.3); if (k > 0) { band(250, 170, 0.65 * k); ctx.save(); ctx.globalAlpha = k; BIG("ON THE SCAMMER'S PHONE", 335, 48); ctx.restore(); }
    } });
    for (let k = 0; k < 6; k++) cue(st + 0.25 + k * 0.25, 'tock', { gain: 0.15 }); cue(st, 'whoosh', { gain: 0.4 }); }

  // 8 · now the scammer is in (his phone: YOU'RE IN) · and you're locked out (your phone: logged out)
  { const st = cut(7), lk = Wd('locked', 7) - st, yo = Wd("you're", 7) - st;
    add({ id: 'S08', at: st, note: 'his phone YOU\'RE IN on "scammer"; on "you\'re" cut to your phone: logged out notice + LOCKED OUT stamp on "locked"', draw(lt, d, t, blit) {
      if (lt < yo - 0.1) { hackBlur(); blit(); capBack(); K.phoneWith(540, 900, 1.2, 0.03, loginPhone(6, true)); return; }
      youBlur(); blit();
      K.phoneWith(540, 900, 1.2, 0.02, (w, h) => { lockScreen(w, h); rr(16, 230, w - 32, 260, 22); ctx.fillStyle = K.P.cream; ctx.fill();
        M('Logged out', w / 2, 280, 30, K.P.ink, 'center'); ['Your number is now', 'registered on', 'another phone.'].forEach((s, i) => M(s, w / 2, 330 + i * 34, 22, GREY, 'center')); });
      STAMP(540, 1180, 'LOCKED OUT', seg(lt, lk - 0.05, lk + 0.2), -0.08, 66);
    } });
    cue(st, 'slam', { gain: 0.4 }); cue(st + yo - 0.1, 'whoosh', { gain: 0.45 }); cue(st + lk, 'slam', { gain: 0.6 }); }

  // 9 · then they message your contacts, asking for money: Mum's phone gets a message "from you"
  { const st = cut(8), ct = Wd('contacts', 8) - st, mn = Wd('money', 8) - st;
    add({ id: 'S09', at: st, note: 'Mum\'s phone: chat with "You": need £500 urgently; NOT YOU stamp on "money"', draw(lt, d, t, blit) {
      hackBlur(); blit(); capBack();
      K.phoneWith(540, phoneIn(lt), 1.2, 0.03, (w, h) => chat(w, h, 'You', [{ lines: ['Mum, I\'m stuck.', 'Can you send', '£500? Urgent!'], k: seg(lt, ct - 0.3, ct + 0.1) }, { lines: ['New account, pay', 'into this one:', '12-34-56 ••••8810'], k: seg(lt, mn - 0.5, mn - 0.1) }]));
      band(250, 170, 0.65 * seg(lt, ct - 0.2, ct + 0.2)); ctx.save(); ctx.globalAlpha = seg(lt, ct - 0.2, ct + 0.2); BIG("ON MUM'S PHONE", 335, 56); ctx.restore();
      STAMP(540, 1170, "IT'S NOT YOU", seg(lt, mn, mn + 0.2), -0.06, 62);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + ct - 0.2, 'pop', { gain: 0.4 }); cue(st + mn - 0.4, 'pop', { gain: 0.4 }); cue(st + mn, 'slam', { gain: 0.55 }); }

  // 10 · so never share that code, with anyone
  { const st = cut(9), nv = Wd('never', 9) - st, an = Wd('anyone', 9) - st;
    add({ id: 'S10', at: st, note: 'the SMS code card big; NEVER SHARE stamp on "never"; "not even a friend" on "anyone"', draw(lt, d, t, blit) {
      youBlur(); blit();
      K.phoneWith(540, phoneIn(lt), 1.2, -0.03, (w, h) => { lockScreen(w, h); smsCard(w, 240, 1); });
      STAMP(540, 1120, 'NEVER SHARE', seg(lt, nv, nv + 0.2), -0.07, 66);
      const k = seg(lt, an - 0.1, an + 0.3); if (k > 0) { band(250, 170, 0.65 * k); ctx.save(); ctx.globalAlpha = k; BIG('NOT EVEN WITH A FRIEND', 335, 52); ctx.restore(); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + nv, 'slam', { gain: 0.55 }); }

  // 11 · turn on two-step verification in your settings: settings screen, toggle flips on
  { const st = cut(10), tw = Wd('two-step', 10) - st, vf = Wd('verification', 10) - st;
    add({ id: 'S11', at: st, note: 'phone: Settings > Account > Two-step verification; toggle flips ON on "verification"', draw(lt, d, t, blit) {
      youBlur(); blit(); const on = eio(seg(lt, vf, vf + 0.35));
      K.phoneWith(540, phoneIn(lt), 1.2, 0.02, (w, h) => { ctx.fillStyle = '#10141C'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#1C2230'; ctx.fillRect(0, 0, w, 120); M('Settings', 30, 85, 30, K.P.cream);
        M('Settings > Account', 30, 170, 20, '#7F8BA6');
        rr(16, 200, w - 32, 120, 18); ctx.fillStyle = '#1C2230'; ctx.fill(); M('Two-step', 36, 245, 26, K.P.cream); M('verification', 36, 280, 26, K.P.cream);
        rr(w - 110, 238, 76, 44, 22); ctx.fillStyle = on > 0.5 ? '#3D7A5A' : '#3A3F4C'; ctx.fill(); ctx.beginPath(); ctx.arc(lerp(w - 88, w - 56, on), 260, 18, 0, Math.PI * 2); ctx.fillStyle = K.P.cream; ctx.fill();
        if (on > 0.5) { M('Set a PIN only', 36, 380, 22, '#7F8BA6'); M('you know.', 36, 410, 22, '#7F8BA6'); } });
      const k = seg(lt, tw - 0.1, tw + 0.3); if (k > 0) { band(250, 170, 0.65 * k); ctx.save(); ctx.globalAlpha = k; BIG('TURN IT ON', 335, 64); ctx.restore(); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + vf + 0.2, 'pop', { gain: 0.5 }); }

  // 12 · if a friend asks for something odd, call them: phone calling Sam
  { const st = cut(11), od = Wd('odd', 11) - st, cl = Wd('call', 11) - st;
    add({ id: 'S12', at: st, note: 'odd request bubble, then on "call" the call screen: Calling Sam...', draw(lt, d, t, blit) {
      youBlur(); blit();
      K.phoneWith(540, phoneIn(lt), 1.2, -0.02, (w, h) => {
        if (lt < cl - 0.1) chat(w, h, 'Sam', [{ ...SAM2, k: 1 }, { ...SAM3, k: 1 }]);
        else { ctx.fillStyle = '#0B1020'; ctx.fillRect(0, 0, w, h); ctx.beginPath(); ctx.arc(w / 2, 230, 70, 0, Math.PI * 2); ctx.fillStyle = K.P.steel; ctx.fill(); M('Sam', w / 2, 360, 44, K.P.cream, 'center'); M('Calling...', w / 2, 410, 24, '#7F8BA6', 'center');
          ctx.beginPath(); ctx.arc(w / 2, 590, 44, 0, Math.PI * 2); ctx.fillStyle = '#B33A33'; ctx.fill(); }
      });
      if (lt < cl - 0.1) { const k = seg(lt, od - 0.1, od + 0.3); if (k > 0) K.redCircle(510, 795, 215, 150, k); }
      const k2 = seg(lt, cl, cl + 0.3); if (k2 > 0) { band(250, 170, 0.65 * k2); ctx.save(); ctx.globalAlpha = k2; BIG('CALL THEM FIRST', 335, 64); ctx.restore(); }
    } });
    cue(st + od, 'slide', { dur: 0.4, gain: 0.4 }); cue(st + cl - 0.1, 'whoosh', { gain: 0.45 }); }

  // 13 · would you have sent it? comment yes or no
  { const st = cut(12), cm = Wd('comment', 12) - st, no = Wd('no', 12) - st;
    add({ id: 'S13', at: st, note: 'comment box; replies pop in', draw(lt, d, t, blit) {
      youBlur(); blit();
      const posted = [['@jade.w', 'no way', eob(seg(lt, 0.4, 0.7))], ['@tom_b', 'yes... oops', eob(seg(lt, cm - 0.1, cm + 0.2))], ['@priya.d', 'turning 2FA on', eob(seg(lt, no, no + 0.3))]].filter((p) => p[2] > 0);
      K.commentCard(540, lerp(1100, 860, eo(clamp(lt / 0.45))), 1.0, '', posted);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.4, 'pop', { gain: 0.45 }); cue(st + cm - 0.1, 'pop', { gain: 0.45 }); cue(st + no, 'pop', { gain: 0.45 }); }

  // 14 · follow for more
  { const st = cut(13), en = Le(13) - st;
    add({ id: 'S14', at: st, note: 'follow card; FOLLOW flips to FOLLOWING', draw(lt, d, t, blit) {
      youBlur(); blit(); K.followCard(540, lerp(1100, 860, eo(clamp(lt / 0.4))), 1.05, clamp((lt - 0.1) / 0.6), seg(lt, en + 0.2, en + 0.35));
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + en + 0.3, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
