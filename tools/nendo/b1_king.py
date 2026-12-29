# 1年の ぬし キングドングリン：ドングリンの 王様。おこると かんむりが ずれる
import numpy as np
from bui import kanmuri, kinzoku, lr, maru, mazeiro, na, nami, tsuya, warai
from nendo import A, Kata, awase, himo, smax, tama
from t1_donguri import me, tare, zerii


def tsukuru():
    c = zerii((0.1, 0.5, 1.1, 1.7), (0.0, 0.62, 0.6), (0.34, 0.2), ("#e23a08", "#e8560a", "#f07a12", "#ef7012"), 0.7, 0.5)
    ue_iro = zerii((0.4, 0.8, 1.3, 1.7), (0.0, 1.25, 0.5), (0.45, 0.3), ("#ec500a", "#f06a0e", "#f58e1c", "#f06a14"), 0.6, 0.5)
    b = Kata("karada", vox=0.0155, tris=3900, uv=1.0, kage=0.5)
    dou = tama((0, 0.58, 0), (0.67, 0.58, 0.55))
    atama = tama((0, 1.17, 0), (0.575, 0.55, 0.5))
    b.tasu(dou, c, "karada")
    b.tasu(tama((0, 0.2, 0), (0.61, 0.2, 0.5)), c, "karada", 0.12, 0.05)
    aka = lambda P, N: mazeiro(mazeiro("#dc140c", "#f22d12", nami(N[:, 1], -0.2, 0.9)), "#ff6a4a", nami(N[:, 1], 0.88, 1.0) * 0.55)
    tare(b, aka, "suso", 6, 0.575, 0, 0.5, 5, 0.06, 0.2, 0.135, 0.82, nobi=0.215)
    # 上から とろりと かかった ゼリー（前は 大きく たれて、うしろは なみなみ）
    zen = awase(dou, atama, k=0.3)
    sizuku = ((-0.62, 0.21, 0.22), (0.64, 0.18, 0.3), (1.25, 0.16, 0.06), (-1.25, 0.16, 0.06))

    def heri(P):  # かかった ゼリーの 下の はしの 高さ
        a = np.arctan2(P[:, 0], P[:, 2])
        y = 0.85 + 0.03 * np.cos(a * 13) * nami(np.abs(a), 0.9, 1.3)
        for m, w, d in sizuku:
            y = y - d * np.exp(-(np.abs((a - m) / w) ** 3.2)) - 0.085 * np.exp(-(((a - m) / (w * 2.1)) ** 2))
        return y

    ue_ = lambda P, N: mazeiro(ue_iro(P, N), "#ee3a10", (1 - nami(P[:, 1] - heri(P), 0.0, 0.1)) * 0.75)  # はしは あつくて こい 色
    b.tasu(lambda P: smax(zen(P) - 0.05, (heri(P) - P[:, 1]) * 0.7, 0.055), ue_, "atama", 0.02, 0.012)
    # うで：ひれの ような、たれた うで
    te_iro = lambda P, N: mazeiro(c(P, N), "#f58c1c", np.full(len(P), 0.4))
    for s in (1, -1):
        t = "te" + na(s)
        b.tasu(himo([(s * 0.46, 1.02, 0.0), (s * 0.68, 0.86, 0.03), (s * 0.8, 0.64, 0.05), (s * 0.84, 0.5, 0.06)], [(0.16, 0.13), (0.165, 0.115), (0.165, 0.1), (0.12, 0.075)], 18, side=(0.3 * s, 0.3, 1)), te_iro, t, 0.08, 0.05)
        maru(b, (s * 0.435, 1.12), (0.13, 0.095), "#f52f42", 0.62, 0.085)
    b.nokosu(lambda P: 0.004 - P[:, 1], 0.05)
    warai(b, (0, 1.085), 0.18, 0.115, c="#8a1a10", shita="#f58a84", fukasa=0.045, sori=0.26)
    # つやつや
    maru(b, (-0.1, 1.56), (0.22, 0.09), "#ffe9c6", 0.75, 0.08, ro=12)
    maru(b, (0.37, 1.5), (0.07, 0.16), "#ffdcae", 0.5, 0.07, ro=26)
    maru(b, (0, 0), (0.2, 0.09), "#ffe9c6", 0.75, 0.08, o=(0.1, 1.58, -3), d=(0, 0, 1))
    maru(b, (-0.13, 0.62), (0.07, 0.13), "#ffdcae", 0.7, 0.05, ro=6)
    for s in (1, -1):
        maru(b, (0, 0), (0.06, 0.2), "#ffdcae", 0.4, 0.06, o=(s * 3, 1.3, -0.12), d=(-s, 0, 0))
    for at, r, ro, a in (((-0.22, 1.58), (0.07, 0.03), 26, 0.8), ((-0.44, 1.4), (0.022, 0.05), -20, 0.6), ((-0.18, 0.63), (0.022, 0.05), 8, 0.7), ((0.43, 0.6), (0.02, 0.06), 14, 0.5)):
        tsuya(b, at, r, a, ro)
    for s, a, w in ((1, 0.52, 0.07), (-1, 0.52, 0.07)):
        tsuya(b, (s * np.sin(a) * 0.62, 0.2), (w, 0.022), 0.75)
    kata = [b]
    AT, RO = (0.19, 1.68, 0.0), (0, 0, -12)
    kin = kinzoku("#7f5414", "#c4912c", "#e6bd55", "#fff0b8", tsuya=0.6)
    kata.append(kanmuri("kanmuri", AT, 0.27, 0.32, 0.29, 8, RO, tani=0.5, c=kin, hone="kanmuri", tris=1300, atsu=0.038, fuchi=0.034, tama_=0.036, houseki=[(k * 45, 0.32, (0.045, 0.049), "#b40c0c") for k in range(8)] + [(k * 45 + 22.5, 0.2, (0.019, 0.019), "#b40c0c") for k in range(8)]))
    kata += lr(lambda s: me(s, b, (0.235, 1.33), (0.094, 0.106), (0.34, 0.04), "#061a5c", "#0c2d8f", "#2f62d6", 0.27))
    hone = {
        "ne": (None, (0, 0, 0)),
        "suso": ("ne", (0, 0.1, 0)),
        "karada": ("ne", (0, 0.3, 0)),
        "atama": ("karada", (0, 0.9, 0)),
        "kanmuri": ("atama", AT),
        "meR": ("atama", tuple(kata[-2].at)),
        "meL": ("atama", tuple(kata[-1].at)),
        "teR": ("karada", (0.5, 1.0, 0.0)),
        "teL": ("karada", (-0.5, 1.0, 0.0)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.07}
