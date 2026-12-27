#!/usr/bin/env python3
"""日本地図（47都道府県）の 形を 作る → data/chizu.js

もと：国土地理院「地球地図日本」第2.1版 行政界（docs/moto/gm-jpn-bnd_u_2_1.zip。gitには 入れない）
つかい方：python3 -I tools/mk_chizu.py <polbnda_jpn.shp と .dbf が ある フォルダ> <出力 data/chizu.js>

1. 市町村の 形を、県ごとに 1つに まとめる（同じ県の 中の 境目を 消す）
2. 県と 県の 境目は 1本の 線として 1回だけ かんたんに する（すき間が できない）
3. 小さい 島（25平方km より 小さい）は はぶく
4. 北を 上に、ランベルト正角円錐図法（標準緯線 33度・44度）で 平らに する。1目もり=0.5km
5. 奄美・沖縄は 別わく（同じ 大きさの まま、左上へ 動かす）
"""
import collections, heapq, json, math, struct, sys

SRC, OUT = sys.argv[1], sys.argv[2]
UNIT = 2.0        # 1km = 2目もり
TOL = 4.5         # 線を かんたんに する 強さ（はぶいて よい 三角形の 広さ。平方km）
MIN_AREA = 25.0   # これより 小さい 島は はぶく（平方km）
R = 6371.0


def read_dbf(path):
    b = open(path, "rb").read()
    n, hl, rl = struct.unpack("<xxxxIHH", b[:12])
    fields, i = [], 32
    while b[i] != 13:
        fields.append((b[i:i + 11].split(b"\0")[0].decode(), b[i + 16]))
        i += 32
    rows = []
    for r in range(n):
        o, d = hl + r * rl + 1, {}
        for name, ln in fields:
            d[name] = b[o:o + ln].decode("cp932", "replace").strip()
            o += ln
        rows.append(d)
    return rows


def read_shp(path):
    b = open(path, "rb").read()
    o, out = 100, []
    while o < len(b):
        ln = struct.unpack(">i", b[o + 4:o + 8])[0] * 2
        c = b[o + 8:o + 8 + ln]
        assert struct.unpack("<i", c[:4])[0] == 5
        parts, pts = struct.unpack("<ii", c[36:44])
        idx = list(struct.unpack(f"<{parts}i", c[44:44 + 4 * parts])) + [pts]
        base = 44 + 4 * parts
        xy = struct.unpack(f"<{pts * 2}d", c[base:base + 16 * pts])
        P = [(round(xy[2 * i], 7), round(xy[2 * i + 1], 7)) for i in range(pts)]
        out.append([P[idx[i]:idx[i + 1]] for i in range(parts)])
        o += 8 + ln
    return out


# ---- 図法 ----
rad = math.radians
P1, P2, P0, L0 = rad(33), rad(44), rad(38), rad(137.5)
_t = lambda p: math.tan(math.pi / 4 + p / 2)
_n = math.log(math.cos(P1) / math.cos(P2)) / math.log(_t(P2) / _t(P1))
_F = math.cos(P1) * _t(P1) ** _n / _n
_r0 = R * _F / _t(P0) ** _n


def proj(p):
    r = R * _F / _t(rad(p[1])) ** _n
    th = _n * (rad(p[0]) - L0)
    return (r * math.sin(th), -(_r0 - r * math.cos(th)))


def area(ring):
    return sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(ring, ring[1:])) / 2


# ---- 1. 県ごとに まとめる ----
rows, shapes = read_dbf(SRC + "/polbnda_jpn.dbf"), read_shp(SRC + "/polbnda_jpn.shp")
assert len(rows) == len(shapes)
edges = collections.defaultdict(collections.Counter)
names = {row["adm_code"][:2]: row["nam"] for row in rows if row["adm_code"][:2].isdigit()}
code_of = {n: c for c, n in names.items()}
assert len(names) == len(code_of) == 47
for row, rings in zip(rows, shapes):
    code = code_of[row["nam"]]  # 市町村が 決まって いない うめ立て地などは 番号が 無いので、県の 名前で 引く
    for ring in rings:
        assert ring[0] == ring[-1]
        for a, b in zip(ring, ring[1:]):
            if a == b:
                continue
            if edges[code][(b, a)] > 0:
                edges[code][(b, a)] -= 1
                if not edges[code][(b, a)]:
                    del edges[code][(b, a)]
            else:
                edges[code][(a, b)] += 1
assert len(edges) == 47, sorted(edges)
owner = collections.defaultdict(set)
for code, es in edges.items():
    for (a, b) in es:
        owner[frozenset((a, b))].add(code)
near = collections.defaultdict(list)
for e in owner:
    a, b = tuple(e)
    near[a].append(e)
    near[b].append(e)
node = {v for v, es in near.items() if len(es) != 2 or owner[es[0]] != owner[es[1]]}

