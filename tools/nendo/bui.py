# みんなで 使う 部品（目・口の 線・スカーフ・かんむり・はっぱ・もよう など）
import numpy as np
from nendo import A, F, Kata, himo, kagami, mazeru, muki, rgb, rot, tama

WHITE = rgb("#ffffff")


def nami(x, a, b):  # a → b で 0 → 1（なめらか）
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def tate(lo, hi, c0, c1):  # 高さで 色が かわる。lo の 高さで c0、hi の 高さで c1
    c0, c1 = rgb(c0), rgb(c1)
    return lambda P, N: c0 + (c1 - c0) * nami(P[:, 1], lo, hi)[:, None]


def medama(name, kao, at, r, muke=(0, 0, 1), hone=None, iro="#3a1d10", hikari="#a55a26", hitomi="#1c0f0a", shiro=None, fuchi="#1c0f0a", deru=0.55, tris=170, hosi=1.0, kuro=0.5, iris=(0.8, 0.86), teri=0.27, mabuta=None):
    """目：顔の 面に うめた 玉。色は 目の 中の 場所で きめる。
    r＝(よこ, たて)、muke＝向き、iro＝上の 色、hikari＝下の 明るい 色、shiro＝白目の 色（ある とき）、deru＝とび出しぐあい、kuro＝ひとみの 大きさ、
    iris＝白目の ある 目の、色の ある 所の 大きさ、teri＝光の 点の 大きさ、
    mabuta＝(高さ, かたむき, 色, 線の 色)：ねむそうな 目の 上まぶた。かたむき＋で 外が 下がる"""
    p, n = kao.hada((at[0], at[1], 3), (0, 0, -1), 6)
    d = np.asarray(muke, float)
    d = d / np.linalg.norm(d) * 0.55 + n * 0.45
    R = muki(d)
    w, h = r
    k = Kata(name, vox=0.0075, tris=tris, uv=2.0, kage=0.0)
    f = tama(p - d / np.linalg.norm(d) * w * (1 - deru) * 0.55, (w, h, w * 0.62), R=R)

    def iro_(P, N):
        q = (P - A(p)) @ R
        u, v = q[:, 0] / w, q[:, 1] / h
        c = np.tile(rgb(iro), (len(P), 1))
        rr = np.sqrt(u * u + v * v)
        put = lambda c, t, x: c * (1 - t[:, None]) + rgb(x) * t[:, None]
        e = 0.05
        if shiro:  # 白目 → 色の ある 所
            c = put(np.tile(rgb(shiro), (len(P), 1)), 1 - nami(np.sqrt(((u - 0.02) / iris[0]) ** 2 + ((v + 0.02) / iris[1]) ** 2), 1 - e, 1 + e), iro)
        c = put(c, (1 - nami(np.sqrt((u / 0.72) ** 2 + ((v + 0.42) / 0.62) ** 2), 0.25, 1.0)) * 0.95, hikari)
        c = put(c, 1 - nami(np.sqrt((u / kuro) ** 2 + ((v - 0.08) / (kuro * 1.1)) ** 2), 1 - 0.22, 1 + 0.1), hitomi)
        c = put(c, nami(rr, 0.84, 0.95), fuchi)
        c = put(c, 1 - nami(np.sqrt(((u - 0.26) / teri) ** 2 + ((v - 0.36) / teri) ** 2), 0.85, 1.12), "#ffffff")
        c = put(c, (1 - nami(np.sqrt(((u + 0.3) / 0.13) ** 2 + ((v + 0.4) / 0.13) ** 2), 0.8, 1.2)) * 0.75 * hosi, "#ffffff")
        if mabuta:
            z = v - mabuta[0] + mabuta[1] * u * (1 if at[0] > 0 else -1)
            c = put(c, nami(z, 0.0, 0.05), mabuta[3])
            c = put(c, nami(z, 0.1, 0.17), mabuta[2])
        return c.astype(F)

    k.tasu(f, iro_, hone or name)
    k.at, k.R = p, R
    return k


def mikazuki(kao, at, r, c, a=0.6, d=(0, 0, -1), o=None, up=(0, 1, 0), hoso=0.45, soft=0.008):
    """羽や 毛の 先の しるし（下がわの 三日月）を 面に ぬる。at＝正面から 見た (x,y)"""
    o = np.array([at[0], at[1], 3.0]) if o is None else np.asarray(o, float)
    p, n = kao.hada(o, d, 6)
    R = muki(n, up)
    w, h = r

    def f(P):
        q = (P - A(p)) @ R
        x, y, z = q[:, 0], q[:, 1], q[:, 2]
        a_ = np.sqrt((x / w) ** 2 + (y / h) ** 2) - 1
        b_ = np.sqrt((x / (w * 1.02)) ** 2 + ((y - h * hoso) / h) ** 2) - 1
        return np.maximum(np.maximum(a_, -b_) * min(w, h), np.abs(z) - max(w, h))

    kao.nuru(f, c, soft, a)


