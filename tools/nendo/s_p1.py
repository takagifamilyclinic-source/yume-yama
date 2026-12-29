# 主人公1（小3）：茶色の 短い かみに、赤い リボンの 片むすび。いしょうは 4つ
import numpy as np
from bui import KIN, houseki_iro, kinzoku, maru, mazeiro, mokume, na, nami, noseru, obi, sen
from hito import HONE, KATAHIJI, TE, ashi, bakkuru, beruto, fuudo, hada, houseki, kamiiro, kao, kawara, hosi_toge, keepu, kutsu, maegami, manto, matomeru, suji, te, tiara, togehosi, tuyabou, ude
from nendo import A, Kata, awase, hako, himo, kasanari, kawa, mazeru, muki, nozoku, rgb, rot, smax, tama, tsutsu, wa

K0, K1, KH = "#4a2a1a", "#7c4c2f", "#c08a58"
AKA0, AKA1 = "#8f1c20", "#d63a38"
KAWA0, KAWA1, KAWA2 = "#4d2f1c", "#80532f", "#a87343"  # 皮（くつ・ベルト）
GIN = kinzoku("#4c566b", "#8893a8", "#c3cedd", "#ffffff", tsuya=0.9)


def kawa_(P, N):  # 皮の 色
    return mazeiro(KAWA0, KAWA1, nami(N[:, 1] + 0.6 * N[:, 2], -0.8, 0.8))


def kami(g=1, ty=1.72):
    """かみ：g＝むすぶ がわ（1＝見る人の 右）、ty＝むすぶ 高さ"""
    iro = kamiiro(K0, K1, KH)
    k = Kata("kami", vox=0.0135, tris=2000, uv=1.05, kage=0.8)
    k.tasu(tama((0, 1.655, -0.025), (0.392, 0.375, 0.375)), iro, "atama")
    k.tasu(tama((0, 1.5, -0.085), (0.385, 0.3, 0.315)), iro, "atama", 0.1, 0.03)
    k.hiku(tama((0, 1.47, 0.37), (0.3, 0.345, 0.33)), 0.03)
    k.nokosu(lambda P: 1.29 - P[:, 1], 0.03)
    k.hiku(tama((0, 1.2, -0.02), (0.26, 0.2, 0.24)), 0.03)
    # うしろの 毛先
    for i in range(9):
        a = np.radians(78 + 204 * i / 8)
        sn, cs = np.sin(a), np.cos(a)
        k.tasu(himo([(sn * 0.36, 1.46, -0.085 + cs * 0.29), (sn * 0.375, 1.34, -0.085 + cs * 0.3), (sn * 0.31, 1.215 + 0.012 * (i % 2), -0.085 + cs * 0.25)], [(0.085, 0.04), (0.075, 0.04), (0.01, 0.01)], 9, side=(cs, 0, -sn)), iro, "atama", 0.012, 0.012)
    for s in (1, -1):  # 横の 毛
        k.tasu(himo([(s * 0.2, 1.9, 0.18), (s * 0.325, 1.74, 0.215), (s * 0.362, 1.54, 0.185), (s * 0.35, 1.36, 0.17), (s * 0.29, 1.245, 0.19)], [(0.05, 0.035), (0.075, 0.04), (0.075, 0.04), (0.055, 0.035), (0.008, 0.01)], 18, side=(-s * 0.55, 0, 1)), iro, "atama", 0.012, 0.012)
        k.tasu(himo([(s * 0.26, 1.84, 0.23), (s * 0.31, 1.68, 0.255), (s * 0.31, 1.54, 0.25), (s * 0.275, 1.43, 0.25)], [(0.035, 0.025), (0.042, 0.028), (0.03, 0.024), (0.007, 0.008)], 14, side=(-s * 0.6, 0, 1)), iro, "atama", 0.01, 0.012)
    maegami(k, iro, [(-0.27, -0.27, 1.6, 0.075), (-0.165, -0.21, 1.655, 0.08), (-0.075, -0.055, 1.625, 0.082), (0.03, 0.07, 1.665, 0.08), (0.13, 0.15, 1.63, 0.08), (0.215, 0.255, 1.665, 0.075), (0.29, 0.29, 1.6, 0.065)])
    # むすんだ かみ
    T = A((g * 0.375, ty, -0.1))
    o = himo([T, T + (g * 0.1, 0.03, -0.005), T + (g * 0.185, -0.1, 0.0), T + (g * 0.185, -0.27, 0.01), T + (g * 0.12, -0.43, 0.02)], [0.05, 0.088, 0.115, 0.088, 0.012], 20)
    c = suji(K0, K1, KH, o)
    k.tasu(o, c, ["fusa", "fusa2"], 0.02, 0.01)
    for q, r in (([(0.12, 0.0, 0.05), (0.24, -0.12, 0.055), (0.25, -0.28, 0.05), (0.21, -0.37, 0.05)], 0.05), ([(0.1, 0.0, -0.05), (0.14, -0.2, -0.06), (0.09, -0.34, -0.05), (0.05, -0.41, -0.03)], 0.05)):
        k.tasu(himo([T + A(p) * (g, 1, 1) for p in q], [r, r * 1.1, r * 0.8, 0.008], 12), c, ["fusa", "fusa2"], 0.012, 0.01)
    # リボン
    r = Kata("ribon", vox=0.0105, tris=300, uv=1.0, kage=0.6)
    ak = lambda P, N: mazeiro(AKA0, AKA1, nami(N[:, 1] + 0.5 * N[:, 2], -0.7, 0.6))
    c0 = T + A((g * 0.035, 0.02, 0.05))
    r.tasu(wa(T + (g * 0.02, 0.0, 0.0), 0.052, 0.018, R=muki((0.2, 0, 1)) @ rot(0, 0, 80 * g)), ak, "ribon", 0, 0.004)
    r.tasu(tama(c0, (0.03, 0.034, 0.028)), ak, "ribon", 0.006, 0.004)
    for s in (1, -1):
        r.tasu(himo([c0, c0 + (s * 0.075, 0.075 if s == g else 0.09, 0.015), c0 + (s * 0.1, 0.05 if s == g else 0.075, 0.01)], [(0.016, 0.016), (0.046, 0.02), (0.038, 0.016)], 10, side=(-s * 0.55, 1, 0)), ak, "ribon", 0.008, 0.004)
        r.tasu(himo([c0, c0 + (s * 0.03, -0.09, 0.03), c0 + (s * 0.045, -0.17, 0.03)], [(0.014, 0.012), (0.026, 0.012), (0.032, 0.011)], 10, side=(1, 0.2 * s, 0)), ak, "ribon", 0.008, 0.004)
    h = {"fusa": ("atama", tuple(T)), "fusa2": ("fusa", tuple(T + (g * 0.185, -0.18, 0))), "ribon": ("atama", tuple(T + (g * 0.03, 0.01, 0.03)))}
    return [k, r], h


