// SCAM ALERT · THE CHRISTMAS PUPPY SCAM (Santander pet-scam warning 2026; Defra "see it with its mum") : SecureWithVikash, Deep Dive 3D (bright study room, dim scammer room, sunny house front).
// Frame 1 = a puppy advert on Amy's phone "Deposit £200" + WOULD YOU PAY A DEPOSIT / FOR THIS PUPPY?; SCAM ALERT pill from 3 s.
// Amy, the advert, the prices and the chat are a made-up example; the £160,000 figure is Santander's (Jan-Mar 2026).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, screenCard, finger, longHair, walkPose, sit } from './core/reelkit.js';

/** a flat cartoon puppy (cream, floppy ears) at x,y scale s; big = mum */
function pup(g, x, y, s, col = '#E8C9A0', ear = '#B98552') { g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = col; g.beginPath(); g.ellipse(0, 40, 62, 46, 0, 0, 7); g.fill(); g.beginPath(); g.arc(0, -20, 50, 0, 7); g.fill();
  g.fillStyle = ear; g.beginPath(); g.ellipse(-44, -14, 18, 34, 0.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(44, -14, 18, 34, -0.3, 0, 7); g.fill();
  g.fillStyle = '#2B1D14'; g.beginPath(); g.arc(-17, -26, 7, 0, 7); g.arc(17, -26, 7, 0, 7); g.fill(); g.beginPath(); g.ellipse(0, -6, 11, 8, 0, 0, 7); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(-15, -28, 2.5, 0, 7); g.arc(19, -28, 2.5, 0, 7); g.fill(); g.fillStyle = '#E86A7A'; g.beginPath(); g.ellipse(0, 10, 7, 9, 0, 0, Math.PI); g.fill(); g.restore(); }
/** the photo in the advert */
function photo(g, x, y, w, h) { g.save(); g.beginPath(); g.roundRect(x, y, w, h, 14); g.clip(); const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, '#CFE3F5'); gr.addColorStop(1, '#F4E7D4'); g.fillStyle = gr; g.fillRect(x, y, w, h); g.fillStyle = '#C8473F'; g.fillRect(x, y + h * 0.78, w, h * 0.22); pup(g, x + w / 2, y + h * 0.55, h / 300); g.fillStyle = '#2E8B57'; g.beginPath(); g.moveTo(x + w * 0.85, y + h * 0.2); g.lineTo(x + w * 0.95, y + h * 0.75); g.lineTo(x + w * 0.75, y + h * 0.75); g.fill(); g.restore(); }
/** the advert on a phone (360x740); glow = deposit line */
function advert(g, w, h, glow = 0, tap = 0) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); rr(g, 0, 0, w, 96, 0, '#EEF1F6'); T(g, 'Pets for sale', 20, 62, 20, INK, 900);
  photo(g, 16, 112, w - 32, 290); T(g, 'Cockapoo puppy 🎄', 20, 440, 25, INK, 900); T(g, 'Ready for Christmas!', 20, 476, 19, '#5B6577', 700); T(g, '£850', w - 20, 440, 25, INK, 900, 'right');
  rr(g, 16, 506, w - 32, 64, 14, glow > 0 ? `rgba(214,40,57,${0.18 * clamp(glow)})` : '#F6F8FB'); T(g, 'Deposit to reserve', 32, 538, 18, '#5B6577', 700); T(g, '£200', w - 32, 538, 22, RED, 900, 'right');
  rr(g, 16, 640, w - 32, 64, 32, '#2F6FB5'); T(g, 'Message seller', w / 2, 672, 20, '#FFF', 900, 'center'); if (tap > 0) finger(g, w / 2, 672, tap); }
/** the same advert on a laptop (880x560) */
function advertWide(g, w, h) { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 70); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 26, 35, 9, 0, 7); g.fill(); });
  photo(g, 30, 100, 440, 430); T(g, 'Cockapoo puppy 🎄', 500, 150, 34, INK, 900); T(g, 'Ready for Christmas!', 500, 200, 26, '#5B6577', 700); T(g, '£850', 500, 270, 52, INK, 900); rr(g, 500, 320, 340, 70, 14, '#F6F8FB'); T(g, 'Deposit £200', 520, 355, 28, RED, 900); rr(g, 500, 430, 340, 72, 36, '#2F6FB5'); T(g, 'Message seller', 670, 466, 28, '#FFF', 900, 'center'); }