def sen(kao, pts, r, c, a=1.0, soft=0.005, back=False):
    """面に そって ひいた 線（口・まゆ・ぬい目）。pts＝正面から 見た (x,y) の ならび"""
    q = []
    for x, y in pts:
        p, _ = kao.hada((x, y, -3 if back else 3), (0, 0, 1 if back else -1), 6)
        q.append(p)
    kao.nuru(himo(q, [r] * len(q) if np.isscalar(r) else r, n=max(8, len(q) * 4)), c, soft, a)


def maru(kao, at, r, c, a=1.0, soft=0.01, o=None, d=(0, 0, -1), ro=0):
    """面に だ円を ぬる（ほっぺ・もよう）"""
    p, n = kao.hada((at[0], at[1], 3) if o is None else o, d, 6)
    R = muki(n) @ rot(0, 0, ro)
    r = (r, r) if np.isscalar(r) else r
    kao.nuru(tama(p, (r[0], r[1], max(r) * 0.9), R=R), c, soft, a)


def lr(f):  # 右（1）と 左（-1）
    return [f(s) for s in (1, -1)]


def na(s):  # 骨の 名前の おしり。見る人の 右が R
    return "R" if s > 0 else "L"


def kesaki(kao, o, d, muke, ln, r, c, hone, k=0.03, soft=0.02, saki=0.012):
    """毛先：面に 当たった 所から muke の 向きへ のびる とがり（ふわふわの りんかく）"""
    p, n = kao.hada(o, d, 6)
    m = np.asarray(muke, float)
    m = m / np.linalg.norm(m)
    a = p - n * r * 0.75
    kao.tasu(himo([a, p + m * ln * 0.45 + n * r * 0.1, p + m * ln], [r, r * 0.62, saki], 8), c, hone, k, soft)


def noseru(f, p, off=0.0, times=6):  # 点を 式 f の 面の 上に のせる（off だけ 外へ）。返り値＝点と 向き
    p = A(np.atleast_2d(p))
    e = 0.004
    for _ in range(times):
        g = np.stack([f(p + A(v)) - f(p - A(v)) for v in ((e, 0, 0), (0, e, 0), (0, 0, e))], 1)
        l = np.linalg.norm(g, axis=1, keepdims=True)
        g = g / np.maximum(l, 1e-9)
        p = p - g * np.clip((f(p) - off) / np.maximum(l[:, 0] / (2 * e), 0.3), -0.3, 0.3)[:, None]
    return p, g


def obi(f, pts, haba, atsu, n=28, off=None):
    """帯：だいたいの 道 pts を 面 f に そわせて、はば haba・厚み atsu の ベルトに する（式を 返す）"""
    from nendo import nagare

    q = nagare(pts, n)
    q, m = noseru(f, q, atsu * 0.35 if off is None else off)
    t = np.gradient(q, axis=0)
    s = np.cross(m, t)
    s /= np.linalg.norm(s, axis=1, keepdims=True)
    return himo(q, [(haba / 2, atsu / 2)] * n, n=n * 2, side=s)


def sukaafu(sita, kubi, c, c2, naka=(0, 0.27), y=(0.97, 1.12), tare=0.42, haba=1.05, katamuki=0.32, off=0.03, fuchi=None, siwa=(), musubi=1.1, ko=(0.1, 0.02), vox=0.0115, tris=1100, hone="karada"):
    """首に まいた 三角の 布。sita＝下の 体の 式、naka＝首の (x,z)、y＝布の 下の はしと 上の はし、tare＝前の たれ、
    fuchi＝上の ふちの 道（ぷっくり 丸める）、siwa＝しわ、musubi＝うしろの むすび目の 高さ。返り値＝(形, むすび目の 場所)"""
    from nendo import kasanari, kawa, smax

    n = Kata("nuno", vox=vox, tris=tris, kage=0.9)
    kw = kawa(sita, off, 0.04)

    def ryouiki(P):  # 首の まわりの どこまでが 布か（前ほど 下まで）
        x, z = P[:, 0] - naka[0], P[:, 2] - naka[1]
        a = np.arctan2(x, z)
        k = P[:, 1] + katamuki * z  # 前が さがった 首の かたむき
        shita = y[0] - tare * np.clip(1 - np.abs(a) / haba, 0, 1) - 0.03 * np.cos(a) - 0.1
        return np.maximum(shita - k, k - y[1])

    n.tasu(lambda P: smax(kw(P), ryouiki(P), 0.02), c, hone, 0, 0.01)
    if fuchi:
        n.tasu(kasanari(himo(fuchi, [0.045] * len(fuchi), 24), kawa(sita, off, 0.13), 0.02), mazeru(c, "#ffffff", 0.1), hone, 0.025, 0.012)
    for q in siwa:
        p = [n.hada((x, yy, 3), (0, 0, -1), 6)[0] for x, yy in q]
        n.nuru(himo(p, [0.014] + [0.009] * (len(p) - 2) + [0.003], 12), c2, 0.014, 0.65)
    z0 = n.hada((naka[0], musubi, -3), (0, 0, 1), 6)[0]
    n.tasu(tama(z0 + (0, 0.02, -0.03), (0.075, 0.07, 0.06)), mazeru(c, c2, 0.5), hone, 0.02, 0.01)
    for s, dy in ((1, ko[0]), (-1, ko[1])):
        n.tasu(himo([z0 + (s * 0.02, 0.02, -0.04), z0 + (s * 0.13, 0.02 + dy * 0.7, -0.12), z0 + (s * 0.24, 0.02 + dy * 1.3, -0.17)], [(0.032, 0.022), (0.08, 0.022), (0.012, 0.012)], 10, side=(-0.5 * s, 1, 0.2)), c, "nuno" + na(s), 0.02, 0.01)
    return n, z0


