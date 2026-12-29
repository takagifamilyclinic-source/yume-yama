# 主人公 ふたりの 体：顔・目・かみの毛・うで・足・つえ・マント。服は s_p1.py / s_p2.py で 着せる。
# せの 高さは 2.0（かみの 上まで）。つえは 見る人の 左（x＜0）の 手に 持つ（たたかいの とき、いちばん よく 見える 手）
import numpy as np
from bui import lr, maru, mazeiro, na, nami, obi, sen
from nendo import A, F, Kata, awase, himo, kasanari, kawa, mazeru, muki, nozoku, rgb, rot, smax, tama, tsutsu, wa

HADA0, HADA1, HOO = "#e5a685", "#fad7bf", "#f09280"
TAKASA = 2.0
KATA_, HIJI = (0.17, 1.13, -0.01), (0.31, 0.92, 0.0)
TE = {1: (0.35, 0.715, 0.09), -1: (-0.385, 0.86, 0.255)}  # 手の 場所
KATAHIJI = {1: (0.3, 0.925, -0.02), -1: (-0.335, 0.945, 0.03)}


def hada(P, N):  # はだの 色：下を 向いた 面は すこし こく
    return mazeiro(HADA0, HADA1, nami(N[:, 1] + 0.7 * N[:, 2], -0.9, 0.5))


def kao(kuchi="niko", mimi=False, mayu="#5a3521", mayu_=0.0, me=None):
    """顔。kuchi＝niko（にっこり）/ warai（歯を 見せて わらう）、mayu_＝まゆの りりしさ。返り値＝[顔, 目2つ, まゆ]"""
    k = Kata("kao", vox=0.0125, tris=900, uv=1.45, kage=0.55)
    k.tasu(tama((0, 1.625, 0.0), (0.345, 0.335, 0.325)), hada, "atama")
    k.tasu(tama((0, 1.475, 0.055), (0.268, 0.2, 0.25)), hada, "atama", 0.16, 0.05)
    k.tasu(tama((0, 1.488, 0.322), (0.018, 0.016, 0.022)), hada, "atama", 0.03, 0.02)
    k.tasu(himo([(0, 1.1, -0.02), (0, 1.36, -0.02)], [0.085, 0.085], 4), hada, ["mune", "atama"], 0.05, 0.03)
    for s in (1, -1):
        if mimi:
            k.tasu(tama((s * 0.35, 1.53, -0.02), (0.035, 0.08, 0.055), (0, s * 25, -s * 8)), hada, "atama", 0.025, 0.02)
            k.nuru(tama((s * 0.385, 1.535, 0.0), (0.03, 0.048, 0.03)), "#dc8468", 0.012, 0.7)
        maru(k, (s * 0.205, 1.44), (0.068, 0.034), HOO, 0.5, 0.028)
        sen(k, [(s * 0.085, 1.652), (s * 0.15, 1.672), (s * 0.225, 1.648)], 0.0042, "#b26a4e", 0.75, 0.004)  # 二重の 線
    maru(k, (0.006, 1.478), (0.02, 0.009), "#d9805f", 0.6, 0.008)
    if kuchi == "warai":
        p, n = k.hada((0, 1.392, 3), (0, 0, -1), 6)

        def ha(d):  # 半月の 口。d＝ふち
            def f(P):
                x, y = P[:, 0], P[:, 1] - 1.406 - 1.6 * P[:, 0] ** 2
                return np.where(P[:, 2] > 0.15, np.maximum(y - d, np.sqrt((x / (0.066 + d)) ** 2 + (np.minimum(y, 0) / (0.037 + d)) ** 2) * 0.037 - 0.037), 1.0)

            return f

        k.nuru(ha(0.0062), "#8a3b2c", 0.003)
        k.nuru(ha(0.0), "#fffaf4", 0.003)
    else:
        sen(k, [(-0.062, 1.41), (-0.034, 1.396), (0, 1.391), (0.034, 1.396), (0.062, 1.41)], [0.004, 0.0068, 0.0075, 0.0068, 0.004], "#8f3f30", 1, 0.004)
    out = [k] + lr(lambda s: hitomi("me" + na(s), k, s, (s * 0.152, 1.552), (0.08, 0.094), *me))
    m = Kata("mayu", vox=0.0075, tris=120, uv=1.2, kage=0)
    for s in (1, -1):
        q = [k.hada((s * x, y + 0.012, 3), (0, 0, -1), 6)[0] + (0, 0, 0.002) for x, y in ((0.075, 1.69 - mayu_ * 0.022), (0.145, 1.714), (0.235, 1.695 + mayu_ * 0.01))]
        m.tasu(himo(q, [(0.012, 0.01), (0.0125, 0.011), (0.004, 0.005)], 12), mayu, "mayu" + na(s))
    return out + [m]


