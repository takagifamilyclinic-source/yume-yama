# 6年の ぬし オウゴンリュウ：金の うろこの 4本足の 竜。首と ほおに 白い 毛
import numpy as np
from bui import KIN, hishi, kanmuri, kesaki, kinzoku, lr, maru, mazeiro, medama, na, nami, sen, tate, tsubasa, uroko_moyou
from nendo import A, Kata, himo, mazeru, smax, tama

SIRO0, SIRO1, KE0, KE1, HARA0, HARA1 = "#b9a98c", "#efe6d0", "#cdb6a4", "#f6efe6", "#c08a5c", "#ecc490"
KINU = kinzoku("#a86c12", "#e8a826", "#ffdb5e", "#fff7c8", tsuya=0.75)


def tsukuru():
    ji = lambda P, N: mazeiro(SIRO0, SIRO1, nami(P[:, 1] * 0.5 + 0.35 * N[:, 1], -0.1, 0.75))
    ke = lambda P, N: mazeiro(KE0, KE1, nami(N[:, 1] + 0.5 * N[:, 2], -0.8, 0.5))

    def uroko(P, N, u, v, haba=0.105, takasa=0.07):  # 金の うろこ
        l, p, no = uroko_moyou(u, v, haba, takasa)
        g = mazeiro("#ecbc52", "#fbe49a", nami(p, 0.15, 0.95))
        g = mazeiro(g, "#fff6d2", (no > 0.62) * 0.55)
        return mazeiro(g, "#b98330", l * 0.7)

    b = Kata("karada", vox=0.0155, tris=3500, uv=1.05, ke=0.008)
    b.tasu(tama((0, 0.72, 0.1), (0.345, 0.34, 0.34)), ji, "karada", 0.1, 0.05)
    b.tasu(tama((0, 0.72, -0.24), (0.31, 0.3, 0.36)), ji, "karada", 0.14, 0.06)
    b.tasu(tama((0, 0.72, -0.52), (0.325, 0.315, 0.3)), ji, "karada", 0.12, 0.06)
    b.tasu(himo([(0, 0.85, 0.14), (0, 1.04, 0.24), (0, 1.2, 0.28)], [0.27, 0.24, 0.24], 10), ji, "kubi", 0.12, 0.06)
    # 頭
    b.tasu(tama((0, 1.46, 0.3), (0.47, 0.41, 0.42)), ji, "atama", 0.08, 0.05)
    b.tasu(himo([(0, 1.32, 0.48), (0, 1.24, 0.74), (0, 1.245, 0.88)], [(0.35, 0.22), (0.3, 0.18), (0.21, 0.13)], 14, side=(1, 0, 0)), ji, "atama", 0.12, 0.05)
    # しっぽ
    TP, TR = [(0.0, 0.7, -0.7), (0.14, 0.5, -0.98), (0.42, 0.42, -1.12), (0.74, 0.55, -1.12), (0.94, 0.86, -1.04), (0.97, 1.16, -0.97), (0.86, 1.4, -0.92)], [0.24, 0.205, 0.175, 0.145, 0.115, 0.085, 0.06]
    o = himo(TP, TR, 32)
    futosa = lambda t: np.interp(t, np.linspace(0, 1, 7), TR)
    b.tasu(o, ji, ["o1", "o2", "o3"], 0.1, 0.05)
    for s in (1, -1):
        m = "mae" + na(s)
        b.tasu(himo([(s * 0.23, 0.76, 0.2), (s * 0.27, 0.45, 0.22), (s * 0.27, 0.14, 0.25)], [0.18, 0.135, 0.118], 10), ji, m, 0.06, 0.04)
        b.tasu(tama((s * 0.275, 0.085, 0.31), (0.14, 0.085, 0.165)), ji, m, 0.05, 0.03)
        u = "ushiro" + na(s)
        b.tasu(tama((s * 0.27, 0.58, -0.52), (0.19, 0.27, 0.25), (10, 0, s * 6)), ji, u, 0.07, 0.05)
        b.tasu(himo([(s * 0.31, 0.44, -0.55), (s * 0.31, 0.25, -0.63), (s * 0.31, 0.11, -0.57)], [0.15, 0.115, 0.115], 8), ji, u, 0.05, 0.04)
        b.tasu(tama((s * 0.315, 0.08, -0.49), (0.13, 0.08, 0.16)), ji, u, 0.05, 0.03)
    # おなかの 板
    def ita_(P, N):
        k = np.where(P[:, 2] < -0.72, o.tt(P) * 13, (P[:, 1] * 1.0 + np.where(P[:, 1] < 0.55, -P[:, 2] * 1.1, 0)) * 8)
        g = np.abs(k % 1 - 0.5)
        return mazeiro(mazeiro(HARA0, HARA1, nami(k % 1, 0.0, 0.8)), "#9a6438", nami(g, 0.42, 0.485) * 0.85)

    def hara(P):
        f = smax(tama((0, 0.7, 0.32), (0.235, 0.42, 0.22))(P), -P[:, 2] + 0.1, 0.03)
        g = smax(tama((0, 0.36, -0.2), (0.24, 0.17, 0.62))(P), P[:, 1] - 0.55, 0.03)
        t = o.t(P)
        i = np.clip((t * 31).astype(int), 0, 31)
        h = np.where(P[:, 2] < -0.72, np.maximum(0.42 * futosa(t) - (o.C[i] - P)[:, 1] - 0.3 * np.maximum(P[:, 0] - o.C[i][:, 0], 0) * nami(t, 0.5, 0.8), -1), 1.0)
        return np.minimum(np.minimum(f, g), h)

    b.nuru(hara, ita_, 0.012)
    # 金の うろこ：足・せなか・しっぽ・ひたい
    b.nuru(lambda P: np.maximum(np.maximum(0.13 - (P[:, 1] - 0.72), P[:, 2] - 0.08), P[:, 1] - 1.12), lambda P, N: uroko(P, N, np.arctan2(P[:, 0], P[:, 1] - 0.62) * 0.32, P[:, 2]), 0.07)
    for s in (1, -1):
        b.nuru(tama((s * 0.4, 0.58, -0.52), (0.26, 0.3, 0.25)), lambda P, N: uroko(P, N, P[:, 2] + 0.03, P[:, 1]), 0.05)
        b.nuru(tama((s * 0.36, 0.48, 0.3), (0.2, 0.33, 0.21)), lambda P, N, s=s: uroko(P, N, np.arctan2((P[:, 0] - s * 0.26) * s, P[:, 2] - 0.22) * 0.15, P[:, 1], 0.09, 0.064), 0.05)

    def oura(P, N):
        t = o.tt(P)
        i = np.clip((t * 31).astype(int), 0, 31)
        v = P - o.C[i]
        return uroko(P, N, np.arctan2(v[:, 0], v[:, 1]) * 0.17, -t * 1.95, 0.095, 0.066)

    b.nuru(lambda P: np.where(P[:, 2] < -0.72, 0.02 - (P - o.C[np.clip((o.t(P) * 31).astype(int), 0, 31)])[:, 1] - 0.5 * nami(o.t(P), 0.45, 0.75) * (0.1 + 0 * P[:, 0]), 1.0), oura, 0.05)
    b.nuru(tama((0, 1.86, 0.34), (0.36, 0.24, 0.36)), lambda P, N: mazeiro(ji(P, N), uroko(P, N, P[:, 0], P[:, 1] * 0.8 - P[:, 2] * 0.6, 0.1, 0.066), np.full(len(P), 0.75)), 0.07)
    b.nuru(tama((0, 1.4, 0.86), (0.2, 0.1, 0.2)), "#f4cf74", 0.09, 0.75)  # 鼻すじ
    for s in (1, -1):
        rs = np.random.RandomState(4)
        for _ in range(11):  # ほおの 金の つぶ
            x, y = 0.3 + rs.uniform(-0.05, 0.085), 1.36 + rs.uniform(-0.05, 0.08)
            maru(b, (s * x, y), rs.uniform(0.014, 0.026), "#f0b638", 0.8, 0.005)
        # 口・鼻
        b.nuru(himo([b.hada((s * 0.085, 1.36, 3), (0, 0, -1), 6)[0], b.hada((s * 0.125, 1.34, 3), (0, 0, -1), 6)[0]], [0.017, 0.011], 6), "#5b3a1c", 0.006)
        sen(b, [(0, 1.185), (s * 0.07, 1.165), (s * 0.15, 1.185), (s * 0.22, 1.165), (s * 0.29, 1.19), (s * 0.34, 1.25)], 0.0095, "#5b3a1c")
        # 耳
        m = "mimi" + na(s)
        b.tasu(himo([(s * 0.37, 1.5, 0.22), (s * 0.55, 1.55, 0.14), (s * 0.74, 1.6, 0.06), (s * 0.88, 1.58, 0.0)], [(0.07, 0.05), (0.115, 0.05), (0.085, 0.04), (0.014, 0.014)], 18, side=(0.1 * s, 1, 0.3)), lambda P, N: mazeiro(ji(P, N), "#f3bd48", nami(np.abs(P[:, 0]), 0.5, 0.75) * 0.8), m, 0.05, 0.03)
        naka = himo([(s * 0.47, 1.52, 0.235), (s * 0.58, 1.555, 0.17), (s * 0.72, 1.59, 0.115), (s * 0.8, 1.59, 0.08)], [(0.045, 0.05), (0.073, 0.045), (0.046, 0.04), (0.012, 0.012)], 14, side=(0.1 * s, 1, 0.3))
        b.hiku(naka, 0.02)
        b.nuru(lambda P, naka=naka: naka(P) - 0.01, "#ef8c7c", 0.014)
    kata = [b]
    # 白い 毛：首まわり・ほお・まゆ
    k = Kata("ke", vox=0.0145, tris=1500, uv=0.85, kage=0.7)
    k.tasu(tama((0, 1.03, 0.24), (0.35, 0.17, 0.31)), ke, "kubi", 0.05, 0.03)
    for y, r, ln, w, kazu, z0 in ((1.04, 0.315, 0.24, 0.1, 10, 0.0), (1.12, 0.305, 0.18, 0.09, 10, 0.5)):
        for i in range(kazu):
            a = 2 * np.pi * (i + z0) / kazu
            sn, cs = np.sin(a), np.cos(a)
            L = ln * (1 + 0.55 * nami(cs, 0.5, 1.0))  # 前は 長く
            k.tasu(himo([(sn * r, y, 0.24 + cs * r * 0.86), (sn * (r + 0.07), y - L * 0.55, 0.24 + cs * (r * 0.86 + 0.07)), (sn * (r + 0.055), y - L, 0.24 + cs * (r * 0.86 + 0.05))], [w, w * 0.85, 0.014], 9), ke, "kubi", 0.025, 0.02)
    for s in (1, -1):
        for y, z, dy, ln, w in ((1.42, 0.24, 0.15, 0.13, 0.07), (1.32, 0.28, -0.1, 0.17, 0.08), (1.22, 0.32, -0.35, 0.16, 0.075), (1.14, 0.4, -0.7, 0.12, 0.065)):  # ほお
            p, n = b.hada((s * 3, y, z), (-s, 0, 0), 6)
            d = A((s * 0.75, dy, -0.35))
            d /= np.linalg.norm(d)
            k.tasu(himo([p - n * w * 0.6 - d * 0.04, p + d * ln * 0.5 + n * 0.01, p + d * ln], [w, w * 0.75, 0.013], 9), ke, "atama", 0.025, 0.02)
        q = [b.hada((s * x, y, 3), (0, 0, -1), 6)[0] + (0, 0, z) for x, y, z in ((0.12, 1.66, 0.01), (0.21, 1.7, 0.02), (0.31, 1.68, 0.025), (0.37, 1.64, 0.03))]
        q[3] = q[3] + (s * 0.03, 0.075, 0.0)  # 毛先は ぴんと 上へ
        k.tasu(himo(q, [(0.034, 0.03), (0.05, 0.04), (0.04, 0.035), (0.012, 0.012)], 14), ke, "mayu" + na(s), 0, 0.01)
    kata.append(k)
    # つの・とげ・つめ・ひたいの 金
    t = Kata("tsuno", vox=0.0125, tris=1700, uv=0.9, kage=0.7)
    for s in (1, -1):
        f = himo([(s * 0.27, 1.74, 0.2), (s * 0.37, 1.86, 0.12), (s * 0.49, 1.92, 0.08), (s * 0.6, 2.02, 0.09), (s * 0.63, 2.17, 0.13), (s * 0.57, 2.29, 0.17)], [0.12, 0.122, 0.104, 0.08, 0.049, 0.012], 24)

        def tuno(P, N, f=f):
            h = f.tt(P)
            c = mazeiro("#6b5442", "#a98d70", nami(N[:, 1] + 0.4 * N[:, 2], -0.6, 0.8))
            return mazeiro(c, "#4a372a", nami(np.abs((h * 8) % 1 - 0.5), 0.4, 0.48) * (h < 0.86) * 0.9)

        t.tasu(f, tuno, "atama", 0, 0.005)
        for z0, x0, h in ((0.42, 0.27, "mae"), (-0.38, 0.31, "ushiro")):
            for dx in (-0.075, 0, 0.075):
                c = A((s * x0 + dx, 0.06, z0 - abs(dx) * 0.35))
                t.tasu(himo([c, c + (dx * 0.1, 0.0, 0.05), c + (dx * 0.2, -0.035, 0.085)], [0.043, 0.035, 0.01], 7), "#eaa83a", h + na(s), 0, 0.004)
    for y, z, r, w, ln in ((1.86, 0.52, 0.085, 0.07, 0.1), (1.72, 0.655, 0.05, 0.036, 0.055)):  # ひたいの しずく
        p, n = b.hada((0, y, 3), (0, 0, -1), 6)
        t.tasu(himo([p + (0, ln, -0.04), p + n * 0.012, p + (0, -ln, 0.012)], [(0.012, 0.01), (w, 0.035), (0.012, 0.01)], 12, side=(1, 0, 0)), KINU, "atama", 0, 0.004)
    toge = lambda P, N: mazeiro("#c07f16", "#ffd254", nami(N[:, 1], -0.3, 0.9))
    for y, z, r, h in ((1.36, -0.1, 0.06, "atama"), (1.17, 0.02, 0.066, "kubi"), (1.05, -0.13, 0.075, "karada"), (1.03, -0.32, 0.078, "karada"), (1.02, -0.5, 0.075, "karada"), (0.94, -0.68, 0.07, "karada")):
        t.tasu(himo([(0, y - 0.05, z + 0.03), (0, y + r * 0.6, z - 0.01), (0, y + r * 1.15, z - r * 0.9)], [(r, 0.045), (r * 0.8, 0.036), (0.012, 0.012)], 8, side=(0, 0.2, 1)), toge, h, 0, 0.006)
    for u, r, h in ((0.14, 0.066, "o1"), (0.27, 0.062, "o1"), (0.4, 0.058, "o2"), (0.52, 0.054, "o2"), (0.64, 0.05, "o2"), (0.76, 0.044, "o3"), (0.87, 0.038, "o3")):
        i = int(u * 31)
        c, T = A(o.C[i]), A(o.C[min(31, i + 1)] - o.C[i - 1])
        T = T / np.linalg.norm(T)
        up = A((-0.75 * nami(np.array([u]), 0.4, 0.75)[0], 1, 0))
        up = up - T * float(T @ up)
        up /= np.linalg.norm(up)
        R0 = float(futosa(u))
        t.tasu(himo([c + up * (R0 - 0.04), c + up * (R0 + r * 0.55) + T * 0.02, c + up * (R0 + r) + T * 0.05], [(r, 0.042), (r * 0.8, 0.034), (0.012, 0.012)], 8, side=T), toge, h, 0, 0.006)
    # しっぽの 先の ほのお
    e = A(TP[-1])
    ho = lambda P, N: mazeiro("#b8740f", "#ffcf4a", nami(P[:, 1] + 0.12 * N[:, 1] - 0.08 * np.sin(P[:, 0] * 40 + P[:, 2] * 25), 1.32, 1.78))
    for v, r in (((0.0, 0.4, 0.02), 0.13), ((-0.13, 0.3, 0.05), 0.085), ((0.13, 0.33, -0.02), 0.09), ((0.02, 0.27, 0.11), 0.08), ((0.02, 0.28, -0.12), 0.08)):
        v = A(v)
        t.tasu(himo([e + (0, -0.03, 0), e + v * 0.45 + v * (0.3, 0, 0.3), e + v * 0.8, e + v + (0.05, 0.02, 0)], [0.05, r, r * 0.62, 0.012], 12), ho, "honoo", 0.02, 0.008)
    kata.append(t)
    # はね
    hiji = {}
    for s in (1, -1):
        w, hiji[s] = tsubasa("hane" + na(s), s, (s * 0.2, 1.0, -0.2), (s * 0.84, 0.0, -0.42), (s * 0.05, 1.0, -0.1), KINU, lambda q: mazeiro("#f3dcae", "#e9b98c", nami(q[:, 1], 0.5, -0.1)), "#f3bd48", "saki" + na(s), 0.72, futo=1.25, tris=560)
        kata.append(w)
    kata.append(kanmuri("kanmuri", (0, 1.84, 0.26), 0.17, 0.23, 0.29, 7, (6, 0, 0), tani=0.42, hone="kanmuri", tris=620, atsu=0.03, fuchi=0.024, houseki=[(0, 0.36, (0.032, 0.046), "#ffcf3e")]))
    kata += lr(lambda s: medama("me" + na(s), b, (s * 0.25, 1.5), (0.112, 0.132), (s * 0.5, 0.05, 1), iro="#4a2c0c", hikari="#f3b62c", hitomi="#1a100a", fuchi="#2b180c", shiro="#ffffff", tris=230, kuro=0.5, iris=(0.8, 0.92), teri=0.3))
    hone = {
        "ne": (None, (0, 0, 0)),
        "karada": ("ne", (0, 0.6, -0.15)),
        "kubi": ("karada", (0, 0.88, 0.16)),
        "atama": ("kubi", (0, 1.2, 0.27)),
        "kanmuri": ("atama", (0, 1.84, 0.26)),
        "mimiR": ("atama", (0.38, 1.5, 0.22)),
        "mimiL": ("atama", (-0.38, 1.5, 0.22)),
        "meR": ("atama", tuple(kata[-2].at)),
        "meL": ("atama", tuple(kata[-1].at)),
        "mayuR": ("atama", (0.24, 1.7, 0.62)),
        "mayuL": ("atama", (-0.24, 1.7, 0.62)),
        "haneR": ("karada", (0.2, 1.0, -0.2)),
        "haneL": ("karada", (-0.2, 1.0, -0.2)),
        "sakiR": ("haneR", tuple(hiji[1])),
        "sakiL": ("haneL", tuple(hiji[-1])),
        "o1": ("karada", (0, 0.7, -0.72)),
        "o2": ("o1", (0.42, 0.42, -1.12)),
        "o3": ("o2", (0.93, 0.84, -1.04)),
        "honoo": ("o3", tuple(TP[-1])),
        "maeR": ("karada", (0.24, 0.74, 0.2)),
        "maeL": ("karada", (-0.24, 0.74, 0.2)),
        "ushiroR": ("karada", (0.28, 0.66, -0.52)),
        "ushiroL": ("karada", (-0.28, 0.66, -0.52)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.06, "ookisa": {"atama": 1.2}}
