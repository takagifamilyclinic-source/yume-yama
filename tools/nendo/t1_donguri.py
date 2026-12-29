# 1年・算数 ドングリン：ぷるぷるの ゼリー。どんぐりの ぼうしが じまん
import numpy as np
from bui import lr, maru, medama, mazeiro, na, nami, sen, tsuya, uroko_moyou
from nendo import A, Kata, himo, mura, rot, smax, tama


def zerii(y=(0.1, 0.42, 0.95, 1.4), kin=(0.0, 0.6, 0.6), hiro=(0.7, 0.4), iro=("#ee3a10", "#f4660c", "#f79c12", "#f4741a"), k=0.9, nagare_=0.4):
    """ゼリーの 色：すそは 赤だいだい、おなかは 金色に すけて、上は だいだい。中の むらも たてに ながれる"""

    def c(P, N):
        q = mazeiro(iro[0], iro[1], nami(P[:, 1], y[0], y[1]))
        q = mazeiro(q, iro[2], nami(P[:, 1], y[1] * 0.85, y[2] * 0.8))
        q = mazeiro(q, iro[3], nami(P[:, 1], y[2], y[3]))
        g = np.exp(-(((P[:, 0] - kin[0]) / hiro[0]) ** 2 + ((P[:, 1] - kin[1]) / hiro[1]) ** 2))
        q = mazeiro(q, "#ffb51a", g * nami(np.abs(N[:, 2]), 0.1, 0.9) * k)
        m = mura(P * A((1.0, 0.4, 1.0)), 2.6, 4)
        mae = nami(N[:, 2], 0.1, 0.9) * nami(P[:, 1], y[1], y[1] + 0.25)  # 前は 金色に すける
        q = mazeiro(q, "#e83c08", nami(m, 0.05, 0.6) * nagare_ * (1 - 0.75 * mae))
        q = mazeiro(q, "#ffc23a", np.maximum(nami(-m, 0.12, 0.6) * nagare_ * 0.8, mae * 0.34))
        q = mazeiro(q, "#e4390c", nami(-N[:, 1], 0.25, 0.95) * 0.5)  # 下を 向いた 面は こく
        q = mazeiro(q, "#ffc890", nami(N[:, 1], 0.86, 1.0) * nami(0.4 - P[:, 1], 0.0, 0.2) * 0.5)  # すその 上に 光が たまる
        return mazeiro(q, "#ffae2a", (1 - nami(P[:, 1], 0.012, 0.05)) * 0.8)  # 地めんの きわは すけて 金色

    return c


def tare(b, c, hone, kazu, r0, y0, r, seed=3, k=0.13, haba=0.28, sita=0.125, mukou=0.96, zure=0.5, nobi=0.24):
    """すそ：とけて たれた ゼリーの 玉を、ぐるりと ならべる"""
    rs = np.random.RandomState(seed)
    for i in range(kazu):
        a = 2 * np.pi * (i + zure) / kazu + rs.uniform(-0.07, 0.07)
        z = rs.uniform(0.92, 1.1)
        e = np.array([np.sin(a), 0, np.cos(a) * mukou])
        b.tasu(tama(e * r0 * z + (0, sita, 0), (haba * z, sita, nobi * z), R=rot(0, np.degrees(a), 0)), c, hone, k, 0.05)
        if y0:
            b.tasu(himo([e * r + (0, y0, 0), e * (r0 * 0.94) + (0, y0 * 0.45, 0), e * r0 * z + (0, 0.13, 0)], [0.05, 0.1, 0.11], 10), c, hone, k, 0.05)


def me(s, b, at, r, muke, koi="#1d0b06", naka="#3a170b", akarui="#7a3a18", ira=0.24):
    """こい 色の まるい 目（白目は ない）"""
    return medama("me" + na(s), b, (s * at[0], at[1]), r, (s * muke[0], muke[1], 1), iro=naka, hikari=akarui, hitomi=koi, fuchi=koi, tris=230, kuro=0.62, deru=0.46, teri=ira, hosi=0.6)


