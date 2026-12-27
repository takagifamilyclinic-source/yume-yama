"""書き順の データ（data/kanji/kaki-g1.js 〜 g6.js）を KanjiVG から 作る。
使い方: python3 -I tools/mk_kaki.py <kanjivg-YYYYMMDD.xml.gz>
もとの ファイル: https://github.com/KanjiVG/kanjivg/releases （CC BY-SA 3.0・公開しない docs/moto/ に 置く）
座標は 109×109 の ますを 10倍した 整数。1画 = "x,y" ＋ 曲線（6つずつの 差）。画と 画の あいだは "|"。"""
import gzip, io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEAD = """// 書き順の 線（{g}年の 漢字 {n}字）。tools/mk_kaki.py が 作る（手で 直さない）。
// This file is derived from KanjiVG <https://kanjivg.tagaini.net>, Copyright (C) 2009-2026 Ulrich Apel and contributors,
// and is licensed under CC BY-SA 3.0 <https://creativecommons.org/licenses/by-sa/3.0/>.
// 変えた ところ: 使う 漢字だけを 選び、座標を 10倍の 整数に した。
export const KAKI_G{g} = {{
"""


def cubics(d):
    """SVG の d を [(x0,y0,x1,y1,x2,y2,x3,y3), …] に する"""
    tok = re.findall(r"[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?", d)
    out, i, cmd = [], 0, ""
    x = y = 0.0
    last = None  # 1つ前の 曲線の 2つめの 手（S・s 用）
    while i < len(tok):
        if re.fullmatch(r"[a-zA-Z]", tok[i]):
            cmd = tok[i]
            i += 1
        n = {"M": 2, "L": 2, "H": 1, "V": 1, "C": 6, "S": 4}.get(cmd.upper())
        if n is None:
            raise ValueError("知らない 命令 %s in %s" % (cmd, d))
        v = [float(t) for t in tok[i : i + n]]
        if len(v) != n:
            raise ValueError("数が 足りない " + d)
        i += n
        rel = cmd.islower()
        c = cmd.upper()
        if c == "H":
            p = [(v[0] + (x if rel else 0), y)]
        elif c == "V":
            p = [(x, v[0] + (y if rel else 0))]
        else:
            p = [(v[k] + (x if rel else 0), v[k + 1] + (y if rel else 0)) for k in range(0, n, 2)]
        if c == "M":
            if out:
                raise ValueError("1画の 中に M が 2つ " + d)
            x, y = p[0]
            last, cmd = None, ("l" if rel else "L")
            continue
        if c in "LHV":
            q = ((x * 2 + p[0][0]) / 3, (y * 2 + p[0][1]) / 3, (x + p[0][0] * 2) / 3, (y + p[0][1] * 2) / 3, *p[0])
            last = None
        else:
            if c == "S":
                p = [(2 * x - last[0], 2 * y - last[1]) if last else (x, y)] + p
            q = (*p[0], *p[1], *p[2])
            last = p[1]
        out.append((x, y, *q))
        x, y = q[4], q[5]
    return out


def pack(d):
    segs = cubics(d)
    px, py = round(segs[0][0] * 10), round(segs[0][1] * 10)
    s = "%d,%dc" % (px, py)
    nums = []
    for g in segs:
        pts = [(round(g[k] * 10), round(g[k + 1] * 10)) for k in (2, 4, 6)]
        for a, b in pts:
            nums += [a - px, b - py]
        px, py = pts[-1]
    return s + ",".join(map(str, nums)).replace(",-", "-")


def main(src):
    xml = gzip.open(src, "rt", encoding="utf-8").read()
    book = {}
    for m in re.finditer(r'<kanji id="kvg:kanji_([0-9a-f]{5})">(.*?)</kanji>', xml, re.S):
        book[chr(int(m[1], 16))] = re.findall(r'<path [^>]*?\bd="([^"]+)"', m[2])
    bad = []
    for g in range(1, 7):
        js = io.open(os.path.join(ROOT, "data/kanji/g%d.js" % g), encoding="utf-8").read()
        rows = re.findall(r'"?kanji"?: ?"(.)",.*?"?strokes"?: ?(\d+)', js, re.S)
        out = io.open(os.path.join(ROOT, "data/kanji/kaki-g%d.js" % g), "w", encoding="utf-8", newline="\n")
        out.write(HEAD.format(g=g, n=len(rows)))
        for k, n in rows:
            if k not in book:
                bad.append("%s: 無い" % k)
                continue
            if len(book[k]) != int(n):
                bad.append("%s（%d年）: もとの表 %s画 / 書き順 %d画" % (k, g, n, len(book[k])))
            out.write('  "%s": "%s",\n' % (k, "|".join(pack(d) for d in book[k])))
        out.write("};\n")
        out.close()
        print(g, "年", len(rows), "字", os.path.getsize(out.name), "バイト")
    print("画数が ちがう", len(bad))
    print("\n".join(bad))


main(sys.argv[1])
