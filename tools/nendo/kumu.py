# 立体を 組み立てて glb に する。 使い方: python kumu.py <名前,…|nakama|teki|nushi|shujinkou|all> [--shita] [--out 場所]
#   --shita … 下がき（あらい 網目・絵 512。速い）
import argparse
import importlib
import io
import json
import os
import struct
import subprocess
import sys
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor

import cv2
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from nendo import A, F  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(HERE))


def muki(v, f, nv, deg):  # 角ごとの 向き。なめらかな 所は 式の 向き、とがった 所は 面の 向きで 角を 立てる
    e = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]])
    fn = e / np.maximum(np.linalg.norm(e, axis=1, keepdims=True), 1e-12)
    c = np.cos(np.radians(deg))  # 三角ごと
    lo = np.ones(len(v))
    for k in range(3):
        np.minimum.at(lo, f[:, k], (fn * nv[f[:, k]]).sum(1))
    out = nv[f].copy()
    hard = np.where((lo[f] < c[:, None]).any(1))[0]
    ring = {}
    for i in range(len(f)):
        for x in f[i]:
            ring.setdefault(int(x), []).append(i)
    for i in hard:
        for k in range(3):
            x = int(f[i, k])
            if lo[x] >= c[i]:
                continue
            r = ring[x]
            g = [j for j in r if fn[j] @ fn[i] > c[i]]
            m = e[g].sum(0)
            out[i, k] = m / max(np.linalg.norm(m), 1e-12)
    return out


def nurie(uv, S, kasanari=None):  # 絵の 点 → どの 三角の どこか。kasanari＝2つの 三角が 重なって いる 所を ひろう 入れもの
    tri = np.full((S, S), -1, np.int32)
    naka = np.zeros((S, S), bool)
    bar = np.zeros((S, S, 3), F)
    q = uv * S
    for i, (a, b, c) in enumerate(q):
        d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
        if abs(d) < 1e-9:
            continue
        x0, y0 = np.floor(np.minimum(np.minimum(a, b), c) - 1).astype(int).clip(0, S - 1)
        x1, y1 = np.ceil(np.maximum(np.maximum(a, b), c) + 1).astype(int).clip(1, S)
        x, y = np.meshgrid(np.arange(x0, x1) + 0.5, np.arange(y0, y1) + 0.5)
        w0 = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (y - c[1])) / d
        w1 = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (y - c[1])) / d
        w2 = 1 - w0 - w1
        m = np.minimum(np.minimum(w0, w1), w2)
        cut = bar[y0:y1, x0:x1]
        old = tri[y0:y1, x0:x1]
        if kasanari is not None:
            n = naka[y0:y1, x0:x1]
            on = m > 1e-3
            if (on & n).any():
                kasanari += [(i, int(j)) for j in old[on & n]]
            n |= on
        ok = (m >= -1e-4) | ((m > -0.06) & (old < 0))
        old[ok] = i
        cut[ok] = np.stack([w0, w1, w2], -1)[ok].clip(0, 1)
    return tri, bar / np.maximum(bar.sum(-1, keepdims=True), 1e-9)


def kage_no_moto(katas, h=0.03):  # くぼみの 暗さを 出す ための、ぜんぶ 合わせた 距離
    katas = [k for k in katas if getattr(k, "utsusu", True)]
    lo, hi = A((-2.4, -0.45, -2.4)), A((2.4, 3.3, 2.4))
    n = np.ceil((hi - lo) / h).astype(int)
    step = 4
    nc = n // step + 2
    g = np.stack(np.meshgrid(*[np.arange(m) for m in nc], indexing="ij"), -1).reshape(-1, 3)
    d = np.min([k.dist((lo + g * h * step).astype(F)) for k in katas], 0).reshape(nc)
    vol = ndi.zoom(d, step, order=1, grid_mode=False)[: n[0], : n[1], : n[2]]
    n = np.array(vol.shape)
    near = np.argwhere(np.abs(ndi.zoom(d, np.array(vol.shape) / np.array(d.shape), order=1)) < 0.42)
    # zoom は はしを 合わせる ので、近くは じかに 計算しなおす
    P = (lo + near * h).astype(F)
    vol[near[:, 0], near[:, 1], near[:, 2]] = np.min([k.dist(P) for k in katas], 0)
    return lambda P: ndi.map_coordinates(vol, ((P - lo) / h).T, order=1, mode="nearest")


