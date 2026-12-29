# 4年・算数 ゼンマイロ：金色の 玉ロボット。よこの 大きな はぐるまと、下の 車輪が 回る
import numpy as np
from bui import haguruma, kinzoku, lr, mazeiro, na, nami
from nendo import A, Kata, himo, muki, rot, smax, tama, tsutsu, wa

C, R0 = A((0, 1.04, 0)), 0.8
KI = kinzoku("#b8690a", "#f2b412", "#ffdc34", "#fffbd6", tsuya=0.95)
DOU = kinzoku("#5f340e", "#a96626", "#d59a4b", "#ffeac0", tsuya=0.85)
KON = kinzoku("#0d1826", "#1d3753", "#376685", "#8cc4da", tsuya=0.4)
GIN = kinzoku("#4f4b3d", "#8f886f", "#d3ccae", "#ffffff")


def houkou(yoko, ue):  # 正面から よこへ yoko 度、上へ ue 度の 向き
    a, b = np.radians(yoko), np.radians(ue)
    return A((np.sin(a) * np.cos(b), np.sin(b), np.cos(a) * np.cos(b)))


def tsukuru():
    b = Kata("karada", vox=0.0145, tris=2000, kage=0.5)

    def basho(P):  # 玉の 上の 場所：よこの 角度・高さ・よこの 穴の まん中からの はなれ
        v = P - C
        h = np.hypot(v[:, 0], v[:, 2])
        return np.degrees(np.arctan2(np.abs(v[:, 0]), v[:, 2])), v[:, 1], np.hypot(v[:, 1] + 0.02, v[:, 2]), h

    def kuchi(P):  # 口：よこ長の すきま
        a, y, r, _ = basho(P)
        return (1 - nami(np.abs(y - 0.02), 0.03, 0.045)) * (1 - nami(a, 74, 78)) * nami(r, 0.5, 0.52)

    def tsugime(P):  # 板の つぎ目
        a, y, r, h = basho(P)
        e = lambda k: np.abs(np.radians(a - k)) * h
        return np.where(y < -0.06, np.minimum(e(42), e(138)), np.minimum(e(34), e(146)))

    def iro(P, N):
        a, y, r, _ = basho(P)
        ki, dou = KI(P, N), DOU(P, N)
        c = np.where(((y < -0.06) & (a > 42) & (a < 138))[:, None], dou, ki)
        c = mazeiro(c, "#7a430c", (1 - nami(tsugime(P), 0.004, 0.017)) * 0.9)
        c = mazeiro(c, "#0b1420", nami(kuchi(P), 0.25, 0.75))
        return mazeiro(c, KON(P, N), nami(R0 - np.linalg.norm(P - C, axis=1), 0.07, 0.085))  # 穴の 中

    b.tasu(tama(C, R0), iro, "karada")
    for s in (1, -1):
        b.hiku(tsutsu(C + (s * 0.68, -0.02, 0), 0.42, 0.42, 0.5, (0, 0, -90), r=0.03), 0.02)
    b.hiku(tsutsu(C + (0, -0.75, 0), 0.34, 0.34, 0.3), 0.02)
    b.deko(lambda P: 0.055 * kuchi(P) + 0.012 * (1 - nami(tsugime(P), 0.004, 0.016)))
    # 銅の わく
    w = Kata("waku", vox=0.0125, tris=1650, uv=0.95, kage=0.5)
    kara = lambda P, o, t: np.abs(np.linalg.norm(P - C, axis=1) - R0 - o) - t / 2
    r_ = lambda P: np.hypot(P[:, 1] - C[1] + 0.02, P[:, 2])
    w.tasu(lambda P: smax(kara(P, -0.005, 0.085), np.abs(r_(P) - 0.475) - 0.06, 0.02), DOU, "karada", 0, 0.004)
    w.tasu(lambda P: smax(smax(kara(P, 0.0, 0.075), np.abs(P[:, 0]) - 0.165, 0.014), C[1] + 0.5 - P[:, 1], 0.014), DOU, "karada", 0, 0.004)
    d = houkou(0, 55)
    w.tasu(tama(C + d * (R0 + 0.045), (0.055, 0.055, 0.035), R=muki(d)), DOU, "karada", 0.004, 0.003)
    for y, q in ((-0.055, 0.03), (-0.118, 0.034)):
        f = wa(C + (0, y, 0), np.sqrt(R0**2 - y * y) + 0.002, q, tate=0.85)
        w.tasu(lambda P, f=f: smax(f(P), 0.5 - r_(P), 0.01), DOU, "karada", 0.004, 0.004)
    w.tasu(wa(C + (0, -0.69, 0), 0.4, 0.05), DOU, "karada", 0.01, 0.004)
    for s in (1, -1):  # おくの 小さい はぐるま
        w.tasu(haguruma(C + (s * 0.5, 0.13, 0.13), muki((s, 0, 0)), 0.17, 0.05, 9, 0.08), KON, "karada", 0, 0.003)
        w.tasu(haguruma(C + (s * 0.49, -0.2, -0.1), muki((s, 0, 0)), 0.14, 0.045, 8, 0.08), KON, "karada", 0, 0.003)
        for a, e in ((50, 28), (61, 6), (33, -17), (56, -24)):  # 水色の びょう
            d = houkou(s * a, e)
            w.tasu(tama(C + d * (R0 + 0.004), (0.028, 0.028, 0.02), R=muki(d)), lambda P, N: mazeiro("#0f8f9e", "#6ff6f2", nami(N[:, 1] + N[:, 2] * 0.5, -0.3, 0.9)), "karada", 0, 0.003)
            b.nuru(tama(C + d * R0, 0.042), "#6b3c0c", 0.006)
    # 目の わくと、光る レンズ
    m = Kata("fuchi", vox=0.0105, tris=640, uv=1.15, kage=0.45)
    lens = []
    for s in (1, -1):
        d = houkou(s * 22.5, 15)
        p, R = C + d * R0, muki(d)
        M = R @ rot(90)
        m.tasu(tsutsu(p - d * 0.01, 0.2, 0.185, 0.12, R=M, r=0.022), DOU, "karada", 0, 0.004)
        m.tasu(wa(p + d * 0.05, 0.156, 0.036, R=M), DOU, "karada", 0.012, 0.004)
        m.nuru(tama(p + d * 0.05, (0.126, 0.126, 0.05), R=R), "#0a1a26", 0.008)

        def hikaru(P, N, p=p, R=R):
            q = (P - A(p)) @ R / 0.11
            k = np.sqrt(q[:, 0] ** 2 + q[:, 1] ** 2)
            c = mazeiro("#a8ffff", "#25cdee", nami(k, 0.1, 0.72))
            c = mazeiro(c, "#0c6f93", nami(k, 0.72, 1.0))
            return mazeiro(c, "#ffffff", 1 - nami(np.hypot(q[:, 0] - 0.3, q[:, 1] - 0.36), 0.16, 0.26))

        k = Kata("me" + na(s), vox=0.0085, tris=110, uv=1.8, kage=0.0)
        k.tasu(tama(p + d * 0.05, (0.112, 0.118, 0.045), R=R), hikaru, "me" + na(s))
        k.at = p + d * 0.05
        lens.append(k)
    # アンテナ
    t = Kata("antena", vox=0.0105, tris=640, kage=0.45)
    ne_ = {}
    for s in (1, -1):
        h, d, e = "ant" + na(s), A((s * 0.6, 0.76, 0.12)), A((s * 0.5, 0.86, 0.02))
        d, e = d / np.linalg.norm(d), e / np.linalg.norm(e)
        p, M = C + d * R0, muki(d) @ rot(90)
        t.tasu(tsutsu(p - d * 0.01, 0.112, 0.095, 0.09, R=M, r=0.016), DOU, "karada", 0, 0.004)
        t.tasu(tsutsu(p + d * 0.055, 0.066, 0.05, 0.07, R=M, r=0.014), DOU, h, 0.004, 0.004)
        q = p + d * 0.07
        t.tasu(himo([q, q + e * 0.26], [0.026, 0.021], 4), DOU, h, 0.004, 0.004)
        t.tasu(tama(q + e * 0.31, 0.082), GIN, h, 0.004, 0.004)
        ne_[h] = tuple(q)
    kata = [b, w, m, t]
    # よこの 大きな はぐるま・下の 車輪
    for s in (1, -1):
        g, h, c = Kata("hag" + na(s), vox=0.0115, tris=520, kage=0.45), "hag" + na(s), C + (s * 0.765, -0.02, 0)
        g.tasu(haguruma(c, muki((s, 0, 0)), 0.285, 0.08, 8, 0.115, kaku=0.016), DOU, h, 0, 0.004)
        g.tasu(tsutsu(c - (s * 0.2, 0, 0), 0.07, 0.07, 0.3, (0, 0, -90)), KON, h, 0, 0.004)
        g.tasu(tsutsu(c + (s * 0.07, 0, 0), 0.135, 0.118, 0.07, (0, 0, -90 * s), r=0.014), DOU, h, 0.004, 0.004)
        g.tasu(tsutsu(c + (s * 0.105, 0, 0), 0.066, 0.06, 0.05, (0, 0, -90 * s), r=0.014), DOU, h, 0.004, 0.004)
        mizo = wa(c + (s * 0.105, 0, 0), 0.078, 0.012, (0, 0, 90))
        g.nuru(mizo, "#4a270a", 0.006)
        kata.append(g)
    g = Kata("sharin", vox=0.0125, tris=420, kage=0.6)
    g.tasu(haguruma((0, 0.255, 0), muki((1, 0, 0)), 0.2, 0.055, 9, 0.26, kaku=0.016), DOU, "wa", 0, 0.004)
    for s in (1, -1):
        g.tasu(tsutsu((s * 0.13, 0.255, 0), 0.1, 0.09, 0.06, (0, 0, -90 * s), r=0.014), KON, "wa", 0.004, 0.004)
    kata += [g] + lens
    hone = {
        "ne": (None, (0, 0, 0)),
        "karada": ("ne", (0, 1.04, 0)),
        "meR": ("karada", tuple(lens[0].at)),
        "meL": ("karada", tuple(lens[1].at)),
        "antR": ("karada", ne_["antR"]),
        "antL": ("karada", ne_["antL"]),
        "hagR": ("karada", (0.765, 1.02, 0)),
        "hagL": ("karada", (-0.765, 1.02, 0)),
        "wa": ("karada", (0, 0.255, 0)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.03}
