"""sw.js の ASSETS（ファイルの 表）と SUMS（中身の しるし）を、今あるファイルから作り直す。中身を 1つでも 変えたら かける。使い方: python tools/mk_sw.py [新しい版]"""
import hashlib, io, os, re, sys

files = ["./", "./index.html", "./manifest.json"]
for d in ("css", "js", "data", "assets", "crane"):
    for root, _, names in os.walk(d):
        for name in sorted(names):
            # 1.1.1 までの クレーンの 絵。前の版を 開いたままの 人のために 置いてあるだけ（控えには 入れない）。1.3 で 消す
            if d == "crane" and re.match(r"(mon|evo|town)-", name):
                continue
            files.append("./" + os.path.join(root, name).replace(os.sep, "/"))
s = io.open("sw.js", encoding="utf-8").read()
a = s.index("const ASSETS = [")
b = s.index("];", a) + 2
s = s[:a] + "const ASSETS = [\n" + ",\n".join('  "%s"' % f for f in files) + ",\n];" + s[b:]
sums = [hashlib.sha256(open("index.html" if f == "./" else f, "rb").read()).hexdigest()[:12] for f in files]
a = s.index("const SUMS = [")
b = s.index("].join", a)
s = s[:a] + "const SUMS = [\n" + "".join('  "%s",\n' % " ".join(sums[i : i + 8]) for i in range(0, len(sums), 8)) + s[b:]
if len(sys.argv) > 1:
    s = re.sub(r"yume-yama-v[0-9.]+", "yume-yama-v" + sys.argv[1], s)
io.open("sw.js", "w", encoding="utf-8", newline="\n").write(s)
print(len(files), "files")
