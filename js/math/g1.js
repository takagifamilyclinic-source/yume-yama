// 1年の算数。文は ぜんぶ ひらがな。
// 形：{ 技の名前: [ {id, lv:1〜3, w:出やすさ, make(rng)} ] }
import { int, one, shuffle, num, duo, pick, figs, fun, hiki, clock, hm, range } from "./util.js";
import { generateQuestion } from "../math-gen.js";

// もとからある計算の問題を、新しい形に合わせる
export const old = (skill, steps) => (rng) => {
  const q = generateQuestion(skill, rng);
  return { kind: "number", text: q.text, answer: q.answer, steps: steps ? steps(q.text, q.answer) : [q.explanation] };
};
export const two = (text) => text.match(/\d+/g).map(Number);

const THINGS = [
  ["りんご", "こ", "apple", "たべる"],
  ["いちご", "こ", "berry", "たべる"],
  ["あめ", "こ", "candy", "たべる"],
  ["どんぐり", "こ", "acorn", "あげる"],
  ["ほしの シール", "まい", "star", "つかう"],
  ["おはなの カード", "まい", "flower", "あげる"],
];
const items = (k, g, more = {}) => ({ t: "items", k, g, ...more });

export const G1 = {
  "add-basic": [
    { id: "calc", lv: 1, w: 5, make: old("add-basic", (t, a) => {
      const [x, y] = two(t);
      return [{ text: `${x}こ と ${y}こ を ならべて みよう`, fig: items("block", [x, y]) }, `あわせて ${a}`];
    }) },
    { id: "e", lv: 1, w: 2, make: (rng) => {
      const a = int(rng, 1, 5), b = int(rng, 1, 9 - a), [x, u, k] = one(rng, THINGS);
      return num(`${x}は あわせて なん${u}?`, a + b, [`${a}${u}と ${b}${u}を あわせる`, `${a} + ${b} = ${a + b}`], { unit: u, fig: items(k, [a, b]) });
    } },
    { id: "bun", lv: 2, w: 3, make: (rng) => {
      const a = int(rng, 2, 7), b = int(rng, 1, 9 - a), [x, u, k] = one(rng, THINGS);
      return num(`${x}が ${a}${u} あります。${b}${u} もらうと、ぜんぶで なん${u}?`, a + b,
        [{ text: "もらうと ふえる。だから たしざん", fig: items(k, [a, b]) }, `${a} + ${b} = ${a + b}`], { unit: u });
    } },
    { id: "nin", lv: 2, w: 1, make: (rng) => {
      const a = int(rng, 3, 5), b = int(rng, 3, 9 - a);
      return num(`バスに ${a}にん のっています。あとから ${b}にん のると、みんなで なんにん?`, a + b,
        [{ text: "あとから のると ふえる。だから たしざん", fig: items("child", [a, b]) }, `${a} + ${b} = ${a + b}`], { unit: "にん" });
    } },
  ],
  "sub-basic": [
    { id: "calc", lv: 1, w: 5, make: old("sub-basic", (t, a) => {
      const [x, y] = two(t);
      return [{ text: `${x}こ から ${y}こ とって みよう`, fig: items("block", [x], { off: y }) }, `のこりは ${a}`];
    }) },
    { id: "e", lv: 1, w: 2, make: (rng) => {
      const a = int(rng, 3, 9), b = int(rng, 1, a - 1), [x, u, k] = one(rng, THINGS);
      return num(`×が ついた ${x}は たべて しまった。のこりは なん${u}?`.replace("たべて しまった", x === "りんご" || x === "いちご" || x === "あめ" ? "たべて しまった" : "あげて しまった"), a - b,
        ["×が ついて いない ものを かぞえる", `${a} - ${b} = ${a - b}`], { unit: u, fig: items(k, [a], { off: b }) });
    } },
    { id: "nokori", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 4, 9), b = int(rng, 1, a - 1), [x, u, k, how] = one(rng, THINGS);
      const go = { たべる: "たべると", あげる: "ともだちに あげると", つかう: "つかうと" }[how];
      return num(`${x}が ${a}${u} あります。${b}${u} ${go}、のこりは なん${u}?`, a - b,
        [{ text: "へるから ひきざん", fig: items(k, [a], { off: b }) }, `${a} - ${b} = ${a - b}`], { unit: u });
    } },
    { id: "chigai", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 5, 9), b = int(rng, 2, a - 1);
      return num(`あかい おりがみが ${a}まい、あおい おりがみが ${b}まい。あかの ほうが なんまい おおい?`, a - b,
        [{ text: "ならべて くらべよう。ちがいは ひきざん", fig: { t: "rows", a, b } }, `${a} - ${b} = ${a - b}`], { unit: "まい" });
    } },
  ],
  "add-carry": [
    { id: "calc", lv: 1, w: 6, make: old("add-carry", (t, ans) => {
      const [a, b] = two(t), need = 10 - a;
      return [
        { text: `${a}は あと ${need}で 10`, fig: { t: "ten", a, b, step: 1 } },
        { text: `${b}を ${need}と ${b - need}に わける。10と ${b - need}で ${ans}`, fig: { t: "ten", a, b, step: 2 } },
      ];
    }) },
    { id: "mittsu", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 2, 8), b = 10 - a, c = int(rng, 1, 9);
      return num(`${a} + ${b} + ${c} = ?`, 10 + c, [`さきに ${a} + ${b} を して 10を つくる`, `10 + ${c} = ${10 + c}`]);
    } },
    { id: "bun", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 5, 9), b = int(rng, 11 - a, 9), [x, u, k] = one(rng, THINGS);
      return num(`${x}が ${a}${u} あります。${b}${u} もらうと、ぜんぶで なん${u}?`, a + b,
        [{ text: `もらうと ふえる。${a}に たして 10を つくろう`, fig: items(k, [a, b]) }, `${a} + ${b} = ${a + b}`], { unit: u });
    } },
    { id: "ana", lv: 3, w: 1, make: (rng) => {
      const a = int(rng, 4, 9), b = int(rng, 11 - a, 9);
      return num(`${a} + □ = ${a + b} の □は?`, b, [`${a}と あと いくつで ${a + b}に なる?`, `${a + b} - ${a} = ${b}`]);
    } },
  ],
  "sub-borrow": [
    { id: "calc", lv: 1, w: 6, make: old("sub-borrow", (t, ans) => {
      const [a, b] = two(t);
      if (a === 10) return [{ text: `10は ${b}と いくつ?`, fig: { t: "tenoff", a, b, step: 1 } }, `${b}と ${ans}で 10。だから ${ans}`];
      return [
        { text: `${a}を 10と ${a - 10}に わける`, fig: { t: "tenoff", a, b, step: 1 } },
        { text: `10から ${b}を ひいて ${10 - b}。${a - 10}を たして ${ans}`, fig: { t: "tenoff", a, b, step: 2 } },
      ];
    }) },
    { id: "mittsu", lv: 2, w: 1, make: (rng) => {
      const c = int(rng, 1, 9), b = int(rng, 1, 9);
      return num(`${10 + c} - ${c} - ${b} = ?`, 10 - b, [`さきに ${10 + c} - ${c} を して 10に する`, `10 - ${b} = ${10 - b}`]);
    } },
    { id: "nokori", lv: 2, w: 2, make: (rng) => {
      const b = int(rng, 3, 9), a = 10 + int(rng, 0, b - 1), [x, u, k, how] = one(rng, THINGS);
      const go = { たべる: "たべると", あげる: "ともだちに あげると", つかう: "つかうと" }[how];
      return num(`${x}が ${a}${u} あります。${b}${u} ${go}、のこりは なん${u}?`, a - b,
        [{ text: "へるから ひきざん", fig: items(k, [a], { off: b }) }, `${a} - ${b} = ${a - b}`], { unit: u });
    } },
    { id: "chigai", lv: 2, w: 1, make: (rng) => {
      const b = int(rng, 4, 9), a = 10 + int(rng, 1, b - 1);
      return num(`いぬが ${a}${hiki(a)}、ねこが ${b}${hiki(b)} います。いぬの ほうが なんびき おおい?`, a - b,
        [{ text: "ならべて くらべよう。ちがいは ひきざん", fig: { t: "rows", a, b } }, `${a} - ${b} = ${a - b}`], { unit: hiki(a - b) });
    } },
    { id: "ana", lv: 3, w: 1, make: (rng) => {
      const b = int(rng, 3, 9), a = 10 + int(rng, 1, b - 1);
      return num(`${a} - □ = ${a - b} の □は?`, b, [`${a}から いくつ とると ${a - b}に なる?`, `${a} - ${a - b} = ${b}`]);
    } },
  ],

  // ---- なんじ なんぷん ----
  clock1: [
    { id: "ji", lv: 1, w: 3, make: (rng) => {
      const h = int(rng, 1, 12);
      return num("この とけいは なんじ?", h, ["みじかい（あかい）はりを みる。ながい はりが 12なら ちょうど", `みじかい はりが ${h}を さしている。${h}じ`], { unit: "じ", fig: clock(h * 60) });
    } },
    { id: "han", lv: 1, w: 3, make: (rng) => {
      const h = int(rng, 1, 12), n = (h % 12) + 1;
      return pick(rng, "この とけいは なんじ?", `${h}じはん`, [`${n}じはん`, `${h}じ`, `6じ ${h === 6 ? 5 : h}ふん`.replace("3ふん", "3ぷん").replace("4ふん", "4ぷん").replace("8ふん", "8ぷん")],
        [`みじかい はりは ${h}と ${n}の あいだ。まだ ${n}じに なって いない`, `ながい はりが 6だから はん。${h}じはん`], { fig: clock(h * 60 + 30) });
    } },
    { id: "go", lv: 2, w: 4, make: (rng) => {
      const h = int(rng, 1, 12), k = one(rng, [1, 2, 3, 4, 5, 7, 8, 9, 10, 11]), m = k * 5;
      return duo("この とけいは なんじ なんぷん?", [{ u: "じ" }, { u: fun(m) }], [h, m],
        [`みじかい はりで「なんじ」、ながい はりで「なんぷん」。ながい はりは 1つの すうじで 5ふん`, `ながい はりが ${k}だから 5とびで ${m}${fun(m)}。${h}じ ${m}${fun(m)}`], { fig: clock(h * 60 + m) });
    } },
    { id: "which", lv: 2, w: 2, make: (rng) => {
      const h = int(rng, 1, 12), k = one(rng, [2, 3, 4, 5, 7, 8, 9, 10]), t = h * 60 + k * 5;
      const swap = (k === 0 ? 12 : k) * 60 + (h % 12) * 5;
      const bad = [t + 60, t - 60, swap, t + 15].filter((x, i, a) => {
        const q = hm(x), o = hm(t);
        return !(q.h === o.h && q.m === o.m) && a.findIndex((y) => hm(y).h === q.h && hm(y).m === q.m) === i;
      }).slice(0, 3);
      return figs(rng, `${h}じ ${k * 5}${fun(k * 5)}の とけいは どれ?`, clock(t), bad.map((x) => clock(x)),
        (a) => [`ながい はりが ${k}を さして いる とけいを さがそう`, `みじかい はりが ${h}を すこし すぎて いる ${a}`]);
    } },
    { id: "bara", lv: 3, w: 2, make: (rng) => {
      const h = int(rng, 1, 12);
      let m = int(rng, 1, 58);
      if (m % 5 === 0) m += 1;
      return duo("この とけいは なんじ なんぷん?", [{ u: "じ" }, { u: fun(m) }], [h, m],
        [`ながい はりは、ちいさい めもり 1つで 1ぷん`, `${Math.floor(m / 5) * 5}${fun(Math.floor(m / 5) * 5)}から ${m % 5}つ すすんで ${m}${fun(m)}。${h}じ ${m}${fun(m)}`], { fig: clock(h * 60 + m) });
    } },
  ],

  // ---- かたち ----
  shape1: [
    { id: "nakama", lv: 1, w: 2, make: (rng) => {
      const k = one(rng, ["ball", "cyl", "box", "cube"]);
      const say = { ball: "ボール", cyl: "つつ", box: "はこ", cube: "さいころ" }[k];
      return figs(rng, `「${say}」の かたちは どれ?`, { t: "solid", k, c: int(rng, 0, 4) },
        shuffle(rng, ["ball", "cyl", "box", "cube", "cone"].filter((x) => x !== k)).slice(0, 3).map((x) => ({ t: "solid", k: x, c: int(rng, 0, 4) })),
        (a) => [{ ball: "どこから みても まるい", cyl: "うえと したが まるくて、よこは まっすぐ", box: "かどが あって、ほそながい", cube: "どの めんも ましかく" }[k], `${a}が「${say}」の かたち`]);
    } },
    { id: "koro", lv: 1, w: 1, make: (rng) => figs(rng, "どの むきに おいても ころころ ころがる ものは どれ?", { t: "solid", k: "ball", c: int(rng, 0, 4) },
      ["cyl", "box", "cube"].map((k) => ({ t: "solid", k, c: int(rng, 0, 4) })),
      (a) => ["たいらな ところが ひとつも ない かたちを さがそう", `${a}の ボールは どこを したに しても ころがる`]) },
    { id: "tsumu", lv: 1, w: 1, make: (rng) => figs(rng, "つみきの うえに つむと、おちて しまうのは どれ?", { t: "solid", k: "ball", c: int(rng, 0, 4) },
      ["cyl", "box", "cube"].map((k) => ({ t: "solid", k, c: int(rng, 0, 4) })),
      (a) => ["たいらな ところが ある かたちは つめる", `${a}は たいらな ところが ない`]) },
    { id: "utsusu", lv: 2, w: 2, make: (rng) => {
      const [k, ans, why] = one(rng, [["cyl", "circle", "つつの そこは まる"], ["box", "rect", "はこの そこは しかく"], ["triprism", "tri", "この つみきの そこは さんかく"]]);
      const all = [{ t: "flat", k: "circle" }, { t: "flat", k: "rect" }, { t: "flat", k: "tri" }];
      return figs(rng, "この つみきの そこを かみに うつすと、どの かたちに なる?", all.find((x) => x.k === ans), all.filter((x) => x.k !== ans),
        (a) => ["いろの こい ところが そこ", `${why}。${a}`], { fig: { t: "solid", k, c: int(rng, 0, 4), base: true } });
    } },
    { id: "ita", lv: 2, w: 2, make: (rng) => {
      const n = one(rng, [2, 3, 4, 5, 6, 8]), v = int(rng, 0, 2);
      return num("おなじ さんかくの いたを なんまい つかって いる?", n, [{ text: "せんを ひいて わけて みよう", fig: { t: "tiles", n, v, cut: true } }, `さんかくが ${n}まい`], { unit: "まい", fig: { t: "tiles", n, v } });
    } },
    { id: "count", lv: 1, w: 2, make: (rng) => {
      const k = one(rng, ["circle", "tri", "rect"]), say = { circle: "まる", tri: "さんかく", rect: "しかく" }[k];
      const g = { circle: int(rng, 2, 5), tri: int(rng, 2, 5), rect: int(rng, 2, 5) }, n = g[k];
      return num(`${say}は いくつ ある?`, n, ["おなじ かたちに しるしを つけながら かぞえよう", `${say}は ${n}こ`], { unit: "こ", fig: { t: "scatter", g, seed: int(rng, 1, 9999) } });
    } },
  ],

  // ---- おおきい かず ----
  big1: [
    { id: "blocks", lv: 1, w: 3, make: (rng) => {
      const t = int(rng, 2, 9), o = int(rng, 1, 9);
      return num("ぜんぶで いくつ?", t * 10 + o, [`10の まとまりと ばらを べつべつに かぞえよう`, `10が ${t}こで ${t * 10}。ばらが ${o}こ。${t * 10 + o}`], { fig: { t: "blocks", t10: t, o } });
    } },
    { id: "kousei", lv: 1, w: 2, make: (rng) => {
      const t = int(rng, 2, 9), o = int(rng, 1, 9);
      return num(`10が ${t}こと、1が ${o}こで いくつ?`, t * 10 + o, [{ text: `10が ${t}こで ${t * 10}`, fig: { t: "blocks", t10: t, o } }, `${t * 10}と ${o}で ${t * 10 + o}`]);
    } },
    { id: "hikaku", lv: 1, w: 2, make: (rng) => {
      const a = int(rng, 5, 9), b = int(rng, 1, a - 1), ans = a * 10 + b;
      return pick(rng, "いちばん おおきい かずは どれ?", ans, [b * 10 + a, (a - 1) * 10 + 9, a * 10 + Math.max(0, b - 1)],
        ["まず じゅうの くらいを くらべる。おなじなら いちの くらいを くらべる", `いちばん おおきいのは ${ans}`]);
    } },
    { id: "kurai", lv: 2, w: 1, make: (rng) => {
      const t = int(rng, 1, 9), o = (t + int(rng, 1, 8)) % 10, ten = rng() < 0.5;
      return num(`${t * 10 + o}の ${ten ? "じゅうの くらい" : "いちの くらい"}の すうじは?`, ten ? t : o, [`ひだりが じゅうの くらい、みぎが いちの くらい`, `${ten ? "ひだり" : "みぎ"}の すうじは ${ten ? t : o}`]);
    } },
    { id: "line", lv: 2, w: 3, make: (rng) => {
      const from = one(rng, [0, 10, 20, 40, 60, 80, 90]), v = from + int(rng, 1, 19);
      const at = v % 10 === 0 ? v + 3 : v;
      return num("やじるしの かずは いくつ?", at, ["1めもりは 1。ちかくの すうじから かぞえよう", `${Math.floor(at / 10) * 10}から ${at % 10}つ すすんで ${at}`], { fig: { t: "line", min: from, max: from + 20, step: 1, big: 10, at } });
    } },
    { id: "narabi", lv: 2, w: 3, make: (rng) => {
      const s = one(rng, [1, 1, 2, 5, 10, -1]), from = s === 10 ? int(rng, 2, 8) * 10 : s === 5 ? int(rng, 4, 18) * 5 : s === 2 ? int(rng, 10, 50) * 2 : int(rng, 37, 114);
      const seq = range(4, (i) => from + s * i), at = int(rng, 1, 2);
      return num(`${seq.map((x, i) => (i === at ? "□" : x)).join(" → ")}   □に はいる かずは?`, seq[at], [`いくつずつ ${s > 0 ? "ふえて" : "へって"} いるかを みる`, `${Math.abs(s)}ずつ ${s > 0 ? "ふえる" : "へる"}から ${seq[at]}`]);
    } },
    { id: "hyaku", lv: 3, w: 2, make: (rng) => {
      const k = int(rng, 1, 20), up = rng() < 0.6, d = up ? k : Math.min(k, 9);
      return num(`100より ${d} ${up ? "おおきい" : "ちいさい"} かずは?`, up ? 100 + d : 100 - d, [`100から ${d} ${up ? "すすむ" : "もどる"}`, `こたえは ${up ? 100 + d : 100 - d}`]);
    } },
    { id: "keisan", lv: 3, w: 3, make: (rng) => {
      const k = int(rng, 0, 3);
      if (k === 0) {
        const a = int(rng, 1, 8), b = int(rng, 1, 9 - a);
        return num(`${a * 10} + ${b * 10} = ?`, (a + b) * 10, [`10が ${a}こと ${b}こ`, `10が ${a + b}こで ${(a + b) * 10}`]);
      }
      if (k === 1) {
        const a = int(rng, 3, 9), b = int(rng, 1, a - 1);
        return num(`${a * 10} - ${b * 10} = ?`, (a - b) * 10, [`10が ${a}こから ${b}こ とる`, `10が ${a - b}こで ${(a - b) * 10}`]);
      }
      const t = int(rng, 2, 9), o = int(rng, 1, 8), p = int(rng, 1, 9 - o);
      if (k === 2) return num(`${t * 10 + o} + ${p} = ?`, t * 10 + o + p, [`いちの くらいだけ たす`, `${o} + ${p} = ${o + p}。だから ${t * 10 + o + p}`]);
      return num(`${t * 10 + o + p} - ${p} = ?`, t * 10 + o, [`いちの くらいだけ ひく`, `${o + p} - ${p} = ${o}。だから ${t * 10 + o}`]);
    } },
  ],
};
