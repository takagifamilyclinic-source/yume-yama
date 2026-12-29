# 仲間 8ぴきの 台帳と、みんなで 使う 部品（目・うろこ もよう・足の ゆび など）
import numpy as np
from nendo import A, F, Kata, himo, kagami, mazeru, muki, rgb, rot, tama

NAKAMA = {
    "nakama-1": "n1_hiyoko",
    "nakama-2": "n2_usagi",
    "nakama-3": "n3_risu",
    "nakama-4": "n4_kotori",
    "nakama-5": "n5_kitsune",
    "nakama-6": "n6_yagi",
    "nakama-7": "n7_fukurou",
    "nakama-8": "n8_ryuu",
}
WHITE = rgb("#ffffff")


def nami(x, a, b):  # a → b で 0 → 1（なめらか）
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def tate(lo, hi, c0, c1):  # 高さで 色が かわる。lo の 高さで c0、hi の 高さで c1
    c0, c1 = rgb(c0), rgb(c1)
    return lambda P, N: c0 + (c1 - c0) * nami(P[:, 1], lo, hi)[:, None]


def medama(name, kao, at, r, muke=(0, 0, 1), hone=None, iro="#3a1d10", hikari="#a55a26", hitomi="#1c0f0a", shiro=None, fuchi="#1c0f0a", deru=0.55, tris=170, hosi=1.0, kuro=0.5):
    """目：顔の 面に うめた 玉。色は 目の 中の 場所で きめる。
    r＝(よこ, たて)、muke＝向き、iro＝上の 色、hikari＝下の 明るい 色、shiro＝白目の 色（ある とき）、deru＝とび出しぐあい、kuro＝ひとみの 大きさ"""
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
            c = put(np.tile(rgb(shiro), (len(P), 1)), 1 - nami(np.sqrt(((u - 0.02) / 0.8) ** 2 + ((v + 0.02) / 0.86) ** 2), 1 - e, 1 + e), iro)
        c = put(c, (1 - nami(np.sqrt((u / 0.72) ** 2 + ((v + 0.42) / 0.62) ** 2), 0.25, 1.0)) * 0.95, hikari)
        c = put(c, 1 - nami(np.sqrt((u / kuro) ** 2 + ((v - 0.08) / (kuro * 1.1)) ** 2), 1 - 0.22, 1 + 0.1), hitomi)
        c = put(c, nami(rr, 0.84, 0.95), fuchi)
        c = put(c, 1 - nami(np.sqrt(((u - 0.26) / 0.27) ** 2 + ((v - 0.36) / 0.27) ** 2), 0.85, 1.12), "#ffffff")
        c = put(c, (1 - nami(np.sqrt(((u + 0.3) / 0.13) ** 2 + ((v + 0.4) / 0.13) ** 2), 0.8, 1.2)) * 0.75 * hosi, "#ffffff")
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
