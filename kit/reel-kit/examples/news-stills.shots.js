// News stills for SecureWithVikash posts: one still per second (t = 0.5, 1.5, 2.5, 3.5).
// Same Night File 3D look as the reels. The post template crops the band y 460..1340 (1080x880).
import * as THREE from 'three';
import { ctx, W, H, clamp, rr } from './core/lib.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets3d.js';
import * as K from './core/kit.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const NIGHT = { exposure: 1.25, bloom: 0.85, bloomThreshold: 0.55, vignette: 0.45, grain: 0.04, warm: 0 };
const mono = (txt, x, y, size, col, align = 'center') => { ctx.font = `700 ${size}px FreeMono`; ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(txt, x, y); };

export function buildShots(E) {
  const S = [], add = (o) => (S.push(o), o), cam = camera(34);
  const render = (scene, focusP, extra = {}) => { const fov = extra.fov || 34; if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } E.render(scene, cam, { ...NIGHT, focus: cam.position.distanceTo(focusP), aperture: 0.0012, ...extra }); };
  const SR = SETS.serverRoom(), VR = SETS.deskRoom({ glow: '#D6E2FF', wall: '#2E3546', window: true, screenDim: 0.4 });
  const person = (kind) => { const h = new Human({ face: false }); h.setAllMaterial(kind === 'subject' ? SETS.subjectMat() : SETS.witnessMat()); return h; };
  const thief = person('subject'), you = person('witness'); SR.scene.add(thief.group); VR.scene.add(you.group);
  you.group.position.set(0, 0, -0.32); you.group.rotation.set(0, Math.PI, 0); you.hips.position.y = 0.66;
  you.pose({ hipL: [88, 0, 4], hipR: [88, 0, 4], knL: 88, knR: 88, spine: [8, 0, 0], head: [10, 0, 0], shL: [30, 0, 12], shR: [30, 0, 12], elL: 80, elR: 80 });
  const scr = (draw) => { const g = VR.screen.g; g.setTransform(1, 0, 0, 1, 0, 0); g.textAlign = 'center'; g.textBaseline = 'middle'; draw(g); VR.screen.tex.needsUpdate = true; };

  // A · UK ransomware payment ban: red server room + a ransom note, stamped
  add({ id: 'A', at: 0, note: 'ransom note over a red server room, PAYMENT BANNED', draw(lt, d, t, blit) {
    thief.group.visible = false; SR.update(2.0, { red: 1, light: 0.5 });
    cam.position.set(0.15, 1.5, 1.2); cam.lookAt(0, 1.2, -9); render(SR.scene, V3(0, 1, 3), { aperture: 0.01, maxblur: 0.014, fov: 44, exposure: 0.9 }); blit();
    ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.03); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 50; rr(-400, -300, 800, 600, 12); ctx.fillStyle = '#0B1020'; ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = '#E4322B'; ctx.lineWidth = 6; rr(-400, -300, 800, 600, 12); ctx.stroke();
    mono('YOUR FILES ARE', 0, -190, 56, '#EAE3D2'); mono('ENCRYPTED', 0, -115, 84, '#E4322B');
    mono('PAY TO GET THEM BACK', 0, -10, 40, '#EAE3D2'); for (let i = 0; i < 3; i++) { ctx.fillStyle = 'rgba(234,227,210,0.25)'; ctx.fillRect(-300, 60 + i * 46, 600 - i * 140, 16); }
    ctx.restore(); K.stamp(560, 1120, 'PAYMENT BANNED', 1, -0.12, 76);
  } });

  // B · DWP: you at your laptop, services down
  add({ id: 'B', at: 1, note: 'over your shoulder: SERVICE UNAVAILABLE on screen', draw(lt, d, t, blit) {
    scr((g) => { g.fillStyle = '#EAE3D2'; g.fillRect(0, 0, 1024, 640); g.fillStyle = '#2B3343'; g.fillRect(0, 0, 1024, 90); g.fillStyle = '#EAE3D2'; g.font = '700 38px FreeMono'; g.fillText('BENEFITS & PENSIONS', 512, 46);
      g.fillStyle = '#8E1D1A'; g.font = '700 78px FreeMono'; g.fillText('SERVICE', 512, 250); g.fillText('UNAVAILABLE', 512, 340); g.fillStyle = '#4A4640'; g.font = '700 40px FreeMono'; g.fillText('Please try again later', 512, 470); });
    cam.position.set(0.55, 1.5, 0.55); cam.lookAt(-0.05, 1.12, -1.5); render(VR.scene, V3(0, 1.17, -1.47), { fov: 40, bloomThreshold: 0.8 }); blit();
  } });

  // C · Foxconn: the red intruder in a breached server room
  add({ id: 'C', at: 2, note: 'red hacker in the server aisle, LEDs red', draw(lt, d, t, blit) {
    thief.group.visible = true; thief.group.position.set(0, 0, -6.5); thief.group.rotation.set(0, 0, 0); thief.pose({ head: [4, 0, 0], shL: [10, 0, 8], shR: [10, 0, 8] }); SR.update(3.0, { red: 0.85, light: 0.45 });
    cam.position.set(0.25, 1.35, 0.6); cam.lookAt(0, 1.15, -7); render(SR.scene, V3(0, 1.1, -6.5), { fov: 38 }); blit();
  } });

  // D · Android update: a phone showing the security update, over your desk
  add({ id: 'D', at: 3, note: 'phone with Android security update screen', draw(lt, d, t, blit) {
    scr((g) => { g.fillStyle = '#0B1020'; g.fillRect(0, 0, 1024, 640); });
    cam.position.set(1.0, 1.6, 1.0); cam.lookAt(-0.1, 1.05, -1.3); render(VR.scene, V3(0, 1, 3), { aperture: 0.012, maxblur: 0.016, exposure: 0.8 }); blit();
    ctx.save(); ctx.translate(540, 900); ctx.rotate(0.04); ctx.scale(1.05, 1.05); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 60; rr(-210, -420, 420, 840, 60); ctx.fillStyle = '#12151B'; ctx.fill(); ctx.shadowBlur = 0;
    rr(-188, -392, 376, 784, 44); ctx.fillStyle = '#151A24'; ctx.fill(); rr(-55, -378, 110, 24, 12); ctx.fillStyle = '#05060A'; ctx.fill();
    mono('System update', 0, -290, 36, '#EAE3D2');
    ctx.beginPath(); ctx.arc(0, -150, 80, 0, Math.PI * 2); ctx.fillStyle = '#2B3343'; ctx.fill(); ctx.strokeStyle = '#EAE3D2'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-34, -150); ctx.lineTo(-8, -122); ctx.lineTo(38, -180); ctx.stroke();
    mono('Security update', 0, -20, 38, '#EAE3D2'); mono('85 fixes', 0, 40, 60, '#E4322B'); mono('Patch level', 0, 125, 30, '#7F8BA6'); mono('2026-12-01', 0, 165, 36, '#EAE3D2');
    rr(-150, 250, 300, 84, 42); ctx.fillStyle = '#EAE3D2'; ctx.fill(); mono('Update now', 0, 293, 34, '#06070A');
    ctx.restore();
  } });

  return { shots: S, cues: [] };
}
