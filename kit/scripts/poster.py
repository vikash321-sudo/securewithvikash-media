#!/usr/bin/env python3
"""Poster-frame engine for SecureWithVikash reels (the "Fox" style).

Each reel scene is one 1080x1920 poster: dark cyber background, DAY pill, huge
bold italic headline with *red* and _yellow_ words, a visual block in the middle
(icons / phone message / tool card / big number / photo) and the hacker fox
mascot in a bottom corner.

  python3 poster.py scenes.json OUTDIR          -> OUTDIR/<id>.png (+ <id>-bg.png, <id>-fox.png layers)

scenes.json = {"day": 3, "series": "TOOL DROP", "scenes": [ {scene}, ... ]}
scene keys:
  id        file name
  headline  "HAS YOUR *EMAIL* _LEAKED?_"   (*red*, _yellow_, | = forced line break)
  banner    optional red ribbon text under the headline (yellow words with _x_)
  sub       optional small white line under the banner
  visual    {"type": "icons", "items": [["📧","EMAIL"],["🔑","PASSWORD"],["🏦","BANK"]]}
            {"type": "phone", "from": "Royal Mail", "text": "Your parcel is held...", "stamp": "SCAM"}
            {"type": "card", "title": "Has your email leaked?", "field": "you@email.com", "result": "Pwned in 7 breaches", "ok": false}
            {"type": "stat", "value": "14M", "label": "passwords leaked"}
            {"type": "photo", "path": "...jpg", "credit": "Photo: ..."}
            {"type": "steps", "items": ["Open haveibeenpwned.com", "Type your email", "Change any reused password"]}
  fox       pose name (cross, point_up, shock, phone, think, thumbs, point_side, laptop, facepalm, point_you)
  fox_side  "right" (default) or "left"
"""
import json, os, re, sys, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1080, 1920
HERE = os.path.dirname(os.path.abspath(__file__))
FOX = os.path.join(HERE, '..', 'assets', 'fox')
FONTS = os.path.join(HERE, '..', 'fonts')   # bundled copies (OFL) so a fresh machine renders the same
MONT_I = os.path.join(FONTS, 'Montserrat-Italic[wght].ttf')
MONT = os.path.join(FONTS, 'Montserrat[wght].ttf')
EMOJI = os.path.join(FONTS, 'NotoColorEmoji.ttf')
RED, YEL, CYAN, WHITE, INK = (255, 46, 63), (255, 214, 10), (25, 227, 255), (255, 255, 255), (5, 8, 14)


def font(size, style='Black Italic'):
    f = ImageFont.truetype(MONT_I if 'Italic' in style else MONT, size)
    try: f.set_variation_by_name(style)
    except Exception: pass
    return f


def emoji(ch, size):
    f = ImageFont.truetype(EMOJI, 109)
    im = Image.new('RGBA', (136, 128), (0, 0, 0, 0))
    ImageDraw.Draw(im).text((0, 0), ch, font=f, embedded_color=True)
    im = im.crop(im.getbbox() or (0, 0, 136, 128))
    return im.resize((size, int(size * im.height / im.width)), Image.LANCZOS)


def glow(layer, radius=28, strength=1.6):
    g = layer.filter(ImageFilter.GaussianBlur(radius))
    if strength > 1:
        a = g.getchannel('A').point(lambda v: min(255, int(v * strength))); g.putalpha(a)
    out = Image.new('RGBA', layer.size, (0, 0, 0, 0)); out.alpha_composite(g); out.alpha_composite(layer); return out


