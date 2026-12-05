"""SecureWithVikash news carousel: cover (make_post.py) + 2-3 explainer slides + a follow slide (1080x1350 each).

  python3 make_carousel.py posts.json out_dir/

Each post in posts.json is the make_post.py object plus
  "slides": [ { "title": "What happened", "points": ["...", "..."] }, ... ]   (2-3 slides, 2-4 short points each)
*words* in a point are drawn in red. Writes <id>-1.png (cover) ... <id>-N.png (follow slide).
"""
import json, re, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import make_post

W, H = 1080, 1350
RED, INK, GREY, SOFT = (200, 30, 45), (17, 17, 20), (110, 110, 118), (246, 243, 238)
FD = str(Path(__file__).resolve().parent.parent / 'fonts') + '/'
F = lambda w, s: ImageFont.truetype(FD + f'Poppins-{w}.ttf', s)


def rich_wrap(d, text, font, maxw):
    words = []
    for part in re.split(r'(\*[^*]+\*)', text):
        red = part.startswith('*'); words += [(w, red) for w in part.strip('*').split()]
    lines, cur = [], []
    joined = lambda ws: ''.join((('' if (i == 0 or w[0] in ',.;:!?') else ' ') + w) for i, (w, _) in enumerate(ws))
    for w in words:
        if cur and w[0] not in ',.;:!?' and d.textlength(joined(cur + [w]), font=font) > maxw: lines.append(cur); cur = [w]
        else: cur.append(w)
    if cur: lines.append(cur)
    return lines


def frame(p, n, total):
    im = Image.new('RGB', (W, H), 'white'); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, 14], fill=RED)
    f = F('Bold', 30); tag = p.get('tag', 'CYBER NEWS'); tw = d.textlength(tag, font=f)
    d.rounded_rectangle([60, 64, 60 + tw + 44, 120], radius=12, fill=RED); d.text((60 + 22, 92), tag, font=f, fill='white', anchor='lm')
    d.text((W - 60, 92), f'{n}/{total}', font=F('Medium', 30), fill=GREY, anchor='rm')
    make_post.shield(d, 86, 1282, 0.62); d.text((122, 1282), 'SECURE WITH VIKASH', font=F('Bold', 28), fill=RED, anchor='lm')
    return im, d


def draw_rich(d, x, y, ln, font):
    for k, (w, red) in enumerate(ln):
        d.text((x, y), w, font=font, fill=RED if red else INK); x += d.textlength(w, font=font)
        nxt = ln[k + 1][0] if k + 1 < len(ln) else ''
        if nxt and nxt[0] not in ',.;:!?': x += d.textlength(' ', font=font)


def explainer(p, s, n, total):
    im, d = frame(p, n, total)
    fb, lh, gap = F('Medium', 52), 70, 56
    blocks = [rich_wrap(d, pt, fb, W - 210) for pt in s['points']]
    hgt = 110 + 70 + sum(len(b) * lh for b in blocks) + gap * (len(blocks) - 1)
    y = max(190, 190 + (1000 - hgt) / 2)
    d.text((60, y), s['title'], font=F('Bold', 80), fill=INK); y += 112
    d.rectangle([60, y, 240, y + 9], fill=RED); y += 70
    for b in blocks:
        d.ellipse([64, y + 24, 92, y + 52], fill=RED)
        for ln in b: draw_rich(d, 125, y, ln, fb); y += lh
        y += gap
    if n < total:
        d.text((W - 110, 1282), 'Swipe', font=F('Bold', 32), fill=INK, anchor='rm')
        d.polygon([(W - 96, 1270), (W - 72, 1282), (W - 96, 1294)], fill=RED); d.rectangle([W - 104, 1279, W - 90, 1285], fill=RED)
    return im


def follow(p, n, total):
    im, d = frame(p, n, total)
    d.rounded_rectangle([60, 250, W - 60, 1150], radius=40, fill=SOFT)
    make_post.shield(d, W / 2, 470, 3.4)
    d.text((W / 2, 690), 'Stay one step', font=F('Bold', 72), fill=INK, anchor='mm')
    d.text((W / 2, 780), 'ahead of scammers', font=F('Bold', 72), fill=RED, anchor='mm')
    d.text((W / 2, 900), 'Follow @SecureWithVikash', font=F('Bold', 46), fill=INK, anchor='mm')
    d.text((W / 2, 965), 'for daily cyber news in plain English', font=F('Medium', 36), fill=GREY, anchor='mm')
    d.text((W / 2, 1070), 'Save this  •  Share it with someone', font=F('Bold', 34), fill=RED, anchor='mm')
    return im


if __name__ == '__main__':
    posts = json.loads(Path(sys.argv[1]).read_text()); out = Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
    for p in posts:
        total = len(p['slides']) + 2
        cover = make_post.make(p, out); cover.rename(out / f"{p['id']}-1.png")
        for i, s in enumerate(p['slides']): explainer(p, s, i + 2, total).save(out / f"{p['id']}-{i + 2}.png", optimize=True)
        follow(p, total, total).save(out / f"{p['id']}-{total}.png", optimize=True)
        print(p['id'], total, 'slides')
