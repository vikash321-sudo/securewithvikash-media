// Night File: the COMPONENT ZOO. Unsolved mysteries and creepy facts: dark rooms with ONE light source, faceless
// silhouettes rim-lit in red (the person the story is about glows solid red), case files, typewriter dates, film grain.
import { ctx, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line } from './lib.js';

export const P = {
  void: '#0A0C11', room: '#151A24', mid: '#1F2633', light: '#2B3343', beam: '#F1D9A6', red: '#E4322B', redDeep: '#8E1D1A',
  cream: '#EAE3D2', tape: '#E9C46A', steel: '#5B6577', paper: '#D8CFBA', manila: '#B8955A', cork: '#4A3426', ink: '#06070A',
};
const MONO = 'FreeMono';

// ═════════════════════════ PEOPLE: faceless silhouettes ═════════════════════════
const rad = (d) => d * Math.PI / 180;
function body(o, col, grow) {
  const h = o.h || 700, d = o.dir || 1, wk = o.walk, sw = wk != null ? Math.sin(wk) : 0, lw = h * 0.075 + grow;
  const hip = [o.x, o.y - h * 0.47], sh = [o.x, o.y - h * 0.8];
  const leg = (a, k) => { const kn = [hip[0] + Math.sin(rad(a)) * h * 0.24 * d, hip[1] + Math.cos(rad(a)) * h * 0.24]; line([hip, kn, [kn[0] + Math.sin(rad(a - k)) * h * 0.23 * d, kn[1] + Math.cos(rad(a - k)) * h * 0.23]], col, lw); };
  const arm = (a, e) => { const el = [sh[0] + Math.sin(rad(a)) * h * 0.18 * d, sh[1] + h * 0.03 + Math.cos(rad(a)) * h * 0.18]; line([[sh[0], sh[1] + h * 0.03], el, [el[0] + Math.sin(rad(a + e)) * h * 0.17 * d, el[1] + Math.cos(rad(a + e)) * h * 0.17]], col, lw * 0.85); };
  const A = o.arms || { L: [wk != null ? -sw * 18 : -6, 8], R: [wk != null ? sw * 18 : 6, 10] };
  const L = o.legs || { L: [wk != null ? sw * 22 : 4, wk != null ? Math.max(0, -sw) * 24 : 2], R: [wk != null ? -sw * 22 : -4, wk != null ? Math.max(0, sw) * 24 : 2] };
  leg(L.L[0], L.L[1]); arm(A.L[0], A.L[1]); leg(L.R[0], L.R[1]);
  ctx.beginPath(); ctx.moveTo(sh[0] - h * 0.11 - grow / 2, sh[1]); ctx.lineTo(sh[0] + h * 0.11 + grow / 2, sh[1]); ctx.lineTo(hip[0] + h * 0.08 + grow / 2, hip[1] + h * 0.02); ctx.lineTo(hip[0] - h * 0.08 - grow / 2, hip[1] + h * 0.02); ctx.closePath();
  ctx.fillStyle = col; ctx.fill(); ctx.lineJoin = 'round'; ctx.lineWidth = h * 0.05 + grow; ctx.strokeStyle = col; ctx.stroke();
  line([[sh[0], sh[1] - h * 0.02], [sh[0], sh[1] - h * 0.06]], col, h * 0.06 + grow);
  ell(sh[0] + d * h * 0.01, sh[1] - h * 0.12, h * 0.068 + grow / 2, h * 0.083 + grow / 2, col);
  arm(A.R[0], A.R[1]);
}
/**
 * A faceless figure standing on (x, y). o = { h (default 700), dir, walk (phase), arms, legs (like Stick Story),
 * glow: true = THE subject (solid glowing red), else a dark silhouette with a thin red rim light; dim 0..1 fades it }
 */
export function figure(o) {
  ctx.save(); ctx.globalAlpha = 1 - (o.dim || 0);
  if (o.glow) { ctx.shadowColor = P.red; ctx.shadowBlur = 50; body(o, P.red, 0); ctx.shadowBlur = 18; body(o, P.red, 0); ctx.shadowBlur = 0; body(o, '#F04A3E', -6); }
  else { ctx.shadowColor = P.red; ctx.shadowBlur = 22; body(o, P.redDeep, 5); ctx.shadowBlur = 0; body(o, P.ink, 0); }
  ctx.restore();
}