# ---------------------------------------------------------------- background
def background(seed=0):
    bg = Image.new('RGB', (W, H), (4, 9, 18))
    # vertical gradient
    top, bot = (6, 16, 32), (2, 4, 9)
    px = bg.load()
    for y in range(H):
        t = y / H; c = tuple(int(top[i] * (1 - t) + bot[i] * t) for i in range(3))
        for x in range(0, W): px[x, y] = c
    bg = bg.convert('RGBA')
    d = ImageDraw.Draw(bg)
    for x in range(0, W, 60): d.line([(x, 0), (x, H)], fill=(25, 227, 255, 14), width=1)
    for y in range(0, H, 60): d.line([(0, y), (W, y)], fill=(25, 227, 255, 14), width=1)
    blobs = Image.new('RGBA', (W, H), (0, 0, 0, 0)); bd = ImageDraw.Draw(blobs)
    bd.ellipse([W * 0.5 - 520, 700, W * 0.5 + 520, 1500], fill=(0, 120, 170, 70))
    bd.ellipse([-300, -200, 500, 500], fill=(0, 90, 160, 50))
    bd.ellipse([W - 300, 1300, W + 400, 2100], fill=(255, 40, 60, 28))
    bg.alpha_composite(blobs.filter(ImageFilter.GaussianBlur(160)))
    # faint circuit traces
    tr = Image.new('RGBA', (W, H), (0, 0, 0, 0)); td = ImageDraw.Draw(tr)
    import random; r = random.Random(seed)
    for _ in range(16):
        x, y = r.randrange(0, W, 60), r.randrange(0, H, 60); pts = [(x, y)]
        for _ in range(r.randint(2, 4)):
            if r.random() < 0.5: x += r.choice([-1, 1]) * r.randrange(60, 300, 60)
            else: y += r.choice([-1, 1]) * r.randrange(60, 300, 60)
            pts.append((x, y))
        td.line(pts, fill=(25, 227, 255, 45), width=3)
        td.ellipse([pts[-1][0] - 7, pts[-1][1] - 7, pts[-1][0] + 7, pts[-1][1] + 7], outline=(25, 227, 255, 80), width=3)
    bg.alpha_composite(glow(tr, 6, 1.2))
    return bg


# ---------------------------------------------------------------- text
def parse(s):
    """'HAS YOUR *EMAIL* _LEAKED_' -> lines of [(word, colour)]"""
    lines = []
    for raw in s.split('|'):
        words = []
        for tok in re.findall(r'\*[^*]+\*|_[^_]+_|\S+', raw.strip()):
            if tok.startswith('*'): words += [(w, RED) for w in tok[1:-1].split()]
            elif tok.startswith('_'): words += [(w, YEL) for w in tok[1:-1].split()]
            else: words.append((tok, WHITE))
        lines.append(words)
    return lines


def wrap(lines, f, maxw):
    out = []
    for words in lines:
        cur = []
        for w in words:
            test = cur + [w]
            if cur and f.getlength(' '.join(x[0] for x in test)) > maxw: out.append(cur); cur = [w]
            else: cur = test
        if cur: out.append(cur)
    return out


def headline(img, text, y, maxw=1000, size=150, minsize=86, maxlines=3):
    lines = parse(text.upper())
    while True:
        f = font(size); wl = wrap(lines, f, maxw)
        if len(wl) <= maxlines or size <= minsize: break
        size -= 6
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(sh)
    lh = int(size * 1.02); sp = f.getlength(' ')
    for i, ws in enumerate(wl):
        tw = f.getlength(' '.join(w for w, _ in ws)); x = (W - tw) / 2; yy = y + i * lh
        for w, c in ws:
            sd.text((x + 8, yy + 10), w, font=f, fill=(0, 0, 0, 220))
            d.text((x, yy), w, font=f, fill=c, stroke_width=max(6, size // 18), stroke_fill=INK)
            if c != WHITE:  # coloured words glow
                g = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).text((x, yy), w, font=f, fill=c + (255,))
                img.alpha_composite(g.filter(ImageFilter.GaussianBlur(22)))
            x += f.getlength(w) + sp
    img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6))); img.alpha_composite(lay)
    return y + len(wl) * lh


def banner(img, text, y):
    f = font(54); words = parse(text)[0]
    tw = f.getlength(' '.join(w for w, _ in words)); pw = tw + 110
    x0 = (W - pw) / 2
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    d.polygon([(x0 + 22, y), (x0 + pw, y), (x0 + pw - 22, y + 92), (x0, y + 92)], fill=(214, 20, 40, 255))
    d.polygon([(x0 + 22, y), (x0 + pw, y), (x0 + pw - 6, y + 22), (x0 + 16, y + 22)], fill=(255, 70, 85, 255))
    img.alpha_composite(glow(lay, 20, 1.0))
    d = ImageDraw.Draw(img); x = x0 + 55
    for w, c in words:
        d.text((x, y + 14), w, font=f, fill=YEL if c != WHITE else WHITE, stroke_width=3, stroke_fill=(90, 0, 10))
        x += f.getlength(w + ' ')
    return y + 110