def kao1(kuchi, mayu_):
    return kao(kuchi, False, "#4f2c1b", mayu_, ("#8a4a14", "#f2b04a", "#2a1208", "#3b1d13"))


def kikomi(name="fuku", tris=950):
    return Kata(name, vox=0.0135, tris=tris, uv=1.0, kage=0.9)


def zubon(z, c, c2, y1=0.53, r=0.104):
    """短い ズボン（すそは おりかえし）"""
    z.tasu(himo([(0, 0.8, 0), (0, 0.7, 0), (0, 0.645, 0)], [(0.165, 0.128), (0.19, 0.14), (0.185, 0.135)], 8, side=(1, 0, 0)), c, "karada", 0.02, 0.02)
    for s in (1, -1):
        ashi(z, s, [r, r, r + 0.004], c, 0.68, y1 + 0.03, "ashi" + na(s), 0.02)
        f = tsutsu((s * 0.115, y1 + 0.02, 0), r + 0.016, r + 0.013, 0.052, r=0.012)
        z.tasu(f, c2, "ashi" + na(s), 0.004, 0.004)
    return z


def kutsu1(z, s, y=0.3):  # 皮の 長ぐつ
    kutsu(z, s, kawa_, "#2f1d12", y, 0.079, lambda P, N: mazeiro("#6d4627", "#a4713f", nami(N[:, 1] + 0.6 * N[:, 2], -0.8, 0.8)))
    for yy in (0.13, 0.165):
        z.nuru(lambda P, yy=yy, s=s: np.maximum(np.abs(P[:, 1] - yy + 0.4 * (P[:, 2] - 0.08)) - 0.005, np.maximum(np.abs(P[:, 0] - s * 0.12) - 0.045, 0.03 - P[:, 2])), "#2f1d12", 0.004)


def ki_tue(e, sita=0.76, ue_=0.86):
    """木の つえ。返り値＝(形, 色, つえの 上の 場所)"""
    e = A(e) / np.linalg.norm(e)
    c0 = A(TE[-1])
    u = Kata("tue", vox=0.0115, tris=260, uv=0.95, kage=0.45)
    ki = mokume("#a06a3c", "#5f3a1d", e, 34, 0.55, 2)
    on = lambda y: c0 + e * y
    u.tasu(himo([on(-sita), on(-sita * 0.5) + (0.01, 0, 0), on(0.0), on(ue_ * 0.47) + (-0.012, 0, 0.004), on(ue_ * 0.84) + (0.004, 0, 0), on(ue_) + (-0.015, 0, 0)], [0.026, 0.028, 0.03, 0.033, 0.039, 0.04], 18), ki, "tue", 0, 0.003)
    return u, ki, on