def gizagiza(P, a=0.03, f=26):  # 毛の さかい目の ぎざぎざ
    return a * np.abs(np.sin(np.arctan2(P[:, 0], P[:, 2] + 1e-6) * 3 + P[:, 2] * f * 0.6 + P[:, 0] * f)) - a / 2


# ---- てき・ぬし・主人公で 使う 部品 ----
def mazeiro(a, b, t):  # 点ごとの 色 a・b を 0〜1 の t で まぜる
    a, b = (np.broadcast_to(rgb(q) if isinstance(q, str) else q, (len(t), 3)) for q in (a, b))
    return (a + (b - a) * t[:, None]).astype(F)


def kinzoku(kurai, naka, akarui, teri="#fffbe6", hi=(-0.45, 0.72, 0.53), tsuya=0.9):
    """金ぞくの ぬり方：光の 来る 向きの 面ほど 明るく、きりっと てりを 入れる"""
    h = A(hi) / np.linalg.norm(hi)

    def c(P, N):
        t = N @ h
        q = mazeiro(kurai, naka, nami(t, -0.75, 0.25))
        q = mazeiro(q, akarui, nami(t, 0.3, 0.8))
        q = mazeiro(q, mazeru(naka, akarui, 0.5), (1 - nami(np.abs(t + 0.42), 0.02, 0.1)) * 0.55)  # はねかえりの 光
        return mazeiro(q, teri, nami(t, 0.9, 0.96) * tsuya)

    return c


KIN = kinzoku("#b06f16", "#eeb32a", "#ffe26a")


def mokume(usui, koi, muki_=(0, 1, 0), kazu=30, tsuyosa=0.55, seed=0):
    """木目：muki_ の 向きに 流れる すじ"""
    from nendo import mura

    d = A(muki_) / np.linalg.norm(muki_)

    def c(P, N):
        q = P - (P @ d)[:, None] * d
        w = mura(q + d * (P @ d)[:, None] * 0.12, 5, seed) * 0.8
        s = (q @ A((0.62, 0.41, 0.67))) * kazu + w * 2.2
        g = np.abs(s % 1 - 0.5) * 2
        t = nami(g, 0.72, 1.0) * tsuyosa + 0.16 * mura(q * 3 + d * (P @ d)[:, None] * 0.5, 9, seed + 1)
        return mazeiro(usui, koi, np.clip(t, 0, 1))

    return c


def happa(at, R, w, h, sori=0.12, t=0.022, iro=("#4f9d2f", "#8fd04a", "#3b7a26")):
    """はっぱ：根もと at から R の たて（y）へ のびる。返り値＝(式, 色)"""
    from nendo import ita

    R = A(R)
    at = A(at)
    y = np.array([0, 0.12, 0.34, 0.58, 0.82, 1.0])
    x = np.array([0.03, 0.36, 0.5, 0.4, 0.17, 0.0])
    pts = [(a * w, b * h) for a, b in zip(x, y)] + [(-a * w, b * h) for a, b in list(zip(x, y))[-2::-1]]
    f = ita(pts, at, R=R, t=t, r=t * 0.4, n=26, bend=lambda u, v: -sori * h * (v / h) ** 2 + 0.35 * np.abs(u) * (1 - v / h * 0.6))
    f.han = (at + R[:, 1] * h * 0.5, float(max(w, h) * 0.75 + abs(sori) * h))

    def c(P, N):
        q = (P - at) @ R
        u, v = q[:, 0] / (w * 0.5), q[:, 1] / h
        col = mazeiro(iro[0], iro[1], nami(v + 0.35 * np.abs(u), 0.05, 0.95))
        s = np.abs(((v - np.abs(u) * 0.34) * 5.5) % 1 - 0.5)
        col = mazeiro(col, iro[2], (1 - nami(s, 0.03, 0.09)) * 0.45)
        return mazeiro(col, mazeru(iro[2], iro[0], 0.3), 1 - nami(np.abs(q[:, 0]), 0.008, 0.02))

    return f, c


