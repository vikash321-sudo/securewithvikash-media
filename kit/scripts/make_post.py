"""SecureWithVikash news post template (1080x1350, 4:5).

  python3 make_post.py posts.json out_dir/

posts.json: [{ "id": "01-uk-ransom-ban", "image": "path.jpg", "crop_y": 460, "tag": "RANSOMWARE" (red chip),
               "place": "UK" (optional white chip), "stat": "14M", "stat_label": "RECORDS" (optional yellow sticker),
               "credit": "Photo: Name, CC BY 2.0" (required for licensed photos),
               "headline": "...", "date": "3 DEC 2026", "label": "CYBER NEWS" }]
Layout: story image on top (1080x880, fades to white), shield mark + SECURE WITH VIKASH, red rule,
centred headline (auto-sized), red label + date, handle at the bottom.
"""
import json, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, IMG_H = 1080, 1350, 880
RED, INK, GREY = (200, 30, 45), (17, 17, 20), (110, 110, 118)
FD = str(Path(__file__).resolve().parent.parent / 'fonts') + '/'   # Poppins (SIL Open Font License), bundled with the skill
F = lambda w, s: ImageFont.truetype(FD + f'Poppins-{w}.ttf', s)


def shield(d, cx, cy, s, col=RED):
    pts = [(cx - 30 * s, cy - 34 * s), (cx, cy - 44 * s), (cx + 30 * s, cy - 34 * s), (cx + 30 * s, cy - 2 * s),
           (cx + 22 * s, cy + 22 * s), (cx, cy + 40 * s), (cx - 22 * s, cy + 22 * s), (cx - 30 * s, cy - 2 * s)]
    d.polygon(pts, fill=col)
    # white padlock
    d.rounded_rectangle([cx - 13 * s, cy - 6 * s, cx + 13 * s, cy + 16 * s], radius=3 * s, fill='white')
    d.arc([cx - 9 * s, cy - 22 * s, cx + 9 * s, cy - 2 * s], 180, 360, fill='white', width=max(2, int(4 * s)))
    d.line([cx - 9 * s, cy - 12 * s, cx - 9 * s, cy - 6 * s], fill='white', width=max(2, int(4 * s)))
    d.line([cx + 9 * s, cy - 12 * s, cx + 9 * s, cy - 6 * s], fill='white', width=max(2, int(4 * s)))
    d.ellipse([cx - 3 * s, cy + 1 * s, cx + 3 * s, cy + 7 * s], fill=col)


def wrap(d, text, font, maxw):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=font) <= maxw: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur); return lines


def make(p, out):
    im = Image.new('RGB', (W, H), 'white')
    src = Image.open(p['image']).convert('RGB')
    if src.width != W: src = src.resize((W, round(src.height * W / src.width)), Image.LANCZOS)
    cy = p.get('crop_y', max(0, (src.height - IMG_H) // 2))
    im.paste(src.crop((0, cy, W, cy + IMG_H)), (0, 0))
    # fade the photo into white
    fade = Image.new('L', (W, IMG_H), 0); fd = ImageDraw.Draw(fade)
    for y in range(470, IMG_H): fd.line([(0, y), (W, y)], fill=int(255 * min(1, (y - 470) / 330) ** 1.35))
    im.paste(Image.new('RGB', (W, IMG_H), 'white'), (0, 0), fade)
    d = ImageDraw.Draw(im)
    if p.get('credit'):   # licensed photo credit, small, lower-left of the photo
        d.text((26, p.get('credit_y', 460)), p['credit'], font=F('Regular', 20), fill=(240, 240, 240), anchor='ls', stroke_width=2, stroke_fill=(0, 0, 0))
    # country / topic tag, top-left
    if p.get('tag'):
        f = F('Bold', 34); tw = d.textlength(p['tag'], font=f)
        d.rounded_rectangle([44, 44, 44 + tw + 48, 106], radius=12, fill=RED); d.text((44 + 24, 75), p['tag'], font=f, fill='white', anchor='lm')
    if p.get('place'):    # where it happened, top-right (white chip)
        f = F('Bold', 30); tw = d.textlength(p['place'], font=f)
        d.rounded_rectangle([W - 44 - tw - 44, 47, W - 44, 103], radius=12, fill='white'); d.text((W - 44 - tw / 2 - 22, 75), p['place'], font=f, fill=INK, anchor='mm')
    if p.get('stat'):     # the big number sticker (yellow), right side of the photo
        cx, cy2, r = W - 185, 560, 135
        d.ellipse([cx - r + 6, cy2 - r + 10, cx + r + 6, cy2 + r + 10], fill=(0, 0, 0, 60))
        d.ellipse([cx - r, cy2 - r, cx + r, cy2 + r], fill=(255, 212, 59), outline='white', width=9)
        d.text((cx, cy2 - 16), p['stat'], font=F('Bold', 96 if len(p['stat']) <= 3 else 78), fill=INK, anchor='mm')
        d.text((cx, cy2 + 60), p.get('stat_label', ''), font=F('Bold', 27), fill=INK, anchor='mm')
    # brand mark
    fb = F('Bold', 40); name = 'SECURE WITH VIKASH'; nw = d.textlength(name, font=fb); x0 = (W - (nw + 78)) / 2
    shield(d, x0 + 30, 826, 1.05); d.text((x0 + 78, 828), name, font=fb, fill=RED, anchor='lm')
    d.rectangle([300, 880, 780, 885], fill=RED)
    # headline: largest size that fits in 5 lines
    # headline: the largest size whose lines fit between the rule and the label, avoiding a lone last word
    best = None
    for size in (50, 48, 46, 44, 42, 40, 38, 36):
        for mw in (930, 880, 840):
            f = F('Medium', size); lines = wrap(d, p['headline'], f, mw); lh = size * 1.3
            if len(lines) * lh <= 300 and len(lines[-1].split()) >= 2: best = (size, f, lines, lh); break
        if best: break
    if not best: size = 36; f = F('Medium', size); lines = wrap(d, p['headline'], f, 930); lh = size * 1.3; best = (size, f, lines, lh)
    size, f, lines, lh = best; top = 912 + (300 - len(lines) * lh) / 2
    for i, ln in enumerate(lines): d.text((W / 2, top + i * lh), ln, font=f, fill=INK, anchor='ma')
    lab = f"{p.get('label', 'CYBER NEWS')}  •  {p['date']}"; d.text((W / 2, 1238), lab, font=F('Medium', 30), fill=RED, anchor='ma')
    d.text((W / 2, 1300), '@SecureWithVikash', font=F('Regular', 26), fill=GREY, anchor='ma')
    out.mkdir(parents=True, exist_ok=True); fp = out / f"{p['id']}.png"; im.save(fp, optimize=True); return fp


if __name__ == '__main__':
    posts = json.loads(Path(sys.argv[1]).read_text())
    for p in posts: print(make(p, Path(sys.argv[2])))