# ---- 2. 輪に つなぎ、線（arc）に 分ける ----
def rings_of(es):
    nxt = collections.defaultdict(list)
    for (a, b), n in es.items():
        nxt[a] += [b] * n
    out = []
    while nxt:
        s = next(iter(nxt))
        ring, cur, prev = [s], s, None
        while True:
            opts = nxt[cur]
            if len(opts) > 1 and prev is not None:  # 同じ 点を 2回 通る 所は、いちばん 右へ 曲がる
                a0 = math.atan2(prev[1] - cur[1], prev[0] - cur[0])
                opts.sort(key=lambda q: (math.atan2(q[1] - cur[1], q[0] - cur[0]) - a0) % (2 * math.pi) or 9)
            to = opts.pop(0)
            if not opts:
                del nxt[cur]
            prev, cur = cur, to
            ring.append(cur)
            if cur == s:
                break
        out.append(ring)
    return out


def split(ring):
    """輪を node で 切る。node が 無ければ いちばん 小さい 点から 始める"""
    body = ring[:-1]
    at = [i for i, v in enumerate(body) if v in node]
    if not at:
        k = body.index(min(body))
        body = body[k:] + body[:k]
        return [body + [body[0]]]
    body = body[at[0]:] + body[:at[0]]
    cut = [i for i, v in enumerate(body) if v in node] + [len(body)]
    body = body + [body[0]]
    return [body[a:b + 1] for a, b in zip(cut, cut[1:])]


def thin(pts, small):
    """Visvalingam の 方法：前後の 点と 作る 三角形が 小さい 点から はぶく（とげが 残りにくい）。small=三角形の 広さ（平方km）"""
    n = len(pts)
    if n < 3:
        return pts
    pre, nxt, alive = list(range(-1, n - 1)), list(range(1, n + 1)), [True] * n
    tri = lambda i: abs((pts[pre[i]][0] - pts[i][0]) * (pts[nxt[i]][1] - pts[i][1]) - (pts[nxt[i]][0] - pts[i][0]) * (pts[pre[i]][1] - pts[i][1])) / 2
    now = [0.0] * n
    heap = []
    for i in range(1, n - 1):
        now[i] = tri(i)
        heapq.heappush(heap, (now[i], i))
    done = 0.0
    while heap:
        a, i = heapq.heappop(heap)
        if not alive[i] or a != now[i]:
            continue
        done = max(done, a)
        if done > small:
            break
        alive[i] = False
        l, r = pre[i], nxt[i]
        nxt[l], pre[r] = r, l
        for k in (l, r):
            if 0 < k < n - 1:
                now[k] = max(tri(k), done)
                heapq.heappush(heap, (now[k], k))
    return [p for p, ok in zip(pts, alive) if ok]


simple = {}
def arc_of(arc, tol):
    """どちらの 県から 見ても 同じ 線に なるように、向きを そろえてから かんたんに する"""
    flip = (arc[-1], arc[-2]) < (arc[0], arc[1])
    a = arc[::-1] if flip else arc
    key = (a[0], a[1], a[-1], len(a))
    if key not in simple:
        xy = [proj(p) for p in a]
        if a[0] == a[-1]:  # 島：いちばん 遠い 点と 2つに 分ける
            far = max(range(len(xy)), key=lambda i: math.dist(xy[0], xy[i]))
            out = thin(xy[:far + 1], tol) + thin(xy[far:], tol)[1:]
        else:
            out = thin(xy, tol)
        simple[key] = [(round(x * UNIT), round(y * UNIT)) for x, y in out]
    s = simple[key]
    return s[::-1] if flip else s


ken, minami, big, left_out = collections.defaultdict(list), collections.defaultdict(list), {}, []
touch, coast, total = collections.defaultdict(set), set(), collections.Counter()
for code in sorted(edges):
    for ring in rings_of(edges[code]):
        flat = [proj(p) for p in ring]
        a = area(flat)
        total[code] += a
        for u, v in zip(ring, ring[1:]):
            o = owner[frozenset((u, v))]
            touch[code] |= o - {code}
            if len(o) == 1:
                coast.add(code)
        if abs(a) < MIN_AREA:
            left_out.append((code, round(abs(a), 1)))
            continue
        lat = sum(p[1] for p in ring) / len(ring)
        lon = sum(p[0] for p in ring) / len(ring)
        if lat < 31 and lon > 138.5:  # 小笠原など、図の 外の 島
            left_out.append((code, round(abs(a), 1)))
            continue
        tol = min(TOL, abs(a) / 55)  # 小さい 島は こまかく
        pts = []
        for arc in split(ring):
            s = arc_of(arc, tol if len(split(ring)) == 1 else TOL)
            pts += s if not pts else s[1:]
        out = [pts[0]]
        for p in pts[1:]:
            if p != out[-1]:
                out.append(p)
        if len(out) < 4:
            left_out.append((code, round(abs(a), 1)))
            continue
        (minami if lat < 29.5 else ken)[code].append((a, out))

for code, n in sorted(names.items()):
    print(code, n, "面積", round(abs(total[code])), "輪", len(ken[code]), "+", len(minami[code]), "海" if code in coast else "海なし", "となり", len(touch[code]), " ".join(sorted(touch[code])))
print("はぶいた 島", len(left_out), "いちばん 大きい", sorted(left_out, key=lambda t: -t[1])[:6])

