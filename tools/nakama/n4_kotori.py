# 4 青い 小鳥：ひこうき乗りの ぼうしと ゴーグル。羽を ひろげて とぶ
import numpy as np
from doubutsu import kesaki, lr, maru, medama, mikazuki, na, nami, noseru, obi, sen, tate
from nendo import Kata, awase, himo, ita, kasanari, kawa, mazeru, muki, rgb, smax, tama, tsutsu, wa

B0, B1, HA, HA2 = "#5aa7e0", "#7cc8f2", "#2f7fc8", "#1f5ea6"
KW, KW2 = "#8a5030", "#5e3420"


def tsukuru():
    ao = tate(0.4, 1.5, B0, B1)
    b = Kata("karada", vox=0.0145, tris=2300, ke=0.012)
    mune = tama((0, 0.72, -0.04), (0.5, 0.47, 0.5), (-12, 0, 0))
    atama = tama((0, 1.3, 0.12), (0.53, 0.48, 0.5))
    b.tasu(mune, ao, "karada", 0.1, 0.06)
    b.tasu(atama, ao, "atama", 0.2, 0.06)
    b.tasu(tama((0, 1.15, 0.24), (0.47, 0.32, 0.38)), ao, "atama", 0.1, 0.06)
    # しっぽの 羽 3まい
    for x, y, ln, w in ((0, 0.52, 0.5, 0.12), (0.12, 0.49, 0.42, 0.1), (-0.12, 0.49, 0.42, 0.1)):
        b.tasu(himo([(x * 0.5, 0.6, -0.36), (x * 1.1, y, -0.36 - ln * 0.6), (x * 1.7, y - 0.03, -0.36 - ln)], [(w * 0.75, 0.06), (w, 0.04), (w * 0.45, 0.022)], 14, side=(1, 0, 0)), lambda P, N: rgb(B0) + (rgb(HA2) - rgb(B0)) * nami(-P[:, 2], 0.45, 0.75)[:, None], "o", 0.04, 0.03)
    b.nuru(tama((0, 0.55, 0.3), (0.4, 0.42, 0.42)), "#c4e6fa", 0.09, 0.9)
    for x, y, w in ((0.0, 0.83, 0.085), (0.15, 0.8, 0.08), (-0.15, 0.8, 0.08), (0.08, 0.7, 0.08), (-0.08, 0.7, 0.08), (0, 0.58, 0.075)):
        mikazuki(b, (x, y), (w, w * 0.85), "#74b3dc", 0.65, soft=0.01)
    lr(lambda s: maru(b, (s * 0.34, 1.13), (0.08, 0.055), "#ff9fb0", 0.5, 0.03))
    lr(lambda s: maru(b, (s * 0.2, 1.31), (0.15, 0.17), "#a5dcf8", 0.75, 0.05))
    kata = [b]
    # 足：ちょこんと まるめた あし
    a = Kata("ashi", vox=0.0105, tris=420, kage=0.8)
    for s in (1, -1):
        h, x = "ashi" + na(s), s * 0.17
        a.tasu(himo([(x, 0.34, -0.02), (x, 0.22, 0.0), (x, 0.17, 0.02)], [0.045, 0.04, 0.05], 8), "#c98a48", h, 0.02)
        for dx, dz in ((-0.06, 0.11), (0.0, 0.13), (0.06, 0.11), (0.0, -0.08)):
            a.tasu(himo([(x, 0.17, 0.02), (x + dx * 0.8, 0.15, 0.02 + dz * 0.75), (x + dx, 0.085, 0.02 + dz)], [0.04, 0.036, 0.018], 8), "#dba35c", h, 0.025)
    kata.append(a)
    # 羽：うでから 風切り羽が 4まい。上に 小さい 羽が かさなる
    for s in (1, -1):
        w = Kata("hane" + na(s), vox=0.0135, tris=900, ke=0.0)
        h1, h2 = "hane" + na(s), "saki" + na(s)
        sd = (0.35 * s, 0.75, -0.35)
        for tip, root, wd, c in (
            ((1.3, 1.62, -0.22), (0.82, 1.2, -0.14), 0.13, HA2),
            ((1.36, 1.33, -0.26), (0.8, 1.13, -0.15), 0.13, HA2),
            ((1.24, 1.06, -0.27), (0.72, 1.02, -0.15), 0.125, HA2),
            ((1.02, 0.85, -0.25), (0.62, 0.95, -0.14), 0.12, HA2),
        ):
            T, Rt = np.array(tip) * (s, 1, 1), np.array(root) * (s, 1, 1)
            mid = Rt * 0.45 + T * 0.55 + np.array([0, 0.045, 0])
            w.tasu(himo([Rt, mid, T], [(wd * 0.85, 0.045), (wd, 0.036), (wd * 0.42, 0.02)], 14, side=np.cross(T - Rt, (0, 0.25, 1))), lambda P, N: rgb(HA) + (rgb(HA2) - rgb(HA)) * nami(np.abs(P[:, 0]), 0.75, 1.2)[:, None], h2, 0.022, 0.012)
        w.tasu(himo([(s * 0.4, 0.98, -0.06), (s * 0.64, 1.1, -0.1), (s * 0.9, 1.24, -0.13)], [(0.2, 0.11), (0.2, 0.09), (0.11, 0.055)], 14, side=sd), lambda P, N: rgb("#4b9bdc") + (rgb(HA) - rgb("#4b9bdc")) * nami(np.abs(P[:, 0]), 0.6, 0.95)[:, None], h1, 0.04, 0.03)
        for q, r in (((0.86, 1.05, -0.09), 0.115), ((0.72, 0.96, -0.07), 0.115), ((0.98, 1.17, -0.1), 0.1), ((0.57, 0.88, -0.05), 0.1)):
            w.tasu(tama((s * q[0], q[1], q[2]), (r * 1.15, r * 0.8, 0.06), (0, 0, s * 28)), "#3d8dd2", h1, 0.02, 0.012)
        kata.append(w)
    # くちばし：ひらいて わらう
    k = Kata("kuchi", vox=0.0085, tris=420, uv=1.3, kage=0.35)
    p, _ = b.hada((0, 1.19, 3), (0, 0, -1), 6)
    z = p[2]
    k.tasu(himo([(0, 1.235, z - 0.08), (0, 1.243, z + 0.05), (0, 1.225, z + 0.13), (0, 1.185, z + 0.195)], [(0.13, 0.062), (0.1, 0.056), (0.056, 0.04), (0.014, 0.013)], 14), "#fbc23a", "atama", 0.01, 0.004)
    k.tasu(himo([(0, 1.12, z - 0.07), (0, 1.082, z + 0.04), (0, 1.066, z + 0.105)], [(0.095, 0.034), (0.066, 0.03), (0.018, 0.016)], 12), "#f0a42a", "ago", 0.006, 0.004)
    k.tasu(tama((0, 1.165, z - 0.02), (0.1, 0.05, 0.08)), "#a83a34", "atama", 0.004, 0.004)
    k.tasu(tama((0, 1.122, z + 0.03), (0.045, 0.022, 0.055)), "#ef8078", "ago", 0.004, 0.004)
    lr(lambda s: k.nuru(tama((s * 0.036, 1.29, z + 0.05), (0.012, 0.012, 0.02)), "#c07f1a", 0.004))
    kata.append(k)
    # ぼうし：かわの ぼうしと 耳あて
    g = Kata("boushi", vox=0.0125, tris=1500, kage=0.8)
    zen = awase(atama, tama((0, 1.15, 0.24), (0.47, 0.32, 0.38)), k=0.1)
    ks = kawa(zen, 0.028, 0.055)

    def han(P):  # ぼうしの はんい：ひたいの 上から うしろ。耳の 所は 下まで
        x, y, zz = np.abs(P[:, 0]), P[:, 1], P[:, 2]
        mae = 1.53 - 0.16 * np.clip(x / 0.4, 0, 1) ** 2 - y  # 前の ふち
        ato = 1.02 - y  # うしろの ふち
        t = nami(zz, 0.1, 0.24)
        return mae * t + ato * (1 - t)

    g.tasu(lambda P: smax(ks(P), han(P), 0.02), KW, "atama", 0, 0.01)
    for s in (1, -1):  # 耳あて
        p0, n0 = noseru(zen, [(s * 0.5, 1.12, 0.2)])
        p1, _ = noseru(zen, [(s * 0.47, 0.93, 0.2)])
        g.tasu(himo([p0[0] + n0[0] * 0.03 + (0, 0.1, 0), p1[0] + n0[0] * 0.035, p1[0] + n0[0] * 0.05 + (0, -0.12, 0.015)], [(0.115, 0.032), (0.1, 0.034), (0.07, 0.03)], 14, side=(0, 0, 1)), KW, "mimi" + na(s), 0.02, 0.01)
    g.nuru(lambda P: np.abs(han(P) + 0.032) - 0.007 + 10 * (np.linalg.norm(P - np.float32([0, 1.3, 0.12]), axis=1) > 0.66), "#b9794c", 0.006, 0.8)  # ぬい目
    g.nuru(lambda P: np.abs(np.abs(P[:, 0]) - 0.006) - 0.005 + 10 * (P[:, 1] < 1.5), KW2, 0.006)
    g.nuru(lambda P: np.abs(np.abs(P[:, 0]) - 0.31 - 0.1 * np.clip(P[:, 2], -1, 0)) - 0.005 + 10 * (P[:, 1] < 1.36), KW2, 0.006, 0.8)
    g.tsuite = None
    kata.append(g)
    # ゴーグル：ひたいの 上に のせる
    o = Kata("googuru", vox=0.0105, tris=1500, uv=1.1, kage=0.5)
    P0, N0 = [], []
    for s in (1, -1):
        p, n = noseru(zen, [(s * 0.215, 1.62, 0.5)], 0.075)
        d = n[0] * 0.75 + np.array([s * 0.02, 0.1, 0.5])
        d /= np.linalg.norm(d)
        R = muki(d) @ np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]], np.float32)  # わの 穴を 前へ
        o.tasu(wa(p[0] - d * 0.03, 0.143, 0.045, R=R, tate=1.5), "#6b3d26", "atama", 0.0, 0.004)
        o.tasu(wa(p[0] + d * 0.03, 0.14, 0.036, R=R, tate=1.1), "#858b95", "atama", 0.0, 0.004)
        lens = tama(p[0] + d * 0.012, (0.13, 0.13, 0.045), R=muki(d))
        M, c0 = muki(d), p[0]

        def garasu(P, N, M=M, c0=c0):
            q = (P - np.float32(c0)) @ M
            u, v = q[:, 0] / 0.13, q[:, 1] / 0.13
            c = rgb("#6fb6e6") + (rgb("#d9f1ff") - rgb("#6fb6e6")) * nami(v - u * 0.35, -0.8, 0.9)[:, None]
            for e, wd in ((0.12, 0.17), (-0.3, 0.07)):
                c = c + (rgb("#ffffff") - c) * (1 - nami(np.abs(u * 0.8 + v * 0.6 - e), wd, wd + 0.06))[:, None] * 0.9
            return c

        o.tasu(lens, garasu, "atama", 0.0, 0.003)
        P0.append(p[0])
        N0.append(d)
    o.tasu(himo([P0[0] + (-0.13, 0.0, 0.0), (P0[0] + P0[1]) / 2 + (0, 0.015, 0.02), P0[1] + (0.13, 0.0, 0.0)], [0.026, 0.03, 0.026], 8), "#6b3d26", "atama", 0.004, 0.004)
    for s in (1, -1):  # ゴムの バンド
        o.tasu(obi(zen, [(s * 0.34, 1.6, 0.42), (s * 0.5, 1.5, 0.2), (s * 0.5, 1.42, -0.05), (s * 0.3, 1.36, -0.34), (0, 1.34, -0.4)], 0.085, 0.045, 22, off=0.062), "#5a3220", "atama", 0.0, 0.004)
        p, n = noseru(zen, [(s * 0.45, 1.54, 0.3)], 0.08)
        o.tasu(tama(p[0], (0.03, 0.05, 0.02), R=muki(n[0])), "#c9ccd2", "atama", 0.0, 0.003)
    kata.append(o)
    kata += lr(lambda s: medama("me" + na(s), b, (s * 0.205, 1.31), (0.108, 0.13), (s * 0.35, 0.05, 1), iro="#1f5f9e", hikari="#5fb4e0", hitomi="#0d2238", fuchi="#17324d", shiro="#ffffff"))
    hone = {
        "ne": (None, (0, 0, 0)),
        "karada": ("ne", (0, 0.72, 0)),
        "atama": ("karada", (0, 1.02, 0.08)),
        "ago": ("atama", (0, 1.13, 0.52)),
        "mimiR": ("atama", (0.52, 1.14, 0.2)),
        "mimiL": ("atama", (-0.52, 1.14, 0.2)),
        "meR": ("atama", tuple(kata[-2].at)),
        "meL": ("atama", tuple(kata[-1].at)),
        "haneR": ("karada", (0.42, 0.98, -0.06)),
        "haneL": ("karada", (-0.42, 0.98, -0.06)),
        "sakiR": ("haneR", (0.78, 1.1, -0.12)),
        "sakiL": ("haneL", (-0.78, 1.1, -0.12)),
        "o": ("karada", (0, 0.6, -0.4)),
        "ashiR": ("karada", (0.17, 0.32, -0.02)),
        "ashiL": ("karada", (-0.17, 0.32, -0.02)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.06}