def fuku1():
    """1：ぼうけんの はじまり（みどりの ケープ・せなかの にもつ・木の つえ）"""
    KU0, KU1 = "#b3a07c", "#efe2c4"
    nuno = lambda P, N: mazeiro(KU0, KU1, nami(N[:, 1] + 0.8 * N[:, 2] + 0.15 * np.sin(np.arctan2(P[:, 0], P[:, 2]) * 9), -1.0, 0.5))
    dou = awase(tama((0, 1.045, -0.01), (0.2, 0.2, 0.15)), himo([(0, 0.98, -0.01), (0, 0.84, 0), (0, 0.6, 0.0)], [(0.18, 0.138), (0.178, 0.138), (0.245, 0.19)], 12, side=(1, 0, 0)), k=0.06)
    f = kikomi()
    f.tasu(lambda P: smax(dou(P), 0.64 + 0.006 * np.sin(P[:, 0] * 20) - P[:, 1], 0.014), nuno, "karada")
    f.tasu(lambda P: smax(dou(P) - 0.001, 0.9 - P[:, 1], 0.01), nuno, "mune", 0, 0.03)
    f.hiku(tama((0, 0.6, 0.0), (0.205, 0.09, 0.155)), 0.02)
    f.nuru(lambda P: np.abs(P[:, 1] - 0.668) - 0.0035, "#9c8660", 0.003, 0.8)
    for s in (1, -1):
        ude(f, s, [0.078, 0.084, 0.082], nuno, kara=0.05, made=0.56)
        q = ude(Kata("x"), s, 0.05, nuno, kara=0.44, made=0.62)
        f.tasu(himo([q[0], q[2], q[4]], [0.088, 0.092, 0.078], 8), lambda P, N: mazeiro("#c9b78f", "#fff4da", nami(N[:, 1] + 0.8 * N[:, 2], -1.0, 0.5)), "hiji" + na(s), 0.008, 0.006)
    # はだ：うで・手・足
    e = A((-0.14, 1.0, -0.05))
    t = Kata("hada", vox=0.0125, tris=980, uv=0.95, kage=0.7)
    for s in (1, -1):
        ude(t, s, [0.052, 0.05, 0.046], hada, kara=0.5, made=1.0)
        te(t, s, hada, e if s < 0 else None)
        ashi(t, s, [0.08, 0.071, 0.062], hada, 0.58, 0.27)
    z = Kata("zubon", vox=0.013, tris=1250, uv=0.9, kage=0.8)
    zubon(z, lambda P, N: mazeiro("#33231b", "#604636", nami(N[:, 1] + 0.7 * N[:, 2], -0.9, 0.8)), lambda P, N: mazeiro("#463126", "#7a5a45", nami(N[:, 1] + 0.7 * N[:, 2], -0.9, 0.8)))
    for s in (1, -1):
        ashi(z, s, [0.073, 0.073], "#75706c", 0.335, 0.28, "hiza" + na(s), 0.004)
        kutsu1(z, s, 0.285)
    # ベルト・かたひも・にもつ
    b = Kata("nimotsu", vox=0.0125, tris=1150, uv=0.9, kage=0.75)
    b.tasu(*beruto(dou, 0.85, kawa_, 0.046, 0.026, 0.01), "karada", 0, 0.004)
    b.tasu(obi(dou, [(-0.13, 1.14, 0.1), (-0.06, 1.05, 0.15), (0.05, 0.95, 0.15), (0.15, 0.87, 0.1)], 0.045, 0.022), kawa_, "mune", 0, 0.004)
    p, n = noseru(dou, [(-0.045, 1.035, 0.16)], 0.02)
    b.tasu(nozoku(hako(p[0], (0.07, 0.062, 0.022), R=muki(n[0]) @ rot(0, 0, -45), r=0.012), hako(p[0], (0.036, 0.03, 0.1), R=muki(n[0]) @ rot(0, 0, -45), r=0.004), 0.004), GIN, "mune", 0, 0.003)
    ni = lambda P, N: mazeiro("#4a2f1b", "#8a5c34", nami(N[:, 1] + 0.5 * np.abs(N[:, 0]) - 0.3 * N[:, 2], -0.7, 0.9))
    b.tasu(hako((0, 0.93, -0.285), (0.33, 0.42, 0.19), r=0.055), ni, "nimotsu", 0, 0.006)
    b.tasu(hako((0, 1.105, -0.295), (0.35, 0.14, 0.225), r=0.05), lambda P, N: mazeiro("#5f3e24", "#a5713f", nami(N[:, 1] - 0.3 * N[:, 2], -0.6, 0.9)), "nimotsu", 0.008, 0.005)
    b.tasu(hako((0, 0.83, -0.4), (0.22, 0.16, 0.09), r=0.03), ni, "nimotsu", 0.008, 0.005)
    for s in (1, -1):
        b.tasu(hako((s * 0.185, 0.86, -0.285), (0.08, 0.18, 0.13), r=0.03), ni, "nimotsu", 0.008, 0.005)
        b.tasu(hako((s * 0.08, 0.99, -0.405), (0.03, 0.17, 0.03), r=0.008), KAWA0, "nimotsu", 0.004, 0.003)
        b.tasu(hako((s * 0.08, 0.955, -0.424), (0.046, 0.036, 0.018), r=0.006), GIN, "nimotsu", 0, 0.003)
        b.tasu(himo([(s * 0.14, 1.14, -0.2), (s * 0.155, 1.2, -0.05), (s * 0.165, 1.12, 0.12), (s * 0.18, 0.98, 0.155), (s * 0.205, 0.86, 0.07), (s * 0.2, 0.8, -0.15)], [(0.028, 0.014)] * 6, 26, side=(1, 0, 0)), kawa_, "mune", 0.004, 0.004)
    b.tasu(himo([(-0.05, 1.16, -0.3), (0, 1.2, -0.3), (0.05, 1.16, -0.3)], [0.014] * 3, 10), KAWA0, "nimotsu", 0.004, 0.003)
    MI = "#4c8a35"
    m = keepu(MI, 0.93, (0.335, 0.235), None, 0.75, 680, tojiru=1.12)
    fuudo(m, MI)
    m.tasu(hako((0, 1.12, 0.205), (0.12, 0.045, 0.026), r=0.012), kawa_, "mune", 0, 0.004)
    m.omosa = keepu_omosa(m)
    u, ki, on = ki_tue(e)
    u.tasu(himo([on(0.55), on(0.62) + (0.05, 0, 0.02)], [0.03, 0.022], 5), ki, "tue", 0.02, 0.003)
    return [f, t, z, b, m, u], {"nimotsu": ("mune", (0, 1.08, -0.18))}