def kurasa(field, P, N):  # 0＝ひらけた 所、1＝おく深い くぼみ
    o = 0
    for h, w in ((0.05, 0.3), (0.11, 0.3), (0.2, 0.25), (0.34, 0.15)):
        o = o + w * np.clip((h - field(P + N * h)) / h, 0, 1)
    # 足もとは 地面で 暗く なる
    return np.clip(o + 0.35 * np.clip(1 - P[:, 1] / 0.12, 0, 1) * (N[:, 1] < 0.2), 0, 1)


def yaku(katas, low, S, field):  # 色を 絵に 焼く
    v, f, uv, kata = low["v"], low["f"], low["uv"], low["kata"]
    tri, bar = nurie(uv, S)
    img = np.zeros((S, S, 3), F)
    on = tri >= 0

    def nuru(k, t, b):
        P = (v[f[t]] * b[..., None]).sum(1).astype(F)
        P = k.tsuku(P, 1)
        N, _ = k.grad(P)
        c = k.color(P, N)
        o = kurasa(field, P, N)[:, None] * k.kage
        c = c ** (1 + 0.75 * o) * (1 - 0.2 * o)  # 影の 所は 色が こく なる（絵の具の 影）
        c = c * (1 + 0.05 * N[:, 1:2])
        for g in k.post:
            c = g(P, N, c)
        return np.clip(c, 0, 1)

    with ThreadPoolExecutor(4) as te:  # 点を 小分けに して、4つ いっぺんに 計算する
        for i, k in enumerate(katas):
            m = on & (kata[np.maximum(tri, 0)] == i)
            if m.any():
                t, b = tri[m], bar[m]
                n = max(1, len(t) // 40000)
                img[m] = np.concatenate(list(te.map(nuru, [k] * n, np.array_split(t, n), np.array_split(b, n))))
    ix = ndi.distance_transform_edt(~on, return_distances=False, return_indices=True)
    return img[ix[0], ix[1]], on.mean()


def ookiku(v, W, names, bones, ook):
    """骨ごとの 大きさ：その 骨の 場所を まん中に、先の 骨も まとめて 大きく（小さく）する。色を 焼いた あとなので、絵は そのまま"""
    bones = {n: (p, np.asarray(x, float).copy()) for n, (p, x) in bones.items()}
    W = W / np.maximum(W.sum(1, keepdims=True), 1e-9)
    for b, s in ook.items():
        ko = {b}
        for _ in names:
            ko |= {n for n in names if bones[n][0] in ko}
        J = bones[b][1].copy()
        v = J + (v - J) * (1 + (s - 1) * W[:, [names.index(n) for n in ko]].sum(1))[:, None]
        for n in ko:
            bones[n] = (bones[n][0], J + (bones[n][1] - J) * s)
    return v, bones


def glb(path, low, katas, bones, soft, img, q, ook=None, takasa=None):
    v, f, uv, kata = low["v"], low["f"], low["uv"], low["kata"]
    names = list(bones)
    nv = np.zeros_like(v)
    W = np.zeros((len(v), len(names)), F)
    for i, k in enumerate(katas):
        ids = np.unique(f[kata == i])
        nv[ids] = k.grad(v[ids])[0]
        for b, w in k.omosa(v[ids], soft).items():
            W[ids, names.index(b)] += w
    nn = muki(v, f, nv, np.array([k.deg for k in katas], float)[kata])
    keep = np.argsort(-W, 1)[:, :4]
    w4 = np.take_along_axis(W, keep, 1)
    w4[w4 < 0.02] = 0
    w4 /= w4.sum(1, keepdims=True)
    w8 = np.floor(w4 * 255 + 0.5).astype(int)
    w8[:, 0] += 255 - w8.sum(1)
    keep[w8 == 0] = 0
    if ook:
        v, bones = ookiku(v, W, names, bones, ook)
    lo, hi = v.min(0), v.max(0)
    sc = (hi - lo).max()
    p16 = np.round((v - lo) / sc * 65535).astype(np.uint16)
    c = f.ravel()
    n8 = np.round(nn.reshape(-1, 3) * 127).astype(np.int8)
    u16 = np.round(uv.reshape(-1, 2).clip(0, 1) * 65535).astype(np.uint16)
    row = np.concatenate([c[:, None], u16.astype(np.int64), n8.astype(np.int64)], 1)
    _, first, inv = np.unique(row, axis=0, return_index=True, return_inverse=True)
    od = np.argsort(first)
    rank = np.empty_like(od)
    rank[od] = np.arange(len(od))
    at = first[od]
    idx = rank[inv.ravel()].astype(np.uint16)
    assert len(at) < 65536
    pad = lambda a, m: np.concatenate([a, np.zeros((len(a), m), a.dtype)], 1)
    b = io.BytesIO()
    Image.fromarray((img * 255 + 0.5).astype(np.uint8)).save(b, "WEBP", quality=q, method=6)
    blobs = [pad(p16[c[at]], 1), pad(n8[at], 1), u16[at], keep[c[at]].astype(np.uint8), w8[c[at]].astype(np.uint8), idx]
    buf, views = bytearray(), []
    for i, x in enumerate(blobs + [b.getvalue()]):
        d = x if isinstance(x, bytes) else x.tobytes()
        while len(buf) % 4:
            buf.append(0)
        vw = {"buffer": 0, "byteOffset": len(buf), "byteLength": len(d)}
        if i < 5:
            vw.update(byteStride=[8, 4, 4, 4, 4][i], target=34962)
        elif i == 5:
            vw.update(target=34963)
        views.append(vw)
        buf += d
    while len(buf) % 4:
        buf.append(0)
    # 骨：回転なしで 置く（動かす 側は、回す だけで よい）。点の ちぢめ（16bit）は 骨の 行列で もどす
    ibm = bytearray()
    nodes = [{"mesh": 0, "skin": 0, "name": "katachi"}]
    for nm in names:
        par, pos = bones[nm]
        pp = np.asarray(bones[par][1] if par else (0, 0, 0), float)
        nodes.append({"name": nm, "translation": [round(float(x), 5) for x in np.asarray(pos, float) - pp]})
        M = np.diag([sc, sc, sc, 1.0])
        M[:3, 3] = lo - np.asarray(pos, float)
        ibm += M.T.astype("<f4").tobytes()
    for nm in names:
        kids = [names.index(x) + 1 for x in names if bones[x][0] == nm]
        if kids:
            nodes[names.index(nm) + 1]["children"] = kids
    views.append({"buffer": 0, "byteOffset": len(buf), "byteLength": len(ibm)})
    buf += ibm
    cnt = len(at)
    qv = p16[c[at]]
    j = {
        "asset": {"version": "2.0", "generator": "yume-yama nendo", **({"extras": {"takasa": takasa}} if takasa else {})},
        "extensionsUsed": ["KHR_mesh_quantization", "EXT_texture_webp"],
        "extensionsRequired": ["KHR_mesh_quantization", "EXT_texture_webp"],
        "scene": 0,
        "scenes": [{"nodes": [0] + [names.index(x) + 1 for x in names if bones[x][0] is None]}],
        "nodes": nodes,
        "skins": [{"joints": list(range(1, len(names) + 1)), "inverseBindMatrices": 6}],
        "meshes": [{"primitives": [{"attributes": {"POSITION": 0, "NORMAL": 1, "TEXCOORD_0": 2, "JOINTS_0": 3, "WEIGHTS_0": 4}, "indices": 5, "material": 0}]}],
        "materials": [{"pbrMetallicRoughness": {"baseColorTexture": {"index": 0}, "metallicFactor": 0, "roughnessFactor": 0.62}}],
        "textures": [{"sampler": 0, "extensions": {"EXT_texture_webp": {"source": 0}}}],
        "samplers": [{"magFilter": 9729, "minFilter": 9987, "wrapS": 33071, "wrapT": 33071}],
        "images": [{"bufferView": 6, "mimeType": "image/webp"}],
        "accessors": [
            {"bufferView": 0, "componentType": 5123, "normalized": True, "count": cnt, "type": "VEC3", "min": [int(x) for x in qv.min(0)], "max": [int(x) for x in qv.max(0)]},
            {"bufferView": 1, "componentType": 5120, "normalized": True, "count": cnt, "type": "VEC3"},
            {"bufferView": 2, "componentType": 5123, "normalized": True, "count": cnt, "type": "VEC2"},
            {"bufferView": 3, "componentType": 5121, "count": cnt, "type": "VEC4"},
            {"bufferView": 4, "componentType": 5121, "normalized": True, "count": cnt, "type": "VEC4"},
            {"bufferView": 5, "componentType": 5123, "count": len(idx), "type": "SCALAR"},
            {"bufferView": 7, "componentType": 5126, "count": len(names), "type": "MAT4"},
        ],
        "bufferViews": views,
        "buffers": [{"byteLength": len(buf)}],
    }
    js = json.dumps(j, separators=(",", ":")).encode()
    js += b" " * (-len(js) % 4)
    out = struct.pack("<4sII", b"glTF", 2, 28 + len(js) + len(buf)) + struct.pack("<I4s", len(js), b"JSON") + js + struct.pack("<I4s", len(buf), b"BIN\0") + bytes(buf)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, "wb").write(out)
    return cnt, len(idx) // 3, len(b.getvalue()), len(out)