// ═════════════════════════ ROOMS & PLACES (full 1080x1920) ═════════════════════════
/** soft light cone from (x, y) down to the floor width at fy; a = strength */
export function beam(x, y, topW, botW, fy, a = 0.22) {
  const g = ctx.createLinearGradient(0, y, 0, fy); g.addColorStop(0, `rgba(241,217,166,${a})`); g.addColorStop(1, 'rgba(241,217,166,0)');
  ctx.beginPath(); ctx.moveTo(x - topW / 2, y); ctx.lineTo(x + topW / 2, y); ctx.lineTo(x + botW / 2, fy); ctx.lineTo(x - botW / 2, fy); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
  ell(x, fy, botW * 0.45, 40, `rgba(241,217,166,${a * 0.6})`);
}
/** one-point-perspective corridor with doors and one ceiling light. o = { light: 0..1 flicker, doorOpen: 0..1 (last door) } */
export function corridor(o = {}) {
  const L = o.light ?? 1, vx = 540, vy = 760, bw = 300, bh = 420;
  ctx.fillStyle = P.void; ctx.fillRect(-300, -300, W + 600, H + 600);
  const poly = (pts, c) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); };
  poly([[-300, -300], [vx - bw / 2, vy - bh / 2], [vx - bw / 2, vy + bh / 2], [-300, H + 300]], P.room);
  poly([[W + 300, -300], [vx + bw / 2, vy - bh / 2], [vx + bw / 2, vy + bh / 2], [W + 300, H + 300]], P.room);
  poly([[-300, H + 300], [vx - bw / 2, vy + bh / 2], [vx + bw / 2, vy + bh / 2], [W + 300, H + 300]], P.mid);
  poly([[-300, -300], [vx - bw / 2, vy - bh / 2], [vx + bw / 2, vy - bh / 2], [W + 300, -300]], '#10141C');
  ctx.fillStyle = P.light; ctx.fillRect(vx - bw / 2, vy - bh / 2, bw, bh);
  rr(vx - 60, vy - 80, 120, 280, 6); ctx.fillStyle = o.doorOpen ? '#000' : '#232A38'; ctx.fill();
  if (o.doorOpen) { ctx.save(); ctx.globalAlpha = o.doorOpen; rr(vx - 60, vy - 80, 120, 280, 6); ctx.fillStyle = P.redDeep; ctx.fill(); ctx.restore(); }
  for (const [s, k] of [[-1, 0.25], [-1, 0.6], [1, 0.4]]) {                       // side doors
    const x1 = lerp(s < 0 ? -300 : W + 300, vx + s * bw / 2, k), x2 = lerp(s < 0 ? -300 : W + 300, vx + s * bw / 2, k + 0.12);
    const yT = (x) => lerp(-300, vy - bh / 2, Math.abs(x - (s < 0 ? -300 : W + 300)) / Math.abs(vx + s * bw / 2 - (s < 0 ? -300 : W + 300)));
    const yB = (x) => lerp(H + 300, vy + bh / 2, Math.abs(x - (s < 0 ? -300 : W + 300)) / Math.abs(vx + s * bw / 2 - (s < 0 ? -300 : W + 300)));
    const t1 = lerp(yT(x1), yB(x1), 0.25), b1 = yB(x1) - 4, t2 = lerp(yT(x2), yB(x2), 0.25), b2 = yB(x2) - 4;
    poly([[x1, t1], [x2, t2], [x2, b2], [x1, b1]], '#0E121A');
  }
  if (L > 0) { beam(vx, 260, 70, 760, 1500, 0.2 * L); rr(vx - 70, 250, 140, 18, 8); ctx.fillStyle = `rgba(241,217,166,${0.9 * L})`; ctx.fill(); }
}
/** a house at night with ONE lit window, a streetlight, trees. o = { lit: 0..1 window, moon } */
export function houseNight(o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B0F1A'); g.addColorStop(1, '#151B28'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  circle(820, 330, 70, '#D9D4C4'); circle(845, 315, 64, '#0D111C');
  for (let i = 0; i < 6; i++) { const x = rnd(i) * W; ctx.beginPath(); ctx.moveTo(x - 90, 1250); ctx.lineTo(x, 900 - rnd(i + 3) * 200); ctx.lineTo(x + 90, 1250); ctx.fillStyle = '#0A0D14'; ctx.fill(); }
  ctx.fillStyle = '#0E121B'; ctx.fillRect(-300, 1250, W + 600, H); ctx.beginPath(); ctx.moveTo(180, 820); ctx.lineTo(540, 560); ctx.lineTo(900, 820); ctx.closePath(); ctx.fillStyle = '#1A2030'; ctx.fill();
  ctx.fillStyle = '#161B27'; ctx.fillRect(220, 820, 640, 440);
  for (const [x, y, lit] of [[300, 900, 0], [640, 900, o.lit ?? 1], [300, 1080, 0]]) { rr(x, y, 140, 120, 4); ctx.fillStyle = lit ? `rgba(241,200,120,${0.25 + 0.75 * lit})` : '#0C1018'; ctx.fill(); if (lit) { ctx.save(); ctx.shadowColor = '#F1C878'; ctx.shadowBlur = 60 * lit; ctx.fill(); ctx.restore(); ctx.fillStyle = '#161B27'; ctx.fillRect(x + 66, y, 8, 120); } }
  rr(500, 1100, 110, 160, 4); ctx.fillStyle = '#0C1018'; ctx.fill();
  line([[960, 1300], [960, 700], [880, 680]], '#2A3140', 14); beam(880, 690, 40, 420, 1300, 0.18);
}
/** corkboard case wall: pinned photos and red string. o = { strings: 0..1 drawn } */
export function caseWall(o = {}) {
  ctx.fillStyle = P.cork; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 400; i++) { ctx.fillStyle = `rgba(0,0,0,${0.12 + rnd(i) * 0.15})`; ctx.fillRect(rnd(i + 1) * W, rnd(i + 2) * H, 4, 4); }
  const pins = [[260, 420], [780, 360], [540, 820], [230, 1120], [830, 1080]];
  const k = o.strings ?? 1; ctx.strokeStyle = P.red; ctx.lineWidth = 6;
  [[0, 2], [1, 2], [2, 3], [2, 4], [0, 1]].forEach(([a, b], i) => { const p = clamp(k * 5 - i); if (p <= 0) return; ctx.beginPath(); ctx.moveTo(...pins[a]); ctx.lineTo(lerp(pins[a][0], pins[b][0], p), lerp(pins[a][1], pins[b][1], p)); ctx.stroke(); });
  pins.forEach(([x, y], i) => { polaroid(x, y + 120, 0.9, (rnd(i) - 0.5) * 0.2, i === 2 ? 'glow' : 'dark'); circle(x, y, 14, P.red); });
}

