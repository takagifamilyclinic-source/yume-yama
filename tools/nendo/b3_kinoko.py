# 3年の ぬし キノコダイオウ：マントが じまんの きのこの 王様。雨の 日は ごきげん
import numpy as np
from bui import kanmuri, kinzoku, lr, maru, mazeiro, medama, na, nami, sen, tsuya
from nendo import A, Kata, himo, mura, rot, smax, smin, tama

SHIRO0, SHIRO1 = "#cdbd9f", "#f5eedd"
KIN_ = kinzoku("#7a4f10", "#c08a26", "#e8b94c", "#fff0b0", tsuya=0.7)


def shiro(P, N):  # 白い 体：クリーム色。下は 少し こく
    c = mazeiro(SHIRO0, SHIRO1, nami(N[:, 1] + 0.35 * N[:, 2] - 0.25 * N[:, 0], -0.8, 0.5))
    return mazeiro(c, "#d9c39c", (1 - nami(P[:, 1], 0.0, 0.3)) * 0.35)


def tsukuru():
    b = Kata("karada", vox=0.0145, tris=2150, uv=0.95, kage=0.6)
    b.tasu(tama((0, 0.5, 0.1), (0.44, 0.4, 0.42)), shiro, "karada")
    b.tasu(tama((0, 0.82, 0.03), (0.36, 0.24, 0.32)), shiro, "karada", 0.12, 0.05)
    b.tasu(tama((0, 1.13, 0.05), (0.445, 0.28, 0.385)), shiro, "atama", 0.05, 0.04)
    b.tasu(tama((0, 1.3, 0.0), (0.38, 0.16, 0.36)), shiro, "atama", 0.12, 0.04)
    # えりの 中に かくれる 所は、まるく 細く する（首を 回した とき、えりから はみ出さない）
    kubi = lambda P: 0.332 + 0.62 * np.clip(P[:, 1] - 0.94, 0, 0.2) - np.hypot(P[:, 0], P[:, 2] - 0.045)  # えりの 内がわの 太さまで
    b.hiku(lambda P: np.maximum(np.maximum(kubi(P), np.abs(P[:, 1] - 0.97) - 0.13), P[:, 2] - 0.27), 0.03)
    u = Kata("ude", vox=0.0125, tris=860, uv=0.9, kage=0.55)  # うでは 別の 形に する（上げた とき、おなかの 皮が ついて こない）
    u.utsusu = False
    for s in (1, -1):
        t, a = "te" + na(s), "ashi" + na(s)
        u.tasu(himo([(s * 0.3, 0.82, 0.08), (s * 0.37, 0.785, 0.1), (s * 0.46, 0.66, 0.17), (s * 0.45, 0.5, 0.25)], [0.09, 0.105, 0.105, 0.088], 14), shiro, t, 0, 0.03)
        u.tasu(tama((s * 0.445, 0.47, 0.27), (0.088, 0.092, 0.092)), shiro, t, 0.03, 0.02)
        u.tasu(himo([(s * 0.4, 0.51, 0.34), (s * 0.385, 0.475, 0.365)], [0.034, 0.03], 4), shiro, t, 0.02, 0.01)
        b.tasu(himo([(s * 0.23, 0.3, 0.06), (s * 0.24, 0.1, 0.06)], [0.17, 0.135], 6), shiro, a, 0.06, 0.04)
        b.tasu(tama((s * 0.245, 0.075, 0.13), (0.135, 0.078, 0.17)), shiro, a, 0.05, 0.03)
        maru(b, (s * 0.265, 1.125), (0.085, 0.06), "#f08a78", 0.48, 0.035)
        for dx in (-0.045, 0.02):  # 足の ゆび
            b.nuru(himo([(s * 0.25 + dx, 0.05, 0.31), (s * 0.25 + dx, 0.1, 0.28)], [0.007] * 2, 4), "#b79f78", 0.008, 0.6)
    b.nokosu(lambda P: 0.004 - P[:, 1], 0.02)
    b.tasu(tama((0, 1.19, 0.425), (0.065, 0.042, 0.045)), shiro, "atama", 0.035, 0.02)  # はな
    sen(b, [(-0.058, 1.137), (-0.03, 1.128), (0, 1.125), (0.03, 1.128), (0.058, 1.137)], [0.005, 0.009, 0.01, 0.009, 0.005], "#8a5a3c")
    tsuya(b, (-0.17, 0.66), (0.07, 0.04), 0.5, 22)
    kata = [b, u]
    # かさ：少し うしろへ かたむく
    k = Kata("kasa", vox=0.0155, tris=2100, uv=1.0, kage=0.55)
    O, R = A((0, 1.29, -0.03)), A(rot(-16))
    q_ = lambda P: (P - O) @ R
    soto = [tama(O + R @ A((0, 0.125, 0)), (0.655, 0.165, 0.655), R=R), tama(O + R @ A((0, 0.2, 0)), (0.6, 0.39, 0.6), R=R), tama(O + R @ A((0, 0.45, 0)), (0.32, 0.27, 0.32), R=R)]
    yama = lambda P: smin(smin(soto[0](P), soto[1](P), 0.13), soto[2](P), 0.14)
    naka = tama(O + R @ A((0, -0.045, 0)), (0.59, 0.17, 0.59), R=R)
    TEN = ((-10, 0.5, 0.095), (36, 0.38, 0.09), (-42, 0.27, 0.085), (84, 0.26, 0.095), (78, 0.53, 0.085), (128, 0.36, 0.125), (178, 0.24, 0.085), (170, 0.55, 0.06), (-142, 0.33, 0.12), (-96, 0.47, 0.1), (-88, 0.2, 0.07))

    def aka(P, N):
        q = q_(P)
        n = N @ R
        c = mazeiro("#a3140e", "#d3231b", nami(n[:, 1], -0.35, 0.5))
        c = mazeiro(c, "#e9493c", nami(N[:, 1] * 0.7 + N[:, 2] * 0.35 - N[:, 0] * 0.35, 0.72, 1.0) * 0.65)
        return mazeiro(c, "#8a0f0c", (1 - nami(q[:, 1], 0.02, 0.12)) * 0.5)

    def hida(P, N):  # かさの うら：すじ
        q = q_(P)
        a = np.arctan2(q[:, 0], q[:, 2])
        return mazeiro("#b59b72", "#efe1c2", nami(np.sin(a * 34), -0.5, 0.7) * 0.75 + 0.2)

    k.tasu(lambda P: smax(yama(P), -naka(P), 0.03), aka, "kasa", 0, 0.01)
    k.nuru(lambda P: smax(naka(P) - 0.014, q_(P)[:, 1] - 0.15, 0.01), hida, 0.008)
    for a, h, r in TEN:  # 白い てんてん
        a = np.radians(a)
        d = R @ A((np.sin(a), 0, np.cos(a)))
        o = O + R @ A((0, h, 0)) + d * 2
        maru(k, (0, 0), (r * 1.05, r * 0.95), "#f8f3ea", 1.0, 0.008, o=o, d=-d)
    maru(k, (-0.25, 1.68), (0.15, 0.06), "#ffb0a4", 0.55, 0.05, ro=36)
    maru(k, (0, 0), (0.16, 0.08), "#ff9c90", 0.4, 0.06, o=(0.15, 1.62, -3), d=(0, 0, 1))
    kata.append(k)
    kt = O + R @ A((0, 0.665, 0))
    kata.append(kanmuri("kanmuri", tuple(kt), 0.125, 0.165, 0.15, 8, (-16, 0, 0), tani=0.55, c=KIN_, hone="kanmuri", tris=560, atsu=0.028, fuchi=0.022, tama_=0.021))
    # マント：むらさき。金の ふちどり。かたを つつんで、むねで とめる
    M0, M1, MZ, KAZU, HIDA = 1.0, 0.13, 0.05, 9, 0.024  # かた・すその 高さ、まん中の z、ひだの 数と ふかさ

    def nuno(P):
        x, y, z = P[:, 0], P[:, 1], P[:, 2] - MZ
        t = np.clip((M0 - y) / (M0 - M1), 0, 1.1)
        a = np.arctan2(x, -z)  # 0＝まうしろ
        r = 0.35 + 0.15 * nami(t, 0.0, 0.2) + 0.225 * np.clip(t, 0, 1) + HIDA * t * np.sin(a * KAZU)
        d = np.abs(np.sqrt(x * x + (z * 1.08) ** 2) - r) * 0.84 - 0.019
        mae = nami(np.abs(a), 1.5, 2.9)
        suso_ = M1 + 0.018 * np.cos(a * KAZU + 0.6) - y  # すそ
        mune_ = 0.815 + 0.035 * mae - y  # むねの 前は 短い
        ue_ = y - (M0 + 0.01 - 0.125 * nami(np.abs(a), 2.2, 3.05))  # えりの つけ根。前は V字に 下がる
        return x, z, t, a, d, np.maximum(suso_, smin(z - 0.02 - 0.3 * nami(t, 0.12, 0.95), mune_, 0.05)), ue_  # 下ほど 前まで まわる

    def f(P):
        x, z, t, a, d, h, ue_ = nuno(P)
        return smax(smax(d, h, 0.014), ue_, 0.01)

    def murasaki(P, N):
        x, z, t, a, d, h, ue_ = nuno(P)
        soto_ = (N[:, 0] * x + N[:, 2] * z) / np.maximum(np.hypot(x, z), 1e-6)
        c = mazeiro("#54299a", "#8450c2", nami(-np.sin(a * KAZU) * 0.6 * nami(t, 0.05, 0.4) + N[:, 1] * 0.7 + 0.2, -0.6, 0.9))
        c = mazeiro(c, "#b48fe0", nami(np.sin(a * KAZU), 0.5, 1.0) * nami(t, 0.1, 0.5) * 0.6)
        c = mazeiro(c, "#a47fd8", nami(N[:, 1], 0.55, 0.95) * 0.5)
        return mazeiro("#3a1660", c, nami(soto_, -0.15, 0.15))

    f.han = ((0, (M0 + M1) / 2, 0), 1.15)
    m = Kata("manto", vox=0.0145, tris=1900, uv=0.85, kage=0.55)
    m.tasu(f, murasaki, "manto")
    m.nuru(lambda P: -nuno(P)[5] - 0.038, KIN_, 0.005)
    m.deko(lambda P: -0.012 * nami(nuno(P)[5], -0.044, -0.034))  # ふちどりは 少し あつい

    def omosa(P, soft):
        t = nami(M0 - P[:, 1], 0.08, 0.78)
        kata_ = np.maximum(1 - nami(M0 - P[:, 1], 0.0, 0.2), nami(P[:, 2], 0.02, 0.14) * nami(P[:, 1], 0.74, 0.84))
        return {"karada": kata_, "manto": (1 - kata_) * (1 - t), "manto2": (1 - kata_) * t}

    m.omosa = omosa
    kata.append(m)
    # えり：立った 布と 金の ふち。とめ金 2つ
    e = Kata("eri", vox=0.0125, tris=1200, uv=0.9, kage=0.45)

    def eri_(P):  # (面まで, 上の はしまで, 下の はしまで)
        x, y, z = P[:, 0], P[:, 1], (P[:, 2] - MZ) * 1.08
        a = np.abs(np.arctan2(x, -z))
        ue_ = 1.115 - 0.05 * nami(a, 0.8, 2.0) - 0.19 * nami(a, 2.05, 2.98)
        sita_ = 0.955 - 0.11 * nami(a, 2.2, 3.05)
        r = 0.355 + 0.62 * (np.clip(y, 0.84, 1.15) - 0.96)
        return np.abs(np.hypot(x, z) - r) * 0.84 - 0.015, y - ue_, sita_ - y

    eri = lambda P: (lambda q: smax(q[0], np.maximum(q[1], q[2]), 0.012))(eri_(P))
    eri.han = ((0, 1.0, MZ), 0.66)
    e.tasu(eri, lambda P, N: mazeiro("#54299a", "#9a6ad2", nami(N[:, 1] + 0.5 * N[:, 2], -0.5, 1.0)), "karada", 0, 0.006)
    e.nuru(lambda P: -eri_(P)[1] - 0.034, KIN_, 0.005)
    e.deko(lambda P: -0.013 * nami(eri_(P)[1], -0.04, -0.03))
    # えりの ふちから 前の V字まで つづく 金の ひも（布どうしが 交わる 所の ぎざぎざを かくす）
    def fuchi_(a):
        y = 1.115 - 0.05 * nami(a, 0.8, 2.0) - 0.185 * nami(a, 2.05, 3.0) - 0.012
        t = np.clip((M0 - y) / (M0 - M1), 0, 1.1)
        r = max(0.355 + 0.62 * (np.clip(y, 0.84, 1.15) - 0.96), 0.35 + 0.15 * nami(t, 0.0, 0.2) if y < M0 else 0) + 0.008
        return r * np.sin(a), y, MZ - r * np.cos(a) / 1.08
    for s in (1, -1):
        q = [fuchi_(a) for a in np.linspace(1.75, 3.0, 12)]
        e.tasu(himo([(s * x, y, z) for x, y, z in q], [0.012] + [0.02] * 11, 40), KIN_, "karada", 0.004, 0.003)
        p, n = m.hada((s * 0.15, 0.89, 3), (0, 0, -1), 6)
        e.tasu(tama(p + n * 0.012, (0.044, 0.044, 0.034)), KIN_, "karada", 0.003, 0.003)
    kata.append(e)
    # 目：ねむそうに 半分 とじて いる
    kata += lr(lambda s: medama("me" + na(s), b, (s * 0.19, 1.235), (0.073, 0.07), (s * 0.22, 0.02, 1), iro="#4a2413", hikari="#8f5228", hitomi="#200e07", fuchi="#3a1c0f", tris=230, kuro=0.55, deru=0.36, teri=0.2, hosi=0.5, mabuta=(0.24, 0.05, "#ead9ba", "#7a4e34")))
    hone = {
        "ne": (None, (0, 0, 0)),
        "karada": ("ne", (0, 0.3, 0.05)),
        "atama": ("karada", (0, 0.95, 0.03)),
        "kasa": ("atama", (0, 1.29, -0.03)),
        "kanmuri": ("kasa", tuple(kt)),
        "meR": ("atama", tuple(kata[-2].at)),
        "meL": ("atama", tuple(kata[-1].at)),
        "teR": ("karada", (0.36, 0.8, 0.1)),
        "teL": ("karada", (-0.36, 0.8, 0.1)),
        "ashiR": ("ne", (0.23, 0.3, 0.06)),
        "ashiL": ("ne", (-0.23, 0.3, 0.06)),
        "manto": ("karada", (0, 0.95, -0.3)),
        "manto2": ("manto", (0, 0.55, -0.5)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.05}