def fuku2():
    """2：旅人（青い マント・皮の チョッキ・水しょうの つえ）"""
    AO, AO2 = "#2f6ba4", "#1f4a78"
    CH = lambda P, N: mazeiro("#452a1b", "#80553a", nami(N[:, 1] + 0.8 * N[:, 2], -0.9, 0.7))
    SI = lambda P, N: mazeiro("#b9b2ac", "#f4eee6", nami(N[:, 1] + 0.8 * N[:, 2], -1.0, 0.4))
    dou = awase(tama((0, 1.045, -0.01), (0.2, 0.2, 0.15)), himo([(0, 0.98, -0.01), (0, 0.86, 0), (0, 0.74, 0.0)], [(0.18, 0.138), (0.17, 0.132), (0.2, 0.152)], 12, side=(1, 0, 0)), k=0.06)
    f = kikomi()
    f.tasu(lambda P: smax(dou(P), 0.735 + 0.03 * np.abs(P[:, 0]) / 0.1 * (P[:, 2] > 0) - P[:, 1], 0.012), CH, "karada")
    f.tasu(lambda P: smax(dou(P) - 0.001, 0.92 - P[:, 1], 0.01), CH, "mune", 0, 0.03)
    f.nuru(lambda P: np.where(P[:, 2] > 0, np.abs(P[:, 0]) - 0.62 * (P[:, 1] - 1.03), 1.0), SI, 0.004)  # えりの V
    f.nuru(lambda P: np.where(P[:, 2] > 0, np.maximum(np.abs(np.abs(P[:, 0]) - 0.62 * (P[:, 1] - 1.03)) - 0.007, 1.02 - P[:, 1]), 1.0), "#33200f", 0.004)
    f.nuru(lambda P: np.where(P[:, 2] > 0, np.maximum(np.abs(P[:, 0]) - 0.004, P[:, 1] - 1.03), 1.0), "#33200f", 0.003)
    for yy in (0.99, 0.94, 0.89):
        maru(f, (0.024, yy), 0.011, "#d9b46a", 1, 0.003)
    for s in (1, -1):
        ude(f, s, [0.066, 0.078, 0.09], SI, kara=0.05, made=0.42)
        ude(f, s, [0.092, 0.09], SI, kara=0.39, made=0.44)
    e = A((-0.12, 1.0, -0.04))
    t = Kata("hada", vox=0.0125, tris=1000, uv=0.95, kage=0.7)
    for s in (1, -1):
        ude(t, s, [0.055, 0.052, 0.046], hada, kara=0.32, made=1.0)
        te(t, s, hada, e if s < 0 else None)
        ashi(t, s, [0.08, 0.071, 0.062], hada, 0.58, 0.27)
    z = Kata("zubon", vox=0.013, tris=1200, uv=0.9, kage=0.8)
    zubon(z, lambda P, N: mazeiro("#2f2219", "#5a4332", nami(N[:, 1] + 0.7 * N[:, 2], -0.9, 0.8)), lambda P, N: mazeiro("#4a3728", "#7d6149", nami(N[:, 1] + 0.7 * N[:, 2], -0.9, 0.8)))
    for s in (1, -1):
        kutsu1(z, s, 0.3)
    b = Kata("nimotsu", vox=0.0115, tris=1000, uv=0.95, kage=0.7)
    b.tasu(*beruto(dou, 0.79, kawa_, 0.052, 0.03, 0.016), "karada", 0, 0.004)
    p, n = noseru(dou, [(0.0, 0.79, 0.16)], 0.03)
    bakkuru(b, p[0], n[0], 0.09, 0.075, GIN, "karada", 0.014)
    b.tasu(obi(dou, [(-0.13, 1.14, 0.1), (-0.06, 1.05, 0.15), (0.05, 0.95, 0.15), (0.17, 0.82, 0.1)], 0.04, 0.022), kawa_, "mune", 0, 0.004)
    p, n = noseru(dou, [(-0.045, 1.035, 0.16)], 0.02)
    bakkuru(b, p[0], n[0], 0.06, 0.056, GIN, "mune", 0.012)
    for s in (1, -1):  # 腰の 小さい かばん
        R = rot(0, s * 58, 0)
        c = A((s * 0.2, 0.735, 0.085))
        b.tasu(hako(c, (0.11, 0.115, 0.075), R=R, r=0.022), CH, "kaban" + na(s), 0, 0.004)
        b.tasu(hako(c + A(R) @ A((0, 0.035, 0.006)), (0.12, 0.055, 0.082), R=R, r=0.02), kawa_, "kaban" + na(s), 0.004, 0.004)
        b.tasu(tama(c + A(R) @ A((0, 0.012, 0.05)), 0.012), KIN, "kaban" + na(s), 0, 0.003)
        q = A((s * 0.105, 0.72, 0.165))
        b.tasu(himo([q + (0, 0.05, -0.01), q + (0, 0.02, 0)], [0.007, 0.007], 4), KIN, "karada", 0, 0.003)
        b.tasu(tama(q + (0, -0.012, 0.004), (0.015, 0.03, 0.013)), "#38c4f2" if s > 0 else "#f0b13c", "karada", 0.003, 0.003)
    m = keepu(AO, 0.95, (0.365, 0.262), None, 0.95, 620, tojiru=1.13)
    fuudo(m, AO)
    for s in (1, -1):
        m.tasu(tama((s * 0.05, 1.125, 0.2), (0.018, 0.018, 0.012)), KIN, "mune", 0, 0.003)
    m.tasu(himo([(-0.05, 1.125, 0.205), (0, 1.108, 0.215), (0.05, 1.125, 0.205)], [0.006] * 3, 10), KIN, "mune", 0, 0.003)
    m.omosa = keepu_omosa(m)
    ma = manto(AO, AO2, y0=1.12, y1=0.3, r0=0.25, r1=0.46, tris=620)
    u, ki, on = ki_tue(e, 0.8, 0.82)
    for d, r in (((0.105, 0.17, 0.02), 0.03), ((-0.07, 0.18, 0.01), 0.026)):
        d = A(d)
        u.tasu(himo([on(0.78), on(0.8) + d * 0.6 + (0.015 * np.sign(d[0]), 0, 0), on(0.8) + d], [0.036, r, 0.012], 10), ki, "tue", 0.02, 0.003)
    x = suisho("tama", on(1.06) + (0.01, 0, 0.01), 0.052, 0.12, "MIZU")
    return [f, t, z, b, m, ma, u, x], {"kabanR": ("karada", (0.18, 0.79, 0.08)), "kabanL": ("karada", (-0.18, 0.79, 0.08)), "tama": ("tue", tuple(on(1.06)))}