/** chat with the seller (phone): n = messages shown */
function sellerChat(g, w, h, n) { g.fillStyle = '#ECE5DD'; g.fillRect(0, 0, w, h); rr(g, 0, 0, w, 96, 0, '#2F6FB5'); T(g, '‹  Seller', 20, 62, 22, '#FFF', 900);
  const msgs = [[1, 'Can I come and see him?'], [0, 'Sorry, can\'t do visits 🙁'], [0, 'Pay £200 deposit and I\'ll deliver 🚗']];
  msgs.slice(0, n).forEach(([me, s], i) => { g.font = '700 18px Inter'; const tw = g.measureText(s).width + 36, x = me ? w - 16 - tw : 16, y = 130 + i * 90; rr(g, x, y, tw, 60, 16, me ? '#DCF8C6' : '#FFFFFF'); T(g, s, x + 18, y + 30, 18, INK, 700); }); }
/** dim scammer screen: the same photo in many adverts */
function copies(g, w, h, k) { g.fillStyle = '#14161C'; g.fillRect(0, 0, w, h); g.fillStyle = RED; g.fillRect(0, 0, w, 70); T(g, 'Saved photos', 30, 36, 30, '#FFF', 900);
  for (let i = 0; i < 6; i++) { const q = clamp(k * 6 - i); if (q <= 0) continue; g.globalAlpha = q; const x = 40 + (i % 3) * 280, y = 100 + Math.floor(i / 3) * 230; photo(g, x, y, 240, 180); T(g, ['Cockapoo · £850', 'Cavapoo · £900', 'Puppy · £750', 'Cockapoo · £800', 'Puppy · £950', 'Cavapoo · £850'][i], x, y + 205, 22, '#9AA3B2', 800); } g.globalAlpha = 1; }
/** running payments card */
function bills(lt, ts) { const rows = [['Deposit', 200], ['Delivery fee', 120], ['Vet bill: vaccinations', 180]]; ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(110, 600, 860, 640, 46); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, 'AMY HAS PAID', 540, 680, 50, '#5B6577', 900, 'center'); let tot = 0;
  rows.forEach(([a, b], i) => { const k = seg(lt, ts[i] - 0.15, ts[i] + 0.15); if (k <= 0) return; tot += b; ctx.globalAlpha = k; T(ctx, a, 170, 790 + i * 110, 46, INK, 800); T(ctx, '£' + b, 910, 790 + i * 110, 54, RED, 900, 'right'); ctx.globalAlpha = 1; });
  ctx.fillStyle = '#E3E7EE'; ctx.fillRect(170, 1110, 740, 4); T(ctx, 'TOTAL', 170, 1170, 50, INK, 900); T(ctx, '£' + tot, 910, 1170, 64, RED, 900, 'right'); ctx.restore(); }
/** pound counter card */
function counter(lt, k0) { const v = Math.round(160000 * eo(seg(lt, k0, k0 + 1.4)) / 1000) * 1000; ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(90, 620, 900, 520, 46); ctx.fill(); ctx.shadowBlur = 0;
  T(ctx, 'LOST TO PET SCAMS', 540, 710, 52, '#5B6577', 900, 'center'); T(ctx, '£' + v.toLocaleString('en-GB'), 540, 860, 150, RED, 900, 'center'); T(ctx, 'in just 3 months', 540, 1000, 52, INK, 900, 'center'); T(ctx, "One UK bank's customers · Jan-Mar 2026", 540, 1080, 32, '#8A93A3', 800, 'center'); ctx.restore(); }