# ---- 5. 別わく（奄美・沖縄）を 左上へ ----
allp = [p for rs in ken.values() for _, r in rs for p in r]
X0, Y0 = min(p[0] for p in allp), min(p[1] for p in allp)
X1, Y1 = max(p[0] for p in allp), max(p[1] for p in allp)
sm = [p for rs in minami.values() for _, r in rs for p in r]
mx0, my0, mx1, my1 = min(p[0] for p in sm), min(p[1] for p in sm), max(p[0] for p in sm), max(p[1] for p in sm)
print("本体", X0, Y0, X1, Y1, "別わく", mx1 - mx0, my1 - my0)
M = 30


def path(rs, dx, dy):
    out = []
    for _, r in sorted(rs, key=lambda t: -abs(t[0])):
        q = [(x - dx, y - dy) for x, y in r]
        s = f"M{q[0][0]} {q[0][1]}l"
        d = [(b[0] - a[0], b[1] - a[1]) for a, b in zip(q, q[1:-1])]
        s += " ".join(f"{x} {y}" for x, y in d).replace(" -", "-") + "z"
        out.append(s)
    return "".join(out)


def middle(rs, dx, dy):
    """字を おく 所：いちばん 大きい 島の 中で、ふちから いちばん 遠い 点"""
    r = max(rs, key=lambda t: abs(t[0]))[1]
    xs, ys = [p[0] for p in r], [p[1] for p in r]
    best = (-1, None)
    seg = list(zip(r, r[1:]))
    N = 34
    for i in range(1, N):
        for j in range(1, N):
            x, y = min(xs) + (max(xs) - min(xs)) * i / N, min(ys) + (max(ys) - min(ys)) * j / N
            inside, d = False, 1e9
            for (ax, ay), (bx, by) in seg:
                if (ay > y) != (by > y) and x < (bx - ax) * (y - ay) / (by - ay) + ax:
                    inside = not inside
                L = (bx - ax) ** 2 + (by - ay) ** 2
                u = max(0, min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / L)) if L else 0
                d = min(d, math.hypot(x - ax - u * (bx - ax), y - ay - u * (by - ay)))
            if inside and d > best[0]:
                best = (d, (round(x - dx), round(y - dy)))
    return best[1] + (round(best[0]),)


dx, dy = X0 - M, Y0 - M

# ---- 小さい 日本（どこを 見て いるかの 案内図）：県の 境目を 消して、大きい 島だけを あらく ----
alle = collections.Counter()
for es in edges.values():
    for (a, b), n in es.items():
        if alle[(b, a)] > 0:
            alle[(b, a)] -= 1
        else:
            alle[(a, b)] += n
small = []
for ring in rings_of({e: n for e, n in alle.items() if n > 0}):
    xy = [proj(p) for p in ring]
    a = area(xy)
    if abs(a) < 450 or sum(p[1] for p in ring) / len(ring) < 29.5:
        continue
    far = max(range(len(xy)), key=lambda i: math.dist(xy[0], xy[i]))
    out = thin(xy[:far + 1], 90) + thin(xy[far:], 90)[1:]
    small.append((a, [(round(x * UNIT), round(y * UNIT)) for x, y in out]))
W, H = X1 - X0 + 2 * M, Y1 - Y0 + 2 * M
KEN = {c: path(ken[c], dx, dy) for c in sorted(names) if ken[c]}
MID = {c: middle(ken[c], dx, dy) for c in KEN}
MIN = {c: path(minami[c], mx0 - M, my0 - M) for c in sorted(minami) if minami[c]}
box = {}
for c in KEN:
    ps = [(x - dx, y - dy) for _, r in ken[c] for x, y in r]
    box[c] = [min(p[0] for p in ps), min(p[1] for p in ps), max(p[0] for p in ps), max(p[1] for p in ps)]
js = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":"))
rows_js = lambda d: "{\n" + "".join(f'  "{k}": {js(v)},\n' for k, v in d.items()) + "}"
open(OUT, "w", encoding="utf-8", newline="\n").write(
    f"""// 日本の 47都道府県の 形（tools/mk_chizu.py が 作る。手で 直さない）
// 出典：国土地理院「地球地図日本」第2.1版 行政界を 加工して 作成。25平方kmより 小さい 島は はぶいて ある。
// 番号は 都道府県コード。1目もり=0.5km。北が 上。
export const SIZE = [{W}, {H}];
export const KEN = {rows_js(KEN)};
// 日本ぜんたいの あらい 形（案内図）
export const ZENTAI = {js(path(small, dx, dy))};
// 奄美・沖縄（別わく。同じ 大きさ）
export const MINAMI_SIZE = [{mx1 - mx0 + 2 * M}, {my1 - my0 + 2 * M}];
export const MINAMI = {rows_js(MIN)};
// 字を おく 所 [x, y, ふちまで]
export const MID = {rows_js(MID)};
// はんい [左, 上, 右, 下]
export const BOX = {rows_js(box)};
// 海に 面して いない 県
export const UMINASHI = {js(sorted(set(names) - coast))};
"""
)