def haguruma(at, R, r, ha, kazu, t, ana=0.0, futosa=0.52, kaku=0.012):
    """はぐるま：軸は R の z。r＝谷の 半けい、ha＝歯の 高さ、kazu＝歯の 数"""
    from nendo import ita, nozoku, tsutsu

    p = []
    for i in range(kazu):
        a = 2 * np.pi * i / kazu
        w = np.pi / kazu
        for d, q in ((-futosa - 0.14, r), (-futosa + 0.1, r + ha), (futosa - 0.1, r + ha), (futosa + 0.14, r)):
            p.append((np.cos(a + d * w) * q, np.sin(a + d * w) * q))
    f = ita(p, at, R=R, t=t, r=kaku)
    f.han = (A(at), float(r + ha + t))
    if not ana:
        return f
    y2z = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]], F)  # 筒の 軸（y）を z へ
    g = nozoku(f, tsutsu(at, ana, ana, t * 3, R=A(R) @ y2z), 0.01)
    g.han = f.han
    return g


def kanmuri(name, at, r0, r1, h, kazu=7, ro=(0, 0, 0), atsu=0.034, tani=0.46, c=None, naka="#a45a14", hone="atama", tama_=None, houseki=None, tris=900, vox=0.0105, fuchi=0.03):
    """かんむり：at＝輪の 下の まん中、r0→r1＝下と 上の 半けい、h＝山の 高さ、tani＝谷の 高さ（0〜1）、
    tama_＝山の 先の 玉の 大きさ、houseki＝[(角度, 高さ, 大きさ, 色), …]"""
    at, R = A(at), rot(*ro)
    k = Kata(name, vox=vox, tris=tris, uv=1.15, kage=0.45)
    c = c or KIN
    step = 2 * np.pi / kazu
    slope = 1 / np.sqrt(1 + (h * (1 - tani) / (r1 * step / 2)) ** 2)

    def wa_(P):
        q = (P - at) @ R
        rr = np.sqrt(q[:, 0] ** 2 + q[:, 2] ** 2)
        a = np.arctan2(q[:, 0], q[:, 2])
        z = np.abs(((a / step + 0.5) % 1) - 0.5) * 2
        top = h * (tani + (1 - tani) * (1 - z))
        d = np.abs(rr - (r0 + (r1 - r0) * np.clip(q[:, 1] / h, 0, 1))) - atsu / 2
        return np.maximum(np.maximum(d, (q[:, 1] - top) * slope), -q[:, 1])

    wa_.han = (at + R[:, 1] * h / 2, float(max(r0, r1) + h))

    def iro_(P, N):
        q = (P - at) @ R
        soto = (N @ R)[:, 0] * q[:, 0] + (N @ R)[:, 2] * q[:, 2]
        col = c(P, N)
        return mazeiro(mazeiro(naka, col, np.full(len(P), 0.18)), col, nami(soto, -0.02, 0.03))  # 内がわは 暗く

    k.tasu(wa_, iro_, hone, 0, 0.004)
    if fuchi:
        from nendo import wa

        k.tasu(wa(at + R[:, 1] * fuchi, r0 + 0.004, fuchi, R=R, tate=0.9), c, hone, 0.006, 0.004)
    for i in range(kazu if tama_ else 0):
        a = step * i
        e = R @ A((np.sin(a) * r1, h * 0.985, np.cos(a) * r1))
        k.tasu(tama(at + e, tama_), c, hone, 0.01, 0.004)
    for a, y, r, col in houseki or []:
        a = np.radians(a)
        rr = r0 + (r1 - r0) * y
        n = np.array([np.sin(a), 0.0, np.cos(a)])
        p = at + R @ A(n * (rr + atsu * 0.35) + (0, h * y, 0))
        M = R @ muki(n)
        r = (r, r) if np.isscalar(r) else r
        k.tasu(tama(p, (r[0], r[1], min(r) * 0.6), R=M), houseki_iro(p, M, r, col), hone, 0.003, 0.003)
    return k