def tsukuru():
    c = zerii()
    b = Kata("karada", vox=0.0155, tris=2700, uv=1.0, kage=0.4)
    # どう：よこは まっすぐ 立って、上は まるい
    dou = lambda P: ((((P[:, 0] / 0.94) ** 2 + (P[:, 2] / 0.92) ** 2) ** 1.12 + (np.abs(P[:, 1] - 0.36) / 1.17) ** 2.24) ** (1 / 2.24) - 1) * 0.92
    b.tasu(dou, c, "karada")
    b.tasu(tama((0, 0.12, 0), (1.05, 0.15, 1.03)), c, "karada", 0.2, 0.06)
    tare(b, c, "suso", 9, 0.98, 0.42, 0.85, haba=0.29, sita=0.12, k=0.12)
    b.nokosu(lambda P: 0.004 - P[:, 1], 0.05)
    # つやつや：やわらかい 光と、くっきりした 光
    maru(b, (-0.16, 1.3), (0.27, 0.13), "#fff0d6", 0.85, 0.09, ro=16)
    maru(b, (0.44, 1.12), (0.12, 0.24), "#ffe6bf", 0.72, 0.09, ro=28)
    maru(b, (0, 0), (0.27, 0.23), "#ffe9c8", 0.72, 0.13, o=(0.2, 1.08, -3), d=(0, 0, 1))
    for s, y, z in ((1, 0.95, -0.12), (-1, 0.9, -0.05)):
        maru(b, (0, 0), (0.12, 0.33), "#ffe9c8", 0.66, 0.1, o=(s * 3, y, z), d=(-s, 0, 0))
    maru(b, (0, 0), (0.07, 0.2), "#ffe9c8", 0.5, 0.07, o=(3, 0.8, 0.9), d=(-1, 0, -0.3))
    for at, r, ro, a in (((-0.27, 1.32), (0.09, 0.034), 22, 0.85), ((-0.62, 1.0), (0.024, 0.06), -24, 0.6), ((0.5, 1.12), (0.024, 0.075), 30, 0.7)):
        tsuya(b, at, r, a, ro)
    for a, w in ((-0.62, 0.13), (-0.1, 0.15), (0.42, 0.09), (0.9, 0.12), (1.6, 0.12), (2.3, 0.14), (3.1, 0.15), (-2.4, 0.1), (-1.5, 0.13)):  # すその 光と、すけた 金色
        e = (np.sin(a), 0, np.cos(a))
        o, d = (e[0] * 3, 0.2, e[2] * 3), (-e[0], 0, -e[2])
        maru(b, (0, 0), (w * 1.5, 0.05), "#ffc48a", 0.45, 0.04, o=o, d=d)
        maru(b, (0, 0), (w, 0.02), "#fff4e4", 0.85, 0.016, o=o, d=d)
        e = (np.sin(a + 0.3), 0, np.cos(a + 0.3))
        maru(b, (0, 0), (0.12, 0.045), "#ffb21e", 0.6, 0.04, o=(e[0] * 3, 0.07, e[2] * 3), d=(-e[0], 0, -e[2]))
    for s in (1, -1):
        maru(b, (s * 0.545, 0.745), (0.135, 0.09), "#f8405e", 0.62, 0.085)
    sen(b, [(-0.14, 0.745), (-0.075, 0.695), (0, 0.68), (0.075, 0.695), (0.14, 0.745)], [0.01, 0.016, 0.017, 0.016, 0.01], "#c23a12")

    def omosa(P, soft):  # ゼリーは 高さで 分ける：すそ → どう → 上
        y = P[:, 1]
        a, u = 1 - nami(y, 0.12, 0.42), nami(y, 0.85, 1.32)
        return {"suso": a, "karada": (1 - a) * (1 - u), "ue": (1 - a) * u}

    b.omosa = omosa
    kata = [b]
    # どんぐりの ぼうし：ふっくら 丸い ふち、上は 少し へこむ
    R = rot(-4, 0, 21)
    at = A((-0.37, 1.385, 0.05))
    t = lambda x, y, z: at + R @ A((x, y, z))
    n = Kata("boushi", vox=0.0115, tris=1300, uv=1.05, kage=0.55)

    def moyou(P):  # うろこの もよう（上から 下へ かさなる）
        q = (P - at) @ R
        rr = np.sqrt(q[:, 0] ** 2 + q[:, 2] ** 2)
        a = np.arctan2(q[:, 0], q[:, 2])
        return q, rr, *uroko_moyou(a * 0.3, np.arctan2(q[:, 1] - 0.02, rr) * 0.3, 2 * np.pi * 0.3 / 16, 0.062)

    def kasa(P, N):
        q, rr, line, u, no = moyou(P)
        c_ = mazeiro("#8a5636", "#ad764f", np.clip(0.3 + 0.6 * u + 0.25 * (no - 0.5), 0, 1))
        c_ = mazeiro(c_, "#6a3d22", line * 0.45 * nami(rr, 0.03, 0.1))
        c_ = mazeiro(c_, "#c79468", nami(N[:, 1] - 0.4 * N[:, 0], 0.75, 1.15) * 0.45)
        return mazeiro(c_, "#5a321a", nami(-(N @ R)[:, 1], 0.2, 0.8))

    dome = tama(t(0, 0.06, 0), (0.3, 0.2, 0.3), R=R)
    n.tasu(lambda P: smax(dome(P), -((P - at) @ R)[:, 1] - 0.012, 0.05), kasa, "boushi", 0, 0.01)
    n.tasu(tama(t(0, 0.105, 0), (0.355, 0.15, 0.355), R=R), kasa, "boushi", 0.05, 0.01)
    n.deko(lambda P: -0.009 * (1 - moyou(P)[2]) * nami(((P - at) @ R)[:, 1], 0.0, 0.05))
    n.tasu(himo([t(0, 0.22, 0), t(-0.01, 0.31, 0), t(-0.075, 0.385, 0.0)], [0.056, 0.042, 0.05], 10), lambda P, N: mazeiro("#5a3118", "#96603a", nami(((P - at) @ R)[:, 1], 0.24, 0.42)), "eda", 0.04, 0.02)
    kata.append(n)
    kata += lr(lambda s: me(s, b, (0.34, 0.91), (0.13, 0.145), (0.3, 0.05)))
    hone = {
        "ne": (None, (0, 0, 0)),
        "suso": ("ne", (0, 0.08, 0)),
        "karada": ("ne", (0, 0.3, 0)),
        "ue": ("karada", (0, 0.95, 0)),
        "boushi": ("ue", tuple(t(0, 0.0, 0))),
        "eda": ("boushi", tuple(t(0, 0.24, 0))),
        "meR": ("karada", tuple(kata[-2].at)),
        "meL": ("karada", tuple(kata[-1].at)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.06}
