# 主人公2（小1）：黒い 長い かみの 2つむすび。いしょうは 4つ
import numpy as np
from bui import KIN, choumusubi, houseki_iro, kinzoku, maru, mazeiro, mokume, na, nami, noseru, obi, sen
from hito import HONE, TE, ashi, bakkuru, beruto, fuudo, hada, hosi_toge, houseki, jiku, kamiiro, kao, kawara, keepu, kutsu, maegami, manto, matomeru, sode, suji, te, tiara, togehosi, tuyabou, ude
from nendo import A, Kata, awase, hako, himo, ita, kasanari, kata2, kawa, mazeru, muki, nagare, nozoku, rgb, rot, smax, tama, tsutsu, wa
from s_p1 import GIN, hosi_kin, kawa_, keepu_omosa, ki_tue, kikomi, kutsu1, suisho, suisho_iro

K0, K1, KH = "#15141b", "#363644", "#7d8296"
SIRO = lambda P, N: mazeiro("#b7b1b4", "#f6f2ee", nami(N[:, 1] + 0.8 * N[:, 2], -1.0, 0.4))


def kami(ty=1.72, kazari="tama", nagasa=1.0, yoko=0.0):
    """かみ：ty＝むすぶ 高さ、kazari＝tama（黄色い 玉）/ ribon（黄色い リボン）"""
    iro = kamiiro(K0, K1, KH)
    k = Kata("kami", vox=0.0135, tris=2300, uv=1.05, kage=0.6)
    k.tasu(tama((0, 1.655, -0.025), (0.388, 0.375, 0.375)), iro, "atama")
    k.tasu(tama((0, 1.53, -0.1), (0.33, 0.27, 0.285)), iro, "atama", 0.1, 0.03)
    k.hiku(tama((0, 1.46, 0.37), (0.305, 0.36, 0.335)), 0.03)
    k.nokosu(lambda P: 1.3 - P[:, 1], 0.03)
    for i in range(5):  # えりあし
        a = np.radians(132 + 96 * i / 4)
        sn, cs = np.sin(a), np.cos(a)
        k.tasu(himo([(sn * 0.3, 1.45, -0.1 + cs * 0.25), (sn * 0.29, 1.34, -0.1 + cs * 0.25), (sn * 0.24, 1.25, -0.1 + cs * 0.21)], [(0.08, 0.035), (0.065, 0.035), (0.01, 0.01)], 9, side=(cs, 0, -sn)), iro, "atama", 0.012, 0.012)
    for s in (1, -1):  # 横の 長い 毛
        k.tasu(himo([(s * 0.2, 1.9, 0.18), (s * 0.318, 1.74, 0.225), (s * 0.352, 1.54, 0.2), (s * 0.345, 1.35, 0.19), (s * 0.315, 1.17, 0.21), (s * 0.27, 1.06, 0.225)], [(0.05, 0.035), (0.068, 0.038), (0.062, 0.036), (0.052, 0.032), (0.036, 0.026), (0.007, 0.009)], 22, side=(-s * 0.6, 0, 1)), iro, "atama", 0.012, 0.012)
        k.tasu(himo([(s * 0.26, 1.84, 0.23), (s * 0.31, 1.68, 0.262), (s * 0.312, 1.52, 0.258), (s * 0.28, 1.38, 0.258)], [(0.035, 0.025), (0.04, 0.028), (0.028, 0.024), (0.007, 0.008)], 14, side=(-s * 0.6, 0, 1)), iro, "atama", 0.01, 0.012)
    maegami(k, iro, [(-0.27, -0.28, 1.59, 0.07), (-0.18, -0.215, 1.64, 0.078), (-0.095, -0.1, 1.61, 0.08), (0.0, 0.012, 1.655, 0.082), (0.095, 0.1, 1.61, 0.08), (0.18, 0.215, 1.64, 0.078), (0.28, 0.285, 1.59, 0.065)])
    h = {}
    r = Kata("kazari", vox=0.0105, tris=360, uv=0.95, kage=0.5)
    ki = lambda P, N: mazeiro("#b57c1c", "#f7cf57", nami(N[:, 1] + 0.5 * N[:, 2], -0.8, 0.6))
    for s in (1, -1):
        T = A((s * 0.37, ty, -0.085))
        g = nagasa
        o = himo([T + (-s * 0.04, 0, 0), T + (s * 0.08, 0.045, 0), T + (s * (0.185 + yoko), -0.09 * g, 0.0), T + (s * (0.215 + yoko), -0.38 * g, 0.005), T + (s * (0.24 + yoko), -0.68 * g, 0.015), T + (s * (0.29 + yoko), -0.9 * g, 0.03), T + (s * (0.255 + yoko), -1.03 * g, 0.045)], [0.05, 0.075, 0.098, 0.105, 0.088, 0.052, 0.01], 30)
        c = suji(K0, K1, KH, o, 8)
        b = [f"fusa{na(s)}{i}" for i in (1, 2, 3)]
        k.tasu(o, c, b, 0.02, 0.01)
        for q, w in (([(0.12, 0.02, 0.05), (0.21 + yoko, -0.2 * g, 0.075), (0.2 + yoko, -0.55 * g, 0.07), (0.17 + yoko, -0.82 * g, 0.075), (0.11 + yoko, -0.95 * g, 0.08)], 0.045), ([(0.12, 0.02, -0.05), (0.2 + yoko, -0.2 * g, -0.07), (0.24 + yoko, -0.55 * g, -0.06), (0.3 + yoko, -0.78 * g, -0.04), (0.36 + yoko, -0.86 * g, -0.02)], 0.045)):
            k.tasu(himo([T + A(p) * (s, 1, 1) for p in q], [w, w * 1.1, w, w * 0.6, 0.008], 18), c, b, 0.012, 0.01)
        h.update({b[0]: ("atama", tuple(T)), b[1]: (b[0], tuple(T + (s * (0.2 + yoko), -0.28 * g, 0))), b[2]: (b[1], tuple(T + (s * (0.24 + yoko), -0.65 * g, 0.01)))})
        if kazari == "tama":
            for d in ((0.0, 0.055, 0.045), (0.03, 0.005, 0.075), (0.04, 0.05, -0.02)):
                r.tasu(tama(T + A(d) * (s, 1, 1), 0.04), ki, "atama", 0, 0.004)
        else:
            c0 = T + A((s * 0.025, 0.03, 0.045))
            r.tasu(tama(c0, (0.05, 0.045, 0.045)), ki, "atama", 0, 0.004)
            for dx, dz in ((-0.02, 0.04), (0.035, 0.03)):
                r.tasu(himo([c0, c0 + (s * dx, -0.1, dz), c0 + (s * dx * 1.4, -0.2, dz)], [(0.016, 0.014), (0.034, 0.013), (0.042, 0.012)], 9, side=(1, 0, -0.4 * s)), ki, "atama", 0.01, 0.004)
    return [k, r], h