def hitomi(name, kao_, s, at, r, iro, hikari, kurome="#1c0d0a", matuge="#3a1d14", tris=170):
    """人の 目：うすい レンズの 形。白目・色の ある 所・ひとみ・光の 点・まつげ。まばたきは たてに ちぢめる"""
    p, n = kao_.hada((at[0], at[1], 3), (0, 0, -1), 6)
    R = muki(n * 0.65 + A((0, 0, 0.35)))
    w, h = r
    k = Kata(name, vox=0.0066, tris=tris, uv=2.5, kage=0.0)

    def c(P, N):
        q = (P - A(p)) @ R
        x, v = q[:, 0] / w, q[:, 1] / h
        u = x * s  # ＋が 外がわ
        put = lambda c, t, d: c * (1 - np.asarray(t, F)[:, None]) + rgb(d) * np.asarray(t, F)[:, None]
        c = np.tile(rgb("#fffaf6"), (len(P), 1))
        c = put(c, nami(v, 0.3, 0.85) * 0.5, "#bda9b4")
        d = np.sqrt(((u + 0.02) / 0.74) ** 2 + ((v + 0.03) / 0.9) ** 2)
        i = mazeiro(iro, hikari, nami(-v, -0.3, 0.72))
        i = mazeiro(i, kurome, nami(v, 0.2, 0.8) * 0.65)
        i = mazeiro(i, kurome, nami(d, 0.8, 0.95) * 0.75)
        t = (1 - nami(d, 0.96, 1.03))[:, None]
        c = c * (1 - t) + i * t
        c = put(c, 1 - nami(np.sqrt(((u + 0.02) / 0.33) ** 2 + ((v - 0.02) / 0.44) ** 2), 0.82, 1.1), kurome)
        c = put(c, nami(v - 0.72 + 0.34 * u * u, 0.0, 0.06), matuge)
        c = put(c, nami(np.sqrt(u * u + v * v), 0.92, 1.0) * (v < 0) * 0.65, "#a9604a")
        c = put(c, 1 - nami(np.sqrt(((x + 0.25) / 0.25) ** 2 + ((v - 0.34) / 0.23) ** 2), 0.85, 1.1), "#ffffff")
        return put(c, (1 - nami(np.sqrt(((x - 0.26) / 0.13) ** 2 + ((v + 0.44) / 0.12) ** 2), 0.8, 1.2)) * 0.85, "#ffffff").astype(F)

    k.tasu(tama(p - R[:, 2] * 0.017, (w, h, 0.034), R=R), c, name)
    # まつげ
    q = []
    for x, y in ((-0.92, 0.22), (-0.62, 0.72), (0.0, 0.99), (0.62, 0.86), (1.0, 0.45), (1.3, 0.36)):
        g = p + R[:, 0] * x * s * w + R[:, 1] * y * h
        q.append(kao_.hada((g[0], g[1], 3), (0, 0, -1), 6)[0] + (0, 0, 0.003))
    k.tasu(himo(q, [0.006, 0.011, 0.0145, 0.0155, 0.012, 0.004], 20), matuge, name, 0.004, 0.003)
    k.at, k.R = p - R[:, 1] * h * 0.25, R
    return k


