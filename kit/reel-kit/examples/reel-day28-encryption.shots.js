// DAY 28/30 · SECURE YOURSELF · DISK ENCRYPTION (Device encryption / FileVault) : SecureWithVikash, Deep Dive 3D (sunny train platform, bright study room).
// Frame 1 = a laptop lock screen with a password + hook YOUR LAPTOP HAS A PASSWORD / SO YOUR FILES ARE SAFE?; DAY pill from 3 s.
// Tom, the train and the thief are made up. Sources: Microsoft "Device Encryption in Windows", Apple "Protect data on your Mac with FileVault".
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, lineWords } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as CY from './core/cyber.js';
import { pill, label } from './core/look2d.js';
import { seriesPill, T, commentCard, stamp, RED, GREEN, INK, YEL } from './core/ui2d.js';
import { V3, lerpV, DARK, rr, hookCard, screenCard, finger, walkPose, sit, screen } from './core/reelkit.js';

const WX = (w, l) => lineWords(l).find((x) => x.w.replace(/[^a-z0-9]/gi, '').toLowerCase() === w).s;
const BLUE = '#1D6FD1';
/** lock screen: name, password dots, padlock */
function lockScreen(g, w, h, dots = 8) {
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#2B6CB0'); gr.addColorStop(1, '#5FA8D3'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  T(g, '10:42', w / 2, 110, 76, '#FFF', 800, 'center'); g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc(w / 2, 240, 56, 0, 7); g.fill(); T(g, 'T', w / 2, 242, 56, BLUE, 900, 'center');
  T(g, 'Tom', w / 2, 330, 34, '#FFF', 900, 'center'); const x0 = w / 2 - 170; rr(g, x0, 372, 340, 62, 14, 'rgba(255,255,255,0.95)');
  for (let i = 0; i < dots; i++) { g.fillStyle = INK; g.beginPath(); g.arc(x0 + 40 + i * 30, 403, 8, 0, 7); g.fill(); } T(g, '🔒', x0 + 300, 404, 28, INK, 900, 'center');
}
/** the stolen drive: mode 0 = drive slides out of the laptop (k), mode 1 = drive plugged into the thief's computer (k) */
function driveCard(g, w, h, mode, k) {
  g.fillStyle = '#F3F5F8'; g.fillRect(0, 0, w, h);
  const drive = (x, y, s = 1) => { g.save(); g.translate(x, y); g.scale(s, s); rr(g, -110, -34, 220, 68, 10, '#2C3440'); rr(g, -96, -22, 120, 44, 6, '#3E8E5E'); rr(g, 40, -20, 56, 40, 4, '#C9CED6'); T(g, 'DRIVE', -36, 1, 20, '#FFF', 900, 'center'); g.restore(); };
  if (mode === 0) { // laptop seen from below with the back panel off
    rr(g, 90, 110, 520, 340, 24, '#B7BEC8'); rr(g, 110, 130, 480, 300, 16, '#6B7684'); for (let i = 0; i < 5; i++) rr(g, 130 + i * 60, 160, 44, 230, 8, '#4F5966'); rr(g, 450, 170, 120, 90, 8, '#58606C');
    drive(lerp(430, 720, eio(k)), 340, 1.05); T(g, 'Tom\'s laptop', 350, 490, 28, INK, 900, 'center');
  } else { // the thief's computer with a cable to the drive
    rr(g, 470, 90, 360, 250, 16, '#1E2229'); rr(g, 486, 106, 328, 218, 8, '#FFFFFF'); rr(g, 430, 340, 440, 22, 8, '#B7BEC8');
    T(g, 'New drive found', 650, 160, 24, INK, 900, 'center'); g.save(); g.globalAlpha = clamp(k * 2); rr(g, 540, 190, 220, 44, 22, RED); T(g, 'OPEN', 650, 213, 22, '#FFF', 900, 'center'); g.restore();
    g.strokeStyle = '#2C3440'; g.lineWidth = 10; g.beginPath(); g.moveTo(296, 330); g.bezierCurveTo(380, 330, 380, 350, lerp(300, 470, eio(clamp(k * 1.6))), 350); g.stroke(); drive(180, 330, 1.05);
    T(g, 'his own computer', 650, 420, 28, RED, 900, 'center');
  }
}
/** file explorer of the drive: rows appear (rows), scrambled (scr 0..1) */
const FILES = [['📷', 'Photos', '1,284 items'], ['🏦', 'Bank statements', '36 files'], ['🛂', 'Passport scan.pdf', '2.1 MB']];
function explorer(g, w, h, rows, scr = 0, t = 0) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#E8ECF2'; g.fillRect(0, 0, w, 74); T(g, scr > 0.5 ? '🔒 Drive (encrypted)' : '📁 Drive (Tom)', 30, 38, 28, scr > 0.5 ? GREEN : INK, 900);
  const glyph = '#%@&$*!?{}[]<>~^=+';
  FILES.forEach(([ic, n, s], i) => { const y = 120 + i * 130; g.save(); g.globalAlpha = clamp(rows * 3 - i); rr(g, 30, y, w - 60, 110, 16, scr > 0.5 ? '#E8F6EE' : (i ? '#FDECEE' : '#F4F6FA'));
    if (scr < 0.5) { T(g, ic, 90, y + 56, 52, INK, 900, 'center'); T(g, n, 150, y + 44, 34, INK, 900); T(g, s, 150, y + 82, 22, '#5B6577', 700); }
    else { let str = ''; for (let j = 0; j < 18; j++) str += glyph[Math.floor((Math.sin(i * 31 + j * 7 + Math.floor(t * 12) * 3) * 0.5 + 0.5) * (glyph.length - 1))]; T(g, '🔒', 90, y + 56, 46, GREEN, 900, 'center'); T(g, str, 150, y + 56, 36, '#5B6577', 900); }
    g.restore(); });
}
/** Windows Settings: sidebar with Privacy & security (hi), Device encryption toggle (on) */
function winSettings(g, w, h, hi, on) {
  g.fillStyle = '#F3F3F3'; g.fillRect(0, 0, w, h); T(g, 'Settings', 30, 40, 26, INK, 800);
  ['System', 'Bluetooth & devices', 'Network & internet', 'Apps', 'Accounts', 'Privacy & security', 'Windows Update'].forEach((s, i) => { const y = 100 + i * 58; if (i === 5 && hi > 0) { rr(g, 14, y - 24, 290, 48, 10, `rgba(29,111,209,${0.15 + 0.15 * hi})`); rr(g, 14, y - 14, 5, 28, 3, BLUE); } T(g, s, 34, y, 21, INK, i === 5 && hi > 0 ? 900 : 600); });
  T(g, hi > 0 ? 'Privacy & security' : 'System', 340, 100, 34, INK, 900);
  if (hi > 0.5) { rr(g, 340, 150, 510, 110, 12, '#FFFFFF'); T(g, '🔐', 380, 205, 34, INK, 900, 'center'); T(g, 'Device encryption', 420, 190, 24, INK, 900); T(g, 'Help protect your data', 420, 224, 18, '#5B6577', 700);
    const tx = 760, c = on > 0.5; rr(g, tx, 186, 72, 38, 19, c ? BLUE : '#FFFFFF'); g.strokeStyle = c ? BLUE : '#5B6577'; g.lineWidth = 2; g.beginPath(); g.roundRect(tx, 186, 72, 38, 19); g.stroke(); g.fillStyle = c ? '#FFF' : '#5B6577'; g.beginPath(); g.arc(lerp(tx + 19, tx + 53, eo(on)), 205, 11, 0, 7); g.fill();
    T(g, c ? 'On' : 'Off', 712, 205, 20, INK, 800); if (on > 0 && on < 1) finger(g, tx + 36, 205, on);
    for (let i = 0; i < 3; i++) rr(g, 340, 280 + i * 76, 510, 62, 12, '#FFFFFF'); }
}
/** Mac System Settings: Privacy & Security (hi) → FileVault, Turn On button (on) */
function macSettings(g, w, h, hi, on) {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#ECECEE'; g.fillRect(0, 0, 300, h); ['#FF5F57', '#FEBC2E', '#28C840'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(26 + i * 24, 26, 8, 0, 7); g.fill(); });
  ['Wi-Fi', 'Bluetooth', 'General', 'Appearance', 'Privacy & Security', 'Desktop & Dock', 'Passwords'].forEach((s, i) => { const y = 86 + i * 54; if (i === 4 && hi > 0) rr(g, 12, y - 22, 276, 44, 10, `rgba(10,132,255,${0.3 + 0.5 * hi})`); T(g, s, 30, y, 20, i === 4 && hi > 0 ? '#FFF' : INK, i === 4 && hi > 0 ? 900 : 600); });
  T(g, hi > 0 ? 'Privacy & Security' : 'General', 330, 48, 30, INK, 900);
  if (hi > 0.5) { rr(g, 330, 100, 520, 150, 14, '#F4F4F6'); T(g, 'FileVault', 360, 140, 26, INK, 900); T(g, on > 0.6 ? 'FileVault is turned on for the disk.' : 'FileVault is turned off for the disk.', 360, 180, 18, '#5B6577', 700);
    rr(g, 690, 120, 136, 44, 10, on > 0.6 ? '#E5E5EA' : '#0A84FF'); T(g, on > 0.6 ? 'Turn Off…' : 'Turn On…', 758, 142, 19, on > 0.6 ? INK : '#FFF', 800, 'center'); if (on > 0 && on < 1) finger(g, 758, 142, on);
    if (on > 0.6) T(g, '✓ Encrypted', 360, 222, 20, GREEN, 900); for (let i = 0; i < 3; i++) rr(g, 330, 272 + i * 76, 520, 60, 12, '#F4F4F6'); }
}

