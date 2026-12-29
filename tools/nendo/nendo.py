# 立体を つくる 道具「ねんど」（なかま・てき・ぬし・主人公）。
#   形 … 「ここから 面まで どれだけ はなれて いるか」の 式（距離の式）を 足したり 引いたり して つくる。つなぎ目は とけて なめらかに なる
#   色 … いちばん 近い 部品の 色＋上から ぬった 色。絵（テクスチャ）の 点ごとに 式で 計算するので、にじまない
#   骨 … 部品ごとに どの 骨に つくか を 書いて おくと、つなぎ目の まざりぐあいは 自動で 決まる
# 向き：x＝見る人の 右、y＝上、z＝手前（正面は +z）。足もとが y=0。
import math
import numpy as np
from scipy import ndimage as ndi
from scipy.spatial import ConvexHull
from skimage.measure import marching_cubes

F = np.float32


def A(v):
    return np.asarray(v, F)


def rgb(h):
    if not isinstance(h, str):
        return A(h)
    h = h.lstrip("#")
    return A([int(h[i : i + 2], 16) / 255 for i in (0, 2, 4)])


def mazeru(a, b, t):  # 2つの 色を まぜる
    return rgb(a) * (1 - t) + rgb(b) * t


def rot(x=0, y=0, z=0):  # 度。z（かたむき）→ x（うなずき）→ y（よこ向き）の 順に 回す。列＝回した あとの 軸
    x, y, z = (math.radians(v) for v in (x, y, z))
    X = np.array([[1, 0, 0], [0, math.cos(x), -math.sin(x)], [0, math.sin(x), math.cos(x)]])
    Y = np.array([[math.cos(y), 0, math.sin(y)], [0, 1, 0], [-math.sin(y), 0, math.cos(y)]])
    Z = np.array([[math.cos(z), -math.sin(z), 0], [math.sin(z), math.cos(z), 0], [0, 0, 1]])
    return (Y @ X @ Z).astype(F)


def muki(d, up=(0, 1, 0)):  # d を 手前（z）に する 軸
    d = np.asarray(d, float)
    d = d / np.linalg.norm(d)
    u = np.asarray(up, float)
    s = np.cross(u, d)
    if np.linalg.norm(s) < 1e-4:
        s = np.cross((1.0, 0, 0), d)
    s /= np.linalg.norm(s)
    return np.stack([s, np.cross(d, s), d], 1).astype(F)


def nagare(p, n, closed=False):  # 点を なめらかに つなぐ（Catmull-Rom）。点ごとの 太さなども 同じ やり方で のばせる
    p = np.asarray(p, float)
    p = p.reshape(len(p), -1)
    m = len(p)
    if m == 2 and not closed:
        t = np.linspace(0, 1, n)[:, None]
        return p[0] * (1 - t) + p[1] * t
    u = np.linspace(0, m if closed else m - 1, n, endpoint=not closed)
    i = np.minimum(u.astype(int), m - 1 if closed else m - 2)
    t = (u - i)[:, None]
    g = (lambda k: p[k % m]) if closed else (lambda k: p[np.clip(k, 0, m - 1)])
    a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2)
    if not closed:  # はしは まっすぐ のばす
        a = np.where((i == 0)[:, None], 2 * b - c, a)
        d = np.where((i + 2 > m - 1)[:, None], 2 * c - b, d)
    return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t**2 + (3 * b - a - 3 * c + d) * t**3)


# ---- 部品の 式 ----
def tama(at, r, ro=(0, 0, 0), R=None):  # 玉（だ円）
    at, r = A(at), A((r,) * 3 if np.isscalar(r) else r)
    R = rot(*ro) if R is None else A(R)

    def f(P):
        q = (P - at) @ R
        a = np.sqrt(((q / r) ** 2).sum(1))
        b = np.sqrt(((q / (r * r)) ** 2).sum(1))
        return np.where(a < 1e-5, -r.min(), a * (a - 1) / np.maximum(b, 1e-9))

    f.at, f.R, f.r, f.han = at, R, r, (at, float(r.max()))
    return f