def subline(img, text, y):
    f = font(44, 'Bold Italic'); d = ImageDraw.Draw(img)
    words = parse(text)[0]; tw = f.getlength(' '.join(w for w, _ in words)); x = (W - tw) / 2
    for w, c in words:
        d.text((x, y), w, font=f, fill=c, stroke_width=4, stroke_fill=INK); x += f.getlength(w + ' ')
    return y + 70


# ---------------------------------------------------------------- visuals
def neon_box(lay, box, r=36, col=CYAN, fill=(10, 20, 36, 235), width=5):
    d = ImageDraw.Draw(lay)
    d.rounded_rectangle(box, r, fill=fill)
    ol = Image.new('RGBA', lay.size, (0, 0, 0, 0)); ImageDraw.Draw(ol).rounded_rectangle(box, r, outline=col + (255,), width=width)
    lay.alpha_composite(glow(ol, 18, 2.0))


def v_icons(img, v, y0):
    items = v['items']; n = len(items); cols = min(3, n); rows = math.ceil(n / cols)
    s = 290 if cols == 3 else 330; gap = 40
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    total = cols * s + (cols - 1) * gap; x0 = (W - total) // 2
    centres = []
    for i, it in enumerate(items):
        em, label = it[0], it[1]
        r_, c_ = divmod(i, cols)
        rowcount = min(cols, n - r_ * cols); rx0 = (W - (rowcount * s + (rowcount - 1) * gap)) // 2
        x = rx0 + c_ * (s + gap); y = y0 + r_ * (s + 110)
        col = tuple(items[i][2]) if len(items[i]) > 2 else CYAN
        neon_box(lay, [x, y, x + s, y + s], 44, col)
        e = emoji(em, int(s * 0.55)); lay.alpha_composite(e, (x + (s - e.width) // 2, y + (s - e.height) // 2))
        centres.append((x + s // 2, y + s + 20, label))
    img.alpha_composite(lay)
    d = ImageDraw.Draw(img)
    for cx, cy, label in centres:
        sz = 40
        while sz > 22 and font(sz, 'ExtraBold Italic').getlength(label) > s + gap - 12: sz -= 2
        f = font(sz, 'ExtraBold Italic'); tw = f.getlength(label)
        d.text((cx - tw / 2, cy), label, font=f, fill=WHITE, stroke_width=4, stroke_fill=INK)
    return y0 + rows * (s + 110)


def v_phone(img, v, y0):
    pw, ph = 640, 760; x0 = (W - pw) // 2
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    neon_box(lay, [x0, y0, x0 + pw, y0 + ph], 60, CYAN, (14, 16, 22, 255), 6)
    d.rounded_rectangle([x0 + 22, y0 + 22, x0 + pw - 22, y0 + ph], 44, fill=(242, 244, 248, 255))
    d.rounded_rectangle([x0 + pw / 2 - 70, y0 + 34, x0 + pw / 2 + 70, y0 + 62], 14, fill=(14, 16, 22, 255))
    f1, f2 = font(40, 'Bold'), font(42, 'Medium')
    d.ellipse([x0 + 50, y0 + 90, x0 + 120, y0 + 160], fill=(170, 176, 190, 255))
    d.text((x0 + 140, y0 + 102), v.get('from', 'Unknown'), font=f1, fill=(20, 24, 32))
    # bubble with wrapped text
    words = v['text'].split(); lines, cur = [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if f2.getlength(t) > pw - 170: lines.append(cur); cur = w
        else: cur = t
    lines.append(cur); bh = 40 + 58 * len(lines) + (58 if v.get('link') else 0)
    d.rounded_rectangle([x0 + 50, y0 + 190, x0 + pw - 60, y0 + 190 + bh], 30, fill=(226, 229, 236, 255))
    for i, l in enumerate(lines): d.text((x0 + 80, y0 + 210 + 58 * i), l, font=f2, fill=(20, 24, 32))
    if v.get('link'):
        d.text((x0 + 80, y0 + 210 + 58 * len(lines)), v['link'], font=f2, fill=(20, 90, 220))
    img.alpha_composite(lay)
    if v.get('stamp'):
        st = Image.new('RGBA', (520, 200), (0, 0, 0, 0)); sd = ImageDraw.Draw(st); fs = font(110)
        sd.rounded_rectangle([8, 8, 512, 192], 26, outline=RED + (255,), width=14)
        tw = fs.getlength(v['stamp']); sd.text(((520 - tw) / 2, 30), v['stamp'], font=fs, fill=RED)
        st = st.rotate(14, expand=True, resample=Image.BICUBIC)
        img.alpha_composite(glow(st, 10, 1.3), (x0 - 40, y0 + ph - st.height + 30))
    return y0 + ph + 40


def v_card(img, v, y0):
    cw = 940; x0 = (W - cw) // 2; ch = 520
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    neon_box(lay, [x0, y0, x0 + cw, y0 + ch], 40, CYAN)
    ft, ff, fr = font(62, 'ExtraBold'), font(46, 'SemiBold'), font(56, 'Black')
    tw = ft.getlength(v['title']); d.text(((W - tw) / 2, y0 + 50), v['title'], font=ft, fill=WHITE)
    d.rounded_rectangle([x0 + 60, y0 + 170, x0 + cw - 60, y0 + 280], 22, fill=(28, 40, 60, 255))
    d.text((x0 + 100, y0 + 200), v['field'], font=ff, fill=(160, 180, 205))
    col = (30, 170, 90) if v.get('ok') else (224, 36, 52)
    d.rounded_rectangle([x0 + 60, y0 + 320, x0 + cw - 60, y0 + 450], 22, fill=col + (255,))
    tw = fr.getlength(v['result']); d.text(((W - tw) / 2, y0 + 350), v['result'], font=fr, fill=WHITE)
    img.alpha_composite(lay)
    return y0 + ch + 40


def v_stat(img, v, y0):
    f = font(300); lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    tw = f.getlength(v['value']); d.text(((W - tw) / 2, y0), v['value'], font=f, fill=YEL, stroke_width=12, stroke_fill=INK)
    img.alpha_composite(glow(lay, 30, 1.2))
    fl = font(56, 'ExtraBold Italic'); d = ImageDraw.Draw(img); tw = fl.getlength(v['label'].upper())
    d.text(((W - tw) / 2, y0 + 340), v['label'].upper(), font=fl, fill=WHITE, stroke_width=5, stroke_fill=INK)
    return y0 + 440


def v_steps(img, v, y0):
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); f = font(56, 'ExtraBold Italic'); fn = font(70)
    y = y0
    for i, s in enumerate(v['items']):
        neon_box(lay, [50, y, W - 50, y + 160], 36, CYAN if i < len(v['items']) - 1 else YEL)
        d.ellipse([80, y + 30, 180, y + 130], fill=YEL); tw = fn.getlength(str(i + 1)); d.text((130 - tw / 2 - 4, y + 40), str(i + 1), font=fn, fill=INK)
        d.text((215, y + 50), s, font=f, fill=WHITE)
        y += 200
    img.alpha_composite(lay); return y + 10


def v_photo(img, v, y0):
    ph = Image.open(v['path']).convert('RGB'); bw, bh = 900, 560
    s = max(bw / ph.width, bh / ph.height); ph = ph.resize((int(ph.width * s) + 1, int(ph.height * s) + 1), Image.LANCZOS)
    ph = ph.crop(((ph.width - bw) // 2, (ph.height - bh) // 2, (ph.width - bw) // 2 + bw, (ph.height - bh) // 2 + bh))
    x0 = (W - bw) // 2; lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); neon_box(lay, [x0 - 8, y0 - 8, x0 + bw + 8, y0 + bh + 8], 40, CYAN)
    img.alpha_composite(lay)
    m = Image.new('L', (bw, bh), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, bw, bh], 34, fill=255)
    img.paste(ph, (x0, y0), m)
    if v.get('credit'): ImageDraw.Draw(img).text((x0 + 20, y0 + bh - 44), v['credit'], font=font(24, 'Medium'), fill=(230, 230, 230), stroke_width=2, stroke_fill=INK)
    return y0 + bh + 40


def v_comment(img, v, y0):
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    neon_box(lay, [70, y0, W - 70, y0 + 230], 40, YEL)
    d.ellipse([110, y0 + 50, 230, y0 + 170], fill=(120, 130, 150, 255))
    e = emoji('🙂', 90); lay.alpha_composite(e, (125, y0 + 65))
    d.text((265, y0 + 50), v.get('user', 'you'), font=font(40, 'Bold'), fill=(170, 185, 205))
    d.text((265, y0 + 100), v.get('text', 'TOOL'), font=font(84), fill=WHITE)
    h = emoji('❤️', 64); lay.alpha_composite(h, (W - 170, y0 + 80))
    y1 = y0 + 280
    neon_box(lay, [180, y1, W - 70, y1 + 170], 40, CYAN)
    d.text((225, y1 + 30), '@SecureWithVikash', font=font(36, 'Bold'), fill=CYAN)
    d.text((225, y1 + 82), v.get('reply', 'Sent you the link 🔗').replace(' 🔗', ''), font=font(48, 'ExtraBold'), fill=WHITE)
    img.alpha_composite(lay); return y1 + 200


VHEIGHT = {'icons': lambda v: math.ceil(len(v['items']) / 3) * 400, 'phone': lambda v: 760, 'card': lambda v: 520,
           'stat': lambda v: 420, 'steps': lambda v: len(v['items']) * 200, 'photo': lambda v: 560, 'comment': lambda v: 450}

VIS = {'comment': v_comment, 'icons': v_icons, 'phone': v_phone, 'card': v_card, 'stat': v_stat, 'steps': v_steps, 'photo': v_photo}


# ---------------------------------------------------------------- chrome + fox
def day_pill(img, day, series):
    d = ImageDraw.Draw(img); f = font(46); t = f'DAY {day:02d}' if isinstance(day, int) else str(day)
    tw = f.getlength(t); lay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(lay).rounded_rectangle([44, 70, 44 + tw + 60, 140], 22, fill=YEL + (255,))
    img.alpha_composite(glow(lay, 16, 1.0)); d.text((74, 76), t, font=f, fill=INK)
    if series:
        fs = font(36, 'ExtraBold Italic'); d.text((44 + tw + 90, 86), series.upper(), font=fs, fill=CYAN, stroke_width=3, stroke_fill=INK)
    fh = font(32, 'Bold'); h = '@SecureWithVikash'; d.text((W - 44 - fh.getlength(h), 90), h, font=fh, fill=(200, 215, 230))


def fox(img, pose, side='right', height=760):
    p = os.path.join(FOX, pose + '.png')
    if not os.path.exists(p): return
    fx = Image.open(p).convert('RGBA'); s = height / fx.height
    fx = fx.resize((int(fx.width * s), height), Image.LANCZOS)
    if side == 'left': fx = fx.transpose(Image.FLIP_LEFT_RIGHT)
    x = W - fx.width + int(fx.width * 0.12) if side == 'right' else -int(fx.width * 0.12)
    # rim glow behind the fox
    a = fx.getchannel('A'); rim = Image.new('RGBA', fx.size, CYAN + (0,)); rim.putalpha(a)
    pad = Image.new('RGBA', (fx.width + 120, fx.height + 120), (0, 0, 0, 0)); pad.alpha_composite(rim, (60, 60))
    img.alpha_composite(pad.filter(ImageFilter.GaussianBlur(30)), (x - 60, H - height - 60 + 60))
    img.alpha_composite(fx, (x, H - height))


def layers(scene, day, series):
    """(base RGBA without the fox, fox RGBA full-frame layer or None) - used by fox_reel.py to animate."""
    import zlib
    img = background(zlib.crc32(scene['id'].encode()) % 1000)
    day_pill(img, day, series)
    y = headline(img, scene['headline'], 200)
    if scene.get('banner'): y = banner(img, scene['banner'], y + 20)
    if scene.get('sub'): y = subline(img, scene['sub'], y + 10)
    v = scene.get('visual')
    if v:
        vh = VHEIGHT[v['type']](v); bottom = 1150 if scene.get('fox') else 1800
        VIS[v['type']](img, v, scene.get('visual_y') or int(max(y + 50, (y + 30 + bottom - vh) / 2)))
    fl = None
    if scene.get('fox'):
        fl = Image.new('RGBA', (W, H), (0, 0, 0, 0)); fox(fl, scene['fox'], scene.get('fox_side', 'right'), scene.get('fox_h', 730))
    return img, fl


def render(scene, day, series, out):
    img, fl = layers(scene, day, series)
    if fl: img.alpha_composite(fl)
    img.convert('RGB').save(out, quality=95)


if __name__ == '__main__':
    spec = json.load(open(sys.argv[1])); outdir = sys.argv[2]; os.makedirs(outdir, exist_ok=True)
    for sc in spec['scenes']:
        render(sc, spec.get('day', 1), spec.get('series', ''), os.path.join(outdir, sc['id'] + '.png'))
        print('wrote', sc['id'])
