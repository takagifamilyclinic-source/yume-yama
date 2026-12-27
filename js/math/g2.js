// 2年の算数。文は ぜんぶ ひらがな。
import { int, one, shuffle, num, duo, pick, figs, fun, hon, clock, hm } from "./util.js";
import { old, two } from "./g1.js";

const LEN = [["cm"], ["mm"]].map(([u]) => ({ u }));
const LD = [{ u: "L" }, { u: "dL" }];
const HM = (m) => [{ u: "じ" }, { u: fun(m) }];
const say = (t) => { const { h, m } = hm(t); return m ? `${h}じ ${m}${fun(m)}` : `${h}じ`; };

export const G2 = {
  "add-2digit": [
    { id: "calc", lv: 1, w: 6, make: old("add-2digit", (t, ans) => {
      const [a, b] = two(t), o = (a % 10) + (b % 10);
      return [
        { text: "いちの くらいから たす", fig: { t: "hissan", a, op: "+", b, show: 1 } },
        { text: `${a % 10} + ${b % 10} = ${o}。${o >= 10 ? "1 くりあがる。" : ""}つぎに じゅうの くらい`, fig: { t: "hissan", a, op: "+", b, show: 9 } },
        `こたえは ${ans}`,
      ];
    }) },
    { id: "bun", lv: 2, w: 3, make: (rng) => {
      const a = int(rng, 24, 68), b = int(rng, 15, 58);
      const [s, u] = one(rng, [
        [`${a}えんの えんぴつと ${b}えんの けしゴムを かいます。あわせて なんえん?`, "えん"],
        [`きのう ${a}ページ、きょう ${b}ページ よみました。あわせて なんページ?`, "ページ"],
        [`どんぐりを ${a}こ ひろいました。${b}こ もらうと、ぜんぶで なんこ?`, "こ"],
      ]);
      return num(s, a + b, [{ text: "あわせるから たしざん", fig: { t: "tape", p: [[a, ""], [b, ""]], all: "?" } }, `${a} + ${b} = ${a + b}`], { unit: u });
    } },
    { id: "ana", lv: 3, w: 1, make: (rng) => {
      const a = int(rng, 12, 58), b = int(rng, 11, 39);
      return num(`${a} + □ = ${a + b} の □は?`, b, [{ text: "ぜんぶから わかって いる ほうを ひく", fig: { t: "tape", p: [[a, ""], ["□", ""]], all: a + b } }, `${a + b} - ${a} = ${b}`]);
    } },
  ],
  "sub-2digit": [
    { id: "calc", lv: 1, w: 6, make: old("sub-2digit", (t, ans) => {
      const [a, b] = two(t), low = a % 10 < b % 10;
      return [
        { text: low ? `いちの くらいは ${a % 10}から ${b % 10}が ひけない。じゅうの くらいから 1 かりる` : "いちの くらいから ひく", fig: { t: "hissan", a, op: "-", b, show: 1 } },
        { text: `つぎに じゅうの くらい。こたえは ${ans}`, fig: { t: "hissan", a, op: "-", b, show: 9 } },
      ];
    }) },
    { id: "bun", lv: 2, w: 3, make: (rng) => {
      const a = int(rng, 45, 95), b = int(rng, 12, a - 12);
      const [s, u] = one(rng, [
        [`おりがみが ${a}まい あります。${b}まい つかうと、のこりは なんまい?`, "まい"],
        [`${a}ページの ほんを ${b}ページまで よみました。のこりは なんページ?`, "ページ"],
        [`あかい はなが ${a}${hon(a)}、しろい はなが ${b}${hon(b)}。ちがいは なんぼん?`, hon(a - b)],
      ]);
      return num(s, a - b, ["のこりや ちがいは ひきざん", `${a} - ${b} = ${a - b}`], { unit: u });
    } },
    { id: "ana", lv: 3, w: 1, make: (rng) => {
      const b = int(rng, 14, 48), c = int(rng, 11, 40);
      return num(`□ - ${b} = ${c} の □は?`, b + c, [{ text: "ひいた かずと のこりを あわせると もとの かず", fig: { t: "tape", p: [[b, ""], [c, ""]], all: "□" } }, `${b} + ${c} = ${b + c}`]);
    } },
  ],
  kuku: [
    { id: "calc", lv: 1, w: 6, make: (rng) => {
      const a = int(rng, 2, 9), b = int(rng, 2, 9);
      return num(`${a} × ${b} = ?`, a * b, [{ text: `${a}の だんの くく。${a} × ${b - 1} = ${a * (b - 1)} に ${a}を たす`, fig: { t: "array", r: a, c: b } }, `${a} × ${b} = ${a * b}`]);
    } },
    { id: "zu", lv: 1, w: 1, make: (rng) => {
      const a = int(rng, 2, 6), b = int(rng, 3, 8);
      return num(`1さらに ${a}こずつ、${b}さら あります。いちごは ぜんぶで なんこ?`, a * b, [`${a}この ${b}つぶん`, `${a} × ${b} = ${a * b}`], { unit: "こ", fig: { t: "plates", per: a, n: b } });
    } },
    { id: "bun", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 3, 9), b = int(rng, 3, 9);
      const [s, u] = one(rng, [
        [`1はこに クッキーが ${a}まい はいって います。${b}はこでは なんまい?`, "まい"],
        [`1だいに ${a}にん のれる のりものが ${b}だい あります。ぜんぶで なんにん のれる?`, "にん"],
        [`${a}cmの ${b}ばいの ながさは なんcm?`, "cm"],
      ]);
      return num(s, a * b, ["おなじ かずずつ あるから かけざん。1つぶんの かずが さき", `${a} × ${b} = ${a * b}`], { unit: u });
    } },
    { id: "ana", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 2, 9), b = int(rng, 2, 9);
      return num(`${a} × □ = ${a * b} の □は?`, b, [`${a}の だんを じゅんに いって みよう`, `${a} × ${b} = ${a * b}`]);
    } },
    { id: "fueru", lv: 3, w: 1, make: (rng) => {
      const a = int(rng, 3, 9), b = int(rng, 4, 8);
      return num(`${a} × ${b + 1} の こたえは、${a} × ${b} の こたえより いくつ おおきい?`, a, ["かける かずが 1 ふえると、こたえは かけられる かずだけ ふえる", `${a * (b + 1)} - ${a * b} = ${a}`]);
    } },
    { id: "kae", lv: 3, w: 1, make: (rng) => {
      let a = int(rng, 3, 9), b = int(rng, 3, 9);
      if (a === b) b = b === 9 ? 4 : b + 1;
      const same = `${b} × ${a}`, bad = [`${a} × ${b === 9 ? 8 : b + 1}`, `${b} × ${a === 9 ? 8 : a + 1}`, `${a} + ${b}`];
      return pick(rng, `${a} × ${b} と こたえが おなじに なるのは どれ?`, same, bad, ["じゅんばんを いれかえても こたえは おなじ", `${a} × ${b} = ${same} = ${a * b}`]);
    } },
  ],

  // ---- ながさ ----
  length2: [
    { id: "yomu", lv: 1, w: 3, make: (rng) => {
      const c = int(rng, 2, 9), m = int(rng, 1, 9);
      return duo("ながさは なんcm なんmm?", LEN, [c, m], ["おおきい めもりは 1cm、ちいさい めもりは 1mm", `おおきい めもりが ${c}つと、ちいさい めもりが ${m}つ。${c}cm ${m}mm`], { fig: { t: "ruler", mm: c * 10 + m, k: one(rng, ["pencil", "tape", "crayon"]) } });
    } },
    { id: "tani", lv: 1, w: 2, make: (rng) => {
      const [s, u] = one(rng, [["えんぴつの ながさは 17□", "cm"], ["ノートの あつさは 4□", "mm"], ["こくばんの よこの ながさは 4□", "m"], ["つくえの よこの ながさは 65□", "cm"], ["プールの たての ながさは 25□", "m"], ["けしゴムの あつさは 12□", "mm"], ["はがきの よこの ながさは 10□", "cm"], ["ろうかの はばは 3□", "m"], ["こめつぶの ながさは 5□", "mm"]]);
      return pick(rng, `${s}   □に はいる たんいは?`, u, ["mm", "cm", "m"], ["1mmは とても ちいさい。1mは りょうてを ひろげた くらい", `こたえは ${u}`], { keep: ["mm", "cm", "m"] });
    } },
    { id: "mm", lv: 2, w: 2, make: (rng) => {
      const c = int(rng, 2, 14), m = int(rng, 1, 9);
      return num(`${c}cm ${m}mm は なんmm?`, c * 10 + m, ["1cmは 10mm", `${c}cmは ${c * 10}mm。${c * 10}と ${m}で ${c * 10 + m}mm`], { unit: "mm" });
    } },
    { id: "cm", lv: 2, w: 1, make: (rng) => {
      const c = int(rng, 2, 14), m = int(rng, 1, 9);
      return duo(`${c * 10 + m}mm は なんcm なんmm?`, LEN, [c, m], ["10mmで 1cm", `10mmが ${c}こで ${c}cm。のこりは ${m}mm`]);
    } },
    { id: "m", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 1, 6), b = one(rng, [5, 8, 20, 35, 40, 60, 75, 90]);
      return num(`${a}m ${b}cm は なんcm?`, a * 100 + b, ["1mは 100cm", `${a}mは ${a * 100}cm。あわせて ${a * 100 + b}cm`], { unit: "cm" });
    } },
    { id: "tasu", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 2, 8), b = int(rng, 1, 8), c = int(rng, 1, 7), d = int(rng, 1, 9 - b);
      return duo(`${a}cm ${b}mm + ${c}cm ${d}mm = ?`, LEN, [a + c, b + d], ["cmどうし、mmどうしを たす", `${a} + ${c} = ${a + c}、${b} + ${d} = ${b + d}`]);
    } },
    { id: "kuri", lv: 3, w: 2, make: (rng) => {
      const a = int(rng, 2, 7), b = int(rng, 3, 9), c = int(rng, 1, 6), d = int(rng, 11 - b, 9);
      return duo(`${a}cm ${b}mm + ${c}cm ${d}mm = ?`, LEN, [a + c + 1, b + d - 10], ["mmどうしを たして 10に なったら 1cmに かえる", `${b} + ${d} = ${b + d}mm は 1cm ${b + d - 10}mm。あわせて ${a + c + 1}cm ${b + d - 10}mm`]);
    } },
    { id: "hiku", lv: 3, w: 1, make: (rng) => {
      const a = int(rng, 6, 12), c = int(rng, 2, a - 3), d = int(rng, 1, 9);
      return duo(`${a}cm - ${c}cm ${d}mm = ?`, LEN, [a - c - 1, 10 - d], [`${a}cmを ${a - 1}cm 10mm に かえて ひく`, `${a - 1} - ${c} = ${a - 1 - c}、10 - ${d} = ${10 - d}`]);
    } },
  ],

  // ---- かさ ----
  volume2: [
    { id: "yomu", lv: 1, w: 3, make: (rng) => {
      const a = int(rng, 1, 3), b = int(rng, 1, 6);
      return duo("みずの かさは なんL なんdL?", LD, [a, b], ["おおきい ますは 1L、ちいさい ますは 1dL", `1Lますが ${a}つと 1dLますが ${b}つ。${a}L ${b}dL`], { fig: { t: "masu2", l: a, d: b } });
    } },
    { id: "memori", lv: 1, w: 2, make: (rng) => {
      const b = int(rng, 2, 9);
      return num("1Lますに はいって いる みずは なんdL?", b, ["1Lを 10こに わけた めもり。1めもりは 1dL", `${b}めもりだから ${b}dL`], { unit: "dL", fig: { t: "masu", full: 0, part: b } });
    } },
    { id: "tani", lv: 1, w: 2, make: (rng) => {
      const [s, u] = one(rng, [["きゅうしょくの ぎゅうにゅう 1ぽんは 200□", "mL"], ["バケツに はいる みずは 8□", "L"], ["コップに はいる みずは 2□", "dL"], ["おふろに はいる みずは 200□", "L"], ["おちゃの ペットボトルは 500□", "mL"], ["やかんに はいる みずは 2□", "L"], ["めぐすりの ちいさい いれものは 5□", "mL"]]);
      return pick(rng, `${s}   □に はいる たんいは?`, u, ["mL", "dL", "L"], ["1Lは おおきい ぎゅうにゅうパック 1つぶん。1dLは その 10ぶんの1", `こたえは ${u}`], { keep: ["mL", "dL", "L"] });
    } },
    { id: "dl", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 1, 8), b = int(rng, 1, 9);
      return num(`${a}L ${b}dL は なんdL?`, a * 10 + b, ["1Lは 10dL", `${a}Lは ${a * 10}dL。あわせて ${a * 10 + b}dL`], { unit: "dL" });
    } },
    { id: "ld", lv: 2, w: 1, make: (rng) => {
      const a = int(rng, 1, 8), b = int(rng, 1, 9);
      return duo(`${a * 10 + b}dL は なんL なんdL?`, LD, [a, b], ["10dLで 1L", `10dLが ${a}こで ${a}L。のこりは ${b}dL`]);
    } },
    { id: "ml", lv: 2, w: 2, make: (rng) => {
      if (rng() < 0.4) { const a = int(rng, 2, 6); return num(`${a}L は なんmL?`, a * 1000, ["1Lは 1000mL", `1000が ${a}こで ${a * 1000}mL`], { unit: "mL" }); }
      const a = int(rng, 2, 9);
      return num(`${a}dL は なんmL?`, a * 100, ["1dLは 100mL", `100が ${a}こで ${a * 100}mL`], { unit: "mL" });
    } },
    { id: "tasu", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 1, 5), b = int(rng, 1, 7), c = int(rng, 1, 4), d = int(rng, 1, 9 - b);
      return duo(`${a}L ${b}dL + ${c}L ${d}dL = ?`, LD, [a + c, b + d], ["Lどうし、dLどうしを たす", `${a} + ${c} = ${a + c}、${b} + ${d} = ${b + d}`]);
    } },
    { id: "kuri", lv: 3, w: 2, make: (rng) => {
      const a = int(rng, 1, 5), b = int(rng, 4, 9), d = int(rng, 11 - b, 9);
      return duo(`${a}L ${b}dL + ${d}dL = ?`, LD, [a + 1, b + d - 10], ["dLどうしを たして 10に なったら 1Lに かえる", `${b} + ${d} = ${b + d}dL は 1L ${b + d - 10}dL。あわせて ${a + 1}L ${b + d - 10}dL`]);
    } },
    { id: "hikaku", lv: 3, w: 1, make: (rng) => {
      const a = int(rng, 2, 6), b = a * 10 + one(rng, [-4, -2, 2, 5]), L = `${a}L`, D = `${b}dL`;
      return pick(rng, `${L}と ${D}、おおいのは どちら?`, b > a * 10 ? D : L, [b > a * 10 ? L : D, "おなじ"], ["おなじ たんいに そろえて くらべる", `${a}Lは ${a * 10}dL。だから おおいのは ${b > a * 10 ? D : L}`]);
    } },
  ],

  // ---- じこくと じかん ----
  time2: [
    { id: "kihon", lv: 1, w: 1, make: (rng) => {
      const [s, a, u, why] = one(rng, [["1じかんは なんぷん?", 60, "ぷん", "ながい はりが 1まわりする じかん"], ["1にちは なんじかん?", 24, "じかん", "ごぜんが 12じかん、ごごが 12じかん"], ["ごぜんは なんじかん?", 12, "じかん", "よなかの 0じから しょうごまで"]]);
      return num(s, a, [why, `こたえは ${a}${u}`], { unit: u });
    } },
    { id: "nanpun", lv: 1, w: 3, make: (rng) => {
      const h = int(rng, 1, 11), a = int(rng, 0, 7) * 5, b = a + int(rng, 1, (55 - a) / 5) * 5;
      return num("ひだりの とけいから みぎの とけいまで なんぷん?", b - a, ["ながい はりが どれだけ すすんだかを みる。すうじ 1つで 5ふん", `すうじ ${(b - a) / 5}つぶん すすんだ。${b - a}${fun(b - a)}`], { unit: fun(b - a), fig: { t: "clocks", a: clock(h * 60 + a), b: clock(h * 60 + b) } });
    } },
    { id: "ato", lv: 2, w: 3, make: (rng) => {
      const h = int(rng, 1, 11), a = int(rng, 0, 7) * 5, k = int(rng, 2, Math.max(2, (55 - a) / 5)) * 5, t = h * 60 + a, r = hm(t + k);
      return duo(`この とけいの ${k}${fun(k)} あとは なんじ なんぷん?`, HM(r.m), [r.h, r.m], [`ながい はりを ${k / 5}つぶん すすめる`, `${say(t)}の ${k}${fun(k)} あとは ${say(t + k)}`], { fig: clock(t) });
    } },
    { id: "jikan", lv: 2, w: 2, make: (rng) => {
      const m = int(rng, 1, 11) * 5;
      if (rng() < 0.5) return num(`1じかん ${m}${fun(m)}は なんぷん?`, 60 + m, ["1じかんは 60ぷん", `60 + ${m} = ${60 + m}`], { unit: "ぷん" });
      return duo(`${60 + m}${fun(60 + m)}は なんじかん なんぷん?`, [{ u: "じかん" }, { u: fun(m) }], [1, m], ["60ぷんで 1じかん", `${60 + m} - 60 = ${m}。1じかん ${m}${fun(m)}`]);
    } },
    { id: "gogo", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 7, 11), b = int(rng, 1, 5);
      return num(`ごぜん ${a}じから ごご ${b}じまでは なんじかん?`, 12 - a + b, [`しょうご（12じ）で わけて かんがえる`, `12じまで ${12 - a}じかん、そのあと ${b}じかん。あわせて ${12 - a + b}じかん`], { unit: "じかん" });
    } },
    { id: "koeru", lv: 3, w: 2, make: (rng) => {
      const h = int(rng, 1, 11), a = int(rng, 7, 11) * 5, k = int(rng, (65 - a) / 5, 8) * 5, t = h * 60 + a, r = hm(t + k);
      return duo(`この とけいの ${k}${fun(k)} あとは なんじ なんぷん?`, HM(r.m), [r.h, r.m], [`つぎの ちょうどの じこくまで あと ${60 - a}${fun(60 - a)}`, `のこりの ${k - 60 + a}${fun(k - 60 + a)}を すすめて ${say(t + k)}`], { fig: clock(t) });
    } },
    { id: "mae", lv: 3, w: 2, make: (rng) => {
      const h = int(rng, 2, 12), a = int(rng, 4, 11) * 5, k = int(rng, 1, a / 5 - 1) * 5, t = h * 60 + a, r = hm(t - k);
      return duo(`この とけいの ${k}${fun(k)} まえは なんじ なんぷん?`, HM(r.m), [r.h, r.m], [`ながい はりを ${k / 5}つぶん もどす`, `${say(t)}の ${k}${fun(k)} まえは ${say(t - k)}`], { fig: clock(t) });
    } },
  ],

  // ---- さんかくけいと しかくけい ----
  shape2: [
    { id: "doko", lv: 1, w: 3, make: (rng) => {
      const tri = rng() < 0.5, name = tri ? "さんかくけい" : "しかくけい";
      const v = () => int(rng, 0, 3);
      return figs(rng, `${name}は どれ?`, { t: "poly", k: tri ? "tri" : "quad", v: v() },
        shuffle(rng, [{ t: "poly", k: tri ? "tri" : "quad", v: v(), bad: "open" }, { t: "poly", k: tri ? "tri" : "quad", v: v(), bad: "curve" }, { t: "poly", k: tri ? "quad" : "tri", v: v() }, { t: "poly", k: "penta", v: v() }]).slice(0, 3),
        (a) => [`${tri ? "3" : "4"}ぼんの まっすぐな せんで かこまれた かたち。すきまや まがった せんは だめ`.replace("4ぼん", "4ほん"), `${a}が ${name}`]);
    } },
    { id: "kazu", lv: 1, w: 1, make: (rng) => {
      const [s, n, k] = one(rng, [["さんかくけいの へんは いくつ?", 3, "tri"], ["さんかくけいの ちょうてんは いくつ?", 3, "tri"], ["しかくけいの へんは いくつ?", 4, "quad"], ["しかくけいの ちょうてんは いくつ?", 4, "quad"]]);
      return num(s, n, ["まわりの まっすぐな せんが へん、かどの てんが ちょうてん", { text: `かぞえると ${n}つ`, fig: { t: "poly", k, v: 0, names: true } }]);
    } },
    { id: "chokkaku", lv: 2, w: 3, make: (rng) => {
      const at = int(rng, 0, 3), k = ["ア", "イ", "ウ", "エ"];
      return pick(rng, "ちょっかくの かどは どれ?", k[at], k, ["ちょっかくは、おりがみの かどと ぴったり おなじ かたち", `ぴったり かさなるのは ${k[at]}`], { keep: k, fig: { t: "corners", at, turn: int(rng, 0, 7) } });
    } },
    { id: "namae", lv: 2, w: 3, make: (rng) => {
      const all = [["rect", "ちょうほうけい", "4つの かどが ぜんぶ ちょっかくの しかくけい"], ["square", "せいほうけい", "かどが ぜんぶ ちょっかくで、へんの ながさが ぜんぶ おなじ"], ["rtri", "ちょっかくさんかくけい", "ちょっかくの かどが ある さんかくけい"]];
      const [k, name, why] = one(rng, all);
      // せいほうけいも かどが ぜんぶ ちょっかく。ちょうほうけいを きく ときは まぜない
      const bads = shuffle(rng, { rect: ["rtri", "para", "tri"], square: ["rect", "para", "rtri", "tri"], rtri: ["rect", "para", "tri", "square"] }[k]).slice(0, 3);
      return figs(rng, `${name}は どれ?`, { t: "poly", k, v: int(rng, 0, 3), sq: true }, bads.map((x) => ({ t: "poly", k: x, v: int(rng, 0, 3), sq: true })), (a) => [why, `${a}が ${name}`]);
    } },
    { id: "hen", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 3, 9), b = a + int(rng, 1, 6), side = rng() < 0.5;
      return num("ちょうほうけいの アの ながさは なんcm?", side ? a : b, ["ちょうほうけいの むかいあって いる へんは おなじ ながさ", `むかいの へんと おなじ ${side ? a : b}cm`], { unit: "cm", fig: { t: "rect", w: b, h: a, ask: side ? "h" : "w" } });
    } },
    { id: "mawari", lv: 3, w: 2, make: (rng) => {
      const sq = rng() < 0.4, a = int(rng, 3, 9), b = sq ? a : a + int(rng, 1, 6);
      return num(`${sq ? "せいほうけい" : "ちょうほうけい"}の まわりの ながさは なんcm?`, 2 * (a + b), [sq ? "4つの へんは ぜんぶ おなじ ながさ" : "むかいあう へんは おなじ ながさ。4つの へんを ぜんぶ たす", sq ? `${a} × 4 = ${4 * a}` : `${a} + ${b} + ${a} + ${b} = ${2 * (a + b)}`], { unit: "cm", fig: { t: "rect", w: b, h: a } });
    } },
    { id: "hako", lv: 3, w: 2, make: (rng) => {
      const [s, n, why] = one(rng, [["めんは いくつ?", 6, "うえと した、まえと うしろ、みぎと ひだり"], ["へんは いくつ?", 12, "うえに 4つ、したに 4つ、たてに 4つ"], ["ちょうてんは いくつ?", 8, "うえに 4つ、したに 4つ"]]);
      return num(`はこの かたちの ${s}`, n, [`みえない ところも かぞえよう`, `${why}。ぜんぶで ${n}`], { fig: { t: "solid", k: "box", c: int(rng, 0, 4), see: true } });
    } },
  ],

  // ---- ぶんすう ----
  frac2: [
    { id: "yomu", lv: 1, w: 3, make: (rng) => {
      const d = one(rng, [2, 3, 4, 8]);
      return pick(rng, "いろの ついた ところは もとの おおきさの どれだけ?", `1/${d}`, [2, 3, 4, 8].map((x) => `1/${x}`), ["おなじ おおきさに いくつに わけたかを かぞえる", `${d}つに わけた 1つぶんだから 1/${d}`], { keep: ["1/2", "1/3", "1/4", "1/8"], fig: { t: "frac", k: one(rng, ["bar", "circle", "square"]), n: 1, d } });
    } },
    { id: "dore", lv: 2, w: 2, make: (rng) => {
      const d = one(rng, [2, 3, 4]), k = one(rng, ["bar", "circle"]);
      return figs(rng, `1/${d}の おおきさに いろを ぬったのは どれ?`, { t: "frac", k, n: 1, d }, [{ t: "frac", k, n: 1, d, uneven: true }, { t: "frac", k, n: 1, d: d === 4 ? 8 : d + 1 }, { t: "frac", k, n: 1, d: d === 2 ? 4 : d === 3 ? 2 : 3 }],
        (a) => ["おなじ おおきさに わけて いるかを たしかめる", `おなじ おおきさに ${d}つに わけた 1つぶんは ${a}`]);
    } },
    { id: "ikutsu", lv: 2, w: 1, make: (rng) => {
      const d = one(rng, [2, 3, 4, 8]);
      return num(`1/${d}を いくつ あつめると、もとの おおきさに なる?`, d, [{ text: "わけた かずだけ あつめる", fig: { t: "frac", k: "bar", n: d, d } }, `${d}つ`]);
    } },
    { id: "kosuu", lv: 3, w: 3, make: (rng) => {
      const d = one(rng, [2, 3, 4]), k = int(rng, 2, 6), n = d * k;
      return num(`${n}この 1/${d}は なんこ?`, k, [{ text: `${n}こを おなじ かずずつ ${d}つに わける`, fig: { t: "plates", per: k, n: d } }, `1つぶんは ${k}こ`], { unit: "こ" });
    } },
    { id: "han", lv: 1, w: 1, make: (rng) => {
      const k = int(rng, 2, 9);
      return num(`${2 * k}この はんぶんは なんこ?`, k, [{ text: "はんぶんは、おなじ かずずつ 2つに わけた 1つぶん", fig: { t: "plates", per: k, n: 2 } }, `${k}こ`], { unit: "こ" });
    } },
  ],
};