def himo(pts, rad, n=20, side=None):
    # ひも：道に そって 太さの かわる 管。rad＝太さ、または（はば, 厚み）。side＝はばの 向き（点ごとでも 1つでも）
    pts = np.asarray(pts, float)
    rad = np.asarray(rad, float)
    C = nagare(pts, n).astype(F)
    W = np.maximum(nagare(rad, n), 1e-3).astype(F)
    S = None
    if W.shape[1] == 2:
        s = np.asarray(side if side is not None else (1, 0, 0), float)
        S = nagare(np.broadcast_to(s, (len(pts), 3)) if s.ndim == 1 else s, n)
    L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))])
    L = L / max(L[-1], 1e-9)

    def both(P):
        best = np.full(len(P), 1e9, F)
        at = np.zeros(len(P), F)
        for i in range(n - 1):
            a, d = C[i], C[i + 1] - C[i]
            dd = float(d @ d)
            if dd < 1e-12:
                continue
            v = P - a
            t = np.clip((v @ d) / dd, 0, 1)
            v = v - t[:, None] * d
            if S is None:
                e = np.sqrt((v * v).sum(1)) - (W[i, 0] * (1 - t) + W[i + 1, 0] * t)
            else:
                T = d / math.sqrt(dd)
                s = S[i] - (S[i] @ T) * T
                s = (s / np.linalg.norm(s)).astype(F)
                m = np.cross(T, s).astype(F)
                w = W[i, 0] * (1 - t) + W[i + 1, 0] * t
                h = W[i, 1] * (1 - t) + W[i + 1, 1] * t
                x, y, z = v @ s, v @ m, v @ T
                lo = np.minimum(w, h)
                k0 = np.sqrt((x / w) ** 2 + (y / h) ** 2 + (z / lo) ** 2)
                k1 = np.sqrt((x / w**2) ** 2 + (y / h**2) ** 2 + (z / lo**2) ** 2)
                e = np.where(k0 < 1e-5, -lo, k0 * (k0 - 1) / np.maximum(k1, 1e-9))
            hit = e < best
            best = np.where(hit, e, best)
            at = np.where(hit, L[i] * (1 - t) + L[i + 1] * t, at)
        return best, at

    def tt(P):  # 道のりを なめらかに（ふしごとの 段が 出ない。もようを ぬる とき 用）
        t = both(P)[1]
        G = nagare(pts, 400).astype(F)
        g = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(G, axis=0), axis=1))]).astype(F)
        D = np.gradient(G, g, axis=0)
        u = t * g[-1]
        at_ = lambda M, u: np.stack([np.interp(u, g, M[:, j]) for j in range(3)], 1).astype(F)
        for _ in range(4):
            u = np.clip(u + np.clip(((P - at_(G, u)) * at_(D, u)).sum(1), -0.05, 0.05) * 0.8, 0, g[-1])
        return (u / g[-1]).astype(F)

    f = lambda P: both(P)[0]
    f.t = lambda P: both(P)[1]
    f.tt = tt
    f.C = C
    c = (C.min(0) + C.max(0)) / 2
    f.han = (c, float(np.linalg.norm(C - c, axis=1).max() + W.max()))
    return f


def kata2(q, V):  # 平面の 多角形までの 距離（中は マイナス）
    d = np.full(len(q), 1e9, F)
    s = np.ones(len(q), F)
    for i in range(len(V)):
        a, b = V[i], V[i - 1]
        e = b - a
        w = q - a
        t = np.clip((w @ e) / max(float(e @ e), 1e-12), 0, 1)
        u = w - t[:, None] * e
        d = np.minimum(d, (u * u).sum(1))
        c1, c2, c3 = q[:, 1] >= a[1], q[:, 1] < b[1], e[0] * w[:, 1] > e[1] * w[:, 0]
        s = np.where((c1 & c2 & c3) | (~c1 & ~c2 & ~c3), -s, s)
    return s * np.sqrt(d)