def blender(d):
    with tempfile.TemporaryDirectory() as td:
        np.savez(f"{td}/a.npz", **d)
        r = subprocess.run(["blender", "-b", "--factory-startup", "-P", os.path.join(HERE, "herasu.py"), "--", f"{td}/a.npz", f"{td}/b.npz"], capture_output=True, text=True)
        if not os.path.exists(f"{td}/b.npz"):
            raise SystemExit(r.stdout[-3000:] + r.stderr[-3000:])
        return {k: v for k, v in np.load(f"{td}/b.npz").items()}


def hiraku(low, katas, uv, shita):
    """絵を はる 場所を きめる。同じ 向きの 面が 前後に 重なる（しっぽと おしり など）と、絵も 重なって 色が うつる。
    その ときは 部品ごとに 切り分けて やりなおす"""
    v, f, kata = low["v"], low["f"], low["kata"]
    d = {"v": v, "f": f, "kata": kata, "uv": uv, **({"shita": 1} if shita else {})}
    bunke = np.zeros(len(f), np.int64)
    P = v[f].mean(1).astype(F)
    for kai in range(3):
        low["uv"] = blender({**d, "bunke": bunke})["uv"]
        kasa = []
        nurie(low["uv"], 700, kasa)
        if len(kasa) < 12:
            return ""
        if kai == 0:  # 部品ごと
            for i, k in enumerate(katas):
                on = [q for q in k.q if q["op"] == "+"]
                m = kata == i
                if len(on) > 1:
                    bunke[m] = np.stack([q["f"](P[m]) for q in on], 1).argmin(1)
        elif kai == 1:  # それでも 重なる 所は、三角を 奥と 手前に 分ける
            for i, j in kasa:
                bunke[i] = 1000 + bunke[i] % 1000
    q = np.array([P[i] for i, _ in kasa])
    return f"｜絵の 重なり {len(kasa)}点（{q.mean(0).round(2)} の あたり、{kata[kasa[0][0]]}番の 形）"


