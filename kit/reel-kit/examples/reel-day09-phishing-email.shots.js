// DAY 9/30 · IS THIS EMAIL REAL? (spot a phishing email in 5 seconds, report it) : SecureWithVikash, Deep Dive 3D (bright study room).
// Frame 1 = the fake "account closes in 24 hours" email + IS THIS EMAIL REAL?; the DAY 9/30 pill from 3 s; the 3 checks; forward to report@phishing.gov.uk.
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
const SERIES = 'DAY 9/30 · SECURE YOURSELF';
const FROM = 'amazon-support@acc-verify-uk.***', LINK = 'amzn-secure-login.***/verify';

function hookCard(l1, l2, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 4); const s = lerp(0.9, 1, eob(clamp(k * 2))); ctx.translate(540, 370); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(12,14,20,0.86)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-470, -130, 940, 260, 48); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 0, -48, 74, '#FFFFFF', 900, 'center'); T(ctx, l2, 0, 52, 58, YEL, 900, 'center'); ctx.restore();
}
function fitCard(l1, l2, k, c2 = RED, y0 = 640) {
  if (k <= 0) return; ctx.save(); const y = lerp(y0 + 80, y0, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3);
  ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(90, y - 190, 900, 380, 46); ctx.fill(); ctx.shadowBlur = 0;
  const fit = (txt, max) => { let sz = max; ctx.font = `900 ${sz}px Inter`; while (ctx.measureText(txt).width > 820 && sz > 30) { sz -= 2; ctx.font = `900 ${sz}px Inter`; } return sz; };
  T(ctx, l1, 540, y - 75, fit(l1, 72), INK, 900, 'center'); T(ctx, l2, 540, y + 60, fit(l2, 84), c2, 900, 'center'); ctx.restore();
}
/** a callout strip: label + text, red underline */
function callout(label, txt, y, k, col = RED) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 3); const yy = lerp(y + 50, y, eo(clamp(k * 2)));
  ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(70, yy - 95, 940, 190, 36); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, label, 110, yy - 45, 36, '#5B6577', 800);
  let sz = 50; ctx.font = `800 ${sz}px Inter`; while (ctx.measureText(txt).width > 860 && sz > 26) { sz -= 2; ctx.font = `800 ${sz}px Inter`; }
  const w = Math.min(860, ctx.measureText(txt).width); T(ctx, txt, 110, yy + 30, sz, col, 800);
  ctx.fillStyle = col; ctx.fillRect(110, yy + 30 + sz * 0.6, w * clamp(k * 1.5), 6); ctx.restore();
}

