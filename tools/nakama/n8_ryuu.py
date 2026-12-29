# 8 金の こども竜：つの・はね・せなかの とげ・おなかの うろこ板
import numpy as np
from doubutsu import kesaki, lr, maru, medama, na, nami, sen, tate
from nendo import Kata, awase, himo, ita, mazeru, rgb, tama

G0, G1, PE, KO, OK = "#cf8f22", "#f7cd48", "#f6dba8", "#5e4030", "#e2a838"


def uroko(b, o, d, n=6, r=0.032, hiro=0.12, c="#fbe489", seed=1):
    """明るい うろこの あつまり"""
    rs = np.random.RandomState(seed)
    p, m = b.hada(o, d, 6)
    t = np.cross(m, (0, 1, 0.01))
    t /= np.linalg.norm(t)
    u = np.cross(m, t)
    for i in range(n):
        a = i * 2.4
        q = p + (t * np.cos(a) + u * np.sin(a)) * hiro * np.sqrt((i + 0.3) / n)
        try:
            s, k = b.hada(q + m * 0.3, -m, 0.6)
        except ValueError:
            continue
        b.nuru(tama(s, r * rs.uniform(0.6, 1.15)), c, 0.007, 0.75)


def tsukuru():
    kin = tate(0.15, 1.6, G0, G1)
    b = Kata("karada", vox=0.0145, tris=4000, ke=0.01)
    b.tasu(himo([(0, 0.6, -0.36), (0, 0.59, -0.08), (0, 0.64, 0.18)], [0.29, 0.295, 0.28]), kin, "karada", 0.1, 0.05)
    b.tasu(himo([(0, 0.7, 0.2), (0, 0.95, 0.32), (0, 1.16, 0.38)], [0.255, 0.215, 0.215], 10), kin, "kubi", 0.12, 0.06)
    # 頭と 鼻づら
    b.tasu(tama((0, 1.42, 0.4), (0.43, 0.39, 0.41)), kin, "atama", 0.1, 0.06)
    b.tasu(himo([(0, 1.3, 0.58), (0, 1.25, 0.82), (0, 1.27, 1.0)], [(0.32, 0.24), (0.265, 0.185), (0.2, 0.15)], 14, side=(1, 0, 0)), kin, "atama", 0.14, 0.06)
    lr(lambda s: b.tasu(tama((s * 0.1, 1.38, 1.05), (0.08, 0.06, 0.08)), kin, "atama", 0.06, 0.05))
    for s in (1, -1):
        # 耳の ひれ・ほっぺの とげ
        m = "mimi" + na(s)
        mimi = himo([(s * 0.34, 1.46, 0.3), (s * 0.5, 1.54, 0.18), (s * 0.68, 1.66, 0.02), (s * 0.78, 1.76, -0.1)], [(0.085, 0.05), (0.13, 0.045), (0.1, 0.04), (0.014, 0.014)], 18, side=(0.1 * s, 1, 0.35))
        b.tasu(mimi, kin, m, 0.05, 0.03)
        naka = himo([(s * 0.44, 1.52, 0.3), (s * 0.55, 1.57, 0.2), (s * 0.68, 1.66, 0.075), (s * 0.72, 1.7, 0.02)], [(0.05, 0.05), (0.08, 0.045), (0.05, 0.04), (0.012, 0.012)], 14, side=(0.1 * s, 1, 0.35))
        b.hiku(naka, 0.02)
        b.nuru(lambda P, naka=naka: naka(P) - 0.01, "#d98f3c", 0.014)
        b.tasu(himo([(s * 0.33, 1.24, 0.3), (s * 0.44, 1.23, 0.2), (s * 0.53, 1.26, 0.08)], [0.085, 0.06, 0.012], 10), kin, "atama", 0.04, 0.03)
        b.tasu(himo([(s * 0.31, 1.15, 0.32), (s * 0.4, 1.11, 0.24), (s * 0.47, 1.1, 0.14)], [0.07, 0.045, 0.012], 10), kin, "atama", 0.04, 0.03)
        for nm, z, x, y in (("mae", 0.24, 0.2, 0.58), ("ushiro", -0.36, 0.21, 0.55)):
            h = nm + na(s)
            if nm == "ushiro":
                b.tasu(tama((s * 0.2, 0.5, -0.34), (0.16, 0.25, 0.23)), kin, h, 0.08, 0.05)
            b.tasu(himo([(s * x, y, z), (s * (x + 0.01), 0.3, z), (s * (x + 0.015), 0.1, z + 0.01)], [0.16, 0.13, 0.125], 10), kin, h, 0.06, 0.04)
            b.tasu(tama((s * (x + 0.015), 0.08, z + 0.06), (0.138, 0.085, 0.165)), kin, h, 0.05, 0.03)
    # しっぽ
    o = himo([(0, 0.6, -0.5), (0.02, 0.44, -0.78), (0.1, 0.33, -1.06), (0.26, 0.4, -1.32), (0.4, 0.66, -1.44), (0.44, 0.86, -1.44)], [0.24, 0.185, 0.14, 0.1, 0.055, 0.012], 28)
    b.tasu(o, kin, ["o1", "o2", "o3"], 0.1, 0.05)
    # おなかの 板（首から おなか・しっぽの 下）
    def hara(P):
        f = tama((0, 0.72, 0.56), (0.2, 0.5, 0.27))(P)
        t = o.t(P)
        i = np.clip((t * 27).astype(int), 0, 27)
        soto = o.C[i] - np.float32([0.12, 1.0, -0.98])  # しっぽの まがりの 外がわ＝下がわ
        soto = soto / np.linalg.norm(soto, axis=1, keepdims=True)
        futosa = np.interp(t, [0, 0.2, 0.4, 0.6, 0.8, 1], [0.24, 0.185, 0.14, 0.1, 0.055, 0.012])
        h = np.maximum(0.42 * futosa - ((P - o.C[i]) * soto).sum(1), np.where(P[:, 2] < -0.5, -1.0, 1.0))
        return np.minimum(f, h)

    def shita(P):  # 足の あいだの おなか
        return np.maximum(np.maximum(P[:, 1] - 0.42, 0.24 - P[:, 1]), np.maximum(np.abs(P[:, 0]) - 0.15, np.abs(P[:, 2] + 0.04) - 0.46))

    def ita_iro(P, N):
        t = o.t(P)
        s = np.where(P[:, 2] < -0.5, t * 15, np.where(P[:, 1] < 0.42, P[:, 2] * 9, (P[:, 1] + 0.25 * P[:, 0] ** 2 * 4) * 10.5))
        g = np.abs(s % 1 - 0.5)
        return rgb(PE) + (rgb("#cf9a5c") - rgb(PE)) * nami(g, 0.4, 0.485)[:, None]

    b.nuru(hara, ita_iro, 0.012)
    b.nuru(shita, ita_iro, 0.012, omote=(0, -1, 0))
    # 顔の しるし
    for s in (1, -1):
        maru(b, (s * 0.2, 1.62), (0.065, 0.042), "#fbe489", 0.95, 0.01, ro=s * 14)
        maru(b, (s * 0.07, 1.66), (0.032, 0.045), "#fbe489", 0.6, 0.01)
        b.nuru(himo([b.hada((s * 0.085, 1.4, 3), (0, 0, -1), 6)[0], b.hada((s * 0.125, 1.375, 3), (0, 0, -1), 6)[0]], [0.016, 0.012], 6), "#8a5418", 0.006)
        sen(b, [(0, 1.21), (s * 0.05, 1.195), (s * 0.11, 1.215), (s * 0.17, 1.19), (s * 0.24, 1.2), (s * 0.29, 1.235)], 0.0095, "#7d4a17")
        maru(b, (s * 0.33, 1.27), (0.075, 0.05), "#ff9d4a", 0.45, 0.03)
        uroko(b, (s * 3, 1.42, 0.34), (-s, 0, 0), 5, 0.026, 0.09, seed=2)
        uroko(b, (s * 3, 0.52, -0.34), (-s, 0, 0), 8, 0.036, 0.13, seed=3)
        uroko(b, (s * 3, 0.45, 0.24), (-s, 0, 0), 7, 0.032, 0.11, seed=4)
        uroko(b, (s * 3, 0.82, 0.06), (-s, 0, 0), 5, 0.028, 0.1, seed=5)
        uroko(b, (s * 0.12, 3, -0.2), (0, -1, 0), 5, 0.03, 0.12, seed=6)
    # つの・とげ・つめ
    t = Kata("tsuno", vox=0.0115, tris=1500, kage=0.7)
    for s in (1, -1):
        f = himo([(s * 0.19, 1.7, 0.36), (s * 0.24, 1.84, 0.24), (s * 0.33, 1.93, 0.06), (s * 0.37, 2.06, -0.06), (s * 0.35, 2.17, -0.08)], [0.1, 0.092, 0.068, 0.042, 0.01], 20)
        t.tasu(f, lambda P, N, f=f: mazeru(KO, "#8b6245", 0.35) + (rgb("#46291b") - mazeru(KO, "#8b6245", 0.35)) * (nami(np.abs((f.t(P) * 6) % 1 - 0.5), 0.36, 0.47) * (f.t(P) < 0.84))[:, None], "atama", 0, 0.005)
    for x, y, z, ln in ((0, 1.79, 0.42, 0.13), (0, 1.82, 0.28, 0.14), (0, 1.8, 0.13, 0.12)):  # 頭の とげ
        t.tasu(himo([(x, y - 0.06, z), (x, y + ln * 0.5, z - 0.03), (x, y + ln, z - 0.09)], [(0.065, 0.04), (0.045, 0.03), (0.01, 0.01)], 10, side=(0, 0.3, 1)), "#fbe17a", "atama", 0.0, 0.006)
    for y0, z0, r, h in ((1.12, 0.14, 0.07, "kubi"), (0.98, 0.02, 0.08, "karada"), (0.9, -0.18, 0.09, "karada"), (0.87, -0.4, 0.085, "karada")):
        t.tasu(himo([(0, y0 - 0.05, z0), (0, y0 + r * 0.7, z0 - 0.05), (0, y0 + r * 1.3, z0 - 0.12)], [(r, 0.045), (r * 0.7, 0.035), (0.01, 0.01)], 10, side=(0, 0.4, 1)), KO, h, 0.0, 0.006)
    for u, r, h in ((0.2, 0.075, "o1"), (0.36, 0.065, "o2"), (0.52, 0.055, "o2"), (0.68, 0.042, "o3")):
        i = int(u * 27)
        c, T = o.C[i].astype(float), (o.C[i + 1] - o.C[i - 1]).astype(float)
        T /= np.linalg.norm(T)
        up = np.array([0, 1, 0]) - T * T[1]
        up /= np.linalg.norm(up)
        R0 = np.interp(u, [0, 0.2, 0.4, 0.6, 0.8, 1], [0.24, 0.185, 0.14, 0.1, 0.055, 0.012])
        t.tasu(himo([c + up * (R0 - 0.04), c + up * (R0 + r * 0.7) + T * 0.04, c + up * (R0 + r * 1.2) + T * 0.09], [(r, 0.04), (r * 0.7, 0.03), (0.01, 0.01)], 10, side=T), KO, h, 0.0, 0.006)
    for s in (1, -1):
        for nm, z, x in (("mae", 0.24, 0.2), ("ushiro", -0.36, 0.21)):
            for d in (-0.075, 0, 0.075):
                c = np.array([s * (x + 0.015) + d, 0.055, z + 0.2 - abs(d) * 0.35])
                t.tasu(himo([c, c + (d * 0.1, 0.0, 0.045), c + (d * 0.2, -0.03, 0.075)], [0.036, 0.028, 0.009], 8), "#fff0cf", nm + na(s), 0.0, 0.005)
    kata = [b, t]
    # はね：うで（ほね）と まく。先は ひじの 所で もう一度 まがる
    for s in (1, -1):
        w = Kata("hane" + na(s), vox=0.0115, tris=1000, uv=0.9, kage=0.5)
        S = np.array([s * 0.17, 0.93, -0.06])
        U = np.array([s * 0.8, 0.0, -0.6])  # 羽の よこ
        V = np.array([s * 0.05, 1.0, -0.12])  # 羽の たて
        W = np.cross(U, V)
        W /= np.linalg.norm(W)
        at = lambda u, v, k=0.0: S + U * u + V * v + W * k * s
        Hj, A1, B1, C1, R1 = (0.2, 0.52), (1.02, 0.36), (0.8, 0.02), (0.46, -0.1), (0.08, -0.12)
        soto = [(0.0, 0.0), (0.1, 0.3), Hj, (0.6, 0.55), A1, (0.86, 0.2), B1, (0.62, 0.05), C1, (0.26, 0.0), R1]
        V2 = np.array(soto, np.float32)
        M = np.stack([U / np.linalg.norm(U), V - U * (V @ U) / (U @ U), W], 1)
        M[:, 1] /= np.linalg.norm(M[:, 1])
        M[:, 2] = np.cross(M[:, 0], M[:, 1])
        maku = ita(V2, S, R=M, t=0.03, r=0.012, bend=lambda x, y: 0.05 * np.sin(np.clip(x, 0, 1.1) * 2.6))

        def mi(P, N, S=S, M=M):
            q = (P - np.float32(S)) @ np.float32(M)
            c = rgb("#f8d06a") + (rgb("#dd9a3e") - rgb("#f8d06a")) * nami(q[:, 0] - q[:, 1] * 0.4, -0.1, 0.9)[:, None]
            return c

        h1, h2 = "hane" + na(s), "saki" + na(s)
        w.tasu(maku, mi, [h1], 0.0, 0.01)
        w.q[-1]["b"] = h1
        z = lambda x: 0.05 * np.sin(np.clip(x, 0, 1.1) * 2.6)
        P2 = lambda u, v: S + np.array(M) @ np.array([u, v, z(u)])
        for q, r in (((( -0.02, -0.02), (0.08, 0.3), Hj), (0.07, 0.052, 0.045)), ((Hj, (0.62, 0.56), A1), (0.045, 0.032, 0.012)), ((Hj, (0.55, 0.3), B1), (0.036, 0.026, 0.012)), ((Hj, (0.36, 0.2), C1), (0.034, 0.024, 0.012))):
            w.tasu(himo([P2(*x) for x in q], list(r), 14), kin, h1, 0.02, 0.012)
        w.tasu(tama(P2(Hj[0] - 0.02, Hj[1] + 0.03), 0.055), kin, h1, 0.02, 0.012)
        w.tasu(himo([P2(Hj[0], Hj[1] + 0.05), P2(Hj[0] - 0.03, Hj[1] + 0.13)], [0.03, 0.008], 6), "#fff0cf", h1, 0.01, 0.006)
        # 先の ほうは もう1本の 骨で 動かす
        w.saki = (np.float32(S), np.float32(M))
        w.omosa = lambda P, soft, S=np.float32(S), M=np.float32(M), h1=h1, h2=h2: (lambda t: {h1: 1 - t, h2: t})(nami(((P - S) @ M)[:, 0], 0.22, 0.6))
        kata.append(w)
        if s > 0:
            HR = P2(*Hj)
        else:
            HL = P2(*Hj)
    kata += lr(lambda s: medama("me" + na(s), b, (s * 0.235, 1.435), (0.1, 0.108), (s * 0.55, 0.05, 1), iro="#7a3f14", hikari="#e39a2e", hitomi="#2a140a", fuchi="#3a1f10", shiro="#fff8ea", kuro=0.46))
    hone = {
        "ne": (None, (0, 0, 0)),
        "karada": ("ne", (0, 0.58, -0.1)),
        "kubi": ("karada", (0, 0.74, 0.2)),
        "atama": ("kubi", (0, 1.18, 0.38)),
        "mimiR": ("atama", (0.36, 1.47, 0.28)),
        "mimiL": ("atama", (-0.36, 1.47, 0.28)),
        "meR": ("atama", tuple(kata[-2].at)),
        "meL": ("atama", tuple(kata[-1].at)),
        "haneR": ("karada", (0.17, 0.93, -0.06)),
        "haneL": ("karada", (-0.17, 0.93, -0.06)),
        "sakiR": ("haneR", tuple(HR)),
        "sakiL": ("haneL", tuple(HL)),
        "o1": ("karada", (0, 0.58, -0.55)),
        "o2": ("o1", (0.05, 0.36, -0.95)),
        "o3": ("o2", (0.3, 0.45, -1.36)),
        "maeR": ("ne", (0.2, 0.56, 0.24)),
        "maeL": ("ne", (-0.2, 0.56, 0.24)),
        "ushiroR": ("ne", (0.2, 0.52, -0.35)),
        "ushiroL": ("ne", (-0.2, 0.52, -0.35)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.07}