def kao2(kuchi="niko", mayu_=0.0):
    return kao(kuchi, True, "#26222a", mayu_, ("#2f1f1a", "#7a5748", "#0c0808", "#1d161a"))


def doutai(r=0.3, z=0.25, y=0.5):  # 体＋すそへ ひろがる スカートの 式
    return awase(tama((0, 1.045, -0.01), (0.19, 0.2, 0.145)), himo([(0, 0.98, -0.01), (0, 0.86, 0), (0, y, 0.0)], [(0.17, 0.132), (0.165, 0.13), (r, z)], 12, side=(1, 0, 0)), k=0.06)


def hida(dou, kazu, d, y0=0.86, haba=0.25):  # スカートの ひだ
    return lambda P: dou(P) + d * np.sin(np.arctan2(P[:, 0], P[:, 2]) * kazu) * nami(y0 - P[:, 1], 0, haba)


def tights(t, e, c=SIRO, sita=0.12):
    for s in (1, -1):
        te(t, s, hada, e if s < 0 else None)
        ashi(t, s, [0.084, 0.074, 0.062], c, 0.6, sita)


def fuku1():
    """1：ぼうけんの はじまり（ピンクの ふく・黄色い ケープ・小さい つえ）"""
    PI = lambda P, N: mazeiro("#a83c52", "#e87e8c", nami(N[:, 1] + 0.8 * N[:, 2] + 0.12 * np.sin(np.arctan2(P[:, 0], P[:, 2]) * 7), -1.0, 0.5))
    dou = doutai(0.275, 0.225, 0.54)
    f = kikomi("fuku", 1050)
    f.tasu(lambda P: smax(hida(dou, 7, 0.007)(P), 0.565 - P[:, 1], 0.014), PI, "karada")
    f.tasu(lambda P: smax(dou(P) - 0.001, 0.92 - P[:, 1], 0.01), PI, "mune", 0, 0.03)
    f.hiku(tama((0, 0.5, 0.0), (0.24, 0.13, 0.19)), 0.02)
    f.nuru(lambda P: np.abs(P[:, 1] - 0.868) - 0.005, "#8f2f45", 0.004, 0.8)
    f.nuru(lambda P: np.abs(P[:, 1] - 0.595) - 0.003, "#8f2f45", 0.003, 0.7)
    for s in (1, -1):
        ude(f, s, [0.076, 0.086, 0.09], PI, kara=0.05, made=0.3)
        ude(f, s, [0.062, 0.068, 0.076, 0.07], SIRO, kara=0.26, made=0.93, k_=0.004)
        q = ude(Kata("x"), s, 0.05, SIRO, kara=0.9, made=0.95)
        f.tasu(himo([q[0], q[4]], [0.06, 0.058], 4), SIRO, "hiji" + na(s), 0.006, 0.005)
    e = A((-0.5, 0.42, 0.75))
    t = Kata("hada", vox=0.0125, tris=1000, uv=0.9, kage=0.7)
    tights(t, e)
    z = Kata("kutsu", vox=0.0125, tris=800, uv=0.9, kage=0.8)
    for s in (1, -1):
        kutsu1(z, s, 0.27)
    b = Kata("kaban", vox=0.0115, tris=520, uv=0.95, kage=0.7)
    KB = lambda P, N: mazeiro("#3e372f", "#7a6f60", nami(N[:, 1] + 0.7 * N[:, 2], -0.8, 0.8))
    b.tasu(obi(dou, [(-0.13, 1.13, 0.1), (-0.06, 1.04, 0.15), (0.05, 0.92, 0.15), (0.17, 0.78, 0.14)], 0.032, 0.02), kawa_, "mune", 0, 0.004)
    R = rot(-8, 42, 0)
    c = A((0.21, 0.72, 0.145))
    b.tasu(hako(c, (0.17, 0.155, 0.085), R=R, r=0.04), KB, "kaban", 0, 0.004)
    b.tasu(hako(c + A(R) @ A((0, 0.035, 0.008)), (0.182, 0.095, 0.094), R=R, r=0.036), lambda P, N: mazeiro("#4c443a", "#928674", nami(N[:, 1] + 0.7 * N[:, 2], -0.8, 0.8)), "kaban", 0.004, 0.004)
    b.tasu(tama(c + A(R) @ A((0, -0.008, 0.055)), (0.016, 0.016, 0.01)), KIN, "kaban", 0, 0.003)
    KI = "#ecc052"
    m = keepu(KI, 0.95, (0.33, 0.235), None, 0.7, 680, tojiru=1.12)
    fuudo(m, KI)
    m.tasu(nozoku(hako((0, 1.118, 0.208), (0.1, 0.05, 0.03), r=0.02), hako((0, 1.118, 0.23), (0.06, 0.02, 0.04), r=0.008), 0.004), KIN, "mune", 0, 0.004)
    m.omosa = keepu_omosa(m)
    u = Kata("tue", vox=0.0105, tris=200, uv=0.95, kage=0.4)
    e = e / np.linalg.norm(e)
    on = lambda y: A(TE[-1]) + e * y
    u.tasu(himo([on(-0.12), on(0.0), on(0.3), on(0.56)], [0.021, 0.0215, 0.018, 0.012], 12), mokume("#a5603a", "#6a351c", e, 34, 0.5, 2), "tue", 0, 0.003)
    return [f, t, z, b, m, u], {"kaban": ("karada", (0.2, 0.84, 0.13))}


