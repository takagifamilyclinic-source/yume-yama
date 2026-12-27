// 5年・6年の算数。漢字は 小3まで（画面のほかの所に そろえる）。用語は 教科書の とおり。
import { int, one, shuffle, num, duo, fracAns, pick, figs, gcd, dec, range } from "./util.js";
import { oldUp } from "./g4.js";
import { two } from "./g1.js";
import { blobCells } from "./blob.js";

const nums = (t) => t.match(/\d+(\.\d+)?/g).map(Number);

export const G5 = {
  "dec-mul": [
    { id: "calc", lv: 1, w: 5, make: oldUp("dec-mul", (t, a, q) => { const [x, y] = nums(t), p = (n) => (String(n).split(".")[1] || "").length, X = Math.round(x * 10 ** p(x)), Y = Math.round(y * 10 ** p(y)); return [`小数点が ないと 考えて ${X} × ${Y} = ${X * Y}`, `小数点から 右の けた数は 合わせて ${p(x) + p(y)}けた。答えは ${a}`]; }) },
    { id: "bun", lv: 2, w: 2, make: (rng) => { const a = int(rng, 12, 45) * 10, b = int(rng, 12, 38); if (b % 10 === 0) return G5["dec-mul"][0].make(rng); return num(`1mの ねだんが ${a}円の リボンを ${dec(b)}m 買います。代金は 何円?`, dec(a * b), ["1mの ねだん × 長さ = 代金", `${a} × ${dec(b)} = ${dec(a * b)}`], { unit: "円" }); } },
    { id: "ookisa", lv: 2, w: 1, make: (rng) => { const a = int(rng, 12, 60), s = [`${a} × 0.8`, `${a} × 1.2`, `${a} × 1`, `${a} × 0.5`]; const big = rng() < 0.5; return pick(rng, `答えが ${a}より ${big ? "大きく" : "小さく"} なるのは どれ?`, big ? s[1] : s[0], big ? [s[0], s[2], s[3]] : [s[1], s[2], `${a} × 2.5`], ["1より 大きい 数を かけると ふえる。1より 小さい 数を かけると へる", `だから ${big ? s[1] : s[0]}`]); } },
  ],
  "dec-div": [
    { id: "calc", lv: 1, w: 5, make: oldUp("dec-div", (t, a) => { const [x, y] = nums(t), p = (String(y).split(".")[1] || "").length; return p ? [`わる数が 整数に なるように、両方を ${10 ** p}倍 する`, `${dec(Math.round(x * 1000 * 10 ** p), 3)} ÷ ${Math.round(y * 10 ** p)} = ${a}`] : ["小数点の 位を そろえて わる", `${y} × ${a} = ${x}`]; }) },
    { id: "bun", lv: 2, w: 2, make: (rng) => { const b = one(rng, [12, 15, 16, 18, 24, 25, 32, 35]), q = int(rng, 6, 30) * 10; return num(`${dec(b)}mの 代金が ${dec(b * q)}円の リボンが あります。1mの ねだんは 何円?`, q, ["代金 ÷ 長さ = 1mの ねだん", `${dec(b * q)} ÷ ${dec(b)} = ${q}`], { unit: "円" }); } },
  ],
  "lcm-gcd": [
    { id: "calc", lv: 1, w: 4, make: oldUp("lcm-gcd") },
    { id: "bai", lv: 1, w: 1, make: (rng) => { const a = int(rng, 3, 9), k = int(rng, 4, 9); return pick(rng, `${a}の 倍数は どれ?`, a * k, [a * k + 1, a * k - 1, a * k + (a === 3 ? 4 : 2)].filter((x) => x % a), [`${a}で わり切れる 数を さがす`, `${a} × ${k} = ${a * k}`]); } },
    { id: "guki", lv: 1, w: 1, make: (rng) => { const n = int(rng, 101, 998), e = n % 2 === 0; return pick(rng, `${n}は 偶数? 奇数?`, e ? "偶数" : "奇数", ["偶数", "奇数"], ["一の位を 見る。2で わり切れれば 偶数", `一の位が ${n % 10}だから ${e ? "偶数" : "奇数"}`], { keep: ["偶数", "奇数"] }); } },
    { id: "densha", lv: 3, w: 2, make: (rng) => { const [a, b] = one(rng, [[6, 8], [10, 15], [12, 8], [9, 12], [15, 20], [6, 15], [12, 18], [10, 8]]), l = (a * b) / gcd(a, b); return num(`電車は ${a}分おき、バスは ${b}分おきに 出ます。いま 同時に 出ました。次に 同時に 出るのは 何分後?`, l, [`${a}の 倍数でも ${b}の 倍数でも ある、いちばん 小さい 数`, `${a}と ${b}の 最小公倍数は ${l}`], { unit: "分" }); } },
    { id: "wake", lv: 3, w: 2, make: (rng) => { const g = int(rng, 4, 9), [p, q] = one(rng, [[2, 3], [3, 4], [3, 5], [2, 5], [4, 5]]); return num(`りんご ${g * p}こと みかん ${g * q}こを、それぞれ 同じ 数ずつ あまりなく 分けます。いちばん 多くて 何人に 分けられる?`, g, [`${g * p}も ${g * q}も わり切れる、いちばん 大きい 数`, `${g * p}と ${g * q}の 最大公約数は ${g}`], { unit: "人" }); } },
  ],
  average: [
    { id: "calc", lv: 1, w: 4, make: oldUp("average") },
    { id: "goukei", lv: 2, w: 2, make: (rng) => { const m = int(rng, 6, 28), n = int(rng, 4, 9); return num(`1日に 平均 ${m}ページ 本を 読みます。${n}日では 何ページ 読む?`, m * n, ["合計 = 平均 × 日数", `${m} × ${n} = ${m * n}`], { unit: "ページ" }); } },
    { id: "ato", lv: 3, w: 2, make: (rng) => { const n = int(rng, 3, 4), avg = int(rng, 70, 84), goal = avg + int(rng, 1, 3), need = goal * (n + 1) - avg * n; if (need > 100) return G5.average[1].make(rng); return num(`テスト ${n}回の 平均は ${avg}点です。次の テストで 何点 とると、${n + 1}回の 平均が ${goal}点に なる?`, need, [`平均が ${goal}点に なる ときの 合計は ${goal} × ${n + 1} = ${goal * (n + 1)}`, `いまの 合計は ${avg} × ${n} = ${avg * n}。${goal * (n + 1)} - ${avg * n} = ${need}`], { unit: "点" }); } },
  ],
  area: [
    { id: "calc", lv: 1, w: 3, make: oldUp("area") },
    { id: "heikou", lv: 1, w: 2, make: (rng) => { const b = int(rng, 5, 14), h = int(rng, 4, 12); return num("平行四辺形の 面積は 何cm²?", b * h, ["平行四辺形の 面積 = 底辺 × 高さ。ななめの 長さは 使わない", `${b} × ${h} = ${b * h}`], { unit: "cm²", fig: { t: "areafig", k: "para", b, h, s: h + 1 } }); } },
    { id: "sankaku", lv: 1, w: 3, make: (rng) => { const b = int(rng, 4, 14), h = b % 2 ? int(rng, 2, 6) * 2 : int(rng, 4, 13); return num("三角形の 面積は 何cm²?", (b * h) / 2, ["三角形の 面積 = 底辺 × 高さ ÷ 2", `${b} × ${h} ÷ 2 = ${(b * h) / 2}`], { unit: "cm²", fig: { t: "areafig", k: "tri", b, h } }); } },
    { id: "daikei", lv: 2, w: 2, make: (rng) => { const a = int(rng, 3, 7), b = a + int(rng, 1, 4) * 2, h = int(rng, 4, 10); return num("台形の 面積は 何cm²?", ((a + b) * h) / 2, ["台形の 面積 =（上底 + 下底）× 高さ ÷ 2", `(${a} + ${b}) × ${h} ÷ 2 = ${((a + b) * h) / 2}`], { unit: "cm²", ...((((a + b) * h) / 2) % 1 ? { decimal: true } : {}), fig: { t: "areafig", k: "trap", a, b, h } }); } },
    { id: "hishi", lv: 2, w: 2, make: (rng) => { const a = int(rng, 3, 8) * 2, b = int(rng, 4, 13); return num("ひし形の 面積は 何cm²?", (a * b) / 2, ["ひし形の 面積 = 対角線 × 対角線 ÷ 2", `${a} × ${b} ÷ 2 = ${(a * b) / 2}`], { unit: "cm²", fig: { t: "areafig", k: "rhombus", a, b } }); } },
    { id: "takasa", lv: 3, w: 1, make: (rng) => { const b = int(rng, 3, 9) * 2, h = int(rng, 4, 12); return num(`面積が ${(b * h) / 2}cm²の 三角形です。底辺が ${b}cmの とき、高さは 何cm?`, h, ["底辺 × 高さ ÷ 2 = 面積。ぎゃくに たどる", `${(b * h) / 2} × 2 ÷ ${b} = ${h}`], { unit: "cm" }); } },
  ],
  volume: [
    { id: "calc", lv: 1, w: 2, make: oldUp("volume") },
    { id: "zu", lv: 1, w: 3, make: (rng) => { const cube = rng() < 0.3, a = int(rng, 3, 9), b = cube ? a : int(rng, 3, 10), c = cube ? a : int(rng, 2, 8); return num(`${cube ? "立方体" : "直方体"}の 体積は 何cm³?`, a * b * c, [cube ? "立方体の 体積 = 1辺 × 1辺 × 1辺" : "直方体の 体積 = たて × 横 × 高さ", `${a} × ${b} × ${c} = ${a * b * c}`], { unit: "cm³", fig: { t: "boxdim", d: a, w: b, h: c } }); } },
    { id: "tsumi", lv: 1, w: 1, make: (rng) => { const w = int(rng, 2, 4), d = int(rng, 2, 3), h = int(rng, 2, 3); return num("1辺 1cmの 立方体を すきまなく つみました。体積は 何cm³?", w * d * h, [`1だんに ${d} × ${w} = ${w * d}こ。それが ${h}だん`, `${w * d} × ${h} = ${w * d * h}`], { unit: "cm³", fig: { t: "cubes", w, d, h } }); } },
    { id: "eru", lv: 3, w: 2, make: (rng) => { const d = int(rng, 3, 6), w = int(rng, 6, 9), h = int(rng, 5, 8), a = int(rng, 2, w - 3), b = int(rng, 2, h - 3); return num("この 形の 体積は 何cm³?", d * (w * h - a * b), ["大きい 直方体から、かけた 所を ひく", `${d} × ${w} × ${h} = ${d * w * h}、${d} × ${a} × ${b} = ${d * a * b}。${d * w * h} - ${d * a * b} = ${d * (w * h - a * b)}`], { unit: "cm³", fig: { t: "ellbox", w, h, d, a, b } }); } },
    { id: "tani", lv: 2, w: 1, make: (rng) => { const [s, a, u, why] = one(rng, [["1m³は 何cm³?", 1000000, "cm³", "100 × 100 × 100 = 1000000"], ["1Lは 何cm³?", 1000, "cm³", "1辺が 10cmの 立方体。10 × 10 × 10 = 1000"], ["1mLは 何cm³?", 1, "cm³", "1Lは 1000mLで 1000cm³"], ["1m³は 何L?", 1000, "L", "1000000 ÷ 1000 = 1000"]]); return num(s, a, ["1辺の 長さで 考える", why], { unit: u }); } },
  ],
  "frac-add": [
    { id: "calc", lv: 2, w: 5, make: oldUp("frac-add", (t, a, q) => ["分母が ちがう ときは、通分して そろえる", q.explanation]) },
    { id: "yakubun", lv: 1, w: 3, make: (rng) => { const [n, d] = one(rng, [[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8], [5, 7]]), k = int(rng, 2, 9); return fracAns(`${n * k}/${d * k}を 約分すると?（これいじょう 約分できない 形で）`, d, n, [`分母と 分子を 同じ 数で わる。${n * k}と ${d * k}の 最大公約数は ${k}`, `${n * k} ÷ ${k} = ${n}、${d * k} ÷ ${k} = ${d}。だから ${n}/${d}`]); } },
    { id: "hikaku", lv: 2, w: 2, make: (rng) => { const [a, b, c, d] = one(rng, [[2, 3, 3, 4], [3, 4, 4, 5], [1, 2, 2, 5], [3, 5, 2, 3], [5, 6, 3, 4], [3, 8, 1, 2], [4, 7, 1, 2], [5, 8, 2, 3]]), l = (b * d) / gcd(b, d), x = (a * l) / b, y = (c * l) / d; return pick(rng, `${a}/${b}と ${c}/${d}、大きいのは どちら?`, x > y ? `${a}/${b}` : `${c}/${d}`, [x > y ? `${c}/${d}` : `${a}/${b}`, "同じ"], ["分母を そろえて（通分して）くらべる", `${x}/${l}と ${y}/${l}。大きいのは ${x > y ? `${a}/${b}` : `${c}/${d}`}`]); } },
  ],
  percent: [
    { id: "calc", lv: 1, w: 5, make: oldUp("percent") },
    { id: "wari", lv: 1, w: 1, make: (rng) => { const a = int(rng, 2, 9), k = int(rng, 0, 2); return k === 0 ? num(`${dec(a)}を 百分率で 表すと 何%?`, a * 10, ["0.01が 1%。0.1は 10%", `${dec(a)}は ${a * 10}%`], { unit: "%" }) : k === 1 ? num(`${a}割は 何%?`, a * 10, ["1割は 10%", `${a}割は ${a * 10}%`], { unit: "%" }) : num(`${a * 10 + 5}%を 小数で 表すと?`, dec(a * 10 + 5, 2), ["1%は 0.01", `${a * 10 + 5}%は ${dec(a * 10 + 5, 2)}`], { decimal: true }); } },
    { id: "nebiki", lv: 3, w: 2, make: (rng) => { const p = int(rng, 4, 30) * 100, r = one(rng, [10, 20, 30, 40]); return num(`${p}円の 服が ${r}%引きです。代金は 何円?`, (p * (100 - r)) / 100, [`${r}%引きは、もとの ${100 - r}%の ねだん`, `${p} × ${dec(100 - r, 2)} = ${(p * (100 - r)) / 100}`], { unit: "円" }); } },
  ],
  "unit-rate": [
    { id: "calc", lv: 1, w: 5, make: oldUp("unit-rate") },
    { id: "komi", lv: 3, w: 2, make: (rng) => { const a = int(rng, 4, 8), b = int(rng, 3, 7), p = int(rng, 2, 4) * a, q = p * 0 + int(rng, 2, 4) * b + 1; const x = p / a, y = q / b; return pick(rng, `Aの 部屋は ${a}まいの たたみに ${p}人、Bの 部屋は ${b}まいに ${q}人 います。こんで いるのは?`, x > y ? "A" : "B", ["A", "B", "同じ"], ["たたみ 1まいあたりの 人数で くらべる", `Aは ${p} ÷ ${a} = ${x}、Bは ${q} ÷ ${b} = 約${Math.round(y * 100) / 100}`], { keep: ["A", "B", "同じ"] }); } },
  ],
  speed: [
    { id: "calc", lv: 1, w: 5, make: oldUp("speed", (t, a, q) => ["道のり = 速さ × 時間。図に かいて どれを もとめるか たしかめる", q.explanation]) },
    { id: "bunsoku", lv: 2, w: 2, make: (rng) => { const v = int(rng, 4, 15) * 6; return num(`時速 ${v}kmは 分速 何km?`, dec((v * 10) / 60), ["1時間は 60分。60で わる", `${v} ÷ 60 = ${dec((v * 10) / 60)}`], { unit: "km", ...(v % 60 ? { decimal: true } : {}) }); } },
    { id: "kurabe", lv: 3, w: 2, make: (rng) => { const a = int(rng, 3, 6), v = int(rng, 6, 9) * 10, w = v + one(rng, [-6, -4, 5, 8]), b = int(rng, 2, 5); return pick(rng, `Aは ${a}分で ${a * v}m、Bは ${b}分で ${b * w}m 歩きます。速いのは どちら?`, v > w ? "A" : "B", ["A", "B", "同じ"], ["1分間に 歩く 長さで くらべる", `Aは ${a * v} ÷ ${a} = ${v}m、Bは ${b * w} ÷ ${b} = ${w}m`], { keep: ["A", "B", "同じ"] }); } },
  ],
  circumference: [
    { id: "calc", lv: 1, w: 5, make: oldUp("circumference", (t, a, q) => ["円周 = 直径 × 円周率（3.14）", q.explanation]) },
    { id: "chokkei", lv: 2, w: 2, make: (rng) => { const d = int(rng, 2, 20); return num(`円周が ${dec(314 * d, 2)}cmの 円の 直径は 何cm?（円周率は 3.14）`, d, ["直径 = 円周 ÷ 3.14", `${dec(314 * d, 2)} ÷ 3.14 = ${d}`], { unit: "cm" }); } },
    { id: "bai", lv: 2, w: 1, make: (rng) => { const k = int(rng, 2, 5); return num(`円の 直径を ${k}倍に すると、円周は 何倍に なる?`, k, ["円周 = 直径 × 3.14", `直径が ${k}倍なら 円周も ${k}倍`], { unit: "倍" }); } },
    { id: "hanen", lv: 3, w: 2, make: (rng) => { const d = one(rng, [4, 6, 8, 10, 20]); return num("色の ついた 半円の まわりの 長さは 何cm?（円周率は 3.14）", dec((314 * d) / 2 + 100 * d, 2), ["まがった 所と、まっすぐな 直径の 両方を たす", `${d} × 3.14 ÷ 2 = ${dec((314 * d) / 2, 2)}。${d}を たして ${dec((314 * d) / 2 + 100 * d, 2)}`], { unit: "cm", decimal: true, fig: { t: "circlepart", d, k: "half" } }); } },
  ],
  angle: [
    { id: "calc", lv: 1, w: 3, make: oldUp("angle") },
    { id: "sankaku", lv: 1, w: 3, make: (rng) => { const a = int(rng, 6, 19) * 5, b = int(rng, 6, Math.floor((150 - a) / 5)) * 5; return num("アの 角は 何度?", 180 - a - b, ["三角形の 3つの 角の 和は 180度", `180 - ${a} - ${b} = ${180 - a - b}`], { unit: "度", fig: { t: "triang", a, b } }); } },
    { id: "shikaku", lv: 2, w: 2, make: (rng) => { const a = int(rng, 14, 22) * 5, b = int(rng, 14, 22) * 5, c = int(rng, 14, 20) * 5; return num("アの 角は 何度?", 360 - a - b - c, ["四角形の 4つの 角の 和は 360度", `360 - ${a} - ${b} - ${c} = ${360 - a - b - c}`], { unit: "度", fig: { t: "quadang", v: [a, b, c, 360 - a - b - c] } }); } },
    { id: "nitou", lv: 3, w: 2, make: (rng) => { const b = int(rng, 6, 16) * 5, top = 180 - 2 * b; if (rng() < 0.5) return num("二等辺三角形です。アの 角は 何度?", top, ["二等辺三角形の 下の 2つの 角は 同じ 大きさ", `180 - ${b} × 2 = ${top}`], { unit: "度", fig: { t: "isoang", b, ask: "top" } }); return num("二等辺三角形です。アの 角は 何度?", b, ["のこりの 2つの 角は 同じ 大きさ", `(180 - ${top}) ÷ 2 = ${b}`], { unit: "度", fig: { t: "isoang", b, ask: "base" } }); } },
    { id: "takaku", lv: 3, w: 1, make: (rng) => { const n = one(rng, [5, 6, 8]); return num(`${{ 5: "五", 6: "六", 8: "八" }[n]}角形の 角の 和は 何度?`, 180 * (n - 2), [{ text: "1つの 頂点から 線を 引いて 三角形に 分ける", fig: { t: "polysplit", n } }, `三角形が ${n - 2}つ。180 × ${n - 2} = ${180 * (n - 2)}`], { unit: "度" }); } },
  ],

  // ---- 合同 ----
  congruent5: [
    { id: "doko", lv: 1, w: 3, make: (rng) => { const s = one(rng, [[4, 5, 6], [3, 5, 6], [4, 6, 7], [5, 6, 8]]); return figs(rng, "この 三角形と 合同なのは どれ?", { t: "trisss", s, turn: one(rng, [90, 180, 270, 135]), flip: rng() < 0.5 }, [{ t: "trisss", s: s.map((x) => x * 0.78), turn: int(rng, 0, 3) * 90 }, { t: "trisss", s: [s[0], s[1], s[2] - 1.6], turn: int(rng, 0, 3) * 90 }, { t: "trisss", s: [s[0] + 1.6, s[1], s[2]], turn: int(rng, 0, 3) * 90 }], (a) => ["回したり うら返したり して、ぴったり 重なる 形が 合同", `形も 大きさも 同じなのは ${a}`], { fig: { t: "trisss", s, turn: 0 } }); } },
    { id: "taiou", lv: 1, w: 3, make: (rng) => { const s = one(rng, [[4, 5, 6], [3, 5, 6], [5, 6, 8], [5, 7, 8]]), k = int(rng, 0, 2); return num("2つの 三角形は 合同です。アの 長さは 何cm?", s[k], ["合同な 形の、対応する 辺の 長さは 同じ", `ぴったり 重なる 辺は ${s[k]}cm`], { unit: "cm", fig: { t: "congpair", s, ask: k, turn: one(rng, [90, 120, 180]) } }); } },
    { id: "joken", lv: 2, w: 2, make: (rng) => { const [a, bads] = one(rng, [["3つの 角の 大きさ", ["3つの 辺の 長さ", "2つの 辺の 長さと その 間の 角", "1つの 辺の 長さと その 両はしの 角"]]]); return pick(rng, "これだけでは、合同な 三角形が かけないのは どれ?", a, bads, ["大きさの ちがう 三角形も かけて しまう ものを さがす", "角だけ 同じでも、大きい 三角形と 小さい 三角形が できる"]); } },
    { id: "taikaku", lv: 3, w: 2, make: (rng) => { const [s, a, w] = one(rng, [["1本の 対角線で 分けても、2つの 三角形が 合同に ならない ことが あるのは?", "台形", ["長方形", "平行四辺形", "ひし形"]], ["2本の 対角線で 分けた 4つの 三角形が、みんな 合同に なるのは?", "ひし形", ["長方形", "平行四辺形", "台形"]]]); return pick(rng, s, a, w, ["四角形を かいて、対角線で 切って みよう", `答えは ${a}`]); } },
    { id: "kaku", lv: 2, w: 2, make: (rng) => { const a = int(rng, 10, 14) * 5, b = int(rng, 8, 12) * 5, c = 180 - a - b, k = int(rng, 0, 2), v = [a, b, c][k]; return num("2つの 三角形は 合同です。アの 角は 何度?", v, ["合同な 形の、対応する 角の 大きさは 同じ", `だから ${v}度`], { unit: "度", fig: { t: "congang", v: [a, b, c], ask: k, turn: one(rng, [90, 180]) } }); } },
  ],

  // ---- 割合の グラフ ----
  graph5: [
    { id: "obi", lv: 1, w: 3, make: (rng) => { const g = makePart(rng, "band"), i = int(rng, 0, 3); return num(`「${g.labels[i]}」は 全体の 何%?`, g.values[i], [`はじまりと おわりの 目もりの 差を 読む`, `${g.sum[i + 1]} - ${g.sum[i]} = ${g.values[i]}`], { unit: "%", fig: g }); } },
    { id: "en", lv: 1, w: 3, make: (rng) => { const g = makePart(rng, "pie"), i = int(rng, 0, 3); return num(`「${g.labels[i]}」は 全体の 何%?`, g.values[i], ["1目もりは 1%。はじまりと おわりの 差を 読む", `${g.sum[i + 1]} - ${g.sum[i]} = ${g.values[i]}`], { unit: "%", fig: g }); } },
    { id: "nin", lv: 2, w: 3, make: (rng) => { const g = makePart(rng, one(rng, ["band", "pie"])), i = int(rng, 0, 2), all = one(rng, [100, 200, 300, 400]); return num(`全体は ${all}人です。「${g.labels[i]}」は 何人?`, (all * g.values[i]) / 100, [`「${g.labels[i]}」は 全体の ${g.values[i]}%`, `${all} × ${dec(g.values[i], 2)} = ${(all * g.values[i]) / 100}`], { unit: "人", fig: g }); } },
    { id: "bai", lv: 3, w: 1, make: (rng) => { const b = int(rng, 8, 15), k = one(rng, [2, 3]), rest = 100 - b - b * k, c = Math.ceil(rest * 0.6), v = [b * k, c, b, rest - c]; const g = partOf(rng, one(rng, ["band", "pie"]), v); return num(`「${g.labels[0]}」は「${g.labels[2]}」の 何倍?`, k, [`${g.labels[0]}は ${b * k}%、${g.labels[2]}は ${b}%`, `${b * k} ÷ ${b} = ${k}`], { unit: "倍", fig: g }); } },
  ],

  // ---- 角柱と 円柱 ----
  solid5: [
    { id: "namae", lv: 1, w: 3, make: (rng) => { const [k, n] = one(rng, SOLIDS); return pick(rng, "この 立体の 名前は?", n, shuffle(rng, SOLIDS.map((x) => x[1]).filter((x) => x !== n)), ["底面（平行で 合同な 2つの 面）の 形を 見る", `底面が ${{ tri: "三角形", quad: "四角形", penta: "五角形", hexa: "六角形", cyl: "円" }[k]}だから ${n}`], { fig: { t: "prism", k } }); } },
    { id: "kazu", lv: 2, w: 3, make: (rng) => { const [k, n, m] = one(rng, SOLIDS.filter((x) => x[2])), [s, a, how] = one(rng, [["面", m + 2, `側面が ${m}つと 底面が 2つ`], ["辺", m * 3, `上に ${m}本、下に ${m}本、たてに ${m}本`], ["頂点", m * 2, `上に ${m}つ、下に ${m}つ`]]); return num(`${n}の ${s}の 数は?`, a, [{ text: `底面の 形は ${m === 3 ? "三" : m === 4 ? "四" : m === 5 ? "五" : "六"}角形`, fig: { t: "prism", k } }, `${how}。全部で ${a}`]); } },
    { id: "tenkai", lv: 2, w: 2, make: (rng) => { const [k, n] = one(rng, SOLIDS.filter((x) => x[0] !== "hexa" && x[0] !== "penta")); return pick(rng, "この てん開図を 組み立てると、どの 立体に なる?", n, shuffle(rng, SOLIDS.map((x) => x[1]).filter((x) => x !== n)), ["同じ 形が 2つ ある 面が 底面", `底面は ${{ tri: "三角形", quad: "四角形", cyl: "円" }[k]}だから ${n}`], { fig: { t: "net", k } }); } },
    { id: "enchu", lv: 3, w: 2, make: (rng) => { const d = one(rng, [5, 10, 20]), h = int(rng, 4, 12); return num(`底面の 直径が ${d}cm、高さが ${h}cmの 円柱です。てん開図の 側面の 横の 長さは 何cm?（円周率は 3.14）`, dec(314 * d, 2), ["側面は 長方形。横の 長さは 底面の 円周と 同じ", `${d} × 3.14 = ${dec(314 * d, 2)}`], { unit: "cm", ...(Number.isInteger((314 * d) / 100) ? {} : { decimal: true }), fig: { t: "net", k: "cyl", d, h } }); } },
    { id: "kotoba", lv: 1, w: 1, make: (rng) => { const [s, a] = one(rng, [["角柱の 上と 下に ある、平行で 合同な 面を 何と いう?", "底面"], ["角柱の まわりの、長方形の 面を 何と いう?", "側面"], ["2つの 底面の 間の きょりを 何と いう?", "高さ"]]); return pick(rng, s, a, ["底面", "側面", "高さ", "頂点"], [{ text: "図で たしかめよう", fig: { t: "prism", k: "tri" } }, `答えは ${a}`]); } },
  ],
};
const SOLIDS = [["tri", "三角柱", 3], ["quad", "四角柱", 4], ["penta", "五角柱", 5], ["hexa", "六角柱", 6], ["cyl", "円柱", 0]];
const PARTS = [["すきな スポーツ", ["サッカー", "野球", "水泳", "その他"]], ["読んだ 本の しゅるい", ["物語", "図かん", "科学", "その他"]], ["すきな きゅう食", ["カレー", "あげパン", "ラーメン", "その他"]]];
function partOf(rng, t, values) {
  const [title, labels] = one(rng, PARTS), sum = [0];
  values.forEach((v) => sum.push(sum[sum.length - 1] + v));
  return { t, title, labels, values, sum };
}
function makePart(rng, t) {
  const a = int(rng, 34, 45), b = int(rng, 20, 29), c = int(rng, 11, 18);
  return partOf(rng, t, [a, b, c, 100 - a - b - c]);
}

