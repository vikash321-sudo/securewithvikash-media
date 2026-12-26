// SCAM ALERT · the fake "Apple Pay restricted" text : SecureWithVikash, Deep Dive 3D (bright study room, dim scammer room, sunny house front).
// Frame 1 = the scam text on a phone + "YOUR APPLE PAY IS RESTRICTED" / WOULD YOU TAP THE LINK?; SCAM ALERT pill from 3 s.
// Sam is made up; the number is from Ofcom's drama range (07700 900xxx). Sources: Which? scam alerts 16 Dec 2026; Apple Support 102568.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, screenCard, finger, longHair, walkPose, sit } from './core/reelkit.js';

/** Messages: the scam text (k = bubble in, tapHint = finger hovering the link) */
function sms(g, w, h, k, fwd = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, 120);
  g.fillStyle = '#C7CAD1'; g.beginPath(); g.arc(w / 2, 62, 26, 0, 7); g.fill(); T(g, '👤', w / 2, 63, 26, INK, 900, 'center'); T(g, '+44 7700 900461', w / 2, 104, 17, INK, 800, 'center');
  if (k > 0) { g.save(); g.globalAlpha = clamp(k * 3); rr(g, 18, 170, w - 70, 250, 22, '#E9E9EB');
    ['Your Apple Pay wallet', 'has been restricted.', 'Verify your details', 'to restore access:'].forEach((s, i) => T(g, s, 36, 204 + i * 34, 21, INK, 700));
    T(g, 'wallet-verify-uk.top/id', 36, 350, 20, '#1D70B8', 800); g.fillStyle = '#1D70B8'; g.fillRect(36, 362, 230, 2); g.restore(); }
  if (fwd > 0) { g.save(); g.globalAlpha = clamp(fwd * 3); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(0, 0, w, h); rr(g, 24, 440, w - 48, 230, 24, '#FFFFFF'); T(g, 'Forward to:', 46, 480, 20, '#5B6577', 800); rr(g, 46, 500, w - 92, 56, 16, '#E7F4EC'); T(g, '7726', w / 2, 529, 34, GREEN, 900, 'center'); rr(g, 46, 580, w - 92, 60, 30, '#34C759'); T(g, 'Send ↑', w / 2, 611, 24, '#FFF', 900, 'center'); if (fwd > 0.5) finger(g, w / 2, 611, clamp((fwd - 0.5) * 3)); g.restore(); }
}
/** the fake page (k fields fill) */
function fake(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); rr(g, 12, 50, w - 24, 40, 12, '#F2F2F7'); T(g, '🔒 wallet-verify-uk.top', w / 2, 71, 17, '#5B6577', 700, 'center');
  T(g, '', w / 2, 150, 60, INK, 900, 'center'); T(g, 'Wallet', w / 2, 150, 34, INK, 900, 'center'); T(g, 'Verify your details', w / 2, 200, 22, '#5B6577', 700, 'center');
  const F = [['Full name', 'Sam Carter'], ['Card number', '4921 6604 •••• 1180'], ['Expiry · CVV', '09/29 · •••'], ['Apple Account password', '••••••••']];
  F.forEach(([l, v], i) => { const y = 250 + i * 92; T(g, l, 30, y, 17, '#5B6577', 800); rr(g, 24, y + 14, w - 48, 50, 12, '#F2F2F7'); const kk = clamp(k * 5 - i); if (kk > 0) T(g, v.slice(0, Math.ceil(v.length * kk)), 40, y + 40, 21, INK, 800); });
  rr(g, 24, 640, w - 48, 56, 28, '#1D70B8'); T(g, 'Verify', w / 2, 669, 24, '#FFF', 900, 'center');
}
/** scammer's screen: her details arriving (880x560) */
function stolen(g, w, h, k) {
  g.fillStyle = '#14161C'; g.fillRect(0, 0, w, h); g.fillStyle = RED; g.fillRect(0, 0, w, 76); T(g, 'New entries', 30, 40, 32, '#FFF', 900);
  const R = [['Sam Carter', '4921 6604 •••• 1180', '09/29'], ['J. Patel', '5355 0182 •••• 7731', '02/28'], ['M. Evans', '4659 4410 •••• 0927', '11/27']];
  R.forEach((r, i) => { const kk = clamp(k * 4 - i); if (kk <= 0) return; g.save(); g.globalAlpha = kk; rr(g, 30, 110 + i * 130, w - 60, 110, 16, i === 0 ? '#3A2328' : '#232833'); T(g, r[0], 60, 150 + i * 130, 30, '#FFF', 900); T(g, r[1] + '   exp ' + r[2], 60, 192 + i * 130, 26, YEL, 800); g.restore(); });
}
/** Wallet app: card fine */
function wallet(g, w, h, k) {
  g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, h); T(g, 'Wallet', 24, 80, 34, INK, 900);
  const gr = g.createLinearGradient(0, 130, w, 330); gr.addColorStop(0, '#2F6FB5'); gr.addColorStop(1, '#1D3F6E'); g.fillStyle = gr; g.beginPath(); g.roundRect(24, 120, w - 48, 200, 20); g.fill(); T(g, 'Your bank card', 48, 160, 22, '#FFF', 900); T(g, '•••• 1180', 48, 290, 24, '#FFF', 800);
  if (k > 0) { g.save(); g.globalAlpha = clamp(k * 3); rr(g, 24, 350, w - 48, 90, 18, '#E7F4EC'); T(g, '✓ Card ready to use', w / 2, 395, 24, GREEN, 900, 'center'); T(g, 'Problems show up here, in the app', w / 2, 480, 18, '#5B6577', 700, 'center'); g.restore(); }
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const DIM = { ...IN, exposure: 0.76, warm: -0.02, vignette: 0.4 };
  const look = { skin: '#E3B796', shirt: '#2E9E8F', pants: '#3A3F55', hair: '#B5651D', iris: '#3A2618' };
  const R = CY.studyRoom(E), sam = new Human(look); R.scene.add(sam.group); longHair(sam, look.hair);
  const HF = CY.houseFront(E, { doorNum: '7' }), sam2 = new Human(look); HF.scene.add(sam2.group); longHair(sam2, look.hair);
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#D9A888', shirt: '#3B3F47', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  // a gift box on Sam's desk
  { const b = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.16), new THREE.MeshStandardMaterial({ color: '#D62839', roughness: 0.5 })); b.position.set(-0.2, 0.84, -1.0); b.castShadow = true; R.scene.add(b); const rb = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.125, 0.165), new THREE.MeshStandardMaterial({ color: '#FFD43B', roughness: 0.4 })); rb.position.copy(b.position); R.scene.add(rb); }
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (o = {}) => { sam.group.position.set(0.3, 0, -0.2); sam.group.rotation.set(0, Math.PI, 0); sit(sam, o); };
  const face = (lt, d, o = {}) => { seat({ head: [16, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.75, 1.48, -1.3), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.2, -0.2); room(1.65, { aperture: 0.003 }); };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  R.laptop.draw((g, w, h) => { g.fillStyle = '#FFF6E8'; g.fillRect(0, 0, w, h); T(g, '🎄 Boxing Day film list', 40, 60, 34, INK, 900); });

  // 0 · "Your Apple Pay has been restricted." Would you tap the link?
  { const st = cut(0);
    add({ id: 'S01', at: st, note: 'frame 1: room soft; big phone: text from +44 7700 900461 "Your Apple Pay wallet has been restricted. Verify your details" + link; hook "YOUR APPLE PAY IS RESTRICTED" / WOULD YOU TAP THE LINK?', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 1000 - lt * 8, 1.0, (g, w, h) => sms(g, w, h, 1)); hookCard('"YOUR APPLE PAY IS RESTRICTED"', 'WOULD YOU TAP THE LINK?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); }

  // 1 · Sam got a new iPhone for Christmas. Then this text arrives.
  { const st = cut(1), ne = Wd('new', 1) - st, tx = Wd('text', 1) - st;
    add({ id: 'S02', at: st, note: 'Sam at her desk with a red gift box, looking down at her new phone (pill NEW IPHONE FOR CHRISTMAS 🎁); on "text" the phone: the scam text slides in from an ordinary mobile number; pill FROM A NORMAL MOBILE NUMBER', draw(lt, d, t) {
      if (lt < tx - 0.3) { face(lt, tx, { head: [24, 6, 0] }); pill('NEW IPHONE FOR CHRISTMAS 🎁', 540, 340, eob(seg(lt, ne - 0.2, ne + 0.1)), '#FFFFFF', DARK, 54); }
      else { blurRoom(t); phone2d(540, 960, 1.15, (g, w, h) => sms(g, w, h, seg(lt, tx - 0.2, tx + 0.2))); pill('FROM A NORMAL MOBILE NUMBER', 540, 340, eob(seg(lt, tx, tx + 0.3)), INK, YEL, 50); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ne - 0.2, 'pop', { gain: 0.35 }); cue(st + tx - 0.2, 'pop', { gain: 0.45 }); }

  // 2 · The page looks just like Apple, and asks her to verify her details.
  { const st = cut(2), ap = Wd('apple', 2) - st, ve = Wd('verify', 2) - st;
    add({ id: 'S03', at: st, note: 'the fake "Wallet" page on her phone (pill LOOKS JUST LIKE APPLE); on "verify" her name, card number, expiry and password type into the fields; pill IT WANTS HER CARD', draw(lt, d, t) {
      blurRoom(t + 2); phone2d(540, 960, 1.15, (g, w, h) => fake(g, w, h, seg(lt, ve - 0.1, d - 0.1)));
      pill('LOOKS JUST LIKE APPLE', 540, 300, eob(seg(lt, ap - 0.3, ap)), '#FFFFFF', DARK, 54); pill('IT WANTS HER CARD', 540, 410, eob(seg(lt, ve, ve + 0.3)), '#FFFFFF', RED, 50);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ap - 0.3, 'pop', { gain: 0.35 }); for (let i = 0; i < 4; i++) cue(st + ve + i * 0.35, 'tock', { gain: 0.2 }); }

  // 3 · But it's a scam. Apple never asks you to log in to a website.
  { const st = cut(3), sc = Wd('scam', 3) - st, nv = Wd('never', 3) - st;
    add({ id: 'S04', at: st, note: 'DIM room: a scammer at his laptop, her details arriving as a card ("New entries: Sam Carter 4921 6604 …"); stamp SCAM on "scam"; then on "never" card ✕ APPLE NEVER ASKS YOU TO LOG IN FROM A TEXT', draw(lt, d, t) {
      const a = Math.sin(t * 16) * 4; sit(bad, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], head: [8, 0, 0] }); const f = (g, w, h) => stolen(g, w, h, seg(lt, 0.1, sc + 0.6)); Q.laptop.draw(f);
      cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.8, 1.52, 0.1), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.92, -1.0); E.render(Q.scene, cam, { ...DIM, focus: 1.4, aperture: 0.004 }); BL();
      if (lt < nv - 0.3) { screenCard(f, 1, 900); stamp("IT'S A SCAM", 540, 360, seg(lt, sc - 0.1, sc + 0.2), 90, RED); }
      else { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(110, 560, 860, 230, 46); ctx.fill(); ctx.shadowBlur = 0; T(ctx, ' APPLE NEVER ASKS', 540, 640, 64, INK, 900, 'center'); T(ctx, 'YOU TO LOG IN', 540, 720, 64, RED, 900, 'center'); ctx.restore(); checkRow('FROM A TEXT LINK', 920, seg(lt, nv - 0.2, nv + 0.2), false, 54); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + sc, 'pop', { gain: 0.45 }); cue(st + nv - 0.3, 'whoosh', { gain: 0.35 }); }

  // 4 · Don't tap. Open the Wallet app yourself, and forward the text to seven seven two six.
  { const st = cut(4), wa = Wd('wallet', 4) - st, fw = Wd('forward', 4) - st;
    add({ id: 'S05', at: st, note: 'Sam at her desk shakes her head (stamp DON\'T TAP); on "Wallet" her real Wallet app: ✓ card ready to use (pill OPEN WALLET YOURSELF); on "forward" the text forwarded to 7726, Send tapped; pill FORWARD TO 7726 (free)', draw(lt, d, t) {
      if (lt < wa - 0.3) { face(lt, wa, { head: [18, Math.sin(lt * 9) * 10, 0] }); stamp("DON'T TAP", 540, 380, seg(lt, 0.05, 0.35), 100, GREEN); }
      else if (lt < fw - 0.2) { blurRoom(t); phone2d(540, 960, 1.15, (g, w, h) => wallet(g, w, h, seg(lt, wa, wa + 0.4))); pill('OPEN WALLET YOURSELF', 540, 340, eob(seg(lt, wa - 0.2, wa + 0.1)), '#FFFFFF', GREEN, 56); }
      else { blurRoom(t); phone2d(540, 960, 1.15, (g, w, h) => sms(g, w, h, 1, seg(lt, fw - 0.1, d - 0.2))); pill('FORWARD IT TO 7726', 540, 300, eob(seg(lt, fw - 0.1, fw + 0.2)), INK, YEL, 56); pill('FREE', 540, 410, eob(seg(lt, fw + 0.4, fw + 0.7)), '#FFFFFF', GREEN, 46); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 0.05, 'pop', { gain: 0.4 }); cue(st + wa - 0.3, 'whoosh', { gain: 0.35 }); cue(st + wa, 'sparkle', { gain: 0.35 }); cue(st + fw - 0.2, 'whoosh', { gain: 0.3 }); }

  // 5 · Comment APPLE and I'll send you the checklist.
  { const st = cut(5), ky = Wd('apple', 5) - st;
    add({ id: 'S06', at: st, note: 'room soft; COMMENT APPLE card ("I\'ll DM you the checklist")', draw(lt, d, t) { blurRoom(t + 6); commentCard('APPLE', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the checklist"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); }

  // 6 · Send this to anyone with a new iPhone. Follow for more.
  { const st = cut(6), se = Wd('send', 6) - st, fo = Wd('follow', 6) - st;
    add({ id: 'S07', at: st, note: 'sunny street: Sam walks away from her front door (7) towards us, relaxed; pill SEND THIS TO ANYONE WITH A NEW IPHONE, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      sam2.group.rotation.set(0, 0, 0); sam2.group.position.set(0.1, 0, 0.6 + lt * 0.55); walkPose(sam2, lt * 5); cam.position.set(0.5, 1.6, 8.2 + lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) { pill('SEND THIS TO ANYONE', 540, 340, eob(seg(lt, se - 0.1, se + 0.2)), '#FFFFFF', DARK, 56); pill('WITH A NEW IPHONE 📱', 540, 460, eob(seg(lt, se + 0.4, se + 0.7)), INK, YEL, 54); }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + se, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
