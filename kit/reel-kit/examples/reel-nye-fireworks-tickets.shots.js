// SCAM ALERT · THE NEW YEAR'S EVE FIREWORKS TICKET SCAM (UK) : SecureWithVikash, Deep Dive 3D (bright study room, evening event gate with fireworks).
// Frame 1 = a social media post selling 2 NYE fireworks tickets, "bank transfer only" + WOULD YOU BUY / THESE FIREWORKS TICKETS?
// Tom, the seller and the post are made up. Sources: City Hall (london.gov.uk) + City of London Police quote; 2026 event reports (Ticketmaster only).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, fitCard, finger, walkPose, sit } from './core/reelkit.js';

/** a social media post selling tickets (fake stamp k) */
function post(g, w, h, fake = 0) {
  g.fillStyle = '#F0F2F5'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, 80); T(g, 'Feed', 24, 48, 28, INK, 900);
  rr(g, 14, 100, w - 28, 600, 20, '#FFFFFF'); g.fillStyle = '#8E7CC3'; g.beginPath(); g.arc(56, 146, 26, 0, 7); g.fill(); T(g, 'J', 56, 147, 24, '#FFF', 900, 'center'); T(g, 'Jay_tickets22', 94, 136, 19, INK, 900); T(g, '2 h · Public', 94, 162, 15, '#65676B', 700);
  T(g, '2 x NYE fireworks tickets 🎆', 30, 214, 22, INK, 900); T(g, 'Can\'t go anymore, £150 for both', 30, 248, 19, INK, 700); T(g, 'Bank transfer only, DM me 📩', 30, 280, 19, INK, 700);
  const gr = g.createLinearGradient(0, 310, 0, 620); gr.addColorStop(0, '#1F2A66'); gr.addColorStop(1, '#6A4FA0'); rr(g, 30, 310, w - 60, 300, 16, gr);
  const burst = (x, y, r, c) => { g.strokeStyle = c; g.lineWidth = 4; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 0.3, y + Math.sin(a) * r * 0.3); g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.stroke(); } };
  burst(130, 410, 70, '#FFD166'); burst(300, 380, 55, '#FF5A7A'); burst(220, 500, 50, '#6FE3FF');
  rr(g, 30, 640, 150, 44, 22, '#E7F0FD'); T(g, '👍 23', 105, 662, 17, '#1D70B8', 800, 'center'); rr(g, 196, 640, 170, 44, 22, '#E7F0FD'); T(g, '💬 41 comments', 281, 662, 15, '#1D70B8', 800, 'center');
  if (fake > 0) { g.save(); g.globalAlpha = clamp(fake * 3); g.translate(w / 2, 450); g.rotate(-0.12); g.scale(lerp(1.6, 1, eo(clamp(fake))), lerp(1.6, 1, eo(clamp(fake)))); rr(g, -150, -42, 300, 84, 14, 'rgba(255,255,255,0.92)'); g.strokeStyle = RED; g.lineWidth = 6; g.beginPath(); g.roundRect(-150, -42, 300, 84, 14); g.stroke(); T(g, 'LIKELY FAKE', 0, 2, 38, RED, 900, 'center'); g.restore(); }
}
/** a banking app transfer (k: 0 form, tap at 0.5, then Sent) */
function transfer(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#1F3A5F'; g.fillRect(0, 0, w, 120); T(g, 'Send money', 24, 74, 30, '#FFF', 900);
  T(g, 'To', 24, 180, 17, '#5B6577', 800); rr(g, 24, 196, w - 48, 64, 14, '#F1F3F7'); T(g, 'J Smith', 44, 228, 22, INK, 900);
  T(g, 'Amount', 24, 300, 17, '#5B6577', 800); rr(g, 24, 316, w - 48, 80, 14, '#F1F3F7'); T(g, '£150.00', 44, 357, 34, INK, 900);
  T(g, 'Reference', 24, 436, 17, '#5B6577', 800); rr(g, 24, 452, w - 48, 64, 14, '#F1F3F7'); T(g, 'NYE tickets', 44, 484, 20, INK, 800);
  const sent = k > 0.55; rr(g, 24, 560, w - 48, 72, 36, sent ? GREEN : '#1D70B8'); T(g, sent ? 'Sent ✓' : 'Send £150', w / 2, 597, 24, '#FFF', 900, 'center');
  if (k > 0.1 && k < 0.8) finger(g, w / 2 + 60, 597, clamp((k - 0.1) * 3));
}
/** two tickets side by side: social media one (crossed) vs official (ticked) (k reveal) */
function compare(g, w, h, k) {
  g.fillStyle = '#F4F7FB'; g.fillRect(0, 0, w, h); T(g, 'At the gate', w / 2, 70, 28, INK, 900, 'center');
  const card = (y, t1, t2, ok, kk) => { if (kk <= 0) return; g.save(); g.globalAlpha = clamp(kk * 3); rr(g, 24, y, w - 48, 250, 22, '#FFFFFF'); g.strokeStyle = ok ? GREEN : RED; g.lineWidth = 5; g.beginPath(); g.roundRect(24, y, w - 48, 250, 22); g.stroke();
    T(g, '🎟️', 74, y + 80, 52, INK, 900, 'center'); T(g, t1, 118, y + 66, 21, INK, 900); T(g, t2, 118, y + 100, 17, '#5B6577', 700);
    rr(g, 44, y + 150, w - 88, 72, 36, ok ? GREEN : RED); T(g, ok ? '✓  LET IN' : '✗  REFUSED ENTRY', w / 2, y + 187, 24, '#FFF', 900, 'center'); g.restore(); };
  card(120, 'From a social media post', 'paid by bank transfer', false, k * 2); card(420, 'From Ticketmaster', 'the official seller', true, k * 2 - 1);
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const EVE = { exposure: 1.0, aperture: 0.002, maxblur: 0.01, bloom: 0.35, bloomThreshold: 0.7, vignette: 0.22, warm: 0.03 };
  const look = { skin: '#D9A07E', shirt: '#C0392B', pants: '#2F3A55', hair: '#3A2616', iris: '#3A5A7A' };
  const R = CY.studyRoom(E), tom = new Human(look); R.scene.add(tom.group);
  const G = CY.eventGate(E), tom2 = new Human({ ...look, shirt: '#2E5E9E' }), stew = new Human({ skin: '#8A5A3C', shirt: '#E8F03A', pants: '#1F2433', hair: '#151010', iris: '#2A1A10' });
  G.scene.add(tom2.group); G.scene.add(stew.group);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (o = {}) => { tom.group.position.set(0.3, 0, -0.2); tom.group.rotation.set(0, Math.PI, 0); sit(tom, o); };
  const face = (lt, d, o = {}) => { seat({ head: [16, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.75, 1.48, -1.3), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.2, -0.2); room(1.65, { aperture: 0.003 }); };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  const gate = (t, focus) => { G.fireworks(t); E.render(G.scene, cam, { ...EVE, focus }); BL(); };
  const steward = (stop = 0) => { stew.group.position.set(0.75, 0, -0.75); stew.group.rotation.set(0, -0.35, 0); stew.pose({ shR: [lerp(10, 95, stop), 0, lerp(8, 20, stop)], elR: lerp(15, 10, stop), shL: [8, 0, 8], elL: 15, head: [0, -10, 0] }); };
  R.laptop.draw((g, w, h) => { g.fillStyle = '#F0F2F5'; g.fillRect(0, 0, w, h); T(g, '2 x NYE fireworks tickets 🎆', 40, 80, 40, INK, 900); T(g, '£150 · bank transfer only', 40, 150, 36, RED, 900); });

  // 0 · Would you buy New Year's fireworks tickets from this post?
  { const st = cut(0);
    add({ id: 'S01', at: st, note: 'frame 1: room soft; big phone: social post "2 x NYE fireworks tickets, £150, bank transfer only"; hook WOULD YOU BUY / THESE FIREWORKS TICKETS?', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 960 - lt * 8, 1.05, (g, w, h) => post(g, w, h, 0)); hookCard('WOULD YOU BUY', "THESE NYE FIREWORKS TICKETS?", 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + 0.6, 'whoosh', { gain: 0.25 }); }

  // 1 · Tom finds two on social media, and pays by bank transfer.
  { const st = cut(1), so = Wd('social', 1) - st, ba = Wd('bank', 1) - st;
    add({ id: 'S02', at: st, note: 'Tom at his desk, laptop shows the post (pill TOM FINDS TWO); on "bank" phone: bank app, Send £150 to J Smith tapped → Sent ✓ (pill PAID BY BANK TRANSFER)', draw(lt, d, t) {
      if (lt < ba - 0.35) { face(lt, ba); pill('TOM FINDS TWO 🎟️🎟️', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 58); pill('ON SOCIAL MEDIA', 540, 450, eob(seg(lt, so - 0.2, so + 0.1)), INK, YEL, 50); }
      else { blurRoom(t + 2); phone2d(540, 950, 1.12, (g, w, h) => transfer(g, w, h, seg(lt, ba - 0.2, d - 0.1))); pill('PAID BY BANK TRANSFER', 540, 340, eob(seg(lt, ba - 0.35, ba)), '#FFFFFF', RED, 54); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ba - 0.35, 'whoosh', { gain: 0.35 }); cue(st + ba + 0.6, 'tock', { gain: 0.35 }); }

  // 2 · New Year's Eve, he reaches the gate. Turned away.
  { const st = cut(2), ga = Wd('gate', 2) - st, tu = Wd('turned', 2) - st;
    add({ id: 'S03', at: st, note: "evening event lane with barriers, string lights and fireworks: Tom walks up to the ENTRY arch (pill NEW YEAR'S EVE); the steward checks, raises a hand on \"turned\": stamp TURNED AWAY; camera pushes in", draw(lt, d, t) {
      const walk = clamp(lt / Math.max(0.5, tu - 0.2)); tom2.group.rotation.set(0, Math.PI, 0); tom2.group.position.set(-0.15, 0, lerp(4.2, 0.2, eo(walk)));
      if (walk < 1) walkPose(tom2, lt * 5); else tom2.pose({ head: [-4, 0, 0], shL: [5, 0, 6], shR: [5, 0, 6], elL: 15, elR: 15 });
      steward(seg(lt, tu - 0.3, tu + 0.1));
      cam.position.copy(lerpV(V3(1.6, 1.7, 7.4), V3(0.9, 1.55, 3.6), eio(clamp(lt / d)))); cam.lookAt(0.2, 2.1, -0.6); gate(t, cam.position.distanceTo(V3(0.2, 1.3, 0.2)));
      if (lt < tu - 0.2) pill("NEW YEAR'S EVE 🎆", 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 60);
      stamp('TURNED AWAY', 540, 760, seg(lt, tu - 0.05, tu + 0.3), 96, RED);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ga, 'pop', { gain: 0.3 }); cue(st + tu, 'tock', { gain: 0.45 }); }

  // 3 · The catch? London's fireworks only accept tickets from Ticketmaster.
  { const st = cut(3), ca = Wd('catch', 3) - st, tm = Wd('ticketmaster', 3) - st;
    add({ id: 'S04', at: st, note: 'gate soft behind; phone: AT THE GATE: social media ticket (bank transfer) → ✗ REFUSED ENTRY, then official Ticketmaster ticket → ✓ LET IN (pill THE CATCH, then ONLY TICKETMASTER TICKETS GET IN)', draw(lt, d, t) {
      steward(1); tom2.group.position.set(-0.15, 0, 0.2); cam.position.set(1.2 + Math.sin(t * 0.3) * 0.15, 1.6, 5.4); cam.lookAt(0, 1.6, -1); G.fireworks(t); E.render(G.scene, cam, { ...EVE, focus: 14, aperture: 0.008, maxblur: 0.016 }); BL();
      phone2d(540, 950, 1.1, (g, w, h) => compare(g, w, h, seg(lt, 0.2, tm + 0.3)));
      if (lt < tm - 0.4) pill('THE CATCH', 540, 330, eob(seg(lt, ca - 0.2, ca + 0.1)), INK, YEL, 72);
      else pill('ONLY TICKETMASTER TICKETS GET IN', 540, 330, eob(seg(lt, tm - 0.4, tm)), '#FFFFFF', GREEN, 44);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ca, 'pop', { gain: 0.35 }); cue(st + tm, 'sparkle', { gain: 0.35 }); }

  // 4 · Police say social media ticket deals are likely fake.
  { const st = cut(4), fa = Wd('fake', 4) - st;
    add({ id: 'S05', at: st, note: 'room soft; phone: the same social post, a red LIKELY FAKE stamp lands on "fake" (pill POLICE WARNING 🚓)', draw(lt, d, t) {
      blurRoom(t + 4); phone2d(540, 950, 1.1, (g, w, h) => post(g, w, h, seg(lt, fa - 0.1, fa + 0.4))); pill('POLICE WARNING 🚓', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', '#1D3F8C', 60);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + fa, 'tock', { gain: 0.45 }); }

  // 5 · So buy only from the official seller, and never pay a stranger by bank transfer.
  { const st = cut(5), of = Wd('official', 5) - st, ne = Wd('never', 5) - st;
    add({ id: 'S06', at: st, note: 'Tom at his desk, calmer; rows: ✓ BUY ONLY FROM THE OFFICIAL SELLER on "official", ✗ NEVER PAY A STRANGER BY BANK TRANSFER on "never" (pill THE FIX)', draw(lt, d, t) {
      face(lt, d, { head: [22, -4, 0] }); pill('THE FIX', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', GREEN, 76);
      checkRow('BUY FROM THE OFFICIAL SELLER', 1060, seg(lt, of - 0.2, of + 0.2), true, 46); checkRow('NO BANK TRANSFERS TO STRANGERS', 1250, seg(lt, ne - 0.2, ne + 0.2), false, 44);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + of, 'sparkle', { gain: 0.3 }); cue(st + ne, 'pop', { gain: 0.35 }); }

  // 6 · Comment TICKET for the checklist, and send this to whoever's planning New Year.
  { const st = cut(6), ky = Wd('ticket', 6) - st, se = Wd('send', 6) - st;
    add({ id: 'S07', at: st, note: 'room soft; COMMENT TICKET card ("I\'ll DM you the checklist"); on "send" pill SEND TO WHOEVER\'S PLANNING NEW YEAR', draw(lt, d, t) {
      blurRoom(t + 8); commentCard('TICKET', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the checklist"); pill("SEND THIS TO WHOEVER'S PLANNING NYE 📩", 540, 1240, eob(seg(lt, se - 0.2, se + 0.1)), INK, YEL, 38);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 4; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); cue(st + se, 'pop', { gain: 0.35 }); }

  // 7 · Follow for more.
  { const st = cut(7), fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'wide evening lane, fireworks over the skyline, Tom walks away down the lane; FOLLOW @SecureWithVikash', draw(lt, d, t) {
      steward(0); tom2.group.rotation.set(0, 0, 0); tom2.group.position.set(-0.15, 0, 1.0 + lt * 0.6); walkPose(tom2, lt * 5);
      cam.position.set(0.4, 1.9, 10.5 + lt * 0.3); cam.lookAt(0, 4.2, -6); gate(t, 8);
      pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF');
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