def suisho(name, at, w, h, iro):  # つえの 先の 水しょう
    from bui import suishou, togari
    from nendo import Kesshou

    I = {"MIZU": ("#0a5cc0", "#16b2ee", "#8cf0ff"), "MOMO": ("#97106a", "#e8379f", "#ff9fdc")}[iro]
    k = Kesshou(name, togari(at, rot(0, 20, 0), w, h, w, 6, 0.42, 0.36), suishou(*I, hosoi=0.008), name, uv=1.6, kage=0)
    return k


def udeate(k, s, c, c2, a=0.62, b=0.9, r=(0.088, 0.062)):
    """うでの 金ぞくの つつ。c2＝ふちの 色"""
    q = ude(Kata("x"), s, 0.05, c, kara=a, made=b)
    k.tasu(himo([q[0], q[2], q[4]], [r[0], (r[0] + r[1]) / 2 - 0.004, r[1]], 8), c, "hiji" + na(s), 0, 0.004)
    T = (q[4] - q[0]) / np.linalg.norm(q[4] - q[0])
    for p, r_ in ((q[0] + T * 0.006, r[0]), (q[4], r[1])):
        k.tasu(wa(p, r_ - 0.004, 0.013, R=muki(T) @ rot(90)), c2, "hiji" + na(s), 0.004, 0.003)
    return q, T


def suneate(k, s, c, c2, hiza=True):
    """すねと ひざの 金ぞく"""
    x = lambda y: s * (0.112 + 0.02 * (0.66 - y))
    h = "hiza" + na(s)
    k.tasu(himo([(x(0.35), 0.345, 0.004), (x(0.24), 0.24, -0.002), (x(0.13), 0.13, 0.0)], [0.092, 0.088, 0.072], 8), c, h, 0, 0.004)
    k.nuru(lambda P, s=s: np.maximum(np.abs(P[:, 0] - x(0.24)) - 0.004, np.maximum(P[:, 1] - 0.34, 0.05 - P[:, 2])), c2, 0.004)
    for y, r in ((0.35, 0.094), (0.125, 0.073)):
        k.tasu(wa((x(y), y, 0.002), r - 0.004, 0.012), c2, h, 0.004, 0.003)
    if hiza:
        k.tasu(tama((x(0.39), 0.4, 0.062), (0.066, 0.08, 0.045), (-12, 0, 0)), c, h, 0.004, 0.004)
        k.tasu(himo([(x(0.39), 0.33, 0.09), (x(0.39), 0.4, 0.112), (x(0.39), 0.48, 0.085)], [(0.012, 0.012), (0.026, 0.012), (0.008, 0.008)], 10), c2, h, 0.006, 0.004)


def munaita():  # 胸の 板の もと：つつの ように まっすぐ（ふくらみを つけない）
    return awase(tama((0, 1.05, 0.0), (0.204, 0.165, 0.152)), himo([(0, 1.06, 0.0), (0, 0.95, 0.0), (0, 0.8, 0.0)], [(0.19, 0.152), (0.187, 0.153), (0.18, 0.148)], 8, side=(1, 0, 0)), k=0.05)


def gin_kutsu(k, s, c, soko="#5b5f6b"):  # 金ぞくの くつ（板の 重なり）
    kutsu(k, s, c, soko, 0.14, 0.074)
    for z in (0.09, 0.135):
        k.nuru(lambda P, z=z: np.maximum(np.abs(P[:, 2] - z - 0.35 * (P[:, 1] - 0.08)) - 0.004, 0.04 - P[:, 1]), "#6e7686" if soko == "#5b5f6b" else "#a5701c", 0.004, 0.8)


