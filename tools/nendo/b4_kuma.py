# 4年の ぬし クマヨロイ：木の よろいを 着た くま。手に 木の えだ
import numpy as np
from bui import happa, houseki_iro, kanmuri, kesaki, kinzoku, lr, maru, mazeiro, medama, mokume, na, nami, noseru, sen, tate, yane
from nendo import A, Kata, awase, hako, himo, kasanari, kawa, mazeru, muki, rgb, rot, smax, tama, wa

C0, C1, KAO, HANA = "#54301f", "#8f5a3a", "#f0d2a6", "#2b1a17"
KIN2 = kinzoku("#96692a", "#dcb163", "#f8de98", "#fff8e0", tsuya=0.85)
HA = ("#4d9a2a", "#95d64a", "#33701f")


def tsukuru():
    ke = lambda P, N: mazeiro(C0, C1, nami(P[:, 1] + 0.25 * N[:, 1], 0.1, 1.7))
    b = Kata("karada", vox=0.0155, tris=2300, uv=1.1, ke=0.02)
    dou = awase(tama((0, 0.78, 0.0), (0.43, 0.4, 0.36)), tama((0, 0.52, 0.0), (0.41, 0.26, 0.34)), k=0.1)
    b.tasu(dou, ke, "karada")
    # 頭
    b.tasu(tama((0, 1.4, 0.06), (0.5, 0.43, 0.45)), ke, "atama", 0.1, 0.05)
    b.tasu(tama((0, 1.26, 0.1), (0.47, 0.3, 0.41)), ke, "atama", 0.1, 0.05)
    b.tasu(tama((0, 1.245, 0.42), (0.225, 0.185, 0.18)), ke, "atama", 0.06, 0.03)
    b.nuru(tama((0, 1.235, 0.55), (0.222, 0.182, 0.2)), KAO, 0.012)
    for s in (1, -1):
        m = "mimi" + na(s)
        b.tasu(tama((s * 0.42, 1.76, -0.02), (0.165, 0.165, 0.085), (0, s * 16, -s * 12)), ke, m, 0.04, 0.02)
        n = tama((s * 0.42, 1.75, 0.065), (0.1, 0.105, 0.06), (0, s * 16, -s * 12))
        b.hiku(n, 0.02)
        b.nuru(lambda P, n=n: n(P) - 0.008, "#e2ab7c", 0.012, omote=(0, 0, 1))
        kesaki(b, (s * 0.33, 1.72, 3), (0, 0, -1), (s * 0.4, 0.8, 0.3), 0.08, 0.05, ke, m, 0.03)
        for y, zz, ln in ((1.32, 0.12, 0.08), (1.2, 0.04, 0.09), (1.09, 0.12, 0.08)):  # ほおの 毛
            kesaki(b, (s * 3, y, zz), (-s, 0, 0), (s * 0.6, -1, 0), ln, 0.09, ke, "atama", 0.06, 0.03)
        maru(b, (s * 0.33, 1.27), (0.075, 0.045), "#f2925e", 0.7, 0.025)
        sen(b, [(0, 1.235), (0, 1.185), (s * 0.05, 1.155), (s * 0.115, 1.165), (s * 0.15, 1.205)], [0.008, 0.009, 0.0095, 0.009, 0.006], "#4a2618")
        # 手・足
        t, a = "te" + na(s), "ashi" + na(s)
        p = [(0.37, 0.98, 0.0), (0.6, 0.84, 0.04), (0.67, 0.64, 0.1), (0.66, 0.46, 0.2)] if s < 0 else [(0.37, 0.98, 0.0), (0.6, 0.84, 0.05), (0.68, 0.64, 0.17), (0.62, 0.5, 0.36)]
        p = [(s * x, y, z) for x, y, z in p]
        b.tasu(himo(p, [0.17, 0.165, 0.145, 0.13], 14), ke, t, 0.05, 0.04)
        b.tasu(tama(A(p[3]) + (0, -0.02, 0.03), (0.135, 0.12, 0.13)), ke, t, 0.03, 0.03)
        for j, d in enumerate((-0.072, 0.0, 0.072)):  # にぎった ゆび
            b.tasu(tama(A(p[3]) + (d, -0.035 - 0.012 * (j == 1), 0.125), (0.047, 0.07, 0.05)), ke, t, 0.012, 0.01)
        b.tasu(himo([(s * 0.23, 0.4, 0.0), (s * 0.25, 0.12, 0.02)], [0.19, 0.165], 6), ke, a, 0.05, 0.04)
        b.tasu(tama((s * 0.26, 0.09, 0.12), (0.175, 0.095, 0.19)), ke, a, 0.05, 0.03)
        for d in (-0.055, 0.055):
            b.nuru(himo([(s * 0.26 + d, 0.02, 0.3), (s * 0.26 + d, 0.11, 0.285)], [0.009, 0.007], 6), "#4a2618", 0.006)
    for x, y, d, ln in ((0.0, 1.8, (0.35, 0.2, 1), 0.1), (-0.05, 1.82, (-0.5, 0.35, 0.8), 0.09), (0.02, 1.78, (0.05, -0.5, 1), 0.12)):  # ひたいの 毛
        kesaki(b, (x, 3, 0.36), (0, -1, 0), d, ln, 0.045, "#6d3c22", "atama", 0.02, 0.01)
    b.tasu(tama((0, 0.46, -0.36), (0.13, 0.12, 0.11)), ke, "o", 0.03)
    kata = [b]
    h = Kata("hana", vox=0.0095, tris=420, uv=1.3, kage=0.25)
    z = b.hada((0, 1.315, 3), (0, 0, -1), 6)[0]
    h.tasu(tama(z + (0, 0, 0.012), (0.085, 0.056, 0.055)), HANA, "atama")
    h.nuru(tama(z + (-0.018, 0.034, 0.045), (0.034, 0.014, 0.03)), "#8f7a78", 0.008)
    for s in (1, -1):  # まゆ
        q = [b.hada((s * x, y, 3), (0, 0, -1), 6)[0] + (0, 0, 0.002) for x, y in ((0.125, 1.585), (0.2, 1.605), (0.28, 1.58))]
        h.tasu(himo(q, [(0.032, 0.03), (0.042, 0.038), (0.03, 0.028)], 10), "#63351d", "mayu" + na(s), 0, 0.01)
    kata.append(h)
    # よろい（木と 金の ふち）
    y = Kata("yoroi", vox=0.0135, tris=1700, uv=1.05, kage=0.65)
    u = Kata("yoroiUde", vox=0.0135, tris=1100, uv=1.05, kage=0.65)  # うでの よろいは 別の 形に する（うでを 上げた とき、胴の 板と くっついて のびない）
    kiT = mokume("#b98a4c", "#7a5325", (0, 1, 0), 26, 0.62)
    kiY = mokume("#b08044", "#734c20", (1, 0.12, 0), 24, 0.62, 3)
    mune = awase(tama((0, 0.8, 0.0), (0.435, 0.4, 0.37)), k=0.1)
    ue_ = lambda x: 1.075 - 0.19 * np.clip(1 - np.abs(x) / 0.24, 0, 1)  # V字の えり
    sita = lambda x: 0.71 - 0.11 * np.clip(1 - np.abs(x) / 0.36, 0, 1)
    y.tasu(lambda P: smax(yane(mune, 0.03, 0.06)(P), np.maximum(P[:, 1] - np.where(P[:, 2] > 0, ue_(P[:, 0]), 1.06), np.where(P[:, 2] > 0, sita(P[:, 0]), 0.7) - P[:, 1]), 0.014), kiY, "karada", 0, 0.004)

    def ita_(P, N):  # 腹の たて板
        c = kiT(P, N)
        a = np.arctan2(P[:, 0], P[:, 2]) / 0.2
        return mazeiro(c, "#4b2a10", (1 - nami(np.abs(a % 1 - 0.5) * 0.09, 0.004, 0.011)) * 0.85)

    y.tasu(lambda P: smax(yane(dou, 0.018, 0.05)(P), np.maximum(P[:, 1] - 0.76, 0.5 - P[:, 1]), 0.012), ita_, "karada", 0, 0.004)

    def fuchi(f, pts, r, hone, n=24, off=0.055, closed=False, k=y):  # 金の ふち：面に そわせた 太い 線
        q, _ = noseru(f, pts, off)
        q = np.concatenate([q, q[:1]]) if closed else q
        k.tasu(himo(q, [r] * len(q), n), KIN2, hone, 0.004, 0.004)

    xs = np.linspace(-0.4, 0.4, 13)
    fuchi(mune, [(x, float(ue_(x)), np.sqrt(max(0.01, 0.2 - x * x))) for x in np.append(xs, 0)[np.argsort(np.append(xs, 0))]], 0.026, "karada", 34)
    fuchi(mune, [(x, float(sita(x)), np.sqrt(max(0.01, 0.2 - x * x))) for x in xs], 0.026, "karada", 34)
    fuchi(mune, [(0, 0.88, 0.4), (0, 0.76, 0.42), (0, 0.61, 0.4)], 0.02, "karada", 10)
    # おび
    y.tasu(lambda P: smax(yane(dou, 0.045, 0.05)(P), np.abs(P[:, 1] - 0.505) - 0.045, 0.012), mokume("#8a5a2e", "#573212", (1, 0, 0), 30, 0.5, 5), "karada", 0, 0.004)
    # 腰の 板
    for s in (1, -1):
        kosi = tama((s * 0.17, 0.42, 0.0), (0.33, 0.24, 0.35))
        f = lambda P, s=s, kosi=kosi: smax(smax(yane(kosi, 0.02, 0.05)(P), np.maximum(P[:, 1] - 0.475, 0.31 + 0.12 * np.clip(0.34 - P[:, 0] * s, 0, 1) - P[:, 1]), 0.014), 0.1 - P[:, 0] * s, 0.014)
        y.tasu(f, kiT, "karada", 0, 0.004)
        p = [(s * 0.13, 0.35, 0.33), (s * 0.24, 0.325, 0.3), (s * 0.36, 0.315, 0.2), (s * 0.45, 0.31, 0.05), (s * 0.44, 0.31, -0.12), (s * 0.3, 0.32, -0.28), (s * 0.13, 0.35, -0.33)]
        fuchi(kosi, p, 0.024, "karada", 24, 0.045)
        # ひざの 板
        hiza = himo([(s * 0.23, 0.4, 0.0), (s * 0.25, 0.12, 0.02)], [0.19, 0.17], 6)
        y.tasu(lambda P, hiza=hiza, s=s: smax(yane(hiza, 0.018, 0.045)(P), np.abs(P[:, 1] - 0.215 - 0.05 * np.clip(1 - np.abs(P[:, 0] - s * 0.245) / 0.12, 0, 1) * (P[:, 2] > 0)) - 0.062, 0.012), kiY, "ashi" + na(s), 0, 0.004)
        for dy in (0.062, -0.062):
            p = [(s * 0.245 + 0.2 * np.sin(k), 0.215 + dy + 0.05 * max(0, 1 - abs(np.sin(k)) * 1.6) * (np.cos(k) > 0), 0.02 + 0.2 * np.cos(k)) for k in np.linspace(0, 2 * np.pi, 16, endpoint=False)]
            fuchi(hiza, p, 0.017, "ashi" + na(s), 40, 0.035, True)
        # うでの 板
        pu = [(0.6, 0.84, 0.04), (0.67, 0.64, 0.1), (0.66, 0.5, 0.18)] if s < 0 else [(0.6, 0.84, 0.05), (0.68, 0.64, 0.17), (0.64, 0.53, 0.31)]
        pu = [(s * x, yy, zz) for x, yy, zz in pu]
        ude = himo(pu, [0.165, 0.15, 0.14], 10)
        m0 = (A(pu[1]) + A(pu[2])) / 2 * 0.65 + A(pu[0]) * 0.35 * 1.0
        T = A(pu[2]) - A(pu[0])
        T /= np.linalg.norm(T)
        c = A(pu[1])
        u.tasu(lambda P, ude=ude, T=T, c=c: smax(yane(ude, 0.022, 0.05)(P), np.abs((P - c) @ T) - 0.105, 0.012), kiT, "te" + na(s), 0, 0.004)
        X = A((s, 0, 0.35)) - T * float(A((s, 0, 0.35)) @ T)
        X /= np.linalg.norm(X)
        Y = np.cross(T, X)
        for d in (0.105, -0.105):
            p = [c + T * d + (X * np.cos(k) + Y * np.sin(k)) * 0.17 for k in np.linspace(0, 2 * np.pi, 14, endpoint=False)]
            fuchi(ude, p, 0.02, "te" + na(s), 36, 0.04, True, u)
        # かたの 板
        big = s > 0
        r = (0.275, 0.235, 0.285) if big else (0.235, 0.2, 0.245)
        kc = A((s * (0.53 if big else 0.5), 1.0, 0.02))
        R = rot(0, 0, -s * 22)
        kt = tama(kc, r, R=R)
        n = A(R) @ A((s * 0.35, 1, 0))
        n /= np.linalg.norm(n)
        u.tasu(lambda P, kt=kt, n=n, kc=kc: smax(yane(kt, -0.01, 0.055)(P), -((P - kc) @ n) - 0.015, 0.014), kiY, "te" + na(s), 0, 0.004)
        U = np.cross(n, A((0, 0, 1)))
        U /= np.linalg.norm(U)
        V = np.cross(U, n)
        p = [kc - n * 0.012 + (U * np.cos(k) * r[0] + V * np.sin(k) * r[2]) for k in np.linspace(0, 2 * np.pi, 16, endpoint=False)]
        fuchi(kt, p, 0.027, "te" + na(s), 40, 0.012, True, u)
    kata += [y, u]
    # はっぱ
    l = Kata("happa", vox=0.0115, tris=1000, uv=0.8, kage=0.45)

    def ha(moto, o, d, w, ln, ro, hone, uki=0.012, ne=0.5, neru=78, sori=0.05):  # 面に はりつけた はっぱ
        p, n = moto.hada(o, d, 6)
        R = muki(n) @ rot(0, 0, ro) @ rot(neru - 90 + 90 * 0)  # y が 面に そう
        f, c = happa(p + n * uki - A(R)[:, 1] * ln * ne, R, w, ln, sori=sori, t=0.024, iro=HA)
        l.tasu(f, c, hone, 0, 0.004)

    for s in (1, -1):
        ha(y, (s * 0.165, 0.86, 3), (0, 0, -1), 0.13, 0.24, -s * 32, "karada", neru=90)
        ha(y, (s * 0.3, 0.955, 3), (0, 0, -1), 0.115, 0.2, -s * 48, "karada", neru=90)
        ha(y, (s * 0.07, 0.515, 3), (0, 0, -1), 0.05, 0.075, -s * 30, "karada", neru=90)
        ha(y, (s * 0.2, 0.505, 3), (0, 0, -1), 0.034, 0.045, 0, "karada", neru=90)
        ha(y, (s * 0.25, 0.25, 3), (0, 0, -1), 0.075, 0.135, 0, "ashi" + na(s), neru=90)
        for ro in (28, -28):
            ha(u, (s * 3, 0.66, 0.2 if s > 0 else 0.12), (-s, 0, 0), 0.075, 0.13, ro, "te" + na(s), ne=0.15, neru=90)
    ha(u, (0.62, 1.05, 3), (0, 0, -1), 0.075, 0.13, -60, "teR", neru=90)
    for dx, ro, ln in ((0, 180, 0.26), (0.085, 155, 0.2), (-0.085, 205, 0.2)):  # おびから さがる はっぱ
        f, c = happa((dx, 0.475, 0.41), rot(0, 0, ro) @ rot(0, 180) @ rot(-8), 0.135, ln, sori=0.08, t=0.026, iro=HA)
        l.tasu(f, c, "happa", 0, 0.004)
    for ro, ln in ((-14, 0.25), (-52, 0.2)):  # かたの 上の はっぱ
        f, c = happa((0.6, 1.17, 0.05), rot(0, 0, ro) @ rot(-10), 0.13, ln, sori=0.1, t=0.026, iro=HA)
        l.tasu(f, c, "teR", 0, 0.004)
    kata.append(l)
    # 木の えだ（右手）
    e = Kata("eda", vox=0.0115, tris=480, uv=0.95, kage=0.5)
    g = A((0.62, 0.47, 0.42))
    D = A((-0.82, 0.42, 0.22))
    D /= np.linalg.norm(D)
    ki = mokume("#a56b38", "#6b3d1b", D, 30, 0.6, 7)
    e.tasu(himo([g - D * 0.42, g - D * 0.38, g, g + D * 0.36], [0.036, 0.04, 0.045, 0.06], 12), ki, "eda", 0, 0.004)
    q = g + D * 0.34
    for v, r in (((-0.18, 0.05, 0.05), 0.05), ((-0.12, 0.2, 0.04), 0.045), ((-0.2, -0.07, 0.07), 0.038)):
        v = A(v)
        e.tasu(himo([q, q + v * 0.55 + (0, 0.015, 0), q + v * 1.1], [r, r * 0.75, 0.012], 10), ki, "eda", 0.03, 0.004)
    p = g + D * 0.2
    e.tasu(himo([p, p + (0.02, 0.09, 0.0), p + (0.0, 0.17, 0.01)], [0.036, 0.026, 0.01], 8), ki, "eda", 0.02, 0.004)
    kata.append(e)
    kn = kanmuri("kanmuri", (0, 1.79, 0.03), 0.18, 0.235, 0.27, 8, (3, 0, 0), tani=0.4, c=KIN2, naka="#7a3f12", tama_=0.02, hone="kanmuri", tris=700, atsu=0.03, fuchi=0.024, vox=0.0095,
                 houseki=[(a, 0.42, (0.036, 0.052), "#4fb82e") for a in (0, 90, -90, 180)] + [(a, 0.36, 0.02, "#e9563a") for a in (45, -45)])
    kata.append(kn)
    kata += lr(lambda s: medama("me" + na(s), b, (s * 0.205, 1.41), (0.078, 0.095), (s * 0.3, 0.02, 1), iro="#2a130b", hikari="#8a4c26", hitomi="#120805", fuchi="#1c0d07", tris=220))
    hone = {
        "ne": (None, (0, 0, 0)),
        "karada": ("ne", (0, 0.5, 0)),
        "atama": ("karada", (0, 1.06, 0.03)),
        "kanmuri": ("atama", (0, 1.79, 0.03)),
        "mimiR": ("atama", (0.36, 1.65, -0.02)),
        "mimiL": ("atama", (-0.36, 1.65, -0.02)),
        "meR": ("atama", tuple(kata[-2].at)),
        "meL": ("atama", tuple(kata[-1].at)),
        "mayuR": ("atama", (0.2, 1.6, 0.45)),
        "mayuL": ("atama", (-0.2, 1.6, 0.45)),
        "teR": ("karada", (0.38, 1.0, 0.0)),
        "teL": ("karada", (-0.38, 1.0, 0.0)),
        "eda": ("teR", tuple(g)),
        "happa": ("karada", (0, 0.49, 0.4)),
        "o": ("karada", (0, 0.46, -0.3)),
        "ashiR": ("ne", (0.23, 0.44, 0.0)),
        "ashiL": ("ne", (-0.23, 0.44, 0.0)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.05}