// ═════════════════════════ PROPS & GRAPHICS ═════════════════════════
/** polaroid photo with a tiny silhouette inside ('dark' | 'glow' | 'house' | 'empty') */
export function polaroid(x, y, s = 1, rot = 0, kind = 'dark') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-120, -140, 240, 280, 4); ctx.fillStyle = P.paper; ctx.fill(); ctx.fillStyle = '#1B212D'; ctx.fillRect(-100, -120, 200, 190);
  if (kind === 'dark' || kind === 'glow') { ctx.save(); ctx.beginPath(); ctx.rect(-100, -120, 200, 190); ctx.clip(); figure({ x: 0, y: 140, h: 240, glow: kind === 'glow' }); ctx.restore(); }
  if (kind === 'house') { ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(0, -60); ctx.lineTo(60, 0); ctx.fillStyle = '#2B3343'; ctx.fill(); ctx.fillStyle = '#2B3343'; ctx.fillRect(-50, 0, 100, 60); ctx.fillStyle = '#F1C878'; ctx.fillRect(10, 15, 24, 20); }
  ctx.restore();
}
/** manila case folder with a typed label and an UNSOLVED stamp (stamp 0..1) */
export function caseFile(x, y, s = 1, label = 'CASE NO. 94-1187', stamp = 1, rot = -0.05) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-300, -230, 220, 60, 10); ctx.fillStyle = '#A58548'; ctx.fill();
  rr(-320, -200, 640, 420, 12); ctx.fillStyle = P.manila; ctx.fill();
  rr(-260, -150, 360, 70, 4); ctx.fillStyle = P.paper; ctx.fill();
  ctx.font = `700 36px ${MONO}`; ctx.fillStyle = P.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(label, -245, -113);
  for (let i = 0; i < 3; i++) { ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-260, -30 + i * 50, 420 - i * 90, 16); }
  if (stamp > 0) { ctx.save(); ctx.translate(110, 120); ctx.rotate(-0.2); ctx.scale(lerp(1.8, 1, clamp(stamp)), lerp(1.8, 1, clamp(stamp))); ctx.globalAlpha = clamp(stamp * 2) * 0.9; rr(-170, -48, 340, 96, 8); ctx.strokeStyle = P.red; ctx.lineWidth = 9; ctx.stroke(); ctx.font = `700 64px ${MONO}`; ctx.fillStyle = P.red; ctx.textAlign = 'center'; ctx.fillText('UNSOLVED', 0, 4); ctx.restore(); }
  ctx.restore();
}
/** wall clock showing h:m */
export function clock(x, y, s, hh, mm) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 150, '#2A303D'); circle(0, 0, 130, P.paper);
  for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i * Math.PI / 6); ctx.fillStyle = P.ink; ctx.fillRect(-4, -122, 8, i % 3 ? 14 : 26); ctx.restore(); }
  ctx.save(); ctx.rotate((hh % 12 + mm / 60) * Math.PI / 6); ctx.fillStyle = P.ink; ctx.fillRect(-7, -70, 14, 80); ctx.restore();
  ctx.save(); ctx.rotate(mm * Math.PI / 30); ctx.fillStyle = P.ink; ctx.fillRect(-5, -108, 10, 118); ctx.restore(); circle(0, 0, 10, P.red); ctx.restore();
}
export function cassette(x, y, s = 1, spin = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-180, -110, 360, 220, 14); ctx.fillStyle = '#2A2F3A'; ctx.fill(); rr(-150, -85, 300, 80, 8); ctx.fillStyle = P.paper; ctx.fill();
  ctx.font = `700 30px ${MONO}`; ctx.fillStyle = P.red; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('TAPE 3', 0, -45);
  for (const sx of [-70, 70]) { circle(sx, 40, 34, P.ink); ctx.save(); ctx.translate(sx, 40); ctx.rotate(spin); for (let i = 0; i < 6; i++) { ctx.rotate(Math.PI / 3); ctx.fillStyle = P.paper; ctx.fillRect(-4, -24, 8, 14); } ctx.restore(); }
  ctx.restore();
}
/** yellow evidence marker tent with a number */
export function marker(x, y, s, n) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-40, -110); ctx.lineTo(40, -110); ctx.lineTo(60, 0); ctx.closePath(); ctx.fillStyle = P.tape; ctx.fill(); ctx.font = '900 70px Inter'; ctx.fillStyle = P.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(n), 0, -52); ctx.restore(); }
/** hand-drawn red circle around (x, y); p 0..1 draws it on */
export function redCircle(x, y, rx, ry, p = 1) { if (p <= 0) return; ctx.beginPath(); for (let i = 0; i <= 60 * p; i++) { const a = -1.9 + i / 60 * (TAU + 0.5), k = 1 + 0.05 * Math.sin(i * 0.7); const px = x + Math.cos(a) * rx * k, py = y + Math.sin(a) * ry * k; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.strokeStyle = P.red; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.stroke(); }
/** typewriter date stamp, lower-left; p 0..1 types it on (with a cursor) */
export function dateStamp(line1, line2, p = 1, x = 90, y = 1240) {
  const n1 = Math.floor(line1.length * clamp(p * 1.6)), n2 = Math.floor(line2.length * clamp(p * 1.6 - 0.6));
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 12;
  ctx.font = `700 92px ${MONO}`; ctx.fillStyle = P.cream; ctx.fillText(line1.slice(0, n1), x, y);
  ctx.font = `700 56px ${MONO}`; ctx.fillStyle = P.red; ctx.fillText(line2.slice(0, n2), x, y + 76);
  ctx.shadowBlur = 0; if (p < 1 && Math.floor(p * 20) % 2 === 0) { ctx.fillStyle = P.cream; ctx.fillRect(x + (n2 ? ctx.measureText(line2.slice(0, n2)).width : (ctx.font = `700 92px ${MONO}`, ctx.measureText(line1.slice(0, n1)).width)) + 6, y + (n2 ? 18 : -56), 26, n2 ? 46 : 64); }
}
/** black redaction bars over text lines (for "the file says…") */
export function redacted(x, y, widths, p = 1) { widths.forEach((w, i) => { ctx.fillStyle = P.ink; ctx.fillRect(x, y + i * 60, w * clamp(p * 2 - i * 0.3), 36); }); }

// ═════════════════════════ CYBER INSERTS (password short) ═════════════════════════
const eoS = (t) => 1 - Math.pow(1 - t, 3);
const card = (w, h, fill = P.paper, r = 14) => { ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 50; rr(-w / 2, -h / 2, w, h, r); ctx.fillStyle = fill; ctx.fill(); ctx.shadowBlur = 0; };
const mono = (txt, x, y, size, col = P.ink, align = 'left') => { ctx.font = `700 ${size}px ${MONO}`; ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(txt, x, y); };
function lockIcon(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, -18, 22, Math.PI, 0); ctx.stroke(); rr(-32, -18, 64, 50, 8); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
/** rubber stamp (FAKE, CRACKED, DENIED…); p 0..1 slams it down */
export function stamp(x, y, text, p = 1, rot = -0.18, size = 120) {
  if (p <= 0) return; const k = clamp(p); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const sc = lerp(1.9, 1, eoS(k)); ctx.scale(sc, sc); ctx.globalAlpha = clamp(k * 2) * 0.95;
  ctx.font = `700 ${size}px ${MONO}`; const w = ctx.measureText(text).width + size * 0.7, h = size * 1.35;
  rr(-w / 2, -h / 2, w, h, 12); ctx.strokeStyle = P.red; ctx.lineWidth = size * 0.1; ctx.stroke(); mono(text, 0, 4, size, P.red, 'center'); ctx.restore();
}
/** a password box: lock + label + n dots (or o.text), blinking cursor */
export function pwField(x, y, s = 1, n = 8, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); card(820, 230, P.cream);
  mono(o.label || 'PASSWORD', -370, -62, 34, '#6A6458'); rr(-370, -22, 740, 100, 10); ctx.fillStyle = '#FFFDF6'; ctx.fill(); ctx.strokeStyle = P.steel; ctx.lineWidth = 4; ctx.stroke();
  lockIcon(-310, 34, 0.8, P.steel);
  const txt = o.text != null ? o.text.slice(0, n) : '•'.repeat(n); mono(txt, -250, 30, o.text != null ? 54 : 64, o.col || P.ink);
  if (o.cursor && Math.floor((o.t || 0) * 2.4) % 2 === 0) { ctx.font = `700 64px ${MONO}`; ctx.fillStyle = P.ink; ctx.fillRect(-250 + ctx.measureText(txt).width + 8, 0, 6, 60); }
  ctx.restore();
}
/** a phishing email dressed up as a bank's (made-up brand) */
export function emailCard(x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); card(860, 640, P.paper);
  rr(-430, -320, 860, 90, [14, 14, 0, 0]); ctx.fillStyle = P.light; ctx.fill(); mono('INBOX  (1)', -390, -275, 38, P.cream);
  mono('FROM:', -390, -180, 32, '#6A6458'); mono('YOUR BANK', -270, -180, 40); mono('security@yourbank-alerts.co', -390, -128, 30, '#4A4640');
  mono('SUBJECT:', -390, -58, 32, '#6A6458'); mono('Account LOCKED', -210, -58, 40);
  for (let i = 0; i < 3; i++) { ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(-390, 10 + i * 46, 760 - i * 180, 18); }
  rr(-200, 180, 400, 90, 12); ctx.fillStyle = P.light; ctx.fill(); mono('VERIFY NOW', 0, 226, 44, P.cream, 'center');
  ctx.restore();
}
/** the fake sign-in page; n = password dots typed, o.click 0..1 presses the button */
export function loginCard(x, y, s = 1, n = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); card(860, 780, P.cream);
  rr(-430, -390, 860, 70, [14, 14, 0, 0]); ctx.fillStyle = '#C9C1AE'; ctx.fill(); mono('https://yourbank-login.co/secure', -400, -355, 28, '#4A4640');
  mono('YOUR BANK', 0, -250, 64, P.ink, 'center'); mono('Sign in', 0, -180, 40, '#6A6458', 'center');
  for (const [lab, yy, val] of [['EMAIL', -100, 'you@mail.com'], ['PASSWORD', 70, '•'.repeat(n)]]) {
    mono(lab, -360, yy - 40, 30, '#6A6458'); rr(-360, yy - 10, 720, 90, 10); ctx.fillStyle = '#FFFDF6'; ctx.fill(); ctx.strokeStyle = P.steel; ctx.lineWidth = 4; ctx.stroke(); mono(val, -330, yy + 36, lab === 'EMAIL' ? 40 : 60);
  }
  const press = o.click || 0; rr(-360, 230, 720, 100, 12); ctx.fillStyle = press > 0 && press < 1 ? P.steel : P.light; ctx.fill(); mono('SIGN IN', 0, 282, 46, P.cream, 'center');
  ctx.restore();
}
/** index card with a written password; text appears char by char (p) */
export function pwCard(x, y, s, text, rot = 0, p = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); card(560, 300, P.paper, 8);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-280, -80, 560, 4); mono('PASSWORD:', -240, -112, 32, '#6A6458');
  mono(text.slice(0, Math.ceil(text.length * clamp(p))), -240, 20, 66); ctx.restore();
}
/** a phone showing a 6-digit sign-in code; p 0..1 shows the code */
export function phone(x, y, s = 1, code = '482 913', p = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 50; rr(-190, -380, 380, 760, 56); ctx.fillStyle = '#12151B'; ctx.fill(); ctx.shadowBlur = 0;
  rr(-168, -350, 336, 700, 40); ctx.fillStyle = P.room; ctx.fill(); rr(-50, -336, 100, 22, 11); ctx.fillStyle = '#05060A'; ctx.fill();
  mono('09:41', 0, -270, 34, P.cream, 'center');
  if (p > 0) { ctx.globalAlpha = clamp(p * 2); rr(-148, -190, 296, 300, 26); ctx.fillStyle = P.cream; ctx.fill(); lockIcon(0, -120, 0.75, P.light); mono('SIGN-IN CODE', 0, -40, 28, '#6A6458', 'center'); mono(code, 0, 40, 58, P.ink, 'center'); ctx.globalAlpha = 1; }
  ctx.restore();
}