def kamiiro(k0, k1, hi, takasa=1.85):
    """かみの 色：つむじから 流れる すじ と、頭の 上の 光の わ"""

    def c(P, N):
        x, z = P[:, 0], P[:, 2] + 0.06
        a = np.arctan2(x, z)
        s = np.sin(a * 21 + 2.1 * np.sin(a * 5)) * 0.6 + np.sin(a * 43 + 1) * 0.4
        q = mazeiro(k0, k1, np.clip(0.42 + 0.34 * N[:, 1] + 0.16 * N[:, 2] + 0.15 * s, 0, 1))
        y = P[:, 1] - takasa + 0.03 * (1 - np.cos(a)) - 0.012 * np.sin(a * 17 + 1.5 * np.sin(a * 3))
        g = (1 - nami(np.abs(y), 0.006, 0.04)) * nami(np.sin(a * 6.3 + 0.9) + 0.35 * np.sin(a * 31), -0.35, 0.5) * nami(np.hypot(x, z), 0.2, 0.28)
        return mazeiro(q, hi, g * 0.6)

    return c


def suji(k0, k1, hi, o, n=9):  # たばねた かみの 色：毛の 流れに そった すじ。o＝道（himo）
    def c(P, N):
        t = o.t(P)
        i = np.clip((t * (len(o.C) - 1)).astype(int), 0, len(o.C) - 1)
        v = P - o.C[i]
        a = np.arctan2(v[:, 0], v[:, 2])
        q = mazeiro(k0, k1, np.clip(0.42 + 0.3 * N[:, 1] + 0.2 * N[:, 2] + 0.18 * np.sin(a * n + t * 3), 0, 1))
        return mazeiro(q, hi, (1 - nami(np.abs(t - 0.3 - 0.03 * np.sin(a * 7)), 0.03, 0.08)) * 0.5)

    return c


def maegami(k, iro, tabane, hone="atama", y0=1.99, k_=0.012):
    """前がみ：(生えぎわの x, 先の x, 先の y, はば) の ならび"""
    for x, x1, y1, w in tabane:
        z = lambda x, y, r=0.385: float(np.sqrt(max(0.0, 1 - (x / 0.4) ** 2 - ((y - 1.64) / 0.385) ** 2))) * r
        p = [(x * 0.3, y0 - 0.02, 0.05), (x * 0.72, 1.9, z(x * 0.72, 1.9) + 0.015), (x, 1.775, z(x, 1.775) + 0.012), (x1, y1, z(x1, y1) - 0.012)]
        k.tasu(himo(p, [(w * 0.7, 0.03), (w, 0.034), (w * 0.86, 0.03), (0.008, 0.01)], 14, side=[(1, 0, 0), (1, 0, -x * 1.2), (1, 0, -x * 2.2), (1, 0, -x1 * 2.2)]), iro, hone, k_, 0.012)


def ude(k, s, r, c, hone=("te", "hiji"), kara=0.0, made=1.0, k_=0.03, n=12):
    """かた → ひじ → 手くび の 管。kara〜made＝どこから どこまで（0＝かた、0.5＝ひじ、1＝手くび）"""
    kt = A(KATA_) * (s, 1, 1)
    p = A([kt, A(KATAHIJI[s]), A(TE[s]) + (0, 0.02 if s > 0 else 0.0, -0.03 if s < 0 else 0.0)])
    from nendo import nagare

    t = np.linspace(kara, made, 5)
    g = nagare(p, 41)
    q = g[np.round(t * 40).astype(int)]
    r = np.interp(t, np.linspace(kara, made, len(r)), r) if not np.isscalar(r) else [r] * 5
    h = [hone[0] + na(s) if m < 0.5 else hone[1] + na(s) for m in ((kara + made) / 2,)]
    if kara < 0.45 and made > 0.55:  # 上と 下で 骨を かえる
        m = int(np.argmin(np.abs(t - 0.5)))
        k.tasu(himo(q[: m + 1], r[: m + 1], n), c, hone[0] + na(s), k_, 0.02)
        k.tasu(himo(q[m:], r[m:], n), c, hone[1] + na(s), k_, 0.02)
    else:
        k.tasu(himo(q, r, n), c, h[0], k_, 0.02)
    return q