def houseki_iro(p, M, r, col):
    """ほう石：カットした 面の ように 明るさを 分ける"""
    p, M = A(p), A(M)

    def c(P, N):
        q = (P - p) @ M
        u, v = q[:, 0] / r[0], q[:, 1] / r[1]
        a = np.floor((np.arctan2(u, v) / np.pi + 1) * 4 + 0.5) % 8
        t = np.array([1.0, 0.75, 0.3, 0.05, 0.0, 0.2, 0.55, 0.9], F)[a.astype(int)]
        rr = np.sqrt(u * u + v * v)
        q = mazeiro(mazeru(col, "#101030", 0.35), mazeru(col, "#ffffff", 0.45), t)
        q = mazeiro(mazeru(col, "#ffffff", 0.25), q, nami(rr, 0.42, 0.5))
        return mazeiro(q, "#ffffff", (1 - nami(np.sqrt((u + 0.25) ** 2 + (v - 0.35) ** 2), 0.1, 0.22)) * 0.95)

    return c


def suishou(kurai, naka, akarui, sen_="#f4ffff", hi=(-0.5, 0.65, 0.57), hosoi=0.013, seed=0, takasa=None):
    """水しょうの ぬり方（Kesshou 用）：面ごとに 明るさを かえ、ふちに 光の 線を 入れる"""
    h = A(hi) / np.linalg.norm(hi)

    def c(P, N, e, m, e2):
        z = np.abs(np.sin(N @ A((12.9, 78.2, 37.7)) + seed)) * 0.6 - 0.07  # 面ごとの ちがい
        d = np.stack([np.sin(N @ A((3.1, 7.7, 5.3)) * 9 + seed + k) for k in (0, 2, 4)], 1)  # 面の 中でも、かたほうが 明るい
        t = np.clip(0.5 + 0.55 * (N @ h) + z - 0.22 + 0.16 * np.sin((P * d).sum(1) * 5), 0, 1)
        if takasa:
            t = np.clip(t + 0.3 * (nami(P[:, 1], *takasa) - 0.5), 0, 1)
        q = mazeiro(mazeiro(kurai, naka, nami(t, 0, 0.55)), akarui, nami(t, 0.55, 1))
        q = mazeiro(q, akarui, np.exp(-e / 0.07) * 0.35)
        kado = np.exp(-np.maximum(e2, 0) / 0.085)  # かどほど 光る
        return mazeiro(q, sen_, (1 - nami(e, hosoi * (0.1 + 0.3 * kado), hosoi * (0.75 + 0.7 * kado))) * (0.2 + 0.8 * kado))

    return c


def togari(at, R, w, h, d=None, kazu=6, ue=0.38, sita=0.3, kuzusi=0.0, seed=1):
    """水しょうの 柱の 点：上下が とがった 角柱。R の y が たて。w・d＝はば と おく行きの 半分、h＝高さの 半分"""
    d = d or w
    rs = np.random.RandomState(seed)
    p = [(0, h, 0), (0, -h, 0)]
    for i in range(kazu):
        a = 2 * np.pi * (i + 0.5) / kazu
        z = 1 + kuzusi * rs.uniform(-1, 1)
        p += [(np.sin(a) * w * z, h * (1 - ue * 2 * (1 + kuzusi * rs.uniform(-1, 1))), np.cos(a) * d * z), (np.sin(a) * w * z, -h * (1 - sita * 2), np.cos(a) * d * z)]
    return A(at) + A(p) @ A(R).T


def genseki(at, R, w, h, d=None, kazu=5, kuzusi=0.12, seed=1, futoi=-0.28):
    """かけらの 点：上が とがり、下の ほうが 太い、三角の 面の 多い 石。futoi＝いちばん 太い 高さ（-1〜1）"""
    d = d or w
    rs = np.random.RandomState(seed)
    p = [(0, h, 0)]
    for y, r, z in ((futoi + 0.55, 0.74, 0.5), (futoi, 1.0, 0.0), (-0.82, 0.52, 0.5)):
        for i in range(kazu):
            a = 2 * np.pi * (i + z) / kazu
            k = r * (1 + kuzusi * rs.uniform(-1, 1))
            p.append((np.sin(a) * w * k, h * (y + kuzusi * 0.6 * rs.uniform(-1, 1)), np.cos(a) * d * k))
    p.append((0, -h, 0))
    return A(at) + A(p) @ A(R).T


def uzu(kao, at, r, c, mawari=1.6, futosa=0.02, hori=0.02, dekiru=True, muki_=1, hajime=0.0, o=None, d=(0, 0, -1), a=0.75):
    """うずまき：面に そって ほって、線を ぬる（雲の もくもく）"""
    q, w = [], []
    n = int(12 * mawari) + 4
    for i in range(n):
        t = i / (n - 1)
        b = hajime + muki_ * t * mawari * 2 * np.pi
        k = r * (1 - 0.86 * t)
        x, y = at[0] + np.sin(b) * k, at[1] + np.cos(b) * k
        try:
            q.append(kao.hada((x, y, 3), (0, 0, -1), 6)[0] if o is None else kao.hada(np.asarray(o(x, y), float), d, 6)[0])
        except ValueError:
            continue
        w.append(futosa * (1.0 - 0.25 * t) * min(1, 0.25 + i / 4))
    f = himo(q, w, len(q) * 3)
    return f, c, hori, a


