"""Time script lines + words from a narration recording (ElevenLabs) with no speech recognition.

  python3 vo_lines.py <project> [--outro 1.6]

Reads <project>/script.json and <project>/data/narration.wav (mono). Finds the pauses with ffmpeg silencedetect,
then picks which pauses are the line breaks: dynamic programming over the pauses, so the chosen breaks sit near
where each line *should* end (by letter count) and prefer long pauses. Inside each line, words are spread by
length and snapped to the remaining pauses at commas / full stops / question marks (align_vo.py does that part).
Writes data/lines.json and data/words.json, prints the line table so you can eyeball it.
"""
import json, re, subprocess, sys
from pathlib import Path

P = Path(sys.argv[1]); outro = float(sys.argv[sys.argv.index('--outro') + 1]) if '--outro' in sys.argv else 1.6
S = json.loads((P / 'script.json').read_text()); wav = P / 'data/narration.wav'
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(wav)], capture_output=True, text=True).stdout)
log = subprocess.run(['ffmpeg', '-v', 'info', '-i', str(wav), '-af', 'silencedetect=noise=-35dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([0-9.]+)', log)]; en = [float(x) for x in re.findall(r'silence_end: ([0-9.]+)', log)]
pauses = [(a, b) for a, b in zip(st, en)]
lead = pauses[0][1] if pauses and pauses[0][0] < 0.05 else 0.03
if pauses and pauses[0][0] < 0.05: pauses = pauses[1:]
tail = pauses[-1][0] if pauses and pauses[-1][1] >= dur - 0.05 else dur
inner = [p for p in pauses if p[0] > lead + 0.2 and p[1] < tail - 0.2]

lines = [l['text'] for l in S['lines']]; n = len(lines)
wt = [len(re.sub(r'[^A-Za-z0-9]', '', t)) + 2.5 * len(t.split()) for t in lines]
cum = [sum(wt[:i + 1]) / sum(wt) for i in range(n)]
speech = tail - lead
exp = [lead + c * speech for c in cum[:-1]]          # expected end time of each line except the last

# DP: choose n-1 pauses (in order) as breaks; cost = squared timing error - bonus for pause length
m = len(inner); INF = 1e18
if m < n - 1: raise SystemExit(f'only {m} pauses for {n} lines: the voice ran lines together; regenerate with a blank line between lines')
cost = [[INF] * m for _ in range(n - 1)]; back = [[-1] * m for _ in range(n - 1)]
def c(i, j): a, b = inner[j]; return (a - exp[i]) ** 2 - 5 * min(b - a, 0.8)
for j in range(m): cost[0][j] = c(0, j)
for i in range(1, n - 1):
    best, bj = INF, -1
    for j in range(m):
        if j - 1 >= 0 and cost[i - 1][j - 1] < best: best, bj = cost[i - 1][j - 1], j - 1
        if best < INF: cost[i][j] = best + c(i, j); back[i][j] = bj
j = min(range(m), key=lambda k: cost[n - 2][k]); picks = [j]
for i in range(n - 2, 0, -1): j = back[i][j]; picks.append(j)
picks = picks[::-1]
win, s = [], lead
for k in picks: a, b = inner[k]; win.append([round(s, 3), round(a, 3)]); s = b
win.append([round(s, 3), round(tail, 3)])
for i, (a, b) in enumerate(win): print(f'{a:6.2f} {b:6.2f}  {lines[i]}')
here = Path(__file__).resolve().parent
subprocess.run([sys.executable, str(here / 'align_vo.py'), str(P), json.dumps(win), json.dumps([[round(a, 3), round(b, 3)] for a, b in pauses]), str(round(tail + outro, 3))], check=True)
