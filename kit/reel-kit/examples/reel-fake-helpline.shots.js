// SCAM ALERT · THE FAKE HELPLINE YOU FOUND ONLINE (Virgin Media O2: 1 in 8 Brits; Google advisory 10 Dec 2026) : SecureWithVikash, Deep Dive 3D (bright airport, dim scammer room).
// Frame 1 = a search result with a phone number + WOULD YOU CALL / THIS NUMBER?; SCAM ALERT pill from 3 s.
// Dave, "Bluewing Air" and every number are made up (numbers are from Ofcom's drama range).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, fitCard, screenCard, finger, longHair, walkPose, sit, screen, fit } from './core/reelkit.js';

const NUM = '020 7946 0958', REAL = '0808 157 0192';
/** search page: typed query, results; the first one is a planted number. hot = glow on result 1, tap */
function search(g, w, h, ty = 1, res = 1, hot = 0, tap = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); rr(g, 16, 66, w - 32, 60, 30, '#EEF1F6'); const q = 'bluewing air helpline'; T(g, '🔍', 34, 97, 22, INK, 700); T(g, q.slice(0, Math.ceil(q.length * clamp(ty))), 70, 97, 21, INK, 700);
  if (res <= 0) return; g.save(); g.globalAlpha = clamp(res * 3);
  if (hot > 0) rr(g, 10, 146, w - 20, 236, 20, `rgba(255,212,59,${0.38 * clamp(hot)})`); T(g, 'travel-help-pages.example', 28, 178, 16, '#5B6577', 700); T(g, 'Bluewing Air Helpline', 28, 212, 24, '#1A4FB4', 900); T(g, 'Refunds + rebooking, 24/7', 28, 246, 18, '#5B6577', 700);
  rr(g, 28, 274, w - 56, 84, 20, '#1D70B8'); T(g, '📞 ' + NUM, w / 2, 317, 27, '#FFF', 900, 'center');
  [['bluewing.example', 'Bluewing Air: official site', 'Manage my booking'], ['forum.example', 'Flight cancelled, what now?', '14 replies']].forEach(([a, b, c], i) => { const y = 420 + i * 140; T(g, a, 28, y, 16, '#5B6577', 700); T(g, b, 28, y + 32, 21, '#1A4FB4', 800); T(g, c, 28, y + 64, 17, '#5B6577', 700); });
  if (tap > 0) finger(g, w / 2, 317, tap); g.restore();
}
/** call screen: timer s, line 1 / line 2 of the friendly voice */
function call(g, w, h, s, k1 = 0, k2 = 0) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#24476E'); gr.addColorStop(1, '#101C2E'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#5E86B5'; g.beginPath(); g.arc(w / 2, 150, 56, 0, 7); g.fill(); T(g, '🎧', w / 2, 154, 52, '#FFF', 900, 'center'); T(g, '"Airline helpline"', w / 2, 244, 25, '#FFF', 900, 'center'); T(g, NUM + '  ·  0:' + String(Math.floor(s)).padStart(2, '0'), w / 2, 280, 18, '#BFD0E6', 700, 'center');
  const b = (y, ls, k, c, tc) => { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); rr(g, 22, y, w - 44, 30 + ls.length * 38, 20, c); ls.forEach((x, i) => T(g, x, 44, y + 36 + i * 38, 26, tc, 800)); g.restore(); };
  b(330, ['"I can sort', 'your refund 😊"'], k1, '#FFFFFF', INK); b(456, ['"I just need your', 'CARD DETAILS"'], k2, RED, '#FFFFFF');
  g.fillStyle = '#E5484D'; g.beginPath(); g.arc(w / 2, 660, 40, 0, 7); g.fill(); T(g, '✕', w / 2, 662, 34, '#FFF', 900, 'center');
}
/** the page scammers plant the number on (880 x 560): k types the fake post */
function plant(g, w, h, k = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#DDE2EA'; g.fillRect(0, 0, w, 92); ['#E5484D', '#F2B233', '#37A35B'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(34 + i * 30, 46, 10, 0, 7); g.fill(); }); rr(g, 130, 16, w - 160, 60, 30, '#FFFFFF'); T(g, 'someone-elses-website.example', 160, 48, 32, '#4A5468', 700);
  T(g, 'New page', 40, 140, 38, INK, 900); rr(g, 40, 180, w - 80, 250, 16, '#F6F8FB'); g.strokeStyle = '#C3CBD8'; g.lineWidth = 3; g.stroke();
  const ls = ['Bluewing Air helpline 24/7', 'Cancelled flight? Refunds fast!', 'Call ' + NUM]; let n = Math.ceil(ls.join('').length * clamp(k)); ls.forEach((s, i) => { const c = s.slice(0, Math.max(0, n)); n -= s.length; T(g, c, 66, 226 + i * 72, 42, i === 2 ? RED : INK, 900); });
  rr(g, 40, 460, 240, 70, 35, k >= 1 ? GREEN : RED); T(g, k >= 1 ? 'Posted ✓' : 'Publish', 160, 496, 34, '#FFF', 900, 'center');
}
/** the three safe places: 0 app, 1 bill, 2 card back. k pops in, sel = highlight */
function safe(i, k, y) {
  if (k <= 0) return; ctx.save(); const s = eob(clamp(k)); ctx.translate(540, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 30; rr(ctx, -450, -140, 900, 280, 36, '#FFFFFF'); ctx.shadowBlur = 0;
  if (i === 0) { rr(ctx, -410, -110, 130, 220, 24, '#16191F'); rr(ctx, -400, -98, 110, 196, 16, '#1D70B8'); T(ctx, '✈️', -345, -30, 50, '#FFF', 900, 'center'); T(ctx, 'Help', -345, 42, 28, '#FFF', 900, 'center'); }
  if (i === 1) { ctx.save(); ctx.rotate(-0.04); rr(ctx, -416, -112, 150, 224, 8, '#F7F3E8'); ctx.strokeStyle = '#D8CDB4'; ctx.lineWidth = 3; ctx.stroke(); T(ctx, 'BILL', -341, -78, 32, INK, 900, 'center'); for (let j = 0; j < 4; j++) rr(ctx, -396, -48 + j * 26, j % 2 ? 80 : 108, 10, 5, '#C9C2B0'); rr(ctx, -400, 66, 118, 28, 8, YEL); ctx.restore(); }
  if (i === 2) { rr(ctx, -424, -72, 184, 144, 16, '#2B3F63'); ctx.fillStyle = '#111'; ctx.fillRect(-424, -46, 184, 30); rr(ctx, -410, 2, 110, 24, 4, '#F2F2F2'); rr(ctx, -410, 38, 150, 22, 6, YEL); }
  T(ctx, ['THE COMPANY\'S APP', 'YOUR BILL', 'BACK OF YOUR CARD'][i], -215, -42, 52, INK, 900); T(ctx, '📞 ' + REAL, -215, 36, 42, GREEN, 900);
  ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(396, 78, 36, 0, 7); ctx.fill(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(380, 79); ctx.lineTo(392, 92); ctx.lineTo(413, 64); ctx.stroke(); ctx.restore();
}
/** the departures board (1200 x 600); k flips Dave's flight to CANCELLED */
function board(g, w, h, k) {
  g.fillStyle = '#0F1C33'; g.fillRect(0, 0, w, h); T(g, 'DEPARTURES', 50, 62, 54, YEL, 900); T(g, '23 DEC', w - 50, 62, 44, '#FFF', 900, 'right');
  [['09:40', 'EDINBURGH', 'ON TIME', '#6FE09B'], ['10:15', 'BELFAST', 'x', ''], ['10:50', 'DUBLIN', 'BOARDING', '#6FE09B'], ['11:25', 'NEWCASTLE', 'ON TIME', '#6FE09B']].forEach(([a, b, c, col], i) => { const y = 170 + i * 112, mine = i === 1; if (mine) { g.fillStyle = k > 0.5 ? '#B3202F' : '#1D3357'; g.fillRect(24, y - 50, w - 48, 100); } T(g, a, 50, y, 56, '#FFF', 900); T(g, b, 260, y, 56, '#FFF', 900); T(g, mine ? (k > 0.5 ? 'CANCELLED' : 'ON TIME') : c, w - 50, y, 56, mine ? (k > 0.5 ? '#FFF' : '#6FE09B') : col, 900, 'right'); });
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('SCAM ALERT'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.12, bloomThreshold: 0.9, vignette: 0.28, warm: 0.02 };
  const DIM = { ...IN, exposure: 0.76, warm: -0.02, vignette: 0.4 };
  const look = { skin: '#E0B08E', shirt: '#3F7F5F', pants: '#3A3F55', hair: '#4A3222', iris: '#3A5A7E' };
  const A = CY.airport(E), dv = new Human(look), PH = CY.phone3d(), sc = CY.suitcase('#E0A030'); A.scene.add(dv.group); A.scene.add(sc); dv.arm.R.el.add(PH.group); PH.group.position.set(0, -0.37, 0.05); PH.group.rotation.set(-1.2, 0, 0);
  const crowdL = [['#8D5A3B', '#F2B233', '#140E0A'], ['#F0C6A4', '#4F8FC9', '#C79A5B'], ['#C99474', '#8E5EA2', '#1A1009'], ['#E0B08E', '#5E9A50', '#6B3E22'], ['#5E3B26', '#E87A8C', '#140E0A'], ['#F0C6A4', '#D98B4A', '#8C8C8C'], ['#E0B08E', '#3F6F7F', '#3A2618'], ['#C99474', '#C9C15A', '#1A1009']];
  const crowd = crowdL.map(([skin, shirt, hair], i) => { const h = new Human({ skin, shirt, pants: ['#33384A', '#5A4A3F', '#2F5D8A'][i % 3], hair, iris: '#3A2618' }); h.group.visible = false; if (i % 3 === 1) longHair(h, hair); A.scene.add(h.group); return h; });
  const Q = CY.studyRoom(E); Q.lights.key.intensity *= 0.45; Q.scene.background = new THREE.Color('#A8A39A');
  const bad = new Human({ skin: '#D9A888', shirt: '#3B3F47', pants: '#22283A', hair: '#1A1009', iris: '#3A2618' }); bad.group.position.set(0.3, 0, -0.2); bad.group.rotation.y = Math.PI; Q.scene.add(bad.group);
  { const m = new THREE.MeshStandardMaterial({ color: '#15181D', roughness: 0.4 }), r = new THREE.MeshStandardMaterial({ color: '#D62839', roughness: 0.4 }); const hb = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.012, 10, 32, Math.PI), m); hb.position.set(0, 0.1, 0); bad.head.add(hb); for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.03, 20), r); e.rotation.z = Math.PI / 2; e.position.set(s * 0.13, 0.08, 0); bad.head.add(e); } const mc = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.11, 4, 10), m); mc.position.set(0.1, 0.0, 0.08); mc.rotation.set(Math.PI / 2.4, 0, 0.35); bad.head.add(mc); }
  const stand = (o = {}) => { dv.group.position.set(0, 0, 0); dv.group.rotation.set(0, 0.25, 0); dv.pose({ shL: [8, 0, 8], shR: [38, 0, -6], elL: 14, elR: 88, head: [22, 0, 0], ...o }); dv.hips.position.y = 0.93; sc.position.set(-0.55, 0, 0.1); sc.rotation.set(0, 0.3, 0); };
  const earPose = { shR: [85, -10, 30], elR: 135, head: [2, 0, 0] }; // hand at the right ear (solved); the phone hangs on the head for this shot
  const EP = CY.phone3d(); EP.group.position.set(0.137, 0.085, 0.03); EP.group.rotation.set(0.35, Math.PI / 2, 0, 'YXZ'); dv.head.add(EP.group); EP.group.visible = false;
  const air = (a, b, la, k, x = {}, bd = 0) => { A.boardGroup.visible = !!bd; cam.position.copy(lerpV(a, b, eio(clamp(k)))); cam.lookAt(la); E.render(A.scene, cam, { ...IN, focus: cam.position.distanceTo(V3(0, 1.4, 0)), ...x }); BL(); };
  const airBlur = (t) => { stand(); const a = Math.sin(t * 0.25) * 0.15; air(V3(0.8 + a, 1.55, 3.0), V3(0.8 + a, 1.55, 3.0), V3(0, 1.35, 0), 0, { focus: 9, aperture: 0.008, maxblur: 0.014 }); };
  A.board((g, w, h) => board(g, w, h, 0));

  // 0 · Would you call the first number you find online?
  { const st = cut(0), fn = Wd('first', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: Dave in the airport (soft); big phone: search results, the first one is "Bluewing Air Helpline 📞 020 7946 0958"; hook WOULD YOU CALL THIS / NUMBER FROM ONLINE?; result 1 glows on "first number"', draw(lt, d, t) {
      airBlur(t); phone2d(540, 1000 - lt * 8, 1.1, (g, w, h) => search(g, w, h, 1, 1, seg(lt, fn - 0.2, fn + 0.1), seg(lt, fn + 0.5, fn + 1.1) * 0.6)); hookCard('WOULD YOU CALL', 'THIS NUMBER?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + fn, 'tock', { gain: 0.35 }); }

  // 1 · Dave's flight is cancelled. He searches for the airline's helpline, and calls.
  { const st = cut(1), ca = Wd('cancelled', 1) - st, se = Wd('searches', 1) - st, cl = Wd('calls', 1) - st;
    add({ id: 'S02', at: st, note: 'Dave from behind with his suitcase under the departures board; on "cancelled" the BELFAST row flips to red CANCELLED; on "searches" big phone types "bluewing air helpline" and the results pop; on "calls" the number is tapped', draw(lt, d, t) {
      if (lt < se - 0.15) { A.board((g, w, h) => board(g, w, h, seg(lt, ca - 0.1, ca))); stand({ shR: [6, 0, 6], elR: 14, head: [-14, 0, 0] }); dv.group.rotation.y = Math.PI; A.boardGroup.scale.setScalar(0.62); A.boardGroup.position.set(0, 0.78, 0); air(V3(0.35, 1.45, 7.4), V3(0.2, 1.5, 6.6), V3(0, 1.95, -1), lt / se, { aperture: 0.0006 }, 1); pill(lt < ca - 0.1 ? 'DAVE\'S FLIGHT…' : 'CANCELLED', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', lt < ca - 0.1 ? DARK : RED, 66); }
      else { airBlur(t); phone2d(540, 900, 1.12, (g, w, h) => search(g, w, h, seg(lt, se - 0.1, se + 0.7), seg(lt, se + 0.8, se + 1), 0, seg(lt, cl - 0.15, cl + 0.3))); pill(lt < cl - 0.1 ? 'HE SEARCHES…' : '…AND CALLS', 540, 330, eob(seg(lt, se - 0.15, se + 0.15)), '#FFFFFF', DARK, 60); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ca - 0.05, 'pop', { gain: 0.45 }); cue(st + se - 0.15, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 6; i++) cue(st + se + i * 0.11, 'tock', { gain: 0.2 }); cue(st + cl, 'pop', { gain: 0.4 }); }

  // 2 · A friendly voice says: I can sort your refund. I just need your card details.
  { const st = cut(2), sr = Wd('sort', 2) - st, nd = Wd('need', 2) - st;
    add({ id: 'S03', at: st, note: 'Dave with the phone at his ear, relieved; then the big call screen: "I can sort your refund 😊", then a red bubble "I just need your CARD DETAILS" on "need"', draw(lt, d, t) {
      if (lt < sr - 0.45) { stand(earPose); PH.group.visible = false; EP.group.visible = true; air(V3(0.95, 1.6, 2.2), V3(0.8, 1.58, 1.95), V3(0, 1.45, 0), lt / sr, { aperture: 0.003 }); PH.group.visible = true; EP.group.visible = false; pill('A FRIENDLY VOICE…', 540, 330, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 60); }
      else { airBlur(t); phone2d(540, 900, 1.12, (g, w, h) => call(g, w, h, 6 + lt, seg(lt, sr - 0.35, sr), seg(lt, nd - 0.3, nd))); pill(lt < nd - 0.3 ? 'SOUNDS HELPFUL' : 'THEN: "YOUR CARD DETAILS"', 540, 330, 1, '#FFFFFF', lt < nd - 0.3 ? DARK : RED, 54); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + sr - 0.35, 'pop', { gain: 0.4 }); cue(st + nd - 0.3, 'pop', { gain: 0.45 }); }

  // 3 · But it wasn't the airline. Scammers had planted that number online.
  { const st = cut(3), wa = Wd('wasn', 3) - st, sm = Wd('scammers', 3) - st, pl = Wd('planted', 3) - st, nu = Wd('number', 3) - st;
    add({ id: 'S04', at: st, note: 'DIM room: a scammer in a headset at a laptop (face), pill NOT THE AIRLINE; on "Scammers" over his shoulder, his screen as a card: he types the fake helpline onto someone else\'s website and hits publish (Posted ✓); pill THEY PLANTED THE NUMBER', draw(lt, d, t) {
      const a = Math.sin(t * 16) * 4; sit(bad, { shL: [42 + a, 0, 10], shR: [42 - a, 0, 10], head: [8, lt < sm ? -12 : 0, 0] }); const f = (g, w, h) => plant(g, w, h, seg(lt, sm + 0.1, nu + 0.4)); Q.laptop.draw(f);
      if (lt < sm - 0.1) { cam.position.copy(lerpV(V3(1.75, 1.5, -1.25), V3(1.55, 1.45, -1.15), eio(clamp(lt / sm)))); cam.lookAt(0.28, 1.28, -0.2); E.render(Q.scene, cam, { ...DIM, focus: 1.65 }); BL(); pill('NOT THE AIRLINE', 540, 330, eob(seg(lt, wa - 0.15, wa + 0.15)), '#FFFFFF', RED, 72); }
      else { cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.75, 1.5, 0.05), eio(clamp((lt - sm) / (d - sm))))); cam.lookAt(0.3, 0.92, -1.0); E.render(Q.scene, cam, { ...DIM, focus: 1.4, aperture: 0.004 }); BL(); screenCard(f, 1, 960); pill('THEY PLANTED THE NUMBER', 540, 400, eob(seg(lt, pl - 0.2, pl + 0.1)), '#FFFFFF', RED, 54); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + wa, 'pop', { gain: 0.45 }); cue(st + sm - 0.1, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 8; i++) cue(st + sm + 0.15 + i * 0.14, 'tock', { gain: 0.2 }); cue(st + nu + 0.4, 'pop', { gain: 0.4 }); }

  // 4 · One in eight Brits have been shown a fake helpline by search or AI.
  { const st = cut(4), eg = Wd('eight', 4) - st, fk = Wd('fake', 4) - st, sh = Wd('search', 4) - st, ai = Wd('ai', 4) - st;
    add({ id: 'S05', at: st, note: 'eight travellers stand in the bright airport; on "eight" one gets a red ring and a red FAKE HELPLINE phone tag; pill 1 IN 8 BRITS; then SHOWN BY SEARCH 🔍 OR AI 🤖; small source label VIRGIN MEDIA O2, 2026', draw(lt, d, t) {
      dv.group.visible = false; sc.visible = false; crowd.forEach((h, i) => { const r = i < 4 ? 0 : 1; h.group.visible = true; h.group.position.set((i % 4 - 1.5) * 0.72 + r * 0.12, 0, r ? -0.95 : 0.25); h.group.rotation.set(0, Math.sin(i * 2.1) * 0.18, 0); h.pose({ shL: [4, 0, 7], shR: [4, 0, 7], elL: 12, elR: 12, head: [Math.sin(t * 1.3 + i) * 3, Math.sin(t * 0.9 + i * 1.7) * 8, 0] }); h.hips.position.y = 0.93; });
      cam.position.copy(lerpV(V3(0.4, 2.1, 7.6), V3(0.1, 2.0, 6.7), eio(clamp(lt / d)))); cam.lookAt(0.05, 1.5, 0); A.boardGroup.visible = false; E.render(A.scene, cam, { ...IN, focus: 6.8, aperture: 0.0006 }); BL(); const p = screen(V3(-0.36, 1.9, 0.25), cam), p2 = screen(V3(-0.36, 0.95, 0.25), cam); crowd.forEach((h) => (h.group.visible = false)); dv.group.visible = true; sc.visible = true;
      const k = seg(lt, eg - 0.1, eg + 0.25); if (k > 0) { ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.strokeStyle = RED; ctx.lineWidth = 14; const z = lerp(1.4, 1, eo(k)); ctx.beginPath(); ctx.ellipse(p2[0], p2[1], 135 * z, 330 * z, 0, 0, 7); ctx.stroke(); ctx.restore(); }
      pill('1 IN 8 BRITS', 540, 340, eob(k), INK, YEL, 92); if (lt > fk - 0.2) pill('SHOWN A FAKE HELPLINE', 540, 490, eob(seg(lt, fk - 0.2, fk + 0.1)), '#FFFFFF', RED, 56);
      if (lt > sh - 0.2) pill(lt < ai - 0.15 ? 'BY SEARCH 🔍' : 'BY SEARCH 🔍 OR AI 🤖', 540, 612, 1, '#FFFFFF', DARK, 48); pill('Source: Virgin Media O2, April 2026', 540, 1660, seg(lt, 0.1, 0.4), '#FFFFFF', DARK, 32);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + eg, 'pop', { gain: 0.45 }); cue(st + fk, 'pop', { gain: 0.4 }); cue(st + sh, 'tock', { gain: 0.35 }); cue(st + ai, 'tock', { gain: 0.35 }); }

  // 5 · The fix. Only use the number in the company's own app, on your bill, or on the back of your card.
  { const st = cut(5), fx = Wd('fix', 5) - st, ap = Wd('app', 5) - st, bi = Wd('bill', 5) - st, bk = Wd('back', 5) - st;
    add({ id: 'S06', at: st, note: 'airport (soft); three white cards stack in on their words, each with the real number and a green tick: THE COMPANY\'S APP, YOUR BILL, BACK OF YOUR CARD; pill THE FIX: 3 SAFE PLACES', draw(lt, d, t) {
      airBlur(t + 4); if (lt < ap - 0.35) phone2d(540, 960, 0.98, (g, w, h) => { search(g, w, h, 1, 1); stamp('DON\'T', w / 2, 260, seg(lt, fx + 0.5, fx + 0.8), 74); });
      safe(0, seg(lt, ap - 0.35, ap - 0.05), 620); safe(1, seg(lt, bi - 0.2, bi + 0.1), 920); safe(2, seg(lt, bk - 0.2, bk + 0.1), 1220); pill(lt < ap - 0.35 ? 'THE FIX' : 'THE FIX: 3 SAFE PLACES', 540, 340, eob(seg(lt, fx - 0.1, fx + 0.2)), '#FFFFFF', GREEN, 58);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + fx + 0.6, 'tock', { gain: 0.4 }); for (const x of [ap - 0.3, bi - 0.15, bk - 0.15]) cue(st + x, 'sparkle', { gain: 0.35 }); }

  // 6 · Comment HELPLINE
  { const st = cut(6), ky = Wd('helpline', 6) - st;
    add({ id: 'S07', at: st, note: 'airport (soft); COMMENT HELPLINE card ("I\'ll DM you the checklist")', draw(lt, d, t) { airBlur(t + 7); commentCard('HELPLINE', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the checklist"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 8; i++) cue(st + ky - 0.25 + i * 0.06, 'tock', { gain: 0.25 }); }

  // 7 · Send this to someone flying home for Christmas. And follow for more.
  { const st = cut(7), fl = Wd('flying', 7) - st, fo = Wd('follow', 7) - st;
    add({ id: 'S08', at: st, note: 'Dave walks toward us through the airport pulling his suitcase, board all green; SEND THIS TO SOMEONE FLYING HOME ✈️, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      A.board((g, w, h) => board(g, w, h, 0)); const z = -1.2 + lt * 0.55; dv.group.position.set(0, 0, z); dv.group.rotation.set(0, 0, 0); PH.group.visible = false; walkPose(dv, lt * 5, { shL: [-22, 0, 14], elL: 6 }); sc.position.set(-0.36, 0.02, z - 0.5); sc.rotation.set(-0.45, 0, 0); cam.position.set(0.4, 1.55, 6.4 + lt * 0.15); cam.lookAt(0, 1.6, 0); A.boardGroup.visible = false; E.render(A.scene, cam, { ...IN, focus: 6.4, aperture: 0.0012 }); BL(); PH.group.visible = true;
      if (lt < fo - 0.1) { pill('SEND THIS TO SOMEONE', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 60); pill('FLYING HOME ✈️', 540, 470, eob(seg(lt, fl - 0.15, fl + 0.15)), INK, YEL, 72); }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fl, 'pop', { gain: 0.45 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