def ita(pts, at=(0, 0, 0), ro=(0, 0, 0), t=0.06, r=0.02, bend=None, R=None, n=0):
    # 板：正面から 見た 形（x,y）に 厚み t。r＝角の 丸み。bend(x,y)＝そり（z の ずれ）。n＞0 なら 形を なめらかに
    V = nagare(pts, n, True).astype(F) if n else A(pts)
    at, R = A(at), rot(*ro) if R is None else A(R)

    def f(P):
        q = (P - at) @ R
        d = kata2(q[:, :2], V) + r
        z = q[:, 2] - (bend(q[:, 0], q[:, 1]) if bend else 0)
        h = np.abs(z) - t / 2 + r
        return np.minimum(np.maximum(d, h), 0) + np.sqrt(np.maximum(d, 0) ** 2 + np.maximum(h, 0) ** 2) - r

    f.at, f.R = at, R
    if not bend:
        f.han = (at, float(np.linalg.norm(V, axis=1).max() + t))
    return f


def hako(at, size, ro=(0, 0, 0), r=0.03, R=None):  # 箱
    at, h, R = A(at), A(size) / 2, rot(*ro) if R is None else A(R)

    def f(P):
        q = np.abs((P - at) @ R) - h + r
        return np.minimum(q.max(1), 0) + np.sqrt((np.maximum(q, 0) ** 2).sum(1)) - r

    f.at, f.R, f.han = at, R, (at, float(np.linalg.norm(h)))
    return f


def tsutsu(at, r1, r2, h, ro=(0, 0, 0), r=0.02, R=None):  # 筒（下 r1・上 r2・高さ h。軸は y）
    at, R = A(at), rot(*ro) if R is None else A(R)

    def f(P):
        q = (P - at) @ R
        t = np.clip(q[:, 1] / h + 0.5, 0, 1)
        k = (r1 - r2) / h
        d = (np.sqrt(q[:, 0] ** 2 + q[:, 2] ** 2) - (r1 + (r2 - r1) * t)) / math.sqrt(1 + k * k) + r
        y = np.abs(q[:, 1]) - h / 2 + r
        return np.minimum(np.maximum(d, y), 0) + np.sqrt(np.maximum(d, 0) ** 2 + np.maximum(y, 0) ** 2) - r

    f.at, f.R, f.han = at, R, (at, math.hypot(max(r1, r2), h / 2))
    return f


def wa(at, R0, r, ro=(0, 0, 0), R=None, tate=1.0):  # わ（ドーナツ。穴の 向きが y）。tate＝断面の たての ばい率
    at, R = A(at), rot(*ro) if R is None else A(R)

    def f(P):
        q = (P - at) @ R
        x = np.sqrt(q[:, 0] ** 2 + q[:, 2] ** 2) - R0
        y = q[:, 1] / tate
        return (np.sqrt(x * x + y * y) - r) * min(1, tate)

    f.han = (at, R0 + r * max(1, tate))
    return f


# ---- 式の 足し算・引き算 ----
def smin(a, b, k):
    if k <= 0:
        return np.minimum(a, b)
    h = np.maximum(k - np.abs(a - b), 0) / k
    return np.minimum(a, b) - h * h * h * k / 6


def smax(a, b, k):
    return -smin(-a, -b, k)


def chikaku(f, P, lim):
    # f(P)。ただし lim より 遠いと わかって いる 点は、かこみの 玉までの 距離で すませる
    han = getattr(f, "han", None)
    if han is None:
        return f(P)
    v = P - A(han[0])
    lb = np.sqrt((v * v).sum(1)) - F(han[1])
    on = lb < lim
    k = int(on.sum())
    if k == len(P):
        return f(P)
    out = np.maximum(lb, 1e-3)
    if k:
        out[on] = f(P[on])
    return out


def awase(*fs, k=0.03):  # いくつかの 式を とかして 1つに
    def f(P):
        d = fs[0](P)
        for g in fs[1:]:
            d = smin(d, g(P), k)
        return d

    return f


def kasanari(a, b, k=0.01):  # 重なった 所だけ
    return lambda P: smax(a(P), b(P), k)


def nozoku(a, b, k=0.01):  # a から b を けずる
    return lambda P: smax(a(P), -b(P), k)


