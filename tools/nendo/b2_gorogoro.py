# 2年の ぬし ゴロゴロック：青い 岩の 王さま。体から 水しょうが はえて いる
import numpy as np
from bui import KIN, iwa, kanmuri, lr, maru, medama, mazeiro, na, nami, suishou, togari, tsuya
from nendo import A, Kata, Kesshou, himo, mazeru, muki, rot, smax, tama

C, R0 = A((0, 1.1, 0)), 0.76
I0, I1, I2, KO = "#2f4f86", "#5a85c0", "#93bbe8", "#233d64"
MIZU = suishou("#0a4fb4", "#149fe4", "#74e2ff", hosoi=0.011, seed=1)
MURA = suishou("#4420a4", "#7f52e2", "#bfa0ff", hosoi=0.011, seed=2)
MOMO = suishou("#8a22ac", "#d25ce6", "#ffb4fb", hosoi=0.011, seed=3)


def kuchi(x):  # 口の 線の 高さ：にっこり。はしが くるっと 上がる
    a = np.abs(x)
    return np.interp(a, [0, 0.12, 0.24, 0.31, 0.345, 0.38, 0.46, 0.58, 0.72, 0.9], [0.965, 0.975, 1.005, 1.045, 1.075, 1.03, 0.99, 1.0, 1.05, 1.1])


