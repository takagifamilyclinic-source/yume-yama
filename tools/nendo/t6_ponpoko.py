# 6年・漢字 ポンポコムシャ：たぬきの さむらい。大きな 筆を やりの ように 持つ
import numpy as np
from bui import gizagiza, happa, kinzoku, lr, maru, mazeiro, medama, mokume, na, nami, sen, tate
from nendo import A, Kata, hako, himo, ita, kasanari, kawa, mazeru, muki, nozoku, rgb, rot, smax, tama, tsutsu, wa

CHA0, CHA1, KO, KAO, NUNO, NUNO2 = "#94502a", "#c47442", "#50291b", "#fff3e2", "#565a24", "#7c8036"
TETSU = kinzoku("#2c2b33", "#5d5c67", "#7f7e8b", "#b9bac8", tsuya=0.7)
FUCHI = kinzoku("#5f3118", "#9d5a30", "#c98552", "#ffd9b4", tsuya=0.5)


def kozane(u, v, haba, takasa, P, N):
    """よろいの こざね：四角い 鉄の 板の ならび（u＝よこ、v＝たて）"""
    a, b = np.abs((u / haba) % 1 - 0.5), np.abs((v / takasa) % 1 - 0.5)
    c = TETSU(P, N)
    c = mazeiro(c, mazeru("#6e6d78", "#c6c5d2", 0.6), nami((v / takasa) % 1, 0.55, 0.95) * 0.45)
    return mazeiro(c, "#26242b", nami(np.maximum(a, b), 0.415, 0.47))