def kawa(f, off, t, r=None):  # 皮：f の 面から off だけ 外に ある、厚み t の うすい 皮（布・ぼうし・ベルト）
    return lambda P: np.abs(f(P) - off) - t / 2


def ue(y, n=(0, 1, 0)):  # 平らな 面：n の 向きに y より 手前（下）が 中
    n = A(n) / np.linalg.norm(n)
    return lambda P: P @ n - y


def kagami(f):  # 左右 りょうほうに（x を 折りかえす）
    return lambda P: f(np.stack([np.abs(P[:, 0]), P[:, 1], P[:, 2]], 1))


# ---- ざらざら（毛なみの むら）。くり返しの ある でたらめな 3Dの もよう ----
_rs = np.random.RandomState(7)
_N = ndi.gaussian_filter(_rs.rand(48, 48, 48), 0.8, mode="wrap").astype(F)
_N = (_N - _N.mean()) / _N.std()


def mura(P, f=9.0, seed=0):
    q = (P * F(f) + F(seed * 7.31)).T % 48
    return ndi.map_coordinates(_N, q, order=1, mode="grid-wrap")


class Kata:
    """1つながりの 形。いくつか 合わせて 1ぴきに する。"""

    def __init__(s, name, vox=0.014, tris=2000, uv=1.0, ke=0.0, kage=1.0, grow=1.0):
        s.name, s.vox, s.tris, s.uv, s.ke, s.kage, s.grow = name, vox, tris, uv, ke, kage, grow
        s.q, s.pt, s.bp, s.post = [], [], [], []
        s.tsuite = None  # ほかの 形の 骨に ついて 動く（服・ベルト）
        s.utsusu = True  # ほかの 形に 影を 焼きつける。よく 動く うでは False（はなした とき、影だけ のこる）
        s.deg = 52  # これより とがった 所は、角を 立てる

    def tasu(s, f, c, hone, k=0.06, soft=0.02):  # 足す。k＝つなぎ目の とけぐあい、soft＝となりの 部品との 色の まざりはば
        s.q.append({"op": "+", "f": f, "c": c if callable(c) else rgb(c), "b": hone, "k": k, "soft": soft})
        return s

    def hiku(s, f, k=0.02):  # けずる
        s.q.append({"op": "-", "f": f, "k": k})
        return s

    def nokosu(s, f, k=0.01):  # f の 中だけ 残す
        s.q.append({"op": "&", "f": f, "k": k})
        return s

    def nuru(s, f, c, soft=0.012, a=1.0, omote=None):  # 色だけ ぬる。f＜0 の 所。omote＝この 向きの 面だけ（うすい 耳の うらに ぬらない）
        s.pt.append((f, c if callable(c) else rgb(c), soft, a, omote))
        return s

    def deko(s, g):  # でこぼこ：g(P) を 距離に 足す（マイナスで ふくらむ）
        s.bp.append(g)
        return s

    def dist(s, P):
        d = None
        for q in s.q:
            if d is None:
                d = q["f"](P)
                continue
            if q["op"] == "+":
                d = smin(d, chikaku(q["f"], P, d + q["k"] + 1e-3), q["k"])
                continue
            e = q["f"](P)
            if q["op"] == "-":
                d = smax(d, -e, q["k"])
            else:
                d = smax(d, e, q["k"])
        for g in s.bp:
            d = d + g(P)
        return d

    def grad(s, P, e=0.004):
        g = np.stack([s.dist(P + A(v)) - s.dist(P - A(v)) for v in ((e, 0, 0), (0, e, 0), (0, 0, e))], 1)
        l = np.sqrt((g * g).sum(1, keepdims=True))
        return g / np.maximum(l, 1e-9), l[:, 0] / (2 * e)

    def tsuku(s, P, times=2):  # 点を 面の 上に のせる
        for _ in range(times):
            n, l = s.grad(P)
            P = P - n * (np.clip(s.dist(P) / np.maximum(l, 0.3), -0.05, 0.05))[:, None]
        return P

    def color(s, P, N):
        on = [q for q in s.q if q["op"] == "+"]
        D, run = [], None
        for q in on:
            e = q["f"](P) if run is None else chikaku(q["f"], P, run + 9 * q["soft"])
            run = e if run is None else np.minimum(run, e)
            D.append(e)
        D = np.stack(D, 1)
        lo = D.min(1, keepdims=True)
        w = np.exp(-(D - lo) / A([q["soft"] for q in on]))
        w /= w.sum(1, keepdims=True)
        col = np.zeros((len(P), 3), F)
        for i, q in enumerate(on):
            c = q["c"](P, N) if callable(q["c"]) else q["c"]
            col += w[:, i : i + 1] * c
        for f, c, soft, a, omote in s.pt:
            t = np.clip(0.5 - f(P) / (2 * soft), 0, 1)
            if omote is not None:
                t = t * np.clip((N @ A(omote)) * 6 + 0.5, 0, 1)
            t = (t * t * (3 - 2 * t) * a)[:, None]
            col = col * (1 - t) + (c(P, N) if callable(c) else c) * t
        if s.ke:  # 毛なみ：たてに 長い むら
            v = mura(P * A((1, 0.3, 1)), 20) * 0.6 + mura(P * A((1, 0.35, 1)), 43, 3) * 0.4
            col = col * (1 + s.ke * v)[:, None]
        return np.clip(col, 0, 1)

    def omosa(s, P, soft):  # 骨ごとの 重み
        if s.tsuite is not None:
            return s.tsuite.omosa(P, soft)
        out = {}
        on = [q for q in s.q if q["op"] == "+"]
        D = np.stack([q["f"](P) for q in on], 1)
        w = np.exp(-np.clip((D - D.min(1, keepdims=True)) / soft, 0, 60))
        w /= w.sum(1, keepdims=True)
        for i, q in enumerate(on):
            b = q["b"]
            if isinstance(b, str):
                out[b] = out.get(b, 0) + w[:, i]
                continue
            # ならびの 骨（しっぽ など）：根もとからの 道のりで 分ける
            t = q["f"].t(P) * (len(b) - 1) if len(b) > 1 else np.zeros(len(P))
            for j, name in enumerate(b):
                h = np.clip(1 - np.abs(t - j), 0, 1)
                out[name] = out.get(name, 0) + w[:, i] * h
        return out

    def hada(s, o, d, far=3.0):  # 点 o から d の 向きに 進んで、はじめに 当たる 面の 点と 向き（目や はなを のせる ため）
        o, d = np.asarray(o, float), np.asarray(d, float)
        d = d / np.linalg.norm(d)
        t = np.arange(0, far, 0.004)
        v = s.dist((o + t[:, None] * d).astype(F))
        hit = np.where((v[:-1] > 0) & (v[1:] <= 0))[0]
        if not len(hit):
            raise ValueError(f"{s.name}: {o} から {d} の 向きに 面が ない")
        i = hit[0]
        p = o + d * (t[i] + 0.004 * v[i] / (v[i] - v[i + 1]))
        n, _ = s.grad(A([p]))
        return p, n[0].astype(float)

    def amime(s, vox=None):  # 式 → こまかい 網目。面の 近くの 区切りだけ 計算する
        h = vox or s.vox
        B = 8
        lo, hi = A((-2.4, -0.4, -2.4)), A((2.4, 3.2, 2.4))
        n = np.ceil((hi - lo) / (h * B)).astype(int)
        g = np.stack(np.meshgrid(*[np.arange(m) for m in n], indexing="ij"), -1).reshape(-1, 3)
        c = lo + (g + 0.5) * h * B
        dc = s.dist(c.astype(F))
        near = np.abs(dc) < h * B * 1.75
        vol = np.repeat(np.repeat(np.repeat(np.sign(dc).reshape(n) * h * B, B, 0), B, 1), B, 2).astype(F)
        k = np.stack(np.meshgrid(*[np.arange(B)] * 3, indexing="ij"), -1).reshape(-1, 3)
        gi = g[near]
        for s0 in range(0, len(gi), 1500):
            gg = (gi[s0 : s0 + 1500, None] * B + k[None]).reshape(-1, 3)
            vol[gg[:, 0], gg[:, 1], gg[:, 2]] = s.dist((lo + gg * h).astype(F))
        ix = np.where(near.reshape(n))
        a = [max(0, i.min() * B - 1) for i in ix]
        b = [(i.max() + 1) * B + 1 for i in ix]
        v, f, _, _ = marching_cubes(vol[a[0] : b[0], a[1] : b[1], a[2] : b[2]], 0.0)
        v = lo + (v + a) * h
        v = v.astype(F)
        # 面の おもてを 外に そろえる
        i = np.linspace(0, len(f) - 1, 200).astype(int)
        e = np.cross(v[f[i, 1]] - v[f[i, 0]], v[f[i, 2]] - v[f[i, 0]])
        n, _ = s.grad(v[f[i]].mean(1).astype(F))
        if ((e * n).sum(1) > 0).mean() < 0.5:
            f = f[:, ::-1]
        return v, f.astype(np.int32)


