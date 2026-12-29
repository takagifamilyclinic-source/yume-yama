# 4年・漢字 フクロハカセ：こん色の ふくろう。四角い ぼうしと、まきもの
import numpy as np
from bui import kesaki, lr, medama, mazeiro, mikazuki, na, nami, tate
from nendo import A, Kata, awase, hako, himo, mazeru, muki, rot, tama, tsutsu, wa

C0, C1, KO = "#36427c", "#5b6cb2", "#28315f"
KAO, KAO2 = "#a3aed8", "#7884ba"
KAMI, KAMI2 = "#f3e3bd", "#cfae78"


def tsukuru():
    kon = tate(0.15, 1.7, C0, C1)
    b = Kata("karada", vox=0.0145, tris=2500, ke=0.018)
    b.tasu(tama((0, 0.68, -0.01), (0.6, 0.56, 0.53)), kon, "karada", 0.1, 0.05)
    b.tasu(tama((0, 1.33, 0.04), (0.57, 0.45, 0.48)), kon, "atama", 0.24, 0.05)
    # 顔：2つの 丸い 灰むらさき
    kao = awase(tama((0.245, 1.31, 0.42), (0.285, 0.275, 0.4)), tama((-0.245, 1.31, 0.42), (0.285, 0.275, 0.4)), tama((0, 1.2, 0.42), (0.2, 0.13, 0.4)), k=0.04)
    b.nuru(kao, tate(1.05, 1.55, KAO, mazeru(KAO, KAO2, 0.55)), 0.016)
    for s in (1, -1):  # V字の まゆから、つの羽へ
        p = [b.hada((s * x, y, 3), (0, 0, -1), 6) for x, y in ((0.0, 1.4), (0.13, 1.52), (0.31, 1.61))]
        q = [a + n * 0.012 for a, n in p] + [(s * 0.52, 1.71, 0.24), (s * 0.63, 1.86, 0.14), (s * 0.64, 2.03, 0.1)]
        b.tasu(himo(q, [(0.05, 0.05), (0.085, 0.07), (0.115, 0.085), (0.12, 0.085), (0.085, 0.065), (0.014, 0.014)], 24, side=(-0.4 * s, 1, 0.15)), mazeru(C0, C1, 0.3), ["atama", "atama", "mimi" + na(s)], 0.035, 0.01)
        q = [p[2][0] + p[2][1] * 0.0, (s * 0.5, 1.61, 0.25), (s * 0.63, 1.69, 0.17), (s * 0.68, 1.8, 0.13)]
        b.tasu(himo(q, [(0.05, 0.05), (0.085, 0.07), (0.06, 0.05), (0.012, 0.012)], 16, side=(-0.4 * s, 1, 0.15)), mazeru(C0, C1, 0.15), ["atama", "mimi" + na(s)], 0.03, 0.01)
        for y, zz, ln, r in ((1.2, 0.14, 0.1, 0.1), (1.09, 0.0, 0.09, 0.1), (1.32, 0.05, 0.08, 0.1)):  # ほおの 羽
            kesaki(b, (s * 3, y, zz), (-s, 0, 0), (s * 0.5, -1, 0), ln, r, kon, "atama", 0.07, 0.04)
    b.nuru(himo([(0, 1.38, 0.55), (0, 1.52, 0.5), (0, 1.75, 0.3)], [0.012, 0.12, 0.26], 12), mazeru(C0, C1, 0.45), 0.012)
    for y, xs in ((0.92, (-0.24, 0, 0.24)), (0.79, (-0.13, 0.13)), (0.69, (-0.27, 0, 0.27)), (0.58, (-0.14, 0.14))):  # むねの 羽
        for x in xs:
            mikazuki(b, (x, y), (0.085, 0.075), "#2a3365", 0.85, hoso=0.3)
    for x, ln in ((0.05, 0.34), (0.19, 0.27), (-0.1, 0.27)):  # しっぽ
        b.tasu(himo([(x * 0.6, 0.42, -0.4), (x, 0.28, -0.4 - ln * 0.55), (x * 1.3, 0.2, -0.4 - ln)], [(0.13, 0.08), (0.12, 0.05), (0.05, 0.025)], 12, side=(1, 0, 0)), KO, "o", 0.04, 0.03)
    kata = [b]
    # くちばし
    k = Kata("kuchi", vox=0.0085, tris=230, uv=1.2, kage=0.3)
    z = b.hada((0, 1.22, 3), (0, 0, -1), 6)[0][2]
    k.tasu(himo([(0, 1.31, z - 0.03), (0, 1.26, z + 0.09), (0, 1.15, z + 0.125), (0, 1.05, z + 0.07)], [(0.075, 0.06), (0.09, 0.07), (0.064, 0.055), (0.014, 0.014)], 14), tate(1.06, 1.32, "#a35f24", "#e8a856"), "atama")
    k.nuru(himo([(0.025, 1.26, z + 0.155), (0.028, 1.17, z + 0.18)], [0.014, 0.008], 6), "#fbd9a0", 0.01, 0.9)
    kata.append(k)
    # 羽
    for s in (1, -1):
        h = "hane" + na(s)
        w = Kata(h, vox=0.0135, tris=700, ke=0.015)
        mae = (lambda y: 0.08 + max(0, 0.95 - y) * 0.62) if s > 0 else (lambda y: 0.0)  # まきものを 持つ ほうは、先が 前へ
        w.tasu(tama((s * 0.6, 0.85, 0.06 if s > 0 else 0.0), (0.135, 0.33, 0.27), (-14 if s > 0 else 12, 0, s * 8)), kon, h, 0.04, 0.03)
        for y, zz, r, ln in ((0.63, 0.1, 0.115, 0.2), (0.57, -0.02, 0.12, 0.24), (0.55, -0.15, 0.115, 0.24), (0.63, -0.25, 0.1, 0.2)):
            w.tasu(himo([(s * 0.63, y + 0.1, zz + 0.04 + mae(y + 0.1)), (s * 0.68, y - 0.02, zz - 0.02 + mae(y)), (s * 0.665, y - ln * 0.7, zz - 0.06 + mae(y - ln * 0.7))], [(r * 0.9, 0.06), (r, 0.05), (r * 0.35, 0.025)], 12, side=(0, 0.2, 1)), mazeru(C0, C1, 0.12), h, 0.022, 0.015)
        for y, zz in ((0.92, 0.0), (0.83, 0.12), (0.82, -0.12), (0.72, 0.0)):
            mikazuki(w, (0, 0), (0.085, 0.075), "#2a3365", 0.8, d=(-s, 0, 0), o=(s * 3, y, zz + mae(y)), hoso=0.3)
        kata.append(w)
    # 足
    a = Kata("ashi", vox=0.0105, tris=560, kage=0.8)
    for s in (1, -1):
        h, x = "ashi" + na(s), s * 0.23
        a.tasu(tama((x, 0.15, 0.07), (0.12, 0.08, 0.12)), "#9a5f2c", h, 0.03, 0.02)
        for dx, dz in ((-0.12, 0.17), (0.0, 0.21), (0.12, 0.17)):
            a.tasu(himo([(x + dx * 0.3, 0.12, 0.1), (x + dx * 0.8, 0.095, 0.08 + dz * 0.75), (x + dx, 0.05, 0.08 + dz)], [0.055, 0.058, 0.04], 8), tate(0.02, 0.15, "#a9682e", "#dd9d55"), h, 0.015, 0.008)
    kata.append(a)
    # 四角い ぼうし（がくしの ぼうし）
    n = Kata("boushi", vox=0.0125, tris=900, uv=0.95, kage=0.6)
    B0, B1 = "#1b2341", "#38456f"
    R = rot(-7)
    t = lambda x, y, z: A((0, 1.72, 0.0)) + R @ A((x, y, z))
    n.tasu(tsutsu(t(0, 0.06, 0), 0.355, 0.315, 0.3, R=R, r=0.025), tate(1.65, 1.95, B0, B1), "boushi", 0, 0.004)
    n.tasu(hako(t(0, 0.235, 0), (0.78, 0.05, 0.78), R=R @ rot(0, 45), r=0.016), lambda P, N: mazeiro(B0, B1, nami(N @ A((-0.3, 0.75, 0.5)), -0.2, 0.9)), "boushi", 0, 0.004)
    n.tasu(tama(t(0, 0.268, 0), (0.05, 0.026, 0.05)), "#e5a63a", "boushi", 0.003, 0.003)
    n.tasu(himo([t(0, 0.272, 0), t(0.2, 0.27, 0.06), t(0.43, 0.27, 0.1), t(0.5, 0.235, 0.112)], [0.014] * 4, 14), "#e5a63a", "boushi", 0.003, 0.003)
    kata.append(n)
    f = Kata("fusa", vox=0.0095, tris=420, uv=0.9, kage=0.4)
    p = t(0.5, 0.235, 0.112)
    f.tasu(himo([p, p - (0, 0.17, 0)], [0.013, 0.013], 4), "#e5a63a", "fusa", 0, 0.004)
    f.tasu(tama(p - (0, 0.185, 0), (0.036, 0.034, 0.036)), "#f3bb4d", "fusa", 0.004, 0.003)
    f.tasu(tsutsu(p - (0, 0.29, 0), 0.062, 0.034, 0.19, r=0.012), lambda P, N: mazeiro("#f0b445", "#b9741c", nami(np.abs(np.sin(np.arctan2(P[:, 0] - p[0], P[:, 2] - p[2]) * 5)), 0.8, 1.0) * 0.7), "fusa", 0.006, 0.004)
    kata.append(f)
    # まきもの
    m = Kata("maki", vox=0.0105, tris=900, uv=1.05, kage=0.55)
    e0, e1 = A((0.12, 0.43, 0.58)), A((0.93, 0.47, 0.17))
    T = (e1 - e0) / np.linalg.norm(e1 - e0)
    L = float(np.linalg.norm(e1 - e0))
    M = muki(T)
    g = tsutsu((e0 + e1) / 2, 0.1, 0.1, L, R=M @ rot(90), r=0.012)

    def kami(P, N):
        v = (P - e0) @ M
        r, a, z = np.hypot(v[:, 0], v[:, 1]), np.arctan2(v[:, 1], v[:, 0]) / (2 * np.pi), v[:, 2] / L
        c = mazeiro(KAMI, KAMI2, nami(np.abs(z - 0.5), 0.3, 0.52) * 0.7)
        c = mazeiro(c, "#9b7a48", (1 - nami(np.abs(((a + 0.3) % 1) - 0.5) * r, 0.002, 0.007)) * 0.8)  # 紙の はし
        u = ((r / 0.03 - a) % 1)  # うずまきの 小口
        hasi = nami(np.abs(N @ T), 0.7, 0.85)
        return mazeiro(c, mazeiro(mazeru(KAMI, KAMI2, 0.35), "#7d5c30", 1 - nami(np.abs(u - 0.5), 0.1, 0.24)), hasi)

    m.tasu(g, kami, "maki", 0, 0.003)
    m.deko(lambda P: -0.026 * nami(np.abs((P - e0) @ T / L - 0.5), 0.2, 0.5))
    c = (e0 + e1) / 2 + T * 0.1
    m.tasu(wa(c, 0.1, 0.022, R=M @ rot(90), tate=1.9), "#c33328", "maki", 0.003, 0.003)
    kazari = M @ A((0, -0.2, 0))
    c2 = c + A((0.02, -0.095, 0.06))
    m.tasu(tama(c2, (0.04, 0.034, 0.034)), "#d23f31", "maki", 0.005, 0.003)
    for dx in (0.055, -0.045):
        m.tasu(himo([c2, c2 + (dx * 0.6, -0.07, 0.025), c2 + (dx * 1.3, -0.15, 0.02)], [(0.022, 0.012), (0.034, 0.012), (0.036, 0.011)], 8, side=(1, 0, -0.3)), "#c33328", "maki", 0.005, 0.003)
    kata.append(m)
    kata += lr(lambda s: medama("me" + na(s), b, (s * 0.245, 1.315), (0.142, 0.142), (s * 0.28, 0.0, 1), iro="#1d4585", hikari="#4a86d2", hitomi="#0d1524", fuchi="#2b2a45", shiro="#ffeccb", tris=230, kuro=0.46, iris=(0.66, 0.7), deru=0.42, mabuta=(0.2, 0.1, KAO2, "#232a52"), teri=0.2))
    hone = {
        "ne": (None, (0, 0, 0)),
        "karada": ("ne", (0, 0.5, 0)),
        "atama": ("karada", (0, 1.05, 0.02)),
        "mimiR": ("atama", (0.46, 1.66, 0.26)),
        "mimiL": ("atama", (-0.46, 1.66, 0.26)),
        "meR": ("atama", tuple(kata[-2].at)),
        "meL": ("atama", tuple(kata[-1].at)),
        "boushi": ("atama", (0, 1.7, 0)),
        "fusa": ("boushi", tuple(p)),
        "haneR": ("karada", (0.52, 1.08, 0.14)),
        "haneL": ("karada", (-0.52, 1.08, 0.0)),
        "maki": ("haneR", tuple((e0 + e1) / 2)),
        "o": ("karada", (0, 0.42, -0.4)),
        "ashiR": ("ne", (0.23, 0.25, 0.04)),
        "ashiL": ("ne", (-0.23, 0.25, 0.04)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.06}
