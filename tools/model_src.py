"""assets の絵（白ふちのシール）から、立体化に渡す「白ふち無し」の絵を作る。 使い方: python tools/model_src.py 名前 ..."""
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

for name in sys.argv[1:]:
    im = Image.open(f"assets/{name}.webp").convert("RGBA")
    k = 1000 / im.height
    im = im.resize((round(im.width * k), 1000), Image.LANCZOS)
    a = np.array(im).astype(int)
    rgb, al = a[..., :3], a[..., 3]
    bg = np.pad(al < 128, 4, constant_values=True)
    white = np.pad((rgb.min(-1) > 200) & (rgb.max(-1) - rgb.min(-1) < 40), 4)
    near = ndimage.distance_transform_edt(~bg) < 30
    cut = ndimage.binary_propagation(bg, mask=bg | (white & near))
    cut = ndimage.binary_dilation(cut, iterations=2)[4:-4, 4:-4]
    lab, n = ndimage.label(~cut)
    size = ndimage.sum(~cut, lab, range(1, n + 1))
    keep = lab == (int(np.argmax(size)) + 1)
    alpha = Image.fromarray((keep * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1))
    out = Image.fromarray(rgb.astype("uint8")).convert("RGBA")
    out.putalpha(alpha)
    c = Image.new("RGBA", (1100, 1100), (0, 0, 0, 0))
    out.thumbnail((1040, 1040))
    c.paste(out, ((1100 - out.width) // 2, (1100 - out.height) // 2), out)
    c.save(f"docs/model-sources/{name}.png")
    print(name, out.size)