def sode(k, s, r, c, fuchi, kara, made, haba=0.03):
    """ひろい そで：口は まっすぐ 切って、中を くりぬく。fuchi＝ふちの 色"""
    from bui import mazeiro as mz

    q = ude(Kata("x"), s, 0.05, (0, 0, 0), kara=kara, made=made)
    T = (q[4] - q[3]) / np.linalg.norm(q[4] - q[3])
    r = np.interp(np.linspace(0, 1, 5), np.linspace(0, 1, len(r)), r)
    f, g = himo(q, r, 12), himo(q, np.maximum(r - 0.02, 0.02), 12)
    e = q[4]
    naka = lambda P: smax(g(P), -((P - e) @ T + 0.09), 0.01)  # 口から 9cm だけ くりぬく
    iro = lambda P, N: mz(c(P, N), fuchi, nami((P - e) @ T, -haba - 0.003, -haba + 0.003))
    k.tasu(lambda P: smax(smax(f(P), (P - e) @ T, 0.008), -naka(P), 0.008), iro, "hiji" + na(s), 0.01, 0.01)
    return q


def te(k, s, c, e=None):
    """手。e＝つえの 向き（にぎる とき）"""
    p, h = A(TE[s]), "hiji" + na(s)
    if e is None:
        k.tasu(tama(p + (0, -0.03, 0.01), (0.05, 0.066, 0.054), (-14, 0, s * 8)), c, h, 0.03, 0.02)
        k.tasu(himo([p + (-s * 0.02, -0.005, 0.05), p + (-s * 0.035, -0.045, 0.075)], [0.021, 0.018], 5), c, h, 0.015, 0.01)
        for i in range(3):
            x = (i - 1) * 0.026
            k.tasu(himo([p + (s * 0.012 + x * 0.5, -0.07, 0.015 + x), p + (s * 0.0 + x * 0.4, -0.115, 0.035 + x * 0.8)], [0.023, 0.019], 5), c, h, 0.01, 0.01)
        return
    e = A(e) / np.linalg.norm(e)
    k.tasu(tama(p + (0.012, 0, -0.022), (0.052, 0.062, 0.052)), c, h, 0.03, 0.02)
    for j in range(4):
        o = p + e * (0.042 - 0.028 * j)
        k.tasu(himo([o + (0.045, 0, 0.0), o + (0.028, 0, 0.04), o + (-0.018, 0, 0.048), o + (-0.045, 0, 0.012)], [0.017, 0.019, 0.019, 0.015], 8), c, h, 0.006, 0.006)


def ashi(k, s, r, c, y0, y1, hone=None, k_=0.03, dz=0.0):
    """足の 管（もも → すね）。y0 → y1 の 高さの 所だけ"""
    x = lambda y: s * (0.112 + 0.02 * (0.66 - y))
    ys = np.linspace(y0, y1, 4)
    r = np.interp(np.linspace(0, 1, 4), np.linspace(0, 1, len(r)), r)
    h = hone or (("ashi" if (y0 + y1) / 2 > 0.36 else "hiza") + na(s))
    if hone is None and y0 > 0.42 and y1 < 0.3:
        ym = 0.39
        rm = float(np.interp(-ym, -ys, r))
        k.tasu(himo([(x(y0), y0, dz), (x(ym), ym, dz + 0.006)], [r[0], rm], 6), c, "ashi" + na(s), k_, 0.02)
        k.tasu(himo([(x(ym), ym, dz + 0.006), (x(y1), y1, dz)], [rm, r[-1]], 6), c, "hiza" + na(s), k_, 0.02)
        return
    k.tasu(himo([(x(y), y, dz) for y in ys], r, 6), c, h, k_, 0.02)