/** the right way: puppy WITH its mum, in their home */
function withMum(k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 3); const y = lerp(840, 780, eo(clamp(k * 2))); ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(150, y - 180, 780, 360, 46); ctx.fill(); ctx.shadowBlur = 0;
  pup(ctx, 430, y + 10, 1.25, '#D9B488', '#8E6238'); pup(ctx, 640, y + 60, 0.75); T(ctx, 'MUM', 430, y + 150, 34, '#5B6577', 900, 'center'); T(ctx, 'PUPPY', 640, y + 150, 34, '#5B6577', 900, 'center'); ctx.restore(); }

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const DIM = { ...IN, exposure: 0.74, warm: -0.02, vignette: 0.4 };
  const look = { skin: '#D7A57F', shirt: '#B8325A', pants: '#3A3F55', hair: '#3B2416', iris: '#3A2618' };
  const R = CY.studyRoom(E), LT = R.laptop, amy = new Human(look); R.scene.add(amy.group); longHair(amy, look.hair);
  const HF = CY.houseFront(E, { doorNum: '7' }), amy2 = new Human(look); HF.scene.add(amy2.group); longHair(amy2, look.hair);
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#D9A07E', shirt: '#3B3F47', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (a = 0, o = {}) => { amy.group.position.set(0.3, 0, -0.2); amy.group.rotation.set(0, Math.PI, 0); sit(amy, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], ...o }); };
  const shoulder = (lt, d) => { seat(Math.sin(lt * 10) * 2); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.72, 1.48, 0), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.92, -1.0); room(1.4, { aperture: 0.004 }); };
  const face = (lt, d, o = {}) => { seat(0, { head: [12, 0, 0], ...o }); cam.position.copy(lerpV(V3(2.05, 1.55, -1.5), V3(1.9, 1.5, -1.42), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.28, -0.2); room(1.65, { aperture: 0.003 }); };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  const dim = (q, d) => { const a = Math.sin(q * 16) * 4; sit(bad, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10] }); cam.position.copy(lerpV(V3(2.1, 1.75, 1.3), V3(1.85, 1.66, 1.05), eio(clamp(q / d)))); cam.lookAt(0.35, 1.13, -0.5); E.render(Q.scene, cam, { ...DIM, focus: 2.2 }); BL(); };

  // 0 · Would you pay a deposit for this puppy?
  { const st = cut(0), dp = Wd('deposit', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: room blurred, a big phone with a cockapoo puppy advert "Ready for Christmas £850 · Deposit £200" (deposit row glows on "deposit"); hook WOULD YOU PAY A DEPOSIT / FOR THIS PUPPY?', draw(lt, d, t) {
      blurRoom(t); const z = lerp(1, 1.05, lt / d); phone2d(540, 900, 0.92 * z, (g, w, h) => advert(g, w, h, seg(lt, dp - 0.3, dp)));
      hookCard('WOULD YOU PAY A DEPOSIT', 'FOR THIS PUPPY?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + dp, 'tock', { gain: 0.35 }); }

  // 1 · Amy finds the perfect puppy online, just in time for Christmas.
  { const st = cut(1), pf = Wd('perfect', 1) - st, ch = Wd('christmas', 1) - st;
    add({ id: 'S02', at: st, note: 'Amy smiling at her laptop across the desk; then over her shoulder the advert fills the laptop screen; pills AMY, then JUST IN TIME FOR CHRISTMAS 🎄', draw(lt, d, t) {
      LT.draw(advertWide);
      if (lt < pf + 0.3) { face(lt, pf + 0.3, { head: [10, 6, -4] }); pill('AMY', 540, 340, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', DARK, 64); }
      else { shoulder(lt, d); screenCard(advertWide, seg(lt, pf + 0.3, pf + 0.55), 960); pill('JUST IN TIME FOR CHRISTMAS 🎄', 540, 400, eob(seg(lt, ch - 0.6, ch - 0.3)), INK, YEL, 52); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + pf + 0.3, 'whoosh', { gain: 0.3 }); cue(st + ch - 0.5, 'pop', { gain: 0.4 }); }

  // 2 · The seller can't do a visit. Pay a deposit, and he'll deliver.
  { const st = cut(2), ca = Wd("can't", 2) - st, pa = Wd('pay', 2) - st;
    add({ id: 'S03', at: st, note: 'room blurred; phone chat: Amy "Can I come and see him?" · Seller "Sorry, can\'t do visits" (pops on "can\'t") · "Pay £200 deposit and I\'ll deliver" (on "Pay"); red row NO VISIT', draw(lt, d, t) {
      blurRoom(t + 2); const n = lt < ca - 0.2 ? 1 : lt < pa - 0.2 ? 2 : 3; phone2d(540, 920, 0.95, (g, w, h) => sellerChat(g, w, h, n));
      checkRow('NO VISIT ALLOWED', 400, seg(lt, ca, ca + 0.3), false, 56);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + ca - 0.2, 'pop', { gain: 0.4 }); cue(st + pa - 0.2, 'pop', { gain: 0.4 }); }

  // 3 · Then a delivery fee. Then a vet bill for vaccinations.
  { const st = cut(3), de = Wd('delivery', 3) - st, ve = Wd('vet', 3) - st;
    add({ id: 'S04', at: st, note: 'Amy\'s worried face behind; a payments card fills in: Deposit £200, Delivery fee £120 (on "delivery"), Vet bill: vaccinations £180 (on "vet"); total climbs to £500', draw(lt, d, t) {
      face(lt, d, { head: [16, -6, 6] }); bills(lt, [0.05, de, ve]); pill('THEN…', 540, 400, eob(seg(lt, 0, 0.25)), '#FFFFFF', DARK, 60);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + de - 0.1, 'pop', { gain: 0.4 }); cue(st + ve - 0.1, 'pop', { gain: 0.4 }); }

  // 4 · But there is no puppy. The photos were copied from someone else.
  { const st = cut(4), np = Wd('puppy', 4) - st, co = Wd('copied', 4) - st;
    add({ id: 'S05', at: st, note: 'dim room: a scammer at his laptop; his screen shows the SAME puppy photo saved in six different adverts; stamp NO PUPPY on "puppy", pill PHOTOS COPIED on "copied"', draw(lt, d, t) {
      const f = (g, w, h) => copies(g, w, h, seg(lt, co - 0.5, co + 0.6)); Q.laptop.draw(f); dim(lt, d); screenCard(f, seg(lt, co - 0.8, co - 0.5), 1000);
      stamp('NO PUPPY', 540, 420, seg(lt, np - 0.15, np + 0.15), 110); if (lt > co - 0.2) pill('PHOTOS COPIED', 540, 590, eob(seg(lt, co - 0.2, co + 0.1)), '#FFFFFF', RED, 60);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + np - 0.1, 'pop', { gain: 0.5 }); for (let i = 0; i < 6; i++) cue(st + co - 0.5 + i * 0.18, 'tock', { gain: 0.2 }); }

  // 5 · So never pay a penny until you've seen the puppy, in person, with its mum.
  { const st = cut(5), nv = Wd('never', 5) - st, se = Wd('seen', 5) - st, pe = Wd('person', 5) - st, mu = Wd('mum', 5) - st;
    add({ id: 'S06', at: st, note: 'sunny street: Amy walks up the path to the breeder\'s front door (number 7); pill NEVER PAY BEFORE YOU SEE IT; green rows SEE IT IN PERSON ✓ then a card of the puppy WITH ITS MUM on "mum"', draw(lt, d, t) {
      amy2.group.rotation.set(0, Math.PI, 0); amy2.group.position.set(0.1, 0, 4.2 - lt * 0.55); walkPose(amy2, lt * 5); cam.position.set(1.1 - lt * 0.05, 1.7, 8.0 - lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 5.5, aperture: 0.002 }); BL();
      pill('NEVER PAY', 540, 340, eob(seg(lt, nv - 0.15, nv + 0.1)), '#FFFFFF', GREEN, 70); pill('BEFORE YOU SEE IT', 540, 460, eob(seg(lt, se - 0.2, se + 0.1)), INK, YEL, 56);
      if (lt < mu - 0.25) checkRow('SEE IT IN PERSON', 1200, seg(lt, pe - 0.2, pe + 0.1), true, 56); else { withMum(seg(lt, mu - 0.25, mu + 0.2)); checkRow('WITH ITS MUM', 1200, 1, true, 56); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + nv, 'pop', { gain: 0.4 }); cue(st + pe - 0.2, 'sparkle', { gain: 0.35 }); cue(st + mu - 0.25, 'sparkle', { gain: 0.4 }); }

  // 6 · One bank says its customers lost nearly £160,000 to pet scams in just three months.
  { const st = cut(6), lo = Wd('lost', 6) - st;
    add({ id: 'S07', at: st, note: 'room blurred; counter card climbs to £160,000 LOST TO PET SCAMS · in just 3 months · one UK bank\'s customers, Jan-Mar 2026', draw(lt, d, t) { blurRoom(t + 5); counter(lt, lo - 0.2); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 8; i++) cue(st + lo - 0.2 + i * 0.17, 'tock', { gain: 0.18 }); }

  // 7 · Comment PUPPY
  { const st = cut(7), ky = Wd('puppy', 7) - st;
    add({ id: 'S08', at: st, note: 'room blurred; COMMENT PUPPY card ("I\'ll DM you the checklist")', draw(lt, d, t) { blurRoom(t + 7); commentCard('PUPPY', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the checklist"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 5; i++) cue(st + ky - 0.2 + i * 0.07, 'tock', { gain: 0.25 }); }

  // 8 · Send this to anyone buying a pet for Christmas. Follow for more.
  { const st = cut(8), se = Wd('send', 8) - st, fo = Wd('follow', 8) - st;
    add({ id: 'S09', at: st, note: 'wide sunny street: Amy walks away down the path towards us; pills SEND THIS TO A PET LOVER 🐶, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      amy2.group.rotation.set(0, 0, 0); amy2.group.position.set(0.1, 0, 0.6 + lt * 0.55); walkPose(amy2, lt * 5); cam.position.set(0.5, 1.6, 8.2 + lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) { pill('SEND THIS TO', 540, 340, eob(seg(lt, se - 0.1, se + 0.2)), INK, YEL, 60); pill('ANYONE BUYING A PET 🐶', 540, 460, eob(seg(lt, se + 0.3, se + 0.6)), '#FFFFFF', DARK, 54); }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + se, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
