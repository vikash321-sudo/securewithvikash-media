// DAY 21/30 · SECURE YOURSELF · APPS THAT SPY ON YOU (check app permissions) : SecureWithVikash, Deep Dive 3D (bright study room, sunny street).
// Frame 1 = a torch app asking for your contacts + WHY DOES A TORCH APP / NEED YOUR CONTACTS?; DAY pill from 3 s.
// Jess and "Torch+" are made up. Sources: Google Android Help 9431959 (Permission manager), Apple iPhone User Guide (Privacy & Security).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill } from './core/look2d.js';
import { seriesPill, phone2d, T, commentCard, checkRow, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, finger, longHair, walkPose, sit, screen } from './core/reelkit.js';

/** home screen with the torch app, plus a permission pop-up (what, k = pop-up in, tap = Allow pressed) */
function perm(g, w, h, what, icon, k, tap) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6FA8DC'); gr.addColorStop(1, '#3D6E9E'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 12; i++) { const x = 30 + (i % 4) * 80, y = 90 + Math.floor(i / 4) * 100; rr(g, x, y, 60, 60, 16, i === 5 ? '#1F2A44' : 'rgba(255,255,255,0.35)'); }
  T(g, '🔦', 140, 221, 34, '#FFF', 900, 'center'); T(g, 'Torch+', 140, 268, 15, '#FFF', 800, 'center');
  if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, 0, w, h);
  const y0 = lerp(330, 300, eo(clamp(k * 2))); rr(g, 30, y0, w - 60, 300, 26, '#F4F5F8');
  T(g, icon, w / 2, y0 + 50, 44, INK, 900, 'center'); T(g, '"Torch+" would like', w / 2, y0 + 108, 24, INK, 900, 'center'); T(g, `to access your ${what}`, w / 2, y0 + 140, 24, INK, 900, 'center');
  g.fillStyle = '#D5D8DF'; g.fillRect(30, y0 + 190, w - 60, 2); T(g, "Don't Allow", w / 2, y0 + 222, 24, '#1D70B8', 700, 'center'); g.fillStyle = '#D5D8DF'; g.fillRect(30, y0 + 246, w - 60, 2);
  if (tap > 0) rr(g, 46, y0 + 252, w - 92, 42, 14, '#D7E8F7'); T(g, 'Allow', w / 2, y0 + 273, 24, '#1D70B8', 900, 'center'); if (tap > 0) finger(g, w / 2 + 40, y0 + 273, tap);
  g.restore();
}
/** contacts list being copied out (k) */
function contacts(g, w, h, k) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); T(g, 'Contacts', 24, 80, 34, INK, 900);
  const names = ['Mum', 'Dad', 'Gran', 'Priya', 'Tom (work)', 'Dentist', 'Ellie', 'Sam'];
  names.forEach((n, i) => { const y = 140 + i * 66; g.fillStyle = '#E6EAF0'; g.beginPath(); g.arc(50, y, 22, 0, 7); g.fill(); T(g, n[0], 50, y + 1, 20, INK, 900, 'center'); T(g, n, 86, y, 24, INK, 700); g.fillStyle = '#EEF0F4'; g.fillRect(86, y + 30, w - 110, 1);
    const kk = clamp(k * 10 - i); if (kk > 0) { g.save(); g.globalAlpha = kk; rr(g, w - 128, y - 16, 108, 32, 16, RED); T(g, 'copied ↗', w - 74, y + 1, 16, '#FFF', 900, 'center'); g.restore(); } });
}
/** iPhone Settings > Privacy & Security (step 0 settings list, 1 privacy list + Contacts panel; tap 0..1) */
function iosSettings(g, w, h, step, tap) {
  g.fillStyle = '#F2F2F7'; g.fillRect(0, 0, w, h);
  if (step === 0) { T(g, 'Settings', 24, 80, 34, INK, 900); const rows = [['📶', 'Wi-Fi'], ['🔔', 'Notifications'], ['⚙️', 'General'], ['✋', 'Privacy & Security'], ['🔋', 'Battery']];
    rows.forEach(([ic, t], i) => { const y = 140 + i * 70; rr(g, 16, y - 28, w - 32, 56, 12, i === 3 && tap > 0 ? '#D7E8F7' : '#FFF'); T(g, ic, 44, y, 22, INK, 900, 'center'); T(g, t, 74, y, 22, INK, i === 3 ? 900 : 700); T(g, '›', w - 36, y, 26, '#9AA3B2', 700, 'center'); if (i === 3 && tap > 0) finger(g, w / 2, y, tap); }); }
  else { T(g, 'Privacy & Security', 24, 80, 28, INK, 900); const rows = [['📍', 'Location Services'], ['👥', 'Contacts'], ['🎙️', 'Microphone'], ['📷', 'Camera'], ['🖼️', 'Photos']];
    rows.forEach(([ic, t], i) => { const y = 140 + i * 70; rr(g, 16, y - 28, w - 32, 56, 12, '#FFF'); T(g, ic, 44, y, 22, INK, 900, 'center'); T(g, t, 74, y, 22, INK, 800); T(g, '›', w - 36, y, 26, '#9AA3B2', 700, 'center'); });
    if (tap > 0) { g.save(); g.globalAlpha = clamp(tap * 3); rr(g, 16, 500, w - 32, 170, 16, '#FFF'); T(g, 'Contacts', 34, 532, 20, '#5B6577', 800); T(g, '🔦 Torch+', 34, 576, 24, INK, 900); const on = tap < 0.6; rr(g, w - 104, 558, 70, 38, 19, on ? '#34C759' : '#C7CAD1'); g.fillStyle = '#FFF'; g.beginPath(); g.arc(on ? w - 53 : w - 85, 577, 15, 0, 7); g.fill(); T(g, on ? 'Allowed' : 'Off', 34, 630, 20, on ? RED : GREEN, 900); if (tap > 0.3 && tap < 0.8) finger(g, w - 69, 577, clamp((tap - 0.3) * 3)); g.restore(); } }
}
/** Android Permission manager → Contacts → Torch+ (k: tap / toggle to Don't allow) */
function android(g, w, h, step, k) {
  g.fillStyle = '#F7F9FC'; g.fillRect(0, 0, w, h);
  if (step === 0) { T(g, 'Permission manager', 24, 80, 28, INK, 900); [['📍', 'Location'], ['🎙️', 'Microphone'], ['👥', 'Contacts'], ['📷', 'Camera']].forEach(([ic, t], i) => { const y = 150 + i * 76; rr(g, 16, y - 30, w - 32, 60, 18, i === 2 && k > 0 ? '#DDE9F8' : '#FFF'); T(g, ic, 46, y, 24, INK, 900, 'center'); T(g, t, 80, y, 24, INK, 800); if (i === 2 && k > 0) finger(g, w / 2, y, k); }); }
  else { T(g, 'Contacts', 24, 80, 30, INK, 900); const on = k < 0.5; T(g, on ? 'ALLOWED' : 'NOT ALLOWED', 24, 140, 18, '#5B6577', 900); rr(g, 16, 160, w - 32, 70, 18, '#FFF'); T(g, '🔦', 46, 195, 26, INK, 900, 'center'); T(g, 'Torch+', 80, 195, 24, INK, 900); T(g, on ? 'Allow' : "Don't allow", w - 34, 195, 20, on ? RED : GREEN, 900, 'right');
    if (k > 0 && k < 0.6) finger(g, w - 90, 195, clamp(k * 3)); }
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('DAY 21/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.003, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const look = { skin: '#8D5A3B', shirt: '#7A4FB5', pants: '#2F3A55', hair: '#1A1009', iris: '#2A1A10' };
  const R = CY.studyRoom(E), jess = new Human(look); R.scene.add(jess.group); longHair(jess, look.hair);
  const HF = CY.houseFront(E, { doorNum: '21' }), jess2 = new Human(look); HF.scene.add(jess2.group); longHair(jess2, look.hair);
  const room = (focus, x = {}) => { E.render(R.scene, cam, { ...IN, focus, ...x }); BL(); };
  const seat = (o = {}) => { jess.group.position.set(0.3, 0, -0.2); jess.group.rotation.set(0, Math.PI, 0); sit(jess, o); };
  const face = (lt, d, o = {}) => { seat({ head: [16, 0, 0], ...o }); cam.position.copy(lerpV(V3(1.94, 1.53, -1.45), V3(1.75, 1.48, -1.3), eio(clamp(lt / d)))); cam.lookAt(0.28, 1.2, -0.2); room(1.65, { aperture: 0.003 }); };
  const blurRoom = (t) => { seat(); const a = Math.sin(t * 0.3) * 0.1; cam.position.set(1.4 + a, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); room(9, { aperture: 0.01, maxblur: 0.016 }); };
  R.laptop.draw((g, w, h) => { g.fillStyle = '#EAF3FF'; g.fillRect(0, 0, w, h); T(g, '📚 Revision notes', 40, 60, 34, INK, 900); });

  // 0 · Why would a torch app need your contacts?
  { const st = cut(0);
    add({ id: 'S01', at: st, note: 'frame 1: room soft; big phone: "Torch+" asks to access your contacts; hook WHY DOES A TORCH APP / NEED YOUR CONTACTS?', draw(lt, d, t) {
      blurRoom(t); phone2d(540, 1000 - lt * 8, 1.0, (g, w, h) => perm(g, w, h, 'contacts', '👥', 1, 0)); hookCard('WHY DOES A TORCH APP', 'NEED YOUR CONTACTS?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); }

  // 1 · Jess downloads a free one. Location? Allow. Microphone? Allow. Contacts? Allow.
  { const st = cut(1), lo = Wd('location', 1) - st, mi = Wd('microphone', 1) - st, co = Wd('contacts', 1) - st, a = [lo, mi, co].map((x) => x + 0.85);
    add({ id: 'S02', at: st, note: 'Jess at her desk looks down at her phone (pill JESS GETS A FREE TORCH APP); then the phone: pop-ups Location / Microphone / Contacts land on their words and her finger taps Allow on each; pills stack LOCATION ✓ MICROPHONE ✓ CONTACTS ✓ in red', draw(lt, d, t) {
      if (lt < lo - 0.35) { face(lt, lo); pill('JESS GETS A FREE TORCH APP', 540, 340, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 56); }
      else { blurRoom(t); const i = lt < mi - 0.2 ? 0 : lt < co - 0.2 ? 1 : 2, W2 = [['location', '📍'], ['microphone', '🎙️'], ['contacts', '👥']][i], s0 = [lo, mi, co][i] - 0.3;
        phone2d(540, 960, 1.15, (g, w, h) => perm(g, w, h, W2[0], W2[1], seg(lt, s0, s0 + 0.3), seg(lt, a[i] - 0.15, a[i] + 0.1)));
        ['LOCATION ✓', 'MICROPHONE ✓', 'CONTACTS ✓'].forEach((x, j) => pill(x, 540, 280 + j * 90, eob(seg(lt, a[j], a[j] + 0.25)), '#FFFFFF', RED, 46)); }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); [lo, mi, co].forEach((x, j) => { cue(st + x - 0.3, 'pop', { gain: 0.35 }); cue(st + a[j], 'tock', { gain: 0.35 }); }); }

  // 2 · Now a torch can track where she goes, and read everyone she knows.
  { const st = cut(2), tr = Wd('track', 2) - st, ev = Wd('everyone', 2) - st;
    add({ id: 'S03', at: st, note: 'sunny street: Jess walks past her house, a trail of red location pins follows her (pill TRACKS WHERE SHE GOES); on "everyone" the phone: her contacts (Mum, Dad, Gran…) get red "copied ↗" tags one by one; pill READS EVERY CONTACT', draw(lt, d, t) {
      if (lt < ev - 0.3) { jess2.group.rotation.set(0, Math.PI / 2, 0); const x = -0.9 + lt * 0.6; jess2.group.position.set(x, 0, 1.4); walkPose(jess2, lt * 5);
        cam.position.copy(lerpV(V3(0.2, 1.5, 5.6), V3(0.5, 1.45, 5.2), eio(clamp(lt / ev)))); cam.lookAt(0.0, 1.1, 1.4); E.render(HF.scene, cam, { ...OUT, focus: 4.2, aperture: 0.0015 }); BL();
        for (let i = 0; i < 6; i++) { const px = x - 0.3 - i * 0.35; const [sx, sy] = screen(V3(px, 0.05, 1.4), cam); ctx.save(); ctx.globalAlpha = clamp((lt - tr + 0.3) * 3) * (1 - i * 0.12); T(ctx, '📍', sx, sy - 34, 80, RED, 900, 'center'); ctx.restore(); }
        pill('TRACKS WHERE SHE GOES', 540, 340, eob(seg(lt, tr - 0.2, tr + 0.1)), '#FFFFFF', RED, 60); }
      else { blurRoom(t); phone2d(540, 960, 1.15, (g, w, h) => contacts(g, w, h, seg(lt, ev - 0.2, d - 0.2))); pill('READS EVERY CONTACT', 540, 340, eob(seg(lt, ev - 0.2, ev + 0.1)), '#FFFFFF', RED, 62); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + tr - 0.2, 'pop', { gain: 0.4 }); cue(st + ev - 0.3, 'whoosh', { gain: 0.35 }); for (let i = 0; i < 5; i++) cue(st + ev + i * 0.2, 'tock', { gain: 0.2 }); }

  // 3 · Here's the fix. On iPhone, open Settings, then Privacy and Security.
  { const st = cut(3), fx = Wd('fix', 3) - st, se = Wd('settings', 3) - st, pr = Wd('privacy', 3) - st;
    add({ id: 'S04', at: st, note: 'Jess at her desk again (pills THE FIX + 2 MINUTES); then iPhone Settings: finger taps Privacy & Security on "privacy", list Location / Contacts / Microphone / Camera / Photos, then Contacts panel: Torch+ switch goes from green to Off; pills IPHONE + SETTINGS › PRIVACY & SECURITY', draw(lt, d, t) {
      if (lt < se - 0.3) { face(lt, se, { head: [26, -4, 0] }); pill('THE FIX', 540, 340, eob(seg(lt, fx - 0.2, fx + 0.1)), '#FFFFFF', GREEN, 72); pill('2 MINUTES', 540, 460, eob(seg(lt, fx, fx + 0.3)), INK, YEL, 56); }
      else { blurRoom(t); const step = lt < pr + 0.25 ? 0 : 1; phone2d(540, 960, 1.15, (g, w, h) => iosSettings(g, w, h, step, step === 0 ? seg(lt, pr - 0.3, pr) : seg(lt, pr + 0.8, d - 0.1))); pill('IPHONE', 540, 300, 1, '#FFFFFF', DARK, 52); pill('SETTINGS › PRIVACY & SECURITY', 540, 410, eob(seg(lt, pr - 0.2, pr + 0.1)), INK, YEL, 42); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + fx - 0.2, 'sparkle', { gain: 0.35 }); cue(st + se - 0.3, 'whoosh', { gain: 0.35 }); cue(st + pr, 'tock', { gain: 0.35 }); }

  // 4 · On Android, find Permission manager. Switch off anything an app doesn't need.
  { const st = cut(4), pe = Wd('permission', 4) - st, sw = Wd('switch', 4) - st, ne = Wd('need', 4) - st;
    add({ id: 'S05', at: st, note: 'Android phone: Permission manager list, finger taps Contacts after "permission"; then Contacts: Torch+ "Allow" flips to green "Don\'t allow" on "switch"; then card ✓ OFF IF IT DOESN\'T NEED IT on "need"', draw(lt, d, t) {
      blurRoom(t + 3); const step = lt < sw - 0.3 ? 0 : 1; phone2d(540, 960, 1.15, (g, w, h) => android(g, w, h, step, step === 0 ? seg(lt, pe + 0.4, pe + 0.8) : seg(lt, sw - 0.2, sw + 0.4)));
      pill('ANDROID', 540, 300, 1, '#FFFFFF', DARK, 52); pill('PERMISSION MANAGER', 540, 410, eob(seg(lt, pe - 0.2, pe + 0.1)), INK, YEL, 48);
      checkRow("OFF IF IT DOESN'T NEED IT", 1180, seg(lt, ne - 0.3, ne), true, 48);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + pe, 'pop', { gain: 0.35 }); cue(st + sw, 'tock', { gain: 0.4 }); cue(st + ne - 0.3, 'sparkle', { gain: 0.35 }); }

  // 5 · Comment SPY and I'll send you the two-minute guide.
  { const st = cut(5), ky = Wd('spy', 5) - st;
    add({ id: 'S06', at: st, note: 'room soft; COMMENT SPY card ("I\'ll DM you the 2-minute guide")', draw(lt, d, t) { blurRoom(t + 6); commentCard('SPY', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the 2-minute guide"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); }

  // 6 · That's Day twenty-one. Tomorrow: never give your real email again. Follow for more.
  { const st = cut(6), dy = Wd('day', 6) - st, tm = Wd('tomorrow', 6) - st, fo = Wd('follow', 6) - st;
    add({ id: 'S07', at: st, note: 'sunny street: Jess walks away from her front door (21) towards us, relaxed; pills DAY 21 ✓, TOMORROW: NEVER GIVE YOUR REAL EMAIL, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      jess2.group.rotation.set(0, 0, 0); jess2.group.position.set(0.1, 0, 0.6 + lt * 0.55); walkPose(jess2, lt * 5); cam.position.set(0.5, 1.6, 8.2 + lt * 0.2); cam.lookAt(0.1, 1.4, 0); E.render(HF.scene, cam, { ...OUT, focus: 6, aperture: 0.0012 }); BL();
      if (lt < fo - 0.1) { pill('DAY 21 ✓', 540, 340, eob(seg(lt, dy - 0.1, dy + 0.2)), '#FFFFFF', GREEN, 70); if (lt > tm - 0.15) { pill('TOMORROW:', 540, 470, eob(seg(lt, tm - 0.15, tm + 0.1)), INK, YEL, 56); pill('NEVER GIVE YOUR REAL EMAIL', 540, 580, eob(seg(lt, tm + 0.3, tm + 0.6)), '#FFFFFF', DARK, 48); } }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy, 'sparkle', { gain: 0.35 }); cue(st + tm, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
