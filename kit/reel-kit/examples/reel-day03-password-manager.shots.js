// DAY 3/30 · STOP REMEMBERING PASSWORDS (Bitwarden password manager) : SecureWithVikash, Deep Dive 3D (bright study room).
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Le, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, titleCard, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
const SERIES = 'DAY 3/30 · SECURE YOURSELF';
const BW = '#175DDC';

/** frame-1 hook question: big white text on a dark pill, top third */
function hookCard(l1, l2, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 4); const s = lerp(0.9, 1, eob(clamp(k * 2))); ctx.translate(540, 440); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(12,14,20,0.86)'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-470, -130, 940, 260, 48); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, l1, 0, -48, 68, '#FFFFFF', 900, 'center'); T(ctx, l2, 0, 52, 68, YEL, 900, 'center'); ctx.restore();
}
const SITES = [['Email', '#3E7CC9'], ['Bank', '#2E9E5B'], ['Amazon', '#F2B233'], ['Netflix', '#D62839'], ['Instagram', '#8E5EA2'], ['eBay', '#E87A8C'], ['Council tax', '#5B6577'], ['Gym', '#C98A00']];
/** 2D grid of site tiles; q: question marks; hub: one key linking them all; red: tiles turn red */
function siteGrid(k, o = {}) {
  SITES.forEach(([n, c], i) => { const kk = clamp(k * 3 - i * 0.18); if (kk <= 0) return; const x = 200 + (i % 2) * 680, y = 660 + Math.floor(i / 2) * 170;
    ctx.save(); ctx.globalAlpha = clamp(kk * 2); ctx.translate(x, y); const s = eob(clamp(kk)); ctx.scale(s, s);
    const red = o.red && o.red(i); ctx.fillStyle = red ? '#FDE3E6' : 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.roundRect(-150, -55, 300, 110, 28); ctx.fill(); ctx.shadowBlur = 0;
    if (red) { ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.stroke(); }
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(-100, 0, 30, 0, 7); ctx.fill(); T(ctx, n, -55, 2, n.length > 7 ? 30 : 38, INK, 900);
    if (o.q) { ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(150, -50, 30, 0, 7); ctx.fill(); T(ctx, '?', 150, -48, 42, '#FFFFFF', 900, 'center'); } ctx.restore(); });
  if (o.hub > 0) { const hk = clamp(o.hub); ctx.save(); SITES.forEach((_, i) => { const x = 200 + (i % 2) * 680, y = 660 + Math.floor(i / 2) * 170, e = clamp(hk * 2 - i * 0.12);
      if (e <= 0) return; ctx.strokeStyle = o.red ? RED : YEL; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(540, 915); ctx.lineTo(lerp(540, x + (x < 540 ? 150 : -150), e), lerp(915, y, e)); ctx.stroke(); });
    ctx.fillStyle = YEL; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 24; ctx.beginPath(); ctx.roundRect(390, 860, 300, 110, 55); ctx.fill(); ctx.shadowBlur = 0; T(ctx, '🔑 Liverpool1', 540, 917, 40, INK, 900, 'center'); ctx.restore(); }
}
// ── laptop screens (880 x 560) ──
const bar = (g, w, title, col = '#F1F3F7') => { g.fillStyle = col; g.fillRect(0, 0, w, 64); T(g, title, 28, 33, 28, INK, 800); };
function leak(g, w, h, t) {
  g.fillStyle = '#0E1420'; g.fillRect(0, 0, w, h); bar(g, w, '', '#1C2638'); T(g, 'shopnow_customers_LEAKED.txt', 28, 33, 28, '#FF9AA5', 800);
  const off = (t * 70) % 46; for (let i = 0; i < 12; i++) { const y = 100 + i * 46 - off; if (y < 80) continue; const me = i === 6;
    const u = me ? 'tom.w@email.com  :  Liverpool1' : `${'abcdefghijklmnop'[(i * 5) % 16]}***${i}@mail.com  :  ${['sunshine1', 'Password!', 'qwerty12', 'chelsea9', 'dragon77'][i % 5]}`;
    if (me) { g.fillStyle = 'rgba(214,40,57,0.55)'; g.fillRect(0, y - 22, w, 44); } T(g, u, 36, y, 28, me ? '#FFFFFF' : '#5CF29B', 700); }
}
function tryLogin(g, w, h, site, k, col) {
  g.fillStyle = '#EEF3FA'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(180, 30, 520, 500, 24); g.fill();
  g.fillStyle = col; g.beginPath(); g.roundRect(180, 30, 520, 90, [24, 24, 0, 0]); g.fill(); T(g, site, 440, 76, 38, '#FFF', 900, 'center');
  T(g, 'tom.w@email.com', 440, 175, 30, INK, 700, 'center');
  const pw = 'Liverpool1'.slice(0, Math.ceil(10 * clamp(k * 2.2))); g.strokeStyle = '#C3CBD8'; g.lineWidth = 3; g.beginPath(); g.roundRect(230, 215, 420, 64, 12); g.stroke(); T(g, pw, 252, 249, 30, INK, 800);
  if (k > 0.55) { g.fillStyle = '#FDE3E6'; g.beginPath(); g.roundRect(220, 330, 440, 130, 18); g.fill(); T(g, '✓ Signed in', 440, 375, 38, RED, 900, 'center'); T(g, '(not by Tom)', 440, 425, 28, RED, 700, 'center'); }
}
// ── phone screens (360 x 740) ──
function store(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, 'App Store / Google Play', w / 2, 80, 18, '#5B6577', 700, 'center');
  g.fillStyle = BW; g.beginPath(); g.roundRect(30, 120, 110, 110, 26); g.fill(); T(g, '🛡', 85, 177, 56, '#FFF', 700, 'center');
  T(g, 'Bitwarden', 160, 150, 28, INK, 900); T(g, 'Password Manager', 160, 186, 18, '#5B6577', 700);
  const got = k > 0.6; g.fillStyle = got ? GREEN : BW; g.beginPath(); g.roundRect(160, 204, 150, 44, 22); g.fill(); T(g, got ? 'Installed ✓' : 'GET · Free', 235, 227, 18, '#FFF', 900, 'center');
  if (k > 0 && !got) { g.fillStyle = 'rgba(0,0,0,0.22)'; g.beginPath(); g.arc(235, 227, 34 * clamp(k * 2), 0, 7); g.fill(); }
  g.fillStyle = '#F4F6FA'; g.beginPath(); g.roundRect(20, 290, w - 40, 400, 20); g.fill(); T(g, 'FREE', w / 2, 400, 80, GREEN, 900, 'center'); T(g, 'password manager', w / 2, 470, 24, INK, 800, 'center');
}
function master(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = BW; g.fillRect(0, 0, w, 140); T(g, '🛡 Bitwarden', w / 2, 90, 30, '#FFF', 900, 'center');
  T(g, 'Create account', 30, 200, 28, INK, 900); T(g, 'Master password', 30, 260, 20, '#5B6577', 800);
  g.strokeStyle = BW; g.lineWidth = 3; g.beginPath(); g.roundRect(30, 280, w - 60, 60, 12); g.stroke();
  T(g, '•'.repeat(Math.ceil(20 * clamp(k * 1.3))), 46, 311, 24, INK, 800);
  const sk = clamp(k * 1.3); g.fillStyle = '#E4E7EE'; g.beginPath(); g.roundRect(30, 362, w - 60, 16, 8); g.fill(); g.fillStyle = sk > 0.8 ? GREEN : sk > 0.4 ? '#C98A00' : RED; g.beginPath(); g.roundRect(30, 362, (w - 60) * sk, 16, 8); g.fill();
  T(g, sk > 0.8 ? 'Strong ✓' : 'Weak', 30, 400, 20, sk > 0.8 ? GREEN : RED, 900); T(g, 'Long, and only you know it', 30, 450, 19, '#5B6577', 700);
}
function addLogin(g, w, h, k) { // 0-0.3 vault + Add, 0.3-0.55 type menu (Login), 0.55-1 form fills + Save
  g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); g.fillStyle = BW; g.fillRect(0, 0, w, 120); T(g, 'My vault', 24, 78, 30, '#FFF', 900);
  const addHi = k > 0.12 && k < 0.3; g.fillStyle = addHi ? YEL : '#FFFFFF'; g.beginPath(); g.arc(w - 50, 72, 28, 0, 7); g.fill(); T(g, '+', w - 50, 73, 40, BW, 900, 'center');
  if (k < 0.3) { T(g, 'No items yet', w / 2, 360, 24, '#8A93A6', 700, 'center'); if (addHi) T(g, 'Add', w - 50, 130, 18, INK, 900, 'center'); return; }
  if (k < 0.55) { g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFF'; g.beginPath(); g.roundRect(0, 380, w, 360, 26); g.fill();
    ['Login', 'Card', 'Identity', 'Note'].forEach((t, i) => { const y = 430 + i * 72, hl = i === 0 && k > 0.4; if (hl) { g.fillStyle = '#D6E6FA'; g.fillRect(0, y - 32, w, 64); } T(g, t, 40, y, 26, hl ? BW : INK, hl ? 900 : 700); }); return; }
  const f = clamp((k - 0.55) / 0.35); T(g, 'New login', 24, 170, 26, INK, 900);
  [['Name', 'My email'], ['Username', 'tom.w@email.com'], ['Password', '••••••••••••••']].forEach(([l, v], i) => { const y = 210 + i * 110, kk = clamp(f * 3 - i);
    T(g, l, 24, y, 18, '#5B6577', 800); g.fillStyle = '#FFF'; g.strokeStyle = kk > 0 ? BW : '#D5DAE3'; g.lineWidth = 3; g.beginPath(); g.roundRect(24, y + 16, w - 48, 54, 12); g.fill(); g.stroke(); T(g, v.slice(0, Math.ceil(v.length * kk)), 40, y + 44, 20, INK, 700); });
  const sv = k > 0.92; g.fillStyle = sv ? GREEN : BW; g.beginPath(); g.roundRect(24, 580, w - 48, 64, 32); g.fill(); T(g, sv ? 'Saved ✓' : 'Save', w / 2, 613, 24, '#FFF', 900, 'center');
}
function vault(g, w, h, n) {
  g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); g.fillStyle = BW; g.fillRect(0, 0, w, 120); T(g, 'My vault', 24, 78, 30, '#FFF', 900); T(g, `${Math.round(n)} items`, w - 24, 80, 18, '#D6E6FA', 800, 'right');
  for (let i = 0; i < Math.min(9, Math.round(n)); i++) { const [s, c] = SITES[i % SITES.length], y = 140 + i * 64; g.fillStyle = '#FFF'; g.fillRect(12, y, w - 24, 58); g.fillStyle = c; g.beginPath(); g.arc(42, y + 29, 16, 0, 7); g.fill(); T(g, s, 72, y + 22, 20, INK, 800); T(g, '••••••••••••', 72, y + 43, 14, '#8A93A6', 700); T(g, '🔒', w - 40, y + 29, 20, INK, 700, 'center'); }
}
function forgot(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = BW; g.fillRect(0, 0, w, 140); T(g, '🛡 Bitwarden', w / 2, 90, 30, '#FFF', 900, 'center');
  T(g, 'Forgot master password?', w / 2, 230, 24, BW, 900, 'center');
  if (k > 0.3) { g.fillStyle = '#FDE3E6'; g.beginPath(); g.roundRect(24, 290, w - 48, 260, 20); g.fill(); T(g, '✗', w / 2, 360, 70, RED, 900, 'center'); T(g, 'Bitwarden can\'t', w / 2, 440, 26, RED, 900, 'center'); T(g, 'reset it for you', w / 2, 480, 26, RED, 900, 'center'); }
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); seriesPill(SERIES); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.28, warm: 0.03 };
  const R = CY.studyRoom(E); const LT = R.laptop;
  const tom = new Human({ skin: '#C68A64', shirt: '#F2B233', pants: '#2B3550', hair: '#2A1A10', iris: '#3A2618' }); tom.group.position.set(0.3, 0, -0.2); tom.group.rotation.y = Math.PI; R.scene.add(tom.group);
  const seated = (o = {}) => { tom.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, shL: [42, 0, 10], shR: [42, 0, 10], elL: 55, elR: 55, spine: [6, 0, 0], head: [8, 0, 0], ...o }); tom.hips.position.y = 0.66; };
  const typing = (lt) => { const a = Math.sin(lt * 18) * 4; seated({ shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); };
  const inside = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const headW = () => tom.head.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.12, 0));
  const face = (lt, d, o = {}) => { seated(o); const Hh = headW(); cam.position.copy(lerpV(V3(0.05, 1.15, -1.55), V3(0.2, 1.2, -1.3), eio(lt / d))); cam.lookAt(Hh.x, Hh.y - 0.06, Hh.z); inside(cam.position.distanceTo(Hh), { aperture: 0.004 }); };
  const card = (fn, k = 1) => { if (k <= 0) return; const sc = lerp(0.92, 1, eob(clamp(k))); ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(540, 800); ctx.scale(sc, sc);
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.fillStyle = '#1E2229'; ctx.beginPath(); ctx.roundRect(-505, -330, 1010, 660, 34); ctx.fill(); ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.roundRect(-480, -306, 960, 611, 14); ctx.clip(); ctx.translate(-480, -306); ctx.scale(960 / 880, 611 / 560); fn(ctx, 880, 560); ctx.restore(); };
  const scr = (lt, d, fn) => { LT.draw(fn); cam.position.copy(lerpV(V3(1.0, 1.6, 0.3), V3(0.72, 1.42, -0.1), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); inside(1.3, { aperture: 0.005, maxblur: 0.012 }); card(fn, seg(lt, 0, 0.25)); };
  const blurRoom = (t) => { seated(); const a = 0.15 * Math.sin(t * 0.3); cam.position.set(1.9 - a, 1.55, 1.2 - a); cam.lookAt(-0.1, 0.95, -0.85); inside(5, { aperture: 0.012, maxblur: 0.016 }); };
  const desk = (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#3E7CC9'); gr.addColorStop(1, '#7FC1E8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); };

  // 0 · HOOK: frame 1 question card; site tiles pop with "?" (which password was it?)
  { const st = cut(0), pw = Wd('passwords', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: hook HOW MANY PASSWORDS DO YOU REMEMBER?; blurred room; 8 site tiles pop in, each with a red "?"', draw(lt, d, t) {
      LT.draw(desk); blurRoom(t); hookCard('HOW MANY PASSWORDS', 'DO YOU REMEMBER?', 1); siteGrid(seg(lt, 0.2, d), { q: true });
    } });
    cue(st, 'pop', { gain: 0.6 }); for (let i = 0; i < 8; i++) cue(st + 0.3 + i * 0.2, 'tock', { gain: 0.3 }); }

  // 1 · Tom remembers one. For everything. (face, then one key wired to every tile)
  { const st = cut(1), on = Wd('one', 1) - st, ev = Wd('everything', 1) - st;
    add({ id: 'S02', at: st, note: 'front: Tom smiles at his laptop; on "everything" one yellow key (Liverpool1) wires to all 8 tiles; pill 1 PASSWORD = EVERY ACCOUNT', draw(lt, d, t) {
      LT.draw(desk); if (lt < ev - 0.15) { face(lt, d, { head: [6, 0, 0], lid: 0.05 }); pill('TOM REMEMBERS ONE', 540, 330, eob(seg(lt, on - 0.1, on + 0.2)), '#FFFFFF'); }
      else { blurRoom(t); siteGrid(1, { hub: seg(lt, ev - 0.1, ev + 0.5) }); pill('1 PASSWORD = EVERY ACCOUNT', 540, 330, eob(seg(lt, ev - 0.1, ev + 0.2)), '#FFD43B', 'rgba(12,14,20,0.8)', 50); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + ev, 'zip', { gain: 0.5 }); }

  // 2 · so when one shop leaks it... (leaked file scrolls, Tom's line turns red; hold in the pause = music drop)
  { const st = cut(2), lk = Wd('leaks', 2) - st;
    add({ id: 'S03', at: st, note: 'laptop card: ShopNow leaked customer list scrolls, Tom\'s line (Liverpool1) highlighted red on "leaks"; slow push, music drops in the pause', draw(lt, d, t) {
      typing(0); scr(lt, d, (g, w, h) => leak(g, w, h, Math.min(lt, lk + 0.3)));
      pill('ONE SHOP GETS HACKED', 540, 330, eob(seg(lt, 0.1, 0.4)), '#FF8A8A'); stamp('LEAKED', 540, 1260, seg(lt, lk, lk + 0.25), 90);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + lk, 'alarm', { dur: 0.6, gain: 0.25 }); cue(Le(2) + 0.02, 'drop', { dur: 0.6 }); }

  // 3 · criminals try it on his email. And his bank. (sign-ins succeed, then every tile goes red)
  { const st = cut(3), em = Wd('email', 3) - st, bk = Wd('bank', 3) - st - 0.08;
    add({ id: 'S04', at: st, note: 'laptop card: email sign-in with Liverpool1 succeeds (not by Tom); cut on "bank": bank sign-in, then the tile grid all red', draw(lt, d, t) {
      typing(0);
      if (lt < bk) scr(lt, bk, (g, w, h) => tryLogin(g, w, h, 'Email', seg(lt, 0.05, em + 0.4), '#3E7CC9'));
      else { const l2 = lt - bk; if (l2 < 1.2) scr(l2, 1.2, (g, w, h) => tryLogin(g, w, h, 'MyBank', seg(l2, 0, 0.7), '#2E9E5B')); else { blurRoom(t); siteGrid(1, { hub: 1, red: () => true }); } }
      pill('CRIMINALS TRY IT EVERYWHERE', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FF8A8A', 'rgba(12,14,20,0.8)', 50);
    } });
    cue(st, 'slam', { gain: 0.5 }); cue(st + em, 'pop', { gain: 0.5 }); cue(st + bk, 'whoosh', { gain: 0.4 }); cue(st + bk + 0.6, 'thud', { gain: 0.6 }); cue(st + bk + 1.2, 'slam', { gain: 0.4 }); }

  // 4 · Day three: get a password manager, like free Bitwarden
  { const st = cut(4), dy = Wd('day', 4) - st, bw = Wd('bitwarden', 4) - st - 0.15;
    add({ id: 'S05', at: st, note: 'front: Tom sits up; DAY 3 / GET A PASSWORD MANAGER card; cut on "Bitwarden": phone2d app store, Bitwarden GET · Free → Installed', draw(lt, d, t) {
      LT.draw(desk);
      if (lt < bw) { const k = seg(lt, 0.1, 0.6); face(lt + 1, d + 1, { spine: [6 - 6 * k, 0, 0], head: [8 - 10 * k, 0, 0] }); titleCard('DAY 3', 'GET A PASSWORD MANAGER', seg(lt, dy - 0.1, dy + 0.3), GREEN, 1000); }
      else { blurRoom(t); phone2d(540, 860, 1.0, (g, w, h) => store(g, w, h, seg(lt, bw + 0.3, d))); pill('BITWARDEN · FREE', 540, 330, eob(seg(lt, bw, bw + 0.3)), '#7CE0A3'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy, 'thud', { gain: 0.6 }); cue(st + bw, 'whoosh', { gain: 0.4 }); cue(st + bw + 0.5, 'pop', { gain: 0.5 }); }

  // 5 · set one strong master password. Tap Add, then Login, save your email.
  { const st = cut(5), tp = Wd('tap', 5) - st - 0.08, ad = Wd('add', 5) - st, lg = Wd('login', 5) - st, sv = Wd('save', 5) - st;
    add({ id: 'S06', at: st, note: 'phone2d: master password types in, bar goes Strong; cut on "Tap": vault + Add highlighted, Login picked on "Login", form fills and Saved ✓ on "save"', draw(lt, d, t) {
      blurRoom(t + 2);
      if (lt < tp) { phone2d(540, 860, 1.0, (g, w, h) => master(g, w, h, seg(lt, 0.2, tp - 0.2))); pill('1 STRONG MASTER PASSWORD', 540, 330, eob(seg(lt, 0.1, 0.4)), '#FFD43B'); }
      else { const k = lt < ad ? 0.05 : lt < lg ? lerp(0.15, 0.29, seg(lt, ad, lg - 0.2)) : lt < sv ? lerp(0.35, 0.5, seg(lt, lg, lg + 0.3)) : lerp(0.56, 1, seg(lt, sv - 0.2, d - 0.3));
        phone2d(540, 860, lerp(1.0, 1.06, seg(lt, tp, d)), (g, w, h) => addLogin(g, w, h, k));
        pill(lt < lg ? 'TAP ADD (+)' : lt < sv ? '› LOGIN' : 'SAVE YOUR EMAIL', 540, 330, 1, '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + tp, 'whoosh', { gain: 0.4 }); cue(st + ad, 'tock', { gain: 0.8 }); cue(st + lg, 'tock', { gain: 0.8 }); cue(Le(5) - 0.5, 'pop', { gain: 0.5 }); }

  // 6 · never lose that master password. Bitwarden can't reset it. (vault fills; then the forgot screen with a red ✗)
  { const st = cut(6), bw = Wd('bitwarden', 6) - st - 0.1;
    add({ id: 'S07', at: st, note: 'phone2d: vault fills to dozens of items (it remembers the rest); cut on "Bitwarden": Forgot master password? → red ✗ can\'t reset', draw(lt, d, t) {
      blurRoom(t + 4);
      if (lt < bw) { phone2d(540, 860, 1.0, (g, w, h) => vault(g, w, h, lerp(1, 64, eo(seg(lt, 0, bw))))); pill('NEVER LOSE THE MASTER ONE', 540, 330, eob(seg(lt, 0.4, 0.7)), '#FFD43B'); }
      else { phone2d(540, 860, 1.02, (g, w, h) => forgot(g, w, h, seg(lt, bw, bw + 0.6))); pill("BITWARDEN CAN'T RESET IT", 540, 330, eob(seg(lt, bw + 0.2, bw + 0.5)), '#FF8A8A'); }
    } });
    for (let i = 0; i < 8; i++) cue(st + 0.1 + i * 0.12, 'tock', { gain: 0.25 }); cue(st + bw, 'whoosh', { gain: 0.4 }); cue(st + bw + 0.3, 'slam', { gain: 0.5 }); }

  // 7 · comment VAULT (+ the send prompt on screen)
  { const st = cut(7), ky = Wd('vault', 7) - st;
    add({ id: 'S08', at: st, note: 'blurred room; COMMENT VAULT card; SEND THIS to someone with one password pill', draw(lt, d, t) {
      blurRoom(t); commentCard('VAULT', seg(lt, ky - 0.4, ky + 0.6), "I'll DM you the steps");
      pill('↗ SEND TO A ONE-PASSWORD FRIEND', 540, 1290, eob(seg(lt, 0.9, 1.2)), '#FFD43B', 'rgba(12,14,20,0.8)', 48);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 5; i++) cue(st + ky - 0.25 + i * 0.07, 'tock', { gain: 0.35 }); }

  // 8 · tomorrow, Day four: can you get back in if you're locked out?
  { const st = cut(8), fr = Wd('four', 8) - st;
    add({ id: 'S09', at: st, note: 'over the shoulder, vault on the laptop; card TOMORROW · DAY 4 / LOCKED OUT? GET BACK IN', draw(lt, d, t) {
      typing(0); LT.draw((g, w, h) => { g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); g.fillStyle = BW; g.fillRect(0, 0, w, 90); T(g, 'My vault · 64 items', 30, 46, 34, '#FFF', 900); });
      cam.position.copy(lerpV(V3(0.95, 1.62, 0.25), V3(0.75, 1.48, -0.05), eio(lt / d))); cam.lookAt(0.3, 0.92, -1.0); inside(1.4, { aperture: 0.002 });
      const k = seg(lt, fr - 0.3, fr + 0.2); if (k > 0) { ctx.save(); const y = lerp(880, 800, eo(clamp(k * 2))); ctx.globalAlpha = clamp(k * 3);
        ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(90, y - 230, 900, 460, 46); ctx.fill(); ctx.shadowBlur = 0;
        T(ctx, 'TOMORROW · DAY 4', 540, y - 120, 66, INK, 900, 'center'); T(ctx, 'LOCKED OUT?', 540, y + 10, 84, GREEN, 900, 'center'); T(ctx, 'HOW TO GET BACK IN', 540, y + 115, 66, GREEN, 900, 'center'); ctx.restore(); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + fr, 'thud', { gain: 0.5 }); }

  // 9 · follow
  { const st = cut(9);
    add({ id: 'S10', at: st, note: 'wide room, slow pull back; FOLLOW @SecureWithVikash', draw(lt, d, t) {
      seated({ spine: [-6, 0, 0], head: [-6, 12, 0] }); LT.draw(desk);
      cam.position.copy(lerpV(V3(1.3, 1.7, 1.6), V3(1.6, 1.95, 2.4), eio(lt / d))); cam.lookAt(0.3, 1.0, -0.7); inside(2.4, { aperture: 0.0015 });
      pill('FOLLOW', 540, 1030, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 1180, eob(seg(lt, 0.3, 0.6)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.15, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