def fuku3():
    """3：騎士（ぎんの よろい・青い ころも と マント・星の つえ）"""
    AO, AO2, KINF = "#2a55c4", "#1a3684", "#e3b04a"
    nuno = lambda P, N: mazeiro("#1b3787", "#335fd0", nami(N[:, 1] + 0.8 * N[:, 2] + 0.2 * np.sin(np.arctan2(P[:, 0], P[:, 2]) * 8), -1.0, 0.6))
    dou = awase(tama((0, 1.045, -0.01), (0.2, 0.2, 0.15)), himo([(0, 0.98, -0.01), (0, 0.84, 0), (0, 0.52, 0.0)], [(0.18, 0.138), (0.176, 0.137), (0.3, 0.245)], 12, side=(1, 0, 0)), k=0.06)
    f = kikomi("fuku", 1150)
    sita = lambda P: 0.565 + 0.01 * np.cos(np.arctan2(P[:, 0], P[:, 2]) * 6)
    f.tasu(lambda P: smax(dou(P) + 0.012 * np.sin(np.arctan2(P[:, 0], P[:, 2]) * 8) * nami(0.84 - P[:, 1], 0, 0.25), sita(P) - P[:, 1], 0.014), nuno, "karada")
    f.tasu(lambda P: smax(dou(P) - 0.001, 0.9 - P[:, 1], 0.01), nuno, "mune", 0, 0.03)
    f.hiku(tama((0, 0.5, 0.0), (0.262, 0.14, 0.21)), 0.02)
    f.nuru(lambda P: P[:, 1] - sita(P) - 0.03, KINF, 0.003)
    for s in (1, -1):  # 前の あわせ
        f.nuru(lambda P, s=s: np.where(P[:, 2] > 0, np.maximum(np.abs(P[:, 0] - s * (0.075 + 0.1 * (0.8 - P[:, 1]))) - 0.006, P[:, 1] - 0.8), 1.0), KINF, 0.003)
    # えり
    f.tasu(lambda P: smax(kawa(himo([(0, 1.1, -0.02), (0, 1.36, -0.02)], [0.1, 0.1], 3), 0.0, 0.03)(P), np.maximum(P[:, 1] - 1.27 + 0.1 * np.maximum(P[:, 2], 0), 1.12 - P[:, 1]), 0.008), AO2, "mune", 0.01, 0.006)
    f.nuru(lambda P: np.where(np.hypot(P[:, 0], P[:, 2] + 0.02) < 0.13, 1.252 - 0.1 * np.maximum(P[:, 2], 0) - P[:, 1], 1.0), KINF, 0.003)
    for s in (1, -1):
        ude(f, s, [0.074, 0.078, 0.07], nuno, kara=0.05, made=0.64)
    e = A((-0.12, 1.0, -0.04))
    t = Kata("hada", vox=0.0125, tris=1000, uv=0.9, kage=0.7)
    SI = lambda P, N: mazeiro("#aeb6c4", "#eef2f7", nami(N[:, 1] + 0.8 * N[:, 2], -1.0, 0.5))
    KURO = lambda P, N: mazeiro("#23283a", "#454c63", nami(N[:, 1] + 0.7 * N[:, 2], -0.9, 0.8))
    for s in (1, -1):
        te(t, s, SI, e if s < 0 else None)
        ashi(t, s, [0.086, 0.076, 0.062], KURO, 0.62, 0.12)
    y = Kata("yoroi", vox=0.0115, tris=2250, uv=1.05, kage=0.55)
    FU = kinzoku("#3f485c", "#717d93", "#a9b4c5", "#ffffff", tsuya=0.8)
    mune = munaita()
    y.tasu(lambda P: smax(kawa(mune, 0.008, 0.03)(P), np.maximum(P[:, 1] - 1.155 - 0.25 * np.abs(P[:, 0]), 0.87 - 0.12 * np.maximum(0.1 - np.abs(P[:, 0]), 0) - P[:, 1]), 0.012), GIN, "mune", 0, 0.004)
    y.nuru(lambda P: np.where(P[:, 2] > 0.05, np.maximum(np.abs(P[:, 1] - 0.93 - 0.42 * np.abs(P[:, 0])) - 0.0045, np.abs(P[:, 0]) - 0.16), 1.0), "#6b7588", 0.003, 0.9)
    q, _ = noseru(mune, [(x, 1.15 + 0.22 * abs(x), np.sqrt(max(0.0, 0.03 - x * x)) + 0.02) for x in np.linspace(-0.15, 0.15, 9)], 0.02)
    y.tasu(himo(q, [0.014] * 9, 18), FU, "mune", 0.004, 0.003)
    # ベルト 2本
    for yy, k_ in ((0.845, 0.0), (0.8, 0.16)):
        y.tasu(*beruto(dou, yy, kawa_, 0.034, 0.028, 0.012, k_), "karada", 0, 0.004)
    p, n = noseru(dou, [(-0.05, 0.795, 0.16)], 0.03)
    bakkuru(y, p[0], n[0], 0.056, 0.05, GIN, "karada", 0.011)
    for s in (1, -1):
        h = "te" + na(s)
        kawara(y, s, (0.215, 1.135, -0.01), (0.115, 0.095, 0.125), 26, GIN, h, 3, (0.028, -0.052), 0.92, 0.024, 0.012)
        y.tasu(tama((s * 0.135, 1.15, 0.125), (0.03, 0.03, 0.018)), FU, "mune", 0.003, 0.003)
        udeate(y, s, GIN, FU)
        suneate(y, s, GIN, FU)
        gin_kutsu(y, s, GIN)
    # 腰の 板（右）
    for i in range(2):
        R = rot(0, 62, 0) @ rot(-14, 0, 0)
        c = A((0.222, 0.755 - 0.075 * i, 0.085 + 0.014 * i))
        y.tasu(hako(c, (0.135, 0.11, 0.03), R=R, r=0.014), GIN, "karada", 0.003, 0.003)
    ma = manto(AO, AO2, y0=1.14, y1=0.28, r0=0.2, r1=0.48, tris=640)
    u, on, M = tuyabou(kinzoku("#5d677b", "#97a2b5", "#d3dbe6", "#ffffff", tsuya=0.9), 0.72, 0.8, tris=560)(e)
    for yy, r1, r2, h in ((-0.7, 0.018, 0.034, 0.05), (0.62, 0.024, 0.024, 0.03), (0.7, 0.03, 0.022, 0.05), (0.78, 0.022, 0.042, 0.07)):
        u.tasu(tsutsu(on(yy), r1, r2, h, R=M, r=0.006), FU, "tue", 0.003, 0.003)
    u.tasu(togehosi(on(-0.73), M @ rot(0, 0, 180), [(0, 0.1), (90, 0.03), (-90, 0.03)], 0.4), suisho_iro("MIZU"), "tue", 0, 0.003)
    for s in (1, -1):  # 星を だく はね
        u.tasu(himo([on(0.8), on(0.84) + (s * 0.07, 0, 0), on(0.93) + (s * 0.135, 0, 0), on(1.02) + (s * 0.15, 0, 0)], [0.022, 0.024, 0.018, 0.005], 14), GIN, "tue", 0.01, 0.003)
    c = on(0.98)
    h = Kata("hosi", vox=0.0095, tris=380, uv=1.2, kage=0.0)
    h.tasu(togehosi(c, M @ rot(0, 8, 0), hosi_toge(0.165), 0.33), suisho_iro("MIZU"), "tama")
    h.deg = 24
    return [f, t, y, ma, u, h], {"tama": ("tue", tuple(c))}