export const G6 = {
  "frac-mul": [
    { id: "calc", lv: 1, w: 5, make: oldUp("frac-mul", (t, a, q) => ["分母どうし、分子どうしを かける。とちゅうで 約分する", q.explanation]) },
    { id: "ookisa", lv: 2, w: 1, make: (rng) => { const a = int(rng, 6, 30), big = rng() < 0.5; return pick(rng, `答えが ${a}より ${big ? "大きく" : "小さく"} なるのは どれ?`, big ? `${a} × 5/4` : `${a} × 3/4`, big ? [`${a} × 3/4`, `${a} × 1`, `${a} × 2/3`] : [`${a} × 5/4`, `${a} × 1`, `${a} × 3/2`], ["かける数が 1より 大きいか 小さいかを 見る", big ? "5/4は 1より 大きい" : "3/4は 1より 小さい"]); } },
  ],
  "frac-div": [{ id: "calc", lv: 1, w: 5, make: oldUp("frac-div", (t, a, q) => ["わる数の 分母と 分子を 入れかえて（逆数に して）かける", q.explanation]) }],
  letter: [
    { id: "calc", lv: 1, w: 4, make: oldUp("letter") },
    { id: "shiki", lv: 2, w: 2, make: (rng) => { const a = int(rng, 3, 9), b = int(rng, 5, 20) * 10; const [s, r, w] = one(rng, [[`1こ x円の おかし ${a}こと ${b}円の ジュースの 代金`, `x × ${a} + ${b}`, [`x + ${a} + ${b}`, `(x + ${b}) × ${a}`, `x × ${b} + ${a}`]], [`xcmの リボンを ${a}等分した 1本の 長さ`, `x ÷ ${a}`, [`x × ${a}`, `${a} ÷ x`, `x - ${a}`]], [`${b}円 持って いて、x円の 本を 買った のこり`, `${b} - x`, [`x - ${b}`, `${b} + x`, `${b} ÷ x`]]]); return pick(rng, `${s}を 表す 式は?`, r, w, ["ことばの 式に 数と xを 当てはめる", r]); } },
  ],
  ratio: [
    { id: "calc", lv: 1, w: 5, make: oldUp("ratio") },
    { id: "wake", lv: 3, w: 2, make: (rng) => { const [p, q] = one(rng, [[2, 3], [3, 4], [1, 4], [3, 5], [5, 4]]), k = int(rng, 20, 60) * 10; return num(`${(p + q) * k}円を、姉と 妹で ${p}:${q}に 分けます。姉は 何円?`, p * k, [`全体を ${p} + ${q} = ${p + q}と 見る`, `${(p + q) * k} × ${p}/${p + q} = ${p * k}`], { unit: "円" }); } },
  ],
  proportion: [
    { id: "calc", lv: 1, w: 4, make: oldUp("proportion") },
    { id: "hyou", lv: 1, w: 2, make: (rng) => { const k = int(rng, 3, 9), at = int(rng, 2, 4), xs = [1, 2, 3, 4, 5]; return num("yは xに 比例して います。アに 入る 数は?", k * xs[at], ["xが 2倍、3倍に なると、yも 2倍、3倍に なる", `y = ${k} × x。${k} × ${xs[at]} = ${k * xs[at]}`], { fig: { t: "table", title: "", head: ["x", ...xs.map(String)], rows: [["y", ...xs.map((x, i) => (i === at ? "ア" : String(k * x)))]] } }); } },
    { id: "hanpi", lv: 3, w: 2, make: (rng) => { const p = one(rng, [24, 36, 48, 60]), x = one(rng, [3, 4, 6]), z = one(rng, [2, 12]); return num(`面積が ${p}cm²の 長方形です。たてが ${x}cmの とき 横は ${p / x}cm。たてが ${z}cmの とき、横は 何cm?`, p / z, ["たて × 横が いつも 同じ（反比例）", `${p} ÷ ${z} = ${p / z}`], { unit: "cm" }); } },
  ],
  "circle-area": [
    { id: "calc", lv: 1, w: 4, make: oldUp("circle-area") },
    { id: "hanen", lv: 2, w: 2, make: (rng) => { const r = one(rng, [2, 4, 6, 8, 10]); return num("色の ついた 半円の 面積は 何cm²?（円周率は 3.14）", dec((314 * r * r) / 2, 2), ["円の 面積 = 半径 × 半径 × 円周率。その 半分", `${r} × ${r} × 3.14 ÷ 2 = ${dec((314 * r * r) / 2, 2)}`], { unit: "cm²", ...(Number.isInteger((314 * r * r) / 200) ? {} : { decimal: true }), fig: { t: "circlepart", r, k: "half" } }); } },
    { id: "hako", lv: 3, w: 2, make: (rng) => { const r = one(rng, [2, 5, 10]), s = r * 2; return num(`1辺 ${s}cmの 正方形に ぴったり 入る 円が あります。色の ついた 所の 面積は 何cm²?（円周率は 3.14）`, dec(s * s * 100 - 314 * r * r, 2), ["正方形の 面積から 円の 面積を ひく", `${s} × ${s} - ${r} × ${r} × 3.14 = ${dec(s * s * 100 - 314 * r * r, 2)}`], { unit: "cm²", ...(Number.isInteger(s * s - 3.14 * r * r) ? {} : { decimal: true }), fig: { t: "circlepart", r, k: "square" } }); } },
  ],
  cases: [
    { id: "calc", lv: 1, w: 4, make: oldUp("cases") },
    { id: "ki", lv: 1, w: 2, make: (rng) => { const n = 3; return num("A・B・Cの 3人が 1列に ならびます。ならび方は 何通り?", 6, [{ text: "はじめの 人を きめて、えだ分かれの 図を かく", fig: { t: "tree", n } }, "3 × 2 × 1 = 6"], { unit: "通り" }); } },
    { id: "shiai", lv: 2, w: 2, make: (rng) => { const n = int(rng, 4, 7); return num(`${n}チームが、どの チームとも 1回ずつ 試合を します。試合は 全部で 何試合?`, (n * (n - 1)) / 2, [{ text: "チームどうしを 線で むすぶ。線の 数が 試合の 数", fig: { t: "links", n } }, `${n} × ${n - 1} ÷ 2 = ${(n * (n - 1)) / 2}`], { unit: "試合" }); } },
    { id: "keta", lv: 3, w: 2, make: (rng) => { const z = rng() < 0.5, c = z ? [0, 1, 2, 3] : shuffle(rng, [1, 2, 3, 4, 5, 6]).slice(0, 4).sort(); return num(`${c.join("・")}の 4まいの カードから 2まいを 使って、2けたの 整数を 作ります。何通り できる?`, z ? 9 : 12, [z ? "十の位に 0は 使えない" : "十の位が 4通り、一の位は のこりの 3通り", z ? "十の位は 3通り、一の位は のこりの 3通り。3 × 3 = 9" : "4 × 3 = 12"], { unit: "通り" }); } },
  ],

  prism: [
    { id: "calc", lv: 1, w: 4, make: oldUp("prism", (t, a, q) => ["柱の 体積 = 底面積 × 高さ", q.explanation]) },
    { id: "enchu", lv: 2, w: 2, make: (rng) => { const r = one(rng, [2, 3, 5, 10]), h = int(rng, 3, 12); return num(`底面の 半径が ${r}cm、高さが ${h}cmの 円柱の 体積は 何cm³?（円周率は 3.14）`, dec(314 * r * r * h, 2), ["まず 底面の 円の 面積を 出す", `${r} × ${r} × 3.14 = ${dec(314 * r * r, 2)}。${dec(314 * r * r, 2)} × ${h} = ${dec(314 * r * r * h, 2)}`], { unit: "cm³", ...((314 * r * r * h) % 100 ? { decimal: true } : {}), fig: { t: "prism", k: "cyl", r, h } }); } },
  ],
  data: [
    { id: "calc", lv: 1, w: 3, make: oldUp("data") },
    { id: "heikin", lv: 1, w: 2, make: (rng) => { const n = 5, m = int(rng, 6, 15), v = [m - 3, m + 1, m - 1, m + 2, m + 1]; return num(`${shuffle(rng, v).join("、")} の 平均値は?`, m, ["合計 ÷ 個数", `${m * n} ÷ ${n} = ${m}`]); } },
    { id: "dot", lv: 2, w: 3, make: (rng) => { const v = range(9, () => int(rng, 3, 9)).sort((a, b) => a - b); return num("ドットプロットの 中央値は?", v[4], ["小さい じゅんに ならべて、ちょうど まん中の 点を さがす", `点は 9こ。5番目の ${v[4]}が 中央値`], { fig: { t: "dots", v } }); } },
  ],
  scale: [
    { id: "calc", lv: 2, w: 3, make: oldUp("scale") },
    { id: "bai", lv: 1, w: 3, make: (rng) => { const k = int(rng, 2, 4), a = int(rng, 2, 6), b = int(rng, 3, 9); return num(`右の 三角形は 左の 三角形の ${k}倍の 拡大図です。アの 長さは 何cm?`, b * k, [`拡大図では、対応する 辺の 長さが みんな ${k}倍`, `${b} × ${k} = ${b * k}`], { unit: "cm", fig: { t: "scalepair", k, a, b } }); } },
    { id: "kaku", lv: 1, w: 1, make: (rng) => { const k = int(rng, 2, 4), d = int(rng, 6, 16) * 5; return num(`${d}度の 角が ある 三角形の ${k}倍の 拡大図を かきます。対応する 角は 何度?`, d, ["拡大図でも 角の 大きさは かわらない", `だから ${d}度`], { unit: "度" }); } },
    { id: "ki", lv: 3, w: 2, make: (rng) => { const k = int(rng, 3, 9), h = 2, s = one(rng, [1, 3]); return num(`高さ ${h}mの ぼうの かげが ${s}mの とき、木の かげは ${s * k}mでした。木の 高さは 何m?`, h * k, [`かげの 長さは ${s * k} ÷ ${s} = ${k}倍`, `高さも ${k}倍。${h} × ${k} = ${h * k}`], { unit: "m" }); } },
  ],

  // ---- 対称な 図形 ----
  symmetry6: [
    { id: "sen", lv: 1, w: 3, make: (rng) => { const l = one(rng, ["kite", "isotri", "heart", "arrow", "trap2"]), bad = shuffle(rng, ["para", "scal", "zed", "flag"]).slice(0, 3); return figs(rng, "線対称な 形は どれ?", { t: "sym", k: l, turn: int(rng, 0, 3) * 90 }, bad.map((k) => ({ t: "sym", k, turn: int(rng, 0, 3) * 90 })), (a) => ["1本の 直線で 折ると ぴったり 重なる 形", `二つ折りで 重なるのは ${a}`]); } },
    { id: "ten", lv: 1, w: 3, make: (rng) => { const l = one(rng, ["para", "zed", "ess"]), bad = shuffle(rng, ["isotri", "kite", "heart", "arrow", "trap2"]).slice(0, 3); return figs(rng, "点対称な 形は どれ?", { t: "sym", k: l, turn: int(rng, 0, 3) * 90 }, bad.map((k) => ({ t: "sym", k, turn: int(rng, 0, 3) * 90 })), (a) => ["1つの 点の まわりに 180度 回すと ぴったり 重なる 形", `さかさまに しても 同じ 形なのは ${a}`]); } },
    { id: "jiku", lv: 2, w: 3, make: (rng) => { const [k, n, a] = one(rng, [["rect", "長方形", 2], ["square", "正方形", 4], ["eqtri", "正三角形", 3], ["rhombus", "ひし形", 2], ["penta", "正五角形", 5], ["hexa", "正六角形", 6], ["isotri", "二等辺三角形", 1]]); return num(`${n}の 対称の 軸は 何本?`, a, ["折ると ぴったり 重なる 線を 1本ずつ さがす", { text: `${a}本`, fig: { t: "sym", k, axes: true } }], { unit: "本", fig: { t: "sym", k } }); } },
    { id: "taiou", lv: 2, w: 2, make: (rng) => { const a = int(rng, 3, 9), b = int(rng, 4, 11); return num("直線 アイを 対称の 軸と する 線対称な 形です。ウの 長さは 何cm?", a, ["線対称な 形の、対応する 辺の 長さは 同じ", `だから ${a}cm`], { unit: "cm", fig: { t: "symlen", a, b } }); } },
    { id: "ryou", lv: 3, w: 2, make: (rng) => { const [a, w] = one(rng, [["長方形", ["平行四辺形", "二等辺三角形", "正三角形"]], ["ひし形", ["平行四辺形", "正三角形", "正五角形"]], ["正六角形", ["正五角形", "正三角形", "平行四辺形"]], ["正方形", ["正五角形", "二等辺三角形", "平行四辺形"]]]); return pick(rng, "線対称でも あり、点対称でも ある 形は どれ?", a, w, ["折って 重なるか、180度 回して 重なるかを たしかめる", `${a}は どちらでも 重なる`]); } },
    { id: "moji", lv: 2, w: 1, make: (rng) => { const line = rng() < 0.5; return line ? pick(rng, "線対称な 文字は どれ?", one(rng, ["A", "T", "M", "E"]), shuffle(rng, ["F", "J", "P", "G", "R"]), ["たてか 横に 折って 重なる 文字を さがす", "二つ折りで 重なる"]) : pick(rng, "点対称な 文字は どれ?", one(rng, ["N", "S", "Z"]), shuffle(rng, ["A", "T", "E", "C", "M"]), ["180度 回して 同じ 文字に なるかを たしかめる", "さかさまに しても 同じ 文字"]); } },
  ],

  // ---- およその 面積・体積 ----
  approx6: [
    { id: "masu", lv: 1, w: 3, make: (rng) => { let v = int(rng, 0, 39), c = blobCells(v); while (c.part % 2) c = blobCells(++v); return num(`池の 形を 方眼に 写しました。中に ぴったり 入る ます（水色）が ${c.full}こ、線に かかる ます（黄色）が ${c.part}こ。およその 面積は 何cm²?（1ますは 1cm²）`, c.full + c.part / 2, ["線に かかる ますは 2つで 1cm²と 考える", `${c.full} + ${c.part} ÷ 2 = ${c.full + c.part / 2}`], { unit: "cm²", fig: { t: "blob", v } }); } },
    { id: "sankaku", lv: 2, w: 2, make: (rng) => { const b = int(rng, 6, 20) * 2, h = int(rng, 8, 30); return num(`三角形と 見なせる 島が あります。底辺 ${b}km、高さ ${h}km。およその 面積は 何km²?`, (b * h) / 2, ["三角形の 面積 = 底辺 × 高さ ÷ 2", `${b} × ${h} ÷ 2 = ${(b * h) / 2}`], { unit: "km²", fig: { t: "island", k: "tri", b, h } }); } },
    { id: "daikei", lv: 3, w: 1, make: (rng) => { const a = int(rng, 4, 10), b = a + int(rng, 1, 4) * 2, h = int(rng, 4, 12); return num(`台形と 見なせる 公園が あります。上底 ${a}m、下底 ${b}m、高さ ${h}m。およその 面積は 何m²?`, ((a + b) * h) / 2, ["台形の 面積 =（上底 + 下底）× 高さ ÷ 2", `(${a} + ${b}) × ${h} ÷ 2 = ${((a + b) * h) / 2}`], { unit: "m²", fig: { t: "island", k: "trap", a, b, h } }); } },
    { id: "hako", lv: 1, w: 2, make: (rng) => { const a = int(rng, 3, 9) * 5, b = int(rng, 4, 12) * 5, c = int(rng, 2, 8) * 5; return num(`かばんを 直方体と 見ます。たて ${a}cm、横 ${b}cm、高さ ${c}cm。およその 体積は 何cm³?`, a * b * c, ["直方体の 体積 = たて × 横 × 高さ", `${a} × ${b} × ${c} = ${a * b * c}`], { unit: "cm³" }); } },
    { id: "en", lv: 3, w: 1, make: (rng) => { const r = one(rng, [10, 20, 30]); return num(`円と 見なせる 池が あります。半径は ${r}m。およその 面積は 何m²?（円周率は 3）`, 3 * r * r, ["円の 面積 = 半径 × 半径 × 円周率", `${r} × ${r} × 3 = ${3 * r * r}`], { unit: "m²" }); } },
  ],
};