// ── laptop screens (880 x 560) ──
function cursor(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#111'; g.strokeStyle = '#FFF'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 44); g.lineTo(11, 33); g.lineTo(20, 52); g.lineTo(28, 48); g.lineTo(19, 30); g.lineTo(34, 30); g.closePath(); g.stroke(); g.fill(); g.restore(); }
/** the phishing email. o: { snd: sender highlight k, rush: highlight k, hov: hover k, cx, cy cursor } */
function mail(g, w, h, o = {}) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F1F3F7'; g.fillRect(0, 0, w, 64); T(g, 'Inbox  ›  Your account will be closed', 28, 33, 26, INK, 800);
  if (o.snd > 0) { g.fillStyle = `rgba(214,40,57,${0.16 * clamp(o.snd * 2)})`; g.fillRect(0, 80, w, 74); }
  g.fillStyle = '#F2B233'; g.beginPath(); g.arc(56, 117, 26, 0, 7); g.fill(); T(g, 'A', 56, 118, 26, '#FFF', 900, 'center');
  T(g, 'Amazon', 100, 102, 24, INK, 900); T(g, `<${FROM}>`, 100, 134, 19, o.snd > 0.3 ? RED : '#5B6577', 700);
  T(g, 'Your account will be closed', 40, 200, 34, INK, 900);
  T(g, "We couldn't verify your payment details.", 40, 254, 24, '#333B4D', 600);
  if (o.rush > 0) { g.fillStyle = `rgba(255,212,59,${0.7 * clamp(o.rush * 2)})`; g.fillRect(34, 278, 560, 42); }
  T(g, 'Your account closes in 24 hours.', 40, 300, 26, RED, 900);
  const hv = o.hov || 0; g.fillStyle = hv > 0.3 ? '#E0A800' : '#F2B233'; g.beginPath(); g.roundRect(40, 350, 280, 70, 12); g.fill(); T(g, 'Verify now', 180, 386, 28, INK, 900, 'center');
  if (hv > 0) { g.save(); g.globalAlpha = clamp(hv * 3); g.fillStyle = '#2B2F3A'; g.beginPath(); g.roundRect(0, h - 46, 560, 46, [0, 12, 0, 0]); g.fill(); T(g, LINK, 16, h - 22, 22, '#FFFFFF', 700); g.restore(); }
  if (o.cx != null) cursor(g, o.cx, o.cy);
}
/** forward to report@phishing.gov.uk; k = typing, send = press */
function fwd(g, w, h, k, send = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F1F3F7'; g.fillRect(0, 0, w, 64); T(g, 'Forward', 28, 33, 26, INK, 800);
  T(g, 'To:', 40, 110, 24, '#5B6577', 800); const to = 'report@phishing.gov.uk'; T(g, to.slice(0, Math.ceil(to.length * clamp(k))), 100, 110, 28, '#1D70B8', 900);
  g.fillStyle = '#E3E7EE'; g.fillRect(40, 140, w - 80, 2); T(g, 'Fwd: Your account will be closed', 40, 180, 24, INK, 800);
  g.fillStyle = '#F6F7F9'; g.beginPath(); g.roundRect(40, 214, w - 80, 170, 12); g.fill(); T(g, '---------- Forwarded message ----------', 60, 250, 18, '#8A93A5', 700); T(g, `From: Amazon <${FROM}>`, 60, 286, 18, '#5B6577', 700); T(g, 'Your account closes in 24 hours.', 60, 322, 18, '#5B6577', 700);
  const sp = clamp(send * 2); g.fillStyle = sp > 0.5 ? GREEN : '#1D70B8'; g.beginPath(); g.roundRect(w - 260, 420, 200, 70, 35); g.fill(); T(g, sp > 0.5 ? 'Sent ✓' : 'Send', w - 160, 456, 28, '#FFF', 900, 'center');
}
/** the scam site, then taken down */
function site(g, w, h, down) {
  g.fillStyle = '#F1F3F7'; g.fillRect(0, 0, w, 64); g.fillStyle = '#FFF'; g.beginPath(); g.roundRect(20, 14, w - 40, 38, 19); g.fill(); T(g, LINK, w / 2, 34, 20, '#4A5468', 700, 'center');
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 64, w, h - 64);
  if (down < 0.5) { T(g, 'Sign in', 60, 140, 34, INK, 900); [190, 290].forEach((y, i) => { T(g, ['Email', 'Password'][i], 60, y, 18, '#5B6577', 800); g.strokeStyle = '#C3CBD8'; g.lineWidth = 3; g.beginPath(); g.roundRect(60, y + 14, w - 120, 52, 8); g.stroke(); });
    g.fillStyle = '#F2B233'; g.beginPath(); g.roundRect(60, 400, w - 120, 60, 10); g.fill(); T(g, 'Verify my account', w / 2, 431, 24, INK, 900, 'center'); }
  else { T(g, 'This site has been', w / 2, 230, 40, INK, 900, 'center'); T(g, 'taken down', w / 2, 290, 48, GREEN, 900, 'center'); T(g, '404 · not found', w / 2, 360, 22, '#8A93A5', 700, 'center'); }
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill(SERIES); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const R = CY.studyRoom(E); const LT = R.laptop;
  const tom = new Human({ skin: '#D7A07A', shirt: '#3E7CC9', pants: '#2B3550', hair: '#5A3A22', iris: '#3A5A7A' }); tom.group.position.set(0.3, 0, -0.2); tom.group.rotation.y = Math.PI; R.scene.add(tom.group);
  const seated = (h, o = {}) => { h.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, shL: [42, 0, 10], shR: [42, 0, 10], elL: 55, elR: 55, spine: [6, 0, 0], head: [8, 0, 0], ...o }); h.hips.position.y = 0.66; };
  const typing = (h, lt) => { const a = Math.sin(lt * 18) * 4; seated(h, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); };
  const inside = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = (h) => h.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.12, 0));
  const shoulder = (lt, d) => { cam.position.copy(lerpV(V3(0.95, 1.62, 0.25), V3(0.75, 1.48, -0.05), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); inside(1.4, { aperture: 0.002 }); };
  const face = (lt, d) => { const Hh = headW(tom); cam.position.copy(lerpV(V3(0.05, 1.15, -1.55), V3(0.2, 1.2, -1.3), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.06, Hh.z); inside(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const blurRoom = (t) => { const a = 0.4 + t * 0.03; cam.position.set(0.3 + Math.sin(a) * 2.0, 1.5, -0.4 + Math.cos(a) * 2.0); cam.lookAt(0.3, 1.0, -0.6); inside(6, { aperture: 0.01, maxblur: 0.016 }); };
  const card = (fn, k = 1, cy = 790) => { if (k <= 0) return; const sc = lerp(0.92, 1, eob(clamp(k))); ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(540, cy); ctx.scale(sc, sc);
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.fillStyle = '#1E2229'; ctx.beginPath(); ctx.roundRect(-505, -330, 1010, 660, 34); ctx.fill(); ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.roundRect(-480, -306, 960, 611, 14); ctx.clip(); ctx.translate(-480, -306); ctx.scale(960 / 880, 611 / 560); fn(ctx, 880, 560); ctx.restore(); };
  const scr = (lt, d, fn, cy) => { LT.draw(fn); cam.position.copy(lerpV(V3(1.0, 1.6, 0.3), V3(0.72, 1.42, -0.1), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); inside(1.3, { aperture: 0.005, maxblur: 0.012 }); card(fn, seg(lt, 0, 0.25), cy); };

  // 0 · HOOK: frame 1 = the email card + IS THIS EMAIL REAL?; 2.4 s cut over Tom's shoulder; "24 HOURS" highlighted on its word
  { const st = cut(0), sw = 2.4, tw = Wd('twenty-four', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: hook card IS THIS EMAIL REAL? / FAKE AMAZON EMAIL · UK over the email on a big screen card; 2.4 s cut over Tom\'s shoulder at his laptop; "24 HOURS" highlights on "twenty-four", pill CLOSES IN 24 HOURS', draw(lt, d, t) {
      const rk = seg(lt, tw - 0.2, tw + 0.2), m = (g, w, h) => mail(g, w, h, { rush: rk });
      if (lt < sw) { typing(tom, lt); LT.draw(m); blurRoom(t); card(m, 1, 900); hookCard('IS THIS EMAIL REAL?', 'FAKE AMAZON EMAIL · UK', 1); }
      else { typing(tom, 0); LT.draw(m); shoulder(lt - sw, d - sw); card(m, seg(lt, sw + 0.1, sw + 0.4), 860);
        pill('"CLOSES IN 24 HOURS"', 540, 400, eob(rk), '#FF8A8A', 'rgba(12,14,20,0.85)', 46); }
    } });
    cue(st, 'pop', { gain: 0.6 }); cue(st + sw, 'whoosh', { gain: 0.45 }); cue(st + tw, 'tock', { gain: 0.4 }); }

  // 1 · Tom almost clicks. Here's the five-second check.
  { const st = cut(1), cl = Wd('clicks', 1) - st, fv = Wd('five-second', 1) - st;
    add({ id: 'S02', at: st, note: 'screen: cursor slides toward VERIFY NOW and stops just short on "clicks" (pill TOM ALMOST CLICKS); on "five-second" 3 numbered chips 1 WHO SENT IT / 2 LINK / 3 RUSH', draw(lt, d, t) {
      typing(tom, 0); const k = eo(clamp(lt / Math.max(0.5, cl + 0.2))); const cx = lerp(700, 200, k), cy = lerp(480, 400, k);
      scr(lt, d, (g, w, h) => mail(g, w, h, { cx, cy }), 820);
      const ck = seg(lt, fv - 0.2, fv + 0.4); if (ck <= 0) pill('TOM ALMOST CLICKS', 540, 400, eob(seg(lt, cl - 0.2, cl + 0.1)), '#FFFFFF');
      if (ck > 0) { ctx.save(); ctx.globalAlpha = clamp(ck * 3); ctx.fillStyle = 'rgba(12,14,20,0.82)'; ctx.fillRect(0, 300, W, 940); ctx.restore();
        pill('THE 5-SECOND CHECK', 540, 560, eob(ck), '#FFD43B', 'rgba(12,14,20,0.9)', 60);
        ['1 · WHO SENT IT?', '2 · WHERE DOES THE LINK GO?', '3 · WHY THE RUSH?'].forEach((s, i) => pill(s, 540, 730 + i * 130, eob(seg(lt, fv + i * 0.18, fv + 0.3 + i * 0.18)), '#FFFFFF', '#1F2A44', 50)); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + fv, 'pop', { gain: 0.5 }); for (let i = 0; i < 3; i++) cue(st + fv + i * 0.18, 'tock', { gain: 0.3 }); }

  // 2 · Who sent it? Not Amazon. A random address.
  { const st = cut(2), nt = Wd('not', 2) - st, rd = Wd('random', 2) - st;
    add({ id: 'S03', at: st, note: 'screen card, sender line turns red; stamp NOT AMAZON on "Not"; callout FROM: amazon-support@acc-verify-uk.*** with red underline on "random"', draw(lt, d, t) {
      typing(tom, 0); scr(lt, d, (g, w, h) => mail(g, w, h, { snd: seg(lt, 0.2, 0.6) }), 760);
      pill('1 · WHO SENT IT?', 540, 330, eob(seg(lt, 0.05, 0.3)), '#FFD43B', 'rgba(12,14,20,0.85)', 50);
      callout('FROM:', FROM, 1220, seg(lt, rd - 0.3, rd + 0.1)); stamp('NOT AMAZON', 790, 620, seg(lt, nt - 0.1, nt + 0.2), 80);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + nt, 'pop', { gain: 0.5 }); cue(st + rd, 'tock', { gain: 0.4 }); }

  // 3 · Hover over the link. It goes somewhere else.
  { const st = cut(3), hv = Wd('hover', 3) - st, el = Wd('else', 3) - st;
    add({ id: 'S04', at: st, note: 'screen card: cursor rests on VERIFY NOW on "Hover" (no click), the real address appears bottom-left; callout LINK REALLY GOES TO on "else"; pill NOT amazon.co.uk', draw(lt, d, t) {
      typing(tom, 0); const k = eo(clamp((lt - 0.05) / Math.max(0.3, hv))); const cx = lerp(600, 210, k), cy = lerp(480, 392, k);
      scr(lt, d, (g, w, h) => mail(g, w, h, { hov: seg(lt, hv, hv + 0.25), cx, cy }), 760);
      pill('2 · WHERE DOES THE LINK GO?', 540, 330, eob(seg(lt, 0.05, 0.3)), '#FFD43B', 'rgba(12,14,20,0.85)', 50);
      callout('LINK REALLY GOES TO:', LINK, 1220, seg(lt, el - 0.4, el)); pill('NOT amazon.co.uk', 540, 1380, eob(seg(lt, el, el + 0.3)), '#FF8A8A', 'rgba(12,14,20,0.85)', 42);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + hv, 'tock', { gain: 0.4 }); cue(st + el, 'pop', { gain: 0.45 }); }

  // 4 · And that rush? It's there so you don't think.
  { const st = cut(4), ru = Wd('rush', 4) - st, th = Wd('think', 4) - st;
    add({ id: 'S05', at: st, note: 'Tom\'s face over the laptop, a red countdown ticks down; on "rush" pill 3 · WHY THE RUSH?; before "think" card A RUSH IS A SCAM SIGN / SO YOU DON\'T STOP AND THINK', draw(lt, d, t) {
      seated(tom, { head: [14 + 2 * Math.sin(lt * 4), 0, 0], spine: [10, 0, 0] }); LT.draw((g, w, h) => mail(g, w, h, { rush: 1 })); face(lt, d);
      const s = Math.max(0, 59 - Math.floor(lt * 2)); pill(`CLOSES IN 23:59:${String(s).padStart(2, '0')}`, 540, 560, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', RED, 54);
      pill('3 · WHY THE RUSH?', 540, 330, eob(seg(lt, ru - 0.3, ru)), '#FFD43B', 'rgba(12,14,20,0.85)', 50);
      fitCard('A RUSH IS A SCAM SIGN', "SO YOU DON'T STOP AND THINK", seg(lt, th - 0.5, th - 0.1), RED, 950);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 5; i++) cue(st + 0.4 + i * 0.5, 'tock', { gain: 0.2 }); cue(st + th - 0.4, 'pop', { gain: 0.4 }); }

  // 5 · Don't click. Forward it to report at phishing dot gov dot uk, and the NCSC can take the scam site down.
  { const st = cut(5), fw = Wd('forward', 5) - st, uk = Wd('uk', 5) - st, nc = Wd('ncsc', 5) - st, dn = Wd('down', 5) - st;
    add({ id: 'S06', at: st, note: 'DON\'T CLICK on the email, then the forward screen: report@phishing.gov.uk types in from "Forward", Send → Sent ✓ after "uk"; on "NCSC" the scam site card, on "down" it turns to TAKEN DOWN with a green stamp', draw(lt, d, t) {
      typing(tom, lt < nc - 0.1 ? lt : 0);
      if (lt < nc - 0.1) { const tk = clamp((lt - fw + 0.1) / Math.max(0.6, uk - fw)), sd = seg(lt, uk + 0.1, uk + 0.4);
        if (lt < fw - 0.1) scr(lt, d, (g, w, h) => mail(g, w, h, { cx: 600, cy: 480 }), 820); else scr(lt, d, (g, w, h) => fwd(g, w, h, tk, sd), 820);
        if (lt < fw - 0.1) checkRow("DON'T CLICK", 330, seg(lt, 0.05, 0.3), false, 56); else pill('FORWARD IT TO', 540, 330, eob(seg(lt, fw - 0.1, fw + 0.2)), '#FFFFFF', 'rgba(12,14,20,0.85)', 46);
        pill('report@phishing.gov.uk', 540, 1250, eob(seg(lt, fw, fw + 0.3)), '#FFFFFF', '#1D70B8', 56); }
      else { const dk = seg(lt, dn - 0.15, dn + 0.1); blurRoom(t); card((g, w, h) => site(g, w, h, dk), seg(lt, nc - 0.1, nc + 0.2), 820);
        pill('THE NCSC CHECKS IT', 540, 330, eob(seg(lt, nc - 0.1, nc + 0.2)), '#FFFFFF', 'rgba(12,14,20,0.85)', 48);
        stamp('TAKEN DOWN', 540, 1260, seg(lt, dn - 0.1, dn + 0.2), 96, GREEN, -0.06); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + fw, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 4; i++) cue(st + fw + 0.2 + i * 0.3, 'tock', { gain: 0.22 }); cue(st + uk + 0.2, 'pop', { gain: 0.5 }); cue(st + nc - 0.1, 'whoosh', { gain: 0.4 }); cue(st + dn, 'sparkle', { gain: 0.45 }); }

  // 6 · Comment PHISH
  { const st = cut(6), ky = Wd('phish', 6) - st;
    add({ id: 'S07', at: st, note: 'blurred study room; COMMENT PHISH card ("I\'ll DM you the 5-second checklist")', draw(lt, d, t) {
      seated(tom); blurRoom(t); commentCard('PHISH', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the 5-second checklist");
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 7 · That's Day nine. Tomorrow: check a link before you click. Follow for more.
  { const st = cut(7), tm = Wd('tomorrow', 7) - st, fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'wide study room pull-back, Tom leans back, relaxed; DAY 9 ✓ DONE; on "Tomorrow" card TOMORROW · DAY 10 / CHECK A LINK BEFORE YOU CLICK; on "Follow" FOLLOW @SecureWithVikash', draw(lt, d, t) {
      seated(tom, { spine: [-6, 0, 0], head: [-6, 12, 0] }); LT.draw((g, w, h) => fwd(g, w, h, 1, 1));
      const a = lerp(0, 0.25, eio(lt / d)); cam.position.set(1.9 + a, 1.55 + a * 0.4, 1.2 + a); cam.lookAt(-0.1, 0.95, -0.85); inside(3.2, { aperture: 0.0015 });
      if (lt < tm - 0.1) pill('DAY 9 ✓ DONE', 540, 900, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', GREEN, 70);
      else if (lt < fo - 0.1) fitCard('TOMORROW · DAY 10', 'CHECK A LINK BEFORE YOU CLICK', seg(lt, tm - 0.1, tm + 0.25), RED, 900);
      else { pill('FOLLOW', 540, 900, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1040, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + tm, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