/** a leaked database dump: rows of half-masked email : password pairs; p 0..1 reveals rows, scroll shifts them up */
export function dumpSheet(x, y, s = 1, p = 1, scroll = 0, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); card(860, 900, P.paper, 8);
  rr(-430, -450, 860, 90, [8, 8, 0, 0]); ctx.fillStyle = P.light; ctx.fill(); mono('users_dump.txt', -390, -405, 40, P.cream);
  ctx.save(); ctx.beginPath(); ctx.rect(-430, -355, 860, 790); ctx.clip();
  const names = ['j.smith', 'priya.k', 'mike_88', 'you', 'sarah.l', 'tom.b', 'alex99', 'nina.r', 'dev.o', 'k.wong', 'liam.p', 'zoe_m', 'raj.s', 'emma.c'];
  const pws = ['Summer21', 'qwerty12', 'Liverpool1', 'Sunny2019!', 'iloveyou', 'abc123!', 'Football9', 'Pa55word', 'Dragon77', 'Monkey12', 'Chelsea1', 'Letmein2', 'Welcome1', 'Tiger!23'];
  const n = Math.floor(names.length * clamp(p));
  for (let i = 0; i < n; i++) { const yy = -310 + i * 62 - scroll; const you = names[i] === 'you';
    mono(`${names[i]}@mail.com`, -390, yy, 34, you ? P.red : P.ink); mono(':', 70, yy, 34, '#6A6458'); mono(pws[i].slice(0, 2) + '•'.repeat(Math.max(3, pws[i].length - 2)), 110, yy, 34, you ? P.red : '#4A4640'); }
  ctx.restore(); ctx.restore();
}
/** a breach-check page card: site name + email box + CHECK button; n = chars of the email typed; o.press 0..1 */
export function searchCard(x, y, s = 1, n = 12, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); card(880, 560, P.cream);
  rr(-440, -280, 880, 70, [14, 14, 0, 0]); ctx.fillStyle = '#C9C1AE'; ctx.fill(); mono('haveibeenpwned.com', -410, -245, 30, '#4A4640');
  mono('Have I Been Pwned?', 0, -140, 50, P.ink, 'center');
  const em = 'you@mail.com'; rr(-380, -60, 760, 100, 10); ctx.fillStyle = '#FFFDF6'; ctx.fill(); ctx.strokeStyle = P.steel; ctx.lineWidth = 4; ctx.stroke();
  mono(em.slice(0, n) || 'email address', -350, -8, 46, n ? P.ink : '#9A9486');
  const pr = o.press || 0; rr(-160, 80, 320, 100, 12); ctx.fillStyle = pr > 0 && pr < 1 ? P.steel : P.light; ctx.fill(); mono('CHECK', 0, 132, 46, P.cream, 'center');
  if (o.result) { ctx.globalAlpha = clamp(o.result); mono('Found in data breaches', 0, 230, 34, P.redDeep, 'center'); ctx.globalAlpha = 1; }
  ctx.restore();
}
/** a social comment box: a typed comment (n chars) and posted replies */
export function commentCard(x, y, s = 1, typed = '', posted = []) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const h = 260 + posted.length * 130; card(860, h, P.cream);
  mono('COMMENTS', -390, -h / 2 + 50, 34, '#6A6458');
  posted.forEach(([who, txt, k], i) => { const yy = -h / 2 + 140 + i * 130; ctx.globalAlpha = clamp(k); ctx.beginPath(); ctx.arc(-350, yy, 34, 0, Math.PI * 2); ctx.fillStyle = P.steel; ctx.fill(); mono(who, -290, yy - 22, 28, '#6A6458'); mono(txt, -290, yy + 20, 46, txt === 'pwned' ? P.red : P.ink); ctx.globalAlpha = 1; });
  const yb = h / 2 - 80; rr(-390, yb - 45, 780, 90, 45); ctx.fillStyle = '#FFFDF6'; ctx.fill(); ctx.strokeStyle = P.steel; ctx.lineWidth = 4; ctx.stroke();
  mono(typed || 'Add a comment...', -350, yb, 40, typed ? P.ink : '#9A9486');
  ctx.restore();
}
/** follow card: handle + FOLLOW button; p 0..1 types the handle, press 0..1 flips the button to FOLLOWING */
export function followCard(x, y, s = 1, p = 1, press = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); card(820, 330, P.cream);
  ctx.beginPath(); ctx.arc(-300, -40, 70, 0, Math.PI * 2); ctx.fillStyle = P.light; ctx.fill(); lockIcon(-300, -30, 1.0, P.cream);
  const h = '@SecureWithVikash'; mono(h.slice(0, Math.ceil(h.length * clamp(p))), -200, -60, 46, P.ink); mono('cybersecurity in plain English', -200, -5, 26, '#6A6458');
  const on = press >= 1; rr(-370, 70, 740, 100, 50); ctx.fillStyle = on ? P.light : P.red; ctx.fill(); mono(on ? 'FOLLOWING ✓' : 'FOLLOW +', 0, 122, 46, P.cream, 'center');
  ctx.restore();
}