def fuku2():
    """2：まほう使い（むらさきの ぼうし と ローブ・ピンクの 水しょうの つえ）"""
    MU, KF = "#6c45ad", "#f0b93a"
    mu = lambda P, N: mazeiro("#40266f", "#7d56c4", nami(N[:, 1] + 0.8 * N[:, 2] + 0.12 * np.sin(np.arctan2(P[:, 0], P[:, 2]) * 7), -1.0, 0.5))
    dou = doutai(0.28, 0.23, 0.54)
    f = kikomi("fuku", 1250)
    f.tasu(lambda P: smax(hida(dou, 7, 0.008)(P), 0.565 - P[:, 1], 0.014), mu, "karada")
    f.tasu(lambda P: smax(dou(P) - 0.001, 0.92 - P[:, 1], 0.01), mu, "mune", 0, 0.03)
    f.hiku(tama((0, 0.5, 0.0), (0.245, 0.13, 0.195)), 0.02)
    f.nuru(lambda P: P[:, 1] - 0.6, KF, 0.003)
    f.nuru(lambda P: np.where(P[:, 2] > 0, np.abs(P[:, 0]) - 0.03 * nami(0.72 - P[:, 1], 0, 0.15), 1.0), SIRO, 0.003)  # 前の われ目
    for s in (1, -1):  # ひろい そで
        ude(f, s, [0.07, 0.085, 0.092], mu, kara=0.05, made=0.5)
        sode(f, s, [0.09, 0.108, 0.128], mu, KF, 0.45, 0.84)
        ude(f, s, [0.06, 0.066], SIRO, kara=0.7, made=0.95, k_=0.0)
    e = A((-0.12, 1.0, -0.04))
    t = Kata("hada", vox=0.0125, tris=1000, uv=0.9, kage=0.7)
    tights(t, e)
    z = Kata("kutsu", vox=0.0125, tris=800, uv=0.9, kage=0.8)
    for s in (1, -1):
        kutsu1(z, s, 0.27)
    b = Kata("kaban", vox=0.0115, tris=640, uv=0.95, kage=0.7)
    b.tasu(*beruto(dou, 0.85, kawa_, 0.045, 0.028, 0.012), "karada", 0, 0.004)
    R = rot(-6, 40, 0)
    c = A((0.185, 0.775, 0.145))
    b.tasu(hako(c, (0.12, 0.12, 0.07), R=R, r=0.024), kawa_, "kaban", 0, 0.004)
    b.tasu(hako(c + A(R) @ A((0, 0.03, 0.006)), (0.13, 0.066, 0.078), R=R, r=0.022), lambda P, N: mazeiro("#6d4627", "#a4713f", nami(N[:, 1] + 0.6 * N[:, 2], -0.8, 0.8)), "kaban", 0.004, 0.004)
    b.tasu(tama(c + A(R) @ A((0, 0.0, 0.045)), 0.013), KIN, "kaban", 0, 0.003)
    choumusubi(b, (0, 1.06, 0.205), 0.115, lambda P, N: mazeiro("#b87e1e", "#ffd357", nami(N[:, 1] + 0.6 * N[:, 2], -0.8, 0.6)), "mune", 0.17)
    m = keepu(MU, 0.95, (0.345, 0.25), KF, 0.42, 680, tojiru=1.1)
    fuudo(m, MU)
    m.omosa = keepu_omosa(m)
    u, ki, on = ki_tue(e, 0.5, 0.62)
    for d, r in (((0.1, 0.16, 0.02), 0.026), ((-0.06, 0.17, 0.01), 0.022)):
        d = A(d)
        u.tasu(himo([on(0.58), on(0.6) + d * 0.6 + (0.015 * np.sign(d[0]), 0, 0), on(0.6) + d], [0.032, r, 0.011], 10), ki, "tue", 0.02, 0.003)
    x = suisho("tama", on(0.85) + (0.012, 0, 0.01), 0.05, 0.105, "MOMO")
    # ぼうし
    h = Kata("boushi", vox=0.0135, tris=900, uv=1.0, kage=0.7)
    R = A(rot(-9, 0, 11))
    o = A((-0.035, 1.905, -0.015))
    L = lambda *p: o + R @ A(p)
    kn = lambda P: (P - o) @ R

    def tuba(P):  # つば：うすい 円ばん（はしが すこし 上がる）
        q = kn(P)
        r = np.hypot(q[:, 0], q[:, 2] / 0.96)
        y = q[:, 1] - 0.35 * np.maximum(r - 0.3, 0) ** 1.3 + 0.012 * np.sin(np.arctan2(q[:, 0], q[:, 2]) * 3)
        return smax(np.abs(y) - 0.0165, r - 0.485, 0.014)

    tuba.han = (o, 0.5)
    h.tasu(tuba, lambda P, N: mazeiro("#402670", "#7f58c6", nami(N[:, 1] + 0.3 * N[:, 2], -0.8, 0.8)), "boushi")
    san = himo([L(0, 0.0, 0), L(0.0, 0.14, 0), L(0.012, 0.29, -0.005), L(-0.03, 0.41, -0.02), L(-0.13, 0.47, -0.035), L(-0.235, 0.435, -0.045)], [0.305, 0.225, 0.145, 0.095, 0.058, 0.014], 24)
    h.tasu(lambda P: smax(san(P), -kn(P)[:, 1] - 0.01, 0.01), lambda P, N: mazeiro("#472b7a", "#8a62d2", nami(N[:, 1] + 0.6 * N[:, 2], -0.6, 0.9)), ["boushi", "bousaki"], 0.02, 0.008)
    h.q[-1]["f"].t = san.t
    h.hiku(tama(L(0, -0.12, 0), (0.33, 0.16, 0.33), R=R), 0.02)
    h.nuru(lambda P: np.maximum(np.abs(kn(P)[:, 1] - 0.066) - 0.027, np.hypot(*kn(P)[:, [0, 2]].T) - 0.32), lambda P, N: mazeiro("#c5871f", "#ffd45a", nami(N[:, 1] + 0.6 * N[:, 2], -0.8, 0.6)), 0.004)
    return [f, t, z, b, m, u, x, h], {"kaban": ("karada", (0.175, 0.85, 0.13)), "tama": ("tue", tuple(on(0.85))), "boushi": ("atama", tuple(o)), "bousaki": ("boushi", tuple(L(0, 0.3, 0)))}