export function buildShots(E) {
  let BL = () => {}; const S = [], CUES = [], add = (o) => { const f = o.draw; o.draw = (lt, d, t, blit) => { BL = blit; f(lt, d, t); if (t >= 3) seriesPill('DAY 28/30 · SECURE YOURSELF'); }; S.push(o); return o; }, cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(32);
  const IN = { exposure: 0.92, aperture: 0.003, maxblur: 0.012, bloom: 0.15, bloomThreshold: 0.85, vignette: 0.26, warm: 0.04 };
  const OUT = { exposure: 0.9, aperture: 0.002, maxblur: 0.012, bloom: 0.1, bloomThreshold: 0.9, vignette: 0.25, warm: 0.02 };
  const tomLook = { skin: '#E3B08E', shirt: '#E0793A', pants: '#2F3A55', hair: '#6B4A2E', iris: '#3A2618' };
  const thiefLook = { skin: '#B98A6A', shirt: '#3C424E', pants: '#22252C', hair: '#1A1A1A', iris: '#2A1A10' };
  const ST = CY.station(E), tom = new Human(tomLook), thief = new Human(thiefLook); ST.scene.add(tom.group); ST.scene.add(thief.group);
  // a platform bench with Tom's closed laptop
  const bm = new THREE.MeshStandardMaterial({ color: '#2F6FA8', roughness: 0.5 }), legM = new THREE.MeshStandardMaterial({ color: '#8C939C', roughness: 0.35, metalness: 0.6 });
  const bench = new THREE.Group(); ST.scene.add(bench); bench.position.set(-1.2, 0, 0.6);
  const bx = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; bench.add(o); };
  bx(1.8, 0.06, 0.45, bm, 0, 0.46, 0); bx(1.8, 0.4, 0.05, bm, 0, 0.72, -0.22); for (const x of [-0.8, 0.8]) bx(0.05, 0.46, 0.4, legM, x, 0.23, 0);
  const lap = CY.laptop(); lap.lid.rotation.x = Math.PI / 2 - 0.02; lap.group.scale.setScalar(1.25);
  const putOnBench = () => { ST.scene.add(lap.group); lap.group.position.set(-0.75, 0.495, 0.62); lap.group.rotation.set(0, 0.25, 0); };
  const inHand = (h) => { h.arm.R.el.add(lap.group); lap.group.position.set(0.02, -0.28, 0.1); lap.group.rotation.set(0, 0, Math.PI / 2); };
  putOnBench();
  const platform = (pos, look, fo = 5, x = {}) => { cam.position.copy(pos); cam.lookAt(look); E.render(ST.scene, cam, { ...OUT, focus: fo, ...x }); BL(); };
  const blurPlat = (t) => { tom.group.visible = false; thief.group.visible = false; platform(V3(1.2 + Math.sin(t * 0.3) * 0.2, 1.6, 5.5), V3(-1, 1.2, 0), 14, { aperture: 0.012, maxblur: 0.018 }); tom.group.visible = true; thief.group.visible = true; };
  const R = CY.studyRoom(E), tom2 = new Human(tomLook); R.scene.add(tom2.group);
  const over = (lt, d) => { tom2.group.position.set(0.3, 0, -0.2); tom2.group.rotation.set(0, Math.PI, 0); sit(tom2, { shL: [48, 0, 8], shR: [48, 0, 8], elL: 70, elR: 70, head: [14, 0, 0] }); cam.position.copy(lerpV(V3(1.0, 1.65, 0.35), V3(0.75, 1.5, 0.05), eio(clamp(lt / d)))); cam.lookAt(0.3, 0.92, -1.0); E.render(R.scene, cam, { ...IN, focus: 1.4, aperture: 0.004 }); BL(); };
  const blurRoom = (t) => { tom2.group.position.set(0.3, 0, -0.2); tom2.group.rotation.set(0, Math.PI, 0); sit(tom2); cam.position.set(1.4 + Math.sin(t * 0.3) * 0.1, 1.5, 0.9); cam.lookAt(0.3, 1.0, -0.8); E.render(R.scene, cam, { ...IN, focus: 9, aperture: 0.01, maxblur: 0.016 }); BL(); };
  R.laptop.draw((g, w, h) => winSettings(g, w, h, 1, 1));

  // 0 · Your laptop has a password. So your files are safe?
  { const st = cut(0), sf = WX('safe', 0) - st;
    add({ id: 'S01', at: st, note: 'frame 1: sunny platform soft; laptop lock screen "Tom" with password dots + padlock; hook YOUR LAPTOP HAS A PASSWORD / SO YOUR FILES ARE SAFE?', draw(lt, d, t) {
      blurPlat(t); screenCard((g, w, h) => lockScreen(g, w, h), 1, 980 - lt * 6); hookCard('YOUR LAPTOP HAS A PASSWORD', 'SO YOUR FILES ARE SAFE?', 1);
    } });
    cue(st, 'pop', { gain: 0.5 }); cue(st + sf, 'tock', { gain: 0.35 }); }

  // 1 · Tom leaves his laptop on the train.
  { const st = cut(1);
    add({ id: 'S02', at: st, note: 'sunny platform by the train: Tom walks off towards the train doors; his closed laptop stays on the bench; pill LAPTOP LEFT BEHIND', draw(lt, d, t) {
      thief.group.visible = false; const k = clamp(lt / d); tom.group.rotation.set(0, -Math.PI / 2 + 0.3, 0); tom.group.position.set(lerp(-1.5, -3.6, eio(k)), 0, lerp(0.95, 0.3, k)); walkPose(tom, lt * 5);
      platform(lerpV(V3(0.6, 1.7, 7.2), V3(0.4, 1.6, 6.4), eio(k)), V3(-1.5, 0.8, 0.5), 6.5); thief.group.visible = true;
      pill('LAPTOP LEFT BEHIND', 540, 360, eob(seg(lt, 0.3, 0.6)), '#FFFFFF', RED, 62); { const [x, y] = screen(V3(-0.75, 0.52, 0.62), cam); if (lt > 0.5) label("TOM'S LAPTOP", Math.min(Math.max(x, 260), 820), y - 330, x, y - 10, eob(seg(lt, 0.5, 0.8))); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 0.35, 'pop', { gain: 0.4 }); }

  // 2 · The thief doesn't need his password.
  { const st = cut(2), nd = WX('need', 2) - st;
    add({ id: 'S03', at: st, note: 'platform close: a man in a dark hoodie walks up and picks the laptop up off the bench; on "need" the lock screen card + stamp NO PASSWORD NEEDED', draw(lt, d, t) {
      tom.group.visible = false; const pick = seg(lt, 0.8, 1.2);
      thief.group.position.set(lerp(0.4, -0.5, eio(clamp(lt / 0.8))), 0, 1.15); thief.group.rotation.set(0, -Math.PI / 2 - 0.4, 0);
      if (lt < 0.8) walkPose(thief, lt * 5); else thief.pose({ spine: [lerp(30, 8, pick), 0, 0], shR: [lerp(70, 30, pick), 0, 10], elR: lerp(20, 80, pick), head: [18, 0, 0] });
      if (lt > 1.0) inHand(thief); else putOnBench();
      platform(lerpV(V3(1.0, 1.5, 5.6), V3(0.8, 1.4, 5.0), eio(clamp(lt / d))), V3(-0.6, 0.85, 0.8), 4.8); tom.group.visible = true;
      if (lt > nd - 0.25) { screenCard((g, w, h) => lockScreen(g, w, h), eob(seg(lt, nd - 0.25, nd + 0.05)), 1000); stamp('NO PASSWORD NEEDED', 540, 1000, seg(lt, nd, nd + 0.4), 64, RED); }
      else pill('A STRANGER PICKS IT UP', 540, 360, eob(seg(lt, 0.1, 0.4)), '#FFFFFF', DARK, 56);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 1.0, 'tock', { gain: 0.35 }); cue(st + nd, 'pop', { gain: 0.45 }); }

  // 3 · He pulls out the drive, plugs it into his own computer, and opens everything: photos, bank statements, Tom's passport scan.
  { const st = cut(3), pl = WX('plugs', 3) - st, ev = WX('everything', 3) - st, ph = WX('photos', 3) - st, pa = WX('passport', 3) - st;
    add({ id: 'S04', at: st, note: 'cards: laptop underside, DRIVE slides out; on "plugs" cable into his own computer, OPEN; on "everything" Photos / Bank statements / Passport scan.pdf pop in; stamp NO PASSWORD ASKED', draw(lt, d, t) {
      blurPlat(t + 2);
      if (lt < pl - 0.1) { screenCard((g, w, h) => driveCard(g, w, h, 0, seg(lt, 0.3, pl - 0.4)), eob(seg(lt, 0, 0.25)), 960); pill('HE TAKES OUT THE DRIVE', 540, 380, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', DARK, 56); }
      else if (lt < ev - 0.15) { screenCard((g, w, h) => driveCard(g, w, h, 1, seg(lt, pl, ev - 0.3)), 1, 960); pill('PLUGS IT INTO HIS COMPUTER', 540, 380, 1, '#FFFFFF', DARK, 54); }
      else { screenCard((g, w, h) => explorer(g, w, h, lt < ph ? 0.34 : seg(lt, ph - 0.05, pa + 0.2) * 0.67 + 0.34), 1, 960); pill('EVERYTHING OPENS', 540, 380, eob(seg(lt, ev - 0.15, ev + 0.15)), '#FFFFFF', RED, 60); stamp('NO PASSWORD ASKED', 540, 1215, seg(lt, pa + 0.4, pa + 0.8), 54, RED); }
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + 0.6, 'zip', { gain: 0.35 }); cue(st + pl, 'tock', { gain: 0.4 }); cue(st + ev, 'whoosh', { gain: 0.4 }); cue(st + ph, 'pop', { gain: 0.35 }); cue(st + pa, 'pop', { gain: 0.4 }); }

  // 4 · Unless the drive is encrypted. Then it's just scrambled.
  { const st = cut(4), en = WX('encrypted', 4) - st, sc = WX('scrambled', 4) - st;
    add({ id: 'S05', at: st, note: 'same file list: on "encrypted" rows turn green with padlocks and the names become random symbols; pill ENCRYPTED, stamp UNREADABLE (green)', draw(lt, d, t) {
      blurPlat(t + 4); screenCard((g, w, h) => explorer(g, w, h, 1, seg(lt, en - 0.1, en + 0.2), t), 1, 960);
      pill(lt < en - 0.1 ? 'UNLESS…' : 'ENCRYPTED 🔒', 540, 380, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', lt < en - 0.1 ? DARK : GREEN, 64); stamp('UNREADABLE', 540, 1215, seg(lt, sc - 0.1, sc + 0.3), 64, GREEN);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + en, 'sparkle', { gain: 0.4 }); cue(st + sc, 'pop', { gain: 0.4 }); }

  // 5 · Windows: Settings, Privacy and security, Device encryption, on.
  { const st = cut(5), pr = WX('privacy', 5) - st, dv = WX('device', 5) - st, on = lineWords(5).slice(-1)[0].s - st;
    add({ id: 'S06', at: st, note: 'over the shoulder: Tom at his laptop at home; then Windows Settings card: Privacy & security on "Privacy", Device encryption row on "Device", toggle On on "on"; pill WINDOWS', draw(lt, d, t) {
      if (lt < 0.55) { over(lt, 0.55); pill('WINDOWS', 540, 360, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', BLUE, 66); return; }
      blurRoom(t); screenCard((g, w, h) => winSettings(g, w, h, lt < dv - 0.1 ? seg(lt, pr - 0.15, pr + 0.1) * 0.5 : 1, seg(lt, on - 0.2, on + 0.15)), eob(seg(lt, 0.55, 0.8)), 960);
      pill('WINDOWS', 540, 380, 1, '#FFFFFF', BLUE, 66); if (lt > on) pill('DEVICE ENCRYPTION: ON ✓', 540, 1225, eob(seg(lt, on, on + 0.25)), '#FFFFFF', GREEN, 50);
    } });
    cue(st, 'whoosh', { gain: 0.45 }); cue(st + pr, 'tock', { gain: 0.35 }); cue(st + dv, 'tock', { gain: 0.35 }); cue(st + on, 'pop', { gain: 0.45 }); }

  // 6 · Mac: Privacy and Security, FileVault, on.
  { const st = cut(6), pr = WX('privacy', 6) - st, fv = WX('filevault', 6) - st, on = lineWords(6).slice(-1)[0].s - st;
    add({ id: 'S07', at: st, note: 'Mac System Settings card: Privacy & Security on "Privacy", FileVault section on "FileVault", Turn On… pressed on "on" → ✓ Encrypted; pill MAC', draw(lt, d, t) {
      blurRoom(t + 3); screenCard((g, w, h) => macSettings(g, w, h, lt < fv - 0.15 ? seg(lt, pr - 0.15, pr + 0.1) * 0.5 : 1, seg(lt, on - 0.2, on + 0.2)), 1, 960);
      pill('MAC', 540, 380, eob(seg(lt, 0.05, 0.3)), '#FFFFFF', INK, 70); if (lt > on) pill('FILEVAULT: ON ✓', 540, 1225, eob(seg(lt, on, on + 0.25)), '#FFFFFF', GREEN, 54);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + pr, 'tock', { gain: 0.35 }); cue(st + fv, 'tock', { gain: 0.35 }); cue(st + on, 'pop', { gain: 0.45 }); }

  // 7 · Comment ENCRYPT and I'll send you the steps.
  { const st = cut(7), ky = WX('encrypt', 7) - st;
    add({ id: 'S08', at: st, note: 'room soft; COMMENT ENCRYPT card ("I\'ll DM you the steps")', draw(lt, d, t) { blurRoom(t + 6); commentCard('ENCRYPT', seg(lt, ky - 0.4, ky + 0.5), "I'll DM you the steps"); } });
    cue(st, 'whoosh', { gain: 0.45 }); for (let i = 0; i < 3; i++) cue(st + ky - 0.2 + i * 0.08, 'tock', { gain: 0.25 }); }

  // 8 · That's Day twenty-eight. Tomorrow: is this shop real? Follow for more.
  { const st = cut(8), dy = WX('day', 8) - st, tm = WX('tomorrow', 8) - st, fo = WX('follow', 8) - st;
    add({ id: 'S09', at: st, note: 'sunny platform: Tom walks towards us holding his laptop; pills DAY 28 ✓, TOMORROW: / IS THIS SHOP REAL?, then FOLLOW @SecureWithVikash', draw(lt, d, t) {
      thief.group.visible = false; tom.group.rotation.set(0, 0.15, 0); tom.group.position.set(-0.6 + lt * 0.08, 0, -0.2 + lt * 0.5); walkPose(tom, lt * 5, { shR: [40, 0, 10], elR: 80 }); inHand(tom);
      platform(V3(0.4, 1.6, 6.8 + lt * 0.15), V3(-0.4, 1.3, 0), 6, { aperture: 0.0012 });
      if (lt < fo - 0.1) { pill('DAY 28 ✓', 540, 340, eob(seg(lt, dy - 0.1, dy + 0.2)), '#FFFFFF', GREEN, 70); if (lt > tm - 0.15) { pill('TOMORROW:', 540, 470, eob(seg(lt, tm - 0.15, tm + 0.1)), INK, YEL, 56); pill('IS THIS SHOP REAL?', 540, 580, eob(seg(lt, tm + 0.3, tm + 0.6)), '#FFFFFF', DARK, 54); } }
      else { pill('FOLLOW', 540, 380, eob(seg(lt, fo - 0.1, fo + 0.2)), '#FFFFFF', '#D62839', 90); pill('@SecureWithVikash', 540, 520, eob(seg(lt, fo + 0.1, fo + 0.4)), '#FFFFFF'); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dy, 'sparkle', { gain: 0.35 }); cue(st + tm, 'pop', { gain: 0.4 }); cue(st + fo, 'pop', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
