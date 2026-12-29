# 3年・社会 マチマイマイ：からの 上に まちが のって いる かたつむり。ゆっくり ひっこし する
import numpy as np
from bui import lr, maru, mazeiro, medama, na, nami, tsuya, warai
from nendo import A, Kata, Kesshou, himo, rot, smax, smin, tama, tsutsu

# 体は 右うしろへ のびて いる。顔は 前を 向く
KAKU = np.radians(-34)
FW = np.array([np.sin(KAKU), 0.0, np.cos(KAKU)])  # 頭の ほう
RT = np.array([np.cos(KAKU), 0.0, -np.sin(KAKU)])  # 見る人の 右の ほう
O = np.array([0.08, 0.0, -0.08])
L = lambda u, y, v=0.0: tuple(O + FW * u + RT * v + np.array([0, y, 0]))
TATE = rot(0, np.degrees(KAKU), 0)  # 体の 向きに 回す
KW = L(-0.3, 0.0)  # からの まん中

KABE = "#e0b981"


def hada_iro(P, N):  # 体：もも色がかった クリーム色
    c = mazeiro("#cf9762", "#e8bd8c", nami(N[:, 1] + 0.4 * N[:, 2] - 0.2 * N[:, 0], -0.9, 0.35))
    c = mazeiro(c, "#f3d6ae", nami(N[:, 1] * 0.7 + N[:, 2] * 0.5, 0.6, 1.1) * 0.6)
    return mazeiro(c, "#f3cba8", (1 - nami(P[:, 1], 0.03, 0.16)) * 0.6)


def renga(P, N, a, h, tate=0.105, yoko=9):
    """れんがの もよう。a＝まわりの 角度、h＝高さ"""
    k = h / tate
    dan = np.floor(k)
    u = a / (2 * np.pi) * yoko + 0.5 * (dan % 2)
    f = np.minimum(np.abs(k - np.round(k)) * tate, np.abs(u - np.round(u)) * 2 * np.pi / yoko * 0.55)
    iro = np.sin(dan * 12.9 + np.floor(u) * 78.2) * 0.5 + 0.5
    c = mazeiro("#c27c40", "#dc9c5c", np.clip(0.25 + 0.4 * iro + 0.4 * N[:, 1] + 0.15 * N[:, 2], 0, 1))
    return mazeiro("#a8642f", c, nami(f, 0.004, 0.018))


def ie(nm, at, muki_, w, h, d, yane, hone, takasa=0.11, entotsu=None, mado=2):
    """家 1けん：かべ（五角形の 柱）、屋根の 板 2まい、えんとつ。muki_＝とびらの 向き（角度）"""
    R = np.array(rot(0, muki_, 0), float)
    at = np.array(at, float)
    p = lambda x, y, z: at + R @ np.array([x, y, z])
    x, z = w / 2, d / 2
    out = []

    def kabe(P, N, e, m, e2):
        q = (P - A(at)) @ A(R)
        n = N @ A(R)
        c = mazeiro("#b98c54", KABE, nami(n[:, 1] + n[:, 2] * 0.5 + n[:, 0] * -0.25, -0.7, 0.4))
        c = mazeiro(c, "#f4dcb0", (1 - nami(e, 0.004, 0.02)) * 0.45)
        mae = np.abs(n[:, 2]) > 0.8
        s_ = np.where(mae, q[:, 0], q[:, 2]) / np.where(mae, x, z)  # かべの 中の よこの 場所（-1〜1）
        v = q[:, 1] / h
        out_ = np.full(len(P), 9.0, np.float32)
        for u0, v0 in ((-0.46, 0.68), (0.46, 0.68)) if mado == 2 else ((0.0, 0.66),):
            out_ = np.minimum(out_, np.maximum(np.abs(s_ - u0) / 0.25, np.abs(v - v0) / 0.17) - 1)
        out_ = np.where(mae, np.minimum(out_, np.maximum(np.abs(s_) / 0.22, np.abs(v - 0.18) / 0.26) - 1), out_)  # とびら
        yoko = np.abs(n[:, 1]) < 0.4
        c = mazeiro(c, "#f2dcb4", (1 - nami(out_, 0.12, 0.3)) * yoko * 0.8)
        return mazeiro(c, "#8a5629", (1 - nami(out_, -0.06, 0.06)) * yoko)

    out.append(Kesshou(nm + "k", [p(a, b, c) for c in (-z, z) for a, b in ((-x, 0), (x, 0), (x, h), (0, h + takasa * 0.94), (-x, h))], kabe, hone, uv=0.85, kage=0.45))
    ko, ak = yane
    L_ = np.hypot(x, takasa)
    ex, ez, t = 0.045, 0.035, 0.03  # のき の 出、あつみ

    def kawara(P, N, e, m, e2, s=1):
        q = (P - A(at)) @ A(R)
        k = np.abs(((q[:, 1] / 0.042) % 1) - 0.5) * 2
        c = mazeiro(ko, ak, nami(N[:, 1] + 0.3 * N[:, 2] - 0.2 * N[:, 0], -0.4, 0.85))
        c = mazeiro(c, ko, nami(k, 0.72, 0.95) * (np.abs(N[:, 1]) > 0.3) * 0.45)
        return mazeiro(c, mazeiro(ak, "#ffffff", np.full(len(P), 0.35)), (1 - nami(e, 0.003, 0.014)) * 0.6)

    for s in (1, -1):
        dx, dy = s * x / L_, -takasa / L_  # 屋根の ながれる 向き
        nx, ny = s * takasa / L_, x / L_  # 屋根の 面の 向き
        q = [(-0.0 * s, h + takasa), (dx * (L_ + ex), h + takasa + dy * (L_ + ex))]
        out.append(Kesshou(f"{nm}y{na(s)}", [p(a + nx * k, b + ny * k, c) for c in (-z - ez, z + ez) for a, b in q for k in (0, t)] + [p(0, h + takasa + t / max(ny, 0.3), c) for c in (-z - ez, z + ez)], kawara, hone, uv=0.85, kage=0.3))
    if entotsu:
        ex_, eh = entotsu
        a, b = 0.032, h + takasa * (1 - abs(ex_)) - 0.02
        out.append(Kesshou(nm + "e", [p(ex_ * x + i * a, j, k * a + 0.02) for i in (-1, 1) for k in (-1, 1) for j in (b, h + takasa + eh)], lambda P, N, e, m, e2: mazeiro("#c59a63", "#f3dcb0", nami(N[:, 1] + 0.3 * N[:, 2], -0.3, 0.9)), hone, uv=0.8, kage=0.3))
    return out


