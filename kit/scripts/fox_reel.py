#!/usr/bin/env python3
"""Fox-style reel: poster frames (poster.py) + narration + motion, no 3D.

  python3 fox_reel.py <project>            -> <project>/renders/final.mp4 and <project>/renders/cover.jpg

<project>/script.json:
  {"day": 7, "series": "Tool Drop #07", "music": "cyber",
   "lines": [ {"text": "Your email has probably been leaked,", "scene": {poster scene, see poster.py}},
              {"text": "and you don't even know it."},            <- no "scene": the previous poster stays
              ... ]}
<project>/data/narration.wav (mono) must exist (ElevenLabs download or Kokoro). The script times the lines itself with
vo_lines.py, writes data/cues.json (whoosh on every new poster, pop when the fox jumps in, slam on frame 1) and mixes
with reel-kit/tools/mix.py (music "cyber" ducks under the voice). A new poster every 2-3 s keeps retention up: give a
"scene" to at least every second line.

Motion per poster: punch-in (scale 1.07 -> 1.0 in 0.22 s, ease-out) then a slow push-in (+3 %), a 2-frame white
flash on the cut, the fox slides up with a little overshoot and then bobs gently.
"""
import json, math, os, subprocess, sys
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE)); import poster
FPS, W, H = 30, poster.W, poster.H
P = Path(sys.argv[1]).resolve(); S = json.loads((P / 'script.json').read_text())
(P / 'data').mkdir(exist_ok=True); (P / 'renders').mkdir(exist_ok=True)

# 1. time the lines from the recording
if not (P / 'data/lines.json').exists() or '--retime' in sys.argv:
    subprocess.run([sys.executable, str(HERE / 'vo_lines.py'), str(P)], check=True)
L = json.loads((P / 'data/lines.json').read_text()); DUR = float(L['duration'])

# 2. scenes -> time windows
scenes = []
for i, ln in enumerate(S['lines']):
    if ln.get('scene') or not scenes:
        sc = dict(ln.get('scene') or {}); sc.setdefault('id', f's{i:02d}')
        t0 = 0.0 if not scenes else L['lines'][i]['start'] - 0.06
        scenes.append({'sc': sc, 't0': max(0.0, t0)})
for k, s in enumerate(scenes): s['t1'] = scenes[k + 1]['t0'] if k + 1 < len(scenes) else DUR
for s in scenes:
    if s['t1'] - s['t0'] > 4.0: print(f"WARNING: poster {s['sc']['id']} stays {s['t1'] - s['t0']:.1f}s - add a scene to a later line (max ~3.5 s)")
    s['base'], s['fox'] = poster.layers(s['sc'], S.get('day', 1), S.get('series', ''))
    print(f"{s['t0']:6.2f}-{s['t1']:6.2f}  {s['sc']['id']}  {s['sc'].get('headline', '')[:50]}")

# 3. sound cues
cues = [{'t': max(0, s['t0'] - 0.12), 'type': 'whoosh'} for s in scenes[1:]]
cues += [{'t': s['t0'] + 0.1, 'type': 'pop', 'gain': 0.8} for s in scenes if s['fox']]
(P / 'data/cues.json').write_text(json.dumps({'duration': DUR, 'cues': cues}, indent=1))
S.setdefault('music', 'cyber'); (P / 'script.json').write_text(json.dumps(S, indent=1, ensure_ascii=False))
subprocess.run([sys.executable, str(HERE.parent / 'reel-kit/tools/mix.py'), str(P)], check=True)

# 4. frames -> ffmpeg
ease = lambda x: 1 - (1 - min(1, max(0, x))) ** 3
def back(x):  # ease-out-back, small overshoot
    x = min(1, max(0, x)); c = 1.4; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2

out = P / 'renders/final.mp4'
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                       '-i', str(P / 'data/mix.wav'), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p',
                       '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', str(out)], stdin=subprocess.PIPE)
cv = scenes[0]['base'].copy()
if scenes[0]['fox']: cv.alpha_composite(scenes[0]['fox'])
cv.convert('RGB').save(P / 'renders/cover.jpg', quality=92)
white = Image.new('RGB', (W, H), (255, 255, 255))
n = int(math.ceil(DUR * FPS)); k = 0
for f in range(n):
    t = f / FPS
    while k + 1 < len(scenes) and t >= scenes[k + 1]['t0']: k += 1
    s = scenes[k]; lt = t - s['t0']; span = max(0.5, s['t1'] - s['t0'])
    z = 1.0 + 0.07 * (1 - ease(lt / 0.22)) + 0.03 * (lt / span)
    if abs(z - 1) > 1e-3:
        bw, bh = int(W * z), int(H * z); fr = s['base'].resize((bw, bh), Image.BILINEAR)
        fr = fr.crop(((bw - W) // 2, (bh - H) // 2, (bw - W) // 2 + W, (bh - H) // 2 + H))
    else: fr = s['base'].copy()
    if s['fox']:
        dy = int(320 * (1 - back(lt / 0.38))) + int(6 * math.sin(lt * math.pi))
        fr.alpha_composite(s['fox'], (0, max(-H, min(H, dy)))) if dy >= 0 else fr.alpha_composite(s['fox'].crop((0, -dy, W, H)), (0, 0))
    fr = fr.convert('RGB')
    if k > 0 and lt < 2 / FPS: fr = Image.blend(fr, white, 0.35 if lt < 1 / FPS else 0.15)
    ff.stdin.write(fr.tobytes())
ff.stdin.close(); ff.wait()
print('wrote', out, f'{DUR:.1f}s', len(scenes), 'posters')