def kutsu(k, s, c, soko, y=0.27, r=0.082, orikaesi=None, saki=(0.088, 0.066, 0.15)):
    """くつ：つつ・足先・底。orikaesi＝おりかえしの 色"""
    h, x = "hiza" + na(s), lambda y: s * (0.112 + 0.02 * (0.66 - y))
    k.tasu(himo([(x(y), y, 0.0), (x(0.16), 0.16, -0.004), (x(0.07), 0.08, 0.0)], [r, r * 0.9, r], 8), c, h, 0.03, 0.02)
    k.tasu(tama((x(0) + s * 0.004, 0.068, 0.062), saki, (0, s * 7, 0)), c, h, 0.035, 0.02)
    k.hiku(lambda P: P[:, 1] - 0.0, 0.004)
    f = tama((x(0) + s * 0.004, 0.06, 0.058), (saki[0] + 0.006, saki[1] + 0.02, saki[2] + 0.006), (0, s * 7, 0))
    k.nuru(lambda P, f=f: np.maximum(f(P), P[:, 1] - 0.03), soko, 0.005)
    if orikaesi:
        k.tasu(lambda P, x=x(y): smax(np.hypot(P[:, 0] - x, P[:, 2]) - r - 0.022 - 0.08 * (y + 0.02 - P[:, 1]), np.abs(P[:, 1] - y + 0.028 - 0.012 * np.sin(np.arctan2(P[:, 0] - x, P[:, 2]) * 3 + 1)) - 0.037, 0.012), orikaesi, h, 0.006, 0.005)


def manto(c, ura, y0=1.19, y1=0.34, r0=0.2, r1=0.45, z=0.0, ake=0.0, fuchi=None, tris=900, hida=0.026, kazu=7):
    """せなかの 長い マント。ura＝うらの 色、r0 → r1＝かたと すその 広さ、ake＝前の はしの 場所（z）"""
    k = Kata("manto", vox=0.0135, tris=tris, uv=0.85, kage=0.7)
    hi = y0 - y1

    def hiro(y):
        t = np.clip((y0 - y) / hi, 0, 1)
        return r0 + (r1 - r0) * t**0.75

    def f(P):
        x, y, zz = P[:, 0], P[:, 1], P[:, 2] - z
        a = np.arctan2(x, -zz)  # 0＝まうしろ
        t = np.clip((y0 - y) / hi, 0, 1.1)
        r = hiro(y) * (1 + 0 * a) + hida * t * np.sin(a * kazu) + 0.012 * t * np.sin(a * 13 + 1)
        d = np.abs(np.sqrt((x * 0.92) ** 2 + (zz * 1.12) ** 2) - r) * 0.86 - 0.016
        s_ = y1 + 0.035 * np.cos(a * kazu + 0.6) - 0.02 * np.cos(a) - y
        return smax(smax(d, np.maximum(s_, y - y0), 0.012), zz - ake - 0.05 * t, 0.012)

    f.han = ((0, (y0 + y1) / 2, z), float(np.hypot(hi / 2, r1 + 0.1)))

    def iro(P, N):
        x, zz = P[:, 0], P[:, 2] - z
        soto = (N[:, 0] * x + N[:, 2] * zz) / np.maximum(np.hypot(x, zz), 1e-6)
        a = np.arctan2(x, -zz)
        o = c(P, N) if callable(c) else np.tile(rgb(c), (len(P), 1))
        o = mazeiro(o, mazeru(c, "#000000", 0.4), nami(-np.sin(a * kazu), -0.2, 1.0) * nami(y0 - P[:, 1], 0.05, 0.35) * 0.6) if isinstance(c, str) else o  # ひだの 影
        if fuchi:
            s_ = P[:, 1] - (y1 + 0.035 * np.cos(a * kazu + 0.6) - 0.02 * np.cos(a))
            o = mazeiro(o, fuchi, 1 - nami(s_, 0.03, 0.036))
        return mazeiro(ura, o, nami(soto, -0.15, 0.15))

    k.tasu(f, iro, "manto")

    def omosa(P, soft):
        t = nami(y0 - P[:, 1], hi * 0.05, hi * 0.85)
        kata = 1 - nami(y0 - P[:, 1], 0.0, 0.1)
        return {"mune": kata, "manto": (1 - kata) * (1 - t), "manto2": (1 - kata) * t}

    k.omosa = omosa
    return k