AKA, AO = ("#b92c16", "#ea5236"), ("#0f4f80", "#2482b6")


def tsukuru():
    b = Kata("karada", vox=0.0155, tris=3300, uv=1.0, kage=0.6)
    # 足：うすく 広がった、ひらひらの すそ
    def suso(P):
        q = P - A(O)
        u, v, y = (q @ A(FW)) + 0.3, (q @ A(RT)) - 0.03, q[:, 1]
        th = np.arctan2(v / 0.58, u / 1.0)
        ro = np.sqrt((u / 1.0) ** 2 + (v / 0.58) ** 2) / (1 + 0.05 * np.sin(th * 6 + 0.6))
        nami_ = 0.05 * nami(ro, 0.55, 1.0) * (1 + np.sin(th * 13 + 0.8))  # ふちは なみなみ
        return smax(np.abs(y - nami_ - 0.05) * 0.8 - 0.032, (ro - 1) * 0.5, 0.03)

    b.tasu(suso, hada_iro, "karada", 0, 0.03)
    b.tasu(tama(L(-0.25, 0.1), (0.42, 0.13, 0.8), R=TATE), hada_iro, "karada", 0.1, 0.03)
    b.tasu(tama(L(0.55, 0.12), (0.43, 0.14, 0.42), R=TATE), hada_iro, "karada", 0.12, 0.03)
    b.tasu(himo([L(-0.9, 0.06), L(-1.22, 0.05, 0.05), L(-1.55, 0.045, 0.1)], [(0.3, 0.06), (0.2, 0.05), (0.05, 0.035)], 14, side=tuple(RT)), hada_iro, "karada", 0.1, 0.03)
    # どう → 首 → 頭
    b.tasu(himo([L(-0.7, 0.14), L(-0.1, 0.2), L(0.4, 0.24), L(0.62, 0.44), L(0.68, 0.72), L(0.7, 0.95)], [0.18, 0.28, 0.335, 0.325, 0.265, 0.24], 28), hada_iro, "kubi", 0.12, 0.05)
    AT = np.array(L(0.73, 1.1, -0.01))
    b.tasu(tama(tuple(AT), (0.325, 0.285, 0.31)), hada_iro, "atama", 0.12, 0.05)
    for s in (1, -1):  # むねの 横の ひれ
        q = np.array(L(0.6, 0.0)) + (s * 0.3, 0.0, 0.02)
        b.tasu(himo([tuple(q + (0, 0.42, 0.0)), tuple(q + (s * 0.07, 0.25, 0.05)), tuple(q + (s * 0.1, 0.1, 0.12))], [(0.08, 0.06), (0.12, 0.065), (0.1, 0.05)], 12, side=(0.3 * s, 0.2, 1)), hada_iro, "karada", 0.07, 0.03)
    b.nokosu(lambda P: 0.004 - P[:, 1], 0.03)
    warai(b, (AT[0], 1.04), 0.135, 0.115, c="#8a2a1a", shita="#f08a78", fukasa=0.04, sori=0.26)
    for s in (1, -1):
        maru(b, (AT[0] + s * 0.225, 1.06), (0.066, 0.05), "#f07a50", 0.62, 0.035)
    maru(b, (AT[0] + 0.03, 0.42), (0.2, 0.3), "#f8dfbc", 0.6, 0.1)  # おなかは 白っぽい
    tsuya(b, (AT[0] - 0.12, 1.29), (0.06, 0.03), 0.6, 26)
    for u, v in ((-0.75, 0.3), (-0.95, 0.12), (-0.55, 0.42), (0.1, 0.42)):  # 足の もよう
        maru(b, (0, 0), (0.045, 0.045), "#dba06c", 0.55, 0.02, o=tuple(np.array(L(u, 3, v))), d=(0, -1, 0))

    def omosa(P, soft):
        u, y = (P - A(O)) @ A(FW), P[:, 1]
        mae = nami(u, 0.12, 0.4)
        a = nami(y, 0.72, 1.0) * mae
        k = nami(y, 0.2, 0.55) * mae * (1 - a)
        o2 = nami(-u, 0.82, 1.15)
        o1 = nami(-u, 0.4, 0.8) * (1 - o2)
        return {"atama": a, "kubi": k, "o1": o1, "o2": o2, "karada": 1 - a - k - o1 - o2}

    b.omosa = omosa
    kata = [b]
    # しょっかく
    n = Kata("ant", vox=0.0125, tris=560, uv=0.9, kage=0.4)
    for s in (1, -1):
        t = "ant" + na(s)
        q = lambda x, y, z: tuple(AT + (s * x, y, z))
        n.tasu(himo([q(0.15, 0.2, 0.02), q(0.19, 0.34, 0.03), q(0.205, 0.45, 0.03)], [0.066, 0.047, 0.045], 10), hada_iro, t, 0.02, 0.01)
        n.tasu(tama(q(0.21, 0.475, 0.03), 0.076), hada_iro, t, 0.015, 0.01)
    kata.append(n)
    # から：れんがの 大きな まる＋よこの うずまき
    k = Kata("kara", vox=0.0155, tris=1900, uv=1.0, kage=0.6)
    maru_ = [tama(L(-0.3, 0.64), (0.6, 0.52, 0.7), R=TATE), tama(L(-0.3, 0.92), (0.48, 0.24, 0.55), R=TATE)]

    def kara_iro(P, N):
        q = P - A(KW)
        a = np.arctan2(q @ A(RT), q @ A(FW))
        return renga(P, N, a, P[:, 1])

    k.tasu(lambda P: smin(maru_[0](P), maru_[1](P), 0.1), kara_iro, "kara", 0, 0.01)
    for s in (1, -1):  # うずまき
        pts, rr = [], []
        for i in range(46):
            t = i / 45
            a = -2.0 + t * 2 * np.pi * 1.9
            r = 0.285 * (1 - t) ** 0.85
            pts.append(L(-0.04 + r * np.cos(a), 0.51 + r * np.sin(a), s * (0.5 + 0.14 * t)))
            rr.append(0.128 - 0.045 * t)
        f = himo(pts, rr, 90)

        def uzu_iro(P, N, f=f):
            t = f.t(P)
            z = np.abs(((t * 17) % 1) - 0.5) * 2
            c = mazeiro("#c07c40", "#e6ac6a", nami(N[:, 1] + 0.35 * N[:, 2], -0.7, 0.8))
            return mazeiro(c, "#a8642f", nami(z, 0.86, 0.98) * 0.7)

        k.tasu(f, uzu_iro, "kara", 0.02, 0.01)
    kata.append(k)
    # まち：とう 1本と、家
    tou = Kata("tou", vox=0.0125, tris=520, uv=0.95, kage=0.5)
    T0 = np.array(L(-0.3, 1.1))

    def tou_iro(P, N):
        q = P - A(T0)
        c = mazeiro("#c79a60", "#f0d6a6", nami(N[:, 1] - 0.4 * N[:, 0] + 0.3 * N[:, 2], -0.8, 0.6))
        for ax, y0 in ((2, 0.4), (0, 0.4)):  # まど
            u = q[:, 0] if ax == 2 else q[:, 2]
            c = mazeiro(c, "#7a4a24", 1 - nami(np.maximum(np.abs(u) / 0.035, np.abs(q[:, 1] - y0) / 0.055) - 1, -0.1, 0.1))
        return c

    tou.tasu(tsutsu(tuple(T0 + (0, 0.24, 0)), 0.108, 0.1, 0.56, r=0.012), tou_iro, "machi", 0, 0.004)
    tou.tasu(lambda P: smax((np.hypot(P[:, 0] - T0[0], P[:, 2] - T0[2]) - (T0[1] + 0.86 - P[:, 1]) * 0.5) * 0.89, T0[1] + 0.52 - P[:, 1], 0.012), lambda P, N: mazeiro("#b9834a", "#e9bd80", np.clip(nami(N[:, 0] * -0.6 + N[:, 2] * 0.5 + N[:, 1] * 0.5, -0.4, 0.9) - 0.25 * nami(np.abs((((P[:, 1]) / 0.062) % 1) - 0.5) * 2, 0.75, 0.97), 0, 1)), "machi", 0, 0.004)
    kata.append(tou)
    # (前後 u, 高さ, 左右 v, 向き(度・0＝頭の ほう), はば, 高さ, おく行き, 屋根の 色, えんとつ, まど)
    IE = (
        (-0.02, 1.0, 0.13, 10, 0.27, 0.27, 0.24, AKA, None, 2),
        (-0.12, 0.98, -0.27, -20, 0.25, 0.23, 0.22, AKA, (0.45, 0.07), 2),
        (-0.34, 1.0, 0.27, 75, 0.27, 0.25, 0.24, AKA, (-0.4, 0.07), 2),
        (-0.42, 0.98, -0.29, -80, 0.26, 0.26, 0.24, AO, (0.4, 0.07), 2),
        (-0.62, 0.97, 0.05, 175, 0.28, 0.27, 0.24, AKA, (0.4, 0.07), 2),
        (0.2, 0.78, 0.2, 32, 0.24, 0.2, 0.22, AKA, (0.4, 0.06), 2),
        (0.02, 0.8, 0.42, 62, 0.23, 0.2, 0.2, AO, (-0.4, 0.06), 1),
        (-0.3, 0.76, 0.5, 85, 0.25, 0.22, 0.22, AKA, None, 2),
        (-0.62, 0.74, 0.41, 125, 0.24, 0.21, 0.21, AO, (0.4, 0.06), 1),
        (-0.84, 0.72, 0.08, 178, 0.25, 0.21, 0.21, AO, None, 1),
        (-0.7, 0.75, -0.36, -140, 0.25, 0.22, 0.22, AKA, (0.4, 0.06), 2),
        (-0.28, 0.76, -0.52, -88, 0.26, 0.22, 0.22, AKA, None, 2),
        (0.08, 0.77, -0.38, -48, 0.23, 0.2, 0.2, AO, (0.4, 0.06), 1),
        (0.36, 0.56, 0.42, 42, 0.2, 0.17, 0.17, AO, (0.4, 0.06), 1),
        (-0.1, 0.2, 0.7, 88, 0.2, 0.16, 0.17, AO, None, 1),
        (-0.68, 0.42, 0.56, 112, 0.21, 0.17, 0.18, AKA, None, 1),
        (-0.66, 0.42, -0.58, -112, 0.21, 0.17, 0.18, AO, None, 1),
        (0.36, 0.55, -0.42, -42, 0.2, 0.17, 0.17, AKA, (0.4, 0.06), 1),
    )
    for i, (u, y, v, m, w, h, d, ya, en, ma) in enumerate(IE):
        k_ = 1.1 if y > 0.6 else 1.0
        kata += ie(f"ie{i}", L((u + 0.27) * k_ - 0.3, y, v * k_), np.degrees(KAKU) + m, w * k_, h * k_, d * k_, ya, "machi", takasa=w * k_ * 0.46, entotsu=en, mado=ma)
    kata += lr(lambda s: medama("me" + na(s), b, (AT[0] + s * 0.15, 1.18), (0.047, 0.058), (s * 0.25, 0.05, 1), iro="#2a1c12", hikari="#5a3a22", hitomi="#17100b", fuchi="#17100b", tris=170, kuro=0.62, deru=0.5, teri=0.3, hosi=0.5))
    hone = {
        "ne": (None, (0, 0, 0)),
        "karada": ("ne", L(0.0, 0.1)),
        "kubi": ("karada", L(0.5, 0.3)),
        "atama": ("kubi", tuple(AT + (0, -0.2, -0.02))),
        "antR": ("atama", tuple(AT + (0.155, 0.22, 0.02))),
        "antL": ("atama", tuple(AT + (-0.155, 0.22, 0.02))),
        "meR": ("atama", tuple(kata[-2].at)),
        "meL": ("atama", tuple(kata[-1].at)),
        "kara": ("karada", L(-0.27, 0.2)),
        "machi": ("kara", L(-0.27, 0.9)),
        "o1": ("karada", L(-0.5, 0.08)),
        "o2": ("o1", L(-0.9, 0.06)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.05}