/** a big USB stick drawn flat; o.xray 0..1 cuts the case open to show a hidden red chip; o.ban 0..1 draws a red no-sign */
export function usbStick(x, y, s = 1, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 50; rr(-260, -90, 400, 180, 40); ctx.fillStyle = '#1F2633'; ctx.fill(); ctx.shadowBlur = 0;
  rr(140, -60, 140, 120, 8); ctx.fillStyle = '#B9C0CC'; ctx.fill(); ctx.fillStyle = '#5B6577'; ctx.fillRect(180, -30, 30, 20); ctx.fillRect(230, -30, 30, 20); ctx.fillRect(180, 10, 30, 20); ctx.fillRect(230, 10, 30, 20);
  rr(-230, -60, 120, 30, 10); ctx.fillStyle = '#2B3343'; ctx.fill(); mono('32GB', -170, 40, 34, '#7F8BA6', 'center');
  const xr = clamp(o.xray || 0);
  if (xr > 0) { ctx.save(); ctx.globalAlpha = xr; rr(-240, -70, 360, 140, 30); ctx.fillStyle = '#0B1020'; ctx.fill(); ctx.strokeStyle = '#4FD1E8'; ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = 'rgba(79,209,232,0.5)'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-220 + i * 60, -60); ctx.lineTo(-200 + i * 60, 60); ctx.stroke(); }
    ctx.shadowColor = P.red; ctx.shadowBlur = 40; rr(-90, -45, 120, 90, 10); ctx.fillStyle = P.red; ctx.fill(); ctx.shadowBlur = 0; mono('???', -30, 2, 36, P.ink, 'center'); ctx.restore(); }
  ctx.restore();
  const bn = clamp(o.ban || 0); if (bn > 0) { ctx.save(); ctx.translate(x, y); ctx.strokeStyle = P.red; ctx.lineWidth = 26; ctx.globalAlpha = bn; ctx.beginPath(); ctx.arc(0, 0, 330 * s, 0, Math.PI * 2 * bn); ctx.stroke(); if (bn > 0.6) { ctx.beginPath(); ctx.moveTo(-233 * s, -233 * s); ctx.lineTo(233 * s, 233 * s); ctx.stroke(); } ctx.restore(); }
}

