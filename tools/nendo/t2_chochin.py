# 2年・漢字 チョウドロン：ももいろの ちょうちん おばけ。わで つり下がって、ふさが ゆれる
import numpy as np
from bui import lr, medama, mazeiro, na, nami, tate
from nendo import Kata, himo, mazeru, rgb, tama, tsutsu, wa

P0, P1, P2, DAI = "#ee4f8b", "#ff86b3", "#ffe3e6", "#ff8a6b"
C = (0, 1.24, 0)


def tsukuru():
    b = Kata("karada", vox=0.0135, tris=2300, kage=0.55)
    hone_ = 10  # ほねの 数

    def iro(P, N):
        y = (P[:, 1] - C[1]) / 0.54
        c = mazeiro(P1, P0, nami(np.abs(y + 0.05), 0.3, 1.0))
        hi = np.exp(-(((y + 0.02) / 0.52) ** 2)) * (0.3 + 0.7 * nami(N[:, 2], 0.1, 1.0))  # 中の あかり
        c = mazeiro(c, P2, hi * 0.95)
        a = np.arctan2(P[:, 0], P[:, 2]) / (2 * np.pi) * hone_ + 0.5
        g = np.abs(a % 1 - 0.5) * 2 * np.pi / hone_ * np.hypot(P[:, 0], P[:, 2])
        return mazeiro(c, "#c94377", (1 - nami(g, 0.004, 0.013)) * 0.75)

    b.tasu(tama(C, (0.66, 0.545, 0.66)), iro, "karada")

    def fukura(P):  # ほねと ほねの 間の 紙が ふくらむ
        a = np.arctan2(P[:, 0], P[:, 2]) / 2 * hone_
        r = np.hypot(P[:, 0], P[:, 2])
        return -0.03 * np.sqrt(np.abs(np.cos(a)) + 1e-4) * nami(r, 0.15, 0.5)

    b.deko(fukura)
    # 上と 下の わく
    w = Kata("waku", vox=0.0115, tris=1500, kage=0.5)
    dai = tate(0.45, 1.78, "#f0744f", "#ff9a78")
    w.tasu(tsutsu((0, 1.805, 0), 0.28, 0.262, 0.15, r=0.04), dai, "karada", 0, 0.004)
    w.tasu(tsutsu((0, 0.69, 0), 0.232, 0.255, 0.14, r=0.04), dai, "karada", 0, 0.004)
    w.tasu(wa((0, 2.075, 0), 0.15, 0.062, (90, 0, 0), tate=1.05), tate(1.9, 2.28, P0, "#ff9cba"), "wa", 0.03, 0.02)
    # ふさ
    w.tasu(himo([(0, 0.64, 0), (0, 0.5, 0)], [0.021, 0.021], 4), "#d96a24", "fusa", 0, 0.004)
    f = Kata("fusa", vox=0.0095, tris=900, kage=0.5)
    f.tasu(tama((0, 0.485, 0), (0.082, 0.074, 0.082)), "#f79a34", "fusa", 0, 0.004)
    f.tasu(tsutsu((0, 0.415, 0), 0.07, 0.056, 0.05, r=0.014), "#d9601c", "fusa", 0.008, 0.004)

    def ito(P, N):
        a = np.arctan2(P[:, 0], P[:, 2])
        c = mazeiro("#f78a2c", "#e0541c", nami(0.4 - P[:, 1], 0.02, 0.36))
        return mazeiro(c, "#a83a10", nami(np.abs(np.sin(a * 6.5 + P[:, 1] * 3)), 0.86, 1.0) * 0.6)

    f.tasu(tsutsu((0, 0.205, 0), 0.132, 0.066, 0.39, r=0.024), ito, ["fusa2"], 0.012, 0.01)
    f.deko(lambda P: 0.007 * np.sin(np.arctan2(P[:, 0], P[:, 2]) * 13 + P[:, 1] * 6) * nami(0.41 - P[:, 1], 0.0, 0.1))
    f.q[-1]["b"] = "fusa2"
    kata = [b, w, f]
    kata += lr(lambda s: medama("me" + na(s), b, (s * 0.238, 1.265), (0.145, 0.158), (s * 0.4, 0, 1), iro="#8a2852", hikari="#f59cbf", hitomi="#431126", fuchi="#a83767", shiro="#ffffff", tris=230, kuro=0.38, deru=0.4, iris=(0.64, 0.72), teri=0.25))
    hone = {
        "ne": (None, (0, 0, 0)),
        "karada": ("ne", (0, 1.92, 0)),
        "wa": ("karada", (0, 1.9, 0)),
        "meR": ("karada", tuple(kata[-2].at)),
        "meL": ("karada", tuple(kata[-1].at)),
        "fusa": ("karada", (0, 0.62, 0)),
        "fusa2": ("fusa", (0, 0.42, 0)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.04, "takasa": 1.95}