def hori(kata, u):  # uzu の 返り値を、みぞ と 色に する（hada を つかい おわった あとで よぶ）
    f, c, fukasa, a = u
    kata.deko(lambda P: np.maximum(0, fukasa * (1 - np.clip(f(P) / 0.03 + 0.6, 0, 1) ** 2)) if fukasa else 0)
    kata.nuru(f, c, 0.014, a)


def hosi_kata(r, naka=0.46):  # 星の 形（平面の 点）
    return A([(np.sin(i * np.pi / 5) * (r if i % 2 == 0 else r * naka), np.cos(i * np.pi / 5) * (r if i % 2 == 0 else r * naka)) for i in range(10)])


def hoshi(kao, o, d, r, c="#ffd94a", ro=0, soft=0.006, fuka=None):
    """星の しるしを 面に ぬる。o から d の 向きに 見て 当たった 所へ"""
    from nendo import kata2

    p, n = kao.hada(o, d, 6)
    R = muki(n) @ rot(0, 0, ro)
    V = hosi_kata(r)

    def f(P):
        q = (P - A(p)) @ R
        return np.maximum(kata2(q[:, :2], V) - r * 0.06, np.abs(q[:, 2]) - (fuka or r * 1.2))

    kao.nuru(f, c, soft)


def uroko_moyou(u, v, haba, takasa):
    """かさなった うろこ：平面の 場所 (u,v) → (ふちの 線の こさ 0〜1, うろこの 中の 上下 0〜1, うろこの 番号)"""
    best = np.full(len(u), -1.0, F)
    line = np.zeros(len(u), F)
    no = np.zeros(len(u), F)
    j0 = np.floor(v / takasa)
    for dj in (2, 1, 0, -1):  # 上の だんが 手前
        j = j0 + dj
        off = np.where(j % 2 == 0, 0.0, 0.5)
        i = np.round(u / haba - off)
        x = (u / haba - off - i) * haba
        y = v - j * takasa  # うろこの 根もとから 下へ
        rr = np.sqrt((x / (haba * 0.56)) ** 2 + (np.minimum(y, 0) / (takasa * 1.55)) ** 2)
        ok = (rr < 1) & (y <= takasa * 0.4) & (best < 0)
        best = np.where(ok, np.clip(-y / (takasa * 1.55), 0, 1), best)
        line = np.where(ok, nami(rr, 0.8, 0.97), line)
        no = np.where(ok, np.sin(i * 12.9 + j * 78.2) * 0.5 + 0.5, no)
    return line, np.maximum(best, 0), no


def nawa(pts, r, c0, c1, kazu, n=60, closed=False, side=(0, 1, 0), fukuri=0.13):
    """よった なわ：2色の しま。kazu＝しまの 数。返り値＝(式, 色)"""
    from nendo import nagare

    C = nagare(pts, n, closed)
    if closed:
        C = np.concatenate([C, C[:1]])
    base = himo(C, [r] * len(C), len(C))
    T = np.gradient(C, axis=0)
    T /= np.linalg.norm(T, axis=1, keepdims=True)
    T = T.astype(F)
    s = A(side)

    def nejire(P):
        t = base.t(P)
        i = np.clip((t * (len(C) - 1)).round().astype(int), 0, len(C) - 1)
        e1 = s - (T[i] @ s)[:, None] * T[i]
        e1 /= np.maximum(np.linalg.norm(e1, axis=1, keepdims=True), 1e-6)
        e2 = np.cross(T[i], e1)
        v = P - base.C[i]
        b = np.arctan2((v * e2).sum(1), (v * e1).sum(1))
        return (t * kazu + b / (2 * np.pi)) % 1

    def f(P):
        k = nejire(P)
        return base(P) - fukuri * r * (np.abs(np.sin(k * 2 * np.pi)) - 0.5)

    f.han = base.han if not hasattr(base, "han") else (base.han[0], base.han[1] + r)

    def c(P, N):
        k = nejire(P)
        g = np.abs(np.sin(k * 2 * np.pi))
        q = mazeiro(c0, c1, (k < 0.5).astype(F))
        return q * (0.72 + 0.28 * nami(g, 0.0, 0.35))[:, None]

    return f, c


