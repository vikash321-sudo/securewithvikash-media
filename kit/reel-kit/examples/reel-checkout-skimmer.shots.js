// SCAM ALERT · REAL SHOP, STOLEN CARD (checkout skimmer, Boxing Day sales) : SecureWithVikash, Deep Dive 3D (bright study room, x-ray of the checkout page, sunny house front).
// Frame 1 = a real-looking checkout page with a padlock + REAL SHOP, REAL WEBSITE / WOULD YOU PAY HERE?; SCAM ALERT pill from 3 s.
// Amy, the shop and every number are made up. Sources: BleepingComputer 23 Dec 2026 (Sansec: DigiCert, Barnes & Noble scripts), Cybernews 23 Dec 2026.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, screenCard, finger, longHair, walkPose, sit } from './core/reelkit.js';

const CARD = '4929 1234 5678 9012', CVV = '123';
/** checkout page (880x560): n digits typed, cv = CVV typed, xr = x-ray amount (hidden code shows) */
function checkout(g, w, h, n = 0, cv = 0, xr = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#E9EDF3'; g.fillRect(0, 0, w, 64); rr(g, 120, 14, w - 240, 36, 18, '#FFFFFF'); T(g, '🔒 www.realshop.co.uk/checkout', w / 2, 33, 20, '#3D4658', 700, 'center');
  rr(g, 30, 84, 300, 46, 23, RED); T(g, 'BOXING DAY SALE −50%', 180, 108, 22, '#FFF', 900, 'center'); T(g, 'Checkout', 30, 168, 38, INK, 900); T(g, 'Coat  £49.99', w - 30, 168, 28, INK, 800, 'right');
  T(g, 'Card number', 30, 224, 22, '#6B7385', 700); rr(g, 30, 240, w - 60, 64, 12, '#F3F5F9'); T(g, CARD.slice(0, n), 52, 273, 32, INK, 800);
  T(g, 'Expiry', 30, 340, 22, '#6B7385', 700); rr(g, 30, 356, 260, 64, 12, '#F3F5F9'); T(g, n >= CARD.length ? '08/29' : '', 52, 389, 32, INK, 800);
  T(g, 'Security code', 320, 340, 22, '#6B7385', 700); rr(g, 320, 356, 200, 64, 12, cv > 0 && xr > 0 ? '#FDE8EA' : '#F3F5F9'); T(g, CVV.slice(0, Math.ceil(3 * clamp(cv))), 342, 389, 32, cv > 0 && xr > 0 ? RED : INK, 800);
  rr(g, 30, 450, w - 60, 70, 35, '#2E9E5B'); T(g, 'Pay £49.99', w / 2, 486, 30, '#FFF', 900, 'center');
  if (xr > 0) { // x-ray: the hidden script glows red under the page and copies the fields
    g.save(); g.globalAlpha = 0.86 * clamp(xr * 2); g.fillStyle = '#0B1620'; g.fillRect(0, 64, w, h - 64); g.restore();
    g.save(); g.globalAlpha = clamp(xr * 2); g.strokeStyle = '#4FD1E8'; g.lineWidth = 2; [[30, 240, w - 60, 64], [30, 356, 260, 64], [320, 356, 200, 64]].forEach(([x, y, a, b]) => { g.strokeRect(x, y, a, b); }); T(g, CARD, 52, 273, 32, '#4FD1E8', 800); T(g, '08/29', 52, 389, 32, '#4FD1E8', 800); T(g, CVV, 342, 389, 32, '#FF5A6A', 900);
    g.shadowColor = '#FF2A3A'; g.shadowBlur = 30; rr(g, 560, 360, 290, 150, 18, '#3A0E14'); g.shadowBlur = 0; g.strokeStyle = '#FF3B4E'; g.lineWidth = 3; g.strokeRect(560, 360, 290, 150); T(g, '<hidden code>', 705, 395, 24, '#FF8A96', 900, 'center'); T(g, 'copying…', 705, 440, 26, '#FFFFFF', 800, 'center');
    const p = (xr * 3) % 1; for (let i = 0; i < 6; i++) { const q = (p + i / 6) % 1; T(g, String((i * 7 + 3) % 10), lerp(200, 640, q), lerp(275, 440, q) - Math.sin(q * 3.14) * 60, 26, '#FFD43B', 900, 'center'); }
    g.restore();
  }
}
/** three real-looking browser windows with a red "skimmer found" flag */
function sites(lt, a) {
  const L3 = [['Online shop', '🛍️'], ['Bookshop', '📚'], ['Security firm', '🔐']];
  L3.forEach(([name, ic], i) => { const k = seg(lt, a + i * 0.25, a + i * 0.25 + 0.3); if (k <= 0) return; ctx.save(); const x = 540, y = 720 + i * 220; ctx.globalAlpha = clamp(k * 3); ctx.translate(x, y); ctx.scale(eob(k), eob(k));
    ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 30; rr(ctx, -400, -90, 800, 180, 26, '#FFFFFF'); ctx.shadowBlur = 0; rr(ctx, -400, -90, 800, 44, 22, '#E9EDF3'); T(ctx, '🔒 real website', -370, -68, 22, '#3D4658', 700);
    T(ctx, ic + ' ' + name, -370, 10, 44, INK, 900); rr(ctx, 90, -14, 290, 64, 32, RED); T(ctx, '⚠ skimmer found', 235, 18, 28, '#FFF', 900, 'center'); ctx.restore(); });
}
/** bank app (360x740): mode 0 cards menu, 1 virtual card made, 2 spending limit */
function bank(g, w, h, mode, k, tap = 0) {
  g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, w, h); g.fillStyle = '#1F3A5F'; g.fillRect(0, 0, w, 120); T(g, 'Your bank app', 24, 76, 28, '#FFF', 900); T(g, 'Cards', 24, 170, 30, INK, 900);
  rr(g, 24, 200, w - 48, 170, 22, '#2B3F63'); T(g, 'Main card', 46, 240, 22, '#BFD0E6', 700); T(g, '•••• 9012', 46, 320, 30, '#FFF', 900);
  if (mode === 0) { rr(g, 24, 400, w - 48, 74, 37, '#FFFFFF'); T(g, '＋ One-time virtual card', w / 2, 438, 24, INK, 900, 'center'); if (tap > 0) finger(g, w / 2, 438, tap); }
  if (mode === 1) { g.save(); g.globalAlpha = clamp(k * 3); rr(g, 24, 400, w - 48, 170, 22, '#2E9E5B'); T(g, 'Virtual · single use', 46, 440, 22, '#E0F5E8', 800); T(g, '•••• 4471', 46, 500, 30, '#FFF', 900); T(g, '✓ Card number changes after one buy', 46, 546, 17, '#E0F5E8', 800); g.restore(); }
  if (mode === 2) { rr(g, 24, 400, w - 48, 200, 22, '#FFFFFF'); T(g, 'Online spending limit', 46, 440, 24, INK, 900); const v = Math.round(lerp(500, 100, clamp(k))); T(g, '£' + v, 46, 500, 44, GREEN, 900); rr(g, 46, 550, w - 92, 12, 6, '#DDE2EA'); rr(g, 46, 550, (w - 92) * v / 500, 12, 6, GREEN); g.fillStyle = '#FFF'; g.beginPath(); g.arc(46 + (w - 92) * v / 500, 556, 16, 0, 7); g.fill(); g.strokeStyle = GREEN; g.lineWidth = 4; g.stroke(); }
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const look = { skin: '#8D5A3B', shirt: '#E0A100', pants: '#2A3550', hair: '#1A1009', iris: '#2A1A10' };
  const R = CY.studyRoom(E), amy = new Human(look); R.scene.add(amy.group); longHair(amy, look.hair);
  const HF = CY.houseFront(E, { doorNum: '26' }), amy2 = new Human(look); HF.scene.add(amy2.group); longHair(amy2, look.hair);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (o = {}) => { amy.group.position.set(0.3, 0, -0.2); amy.group.rotation.set(0, Math.PI, 0); sit(amy, o); };
  const blurRoom = (t, x = {}) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016, ...x }); };
  const over = (lt, d, o = {}) => { seat({ head: [14, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.1, 1.66, 0.5), V3(0.85, 1.55, 0.15), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.95, -1.0); room(1.45); };
  const face = (lt, d, o = {}) => { seat({ head: [10, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.8, 1.49, -1.36), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65); };

  // 0 · Real shop, real website. Would you type your card in here?
  { const st = cut(0);
    add({ id: 'S01', at: st, note: 'frame 1: room soft; the checkout page of a real-looking shop (padlock, BOXING DAY SALE −50%, empty card fields) as a card; hook REAL SHOP, REAL WEBSITE / WOULD YOU PAY HERE?', draw(lt, d, t) {
      blurRoom(t); R.laptop.draw((g, w, h) => checkout(g, w, h)); screenCard((g, w, h) => checkout(g, w, h), 1, 1010 - lt * 6); hookCard('REAL SHOP, REAL WEBSITE', 'WOULD YOU PAY HERE?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); }

  // 1 · Amy spots a Boxing Day deal, and types her card at checkout.
  { const st = cut(1), bx = Wd('boxing', 1) - st, ty = Wd('types', 1) - st;
    add({ id: 'S02', at: st, note: 'Amy at her laptop, smiling (pill BOXING DAY DEAL on "Boxing"); then over the shoulder the checkout card: her card number types in digit by digit from "types"; pill AT CHECKOUT', draw(lt, d, t) {
      const n = Math.floor(CARD.length * seg(lt, ty, d - 0.1)); const f = (g, w, h) => checkout(g, w, h, n, n >= CARD.length ? 1 : 0); R.laptop.draw(f);
      if (lt < ty - 0.2) { face(lt, ty, { head: [4, 10, 0] }); pill('BOXING DAY DEAL', 540, 340, eob(seg(lt, bx - 0.15, bx + 0.15)), INK, YEL, 64); }
      else { const a = Math.sin(t * 18) * 5; over(lt - ty, d - ty, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); screenCard(f, 1, 960); pill('AT CHECKOUT', 540, 400, 1, '#FFFFFF', DARK, 60); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + bx, 'pop', { gain: 0.4 }); for (let i = 0; i < 10; i++) cue(st + ty + i * 0.16, 'tock', { gain: 0.18 }); }

  // 2 · But hidden code on the page copies every number, even the code on the back.
  { const st = cut(2), hi = Wd('hidden', 2) - st, cp = Wd('copies', 2) - st, bk = Wd('back', 2) - st;
    add({ id: 'S03', at: st, note: 'x-ray: the checkout card turns dark cyan glass; a red glowing <hidden code> box under the page; yellow digits fly from the card fields into it ("copying…") from "copies"; the 3-digit security code glows red on "back"; pills HIDDEN CODE, then EVEN THE CODE ON THE BACK', draw(lt, d, t) {
      blurRoom(t + 2, { exposure: 0.8 }); screenCard((g, w, h) => checkout(g, w, h, CARD.length, 1, seg(lt, hi - 0.3, hi + 0.2) * 0.5 + Math.max(0, lt - cp) * 0.6), 1, 980);
      if (lt < bk - 0.3) pill('HIDDEN CODE', 540, 400, eob(seg(lt, hi - 0.2, hi + 0.1)), '#FFFFFF', RED, 70);
      else pill('EVEN THE CODE ON THE BACK', 540, 400, eob(seg(lt, bk - 0.3, bk)), '#FFFFFF', RED, 52);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + hi - 0.2, 'zip', { gain: 0.35 }); cue(st + cp, 'sparkle', { gain: 0.3 }); cue(st + bk - 0.3, 'pop', { gain: 0.45 }); }

  // 3 · It's not a fake shop. Researchers found this on big, real websites this week.
  { const st = cut(3), no = Wd('not', 3) - st, re = Wd('researchers', 3) - st, wk = Wd('week', 3) - st;
    add({ id: 'S04', at: st, note: 'Amy looks at her screen, worried; stamp NOT A FAKE SHOP on "not"; then three real-looking browser windows (online shop, bookshop, security firm) pop in, each flagged ⚠ skimmer found, from "researchers"; pill THIS WEEK (yellow) on "week"', draw(lt, d, t) {
      if (lt < re - 0.2) { face(lt, re, { head: [16, -6, 4] }); stamp('NOT A FAKE SHOP', 540, 420, seg(lt, no - 0.1, no + 0.2), 80, RED); }
      else { blurRoom(t + 4); pill('FOUND ON BIG, REAL WEBSITES', 540, 400, eob(seg(lt, re - 0.2, re + 0.1)), '#FFFFFF', DARK, 50); sites(lt, re); pill('THIS WEEK', 540, 515, eob(seg(lt, wk - 0.3, wk)), INK, YEL, 60); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + no - 0.1, 'pop', { gain: 0.4 }); for (let i = 0; i < 3; i++) cue(st + re + i * 0.25, 'pop', { gain: 0.3 }); cue(st + wk - 0.3, 'tock', { gain: 0.35 }); }

  // 4 · So use a one-time virtual card from your bank app, or set a spending limit.
  { const st = cut(4), on = Wd('one-time', 4) - st, sp = Wd('spending', 4) - st;
    add({ id: 'S05', at: st, note: 'room soft; Amy\'s bank app on a phone: tap + One-time virtual card, a green single-use card appears (pill ONE-TIME VIRTUAL CARD); then on "spending" the online spending limit slides from £500 to £100 (pill SET A SPENDING LIMIT)', draw(lt, d, t) {
      blurRoom(t + 6);
      if (lt < sp - 0.3) { const made = lt > on + 0.3; phone2d(540, 960, 0.98, (g, w, h) => bank(g, w, h, made ? 1 : 0, seg(lt, on + 0.3, on + 0.6), seg(lt, on - 0.1, on + 0.3))); pill('ONE-TIME VIRTUAL CARD', 540, 340, eob(seg(lt, on - 0.2, on + 0.1)), '#FFFFFF', GREEN, 56); }
      else { phone2d(540, 960, 0.98, (g, w, h) => bank(g, w, h, 2, seg(lt, sp, d - 0.2))); pill('SET A SPENDING LIMIT', 540, 340, eob(seg(lt, sp - 0.3, sp)), '#FFFFFF', GREEN, 58); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + on - 0.1, 'pop', { gain: 0.4 }); cue(st + on + 0.3, 'sparkle', { gain: 0.35 }); cue(st + sp - 0.3, 'whoosh', { gain: 0.35 }); }

  // 5 · Comment CHECKOUT and I'll show you how.
  { const st = cut(5), ky = Wd('checkout', 5) - st;
    add({ id: 'S06', at: st, note: 'room soft; COMMENT CHECKOUT card ("I\'ll DM you how")', draw(lt, d, t) { blurRoom(t + 8); commentCard('CHECKOUT', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you how"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); }

  // 6 · Send this to someone hitting the sales. Follow for more.
  { const st = cut(6), se = Wd('send', 6) - st, fo = Wd('follow', 6) - st;
    add({ id: 'S07', at: st, note: 'sunny street: Amy walks away from her front door (26) towards us, relaxed; pill SEND THIS TO A SALES SHOPPER, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      amy2.group.rotation.set(0, 0, 0); amy2.group.position.set(0.1, 0, 0.6 + lt * 0.55); walkPose(amy2, lt * 5); cam.position.set(0.5, 1.6, 8.2 + lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) { pill('SEND THIS TO', 540, 340, eob(seg(lt, se - 0.1, se + 0.2)), '#FFFFFF', DARK, 64); pill('A SALES SHOPPER 🛍️', 540, 470, eob(seg(lt, se + 0.2, se + 0.5)), INK, YEL, 58); }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + se, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