def keepu(c, y1=0.95, r=(0.36, 0.25), fuchi=None, ake=0.33, tris=800, ue=1.23, tojiru=1.13, nami_=0.012, katai=0.45):
    """かたに かける 短い ケープ。y1＝すその 高さ、ake＝前の 開きぐあい、tojiru＝とめる 高さ"""
    k = Kata("keepu", vox=0.0125, tris=tris, uv=1.0, kage=0.75)
    kt = tama((0, 0.955, -0.01), (r[0], 0.32, r[1]))

    def f(P):
        a = np.arctan2(P[:, 0], P[:, 2])
        d = np.abs(kt(P) - 0.012 * np.sin(a * 9) * nami(1.15 - P[:, 1], 0, 0.2)) - 0.0165
        s_ = y1 + nami_ * np.cos(a * 9) + 0.03 * np.cos(a * 2) - P[:, 1]
        m = np.where(P[:, 2] > 0, 0.012 + ake * np.maximum(tojiru - P[:, 1], 0) - np.abs(P[:, 0]), -1)
        return smax(smax(d, np.maximum(s_, P[:, 1] - ue), 0.012), m, 0.012)

    f.han = ((0, 1.0, 0), 0.5)

    def iro(P, N):
        o = c(P, N) if callable(c) else mazeiro(mazeru(c, "#000000", 0.28), c, nami(N[:, 1] + 0.5 * N[:, 2], -0.7, 0.4))
        if fuchi:
            a = np.arctan2(P[:, 0], P[:, 2])
            s_ = P[:, 1] - (y1 + nami_ * np.cos(a * 9) + 0.03 * np.cos(a * 2))
            m = np.where(P[:, 2] > 0, np.abs(P[:, 0]) - 0.012 - ake * np.maximum(tojiru - P[:, 1], 0), 1)
            o = mazeiro(o, fuchi, 1 - nami(np.minimum(s_, m), 0.026, 0.031))
        return o

    k.tasu(f, iro, "mune")

    def omosa(P, soft):  # うでを 上げると、かたの 所も すこし ついて いく
        t = nami(np.abs(P[:, 0]), 0.13, 0.32) * katai
        return {"mune": 1 - t, "teR": t * (P[:, 0] > 0), "teL": t * (P[:, 0] <= 0)}

    k.omosa = omosa
    return k


def fuudo(k, c, hone="mune", r=0.165, y=1.215):
    """せなかに おろした フード"""
    iro = lambda P, N: mazeiro(mazeru(c, "#000000", 0.32), c, nami(N[:, 1] + 0.4 * N[:, 2], -0.6, 0.5))
    k.tasu(wa((0, y, -0.02), r, 0.05, (-10, 0, 0), tate=0.95), iro, hone, 0.03, 0.01)
    k.tasu(tama((0, y - 0.03, -0.2), (0.2, 0.12, 0.1), (16, 0, 0)), iro, hone, 0.05, 0.01)
    k.tasu(himo([(0, y - 0.02, -0.24), (0, y - 0.13, -0.29), (0, y - 0.2, -0.27)], [0.1, 0.06, 0.02], 8), iro, hone, 0.05, 0.01)
    return k


def beruto(f, y, c, haba=0.05, atsu=0.03, off=0.012, katamuki=0.0):  # 胴 f に まく おび（式と 色）
    return (lambda P: smax(kawa(f, off, atsu)(P), np.abs(P[:, 1] - y - katamuki * P[:, 0]) - haba / 2, 0.01)), c


def bakkuru(k, p, n, w, h, c, hone, t=0.011):  # 四角い とめ金（わく）
    R = muki(n)
    from nendo import hako

    k.tasu(nozoku(hako(p, (w, h, 0.028), R=R, r=0.01), hako(p, (w - 2 * t - 0.006, h - 2 * t - 0.006, 0.1), R=R, r=0.006), 0.004), c, hone, 0, 0.003)


def kawara(k, s, at, r, ro, c, hone, dan=1, zure=(0.03, -0.05), chiisa=0.88, t=0.03, sita=0.02):
    """かたあて：半分の 玉の 皮を dan だん 重ねる。返り値＝いちばん 上の 玉"""
    f0 = None
    for i in reversed(range(dan)):
        q = A((s * (at[0] + zure[0] * i), at[1] + zure[1] * i, at[2]))
        R = rot(0, 0, -s * (ro + 12 * i))
        f = tama(q, A(r) * chiisa**i, R=R)
        n = A(R)[:, 1]
        k.tasu(lambda P, f=f, n=n, q=q: smax(kawa(f, 0.0, t)(P), -((P - q) @ n) - sita, 0.012), c, hone, 0.004 if i < dan - 1 else 0, 0.004)
        f0 = f
    return f0


