# 3年・理科 ホタランプ：まるまるした ほたる。おなかの まめでんきゅうが 光る
import numpy as np
from bui import lr, maru, mazeiro, na, nami, sen, tsuya
from nendo import A, Kata, himo, ita, nagare, smin, tama
from t1_donguri import me

CHA0, CHA1, CHA2 = "#6f4316", "#a66f30", "#cc9650"  # 茶色
KURI0, KURI1 = "#c39357", "#e8c78f"  # クリーム色


def cha(P, N):
    return mazeiro(mazeiro(CHA0, CHA1, nami(N[:, 1] + 0.3 * N[:, 2], -0.9, 0.2)), CHA2, nami(N[:, 1] * 0.8 + N[:, 2] * 0.3, 0.45, 1.05) * 0.65)


def kuri(P, N):
    return mazeiro(KURI0, KURI1, nami(N[:, 1] + 0.4 * N[:, 2], -0.8, 0.5))


def tsukuru():
    b = Kata("karada", vox=0.0155, tris=3350, uv=1.0, kage=0.6)

    def sima(P, N):  # しまもよう：上から 茶・クリーム・茶・クリーム・茶
        y = P[:, 1] + 0.05 * P[:, 2]
        c, k = cha(P, N), kuri(P, N)
        t = (nami(y, 0.15, 0.17) * (1 - nami(y, 0.37, 0.39))) + (nami(y, 0.66, 0.68) * (1 - nami(y, 0.85, 0.87)))
        mune = nami(P[:, 2], 0.4, 0.5) * nami(y, 0.6, 0.66)  # むねは 茶色
        o = c * (1 - (t * (1 - mune))[:, None]) + k * (t * (1 - mune))[:, None]
        for h in (0.16, 0.38, 0.67, 0.86):  # しまの さかい目
            o = mazeiro(o, "#6a3d12", np.exp(-(((y - h) / 0.014) ** 2)) * 0.6 * (1 - mune))
        return o

    dou_ = [tama((0, 0.63, -0.02), (0.725, 0.56, 0.665)), tama((0, 0.41, -0.02), (0.7, 0.385, 0.65))]  # 下ぶくれ
    dou = lambda P: smin(dou_[0](P), dou_[1](P), 0.1)
    dou.han = ((0, 0.58, -0.02), 0.95)
    b.tasu(dou, sima, "karada")
    b.tasu(himo([(0, 0.3, -0.5), (0, 0.2, -0.63), (0, 0.2, -0.69)], [0.13, 0.075, 0.04], 8), cha, "karada", 0.08, 0.03)  # しっぽの 先
    onaka = tama((0, 0.46, 0.325), (0.53, 0.39, 0.44))
    hikari = lambda P, N: mazeiro(mazeiro("#f3d95c", "#f6eda6", nami(P[:, 1], 0.12, 0.42)), "#fdf9d6", nami(P[:, 1], 0.4, 0.68) * 0.75)
    b.tasu(onaka, hikari, "onaka", 0.012, 0.006)
    b.nuru(lambda P: np.maximum(np.maximum(np.abs(onaka(P)), np.abs(dou(P))) - 0.016, 0.1 - P[:, 2]), "#e8942a", 0.012, 0.85)  # まわりは だいだいに 光る
    # 頭：茶色の ずきんと、クリーム色の 顔
    zu = [tama((0, 1.24, 0.0), (0.595, 0.445, 0.52)), tama((0, 1.12, 0.3), (0.45, 0.25, 0.26))]
    b.tasu(zu[0], cha, "atama", 0.03, 0.02)
    b.tasu(zu[1], cha, "atama", 0.1, 0.03)

    def kao(P):  # 顔の 形：おでこは ハートの ように 2つの 山
        x, y = np.abs(P[:, 0]), P[:, 1]
        yama = np.sqrt(((x - 0.19) / 0.32) ** 2 + ((y - 1.27) / 0.285) ** 2) - 1
        hoho = np.sqrt((x / 0.555) ** 2 + ((y - 1.13) / 0.235) ** 2) - 1
        return np.maximum(np.maximum(np.minimum(yama, hoho) * 0.26, 0.1 - P[:, 2]), np.maximum(np.minimum(zu[0](P), zu[1](P)) - 0.035, 0.022 - dou(P)))

    b.nuru(lambda P: kao(P) - 0.016, "#7a4a1a", 0.012)
    b.nuru(kao, lambda P, N: mazeiro(mazeiro("#c0843e", "#e2ac62", nami(N[:, 1] + 0.8 * N[:, 2], 0.0, 1.0)), "#f4dcb6", np.exp(-(((P[:, 0] / 0.26) ** 2 + ((P[:, 1] - 1.42) / 0.13) ** 2))) * 0.8), 0.01)
    b.tasu(tama((0, 1.18, 0.535), (0.075, 0.05, 0.045)), "#eab873", "atama", 0.05, 0.03)  # 口もとの ふくらみ
    for s in (1, -1):
        maru(b, (s * 0.4, 1.105), (0.11, 0.082), "#f0623e", 0.68, 0.07)
    sen(b, [(-0.1, 1.15), (-0.06, 1.12), (0, 1.11), (0.06, 1.12), (0.1, 1.15)], [0.007, 0.011, 0.012, 0.011, 0.007], "#6b3410")
    # うで：おなかの 上に のせる。別の 形に する（手を はなした とき、おなかと くっついて のびない）
    u = Kata("ude", vox=0.0125, tris=800, uv=0.95, kage=0.6)
    u.utsusu = False
    for s in (1, -1):
        t = "te" + na(s)
        u.tasu(himo([(s * 0.41, 0.92, 0.36), (s * 0.44, 0.83, 0.5), (s * 0.37, 0.755, 0.6), (s * 0.285, 0.73, 0.65)], [0.098, 0.106, 0.1, 0.086], 16), cha, t, 0, 0.01)
        for dy in (-0.04, 0.0, 0.04):  # ゆび
            u.nuru(himo([(s * 0.212, 0.73 + dy, 0.72), (s * 0.256, 0.74 + dy, 0.732)], [0.006] * 2, 4), "#5d3510", 0.006, 0.7)
    for x, y, r, ro, a in ((-0.3, 1.55, (0.14, 0.06), 28, 0.45), (0.3, 1.52, (0.09, 0.05), -26, 0.35)):
        maru(b, (x, y), r, "#f3d3a0", a, 0.05, ro=ro)
    maru(b, (0, 0), (0.2, 0.12), "#e8bd80", 0.4, 0.08, o=(0.1, 1.45, -3), d=(0, 0, 1))
    tsuya(b, (-0.22, 0.5), (0.085, 0.045), 0.7, 28)
    kata = [b, u]
    # しょっかく
    k = Kata("ant", vox=0.0125, tris=760, uv=0.9, kage=0.4)
    for s in (1, -1):
        t = "ant" + na(s)
        k.tasu(himo([(s * 0.17, 1.6, 0.05), (s * 0.23, 1.75, 0.06), (s * 0.3, 1.9, 0.06)], [0.062, 0.047, 0.045], 10), cha, t, 0.02, 0.01)
        k.tasu(tama((s * 0.31, 1.925, 0.06), 0.09), cha, t, 0.015, 0.01)
    kata.append(k)
    # 羽：上の 大きい 羽と、下の 小さい 羽
    U = [(0.0, -0.05), (0.14, -0.13), (0.32, -0.16), (0.5, -0.1), (0.62, 0.06), (0.65, 0.25), (0.57, 0.41), (0.42, 0.46), (0.25, 0.38), (0.1, 0.2), (0.0, 0.06)]
    D = [(0.0, 0.05), (0.12, 0.06), (0.25, 0.02), (0.34, -0.08), (0.33, -0.2), (0.22, -0.27), (0.1, -0.22), (0.02, -0.08)]
    for s in (1, -1):
        for nm, pts, at, ro, sz, bend, suji in (
            ("hane", U, (0.36, 1.0, -0.42), 20, 1.12, 0.1, (((0.05, 0.02), (0.3, 0.06), (0.55, 0.13)), ((0.08, 0.04), (0.28, 0.2), (0.46, 0.36)), ((0.18, 0.0), (0.34, -0.05), (0.48, -0.02)))),
            ("sita", D, (0.5, 0.88, -0.38), 22, 1.08, 0.05, (((0.04, 0.0), (0.16, -0.06), (0.27, -0.14)),)),
        ):
            n = nm + na(s)
            # 羽の 面：x＝外へ、y＝上へ。少し うしろへ ながす
            a = np.radians(ro)
            X = np.array([s * np.cos(a), 0.0, -np.sin(a)])
            Z = np.array([s * np.sin(a) * s, 0.0, np.cos(a)]) if s > 0 else np.array([-np.sin(a), 0.0, np.cos(a)])
            R = np.stack([X, np.array([0, 1.0, 0]), Z], 1)
            w = Kata(n, vox=0.0125, tris=620 if nm == "hane" else 320, uv=0.95, kage=0.35)
            p2 = np.asarray(nagare(np.array(pts), 44, True), np.float32) * sz
            w.tasu(ita(p2, (s * at[0], at[1], at[2]), R=R, t=0.085, r=0.038, bend=lambda x, y, k_=bend: k_ * np.sin(np.clip(x / 0.6, 0, 1.1) * 2.6)), lambda P, N: mazeiro("#c0a87a", "#ebdcba", nami(N[:, 1] * 0.5 + np.abs(N[:, 2]), 0.2, 1.1)), n, 0, 0.01)
            O = np.array([s * at[0], at[1], at[2]])
            for q in suji:  # 羽の すじ：表と うら
                for z in (0.045, -0.045):
                    w.nuru(himo([O + R @ np.array([x * sz, y * sz, bend * np.sin(min(x * sz / 0.6, 1.1) * 2.6) + z]) for x, y in q], [0.012, 0.011, 0.005], 14), "#a08355", 0.01, 0.75)
            kata.append(w)
    # 足
    a = Kata("ashi", vox=0.0125, tris=760, uv=0.95, kage=0.7)
    dai = lambda P, N: mazeiro("#a8641c", "#e7a04a", nami(N[:, 1] + 0.3 * N[:, 2], -0.4, 0.8))
    for s in (1, -1):
        h = "ashi" + na(s)
        a.tasu(tama((s * 0.36, 0.085, 0.36), (0.18, 0.095, 0.21), (0, s * 12, 0)), dai, h, 0.02, 0.01)
        a.tasu(himo([(s * 0.35, 0.24, 0.22), (s * 0.36, 0.11, 0.3)], [0.12, 0.11], 5), dai, h, 0.05, 0.02)
        for dx in (-0.055, 0.02, 0.09):
            a.nuru(himo([(s * 0.38 + dx, 0.1, 0.585), (s * 0.38 + dx, 0.155, 0.5)], [0.008] * 2, 5), "#8a4611", 0.008, 0.75)
    a.nokosu(lambda P: 0.004 - P[:, 1], 0.02)
    kata.append(a)
    kata += lr(lambda s: me(s, b, (0.262, 1.3), (0.115, 0.12), (0.33, 0.05), "#0c0806", "#1a120d", "#4a3526", 0.22))
    hone = {
        "ne": (None, (0, 0, 0)),
        "karada": ("ne", (0, 0.2, 0)),
        "onaka": ("karada", (0, 0.44, 0.25)),
        "atama": ("karada", (0, 0.95, 0.02)),
        "antR": ("atama", (0.17, 1.62, 0.05)),
        "antL": ("atama", (-0.17, 1.62, 0.05)),
        "meR": ("atama", tuple(kata[-2].at)),
        "meL": ("atama", tuple(kata[-1].at)),
        "teR": ("karada", (0.41, 0.92, 0.34)),
        "teL": ("karada", (-0.41, 0.92, 0.34)),
        "ashiR": ("ne", (0.35, 0.24, 0.24)),
        "ashiL": ("ne", (-0.35, 0.24, 0.24)),
    }
    for s in (1, -1):
        hone["hane" + na(s)] = ("karada", (s * 0.36, 1.0, -0.42))
        hone["sita" + na(s)] = ("karada", (s * 0.5, 0.88, -0.38))
    return {"kata": kata, "hone": hone, "soft": 0.04}