def fuku4():
    """4：光の 騎士（白と 金の よろい・赤い 宝石・金の 星の つえ）"""
    AKA, AKA2, BE = "#b3223c", "#6f1426", "#e02435"
    KN = kinzoku("#a06416", "#e6a92c", "#ffdf72", "#fffbe0", tsuya=0.85)
    SR = kinzoku("#8d8480", "#d3cbc3", "#f7f2ea", "#ffffff", tsuya=0.9)
    KURO = lambda P, N: mazeiro("#231618", "#4b3335", nami(N[:, 1] + 0.7 * N[:, 2], -0.9, 0.8))
    skirt = lambda P, N: mazeiro("#7d1628", "#c22a44", nami(N[:, 1] + 0.8 * N[:, 2] + 0.3 * np.sin(np.arctan2(P[:, 0], P[:, 2]) * 12), -1.0, 0.6))
    dou = awase(tama((0, 1.045, -0.01), (0.2, 0.2, 0.15)), himo([(0, 0.98, -0.01), (0, 0.84, 0), (0, 0.56, 0.0)], [(0.18, 0.138), (0.168, 0.132), (0.27, 0.225)], 12, side=(1, 0, 0)), k=0.06)
    f = kikomi("fuku", 700)
    f.tasu(lambda P: smax(dou(P) + 0.01 * np.sin(np.arctan2(P[:, 0], P[:, 2]) * 12) * nami(0.84 - P[:, 1], 0, 0.2), 0.61 - P[:, 1], 0.012), skirt, "karada")
    f.tasu(lambda P: smax(dou(P) - 0.001, 0.9 - P[:, 1], 0.01), KURO, "mune", 0, 0.03)
    f.hiku(tama((0, 0.54, 0.0), (0.235, 0.12, 0.19)), 0.02)
    for s in (1, -1):
        ude(f, s, [0.066, 0.064, 0.056], KURO, kara=0.05, made=0.95)
    e = A((-0.12, 1.0, -0.04))
    t = Kata("hada", vox=0.0125, tris=800, uv=0.8, kage=0.7)
    for s in (1, -1):
        te(t, s, KURO, e if s < 0 else None)
        ashi(t, s, [0.084, 0.074, 0.062], KURO, 0.64, 0.12)
    y = Kata("yoroi", vox=0.0112, tris=2800, uv=1.1, kage=0.5)
    mune = munaita()
    y.tasu(lambda P: smax(kawa(mune, 0.008, 0.03)(P), np.maximum(P[:, 1] - 1.15 - 0.2 * np.abs(P[:, 0]), 0.86 - P[:, 1]), 0.012), SR, "mune", 0, 0.004)
    # 胸の 金の もよう
    naka = lambda P: np.maximum(np.hypot(P[:, 0], P[:, 2]) - 0.21, 0.855 - P[:, 1])  # 胸の 板だけ
    y.nuru(lambda P: np.maximum(naka(P), np.where(P[:, 2] > 0.05, np.abs(P[:, 1] - 0.985 - 0.45 * np.abs(P[:, 0])) - 0.009, 1.0)), KN, 0.003)
    y.nuru(lambda P: np.maximum(naka(P), np.where(P[:, 2] > 0.05, np.abs(P[:, 1] - 0.93 - 0.45 * np.abs(P[:, 0])) - 0.0045, 1.0)), KN, 0.003, 0.9)
    y.nuru(lambda P: np.maximum(naka(P), P[:, 1] - 0.885), KN, 0.003)
    q, _ = noseru(mune, [(x, 1.15 + 0.17 * abs(x), np.sqrt(max(0.0, 0.03 - x * x)) + 0.02) for x in np.linspace(-0.16, 0.16, 9)], 0.022)
    y.tasu(himo(q, [0.019] * 9, 18), KN, "mune", 0.004, 0.003)
    y.tasu(lambda P: smax(kawa(himo([(0, 1.1, -0.02), (0, 1.36, -0.02)], [0.1, 0.1], 3), 0.0, 0.03)(P), np.maximum(P[:, 1] - 1.255 + 0.1 * np.maximum(P[:, 2], 0), 1.13 - P[:, 1]), 0.008), SR, "mune", 0.01, 0.006)
    y.tasu(wa((0, 1.245, -0.018), 0.1, 0.015, (4, 0, 0)), KN, "mune", 0.004, 0.003)
    Y = y
    houseki(y, Y, (0, 1.135, 3), (0, 0, -1), (0.022, 0.024), BE, "mune", KN)
    houseki(y, Y, (0, 1.02, 3), (0, 0, -1), (0.028, 0.044), BE, "mune", KN)
    for s in (1, -1):
        houseki(y, Y, (s * 0.085, 1.135, 3), (0, 0, -1), 0.015, BE, "mune", KN)
    # 腰の おび と 前だれ
    y.tasu(*beruto(dou, 0.835, KN, 0.05, 0.032, 0.016), "karada", 0, 0.004)
    kosi = himo([(0, 0.84, 0), (0, 0.52, 0.0)], [(0.176, 0.14), (0.3, 0.255)], 6, side=(1, 0, 0))

    def hanabira(P):  # 白い 板 6まい（先が とがる）
        a = np.arctan2(P[:, 0], P[:, 2])
        u = (a / (np.pi / 3) + 0.5) % 1 - 0.5
        w = 0.44 - 0.3 * nami(0.66 - P[:, 1], 0, 0.14)
        return u, (np.abs(u) - w) * 0.24, 0.525 + 0.03 * np.cos(a * 2) + 0 * a - P[:, 1]

    def ita_(P):
        _, yoko, sita = hanabira(P)
        return smax(kawa(kosi, 0.006, 0.022)(P), np.maximum(np.maximum(yoko, sita), P[:, 1] - 0.83), 0.008)

    def itairo(P, N):
        u, yoko, sita = hanabira(P)
        c = SR(P, N)
        c = mazeiro(c, KN(P, N), nami(np.maximum(yoko, sita), -0.021, -0.017))
        m = np.hypot(u * 0.24, P[:, 1] - 0.72)
        return mazeiro(c, KN(P, N), (1 - nami(np.abs(m - 0.032), 0.004, 0.008)) * 0.9)

    y.tasu(ita_, itairo, "karada", 0, 0.004)
    houseki(y, Y, (0, 0.835, 3), (0, 0, -1), (0.032, 0.046), BE, "karada", KN)
    for a in (0, 60, -60):
        n = A((np.sin(np.radians(a)), 0, np.cos(np.radians(a))))
        houseki(y, Y, n * 2 + (0, 0.635, 0), -n, (0.018, 0.026), BE, "karada", KN)
    for s in (1, -1):
        h = "te" + na(s)
        g = kawara(y, s, (0.215, 1.135, -0.01), (0.125, 0.1, 0.135), 24, SR, h, 2, (0.03, -0.062), 0.92, 0.026, 0.012)
        R = A(rot(0, 0, -s * 24))
        q = [A((s * 0.215, 1.135, -0.01)) + R @ A((np.cos(k) * 0.125, -0.012, np.sin(k) * 0.135)) for k in np.linspace(0, 2 * np.pi, 14, endpoint=False)]
        y.tasu(himo(q + q[:1], [0.0145] * 15, 30), KN, h, 0.004, 0.003)
        R = A(rot(0, 0, -s * 36))
        q = [A((s * 0.245, 1.073, -0.01)) + R @ A((np.cos(k) * 0.115, -0.012, np.sin(k) * 0.124)) for k in np.linspace(0, 2 * np.pi, 14, endpoint=False)]
        y.tasu(himo(q + q[:1], [0.0125] * 15, 30), KN, h, 0.004, 0.003)
        for d in ((0.35, 0.35, 1), (1, 0.55, 0.0)):
            d = A((d[0] * s, d[1], d[2])) / np.linalg.norm(d)
            houseki(y, Y, A((s * 0.225, 1.135, -0.01)) + d * 2, -d, (0.022, 0.028), BE, h, KN)
        q, T = udeate(y, s, SR, KN)
        d = A((s * 0.35, 0.25, 1.0))
        d = d - T * float(d @ T)
        d /= np.linalg.norm(d)
        houseki(y, Y, (q[1] + q[2]) / 2 + d * 2, -d, (0.018, 0.026), BE, "hiji" + na(s), KN)
        suneate(y, s, SR, KN)
        houseki(y, Y, (s * 0.118, 0.41, 3), (0, 0, -1), (0.018, 0.028), BE, "hiza" + na(s), KN)
        gin_kutsu(y, s, KN, "#8a5c17")
    ma = manto(AKA, AKA2, y0=1.14, y1=0.26, r0=0.2, r1=0.5, tris=640)
    u, on, M = tuyabou(kinzoku("#a59c94", "#e2dbd2", "#fdf9f2", "#ffffff", tsuya=0.9), 0.7, 0.8, tris=480)(e)
    for yy, r1, r2, h in ((-0.6, 0.02, 0.03, 0.04), (-0.68, 0.03, 0.022, 0.09), (0.6, 0.026, 0.026, 0.03), (0.69, 0.024, 0.036, 0.1), (0.77, 0.04, 0.028, 0.05)):
        u.tasu(tsutsu(on(yy), r1, r2, h, R=M, r=0.006), KN, "tue", 0.003, 0.003)
    u.tasu(togehosi(on(-0.74), M @ rot(0, 0, 180), [(0, 0.09), (90, 0.035), (-90, 0.035)], 0.45), KN, "tue", 0, 0.003)
    c = on(0.97)
    h = hosi_kin(c, M @ rot(0, 12, 0), KN)
    T = tiara(KN, (1.3, 0.85, 0.5), 5, 58, 0.085, gem=(BE, 0.026), tris=380)
    return [f, t, y, ma, u, h, T], {"tama": ("tue", tuple(c)), "tiara": ("atama", (0, 1.93, 0.2))}