def houseki(k, moto, o, d, r, col, hone, waku=None, uki=0.0, ro=0):
    """面に はめた 宝石。waku＝わくの 色"""
    from bui import houseki_iro

    p, n = moto.hada(o, d, 6)
    M = muki(n) @ rot(0, 0, ro)
    r = (r, r) if np.isscalar(r) else r
    p = p + n * uki
    if waku is not None:
        k.tasu(tama(p - n * 0.002, (r[0] + 0.012, r[1] + 0.012, min(r) * 0.55 + 0.004), R=M), waku, hone, 0.004, 0.003)
    k.tasu(tama(p + n * 0.004, (r[0], r[1], min(r) * 0.7 + 0.004), R=M), houseki_iro(p, M, r, col), hone, 0.002, 0.002)
    return p, n


def jiku(e):  # つえの 向き e を y に した 軸（z は 手前）
    e = A(e) / np.linalg.norm(e)
    z = A((0, 0, 1)) - e * e[2]
    z /= np.linalg.norm(z)
    return np.stack([np.cross(e, z), e, z], 1).astype(F)


def togehosi(at, R, toge, futoi=0.3):
    """とげの 星：toge＝[(向き, 長さ), …]。向き＝角度（正面から 見た 時計の 向き）か (x,y,z)。
    とげは 四角い すい（面が 立つ ので、きらっと 見える）"""
    at, R = A(at), A(R)
    T = []
    for d, h in toge:
        t = A((np.sin(np.radians(d)), np.cos(np.radians(d)), 0)) if np.isscalar(d) else A(d) / np.linalg.norm(d)
        u = np.cross(t, A((0, 0, 1)) if abs(t[2]) < 0.8 else A((0, 1, 0)))
        u /= np.linalg.norm(u)
        T.append((t, A(u), A(np.cross(t, u)), h))
    r = max(q[3] for q in T)

    def f(P):
        q = (P - at) @ R
        d = None
        for t, u, v, h in T:
            w = r * futoi * (0.75 + 0.25 * h / r)
            y = q @ t
            e = np.maximum((np.abs(q @ u) / w + np.abs(q @ v) / (w * 0.95) + y / h - 1) * w * 0.68, -y - w * 0.4)
            d = e if d is None else np.minimum(d, e)
        return d

    f.han = (at, float(r))
    return f


def hosi_toge(k, z=0.8, naname=0.62):
    """どの 向きから 見ても 星に 見える とげの ならび。k＝いちばん 長い とげ"""
    t = [(0, k), (180, k * 0.8), (90, k * 0.85), (270, k * 0.85)] + [(a, k * naname) for a in (45, 135, 225, 315)]
    t += [((0, 0, s), k * z) for s in (1, -1)] + [((0, a, b), k * naname * 0.95) for a in (0.7, -0.7) for b in (0.7, -0.7)]
    return t + [((a, 0, b), k * naname * 0.8) for a in (0.7, -0.7) for b in (0.7, -0.7)]


def tuyabou(c, sita, ue_, r=0.018, uv=1.0, name="tue", tris=420, vox=0.0105):
    """金ぞくの つえの ぼう。返り値＝(形, つえの 上の 場所, y が つえの 向きの 軸)"""
    def g(e):
        e = A(e) / np.linalg.norm(e)
        c0 = A(TE[-1])
        u = Kata(name, vox=vox, tris=tris, uv=uv, kage=0.35)
        on = lambda y: c0 + e * y
        u.tasu(himo([on(-sita), on(ue_)], [r, r], 3), c, "tue", 0, 0.003)
        return u, on, jiku(e)

    return g


