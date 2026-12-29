# 4年・社会 ドンドコ：お祭りの たいこ。ねじりはちまきと、2本の ばち
import numpy as np
from bui import KIN, lr, maru, medama, mazeiro, mokume, na, nami, nawa, sen, tate, warai
from nendo import A, Kata, himo, mazeru, muki, rgb, smax, tama, tsutsu

CY, R0 = 1.14, 0.84
HADA, HADA2 = "#c98f4e", "#a86f36"


def tsukuru():
    b = Kata("karada", vox=0.0145, tris=1500, kage=0.6)
    r_ = lambda P: np.sqrt(P[:, 0] ** 2 + (P[:, 1] - CY) ** 2)
    taru = lambda P: smax(r_(P) - (R0 + 0.05 - 0.2 * P[:, 2] ** 2), np.abs(P[:, 2]) - 0.46, 0.05)

    def dou(P, N):  # 赤い うるし：つやの 帯
        a = np.arctan2(P[:, 0], P[:, 1] - CY)
        c = mazeiro("#a81f22", "#e2402e", nami(N[:, 1], -0.7, 0.6))
        return mazeiro(c, "#ff8a5c", np.exp(-(((np.abs(a) - 0.55) / 0.13) ** 2)) * np.exp(-((P[:, 2] / 0.17) ** 2)) * 0.6)

    b.tasu(taru, dou, "karada")
    kawa_ = lambda P, N: mazeiro(mazeiro("#fdf5e2", "#f0dcb4", nami(r_(P), 0.4, 0.8)), "#cfa86c", nami(r_(P), 0.765, 0.8) * 0.75)
    for z in (1, -1):  # 太この 皮
        b.tasu(lambda P, z=z: smax(r_(P) - 0.815, np.abs(P[:, 2] - z * 0.455) - 0.055, 0.03), kawa_, "karada", 0, 0.004)
    kata = [b]
    # ふちの 金具と びょう
    w = Kata("waku", vox=0.0125, tris=1500, uv=0.9, kage=0.55)
    for z in (1, -1):
        w.tasu(lambda P, z=z: smax(np.abs(r_(P) - 0.838) - 0.042, np.abs(P[:, 2] - z * 0.435) - 0.075, 0.03), tate(0.3, 2.0, "#b57a2c", "#efc465"), "karada", 0, 0.004)
        for i in range(12):
            a = 2 * np.pi * (i + 0.5) / 12
            w.tasu(tama((np.sin(a) * 0.885, CY + np.cos(a) * 0.885, z * 0.435), (0.042, 0.042, 0.042)), KIN, "karada", 0.004, 0.003)
    kata.append(w)
    # 顔
    for s in (1, -1):
        maru(b, (s * 0.4, 0.985), (0.105, 0.062), "#ff8f7c", 0.7, 0.03)
        sen(b, [(s * 0.17, 1.4), (s * 0.24, 1.44), (s * 0.33, 1.5)], [0.02, 0.027, 0.014], "#4a2415")
    warai(b, (0, 1.0), 0.2, 0.2, c="#6b1f18", shita="#f07a68", fukasa=0.05)
    # ねじりはちまき
    n = Kata("hachimaki", vox=0.0125, tris=2000, kage=0.6)
    wa_ = [(-0.45, 1.63, 0.565), (0, 1.6, 0.58), (0.45, 1.63, 0.565), (0.7, 1.66, 0.42), (0.76, 1.67, 0.15), (0.77, 1.68, -0.15), (0.7, 1.69, -0.42), (0.45, 1.7, -0.565), (0, 1.7, -0.58), (-0.45, 1.7, -0.565), (-0.7, 1.69, -0.42), (-0.77, 1.68, -0.15), (-0.76, 1.67, 0.15), (-0.7, 1.66, 0.42)]
    f, c = nawa(wa_, 0.082, "#e23c2f", "#fff7ec", 15, 84, True)
    n.tasu(f, c, "karada", 0, 0.004)
    n.tasu(tama((0.84, 1.69, 0.12), (0.085, 0.1, 0.1)), "#f4e9da", "musubi", 0.02, 0.006)
    for p, k, q, c2 in (([(0.85, 1.72, 0.12), (0.9, 1.83, 0.11), (0.95, 1.91, 0.09)], 1.5, (1.05, 2.07, 0.05), ("#fff7ec", "#e23c2f")), ([(0.88, 1.68, 0.1), (0.98, 1.69, 0.07), (1.07, 1.66, 0.04)], 1.4, (1.26, 1.58, -0.02), ("#e23c2f", "#fff7ec"))):
        f, c = nawa(p, 0.064, "#e23c2f", "#fff7ec", k, 12, side=(0, 0, 1))
        n.tasu(f, c, "musubi", 0.01, 0.004)
        p, q = np.array(p[-1]), np.array(q)  # 先は ほどけて、おうぎの 形に ひらく
        T = (q - p) / np.linalg.norm(q - p)
        S = np.cross(T, (0.15, 0, 1))
        S /= np.linalg.norm(S)

        def nuno(P, N, p=p, T=T, S=S, c2=c2, L=np.linalg.norm(q - p)):
            v = P - A(p)
            t, u = v @ A(T) / L, v @ A(S)
            return mazeiro(mazeiro(c2[0], c2[1], nami(t, 0.42, 0.5)), "#7a1c18", (1 - nami(np.abs((u / (0.05 + 0.1 * np.clip(t, 0, 1)) * 1.5) % 1 - 0.5), 0.03, 0.12)) * 0.3)

        o = himo([p - T * 0.01, p + T * 0.07, q], [(0.05, 0.05), (0.078, 0.036), (0.155, 0.03)], 12, side=S)
        n.tasu(o, nuno, "musubi", 0.012, 0.004)
        n.deko(lambda P, p=p, T=T, S=S, q=q: 0.012 * np.cos((P - A(p)) @ A(S) * 62) * nami((P - A(p)) @ A(T), 0.05, 0.14) * (np.linalg.norm(P - A(q), axis=1) < 0.25))
    kata.append(n)
    # うで・足・ばち
    t = Kata("teashi", vox=0.0125, tris=1750, kage=0.8)
    ki = Kata("bachi", vox=0.0105, tris=380, kage=0.5)
    hada = tate(0, 1.4, HADA2, HADA)
    for s in (1, -1):
        h, m = "te" + na(s), "bachi" + na(s)
        t.tasu(himo([(s * 0.8, 1.0, 0.0), (s * 1.0, 0.92, 0.1), (s * 1.14, 1.02, 0.3)], [0.082, 0.076, 0.07], 14), hada, h, 0.03, 0.03)
        T = np.array([s * 0.17, 0.96, -0.12])
        T /= np.linalg.norm(T)
        c0 = np.array([s * 1.17, 1.1, 0.36])
        t.tasu(tama(c0 - (s * 0.012, 0, 0.012), (0.098, 0.1, 0.098)), hada, m, 0.05, 0.03)
        for j in range(4):  # にぎった ゆび
            o = c0 + T * (0.062 - 0.042 * j)
            e = np.array([s * 0.35, 0, 0.94])
            u = np.cross(T, e)
            t.tasu(himo([o + e * 0.075 - u * 0.055, o + e * 0.095, o + e * 0.06 + u * 0.06], [0.027, 0.029, 0.024], 8), hada, m, 0.012, 0.01)
        ki.tasu(himo([c0 - T * 0.24, c0 + T * 0.66], [0.046, 0.05], 6), mokume("#e2b26a", "#b57d3a", T, 26, 0.4), m, 0, 0.004)
        a = "ashi" + na(s)
        t.tasu(himo([(s * 0.32, 0.42, 0.0), (s * 0.34, 0.12, 0.0)], [0.115, 0.1], 6), hada, a, 0.03, 0.03)
        t.tasu(tama((s * 0.35, 0.085, 0.085), (0.115, 0.085, 0.18)), hada, a, 0.05, 0.03)
    kata += [t, ki]
    kata += lr(lambda s: medama("me" + na(s), b, (s * 0.245, 1.215), (0.092, 0.125), (s * 0.12, 0, 1), iro="#2f150c", hikari="#8a4c2a", hitomi="#1c0b06", fuchi="#1c0b06", tris=220, deru=0.42))
    hone = {
        "ne": (None, (0, 0, 0)),
        "karada": ("ne", (0, 0.5, 0)),
        "meR": ("karada", tuple(kata[-2].at)),
        "meL": ("karada", tuple(kata[-1].at)),
        "musubi": ("karada", (0.8, 1.68, 0.12)),
        "teR": ("karada", (0.82, 1.0, 0.0)),
        "teL": ("karada", (-0.82, 1.0, 0.0)),
        "bachiR": ("teR", (1.15, 1.05, 0.33)),
        "bachiL": ("teL", (-1.15, 1.05, 0.33)),
        "ashiR": ("ne", (0.32, 0.4, 0)),
        "ashiL": ("ne", (-0.32, 0.4, 0)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.05}