def warai(kao, at, w, h, c="#5a2018", shita="#ef8078", fukasa=0.03, sori=0.18, o=None, soft=0.008):
    """ひらいて わらう 口：上は ほぼ まっすぐ、下は 丸い。少し ほって、したを のせる"""
    p, n = kao.hada((at[0], at[1], 3), (0, 0, -1), 6)
    R = muki(n)

    def katachi(P, k=1.0):
        q = (P - A(p)) @ R
        x, y = q[:, 0], q[:, 1]
        ue_ = y - sori * h * ((x / w) ** 2 - 0.5) * 1.6  # 口の はしが 上がる
        e = (np.sqrt((x / w) ** 2 + (np.minimum(y, 0) / h) ** 2) - 1) * min(w, h)
        return np.maximum(np.maximum(ue_ - 0.25 * h, e), np.abs(q[:, 2]) - 0.2) + (1 - k) * h

    if fukasa:
        kao.deko(lambda P: np.maximum(0, np.minimum(fukasa, -katachi(P) * 0.6)))
    kao.nuru(katachi, c, soft)
    b = p - R[:, 1] * h * 0.86

    def bero(P):
        q = (P - A(b)) @ R
        return np.maximum((np.sqrt((q[:, 0] / (w * 0.62)) ** 2 + (q[:, 1] / (h * 0.5)) ** 2) - 1) * h * 0.5, katachi(P) + 0.012)

    kao.nuru(bero, shita, soft)


def tsuya(kao, at, r, a=0.9, ro=0, c="#ffffff", soft=0.012, o=None, d=(0, 0, -1)):  # つやつやの しるし（白い だ円）
    maru(kao, at, r, c, a, soft, o, d, ro)


def hishi(kao, at, w, h, c, ro=0, a=1.0, soft=0.005, o=None, d=(0, 0, -1), futoru=0.0):
    """ひし形の しるし。futoru＞0 で ふちが ふくらむ（しずくの ように）"""
    p, n = kao.hada((at[0], at[1], 3) if o is None else o, d, 6)
    R = muki(n) @ rot(0, 0, ro)

    def f(P):
        q = (P - A(p)) @ R
        x, y = np.abs(q[:, 0]) / w, np.abs(q[:, 1]) / h
        e = (x ** (1 + futoru) + y ** (1 + futoru)) - 1
        return np.maximum(e * min(w, h) * 0.7, np.abs(q[:, 2]) - 1.2 * max(w, h))

    kao.nuru(f, c, soft, a)


def uroko_mure(b, o, d, n=6, r=0.032, hiro=0.12, c="#ffffff", seed=1, a=0.75):
    """明るい うろこの あつまり"""
    rs = np.random.RandomState(seed)
    p, m = b.hada(o, d, 6)
    t = np.cross(m, (0, 1, 0.01))
    t /= np.linalg.norm(t)
    u = np.cross(m, t)
    for i in range(n):
        k = i * 2.4
        q = p + (t * np.cos(k) + u * np.sin(k)) * hiro * np.sqrt((i + 0.3) / n)
        try:
            s, _ = b.hada(q + m * 0.3, -m, 0.6)
        except ValueError:
            continue
        b.nuru(tama(s, r * rs.uniform(0.6, 1.15)), c, 0.007, a)


def tsubasa(name, s, S, U, V, ke, maku, tsume, saki, ook=1.0, atsu=0.03, tris=1000, uv=0.9, moyou=None, futo=1.0):
    """こうもり型の 羽。S＝つけ根、U＝よこ、V＝たて、ke＝うでの 色、maku(q)＝まくの 色（q＝羽の 中の 場所）、
    tsume＝つめの 色、saki＝先の 骨の 名前、moyou(形, 場所の 式, 向き)＝もようを のせる。返り値＝(形, ひじの 場所)"""
    from nendo import ita

    w = Kata(name, vox=0.0115, tris=tris, uv=uv, kage=0.5)
    S, U, V = np.asarray(S, float), np.asarray(U, float) * ook, np.asarray(V, float) * ook
    W = np.cross(U, V)
    W /= np.linalg.norm(W)
    M = np.stack([U / np.linalg.norm(U), V - U * (V @ U) / (U @ U), W], 1)
    M[:, 1] /= np.linalg.norm(M[:, 1])
    M[:, 2] = np.cross(M[:, 0], M[:, 1])
    Hj, A1, B1, C1, R1 = (0.2, 0.52), (1.02, 0.36), (0.8, 0.02), (0.46, -0.1), (0.08, -0.12)
    k = np.array((np.linalg.norm(U), np.linalg.norm(V)))
    V2 = np.array([(0.0, 0.0), (0.1, 0.3), Hj, (0.6, 0.55), A1, (0.86, 0.2), B1, (0.62, 0.05), C1, (0.26, 0.0), R1], np.float32) * k.astype(np.float32)
    z = lambda x: 0.05 * ook * np.sin(np.clip(x / k[0], 0, 1.1) * 2.6)
    w.tasu(ita(V2, S, R=M, t=atsu, r=0.012, bend=lambda x, y: z(x)), lambda P, N: maku((P - A(S)) @ A(M) / A((k[0], k[1], 1))), name, 0.0, 0.01)
    P2 = lambda u, v: S + M @ np.array([u * k[0], v * k[1], z(u * k[0])])
    for q, r in (((-0.02, -0.02), (0.08, 0.3), Hj), (0.07, 0.052, 0.045)), ((Hj, (0.62, 0.56), A1), (0.045, 0.032, 0.012)), ((Hj, (0.55, 0.3), B1), (0.036, 0.026, 0.012)), ((Hj, (0.36, 0.2), C1), (0.034, 0.024, 0.012)):
        w.tasu(himo([P2(*x) for x in q], [x * ook * futo for x in r], 14), ke, name, 0.02, 0.012)
    w.tasu(tama(P2(Hj[0] - 0.02, Hj[1] + 0.03), 0.055 * ook * futo), ke, name, 0.02, 0.012)
    w.tasu(himo([P2(Hj[0], Hj[1] + 0.05), P2(Hj[0] - 0.03, Hj[1] + 0.13)], [0.03 * ook, 0.008], 6), tsume, name, 0.01, 0.006)
    if moyou:
        moyou(w, P2, M[:, 2])
    w.omosa = lambda P, soft, S=A(S), M=A(M), k=k[0]: (lambda t: {name: 1 - t, saki: t})(nami(((P - S) @ M)[:, 0] / k, 0.22, 0.6))  # 先は もう1本の 骨で
    return w, P2(*Hj)