def tiara(c, takasa, n=5, haba=62, h=0.085, phi=(43, 50), gem=None, tris=420, waku=None, hone="tiara"):
    """ティアラ：かみの 上に のせた 帯と 山。takasa＝山の 高さの ならび（まん中 → はし）、gem＝(色, 大きさ)"""
    k = Kata("tiara", vox=0.0095, tris=tris, uv=1.25, kage=0.3)

    def p(a, d=0.0, up=0.0):  # かみの 上の 場所
        a = np.radians(a)
        f = np.radians(np.interp(abs(np.degrees(a)), [0, 80], phi))
        m = A((np.sin(a) * np.cos(f), np.sin(f), np.cos(a) * np.cos(f)))
        return A((0, 1.655, -0.025)) + m * A((0.392, 0.375, 0.375)) * (1.07 + d) + A((0, up, 0))

    A_ = np.linspace(-haba, haba, 13)
    k.tasu(himo([p(a) for a in A_], [(0.02, 0.013)] * 13, 30, side=[(0, 1, 0.25)] * 13), c, hone, 0, 0.004)
    m = (n - 1) // 2
    for i in range(-m, m + 1):
        a = i * haba * 0.78 / max(m, 1)
        t = takasa[abs(i)] * h
        w = haba * 0.78 / max(m, 1) * 0.5
        q0, q1, q2 = p(a - w), p(a, 0.02, t), p(a + w)
        for q in (q0, q2):
            k.tasu(himo([q, (q + q1) / 2 + (0, -t * 0.12, 0), q1], [0.013, 0.012, 0.009], 7), c, hone, 0.008, 0.004)
        k.tasu(tama(q1, 0.014), c, hone, 0.004, 0.004)
    if gem:
        from bui import houseki_iro

        q = p(0, 0.02, takasa[0] * h * 0.42)
        M = rot(-24)
        r = (gem[1] * 0.75, gem[1])
        k.tasu(tama(q, (r[0] + 0.011, r[1] + 0.011, 0.016), R=M), waku or c, hone, 0.004, 0.003)
        k.tasu(tama(q + A(M)[:, 2] * 0.006, (r[0], r[1], 0.018), R=M), houseki_iro(q, M, r, gem[0]), hone, 0.002, 0.002)
        for s in (1, -1):
            q = p(s * haba * 0.42, 0.02, takasa[1] * h * 0.3)
            r2 = (gem[1] * 0.42, gem[1] * 0.55)
            k.tasu(tama(q, (r2[0], r2[1], 0.015), R=M), houseki_iro(q, M, r2, gem[0]), hone, 0.002, 0.002)
    return k


HONE = {
    "ne": (None, (0, 0, 0)),
    "karada": ("ne", (0, 0.68, 0)),
    "mune": ("karada", (0, 0.92, -0.01)),
    "atama": ("mune", (0, 1.26, -0.02)),
    "manto": ("mune", (0, 1.16, -0.16)),
    "manto2": ("manto", (0, 0.78, -0.3)),
    "tue": ("hijiL", TE[-1]),
}
for _s in (1, -1):
    _n = na(_s)
    HONE["te" + _n] = ("mune", (KATA_[0] * _s, KATA_[1], KATA_[2]))
    HONE["hiji" + _n] = ("te" + _n, KATAHIJI[_s])
    HONE["ashi" + _n] = ("ne", (0.112 * _s, 0.66, 0.0))
    HONE["hiza" + _n] = ("ashi" + _n, (0.118 * _s, 0.39, 0.005))


def suso(k):  # スカートの すそは、ももと いっしょに 動く（走っても、足が 布から とび出さない）
    moto = k.omosa

    def omosa(P, soft):
        W = dict(moto(P, soft))
        if "karada" in W:
            t, r, w = 0.82 * nami(0.7 - P[:, 1], 0, 0.24), nami(P[:, 0], -0.12, 0.12), W["karada"]
            W["karada"] = w * (1 - t)
            for n, q in (("ashiR", r), ("ashiL", 1 - r)):
                W[n] = W.get(n, 0) + w * t * q
        return W

    k.omosa = omosa


def matomeru(kata, hone=None, iranai=(), **ext):  # 骨の 表を しあげる
    h = {**HONE, **(hone or {})}
    for k in kata:
        suso(k)
        if k.name in ("meR", "meL"):
            h[k.name] = ("atama", tuple(k.at))
    h["mayuR"], h["mayuL"] = ("atama", (0.15, 1.71, 0.31)), ("atama", (-0.15, 1.71, 0.31))
    for n in iranai:
        h.pop(n)
    return {"kata": kata, "hone": h, "soft": 0.035, "takasa": TAKASA, **ext}
