"""Geminiで作った元絵（.superpowers/art-raw/）を、アプリ用の画像（assets/）にする。
緑の背景は、外周からつながった緑っぽい画素だけを透明にする（白いふちが中の色を守る）。
使い方: python tools/make_art.py
"""
from collections import deque
from PIL import Image, ImageFilter

RAW = ".superpowers/art-raw/"
OUT = "assets/"


def greenish(p):
    r, g, b = p[:3]
    return g > 70 and g > r * 1.25 + 12 and g > b * 1.25 + 12


def key_out(im):
    im = im.convert("RGB")
    w, h = im.size
    px = im.load()
    mask = Image.new("L", (w, h), 255)
    mk = mask.load()
    q = deque()
    for x in range(w):
        q.append((x, 0)); q.append((x, h - 1))
    for y in range(h):
        q.append((0, y)); q.append((w - 1, y))
    while q:
        x, y = q.popleft()
        if x < 0 or y < 0 or x >= w or y >= h or mk[x, y] == 0:
            continue
        if not greenish(px[x, y]):
            continue
        mk[x, y] = 0
        q.extend(((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)))
    # ふちに残る緑のにじみを1画素けずって、なめらかにする
    mask = mask.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    out = im.convert("RGBA")
    out.putalpha(mask)
    return out


def near_key(p):
    r, g, b = p[:3]
    return g > 165 and r < 120 and b < 120 and g > max(r, b) + 85


def drop_pockets(im):
    px = im.load()
    hole = Image.new("L", im.size, 0)
    hk = hole.load()
    for y in range(im.height):
        for x in range(im.width):
            if px[x, y][3] > 0 and near_key(px[x, y]):
                hk[x, y] = 255
    hole = hole.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    a = im.getchannel("A")
    im.putalpha(Image.composite(Image.new("L", im.size, 0), a, hole))
    return im


def trim(im, pad=6):
    bb = im.getchannel("A").point(lambda a: 255 if a > 40 else 0).getbbox()
    bb = (max(0, bb[0] - pad), max(0, bb[1] - pad), min(im.width, bb[2] + pad), min(im.height, bb[3] + pad))
    return im.crop(bb)


def fit_h(im, hgt):
    return im.resize((round(im.width * hgt / im.height), hgt), Image.LANCZOS)


for pid in ("p1", "p2"):
    for n in (1, 2, 3, 4):
        im = fit_h(trim(drop_pockets(key_out(Image.open(f"{RAW}hero-{pid}-{n}.jpg")))), 560)
        im.save(f"{OUT}hero-{pid}-{n}.webp", quality=88, method=6)
        print("hero", pid, n, im.size)

def white_rim(im, px):
    """白いふちが細い絵に、外側へ px だけ白を足す（ほかの敵の絵と太さをそろえる）。"""
    big = Image.new("RGBA", (im.width + px * 2, im.height + px * 2), (0, 0, 0, 0))
    big.paste(im, (px, px))
    a = big.getchannel("A").filter(ImageFilter.MaxFilter(px * 2 + 1)).filter(ImageFilter.GaussianBlur(1))
    out = Image.new("RGBA", big.size, (255, 255, 255, 0))
    out.putalpha(a)
    return Image.alpha_composite(out, big)


def split_sheet(file, names, hgt, pockets=True, prefix="", rim=0):
    """横1列に並んだ絵を、左から順に names の名前で書き出す。"""
    sheet = key_out(Image.open(RAW + file))
    if pockets:
        sheet = drop_pockets(sheet)
    alpha = sheet.getchannel("A").point(lambda a: 255 if a > 40 else 0)
    cols = [alpha.crop((x, 0, x + 1, sheet.height)).getbbox() is not None for x in range(sheet.width)]
    runs, start = [], None
    for x, on in enumerate(cols + [False]):
        if on and start is None:
            start = x
        elif not on and start is not None:
            if x - start > 40:
                runs.append((start, x))
            start = None
    # くっついて1つに見えたものは、いちばん幅の広いかたまりを、中ほどのいちばん細い所で切る
    import numpy as np
    thick = (np.asarray(alpha) > 0).sum(axis=0)
    while len(runs) < len(names):
        i = max(range(len(runs)), key=lambda k: runs[k][1] - runs[k][0])
        a0, b0 = runs[i]
        q = (b0 - a0) // 4
        cut = a0 + q + int(np.argmin(thick[a0 + q:b0 - q]))
        runs[i:i + 1] = [(a0, cut), (cut, b0)]
        print("  くっつきを切った:", file, cut)
    assert len(runs) == len(names), (file, runs)
    for name, (a, b) in zip(names, runs):
        im = trim(sheet.crop((a, 0, b, sheet.height)))
        im = fit_h(white_rim(im, rim) if rim else im, hgt)
        im.save(f"{OUT}{prefix}{name}.webp", quality=90, method=6)
        print(file, name, im.size)


import os

SHEETS = [
    ("medals.jpg", ["medal-bronze", "medal-silver", "medal-gold", "medal-mastered"], 220, False),
    ("enemies-a.jpg", ["enemy-g1-math", "enemy-g1-kanji", "enemy-g2-math", "enemy-g2-kanji"], 300, True),
    ("enemies-b.jpg", ["enemy-g3-math", "enemy-g3-kanji", "enemy-g4-math", "enemy-g4-kanji"], 300, True),
    ("enemies-c.jpg", ["enemy-g5-math", "enemy-g5-kanji", "enemy-g6-math", "enemy-g6-kanji"], 300, True),
    ("enemies-d.jpg", ["enemy-g3-rika", "enemy-g4-rika", "enemy-g3-shakai", "enemy-g4-shakai"], 300, True, 9),
    ("bosses-a.jpg", ["boss-g1", "boss-g2", "boss-g3"], 360, True),
    ("bosses-b.jpg", ["boss-g4", "boss-g5", "boss-g6"], 360, True),
    ("nakama-a.jpg", ["nakama-1", "nakama-2", "nakama-3", "nakama-4"], 260, True),
    ("nakama-b.jpg", ["nakama-5", "nakama-6", "nakama-7", "nakama-8"], 260, True),
    ("items.jpg", ["chest-closed", "chest-open", "shard"], 240, True),
]
for file, names, hgt, pockets, *rim in SHEETS:
    if os.path.exists(RAW + file):
        split_sheet(file, names, hgt, pockets, rim=rim[0] if rim else 0)
    else:
        print("（まだ無い）", file)

Image.open(RAW + "bg-home.jpg").convert("RGB").save(OUT + "bg-home.webp", quality=80, method=6)
Image.open(RAW + "yama.jpg").convert("RGB").save(OUT + "bg-yama.webp", quality=82, method=6)