def haato(at, R, r, t, waku=0.0):
    """ハートの 板。waku＞0 なら、そとがわの わく"""
    a = np.linspace(0, 2 * np.pi, 40, endpoint=False)
    V = np.stack([np.sin(a) ** 3, (13 * np.cos(a) - 5 * np.cos(2 * a) - 2 * np.cos(3 * a) - np.cos(4 * a)) / 16 + 0.12], 1).astype(np.float32) * r
    at, R = A(at), A(R)

    def f(P):
        q = (P - at) @ R
        d = kata2(q[:, :2], V)
        if waku:
            return np.sqrt(np.maximum(np.abs(d - waku * 0.6) - waku * 0.2, 0) ** 2 + np.maximum(np.abs(q[:, 2]) - t * 0.3, 0) ** 2) - waku * 0.55
        return smax(d, np.abs(q[:, 2]) - t * np.clip(-d / (r * 0.35), 0.15, 1), 0.006)

    f.han = (at, r * 1.4 + waku * 2)
    return f


def fuku3():
    """3：花の 王女（ピンクと 白の ドレス・ミントの マント・ハートの つえ）"""
    MI, MI2 = "#79d3b0", "#4aa585"
    PI = lambda P, N: mazeiro("#c65c7d", "#f7a6ba", nami(N[:, 1] + 0.8 * N[:, 2], -1.0, 0.5))
    GN = kinzoku("#5b6276", "#99a2b5", "#d6dce7", "#ffffff", tsuya=0.9)
    dou = doutai(0.27, 0.225, 0.56)
    f = kikomi("fuku", 1700)
    # 内がわの 白い フリルの スカート
    f.tasu(lambda P: smax(hida(dou, 14, 0.009)(P), 0.6 + 0.008 * np.sin(np.arctan2(P[:, 0], P[:, 2]) * 14) - P[:, 1], 0.012), SIRO, "karada")
    f.nuru(lambda P: np.abs(P[:, 1] - 0.64) - 0.0035, "#b9aeb8", 0.003, 0.8)
    f.tasu(lambda P: smax(dou(P) - 0.004, 0.88 - P[:, 1], 0.01), PI, "mune", 0, 0.004)
    f.hiku(tama((0, 0.54, 0.0), (0.235, 0.12, 0.19)), 0.02)
    f.nuru(lambda P: np.where(P[:, 2] > 0, np.maximum(np.abs(P[:, 0]) - 0.055 - 0.25 * np.maximum(P[:, 1] - 0.95, 0), 0.885 - P[:, 1]), 1.0), SIRO, 0.004)  # 胸の 白
    for s in (1, -1):
        f.nuru(lambda P, s=s: np.where(P[:, 2] > 0, np.maximum(np.abs(np.abs(P[:, 0]) - 0.055 - 0.25 * np.maximum(P[:, 1] - 0.95, 0)) - 0.005, 0.885 - P[:, 1]), 1.0), GN, 0.003)
    for yy in (0.93, 0.975, 1.02):
        maru(f, (0, yy), 0.009, "#c9d0dd", 1, 0.003)
    # 上に かさねた コートの すそ：前が 開く
    soto = himo([(0, 0.88, 0), (0, 0.72, 0), (0, 0.47, -0.01)], [(0.172, 0.138), (0.245, 0.205), (0.365, 0.315)], 10, side=(1, 0, 0))

    def ko(P):
        a = np.arctan2(P[:, 0], P[:, 2])
        d = np.abs(soto(P) - 0.004 + 0.016 * np.sin(a * 9) * nami(0.84 - P[:, 1], 0, 0.3)) - 0.013
        ake = 0.05 + 0.95 * np.maximum(0.86 - P[:, 1], 0)
        s_ = 0.5 + 0.02 * np.cos(a * 2)
        return d, np.where(P[:, 2] > 0, ake - np.abs(P[:, 0]), -1.0), s_ - P[:, 1]

    def koto(P):
        d, m, s_ = ko(P)
        return smax(smax(d, np.maximum(s_, P[:, 1] - 0.87), 0.01), m, 0.01)

    def koiro(P, N):
        _, m, s_ = ko(P)
        r = np.maximum(np.hypot(P[:, 0], P[:, 2]), 1e-6)
        sotogawa = (N[:, 0] * P[:, 0] + N[:, 2] * P[:, 2]) / r
        a = np.arctan2(P[:, 0], P[:, 2])
        c = mazeiro(PI(P, N), "#fff3f2", nami(np.cos(a * 3), 0.1, 0.35) * nami(P[:, 1], 0.5, 0.62) * 0.9)
        e = np.maximum(m, s_)
        c = mazeiro(c, GN(P, N), nami(e, -0.03, -0.026))
        k_ = np.sin(a * 26) * 0.02 + 0.6
        c = mazeiro(c, "#fff3f2", (1 - nami(np.abs(P[:, 1] - 0.555 - 0.02 * np.abs(np.sin(a * 9))), 0.004, 0.008)) * 0.9)
        return mazeiro("#e9b9c6", c, nami(sotogawa, -0.1, 0.1))

    f.tasu(koto, koiro, "karada", 0, 0.004)
    # えり・そで
    f.tasu(lambda P: smax(kawa(himo([(0, 1.1, -0.02), (0, 1.36, -0.02)], [0.098, 0.098], 3), 0.0, 0.028)(P), np.maximum(P[:, 1] - 1.255 + 0.1 * np.maximum(P[:, 2], 0), 1.13 - P[:, 1]), 0.008), PI, "mune", 0.01, 0.006)
    for s in (1, -1):
        ude(f, s, [0.08, 0.094, 0.08], PI, kara=0.03, made=0.42)
        ude(f, s, [0.068, 0.074, 0.07], SIRO, kara=0.4, made=0.88, k_=0.004)
        q = ude(Kata("x"), s, 0.05, SIRO, kara=0.36, made=0.95)
        for i, r in ((0, 0.092), (4, 0.076)):  # フリル
            T = q[1] - q[0] if i == 0 else q[4] - q[3]
            T = T / np.linalg.norm(T)
            M = A(jiku(T) if abs(T[1]) > 0.3 else muki(T) @ rot(90))
            fr = lambda P, c_=A(q[i]), M=M, r=r: (lambda v: smax(np.abs(np.hypot(v[:, 0], v[:, 2]) - r - 0.35 * v[:, 1] * 0 - 0.009 * np.sin(np.arctan2(v[:, 0], v[:, 2]) * 9)) - 0.013, np.abs(v[:, 1]) - 0.022, 0.01))((P - c_) @ M)
            f.tasu(fr, SIRO, ("te" if i == 0 else "hiji") + na(s), 0.006, 0.004)
    e = A((-0.12, 1.0, -0.04))
    t = Kata("hada", vox=0.0125, tris=1000, uv=0.9, kage=0.7)
    tights(t, e)
    z = Kata("kutsu", vox=0.0125, tris=760, uv=0.9, kage=0.8)
    SB = lambda P, N: mazeiro("#9d98a6", "#efebee", nami(N[:, 1] + 0.7 * N[:, 2], -1.0, 0.5))
    for s in (1, -1):
        kutsu(z, s, SB, "#8c8494", 0.28, 0.079, SB)
        for yy in (0.12, 0.155, 0.19):
            z.nuru(lambda P, yy=yy, s=s: np.maximum(np.abs(P[:, 1] - yy + 0.4 * (P[:, 2] - 0.08)) - 0.005, np.maximum(np.abs(P[:, 0] - s * 0.12) - 0.04, 0.03 - P[:, 2])), "#9a93a4", 0.004)
    b = Kata("kazari2", vox=0.0105, tris=420, uv=1.0, kage=0.4)
    c = A((0, 1.12, 0.225))
    b.tasu(haato(c, rot(-14), 0.034, 0.024, 0.011), GN, "mune", 0, 0.003)
    b.tasu(haato(c, rot(-14), 0.034, 0.026), suisho_iro("MOMO"), "mune", 0, 0.003)
    for s in (1, -1):
        b.tasu(himo([c + (s * 0.035, 0.0, 0), c + (s * 0.08, 0.02, -0.008), c + (s * 0.115, 0.005, -0.03)], [(0.012, 0.01), (0.022, 0.012), (0.006, 0.006)], 9, side=(0, 1, 0)), GN, "mune", 0.004, 0.003)
    q, _ = noseru(dou, [(x, 0.875 - 0.05 * (1 - abs(x) / 0.17), np.sqrt(max(0.0, 0.03 - x * x)) + 0.01) for x in np.linspace(-0.165, 0.165, 9)], 0.012)
    b.tasu(himo(q, [0.013] * 9, 18), GN, "karada", 0.003, 0.003)
    m = keepu(MI, 0.99, (0.34, 0.245), None, 0.85, 600, tojiru=1.13)
    fuudo(m, MI, r=0.16)
    m.omosa = keepu_omosa(m)
    ma = manto(MI, MI2, y0=1.12, y1=0.28, r0=0.24, r1=0.5, tris=620)
    u, on, M = tuyabou(GN, 0.72, 0.62, tris=460)(e)
    for yy, r1, r2, h in ((0.5, 0.024, 0.024, 0.03), (0.58, 0.03, 0.02, 0.06), (0.65, 0.02, 0.036, 0.05), (-0.62, 0.02, 0.028, 0.04)):
        u.tasu(tsutsu(on(yy), r1, r2, h, R=M, r=0.006), GN, "tue", 0.003, 0.003)
    u.tasu(haato(on(-0.72), M @ rot(0, 0, 180), 0.034, 0.03), suisho_iro("MOMO"), "tue", 0, 0.003)
    c = on(0.8)
    h = Kata("haato", vox=0.0095, tris=420, uv=1.15, kage=0.0)
    h.tasu(haato(c, M, 0.095, 0.05, 0.024), GN, "tama", 0, 0.003)
    h.tasu(haato(c, M, 0.092, 0.05), suisho_iro("MOMO"), "tama", 0, 0.003)
    h.tasu(togehosi(on(0.98), M, [(0, 0.05), (180, 0.05), (90, 0.034), (270, 0.034), ((0, 0, 1), 0.03), ((0, 0, -1), 0.03)], 0.7), suisho_iro("MOMO"), "tama", 0, 0.003)
    T = tiara(GN, (1.25, 0.8, 0.45), 5, 50, 0.085, tris=340)
    return [f, t, z, b, m, ma, u, h, T], {"tama": ("tue", tuple(c)), "tiara": ("atama", (0, 1.93, 0.2))}


