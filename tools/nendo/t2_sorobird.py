# 2年・算数 ソロバード：まんまるの 青い 鳥。首かざりは そろばんの 玉
import numpy as np
from bui import gizagiza, lr, maru, medama, mazeiro, na, nami, noseru, sen, tate, tsuya
from nendo import A, Kata, awase, himo, mazeru, muki, rgb, smax, tama

B0, B1, HA, KOI = "#3f97de", "#6cc0f3", "#3d93dc", "#2a6fb8"


def soroban(at, d, R, H, r=0.026):  # そろばんの 玉：上と 下が とがった ひし形を 回した 形
    M = muki(d)
    at = A(at)
    L = np.hypot(R, H)

    def f(P):
        q = (P - at) @ M
        rr = np.sqrt(q[:, 0] ** 2 + q[:, 1] ** 2)
        z = np.sqrt(q[:, 2] ** 2 + (0.5 * H) ** 2) - 0.28 * H  # まん中の かどを 丸く
        e = (rr * H + z * R - R * H) / L
        return smax(e, z - H * 0.62, 0.05) - r

    f.han = (at, float(max(R, H) + r + 0.02))
    return f, M


def tsukuru():
    ao = tate(0.25, 1.5, B0, B1)
    b = Kata("karada", vox=0.0145, tris=2350, ke=0.012)
    dou, atama = tama((0, 0.72, -0.02), (0.68, 0.61, 0.66)), tama((0, 1.09, 0.05), (0.52, 0.49, 0.51))
    b.tasu(dou, ao, "karada", 0.1, 0.06)
    b.tasu(atama, ao, "atama", 0.34, 0.1)
    # おなか：明るい 水色。上の ふちは 羽の ぎざぎざ
    b.nuru(lambda P: smax(tama((0, 0.5, 0.4), (0.55, 0.52, 0.42))(P) + gizagiza(P, 0.05, 20), P[:, 1] - 0.95 + 0.5 * P[:, 0] ** 2 - 0.02 * np.sin(P[:, 0] * 40), 0.02), tate(0.15, 0.95, "#74bdf0", "#a9dcf9"), 0.034)
    # かんむりの 羽
    for p, r in (([(-0.02, 1.5, 0.02), (0.0, 1.68, 0.03), (0.1, 1.86, -0.02), (0.27, 1.95, -0.1)], [(0.07, 0.06), (0.135, 0.075), (0.135, 0.07), (0.035, 0.03)]),
                 ([(0.07, 1.5, -0.02), (0.2, 1.6, -0.05), (0.36, 1.7, -0.09)], [(0.055, 0.05), (0.088, 0.055), (0.026, 0.024)]),
                 ([(-0.05, 1.5, -0.08), (-0.06, 1.66, -0.17), (0.02, 1.78, -0.28)], [(0.055, 0.05), (0.095, 0.06), (0.028, 0.025)])):
        b.tasu(himo(p, r, 14, side=(1, -0.25, 0.1)), tate(1.5, 1.95, B1, "#4fa6e8"), "tosaka", 0.035, 0.03)
    for p in ([(0.0, 1.6), (0.05, 1.74), (0.15, 1.87)], [(0.13, 1.55), (0.22, 1.62), (0.29, 1.67)]):  # 羽の すじ
        sen(b, p, [0.006, 0.009, 0.004], "#2f7cc4", 0.7)
    # しっぽの 羽
    for x, ln, w in ((0, 0.52, 0.13), (0.13, 0.42, 0.11), (-0.13, 0.42, 0.11)):
        b.tasu(himo([(x * 0.5, 0.55, -0.5), (x, 0.68, -0.5 - ln * 0.55), (x * 1.5, 0.9, -0.5 - ln)], [(w * 0.8, 0.08), (w, 0.06), (w * 0.5, 0.03)], 14, side=(1, 0, 0)), lambda P, N: mazeiro("#4b9fe2", KOI, nami(-P[:, 2], 0.62, 0.98)), "o", 0.06, 0.03)
    tsuya(b, (-0.12, 1.46), (0.075, 0.045), 0.75, 25)
    tsuya(b, (0.0, 1.43), (0.025, 0.018), 0.7, 25)
    lr(lambda s: maru(b, (s * 0.33, 1.03), (0.07, 0.045), "#ff9fb0", 0.4, 0.03))
    kata = [b]
    # つばさ：よこに たたむ。うしろの 下へ 羽が のびる
    for s in (1, -1):
        w = Kata("hane" + na(s), vox=0.013, tris=560, ke=0.01)
        h = "hane" + na(s)
        w.tasu(tama((s * 0.65, 0.73, 0.0), (0.11, 0.24, 0.28), (0, s * 10, s * 10)), tate(0.6, 1.15, HA, "#55abe9"), h, 0.05, 0.03)
        for y0, z0, y1, z1, r in ((0.74, -0.08, 0.6, -0.55, 0.14), (0.66, -0.02, 0.46, -0.42, 0.14), (0.62, 0.06, 0.4, -0.25, 0.12)):
            w.tasu(himo([(s * 0.66, y0, z0), (s * 0.74, (y0 + y1) / 2, (z0 + z1) / 2), (s * 0.68, y1, z1)], [(r, 0.07), (r, 0.055), (r * 0.42, 0.028)], 14, side=(0, 1, -0.6)), lambda P, N: mazeiro(HA, KOI, nami(-P[:, 2], 0.05, 0.5)), h, 0.03, 0.015)
        for y, z in ((0.87, 0.05), (0.77, 0.12), (0.78, -0.1)):  # 羽の しるし
            q = [w.hada((s * 3, y + dy, z + dz), (-s, 0, 0), 6)[0] for dy, dz in ((0.03, 0.09), (-0.05, 0.05), (-0.06, -0.03), (0.0, -0.08))]
            w.nuru(himo(q, [0.006, 0.01, 0.01, 0.005], 12), "#2f7cc4", 0.008, 0.8)
        kata.append(w)
    # くちばし
    k = Kata("kuchi", vox=0.0085, tris=260, uv=1.2, kage=0.3)
    z = b.hada((0, 1.11, 3), (0, 0, -1), 6)[0][2]
    k.tasu(himo([(0, 1.135, z - 0.05), (0, 1.13, z + 0.06), (0, 1.095, z + 0.15)], [(0.105, 0.06), (0.078, 0.05), (0.014, 0.014)], 12), tate(1.06, 1.18, "#5c6b7e", "#8b9bb0"), "atama", 0.01, 0.004)
    k.tasu(himo([(0, 1.07, z - 0.04), (0, 1.055, z + 0.04), (0, 1.055, z + 0.095)], [(0.08, 0.035), (0.055, 0.03), (0.015, 0.014)], 10), "#55637a", "atama", 0.004, 0.004)
    kata.append(k)
    # 首かざり：ひもに 通した そろばんの 玉
    zen = awase(dou, atama, k=0.34)
    n = Kata("kazari", vox=0.0105, tris=1900, uv=0.95, kage=0.55)
    ag = np.radians([0, 17, -17, 33, -33, 48, -48, 62, -62, 75, -75, 148, -148])
    michi = lambda a: (np.sin(a) * 0.62, 0.81 + 0.31 * (1 - np.cos(min(abs(a), np.pi * 0.6))), np.cos(a) * 0.62)
    p, m = noseru(zen, [michi(a) for a in np.linspace(-np.pi, np.pi, 40, endpoint=False)], 0.035)
    n.tasu(himo(np.concatenate([p, p[:1]]), [0.016] * 41, 80), "#b98a4a", "kazari", 0, 0.003)
    for a in ag:
        R = 0.112 - 0.042 * min(1, abs(a) / 1.3)
        q, m = noseru(zen, [michi(a)], R * 0.42)
        q2, _ = noseru(zen, [michi(a + 0.05)], R * 0.42)
        f, M = soroban(q[0], q2[0] - q[0], R, R * 0.78)

        def ki(P, N, c=q[0], M=M, R=R):
            v = (P - A(c)) @ M
            rr = np.sqrt(v[:, 0] ** 2 + v[:, 1] ** 2) / R
            t = N[:, 1] * 0.7 + N[:, 2] * 0.35 - N[:, 0] * 0.2
            c_ = mazeiro("#6f3a20", "#c07c48", nami(t, -0.4, 0.8))
            c_ = mazeiro(c_, "#f3c08c", nami(t, 0.74, 0.86) * 0.75)
            return mazeiro(c_, "#4a2412", 1 - nami(rr, 0.2, 0.3))

        n.tasu(f, ki, "kazari", 0, 0.003)
    kata.append(n)
    # 足
    a = Kata("ashi", vox=0.0105, tris=560, kage=0.8)
    for s in (1, -1):
        h, x = "ashi" + na(s), s * 0.24
        a.tasu(himo([(x, 0.22, 0.03), (x, 0.08, 0.06)], [0.05, 0.05], 5), "#737f92", h, 0.02)
        for dx, dz in ((-0.1, 0.15), (0.0, 0.19), (0.1, 0.15), (0.0, -0.09)):
            a.tasu(himo([(x, 0.07, 0.06), (x + dx * 0.75, 0.065, 0.06 + dz * 0.7), (x + dx, 0.035, 0.06 + dz)], [0.045, 0.042, 0.024], 8), "#828fa3", h, 0.02)
    kata.append(a)
    kata += lr(lambda s: medama("me" + na(s), b, (s * 0.225, 1.2), (0.118, 0.135), (s * 0.42, 0.05, 1), iro="#174f80", hikari="#4f9fd2", hitomi="#0b1f33", fuchi="#1c4d79", shiro="#ffffff", tris=230, kuro=0.5))
    hone = {
        "ne": (None, (0, 0, 0)),
        "karada": ("ne", (0, 0.5, 0)),
        "atama": ("karada", (0, 0.98, 0)),
        "tosaka": ("atama", (0, 1.52, -0.02)),
        "meR": ("atama", tuple(kata[-2].at)),
        "meL": ("atama", tuple(kata[-1].at)),
        "haneR": ("karada", (0.6, 0.98, 0.06)),
        "haneL": ("karada", (-0.6, 0.98, 0.06)),
        "kazari": ("karada", (0, 1.05, 0)),
        "o": ("karada", (0, 0.55, -0.5)),
        "ashiR": ("ne", (0.24, 0.22, 0.03)),
        "ashiL": ("ne", (-0.24, 0.22, 0.03)),
    }
    return {"kata": kata, "hone": hone, "soft": 0.08}