def tsukuru():
    rs = np.random.RandomState(11)
    d = rs.normal(size=(17, 3))
    seeds = C + d / np.linalg.norm(d, axis=1, keepdims=True) * R0
    ishi = iwa(I0, I1, I2, seeds, wakare=0.34)
    b = Kata("karada", vox=0.0155, tris=2500, uv=1.15, kage=0.7)
    ue_ = lambda P: P[:, 1] - np.where(P[:, 2] > -0.1, kuchi(P[:, 0]), 1.08)

    def iro(P, N):
        c = ishi(P, N)
        c = mazeiro(c, "#7da9dc", nami(ue_(P), 0.0, 0.05) * nami(P[:, 2], 0.0, 0.3) * 0.5)  # 顔は 明るく
        return mazeiro(c, "#1d3a58", (1 - nami(np.abs(ue_(P) + 0.004), 0.006, 0.02)) * nami(P[:, 2], 0.0, 0.25))

    b.tasu(tama(C, (R0, R0, R0 * 0.96)), iro, "karada")
    b.deko(lambda P: -0.045 * nami(ue_(P), -0.008, 0.012) * nami(P[:, 2], -0.35, 0.15) * (1 - nami(P[:, 1], 1.35, 1.75)))  # 顔が 口の 上に せり出す
    b.deko(lambda P: 0.05 * np.exp(-(((np.abs(P[:, 0]) - 0.31) / 0.17) ** 2 + ((P[:, 1] - 1.27) / 0.17) ** 2)) * nami(P[:, 2], 0.2, 0.5))  # 目の くぼみ
    for s in (1, -1):
        maru(b, (s * 0.31, 1.31), (0.18, 0.18), "#2d4d80", 0.55, 0.04)
        for x, y, r, w in ((0.43, 1.1, 0.022, 0.8), (0.5, 1.13, 0.012, 0.7)):
            tsuya(b, (s * x, y), (r * 1.5, r), w)
    for x, y, w, h, ro in ((0.6, 1.33, 0.04, 0.03, 40), (0.06, 0.62, 0.055, 0.03, 12), (-0.3, 0.6, 0.02, 0.016, 0), (0.33, 0.93, 0.02, 0.014, 0), (0.1, 1.62, 0.02, 0.015, 0)):  # 小さい へこみ
        maru(b, (x, y), (w, h), KO, 0.8, 0.008, ro=ro)
    tsuya(b, (-0.2, 1.62), (0.05, 0.03), 0.85, 25)
    tsuya(b, (0.0, 0.9), (0.075, 0.02), 0.6, 0)
    kata = [b]
    # まゆ
    m = Kata("mayu", vox=0.0115, tris=360, kage=0.5)
    for s in (1, -1):
        q = [b.hada((s * x, y, 3), (0, 0, -1), 6)[0] + (0, 0, 0.012) for x, y in ((0.2, 1.545), (0.33, 1.585), (0.45, 1.525))]
        m.tasu(himo(q, [(0.05, 0.055), (0.066, 0.07), (0.05, 0.055)], 12), lambda P, N: mazeiro("#345a92", "#6494cc", nami(N[:, 1], -0.4, 0.7)), "mayu" + na(s), 0.0, 0.01)
    kata.append(m)
    # うで・こぶし・足（岩を つんだ）
    t = Kata("teashi", vox=0.0155, tris=2900, uv=0.95, kage=0.8)
    ishi2 = iwa(I0, I1, I2, [(s * x, y, z) for s in (1, -1) for x, y, z in ((0.78, 1.36, 0.2), (0.98, 1.2, 0.1), (0.86, 1.1, 0.25), (1.18, 1.0, 0.1), (0.9, 0.95, 0.32), (1.1, 0.78, 0.3), (0.98, 0.7, -0.1), (0.95, 0.5, 0.36), (0.3, 0.4, 0.2), (0.5, 0.25, 0.28), (0.42, 0.08, 0.32), (0.25, 0.1, 0.25))], wakare=0.3, takasa=(-0.2, 1.4))
    for s in (1, -1):
        k, u, a = "kata" + na(s), "ude" + na(s), "ashi" + na(s)
        t.tasu(tama((s * 0.87, 1.23, 0.02), (0.225, 0.27, 0.245), (0, 0, s * 14)), ishi2, k, 0.015, 0.01)
        t.tasu(tama((s * 1.03, 0.87, 0.09), (0.26, 0.325, 0.275), (-6, 0, s * 8)), ishi2, u, 0.015, 0.01)
        t.tasu(tama((s * 0.995, 0.54, 0.17), (0.205, 0.175, 0.2)), ishi2, u, 0.02, 0.01)
        for dx, dy, dz in ((-0.105, -0.055, 0.12), (0.0, -0.085, 0.15), (0.105, -0.055, 0.12)):  # ゆび 3本
            t.tasu(tama((s * 0.995 + dx * 1.1, 0.54 + dy, 0.18 + dz), (0.076, 0.098, 0.08)), ishi2, u, 0.014, 0.01)
        for x, y, z, r in ((0.36, 0.38, 0.03, (0.18, 0.15, 0.18)), (0.47, 0.27, 0.12, (0.12, 0.1, 0.12)), (0.36, 0.2, 0.04, (0.2, 0.13, 0.2)), (0.47, 0.095, 0.14, (0.155, 0.095, 0.17)), (0.29, 0.1, 0.12, (0.15, 0.1, 0.18))):
            t.tasu(tama((s * x, y, z), r), ishi2, a, 0.015, 0.01)
        for p, r in (((0.86, 1.36), 0.03), ((1.03, 1.03), 0.034), ((0.5, 0.31), 0.022), ((0.48, 0.14), 0.024)):
            tsuya(t, (s * p[0], p[1]), (r, r * 1.25), 0.75, s * 20)
    kata.append(t)

    # 水しょう：岩から つき出す。まわりの 岩に 光が うつる
    def haeru(moto, o, d, w, h, c, hone, ne=0.35, ro=(0, 0, 0), i=[0], glow="#5fe4ff", kazu=5):
        p, n = moto.hada(o, d, 6)
        i[0] += 1
        M = muki(n, (0, 1, 0.01)) @ rot(*ro)  # n の 向きへ、ro だけ ねかせる
        ax = M[:, 1]
        kata.append(Kesshou(f"sui{i[0]}", togari(p + ax * h * (1 - 2 * ne) + n * w * 0.12, M, w, h, w * 0.8, kazu, 0.3, 0.22, 0.1, i[0] + 3), c, hone, uv=0.95, kage=0.15))
        moto.nuru(tama(p, (h * 0.85,) * 3), glow, h * 0.4, 0.3)

    mazaru = lambda P, N, e, m, e2: mazeiro(MIZU(P, N, e, m, e2), MURA(P, N, e, m, e2), nami(P[:, 1] + P[:, 0] * 0.3, 0.72, 1.0))
    haeru(b, (1.6, 2.7, 0.3), (-0.62, -0.62, -0.1), 0.14, 0.3, MIZU, "karada", 0.3, (62, 0, 0))
    haeru(b, (2.4, 2.1, 0.9), (-0.8, -0.42, -0.3), 0.07, 0.14, MURA, "karada", 0.3, (55, 0, -20), glow="#a98cff")
    haeru(b, (-1.8, 2.5, -0.4), (0.66, -0.58, 0.18), 0.145, 0.3, lambda P, N, e, m, e2: mazeiro(MIZU(P, N, e, m, e2), MURA(P, N, e, m, e2), nami(-P[:, 0], 0.55, 0.8)), "karada", 0.3, (60, 0, 10), glow="#8f9cff")
    haeru(b, (-0.44, 0.76, 3), (0, 0, -1), 0.09, 0.2, MIZU, "karada", 0.45, (8, 0, 28))
    haeru(b, (0.42, 0.76, 3), (0, 0, -1), 0.105, 0.27, mazaru, "karada", 0.45, (8, 0, -28), glow="#a06cff")
    haeru(b, (0.2, 0.75, 3), (0, 0, -1), 0.048, 0.095, MIZU, "karada", 0.4, (8, 0, -8))
    haeru(b, (0.2, 0.55, 3), (0, 0, -1), 0.038, 0.075, MOMO, "karada", 0.4, (8, 0, -12), glow="#d77cff")
    haeru(t, (-1.12, 0.96, 3), (0, 0, -1), 0.075, 0.165, MIZU, "udeL", 0.4, (14, 0, 6))
    haeru(t, (1.13, 0.95, 3), (0, 0, -1), 0.075, 0.165, MOMO, "udeR", 0.4, (14, 0, -8), glow="#d77cff")
    kata.append(kanmuri("kanmuri", (0, 1.82, 0.02), 0.25, 0.335, 0.4, 8, (4, 0, 0), tani=0.44, hone="kanmuri", tris=760))
    kata += lr(lambda s: medama("me" + na(s), b, (s * 0.305, 1.245), (0.142, 0.138), (s * 0.24, 0.0, 1), iro="#a8640e", hikari="#ffd34a", hitomi="#2a1408", fuchi="#6b3c0e", shiro="#ffdf9e", tris=260, kuro=0.46, iris=(0.76, 0.8), deru=0.5))
    hone = {
        "ne": (None, (0, 0, 0)),
        "karada": ("ne", (0, 0.42, 0)),
        "kanmuri": ("karada", (0, 1.83, 0.02)),
        "meR": ("karada", tuple(kata[-2].at)),
        "meL": ("karada", tuple(kata[-1].at)),
        "mayuR": ("karada", (0.32, 1.52, 0.7)),
        "mayuL": ("karada", (-0.32, 1.52, 0.7)),
        "kataR": ("karada", (0.72, 1.3, 0.0)),
        "kataL": ("karada", (-0.72, 1.3, 0.0)),
        "udeR": ("kataR", (0.94, 1.08, 0.05)),
        "udeL": ("kataL", (-0.94, 1.08, 0.05)),
        "ashiR": ("ne", (0.36, 0.42, 0.02)),
        "ashiL": ("ne", (-0.36, 0.42, 0.02)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.03}
