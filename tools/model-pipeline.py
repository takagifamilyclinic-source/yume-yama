# 元絵（Gemini 無料版で作ったフェルト人形風の 1 体）→ 立体（Hugging Face 無料デモ TRELLIS）→ 軽量化 を 1 本で
# 使い方: python tools/model-pipeline.py [--tex 1024] name1 name2 ...
#   元絵   docs/model-sources/<name>.png（tools/model_src.py で作る）
#   出力   assets/models/<name>.glb（約 5 千面・絵柄 JPEG）
# 前提: pip install gradio_client pygltflib pillow ／ hf auth login（無料アカウント。鍵は表示しない）／ npx（glTF-Transform）
# 費用ゼロ。無料枠を使い切ったらエラーで止まる（翌日やり直す）
import io
import os
import shutil
import subprocess
import sys
import tempfile
import time

from gradio_client import Client, handle_file
from huggingface_hub import get_token
from PIL import Image
import pygltflib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "docs", "model-sources")
OUT = os.path.join(ROOT, "assets", "models")
GLTF = "@gltf-transform/cli@4.2.1"


def trellis(client, src, out_glb):
    try:
        client.predict(api_name="/start_session")
    except Exception:
        pass
    img = client.predict(image=handle_file(src), api_name="/preprocess_image")
    r = client.predict(
        image=handle_file(img),
        multiimages=[],
        seed=0,
        ss_guidance_strength=7.5,
        ss_sampling_steps=12,
        slat_guidance_strength=3,
        slat_sampling_steps=12,
        multiimage_algo="stochastic",
        mesh_simplify=0.95,
        texture_size=1024,
        api_name="/generate_and_extract_glb",
    )
    shutil.copy(r[1], out_glb)


def npx(*args):
    subprocess.run(
        ["npx", "-y", GLTF, *args],
        check=True,
        shell=(os.name == "nt"),
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
    )


def slim(raw, dst, tex):
    with tempfile.TemporaryDirectory() as d:
        w = os.path.join(d, "w.glb")
        s = os.path.join(d, "s.glb")
        npx("weld", raw, w)  # 重なった頂点をまとめないと simplify が効かない
        npx("simplify", w, s, "--ratio", "0.3", "--error", "0.005")
        g = pygltflib.GLTF2().load(s)
        blob = g.binary_blob()
        out = bytearray()
        for i, bv in enumerate(g.bufferViews):
            data = bytes(
                blob[(bv.byteOffset or 0) : (bv.byteOffset or 0) + bv.byteLength]
            )
            imgs = [im for im in g.images if im.bufferView == i]
            if (
                imgs
            ):  # 絵柄は JPEG に（CLI の絵柄圧縮はこの PC で失敗するため Python で）
                im = Image.open(io.BytesIO(data)).convert("RGB")
                if max(im.size) > tex:
                    im = im.resize((tex, tex))
                o = io.BytesIO()
                im.save(o, "JPEG", quality=85)
                data = o.getvalue()
                imgs[0].mimeType = "image/jpeg"
            while len(out) % 4:
                out.append(0)
            bv.byteOffset = len(out)
            bv.byteLength = len(data)
            out += data
        g.buffers[0].byteLength = len(out)
        g.set_binary_blob(bytes(out))
        for m in g.materials:  # TRELLIS は金属 1.0 で出てくる
            m.pbrMetallicRoughness.metallicFactor = 0.0
            m.pbrMetallicRoughness.roughnessFactor = 0.9
        g.save(dst)


def main(argv):
    tex = 1024
    if argv and argv[0] == "--tex":
        tex = int(argv[1])
        argv = argv[2:]
    client = Client("trellis-community/TRELLIS", verbose=False, token=get_token())
    for name in argv:
        src = os.path.join(SRC, f"{name}.png")
        dst = os.path.join(OUT, f"{name}.glb")
        t = time.time()
        with tempfile.TemporaryDirectory() as d:
            raw = os.path.join(d, "raw.glb")
            trellis(client, src, raw)
            slim(raw, dst, tex)
        print(
            f"{name}: {os.path.getsize(dst) // 1024}KB {time.time() - t:.0f}s",
            flush=True,
        )


if __name__ == "__main__":
    main(sys.argv[1:])