def fuku4():
    """4：星の 女王（金と 白の ドレス・水色の マント・金の 星の つえ）"""
    MZ, MZ2, SA = "#4fa3dc", "#2b6ea8", "#1577d8"
    KN = kinzoku("#a86f18", "#e9b030", "#ffe07a", "#fffbe0", tsuya=0.8)
    KU = lambda P, N: mazeiro("#a06d1c", "#f0c552", nami(N[:, 1] + 0.8 * N[:, 2] + 0.15 * np.sin(np.arctan2(P[:, 0], P[:, 2]) * 11), -1.0, 0.6))
    dou = doutai(0.33, 0.28, 0.32)
    f = kikomi("fuku", 1500)

    def do(P, N):  # 前の まん中は 白、よこは 金の 布
        x, y = np.abs(P[:, 0]), P[:, 1]
        c = KU(P, N)
        mae = np.where(P[:, 2] > 0, x - 0.05 - 0.2 * np.maximum(0.84 - y, 0), 1.0)
        c = mazeiro(c, SIRO(P, N), 1 - nami(mae, -0.002, 0.002))
        c = mazeiro(c, KN(P, N), 1 - nami(np.abs(mae - 0.006), 0.008, 0.011))
        c = mazeiro(c, KN(P, N), 1 - nami(y - 0.4, 0.0, 0.004))
        a = np.arctan2(P[:, 0], P[:, 2])
        hana = np.abs(np.hypot(((a * 7 / np.pi + 0.5) % 1 - 0.5) * 0.16, y - 0.465) - 0.034)  # すその 丸い かざり
        return mazeiro(c, "#fff3c0", (1 - nami(hana, 0.003, 0.007)) * (mae > 0.03) * 0.85)

    f.tasu(lambda P: smax(hida(dou, 9, 0.012, 0.84, 0.4)(P), 0.335 - P[:, 1], 0.014), do, "karada")
    f.tasu(lambda P: smax(dou(P) - 0.001, 0.9 - P[:, 1], 0.01), do, "mune", 0, 0.03)
    f.hiku(tama((0, 0.27, 0.0), (0.29, 0.15, 0.24)), 0.02)
    for yy in (0.57, 0.64, 0.7):  # 前の ひし形
        f.nuru(lambda P, yy=yy: np.where(P[:, 2] > 0, np.abs(P[:, 0]) / 0.6 + np.abs(P[:, 1] - yy) - 0.021, 1.0), KN, 0.003)
    for s in (1, -1):
        ude(f, s, [0.07, 0.088, 0.082], SIRO, kara=0.05, made=0.72)
        ude(f, s, [0.078, 0.064, 0.062], KN, kara=0.7, made=0.95, k_=0.0)
    e = A((-0.12, 1.0, -0.04))
    t = Kata("hada", vox=0.0125, tris=800, uv=0.8, kage=0.7)
    KURO = lambda P, N: mazeiro("#2a2420", "#4d443c", nami(N[:, 1], -0.9, 0.8))
    tights(t, e, KURO, 0.14)
    z = Kata("kutsu", vox=0.0125, tris=640, uv=0.8, kage=0.7)
    for s in (1, -1):
        kutsu(z, s, KN, "#8a5c17", 0.25, 0.077, KU)
    b = Kata("kazari2", vox=0.0108, tris=1050, uv=1.05, kage=0.35)
    b.tasu(*beruto(dou, 0.845, KN, 0.055, 0.032, 0.014), "karada", 0, 0.004)
    houseki(b, b, (0, 0.845, 3), (0, 0, -1), (0.03, 0.042), SA, "karada", KN)
    q, _ = noseru(dou, [(0, 1.13, 0.2), (0, 1.0, 0.2), (0, 0.88, 0.2)], 0.008)
    b.tasu(himo(q, [(0.026, 0.012)] * 3, 10, side=(1, 0, 0)), KN, "mune", 0, 0.004)
    for yy, r in ((1.1, (0.021, 0.027)), (1.025, (0.015, 0.02)), (0.955, (0.013, 0.017))):
        houseki(b, b, (0, yy, 3), (0, 0, -1), r, SA, "mune", KN)
    for s in (1, -1):  # 腰から たれる くさり
        q, _ = noseru(dou, [(s * 0.13, 0.84, 0.12), (s * 0.19, 0.74, 0.16), (s * 0.24, 0.71, 0.05), (s * 0.24, 0.76, -0.08)], 0.012)
        b.tasu(himo(q, [0.0095] * 4, 16), KN, "karada", 0, 0.003)
        houseki(b, f, (s * 0.155, 0.5, 3), (0, 0, -1), (0.018, 0.026), SA, "karada", KN)
        houseki(b, f, (s * 3, 0.56, 0.05), (-s, 0, 0), (0.018, 0.026), SA, "karada", KN)
    houseki(b, f, (0, 0.445, 3), (0, 0, -1), (0.024, 0.036), SA, "karada", KN)
    m = keepu(KU, 1.0, (0.335, 0.24), "#fff0b0", 0.7, 640, tojiru=1.14)
    fuudo(m, "#d9a130", r=0.158)
    for s in (1, -1):
        for d in ((0.55, 0.45, 1), (1, 0.5, 0.25)):
            d = A((d[0] * s, d[1], d[2])) / np.linalg.norm(d)
            houseki(m, m, A((s * 0.1, 0.98, 0.0)) + d * 1.2, -d, (0.02, 0.026), SA, "mune", KN)
    m.omosa = keepu_omosa(m)
    ma = manto(MZ, MZ2, y0=1.12, y1=0.24, r0=0.24, r1=0.52, tris=620)
    u, on, M = tuyabou(KN, 0.72, 0.76, 0.0165, tris=360)(e)
    for yy, r1, r2, h in ((0.58, 0.024, 0.024, 0.03), (0.66, 0.022, 0.034, 0.08), (0.73, 0.036, 0.026, 0.05), (-0.62, 0.02, 0.028, 0.05)):
        u.tasu(tsutsu(on(yy), r1, r2, h, R=M, r=0.006), KN, "tue", 0.003, 0.003)
    u.tasu(togehosi(on(-0.7), M @ rot(0, 0, 180), [(0, 0.08), (90, 0.03), (-90, 0.03)], 0.45), KN, "tue", 0, 0.003)
    c = on(0.93)
    h = hosi_kin(c, M @ rot(0, 10, 0), KN, 0.95)
    T = tiara(KN, (1.45, 0.95, 0.55), 5, 56, 0.09, gem=(SA, 0.028), tris=400)
    return [f, t, z, b, m, ma, u, h, T], {"tama": ("tue", tuple(c)), "tiara": ("atama", (0, 1.93, 0.2))}


FUKU = {"1": (fuku1, 1.72, "ribon", 1.0, 0.0), "2": (fuku2, 1.6, "tama", 0.9, 0.02), "3": (fuku3, 1.5, "tama", 0.8, 0.05), "4": (fuku4, 1.76, "tama", 1.0, 0.03)}


def tsukuru(n="1"):
    fuku, ty, kazari, nagasa, yoko = FUKU[n]
    kata, hone = fuku()
    ka, h2 = kami(ty, kazari, nagasa, yoko)
    iranai = [] if any(k.name == "manto" for k in kata) else ["manto2", "manto"]
    return matomeru(kao2() + ka + kata, {**h2, **hone}, iranai)