def main():
    a = argparse.ArgumentParser()
    a.add_argument("names")
    a.add_argument("--shita", action="store_true")
    a.add_argument("--out", default=os.path.join(ROOT, "assets", "models"))
    a = a.parse_args()
    from daicho import DAICHO, KUMI

    for name in KUMI.get(a.names) or a.names.split(","):
        t0 = time.time()
        mod, *nani = DAICHO[name].split(":")
        made = importlib.import_module(mod).tsukuru(*nani)
        katas, bones, soft = made["kata"], made["hone"], made.get("soft", 0.05)
        up = 1.45 if a.shita else 1.0
        d = {"n": len(katas), "tris": [k.tris for k in katas], "uv": np.array([k.uv for k in katas], F)}
        if a.shita:
            d["shita"] = 1
        for i, k in enumerate(katas):
            v, f = k.amime(k.vox * up)
            d[f"v{i}"], d[f"f{i}"] = k.tsuku(v, 1), f
        t1 = time.time()
        low = blender(d)
        for i, k in enumerate(katas):  # へらした 点を、もう一度 面の 上に のせる
            ids = np.unique(low["f"][low["kata"] == i])
            low["v"][ids] = k.tsuku(low["v"][ids], 1)
        chuui = hiraku(low, katas, d["uv"], a.shita)
        t2 = time.time()
        field = kage_no_moto(katas)
        S = 512 if a.shita else 1024
        img, full = yaku(katas, low, S if a.shita else S * 2, field)
        if not a.shita:
            img = cv2.resize(img, (S, S), interpolation=cv2.INTER_AREA)
        cnt, tris, tx, size = glb(f"{a.out}/{name}.glb", low, katas, bones, soft, img, 88, made.get("ookisa"), made.get("takasa"))
        print(f"{name}: 点 {cnt}・三角 {tris}・骨 {len(bones)}・絵 {S}（{tx // 1024}KB・うまり {full:.0%}）・ぜんぶ {size // 1024}KB｜網目 {t1 - t0:.0f}s・へらす {t2 - t1:.0f}s・焼く {time.time() - t2:.0f}s{chuui}", flush=True)


if __name__ == "__main__":
    os.nice(max(0, 10 - os.nice(0)))
    main()
