# 5年・算数 クリスタロン：水しょうの ゴーレム。ばらばらの 水しょうが、うかんで 人の 形に なって いる
import numpy as np
from bui import genseki, mazeiro, na, nami, suishou, togari
from nendo import A, F, Kesshou, himo, muki, rot

IRO = suishou("#1a6ec0", "#48a8e6", "#a0e4fb", "#ffffff", hosoi=0.0125, takasa=(0.1, 1.9))
USUI = suishou("#2a85cd", "#5cbaec", "#a6e5fb", "#ffffff", hosoi=0.009)
HOU = suishou("#0a4f9e", "#1599c9", "#6ff2ee", "#f2ffff", hosoi=0.011, seed=2)
HOU2 = suishou("#08808c", "#1fcfb4", "#a6ffe2", "#f2ffff", hosoi=0.011, seed=4)


def ryou(p):  # 左右 りょうほうに
    return [(s * x, y, z) for x, y, z in p for s in ((1, -1) if x else (1,))]


def tsukuru():
    # 顔：前は 1まいの 大きな 面。まん中が すこし 前へ
    z = 0.5
    mae = [(0.27, 1.53, z - 0.03), (0.45, 1.27, z - 0.045), (0.31, 0.98, z - 0.03), (0, 0.85, z - 0.0)]
    a = Kesshou("atama", ryou(mae + [(0, 2.02, 0.03), (0.44, 1.6, 0.1), (0.6, 1.32, 0.08), (0.5, 0.98, 0.02), (0.34, 1.56, -0.36), (0.42, 1.25, -0.42), (0.28, 0.93, -0.34), (0, 0.8, 0.12), (0, 1.62, -0.42)]), IRO, "atama", uv=1.25, kage=0.3)

    def kuchi(x):  # ぎざぎざの 口
        return np.interp(x, [-0.36, -0.25, -0.1, 0.1, 0.25, 0.36], [1.0, 1.085, 0.995, 1.085, 0.995, 1.07])

    mae_ = lambda P: 0.36 - P[:, 2]
    a.nuru(lambda P: np.maximum(P[:, 1] - kuchi(P[:, 0]), mae_(P)), "#8fdcf8", 0.004, 0.5)
    a.nuru(lambda P: np.maximum(np.maximum(np.abs(P[:, 1] - kuchi(P[:, 0])) - 0.013, mae_(P)), np.abs(P[:, 0]) - 0.36), "#144f80", 0.004)
    a.nuru(lambda P: np.maximum(np.maximum(np.abs(P[:, 1] - kuchi(P[:, 0]) + 0.024) - 0.009, mae_(P)), np.abs(P[:, 0]) - 0.35), "#ffffff", 0.004, 0.9)
    kata = [a]

    def ishi(name, x, y, w, h, c, hone, kazu=6, d=0.05):  # 顔に うめた ほう石。面から 出た カットの 山
        p, n = a.hada((x, y, 3), (0, 0, -1))
        R = muki(n)
        q = []
        for i in range(kazu):
            t = 2 * np.pi * (i + 0.5) / kazu
            for k, zz in ((1.0, -0.03), (1.0, 0.012), (0.55, d)):
                q.append((np.sin(t) * w * k, np.cos(t) * h * k, zz))
        k = Kesshou(name, A(p) + A(q) @ A(R).T, c, hone, uv=1.7, kage=0.0)
        k.at = p
        for g, col, al in ((1.2, "#175c8c", 0.95),):  # まわりの こい ふち
            def fuchi(P, g=g):
                v = (P - A(p)) @ R
                t = np.arctan2(v[:, 0], v[:, 1])
                m = np.pi / kazu
                r = np.hypot(v[:, 0] / w, v[:, 1] / h) * np.cos(((t) % (2 * m)) - m) / np.cos(m)
                return np.maximum((r - g) * min(w, h), np.abs(v[:, 2]) - 0.05)

            a.nuru(fuchi, col, 0.005, al)
        return k

    me = [ishi("me" + na(s), s * 0.222, 1.235, 0.094, 0.108, HOU, "me" + na(s)) for s in (1, -1)]
    kata += me + [ishi("hitai", 0, 1.43, 0.058, 0.1, HOU2, "atama")]
    # 頭の よこの 水しょう
    for s in (1, -1):
        kata.append(Kesshou("mimi" + na(s), genseki((s * 0.6, 1.68, -0.02), rot(0, s * 20, -s * 26), 0.19, 0.28, 0.15, 5, 0.1, 3), USUI, "mimi" + na(s)))
    # むね・こし
    kata.append(Kesshou("karada", ryou([(0.4, 0.86, 0.12), (0.36, 0.86, -0.22), (0.0, 0.88, 0.32), (0.41, 0.68, 0.04), (0.27, 0.62, 0.27), (0.2, 0.42, 0.13), (0.0, 0.36, 0.17), (0.24, 0.45, -0.17), (0.0, 0.52, -0.28), (0, 0.6, 0.33)]), IRO, "karada", uv=1.0))
    kata.append(Kesshou("koshi", ryou([(0.24, 0.42, 0.08), (0.2, 0.42, -0.13), (0.0, 0.42, 0.18), (0.13, 0.26, 0.08), (0.0, 0.21, 0.06), (0.12, 0.27, -0.08), (0, 0.4, -0.17)]), USUI, "koshi", uv=0.9))
    for s in (1, -1):
        h = na(s)
        kata.append(Kesshou("kata" + h, genseki((s * 0.56, 0.86, 0.02), rot(0, s * 20, s * 28), 0.165, 0.19, 0.15, 5, 0.1, 7, 0.0), USUI, "kata" + h, uv=0.95))
        kata.append(Kesshou("ude" + h, genseki((s * 0.75, 0.55, 0.12), rot(-8, s * 12, s * 10), 0.235, 0.33, 0.2, 5, 0.1, 12), IRO, "ude" + h, uv=1.0))
        kata.append(Kesshou("te" + h, genseki((s * 0.81, 0.19, 0.18), rot(174, 0, s * 8), 0.15, 0.165, 0.135, 4, 0.08, 15, -0.42), USUI, "ude" + h, uv=0.8))
        kata.append(Kesshou("yubi" + h, genseki((s * 0.6, 0.28, 0.26), rot(174, 0, -s * 8), 0.085, 0.115, 0.078, 4, 0.06, 19, -0.2), USUI, "ude" + h, uv=0.8))
        kata.append(Kesshou("ashi" + h, genseki((s * 0.24, 0.225, 0.07), rot(0, s * 14, 0), 0.165, 0.225, 0.15, 5, 0.1, 23), IRO, "ashi" + h, uv=0.95))
    # 小さい きらきら（うかぶ かけら）
    for i, (x, y, zz, r) in enumerate(((0.86, 1.28, 0.1, 0.05), (-0.9, 1.06, 0.14, 0.042), (-0.74, 1.95, -0.06, 0.036))):
        kata.append(Kesshou(f"kake{i}", togari((x, y, zz), rot(0, 30, 15), r, r * 1.7, r, 4, 0.3, 0.3, 0.05, 30 + i), USUI, "kake", uv=0.7))
    hone = {
        "ne": (None, (0, 0, 0)),
        "karada": ("ne", (0, 0.65, 0)),
        "atama": ("karada", (0, 0.95, 0.02)),
        "meR": ("atama", tuple(me[0].at)),
        "meL": ("atama", tuple(me[1].at)),
        "mimiR": ("atama", (0.62, 1.67, -0.02)),
        "mimiL": ("atama", (-0.62, 1.67, -0.02)),
        "koshi": ("ne", (0, 0.34, 0)),
        "kataR": ("karada", (0.565, 0.86, 0.02)),
        "kataL": ("karada", (-0.565, 0.86, 0.02)),
        "udeR": ("kataR", (0.68, 0.74, 0.08)),
        "udeL": ("kataL", (-0.68, 0.74, 0.08)),
        "ashiR": ("ne", (0.24, 0.36, 0.05)),
        "ashiL": ("ne", (-0.24, 0.36, 0.05)),
        "kake": ("karada", (0, 1.2, 0)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.01}