def hosi_kin(c, R, KN, k_=1.0):  # 金の 大きな 星（8つの とげ）
    h = Kata("hosi", vox=0.0105, tris=420, uv=1.15, kage=0.0)
    h.tasu(togehosi(c, R, hosi_toge(0.215 * k_), 0.31), KN, "tama")
    h.deg = 24
    return h


def suisho_iro(n):  # とげの 水しょうの 色（面の 向きで 明るさが かわる）
    I = {"MIZU": ("#0a5cc0", "#22b6f0", "#a6f3ff"), "MOMO": ("#a01a78", "#ee4fb0", "#ffc0ec")}[n]
    return kinzoku(*I, "#ffffff", tsuya=0.7)


def keepu_omosa(m):  # とめ具や フードは むねに、ケープの すそは うでにも すこし
    def g(P, soft):
        t = nami(np.abs(P[:, 0]), 0.14, 0.32) * 0.45 * (1 - nami(P[:, 1], 1.1, 1.2))
        return {"mune": 1 - t, "teR": t * (P[:, 0] > 0), "teL": t * (P[:, 0] <= 0)}

    return g


FUKU = {"1": (fuku1, "niko", 0.0, 1, 1.72), "2": (fuku2, "warai", 1.0, -1, 1.53), "3": (fuku3, "warai", 0.7, 1, 1.76), "4": (fuku4, "niko", 0.8, -1, 1.76)}


def tsukuru(n="1"):
    fuku, kuchi, mayu_, g, ty = FUKU[n]
    kata, hone = fuku()
    ka, h2 = kami(g, ty)
    iranai = [] if any(k.name == "manto" for k in kata) else ["manto2", "manto"]
    return matomeru(kao1(kuchi, mayu_) + ka + kata, {**h2, **hone}, iranai)
