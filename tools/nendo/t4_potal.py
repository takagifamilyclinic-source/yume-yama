# 4年・理科 ポタール：水の しずく。氷の かんむりと、頭から 出る ゆげ
import numpy as np
from bui import lr, maru, medama, mazeiro, na, nami, sen, suishou, tate, togari, tsuya, warai
from nendo import A, Kata, Kesshou, himo, muki, rgb, rot, tama


def tsukuru():
    b = Kata("karada", vox=0.0135, tris=2300, kage=0.35)

    def mizu(P, N):  # まん中は 明るく、ふちと 下は こい 青。下の ふちに 光が たまる
        c = mazeiro("#4aa9e2", "#8bdcf6", nami(P[:, 1], 0.2, 1.05))
        c = mazeiro(c, "#b4ecfb", np.exp(-(((P[:, 0] / 0.34) ** 2 + ((P[:, 1] - 0.72) / 0.36) ** 2))) * nami(N[:, 2], 0.2, 0.9) * 0.55)
        c = mazeiro(c, "#3c97d6", nami(-N[:, 1], 0.15, 0.85) * 0.75)
        return mazeiro(c, "#a9e9fb", np.exp(-(((P[:, 1] - 0.24) / 0.045) ** 2)) * 0.5)

    b.tasu(tama((0, 0.66, 0), (0.55, 0.52, 0.53)), mizu, "karada")
    b.tasu(himo([(0, 0.7, 0), (0, 1.02, 0), (0, 1.3, 0)], [0.47, 0.29, 0.1], 12), mizu, "karada", 0.12, 0.05)
    for s in (1, -1):
        # うで：ひれの ような 手
        t = "te" + na(s)
        b.tasu(himo([(s * 0.46, 0.68, 0.03), (s * 0.6, 0.57, 0.06), (s * 0.7, 0.49, 0.09)], [(0.125, 0.09), (0.09, 0.07), (0.085, 0.058)], 12, side=(0.5 * s, 1, 0)), mizu, t, 0.07, 0.04)
        for dx, dy, z in ((0.125, 0.015, 0.0), (0.105, -0.05, 0.03), (0.045, -0.085, 0.04)):
            b.tasu(himo([(s * 0.7, 0.5, 0.09), (s * (0.71 + dx), 0.49 + dy, 0.09 + z)], [0.05, 0.03], 5), mizu, t, 0.03, 0.02)
        a = "ashi" + na(s)
        b.tasu(himo([(s * 0.21, 0.3, 0.0), (s * 0.22, 0.1, 0.01)], [0.11, 0.095], 6), mizu, a, 0.06, 0.04)
        b.tasu(tama((s * 0.225, 0.075, 0.07), (0.11, 0.075, 0.15)), mizu, a, 0.05, 0.03)
        maru(b, (s * 0.345, 0.555), (0.075, 0.042), "#c6f1fd", 0.85, 0.02)
        q = [b.hada((s * x, y, 3), (0, 0, -1), 6)[0] for x, y in ((0.15, 0.935), (0.2, 0.96), (0.26, 0.945))]
        b.nuru(himo(q, [0.007, 0.012, 0.006], 10), "#1e6a96", 0.006)
        tsuya(b, (s * 0.24, 0.045), (0.03, 0.016), 0.6)
    warai(b, (0, 0.55), 0.135, 0.115, c="#1c5480", shita="#5fa9cf", fukasa=0.035)
    tsuya(b, (-0.285, 1.0), (0.05, 0.095), 0.95, 38)
    tsuya(b, (-0.36, 0.86), (0.026, 0.038), 0.9, 30)
    tsuya(b, (0.26, 1.02), (0.03, 0.055), 0.75, -38)
    tsuya(b, (0.38, 0.4), (0.028, 0.055), 0.7, 40)
    tsuya(b, (0, 0), (0.05, 0.1), 0.7, 0, o=(0.2, 1.0, -3), d=(0, 0, 1))
    kata = [b]
    # ゆげ：かんむりの 上に うかぶ 白い 雲
    y = Kata("yuge", vox=0.0145, tris=1250, kage=0.5)
    kumo = lambda P, N: mazeiro(mazeiro("#aab2e0", "#e4eafb", nami(N[:, 1] + 0.25 * N[:, 2], -0.6, 0.35)), "#f7faff", nami(P[:, 1], 2.0, 2.35) * 0.7)
    for x, yy, z, r in ((0, 2.14, 0, 0.23), (0.2, 2.08, 0.03, 0.17), (-0.2, 2.09, 0.02, 0.175), (0.34, 2.02, 0, 0.125), (-0.34, 2.03, -0.01, 0.13), (0.1, 1.99, 0.15, 0.15), (-0.12, 1.99, 0.13, 0.15), (0.0, 2.0, -0.16, 0.16), (0.12, 2.27, 0.0, 0.155), (-0.1, 2.31, 0.02, 0.15), (0.26, 2.2, -0.03, 0.115), (-0.27, 2.21, 0.0, 0.12)):
        y.tasu(tama((x, yy, z), r), kumo, "yuge", 0.025, 0.02)
    y.tasu(himo([(0.0, 1.95, 0), (0.05, 1.83, 0.02), (-0.03, 1.72, 0.02), (0.015, 1.62, 0)], [(0.08, 0.06), (0.052, 0.04), (0.04, 0.03), (0.01, 0.01)], 18), kumo, "yuge0", 0.04, 0.03)
    kata.append(y)
    # 氷の かんむり
    kori = suishou("#5c9fd0", "#97cfec", "#cdeefb", sen_="#ffffff", takasa=(1.1, 1.62), hosoi=0.012)
    rs = np.random.RandomState(4)
    for i in range(6):
        a = np.pi / 3 * i
        e = np.array([np.sin(a), 0, np.cos(a)])
        R = muki(e) @ rot(15)
        h = 0.225 if i == 0 else 0.165
        kata.append(Kesshou(f"kori{i}", togari(e * 0.205 + (0, 1.17 + h * 0.72, 0), R, 0.088 if i == 0 else 0.078, h, 0.05, 6, 0.4, 0.16, 0.08, i + 1), kori, "kanmuri", uv=0.9))
        a += np.pi / 6
        e = np.array([np.sin(a), 0, np.cos(a)])
        kata.append(Kesshou(f"kod{i}", togari(e * 0.2 + (0, 1.24, 0), muki(e) @ rot(10), 0.055, 0.115, 0.036, 5, 0.38, 0.2, 0.1, i + 9), kori, "kanmuri", uv=0.8))
    kata += lr(lambda s: medama("me" + na(s), b, (s * 0.205, 0.735), (0.098, 0.12), (s * 0.4, 0.05, 1), iro="#17567f", hikari="#55bfe2", hitomi="#0b2f49", fuchi="#1f6791", shiro="#ffffff", tris=230, kuro=0.5))
    hone = {
        "ne": (None, (0, 0, 0)),
        "karada": ("ne", (0, 0.3, 0)),
        "kanmuri": ("karada", (0, 1.18, 0)),
        "yuge0": ("kanmuri", (0, 1.62, 0)),
        "yuge": ("yuge0", (0, 1.95, 0)),
        "meR": ("karada", tuple(kata[-2].at)),
        "meL": ("karada", tuple(kata[-1].at)),
        "teR": ("karada", (0.47, 0.75, 0.02)),
        "teL": ("karada", (-0.47, 0.75, 0.02)),
        "ashiR": ("ne", (0.21, 0.28, 0)),
        "ashiL": ("ne", (-0.21, 0.28, 0)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.05, "takasa": 2.05}