/** a QR-code-looking pattern (not a real code), size px square, seed picks the pattern */
export function qrPattern(x, y, size, seed = 1, col = '#06070A', bg = '#FFFFFF') {
  const n = 21, c = size / n; ctx.fillStyle = bg; ctx.fillRect(x - size / 2 - c, y - size / 2 - c, size + 2 * c, size + 2 * c); ctx.fillStyle = col;
  const inF = (i, j) => (i < 8 && j < 8) || (i > 12 && j < 8) || (i < 8 && j > 12);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (inF(i, j)) continue; if (rnd(i * 31 + j * 17 + seed * 101) > 0.52) ctx.fillRect(x - size / 2 + i * c, y - size / 2 + j * c, c + 0.5, c + 0.5); }
  for (const [fi, fj] of [[0, 0], [14, 0], [0, 14]]) { const fx = x - size / 2 + fi * c, fy = y - size / 2 + fj * c; ctx.fillRect(fx, fy, 7 * c, 7 * c); ctx.fillStyle = bg; ctx.fillRect(fx + c, fy + c, 5 * c, 5 * c); ctx.fillStyle = col; ctx.fillRect(fx + 2 * c, fy + 2 * c, 3 * c, 3 * c); }
}
/** a pay-and-display parking machine; o.fake 0..1 slaps a sticker QR over the real one, o.peel 0..1 peels that sticker off */
export function payMachine(x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 50; rr(-230, -420, 460, 840, 30); ctx.fillStyle = '#2E3850'; ctx.fill(); ctx.shadowBlur = 0;
  rr(-200, -390, 400, 110, 14); ctx.fillStyle = '#EAE3D2'; ctx.fill(); mono('PAY & DISPLAY', 0, -352, 38, P.ink, 'center'); mono('1 HR £2.00', 0, -308, 30, '#4A4640', 'center');
  rr(-200, -260, 400, 330, 14); ctx.fillStyle = '#D8CFBA'; ctx.fill(); mono('SCAN TO PAY', 0, -230, 32, P.ink, 'center');
  qrPattern(0, -80, 210, 7);
  rr(-150, 110, 120, 60, 8); ctx.fillStyle = '#151A24'; ctx.fill(); mono('COINS', -90, 190, 22, '#B8BFCC', 'center');
  rr(30, 110, 120, 60, 8); ctx.fillStyle = '#151A24'; ctx.fill(); mono('CARD', 90, 190, 22, '#B8BFCC', 'center');
  rr(-120, 250, 240, 40, 8); ctx.fillStyle = '#0B0E14'; ctx.fill();
  const f = clamp(o.fake || 0), pl = clamp(o.peel || 0);
  if (f > 0) { ctx.save(); const sc = lerp(1.6, 1, eoK(f)); ctx.globalAlpha = clamp(f * 3); ctx.translate(8, -78); ctx.rotate(0.035 - pl * 0.5); ctx.translate(-pl * 30, -pl * 160); ctx.scale(sc, sc);
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14 + pl * 30; rr(-130, -130, 260, 260, 6); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.shadowBlur = 0; qrPattern(0, 0, 210, 99);
    if (pl > 0) { ctx.beginPath(); ctx.moveTo(130, 130); ctx.lineTo(130 - 70 * (0.4 + pl), 130); ctx.lineTo(130, 130 - 70 * (0.4 + pl)); ctx.closePath(); ctx.fillStyle = '#C9C1AE'; ctx.fill(); }
    ctx.restore(); }
  ctx.restore();
}
const eoK = (t) => 1 - Math.pow(1 - t, 3);
/** a phone with a custom screen: draw(w, h) is called with the origin at the screen's top-left (screen 340x700) */
export function phoneWith(x, y, s, rot, draw) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 60; rr(-190, -380, 380, 760, 56); ctx.fillStyle = '#12151B'; ctx.fill(); ctx.shadowBlur = 0;
  rr(-170, -350, 340, 700, 40); ctx.fillStyle = '#151A24'; ctx.fill(); ctx.save(); rr(-170, -350, 340, 700, 40); ctx.clip(); ctx.translate(-170, -350); draw(340, 700); ctx.restore();
  rr(-50, -340, 100, 22, 11); ctx.fillStyle = '#05060A'; ctx.fill(); ctx.restore();
}
export const monoText = mono;

