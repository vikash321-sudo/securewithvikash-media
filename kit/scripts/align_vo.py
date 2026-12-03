"""Time script lines + words from a recording without Whisper: line windows given, words spread by length,
comma breaks snapped to the real pauses inside each line."""
import json, re, sys
from pathlib import Path
P = Path(sys.argv[1]); S = json.loads((P / 'script.json').read_text())
WIN = json.loads(sys.argv[2]); PAUSES = json.loads(sys.argv[3]); DUR = float(sys.argv[4])
norm = lambda w: re.sub(r'[^a-z0-9]+', '', w.lower())
lines, words = [], []
for i, ln in enumerate(S['lines']):
    lo, hi = WIN[i]; toks = [w for w in ln['text'].split() if norm(w)]
    # phrases split after commas (not the last word)
    cuts = [k for k, w in enumerate(toks[:-1]) if w.endswith(',') or w[-1:] in '.?!']
    wt = lambda ws: sum(len(norm(w)) + 2.5 for w in ws)
    inner = [p for p in PAUSES if p[0] > lo + 0.1 and p[1] < hi - 0.1]
    bounds = [(lo, None)]; used = set()
    for k in cuts:
        exp = lo + (hi - lo) * wt(toks[:k + 1]) / wt(toks)
        best = min((p for j, p in enumerate(inner) if j not in used), key=lambda p: abs(p[0] - exp), default=None)
        if best and abs(best[0] - exp) < 0.7: used.add(inner.index(best)); bounds.append((best[0], best[1]))
        else: bounds.append((exp - 0.08, exp + 0.08))
    seg_starts = [lo] + [b[1] for b in bounds[1:]]; seg_ends = [b[0] for b in bounds[1:]] + [hi]
    groups = []; prev = 0
    for k in cuts + [len(toks) - 1]: groups.append(toks[prev:k + 1]); prev = k + 1
    for g, a, b in zip(groups, seg_starts, seg_ends):
        tot = wt(g); c = a
        for w in g:
            d = (b - a) * (len(norm(w)) + 2.5) / tot
            words.append({'w': w, 'line': i, 's': round(c, 3), 'e': round(c + d * 0.95, 3)}); c += d
    lines.append({'i': i, 'text': ln['text'], 'start': lo, 'end': hi})
(P / 'data/lines.json').write_text(json.dumps({'duration': round(DUR, 3), 'lines': lines}, indent=1))
(P / 'data/words.json').write_text(json.dumps(words, indent=1))
(P / 'data/words.txt').write_text('\n'.join(f"{w['s']:7.2f} {w['e']:7.2f}  L{w['line']:<2d} {w['w']}" for w in words))
print(len(lines), 'lines', len(words), 'words, duration', DUR)