class Kesshou(Kata):
    """水しょう：点の 集まりを つつむ、かどの 立った 立体 1つ。面は 平らな まま のこす。
    c(P, N, e, m, e2) … e＝ふちまでの 近さ、m＝面の 番号、e2＝2ばん目に 近い ふちまで（かどで 小さく なる）"""

    def __init__(s, name, pts, c, hone, uv=1.0, kage=0.35):
        super().__init__(name, uv=uv, kage=kage)
        h = ConvexHull(np.asarray(pts, float))
        eq = h.equations
        nn, no = [], np.zeros(len(eq), int)
        for i, q in enumerate(eq):  # 同じ 平面の 三角は 1つの 面に まとめる
            for j, r in enumerate(nn):
                if q[:3] @ r[:3] > 0.9995 and abs(q[3] - r[3]) < 2e-3:
                    no[i] = j
                    break
            else:
                no[i] = len(nn)
                nn.append(q)
        s.eq = A(nn)
        s.v = A(h.points)
        f = h.simplices.astype(np.int32)
        e = np.cross(s.v[f[:, 1]] - s.v[f[:, 0]], s.v[f[:, 2]] - s.v[f[:, 0]])
        f[(e * eq[:, :3]).sum(1) < 0] = f[(e * eq[:, :3]).sum(1) < 0][:, ::-1]
        use = np.unique(f)
        s.f = np.searchsorted(use, f).astype(np.int32)
        s.v = s.v[use]
        s.c, s.hone, s.deg, s.tris = c, hone, 6, len(f)

    def men(s, P):
        return P @ s.eq[:, :3].T + s.eq[:, 3]

    def dist(s, P):
        return s.men(P).max(1)

    def grad(s, P, e=0):
        return s.eq[s.men(P).argmax(1), :3], np.ones(len(P), F)

    def tsuku(s, P, times=1):
        return P

    def color(s, P, N):
        d = s.men(P)
        m = d.argmax(1)
        n = s.eq[m, :3]
        k = n @ s.eq[:, :3].T
        far = -d / np.sqrt(np.maximum(1 - k * k, 1e-4))
        far[k > 0.9995] = 9
        far.sort(1)
        c = s.c(P, n, far[:, 0], m, far[:, 1])
        for f, c2, soft, a, _ in s.pt:
            t = np.clip(0.5 - f(P) / (2 * soft), 0, 1)
            t = (t * t * (3 - 2 * t) * a)[:, None]
            c = c * (1 - t) + (c2(P, N) if callable(c2) else c2) * t
        return np.clip(c, 0, 1)

    def omosa(s, P, soft):
        return {s.hone: np.ones(len(P), F)}

    def hada(s, o, d, far=6.0):
        o, d = np.asarray(o, float), np.asarray(d, float) / np.linalg.norm(d)
        a, b = s.eq[:, :3] @ d, -(s.eq[:, :3] @ o + s.eq[:, 3])
        t = max(b[i] / a[i] for i in range(len(a)) if a[i] < -1e-9)
        p = o + d * t
        return p, s.eq[int(s.men(A([p])).argmax()), :3].astype(float)

    def amime(s, vox=None):
        return s.v, s.f