def tsukuru():
    ke = lambda P, N: mazeiro(CHA0, CHA1, nami(P[:, 1] + 0.2 * N[:, 1], 0.9, 1.7))
    koi = tate(0, 1.2, "#40200f", "#643725")
    b = Kata("karada", vox=0.0145, tris=1900, ke=0.018)
    b.tasu(tama((0, 1.4, 0.08), (0.49, 0.39, 0.43)), ke, "atama", 0.1, 0.05)
    b.tasu(tama((0, 1.24, 0.17), (0.43, 0.24, 0.36)), ke, "atama", 0.12, 0.05)
    b.tasu(himo([(0, 1.25, 0.42), (0, 1.235, 0.56)], [(0.2, 0.15), (0.13, 0.1)], 8), ke, "atama", 0.1, 0.03)
    # 顔：目の まわりが こげ茶、鼻づらは 白
    for s in (1, -1):
        b.nuru(tama((s * 0.27, 1.36, 0.45), (0.235, 0.135, 0.36), (0, 0, -s * 16)), lambda P, N: mazeiro(KO, "#6b3a26", nami(P[:, 1], 1.25, 1.5)), 0.012)
    b.nuru(tama((0, 1.235, 0.6), (0.175, 0.145, 0.24)), KAO, 0.012)
    for s in (1, -1):
        maru(b, (s * 0.135, 1.545), (0.062, 0.03), "#ffe9cf", 1, 0.008, ro=s * 20)
        sen(b, [(0, 1.215), (s * 0.02, 1.185), (s * 0.075, 1.175), (s * 0.12, 1.2)], 0.0085, "#43201a")
        m = "mimi" + na(s)
        b.tasu(tama((s * 0.4, 1.79, 0.0), (0.135, 0.15, 0.07), (0, s * 18, -s * 18)), lambda P, N: mazeiro(ke(P, N), KO, nami(P[:, 1], 1.8, 1.86)), m, 0.03, 0.01)
        n = tama((s * 0.4, 1.775, 0.06), (0.078, 0.09, 0.05), (0, s * 18, -s * 18))
        b.hiku(n, 0.02)
        b.nuru(lambda P, n=n: n(P) - 0.01, "#ee9a80", 0.01, omote=(0, 0, 1))
    # しっぽ：しまもよう
    o = himo([(0.05, 0.42, -0.26), (0.32, 0.3, -0.46), (0.66, 0.4, -0.55), (0.92, 0.68, -0.52), (1.02, 0.98, -0.46)], [0.1, 0.2, 0.26, 0.245, 0.09], 22)

    def oiro(P, N):
        k = o.tt(P) + gizagiza(P, 0.02, 24)
        return mazeiro(mazeru(CHA0, CHA1, 0.6), "#5b2f1f", np.where(k > 0.8, 1, nami(np.abs((k * 3.1 + 0.42) % 1 - 0.5), 0.2, 0.25)))

    b.tasu(o, oiro, ["o1", "o2", "o3"], 0.04, 0.01)
    kata = [b]
    k = Kata("hana", vox=0.008, tris=150, uv=1.4, kage=0.2)
    zz = b.hada((0, 1.285, 3), (0, 0, -1), 6)[0]
    k.tasu(tama(zz + (0, 0, 0.012), (0.06, 0.042, 0.045)), "#2a1712", "atama")
    k.nuru(tama(zz + (0.014, 0.024, 0.04), (0.024, 0.011, 0.03)), "#a58f88", 0.008)
    kata.append(k)
    # かぶと
    h = Kata("kabuto", vox=0.0125, tris=1350, uv=1.0, kage=0.6)
    hachi = tama((0, 1.47, 0.03), (0.525, 0.46, 0.485))

    def suji(P, N):
        a = np.arctan2(P[:, 0], P[:, 2] - 0.03)
        g = np.abs((a / (np.pi / 4) + 0.5) % 1 - 0.5) * np.pi / 4 * np.hypot(P[:, 0], P[:, 2] - 0.03)
        return mazeiro(TETSU(P, N), "#2b2a31", (1 - nami(g, 0.005, 0.014)) * nami(np.hypot(P[:, 0], P[:, 2]), 0.1, 0.16))

    h.tasu(lambda P: smax(kawa(hachi, 0.0, 0.06)(P), 1.555 + 0.12 * nami(-P[:, 2], -0.3, 0.3) * 0 - P[:, 1], 0.012), suji, "atama", 0, 0.004)
    h.tasu(lambda P: smax(kawa(hachi, 0.022, 0.05)(P), np.abs(P[:, 1] - 1.575) - 0.03, 0.012), TETSU, "atama", 0.004, 0.004)
    # ひさし
    h.tasu(himo([(-0.42, 1.565, 0.36), (-0.24, 1.6, 0.55), (0, 1.615, 0.62), (0.24, 1.6, 0.55), (0.42, 1.565, 0.36)], [(0.06, 0.028), (0.085, 0.028), (0.095, 0.03), (0.085, 0.028), (0.06, 0.028)], 26, side=[(-0.35, -0.5, 0.75), (-0.2, -0.45, 0.85), (0, -0.42, 0.9), (0.2, -0.45, 0.85), (0.35, -0.5, 0.75)]), TETSU, "atama", 0.01, 0.004)
    h.tasu(tsutsu((0, 1.95, 0.03), 0.115, 0.1, 0.09, r=0.02), TETSU, "atama", 0.004, 0.004)
    h.tasu(tsutsu((0, 2.0, 0.03), 0.085, 0.085, 0.07, r=0.02), TETSU, "atama", 0.004, 0.004)
    # 首を まもる 板（しころ）3だん
    for s in (1, -1):
        for i in range(3):
            at = (s * (0.5 + 0.035 * i), 1.43 - 0.13 * i, 0.06)
            R = rot(0, s * 6, s * (10 + 3 * i))
            box = hako(at, (0.085, 0.15, 0.36 + 0.025 * i), R=R, r=0.03)
            R_, at_ = A(R), A(at)

            def ban(P, N, R_=R_, at_=at_):
                q = (P - at_) @ R_
                c = TETSU(P, N)
                e = nami(np.maximum(np.abs(q[:, 1]) - 0.052, np.abs(q[:, 2]) - 0.155), 0.0, 0.012)
                return mazeiro(c, mazeru("#6e6d78", "#c6c5d2", 0.5), e * 0.5)

            h.tasu(box, ban, "sikoro" + na(s), 0, 0.004)
            for z in (0.1, -0.1):
                h.tasu(tama(A(at) + A(R) @ A((s * 0.042, 0.0, z)), (0.026, 0.026, 0.026)), FUCHI, "sikoro" + na(s), 0.003, 0.003)
    kata.append(h)
    # かぶとの はっぱ
    l = Kata("kazari", vox=0.0105, tris=300, uv=0.95, kage=0.4)
    for a, ln, dz in ((0, 0.33, 0.02), (55, 0.28, 0.0), (-55, 0.28, 0.0)):
        f, c = happa((0, 1.65, 0.565 + dz), rot(-17) @ rot(0, 0, -a), 0.17, ln, sori=0.09, t=0.028, iro=("#5f9a2e", "#a2d857", "#3d7322"))
        l.tasu(f, c, "atama", 0.0, 0.004)
    kata.append(l)
    # 着物：そで・ふくらんだ はかま
    q = Kata("kimono", vox=0.0135, tris=1200, uv=0.95)

    def gara(P, N):  # はっぱの もよう
        c = mazeiro(NUNO, NUNO2, nami(P[:, 1] + 0.12 * N[:, 1], 0.2, 1.1))
        c = mazeiro(c, "#4f5220", nami(-N[:, 1], 0.2, 0.9) * 0.5)
        for x, y, z, r in ((0.27, 0.33, 0.24, 20), (-0.27, 0.33, 0.24, -20), (0.36, 0.3, 0.2, -40), (-0.36, 0.3, 0.2, 40), (0.6, 0.78, 0.26, 30), (-0.6, 0.78, 0.34, -30)):
            v = (P - A((x, y, z))) @ A(rot(0, np.degrees(np.arctan2(x, 0.35)), r))
            f = np.maximum((np.abs(v[:, 0]) / 0.034) ** 1.4 + (np.abs(v[:, 1]) / 0.075) ** 2 - 1, np.abs(v[:, 2]) * 6 - 1)
            c = mazeiro(c, "#aeb552", (1 - nami(f, -0.25, 0.15)) * 0.85)
        return c

    q.tasu(tama((0, 0.78, 0.0), (0.33, 0.34, 0.27)), gara, "karada", 0.05, 0.02)
    te = {}
    for s in (1, -1):
        a, m = "ashi" + na(s), "te" + na(s)
        q.tasu(tama((s * 0.2, 0.34, 0.02), (0.215, 0.2, 0.21)), gara, a, 0.06, 0.03)
        if s > 0:  # 腰に 手
            p = [(0.32, 0.97, 0.0), (0.56, 0.84, 0.05), (0.6, 0.72, 0.1), (0.42, 0.58, 0.24)]
        else:  # 筆を にぎる
            p = [(-0.32, 0.97, 0.0), (-0.52, 0.86, 0.12), (-0.6, 0.79, 0.24), (-0.68, 0.79, 0.37)]
        q.tasu(himo(p[:3], [0.12, 0.145, 0.14], 14), gara, m, 0.05, 0.03)
        te[s] = p
    kata.append(q)
    # 手・足
    t = Kata("teashi", vox=0.0125, tris=760, uv=0.95, kage=0.8)
    for s in (1, -1):
        a, m, p = "ashi" + na(s), "te" + na(s), te[s]
        t.tasu(himo([(s * 0.2, 0.24, 0.02), (s * 0.21, 0.1, 0.03)], [0.115, 0.105], 5), koi, a, 0.03)
        t.tasu(tama((s * 0.215, 0.07, 0.1), (0.12, 0.072, 0.165)), koi, a, 0.05)
        t.tasu(himo([p[2], p[3]], [0.085, 0.078], 5), koi, m, 0.03)
        for d in (-0.035, 0.035):
            t.nuru(himo([(s * 0.215 + d, 0.03, 0.262), (s * 0.215 + d, 0.09, 0.245)], [0.007, 0.007], 6), "#251009", 0.005)
    # 筆
    e0, e1 = A((-0.62, 0.06, 0.5)), A((-0.86, 2.05, 0.4))
    T = (e1 - e0) / np.linalg.norm(e1 - e0)
    M = muki(T) @ rot(90)  # y が 筆の 向き
    on = lambda y: e0 + T * y  # 筆の 上の 場所（下から はかる）
    c0 = on(0.76)
    t.tasu(tama(c0 + (0.03, 0, -0.03), (0.1, 0.1, 0.09)), koi, "teL", 0.05)
    for j in range(4):
        o_ = c0 + T * (0.07 - 0.045 * j)
        t.tasu(himo([o_ + (0.05, 0, 0.05), o_ + (-0.01, 0, 0.085), o_ + (-0.07, 0, 0.055), o_ + (-0.08, 0, 0.0)], [0.028, 0.03, 0.03, 0.024], 9), koi, "teL", 0.012)
    t.tasu(tama((0.4, 0.57, 0.27), (0.085, 0.1, 0.08)), koi, "teR", 0.04)
    kata.append(t)
    f = Kata("fude", vox=0.0125, tris=700, uv=1.0, kage=0.5)
    ki = mokume("#b9803f", "#7f4e22", T, 30, 0.5)
    kuro = kinzoku("#191a1f", "#3a3c45", "#70737f", "#dfe3ee", tsuya=0.7)
    f.tasu(himo([on(0.1), on(1.32)], [0.042, 0.044], 4), ki, "fude", 0, 0.003)
    f.tasu(himo([on(-0.02), on(0.02), on(0.09)], [0.05, 0.056, 0.03], 8), kuro, "fude", 0.004, 0.003)
    f.tasu(tsutsu(on(0.13), 0.052, 0.052, 0.05, R=M, r=0.01), kuro, "fude", 0.004, 0.003)
    f.tasu(tsutsu(on(1.4), 0.062, 0.088, 0.26, R=M, r=0.016), kuro, "fude", 0.004, 0.003)
    f.tasu(tsutsu(on(1.54), 0.1, 0.1, 0.07, R=M, r=0.018), kuro, "fude", 0.004, 0.003)
    p0 = on(1.56)
    ho = himo([p0, p0 + (-0.03, 0.16, 0), p0 + (-0.045, 0.38, 0), p0 + (-0.1, 0.6, 0), p0 + (-0.25, 0.76, 0)], [0.09, 0.158, 0.15, 0.08, 0.01], 20)

    def hoiro(P, N):
        k = ho.t(P)
        a = np.arctan2(P[:, 0] - p0[0] + 0.05, P[:, 2] - p0[2])
        c = mazeiro("#fbf8f2", "#cfc8c4", nami(np.sin(a * 9 + k * 5), 0.3, 1.0) * 0.55)
        return mazeiro(c, "#1c1a1e", nami(k + 0.09 * np.abs(np.sin(a * 3.5)), 0.6, 0.635))

    f.tasu(ho, hoiro, ["fude", "ho"], 0.01, 0.004)
    f.deko(lambda P: 0.006 * np.sin(np.arctan2(P[:, 0] - p0[0] + 0.05, P[:, 2] - p0[2]) * 9 + ho.t(P) * 5) * (P[:, 1] > p0[1] + 0.08))
    kata.append(f)
    # よろい
    y = Kata("yoroi", vox=0.0125, tris=1700, uv=1.0, kage=0.6)
    dou = tama((0, 0.79, 0.0), (0.385, 0.4, 0.33))

    def douiro(P, N):
        a = np.arctan2(P[:, 0], P[:, 2] * 1.15)
        c = kozane(a, P[:, 1] - 0.62, np.pi / 7, 0.105, P, N)
        return mazeiro(c, FUCHI(P, N), nami(P[:, 1], 0.955, 0.965))

    y.tasu(lambda P: smax(kawa(dou, 0.0, 0.055)(P), np.abs(P[:, 1] - 0.79) - 0.215, 0.014), douiro, "karada", 0, 0.004)
    for s in (1, -1):  # かたひも と とめ具
        y.tasu(himo([(s * 0.2, 0.96, 0.31), (s * 0.24, 1.08, 0.2), (s * 0.22, 1.1, 0.0)], [(0.055, 0.03)] * 3, 12, side=(1, 0, 0)), FUCHI, "karada", 0.006, 0.004)
        y.tasu(tama((s * 0.205, 0.965, 0.35), (0.036, 0.036, 0.02)), TETSU, "karada", 0.004, 0.003)
        # かたの 板
        R = rot(0, 0, -s * 38)
        at = A((s * 0.5, 0.985, 0.03))
        R_ = A(R)

        def soder(P, N, R_=R_, at=at):
            v = (P - at) @ R_
            c = kozane(v[:, 2], v[:, 0], 0.095, 0.095, P, N)
            return mazeiro(c, FUCHI(P, N), nami(np.maximum(np.abs(v[:, 0]) - 0.128, np.abs(v[:, 2]) - 0.168), -0.004, 0.004))

        def soita(P, R_=R_, at=at):
            v = (P - at) @ R_
            w = np.stack([v[:, 0], v[:, 1] + 1.1 * v[:, 2] ** 2 + 0.6 * v[:, 0] ** 2, v[:, 2]], 1)
            e = np.abs(w) - A((0.155, 0.032, 0.195)) + 0.018
            return np.minimum(e.max(1), 0) + np.sqrt((np.maximum(e, 0) ** 2).sum(1)) - 0.018

        y.tasu(soita, soder, "kata" + na(s), 0, 0.004)
    # こしの 板（くさずり）
    for i, a in enumerate((0, 62, -62, 118, -118, 180)):
        r = np.radians(a)
        n = np.array([np.sin(r), 0, np.cos(r)])
        R = A(rot(0, a) @ rot(-20))
        at = A(n * (0.375 if a else 0.35) * (1 if abs(a) < 170 else 0.95) + (0, 0.475, 0))
        w = 0.165 if a in (0, 180) else 0.15

        def ita_(P, R=R, at=at, w=w):
            v = (P - at) @ R
            e = np.stack([np.abs(v[:, 0]) - w * (1 - 0.35 * v[:, 1]), np.abs(v[:, 1]) - 0.14, np.abs(v[:, 2] + 0.9 * v[:, 0] ** 2) - 0.03], 1) + 0.018
            return np.minimum(e.max(1), 0) + np.sqrt((np.maximum(e, 0) ** 2).sum(1)) - 0.018

        def iro_(P, N, R=R, at=at, w=w):
            v = (P - at) @ R
            c = kozane(v[:, 0], v[:, 1], w * 0.52, 0.075, P, N)
            return mazeiro(c, FUCHI(P, N), nami(np.maximum(np.abs(v[:, 0]) - w * (1 - 0.35 * v[:, 1]) + 0.026, -v[:, 1] - 0.114), -0.004, 0.004))

        y.tasu(ita_, iro_, "kusa" if a == 0 else "kusa" + na(np.sin(r)) if abs(a) < 90 else "karada", 0, 0.004)
    kata.append(y)
    # おび・むすび目・首の ひも
    z = Kata("obi", vox=0.0115, tris=480, uv=0.9, kage=0.7)
    nuno = lambda P, N: mazeiro("#466a20", "#7fae40", nami(N[:, 1] + 0.3 * N[:, 2], -0.8, 0.8))
    z.tasu(lambda P: smax(kawa(dou, 0.035, 0.05)(P), np.abs(P[:, 1] - 0.6 + 0.02 * np.sin(P[:, 0] * 9)) - 0.045, 0.014), nuno, "karada", 0, 0.004)
    p = A((0.02, 0.6, 0.355))
    z.tasu(tama(p, (0.052, 0.046, 0.04)), nuno, "karada", 0.01, 0.004)
    for s, dy, q_ in ((1, 0.05, "karada"), (-1, 0.03, "karada")):
        z.tasu(himo([p + (s * 0.02, 0, 0.01), p + (s * 0.09, dy, 0.03), p + (s * 0.16, dy * 0.3, 0.0)], [(0.03, 0.022), (0.058, 0.03), (0.03, 0.02)], 10, side=(0, 1, 0)), nuno, "karada", 0.012, 0.004)
        z.tasu(himo([p + (s * 0.01, -0.02, 0.01), p + (s * 0.05, -0.1, 0.035), p + (s * 0.09, -0.175, 0.04)], [(0.026, 0.016), (0.042, 0.018), (0.034, 0.014)], 10, side=(1, 0.3 * s, 0)), nuno, "karada", 0.01, 0.004)
        z.tasu(himo([(s * 0.02, 1.02, 0.33), (s * 0.06, 0.96, 0.37), (s * 0.085, 0.89, 0.385)], [0.018, 0.02, 0.022], 8), "#6b6a33", "karada", 0.008, 0.004)
        z.tasu(himo([(s * 0.02, 1.03, 0.33), (s * 0.11, 1.06, 0.32), (s * 0.2, 1.06, 0.26)], [0.02, 0.022, 0.018], 8), "#6b6a33", "karada", 0.008, 0.004)
    z.tasu(tama((0, 1.02, 0.335), (0.036, 0.032, 0.03)), "#7d7c40", "karada", 0.008, 0.004)
    kata.append(z)
    kata += lr(lambda s: medama("me" + na(s), b, (s * 0.205, 1.37), (0.098, 0.112), (s * 0.35, 0.02, 1), iro="#4a2d14", hikari="#c08a3a", hitomi="#1a0e08", fuchi="#2a140c", shiro="#ffffff", tris=210, kuro=0.42, iris=(0.72, 0.86)))
    hone = {
        "ne": (None, (0, 0, 0)),
        "karada": ("ne", (0, 0.5, 0)),
        "atama": ("karada", (0, 1.08, 0.04)),
        "mimiR": ("atama", (0.37, 1.68, 0.0)),
        "mimiL": ("atama", (-0.37, 1.68, 0.0)),
        "sikoroR": ("atama", (0.48, 1.5, 0.06)),
        "sikoroL": ("atama", (-0.48, 1.5, 0.06)),
        "meR": ("atama", tuple(kata[-2].at)),
        "meL": ("atama", tuple(kata[-1].at)),
        "teR": ("karada", (0.32, 0.97, 0.0)),
        "teL": ("karada", (-0.32, 0.97, 0.0)),
        "kataR": ("teR", (0.38, 1.05, 0.02)),
        "kataL": ("teL", (-0.38, 1.05, 0.02)),
        "fude": ("teL", tuple(c0)),
        "ho": ("fude", tuple(p0 + (-0.04, 0.3, 0))),
        "kusa": ("karada", (0, 0.6, 0.33)),
        "kusaR": ("karada", (0.3, 0.6, 0.15)),
        "kusaL": ("karada", (-0.3, 0.6, 0.15)),
        "o1": ("karada", (0.05, 0.42, -0.26)),
        "o2": ("o1", (0.5, 0.34, -0.5)),
        "o3": ("o2", (0.92, 0.66, -0.52)),
        "ashiR": ("ne", (0.2, 0.42, 0.02)),
        "ashiL": ("ne", (-0.2, 0.42, 0.02)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.05, "takasa": 2.05}