def iwa(kurai, naka, akarui, seeds, sen_="#a9d3ea", wakare=0.5, takasa=(0.2, 1.9)):
    """岩の ぬり方：大きな 面に 分かれて、面ごとに 明るさが ちがう。seeds＝面の まん中の 点"""
    S = A(seeds)

    def c(P, N):
        d = np.sqrt(((P[:, None] - S[None]) ** 2).sum(2))
        i = d.argsort(1)[:, :2]
        d0, d1 = np.take_along_axis(d, i, 1).T
        z = np.abs(np.sin(i[:, 0] * 12.9898 + 0.7) * 43.7) % 1
        t = 0.42 + 0.36 * N[:, 1] + 0.12 * N[:, 2] + (z - 0.5) * wakare + 0.16 * (nami(P[:, 1], *takasa) - 0.5)
        q = mazeiro(mazeiro(kurai, naka, nami(t, 0.0, 0.5)), akarui, nami(t, 0.5, 1.0))
        e = d1 - d0
        q = mazeiro(q, kurai, (1 - nami(e, 0.006, 0.03)) * 0.4)
        return mazeiro(q, sen_, (nami(e, 0.018, 0.026) - nami(e, 0.034, 0.046)) * nami(z, 0.55, 0.75) * 0.75)

    return c


def yane(f, off, atsu):  # 面 f の 上に はった 板（よろい・皮）
    return lambda P: np.abs(f(P) - off) - atsu / 2


def inazuma(at, R, h, haba=1.0, t=0.09):
    """いなずま：根もと at から R の たてへ のびる。返り値＝(式, 場所の 式)"""
    from nendo import ita

    p = A([(-0.1, 0.0), (0.106, 0.0), (0.27, 0.55), (0.0, 0.55), (0.02, 1.0), (-0.32, 0.29), (-0.08, 0.26)]) * A((haba, 1)) * h
    f = ita(p, at, R=R, t=t, r=0.022)
    f.han = (A(at) + A(R)[:, 1] * h * 0.5, float(h * 0.75))
    return f, lambda P: ((P - A(at)) @ A(R)) / h


def choumusubi(k, at, w, c, hone, tare=0.15, d=(0, 0, 1)):
    """ちょうむすび：w＝わの 大きさ、tare＝たれの 長さ"""
    at, M = A(at), muki(d)
    p = lambda x, y, z=0.0: at + M @ A((x, y, z))
    for s in (1, -1):
        k.tasu(himo([p(s * 0.012, 0, 0.005), p(s * w * 0.6, w * 0.22, 0.02), p(s * w, w * 0.05, 0.005), p(s * w * 0.62, -w * 0.16, 0.012), p(s * 0.012, 0, 0.005)], [(0.018, 0.012), (0.036, 0.013), (0.042, 0.013), (0.034, 0.013), (0.018, 0.012)], 20, side=(0, 1, 0.5)), c, hone, 0.006, 0.004)
        k.tasu(himo([p(s * 0.01, -0.01, 0.0), p(s * w * 0.3, -tare * 0.55, 0.012), p(s * w * 0.42, -tare, 0.008)], [(0.016, 0.01), (0.03, 0.011), (0.036, 0.01)], 10, side=(1, 0.25 * s, 0)), c, hone, 0.006, 0.004)
    k.tasu(tama(p(0, 0, 0.018), (0.03, 0.028, 0.024)), c, hone, 0.004, 0.004)