// ═════════════════════════ FILM LOOK (call last, before captions) ═════════════════════════
export function filmLook(t, vign = 0.75) {
  const g = ctx.createRadialGradient(540, 900, 300, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${vign})`);
  ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  const f = Math.floor(t * 24); for (let i = 0; i < 900; i++) { ctx.fillStyle = rnd(i + f * 13) > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.12)'; ctx.fillRect(rnd(i * 3 + f) * W, rnd(i * 7 + f * 2) * H, 3, 3); }
}

// ═════════════════════════ CAPTION LOOK ═════════════════════════
export const CAPLOOK = { font: `700 86px ${MONO}`, y: 1450, maxW: 940, fg: P.cream, hi: P.red };
export function captionMono(words, x, y, sc = 1, look = CAPLOOK) {
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = look.font; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const sp = 30, ws = words.map((w) => ctx.measureText(w.txt).width), tw = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
  const fit = Math.min(1, (look.maxW || 960) / tw); ctx.scale(fit, fit);
  ctx.shadowColor = 'rgba(0,0,0,0.95)'; ctx.shadowBlur = 18; let cx = -tw / 2;
  words.forEach((w, i) => { ctx.fillStyle = w.hi ? look.hi : look.fg; ctx.fillText(w.txt, cx, 0); cx += ws[i] + sp; });
  ctx.restore();
}
