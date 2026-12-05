"""SecureWithVikash news post, v2 "bright" template (1080x1350, 4:5). Built around how people read a feed:
a scene with a person or a thing they recognise (bright 3D), one big number, a short headline with the scary words in
red, one line of context, and a green "what to do" strip so the post ends in relief, not just fear.

  python3 make_post2.py posts.json out_dir/

posts.json: [{ "id": "...", "image": "still.jpg", "crop_y": 420, "tag": "DATA BREACH", "place": "AUSTRALIA",
               "stat": "14M", "stat_label": "RECORDS", "headline": "Hackers got *14 million* shoppers' details",
               "sub": "...", "action": "...", "date": "5 DEC 2026" }]
*words* in the headline are drawn in red.
"""
import json, re, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageEnhance

W, H, IMG_H = 1080, 1350, 800
RED, INK, GREY, GREEN, YEL = (214, 40, 57), (17, 17, 20), (92, 96, 108), (30, 150, 90), (255, 212, 59)
FD = str(Path(__file__).resolve().parent.parent / 'fonts') + '/'
F = lambda w, s: ImageFont.truetype(FD + f'Poppins-{w}.ttf', s)


def shield(d, cx, cy, s, col=RED):
    pts = [(cx - 30 * s, cy - 34 * s), (cx, cy - 44 * s), (cx + 30 * s, cy - 34 * s), (cx + 30 * s, cy - 2 * s),
           (cx + 22 * s, cy + 22 * s), (cx, cy + 40 * s), (cx - 22 * s, cy + 22 * s), (cx - 30 * s, cy - 2 * s)]
    d.polygon(pts, fill=col)
    d.rounded_rectangle([cx - 13 * s, cy - 6 * s, cx + 13 * s, cy + 16 * s], radius=3 * s, fill='white')
    d.arc([cx - 9 * s, cy - 22 * s, cx + 9 * s, cy - 2 * s], 180, 360, fill='white', width=max(2, int(4 * s)))


def chip(d, x, y, text, bg, fg='white', size=30, right=False):
    f = F('Bold', size); w = d.textlength(text, font=f) + size * 1.1; h = size * 1.75
    if right: x = x - w
    d.rounded_rectangle([x, y, x + w, y + h], radius=h / 2, fill=bg)
    d.text((x + w / 2, y + h / 2 + 2), text, font=f, fill=fg, anchor='mm')


def rich_lines(d, text, font, maxw):
    """split '*red*' markup into words with a red flag, then wrap"""
    words = []
    for part in re.split(r'(\*[^*]+\*)', text):
        red = part.startswith('*'); words += [(w, red) for w in part.strip('*').split()]
    lines, cur = [], []
    for w in words:
        test = ' '.join(x for x, _ in cur + [w])
        if cur and d.textlength(test, font=font) > maxw: lines.append(cur); cur = [w]
        else: cur.append(w)
    if cur: lines.append(cur)
    return lines


def make(p, out):
    im = Image.new('RGB', (W, H), 'white')
    src = Image.open(p['image']).convert('RGB'); src = src.resize((W, int(src.height * W / src.width)))
    cy = p.get('crop_y', 420); band = src.crop((0, cy, W, cy + IMG_H))
    band = ImageEnhance.Brightness(band).enhance(p.get('bright', 1.06)); band = ImageEnhance.Color(band).enhance(1.1)
    im.paste(band, (0, 0))
    fade = Image.new('L', (W, IMG_H), 0); fd = ImageDraw.Draw(fade)
    for y in range(IMG_H - 220, IMG_H): fd.line([(0, y), (W, y)], fill=int(255 * ((y - (IMG_H - 220)) / 220) ** 1.6))
    im.paste(Image.new('RGB', (W, IMG_H), 'white'), (0, 0), fade)
    d = ImageDraw.Draw(im)
    if p.get('credit'): d.text((24, IMG_H - 236), p['credit'], font=F('Regular', 19), fill=(240, 240, 240), anchor='ls', stroke_width=2, stroke_fill=(0, 0, 0))
    chip(d, 40, 40, p.get('tag', 'CYBER NEWS'), RED)
    if p.get('place'): chip(d, W - 40, 40, p['place'], (255, 255, 255), INK, right=True)
    if p.get('stat'):                                                   # big number sticker
        cx, cy2, r = W - 170, 560, 118
        d.ellipse([cx - r, cy2 - r, cx + r, cy2 + r], fill=YEL, outline='white', width=8)
        d.text((cx, cy2 - 14), p['stat'], font=F('Bold', 86 if len(p['stat']) < 4 else 66), fill=INK, anchor='mm')
        d.text((cx, cy2 + 52), p.get('stat_label', ''), font=F('Bold', 24), fill=INK, anchor='mm')
    # headline (auto size, max 3 lines)
    for size in (68, 62, 56, 50):
        f = F('Bold', size); lines = rich_lines(d, p['headline'], f, W - 120)
        if len(lines) <= 3: break
    y = 760 - (len(lines) - 2) * 10; lh = int(size * 1.18)
    for ln in lines:
        x = (W - d.textlength(' '.join(w for w, _ in ln), font=f)) / 2
        for w, red in ln:
            d.text((x, y), w, font=f, fill=RED if red else INK); x += d.textlength(w + ' ', font=f)
        y += lh
    # context line
    fs = F('Medium', 31); y += 14
    for ln in rich_lines(d, p.get('sub', ''), fs, W - 140)[:2]:
        t = ' '.join(w for w, _ in ln); d.text(((W - d.textlength(t, font=fs)) / 2, y), t, font=fs, fill=GREY); y += 44
    # what to do strip
    if p.get('action'):
        y = max(y + 22, 1108); fa, fb = F('Bold', 29), F('Medium', 29)
        d.rounded_rectangle([50, y, W - 50, y + 96], radius=22, fill=(232, 246, 238), outline=GREEN, width=3)
        lab = '✓ WHAT TO DO  '; d.text((80, y + 48), 'WHAT TO DO', font=fa, fill=GREEN, anchor='lm')
        x0 = 80 + d.textlength('WHAT TO DO   ', font=fa); txt = p['action']
        while d.textlength(txt, font=fb) > W - 80 - x0 and len(txt) > 10: txt = txt[:-2]
        d.text((x0, y + 48), txt if txt == p['action'] else txt.rstrip() + '…', font=fb, fill=INK, anchor='lm')
    # footer
    shield(d, 78, 1290, 0.62); d.text((112, 1290), 'SECURE WITH VIKASH', font=F('Bold', 28), fill=RED, anchor='lm')
    d.text((W - 50, 1290), p.get('date', ''), font=F('Medium', 26), fill=GREY, anchor='rm')
    out.mkdir(parents=True, exist_ok=True); o = out / f"{p['id']}.png"; im.save(o); return o


if __name__ == '__main__':
    posts = json.loads(Path(sys.argv[1]).read_text())
    for p in posts: print(make(p, Path(sys.argv[2])))
