// 3年の算数。漢字は 小3まで。
import { int, one, shuffle, num, duo, fracAns, pick, figs, clock, hm, dec, range } from "./util.js";
import { old, two } from "./g1.js";

const KM = [{ u: "km" }, { u: "m" }];
const KG = [{ u: "kg" }, { u: "g" }];
const HM = [{ u: "時" }, { u: "分" }];
const say = (t) => { const { h, m } = hm(t); return m ? `${h}時${m}分` : `${h}時`; };
const place = ["一", "十", "百", "千"];

// ひっ算の とちゅうを 1けたずつ
const colSteps = (op) => (t, ans) => {
  const [a, b] = two(t);
  return [
    { text: `位を そろえて、一の位から 計算する`, fig: { t: "hissan", a, op, b, show: 1 } },
    { text: op === "+" ? "くり上がりを わすれずに たす" : "ひけない ときは、となりの 位から 1 かりる", fig: { t: "hissan", a, op, b, show: 9 } },
    `答えは ${ans}`,
  ];
};
const graphs = [
  ["すきな くだもの", ["りんご", "みかん", "ぶどう", "いちご"], "人"],
  ["すきな 遊び", ["おにごっこ", "ドッジ", "なわとび", "サッカー"], "人"],
  ["かりた 本の 数", ["月", "火", "水", "木", "金"], "さつ"],
  ["ひろった どんぐり", ["ゆい", "はると", "みお", "そうた"], "こ"],
  ["通った 車の 数", ["バス", "トラック", "タクシー", "オートバイ"], "台"],
];
export function makeBar(rng, steps = [1, 2, 5, 10]) {
  const [title, labels, unit] = one(rng, graphs), step = one(rng, steps);
  const ks = shuffle(rng, range(8, (i) => i + 2)).slice(0, labels.length);
  return { t: "bar", title, labels, values: ks.map((k) => k * step), step, unit };
}
const word = (rng, list) => one(rng, list);

export const G3 = {
  "div-basic": [
    { id: "calc", lv: 1, w: 5, make: (rng) => {
      const b = int(rng, 2, 9), q = int(rng, 2, 9);
      return num(`${b * q} ÷ ${b} = ?`, q, [`${b}の だんの 九九で ${b * q}に なる ところを さがす`, `${b} × ${q} = ${b * q}。だから ${q}`]);
    } },
    { id: "wakeru", lv: 2, w: 3, make: (rng) => {
      const b = int(rng, 3, 9), q = int(rng, 2, 9);
      const [s, u] = word(rng, [
        [`あめが ${b * q}こ あります。${b}人で 同じ 数ずつ 分けると、1人分は 何こ?`, "こ"],
        [`${b * q}cmの リボンを ${b}本に 同じ 長さで 切ります。1本は 何cm?`, "cm"],
        [`カードが ${b * q}まい あります。${b}人で 同じ 数ずつ 分けると、1人分は 何まい?`, "まい"],
      ]);
      return num(s, q, [{ text: "同じ 数ずつ 分けるから わり算", fig: { t: "tape", p: range(Math.min(b, 9), () => [q, ""]), all: b * q, eq: true } }, `${b * q} ÷ ${b} = ${q}`], { unit: u });
    } },
    { id: "nannin", lv: 2, w: 3, make: (rng) => {
      const b = int(rng, 3, 9), q = int(rng, 2, 9);
      const [s, u] = word(rng, [
        [`いちごが ${b * q}こ あります。1人に ${b}こずつ 分けると、何人に 分けられる?`, "人"],
        [`${b * q}ページの 本を 1日に ${b}ページずつ 読むと、何日で 読み終わる?`, "日"],
        [`花が ${b * q}本 あります。${b}本ずつ たばに すると、花たばは いくつ できる?`, "つ"],
      ]);
      return num(s, q, [`${b * q}の 中に ${b}が いくつ 分 あるかを 考える`, `${b * q} ÷ ${b} = ${q}`], { unit: u });
    } },
    { id: "zero", lv: 2, w: 1, make: (rng) => {
      const a = int(rng, 2, 9);
      const [s, r, why] = one(rng, [[`0 ÷ ${a} = ?`, 0, `0こを ${a}人で 分けても 1人分は 0こ`], [`${a} ÷ ${a} = ?`, 1, `${a}こを ${a}人で 分けると 1人分は 1こ`], [`${a} ÷ 1 = ?`, a, `${a}こを 1人で もらうと ぜんぶ 自分の もの`]]);
      return num(s, r, ["あめを 分ける ところを 思いうかべよう", why]);
    } },
    { id: "bai", lv: 3, w: 2, make: (rng) => {
      const b = int(rng, 2, 8), q = int(rng, 2, 9);
      return num(`赤い テープは ${b * q}m、白い テープは ${b}m。赤は 白の 何倍?`, q, [{ text: "白を 1つ分と 見て、いくつ分かを 考える", fig: { t: "tape", p: range(q, () => [b, ""]), all: b * q, eq: true } }, `${b * q} ÷ ${b} = ${q}`], { unit: "倍" });
    } },
  ],
  "add-3digit": [
    { id: "calc", lv: 1, w: 6, make: old("add-3digit", colSteps("+")) },
    { id: "bun", lv: 2, w: 3, make: (rng) => {
      const a = int(rng, 128, 585), b = int(rng, 115, 395);
      const [s, u] = word(rng, [
        [`${a}円の 本と ${b}円の ノートを 買います。代金は 何円?`, "円"],
        [`午前に ${a}人、午後に ${b}人が 来ました。合わせて 何人?`, "人"],
        [`${a}ページまで 読みました。あと ${b}ページ あります。この 本は 何ページ?`, "ページ"],
      ]);
      return num(s, a + b, [{ text: "合わせるから たし算", fig: { t: "tape", p: [[a, ""], [b, ""]], all: "?" } }, `${a} + ${b} = ${a + b}`], { unit: u });
    } },
    { id: "yon", lv: 3, w: 2, make: (rng) => {
      const a = int(rng, 1200, 6800), b = int(rng, 1100, 3100);
      return num(`${a} + ${b} = ?`, a + b, colSteps("+")(`${a} ${b}`, a + b));
    } },
  ],
  "sub-3digit": [
    { id: "calc", lv: 1, w: 5, make: old("sub-3digit", colSteps("-")) },
    { id: "zero", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 3, 9) * 100 + int(rng, 0, 6), b = int(rng, 117, 289);
      return num(`${a} - ${b} = ?`, a - b, colSteps("-")(`${a} ${b}`, a - b));
    } },
    { id: "bun", lv: 2, w: 3, make: (rng) => {
      const b = int(rng, 126, 478), pay = b < 480 ? 500 : 1000, a = int(rng, b + 60, b + 420);
      const [s, x, u] = word(rng, [
        [`${b}円の おかしを 買って ${pay}円 出しました。おつりは 何円?`, pay, "円"],
        [`${a}ページの 本を ${b}ページまで 読みました。のこりは 何ページ?`, a, "ページ"],
        [`赤い 花が ${a}本、白い 花が ${b}本 あります。ちがいは 何本?`, a, "本"],
      ]);
      return num(s, x - b, ["のこりや ちがいは ひき算", `${x} - ${b} = ${x - b}`], { unit: u });
    } },
    { id: "yon", lv: 3, w: 1, make: (rng) => {
      const a = int(rng, 4000, 9500), b = int(rng, 1200, 3800);
      return num(`${a} - ${b} = ?`, a - b, colSteps("-")(`${a} ${b}`, a - b));
    } },
  ],
  "mul-2x1": [
    { id: "calc", lv: 1, w: 5, make: old("mul-2x1", (t, ans) => {
      const [a, b] = two(t), o = a % 10, d = a - o;
      return [`${a}を ${d}と ${o}に 分けて かける`, `${d} × ${b} = ${d * b}、${o} × ${b} = ${o * b}。合わせて ${ans}`];
    }) },
    { id: "ju", lv: 1, w: 1, make: (rng) => {
      const a = int(rng, 2, 9), b = int(rng, 2, 9), k = one(rng, [10, 100]);
      return num(`${a * k} × ${b} = ?`, a * k * b, [`${k}が ${a}この まとまりで 考える`, `${a} × ${b} = ${a * b}。${k}が ${a * b}こで ${a * b * k}`]);
    } },
    { id: "bun", lv: 2, w: 3, make: (rng) => {
      const a = int(rng, 13, 89), b = int(rng, 3, 9);
      const [s, u] = word(rng, [
        [`1こ ${a}円の おかしを ${b}こ 買います。代金は 何円?`, "円"],
        [`1箱に ${a}こずつ 入った みかんが ${b}箱 あります。みかんは 全部で 何こ?`, "こ"],
        [`1しゅう ${a}mの コースを ${b}しゅう 走ります。全部で 何m?`, "m"],
      ]);
      return num(s, a * b, ["同じ 数の ${b}つ分だから かけ算".replace("${b}", b), `${a} × ${b} = ${a * b}`], { unit: u });
    } },
    { id: "san", lv: 3, w: 2, make: (rng) => {
      const a = int(rng, 112, 489), b = int(rng, 2, 9), h = Math.floor(a / 100) * 100, r = a - h;
      return num(`${a} × ${b} = ?`, a * b, [`${a}を ${h}と ${r}に 分けて かける`, `${h} × ${b} = ${h * b}、${r} × ${b} = ${r * b}。合わせて ${a * b}`]);
    } },
  ],

  // ---- あまりの ある わり算 ----
  divrem: [
    { id: "calc", lv: 1, w: 6, make: (rng) => {
      const b = int(rng, 3, 9), q = int(rng, 2, 9), r = int(rng, 1, b - 1), a = b * q + r;
      return duo(`${a} ÷ ${b} = ?`, [{}, { pre: "あまり" }], [q, r], [`${b}の だんで、${a}を こえない いちばん 大きい 数を さがす`, `${b} × ${q} = ${b * q}。${a} - ${b * q} = ${r}`, `${q} あまり ${r}（あまりは わる数の ${b}より 小さい）`]);
    } },
    { id: "wakeru", lv: 2, w: 3, make: (rng) => {
      const b = int(rng, 3, 8), q = int(rng, 3, 8), r = int(rng, 1, b - 1), a = b * q + r;
      return duo(`クッキーが ${a}まい あります。1人に ${b}まいずつ 分けると、何人に 分けられて 何まい あまる?`, [{ u: "人" }, { pre: "あまり", u: "まい" }], [q, r], [`式は ${a} ÷ ${b}`, `${b} × ${q} = ${b * q}。${a} - ${b * q} = ${r}`]);
    } },
    { id: "machigai", lv: 2, w: 1, make: (rng) => {
      const b = int(rng, 4, 9), q = int(rng, 3, 8), r = int(rng, 1, b - 2), a = b * q + r;
      return pick(rng, `${a} ÷ ${b} の 答えで 正しいのは どれ?`, `${q} あまり ${r}`, [`${q - 1} あまり ${r + b}`, `${q} あまり ${r + 1}`, `${q + 1} あまり ${r}`], ["あまりが わる数より 小さいかを たしかめる", `${b} × ${q} + ${r} = ${a} だから 正しい`]);
    } },
    { id: "hako", lv: 3, w: 2, make: (rng) => {
      const b = int(rng, 4, 8), q = int(rng, 4, 8), r = int(rng, 1, b - 1), a = b * q + r;
      const [s, u] = word(rng, [[`${a}人が 長いすに ${b}人ずつ すわります。全員が すわるには、長いすは いくつ いる?`, "つ"], [`ボールが ${a}こ あります。1箱に ${b}こずつ 入れます。全部 入れるには 何箱 いる?`, "箱"]]);
      return num(s, q + 1, [`${a} ÷ ${b} = ${q} あまり ${r}。あまった 分は どう する?`, `あまりの ${r}にも もう 1つ いる。${q} + 1 = ${q + 1}`], { unit: u });
    } },
    { id: "tashikame", lv: 3, w: 2, make: (rng) => {
      const b = int(rng, 3, 9), q = int(rng, 3, 9), r = int(rng, 1, b - 1);
      return num(`□ ÷ ${b} = ${q} あまり ${r} の □は?`, b * q + r, ["わる数 × 答え + あまり で もとの 数に もどる", `${b} × ${q} + ${r} = ${b * q + r}`]);
    } },
  ],

  // ---- 時こくと 時間 ----
  time3: [
    { id: "tani", lv: 1, w: 1, make: (rng) => {
      const [s, u] = one(rng, [["50mを 走るのに かかる 時間は 10□", "秒"], ["きゅう食を 食べる 時間は 35□", "分"], ["1日に ねる 時間は 9□", "時間"], ["歯を みがく 時間は 3□", "分"], ["しんごうが 青に なって いる 時間は 30□", "秒"], ["遠足に 行って いた 時間は 6□", "時間"]]);
      return pick(rng, `${s}   □に 入る たんいは?`, u, ["秒", "分", "時間"], ["1秒は「1」と 数える くらいの 短い 時間", `答えは ${u}`], { keep: ["秒", "分", "時間"] });
    } },
    { id: "byou", lv: 1, w: 2, make: (rng) => {
      const a = int(rng, 1, 4), b = int(rng, 1, 11) * 5;
      return num(`${a}分${b}秒は 何秒?`, a * 60 + b, ["1分は 60秒", `${a}分は ${a * 60}秒。${a * 60} + ${b} = ${a * 60 + b}`], { unit: "秒" });
    } },
    { id: "funbyou", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 1, 3), b = int(rng, 1, 11) * 5;
      return duo(`${a * 60 + b}秒は 何分何秒?`, [{ u: "分" }, { u: "秒" }], [a, b], ["60秒で 1分。60が いくつ 入るかを 考える", `60が ${a}つで ${a * 60}。のこりは ${b}秒`]);
    } },
    { id: "ato", lv: 2, w: 3, make: (rng) => {
      const h = int(rng, 1, 11), a = int(rng, 5, 11) * 5, k = int(rng, (65 - a) / 5, 10) * 5, t = h * 60 + a, r = hm(t + k);
      return duo(`この 時こくの ${k}分後は 何時何分?`, HM, [r.h, r.m], [`${(h % 12) + 1}時まで あと ${60 - a}分`, `のこりの ${k - 60 + a}分を 進めて ${say(t + k)}`], { fig: clock(t) });
    } },
    { id: "kan", lv: 2, w: 3, make: (rng) => {
      const h = int(rng, 1, 10), a = int(rng, 6, 11) * 5, b = int(rng, 1, 10) * 5, t1 = h * 60 + a, t2 = (h + 1) * 60 + b;
      if (t2 - t1 >= 60) return duo("家を 出てから えきに 着くまで 何時間何分?", [{ u: "時間" }, { u: "分" }], [1, t2 - t1 - 60].map((x) => x), [`${say(t1)}から 1時間後は ${say(t1 + 60)}`, `そこから ${t2 - t1 - 60}分で ${say(t2)}`], { fig: { t: "clocks", a: clock(t1, { cap: "家を 出た" }), b: clock(t2, { cap: "着いた" }) } });
      return num("家を 出てから 学校に 着くまで 何分?", t2 - t1, [`${h + 1}時までの 時間と、そのあとの 時間に 分ける`, `${60 - a}分と ${b}分で ${t2 - t1}分`], { unit: "分", fig: { t: "clocks", a: clock(t1, { cap: "家を 出た" }), b: clock(t2, { cap: "着いた" }) } });
    } },
    { id: "tasu", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 5, 11) * 5, b = int(rng, Math.floor((65 - a) / 5) + 0, 11) * 5, s = a + b;
      return duo(`${a}分と ${b}分を 合わせると 何時間何分?`, [{ u: "時間" }, { u: "分" }], [Math.floor(s / 60), s % 60], [`${a} + ${b} = ${s}分`, `60分で 1時間。${s} - 60 = ${s - 60}で 1時間${s - 60}分`]);
    } },
    { id: "mae", lv: 3, w: 2, make: (rng) => {
      const h = int(rng, 2, 12), a = int(rng, 1, 6) * 5, k = int(rng, a / 5 + 1, 10) * 5, t = h * 60 + a, r = hm(t - k);
      return duo(`この 時こくの ${k}分前は 何時何分?`, HM, [r.h, r.m], [`まず ${a}分 もどすと ${h}時`, `あと ${k - a}分 もどして ${say(t - k)}`], { fig: clock(t) });
    } },
  ],

  // ---- 長さ ----
  length3: [
    { id: "tani", lv: 1, w: 1, make: (rng) => {
      const [s, u] = one(rng, [["東京から 大阪までの きょりは 400□", "km"], ["プールの たての 長さは 25□", "m"], ["ノートの 横の 長さは 18□", "cm"], ["10円玉の あつさは 1□", "mm"], ["マラソンで 走る 道のりは 42□", "km"], ["学校の ろうかの 長さは 60□", "m"]]);
      return pick(rng, `${s}   □に 入る たんいは?`, u, ["mm", "cm", "m", "km"], ["1kmは 歩いて 15分くらいの 長さ", `答えは ${u}`], { keep: ["mm", "cm", "m", "km"] });
    } },
    { id: "m", lv: 1, w: 2, make: (rng) => {
      const a = int(rng, 1, 7), b = one(rng, [50, 80, 200, 350, 400, 620, 750, 900]);
      return num(`${a}km${b}mは 何m?`, a * 1000 + b, ["1kmは 1000m", `${a}kmは ${a * 1000}m。合わせて ${a * 1000 + b}m`], { unit: "m" });
    } },
    { id: "km", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 1, 7), b = one(rng, [40, 70, 150, 300, 480, 600, 850]);
      return duo(`${a * 1000 + b}mは 何km何m?`, KM, [a, b], ["1000mで 1km", `1000mが ${a}こで ${a}km。のこりは ${b}m`]);
    } },
    { id: "maki", lv: 2, w: 2, make: (rng) => {
      const m = int(rng, 2, 9), from = one(rng, [0, -20]), v = m * 100 + from + int(rng, 3, 37), at = v % 100 === 0 ? v + 4 : v, cm = at % 100, mm = Math.floor(at / 100);
      return duo("まきじゃくの やじるしの 所は 何m何cm?", [{ u: "m" }, { u: "cm" }], [mm, cm], [`赤い 数字が ${m}mの 所。1目もりは 1cm`, at > m * 100 ? `${m}mから ${cm}cm 先で ${mm}m${cm}cm` : `${m}mまで あと ${100 - cm}cm。だから ${mm}m${cm}cm`], { fig: { t: "line", min: m * 100 + from, max: m * 100 + from + 40, step: 1, big: 10, at, kind: "maki" } });
    } },
    { id: "michi", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 6, 9) * 100 + 50 * int(rng, 0, 1), b = int(rng, 5, 9) * 100, c = Math.round((Math.max(a, b) + (a + b - Math.max(a, b)) * 0.4) / 50) * 50;
      if (rng() < 0.35) return num("家から 学校までの「きょり」は 何m?", c, ["きょりは、まっすぐに はかった 長さ", `まっすぐな 点線の ${c}m`], { unit: "m", fig: { t: "road", a, b, c } });
      return duo("家から 公園を 通って 学校まで 行く「道のり」は 何km何m?", KM, [Math.floor((a + b) / 1000), (a + b) % 1000], ["道のりは、道に そって はかった 長さ", `${a} + ${b} = ${a + b}m`, `${Math.floor((a + b) / 1000)}km${(a + b) % 1000}m`], { fig: { t: "road", a, b, c } });
    } },
    { id: "tasu", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 1, 4), b = int(rng, 3, 8) * 100, d = int(rng, 11 - b / 100, 9) * 100, s = b + d;
      return duo(`${a}km${b}m + ${d}m = ?`, KM, [a + 1, s - 1000], [`mどうしを たすと ${s}m`, `1000mを 1kmに かえて ${a + 1}km${s - 1000}m`]);
    } },
    { id: "hiku", lv: 3, w: 1, make: (rng) => {
      const a = int(rng, 2, 5), b = int(rng, 1, 5) * 100, d = int(rng, b / 100 + 1, 9) * 100;
      return duo(`${a}km${b}m - ${d}m = ?`, KM, [a - 1, 1000 + b - d], [`${b}mから ${d}mは ひけない。1kmを 1000mに かえる`, `${1000 + b} - ${d} = ${1000 + b - d}。${a - 1}km${1000 + b - d}m`]);
    } },
  ],

  // ---- 重さ ----
  weight3: [
    { id: "yomu", lv: 1, w: 3, make: (rng) => {
      let v = int(rng, 11, 98) * 10;
      if (v % 100 === 0) v += 40;
      return num("はりの さす 重さは 何g?", v, ["大きい 数字は 100gごと。小さい 1目もりは 10g", `${Math.floor(v / 100) * 100}gから ${(v % 100) / 10}目もりで ${v}g`], { unit: "g", fig: { t: "dial", max: 1000, big: 100, small: 10, v } });
    } },
    { id: "tani", lv: 1, w: 1, make: (rng) => {
      const [s, u] = one(rng, [["たまご 1この 重さは 60□", "g"], ["3年生の 体重は 28□", "kg"], ["ゾウの 体重は 5□", "t"], ["1円玉の 重さは 1□", "g"], ["ランドセルの 重さは 1□", "kg"], ["トラックの 重さは 4□", "t"], ["えんぴつ 1本の 重さは 5□", "g"]]);
      return pick(rng, `${s}   □に 入る たんいは?`, u, ["g", "kg", "t"], ["1円玉が 1g。水 1Lが 1kg。車は 1tくらい", `答えは ${u}`], { keep: ["g", "kg", "t"] });
    } },
    { id: "g", lv: 1, w: 2, make: (rng) => {
      const a = int(rng, 1, 6), b = one(rng, [50, 80, 200, 350, 400, 620, 750, 900]);
      return num(`${a}kg${b}gは 何g?`, a * 1000 + b, ["1kgは 1000g", `${a}kgは ${a * 1000}g。合わせて ${a * 1000 + b}g`], { unit: "g" });
    } },
    { id: "yomu2", lv: 2, w: 3, make: (rng) => {
      const kg = int(rng, 1, 3);
      let r = int(rng, 1, 19) * 50;
      if (r === 500) r = 450;
      return duo("はりの さす 重さは 何kg何g?", KG, [kg, r], ["1kgを 20こに 分けて いる。1目もりは 50g", `${kg}kgから ${r / 50}目もりで ${r}g`], { fig: { t: "dial", max: 4000, big: 1000, mid: 500, small: 50, v: kg * 1000 + r } });
    } },
    { id: "kg", lv: 2, w: 1, make: (rng) => {
      const a = int(rng, 1, 6), b = one(rng, [30, 70, 150, 300, 480, 600, 850]);
      return duo(`${a * 1000 + b}gは 何kg何g?`, KG, [a, b], ["1000gで 1kg", `1000gが ${a}こで ${a}kg。のこりは ${b}g`]);
    } },
    { id: "kago", lv: 2, w: 2, make: (rng) => {
      const c = int(rng, 2, 6) * 100, x = int(rng, 4, 9) * 100 + one(rng, [0, 50]), all = c + x;
      const kg = Math.floor(all / 1000), g = all % 1000, s = kg ? `${kg}kg${g ? g + "g" : ""}` : `${g}g`;
      return num(`かごの 重さは ${c}g。りんごを 入れて はかると ${s}でした。りんごの 重さは 何g?`, x, [{ text: `全体から かごの 分を ひく`, fig: { t: "tape", p: [[c, "かご"], ["?", "りんご"]], all: s } }, `${all} - ${c} = ${x}`], { unit: "g" });
    } },
    { id: "t", lv: 3, w: 1, make: (rng) => {
      const a = int(rng, 2, 9);
      return rng() < 0.5 ? num(`${a}tは 何kg?`, a * 1000, ["1tは 1000kg", `1000が ${a}こで ${a * 1000}kg`], { unit: "kg" }) : num(`${a * 1000}kgは 何t?`, a, ["1000kgで 1t", `${a * 1000}の 中に 1000が ${a}こ`], { unit: "t" });
    } },
    { id: "tasu", lv: 3, w: 2, make: (rng) => {
      const a = int(rng, 1, 4), b = int(rng, 3, 8) * 100, d = int(rng, 11 - b / 100, 9) * 100, s = b + d;
      return duo(`${a}kg${b}g + ${d}g = ?`, KG, [a + 1, s - 1000], [`gどうしを たすと ${s}g`, `1000gを 1kgに かえて ${a + 1}kg${s - 1000}g`]);
    } },
  ],

  // ---- 円と 球 ----
  circle3: [
    { id: "namae", lv: 1, w: 2, make: (rng) => {
      const [k, a, why] = one(rng, [["c", "中心", "円の まん中の 点"], ["r", "半径", "中心から 円の まわりまでの 直線"], ["d", "直径", "中心を 通って、円の はしから はしまでの 直線"]]);
      return pick(rng, "アの 所を 何と いう?", a, ["中心", "半径", "直径", "球"], [why, `だから ${a}`], { fig: { t: "circle", ask: k } });
    } },
    { id: "chokkei", lv: 1, w: 2, make: (rng) => {
      const r = int(rng, 2, 15);
      return num("この 円の 直径は 何cm?", r * 2, ["直径は 半径の 2倍", `${r} × 2 = ${r * 2}`], { unit: "cm", fig: { t: "circle", r } });
    } },
    { id: "hankei", lv: 1, w: 2, make: (rng) => {
      const r = int(rng, 2, 15);
      return num("この 円の 半径は 何cm?", r, ["半径は 直径の 半分", `${r * 2} ÷ 2 = ${r}`], { unit: "cm", fig: { t: "circle", d: r * 2 } });
    } },
    { id: "kyuu", lv: 2, w: 1, make: (rng) => {
      const [s, a, w, why] = one(rng, [["球を まっすぐに 切ると、切り口は どんな 形?", "円", ["正方形", "三角形", "長方形"], "球は どこで 切っても 切り口が 円"], ["球の 切り口が いちばん 大きいのは、どこで 切った とき?", "まん中", ["上の はし", "下の はし", "どこでも 同じ"], "球の 中心を 通るように 切ると いちばん 大きい"], ["どこから 見ても 円に 見える 形は?", "球", ["つつ", "箱", "三角形"], "ボールの 形が 球"]]);
      return pick(rng, s, a, w, ["ボールや すいかを 思いうかべよう", why]);
    } },
    { id: "hako", lv: 2, w: 3, make: (rng) => {
      const n = int(rng, 2, 4), m = int(rng, 1, 2), d = 2 * int(rng, 2, 6);
      const kind = int(rng, 0, m === 2 ? 2 : 1);
      if (kind === 0) return num("箱に 同じ 大きさの ボールが ぴったり 入って います。ボールの 直径は 何cm?", d, [`横に ボールが ${n}こ ならんで いる`, `${n * d} ÷ ${n} = ${d}`], { unit: "cm", fig: { t: "balls", n, m, w: n * d } });
      if (kind === 1) return num("箱に 同じ 大きさの ボールが ぴったり 入って います。ボールの 半径は 何cm?", d / 2, [`横に ボールが ${n}こ。まず 直径を 出す`, `${n * d} ÷ ${n} = ${d}。半径は ${d} ÷ 2 = ${d / 2}`], { unit: "cm", fig: { t: "balls", n, m, w: n * d } });
      return num("箱に 直径の 同じ ボールが ぴったり 入って います。アの 長さは 何cm?", m * d, [`横の ${n * d}cmから ボールの 直径を 出す`, `${n * d} ÷ ${n} = ${d}。たてには ${m}こだから ${d} × ${m} = ${d * m}`], { unit: "cm", fig: { t: "balls", n, m, w: n * d, ask: "h" } });
    } },
    { id: "narabi", lv: 3, w: 2, make: (rng) => {
      const n = int(rng, 3, 4), r = int(rng, 2, 6);
      return num(`半径 ${r}cmの 円が ${n}こ ならんで います。アから イまでの 長さは 何cm?`, r * 2 * n, [`1この 円の 直径は ${r * 2}cm`, `${r * 2} × ${n} = ${r * 2 * n}`], { unit: "cm", fig: { t: "circles", n } });
    } },
  ],

  // ---- 小数 ----
  decimal3: [
    { id: "masu", lv: 1, w: 3, make: (rng) => {
      const a = int(rng, 0, 2), b = int(rng, 1, 9);
      return num("水は 何L?", dec(a * 10 + b), ["1Lを 10こに 分けた 1つ分が 0.1L", `${a ? `${a}Lと ` : ""}0.1Lが ${b}こで ${dec(a * 10 + b)}L`], { unit: "L", decimal: true, fig: { t: "masu", full: a, part: b } });
    } },
    { id: "line", lv: 1, w: 3, make: (rng) => {
      const from = int(rng, 0, 4), v = from * 10 + int(rng, 2, 19), at = v % 10 === 0 ? v + 3 : v;
      return num("やじるしの 数は いくつ?", dec(at), ["1を 10こに 分けて いる。1目もりは 0.1", `${Math.floor(at / 10)}から ${at % 10}目もりで ${dec(at)}`], { decimal: true, fig: { t: "line", min: from * 10, max: from * 10 + 20, step: 1, big: 10, at, p: 1 } });
    } },
    { id: "atsumeru", lv: 2, w: 2, make: (rng) => {
      const n = int(rng, 11, 68), v = n % 10 === 0 ? n + 1 : n;
      return rng() < 0.5 ? num(`0.1を ${v}こ 集めた 数は?`, dec(v), [`0.1が 10こで 1`, `0.1が ${v}こで ${dec(v)}`], { decimal: true }) : num(`${dec(v)}は 0.1を 何こ 集めた 数?`, v, ["1は 0.1が 10こ", `${dec(v)}は 0.1が ${v}こ`], { unit: "こ" });
    } },
    { id: "hikaku", lv: 2, w: 1, make: (rng) => {
      const a = int(rng, 1, 5), b = int(rng, 1, 8);
      return pick(rng, "いちばん 大きい 数は どれ?", dec(a * 10 + b + 1), [dec(a * 10 + b), String(a), dec((a - 1) * 10 + 9)], ["まず 一の位、つぎに 小数点の 右を くらべる", `いちばん 大きいのは ${dec(a * 10 + b + 1)}`]);
    } },
    { id: "tasu", lv: 2, w: 3, make: (rng) => {
      const a = int(rng, 2, 48), b = int(rng, 3, 39);
      return num(`${dec(a)} + ${dec(b)} = ?`, dec(a + b), [`0.1が いくつ分かで 考える。${a}こと ${b}こ`, `${a} + ${b} = ${a + b}。0.1が ${a + b}こで ${dec(a + b)}`], { decimal: true });
    } },
    { id: "hiku", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 11, 60), b = int(rng, 2, a - 2);
      return num(`${dec(a)} - ${dec(b)} = ?`, dec(a - b), [`0.1が いくつ分かで 考える。${a}こから ${b}こ ひく`, `${a} - ${b} = ${a - b}。0.1が ${a - b}こで ${dec(a - b)}`], { decimal: true });
    } },
    { id: "tani", lv: 3, w: 2, make: (rng) => {
      const v = int(rng, 11, 98), x = v % 10 === 0 ? v + 1 : v, [a, b] = [Math.floor(x / 10), x % 10];
      const [s, u, w] = one(rng, [[`${a}cm${b}mmは 何cm?`, "cm", "1mmは 0.1cm"], [`${a}L${b}dLは 何L?`, "L", "1dLは 0.1L"], [`${x}mmは 何cm?`, "cm", "1mmは 0.1cm"]]);
      return num(s, dec(x), [w, `答えは ${dec(x)}${u}`], { unit: u, decimal: true });
    } },
  ],

  // ---- 分数 ----
  frac3: [
    { id: "yomu", lv: 1, w: 3, make: (rng) => {
      const d = one(rng, [3, 4, 5, 6, 8, 10]), n = int(rng, 1, d - 1);
      return fracAns("色を ぬった 所は もとの 大きさの どれだけ?", d, n, ["下の 数（分母）は、同じ 大きさに いくつに 分けたか", `${d}こに 分けた ${n}こ分で ${n}/${d}`], { fig: { t: "frac", k: one(rng, ["bar", "circle", "square"]), n, d } });
    } },
    { id: "ikutsu", lv: 1, w: 1, make: (rng) => {
      const d = int(rng, 3, 9), n = int(rng, 2, d - 1);
      return num(`${n}/${d}は 1/${d}を 何こ 集めた 数?`, n, [{ text: "上の 数（分子）が 集めた 数", fig: { t: "frac", k: "bar", n, d } }, `${n}こ`], { unit: "こ" });
    } },
    { id: "line", lv: 2, w: 2, make: (rng) => {
      const d = one(rng, [4, 5, 6, 7, 8]), n = int(rng, 1, d - 1);
      return fracAns("やじるしの 数を 分数で 答えよう", d, n, ["0から 1までを いくつに 分けて いるかを 数える", `${d}こに 分けた ${n}こ目で ${n}/${d}`], { fig: { t: "fline", d, n } });
    } },
    { id: "hikaku", lv: 2, w: 1, make: (rng) => {
      const d = int(rng, 5, 9), a = int(rng, 1, d - 3);
      return pick(rng, "いちばん 大きい 数は どれ?", "1", [`${a}/${d}`, `${a + 1}/${d}`, `${d - 1}/${d}`], [`1は ${d}/${d}と 同じ`, `いちばん 大きいのは 1`]);
    } },
    { id: "tasu", lv: 2, w: 3, make: (rng) => {
      const d = int(rng, 4, 9), a = int(rng, 1, d - 2), b = int(rng, 1, d - 1 - a);
      return fracAns(`${a}/${d} + ${b}/${d} = ?`, d, a + b, [{ text: `1/${d}が いくつ分かで 考える`, fig: { t: "frac", k: "bar", n: a + b, d, cut: a } }, `${a} + ${b} = ${a + b}。だから ${a + b}/${d}（分母は たさない）`]);
    } },
    { id: "hiku", lv: 2, w: 2, make: (rng) => {
      const d = int(rng, 4, 9), a = int(rng, 2, d - 1), b = int(rng, 1, a - 1);
      return fracAns(`${a}/${d} - ${b}/${d} = ?`, d, a - b, [`1/${d}が ${a}こから ${b}こ ひく`, `${a} - ${b} = ${a - b}。だから ${a - b}/${d}`]);
    } },
    { id: "ichi", lv: 3, w: 2, make: (rng) => {
      const d = int(rng, 3, 9), b = int(rng, 1, d - 1);
      return fracAns(`1 - ${b}/${d} = ?`, d, d - b, [{ text: `1を ${d}/${d}に かえる`, fig: { t: "frac", k: "bar", n: d, d } }, `${d}/${d} - ${b}/${d} = ${d - b}/${d}`]);
    } },
    { id: "shousuu", lv: 3, w: 1, make: (rng) => {
      const n = int(rng, 1, 9);
      return num(`${n}/10を 小数で 書くと?`, dec(n), ["1/10は 0.1と 同じ 大きさ", `0.1が ${n}こで ${dec(n)}`], { decimal: true });
    } },
  ],

  // ---- □を 使った 式 ----
  box3: [
    { id: "tasu", lv: 1, w: 2, make: (rng) => {
      const b = int(rng, 6, 29), x = int(rng, 5, 28);
      return num(`□ + ${b} = ${x + b} の □は?`, x, [{ text: "図に かくと 分かりやすい", fig: { t: "tape", p: [["□", ""], [b, ""]], all: x + b } }, `${x + b} - ${b} = ${x}`]);
    } },
    { id: "hiku", lv: 1, w: 2, make: (rng) => {
      const b = int(rng, 6, 29), c = int(rng, 5, 28);
      return num(`□ - ${b} = ${c} の □は?`, b + c, [{ text: "□は 全体。のこりと ひいた 数を 合わせる", fig: { t: "tape", p: [[b, ""], [c, ""]], all: "□" } }, `${c} + ${b} = ${b + c}`]);
    } },
    { id: "kake", lv: 2, w: 2, make: (rng) => {
      const b = int(rng, 3, 9), x = int(rng, 3, 9), f = rng() < 0.5;
      return num(`${f ? `□ × ${b}` : `${b} × □`} = ${x * b} の □は?`, x, [`かけ算の 反対は わり算`, `${x * b} ÷ ${b} = ${x}`]);
    } },
    { id: "waru", lv: 3, w: 1, make: (rng) => {
      const b = int(rng, 3, 9), x = int(rng, 3, 9);
      return num(`□ ÷ ${b} = ${x} の □は?`, x * b, ["わり算の 反対は かけ算", `${x} × ${b} = ${x * b}`]);
    } },
    { id: "shiki", lv: 2, w: 3, make: (rng) => {
      const b = int(rng, 4, 9), x = int(rng, 6, 19), y = int(rng, 3, 9);
      const [s, a, w] = one(rng, [
        [`あめを □こ もって います。${b}こ もらって ${x + b}こに なりました。`, `□ + ${b} = ${x + b}`, [`□ - ${b} = ${x + b}`, `${x + b} + ${b} = □`, `□ × ${b} = ${x + b}`]],
        [`色紙が □まい あります。${b}まい 使って、のこりは ${x}まいです。`, `□ - ${b} = ${x}`, [`□ + ${b} = ${x}`, `${b} - □ = ${x}`, `□ ÷ ${b} = ${x}`]],
        [`1箱に □こずつ ${b}箱で、全部で ${y * b}こです。`, `□ × ${b} = ${y * b}`, [`□ + ${b} = ${y * b}`, `□ ÷ ${b} = ${y * b}`, `${y * b} × ${b} = □`]],
        [`□人が 同じ 人数ずつ ${b}つの 組に 分かれると、1組は ${y}人です。`, `□ ÷ ${b} = ${y}`, [`□ × ${b} = ${y}`, `${b} ÷ □ = ${y}`, `□ - ${b} = ${y}`]],
      ]);
      return pick(rng, `${s}□を 使った 式は どれ?`, a, w, ["お話の じゅん番の とおりに 式に する", `${a}`]);
    } },
    { id: "bun", lv: 3, w: 2, make: (rng) => {
      const b = int(rng, 80, 280), x = int(rng, 90, 380), sum = b + x;
      return num(`ノートと ${b}円の ペンを 買って、${sum}円 はらいました。ノートは 何円?`, x, [{ text: "ノートの ねだんを □に して 図に かく", fig: { t: "tape", p: [["□", "ノート"], [b, "ペン"]], all: sum } }, `□ + ${b} = ${sum}。${sum} - ${b} = ${x}`], { unit: "円" });
    } },
  ],

  // ---- 表と グラフ ----
  graph3: [
    { id: "yomu", lv: 1, w: 3, make: (rng) => {
      const g = makeBar(rng), i = int(rng, 0, g.labels.length - 1);
      return num(`「${g.labels[i]}」は 何${g.unit}?`, g.values[i], [`1目もりは ${g.step}${g.unit}`, `${g.values[i] / g.step}目もりだから ${g.values[i]}${g.unit}`], { unit: g.unit, fig: g });
    } },
    { id: "ichiban", lv: 1, w: 1, make: (rng) => {
      const g = makeBar(rng), max = rng() < 0.6, v = max ? Math.max(...g.values) : Math.min(...g.values), a = g.labels[g.values.indexOf(v)];
      return pick(rng, `いちばん ${max ? "多い" : "少ない"}のは どれ?`, a, shuffle(rng, g.labels.filter((x) => x !== a)), [`ぼうの 長さを くらべる`, `いちばん ${max ? "長い" : "短い"}のは「${a}」`], { fig: g });
    } },
    { id: "memori", lv: 2, w: 2, make: (rng) => {
      const g = makeBar(rng, [2, 5, 10, 20]);
      return num(`たての 1目もりは 何${g.unit}?`, g.step, [`0から ${g.step * 5}までが 5目もり`, `${g.step * 5} ÷ 5 = ${g.step}`], { unit: g.unit, fig: g });
    } },
    { id: "chigai", lv: 2, w: 2, make: (rng) => {
      const g = makeBar(rng), a = Math.max(...g.values), b = Math.min(...g.values);
      return num(`いちばん 多いのと 少ないのの ちがいは 何${g.unit}?`, a - b, [`いちばん 多いのは ${a}${g.unit}、少ないのは ${b}${g.unit}`, `${a} - ${b} = ${a - b}`], { unit: g.unit, fig: g });
    } },
    { id: "zenbu", lv: 3, w: 1, make: (rng) => {
      const g = makeBar(rng, [1, 5, 10]), s = g.values.reduce((x, y) => x + y, 0);
      return num(`全部で 何${g.unit}?`, s, ["ぼうを 1本ずつ 読んで たす", `${g.values.join(" + ")} = ${s}`], { unit: g.unit, fig: g });
    } },
    { id: "hyou", lv: 2, w: 3, make: (rng) => {
      const [title, rows, cols] = one(rng, [["かって いる 動物（人）", ["1組", "2組"], ["犬", "ねこ", "金魚"]], ["けがを した 場所（人）", ["5月", "6月"], ["校庭", "ろう下", "教室"]], ["すきな 色（人）", ["1組", "2組"], ["赤", "青", "黄"]]]);
      const v = rows.map(() => cols.map(() => int(rng, 2, 14))), rs = v.map((r) => r.reduce((x, y) => x + y, 0)), cs = cols.map((_, j) => v[0][j] + v[1][j]);
      const kind = int(rng, 0, 2), i = int(rng, 0, 1), j = int(rng, 0, 2);
      const cell = v.map((r, y) => [...r, rs[y]]).concat([[...cs, rs[0] + rs[1]]]);
      const at = kind === 0 ? [i, 3] : kind === 1 ? [2, j] : [i, j], a = cell[at[0]][at[1]];
      const how = kind === 0 ? `横に たす。${v[i].join(" + ")} = ${a}` : kind === 1 ? `たてに たす。${v[0][j]} + ${v[1][j]} = ${a}` : `合計から ほかを ひく。${rs[i]} - ${v[i].filter((_, q) => q !== j).join(" - ")} = ${a}`;
      return num("表の アに 入る 数は?", a, ["横の 合計と たての 合計を 見る", how], { fig: { t: "table", title, head: ["", ...cols, "合計"], rows: cell.map((r, y) => [[...rows, "合計"][y], ...r.map((x, q) => (y === at[0] && q === at[1] ? "ア" : x))]) } });
    } },
  ],

  // ---- 三角形 ----
  triangle3: [
    { id: "doko", lv: 1, w: 3, make: (rng) => {
      const eq = rng() < 0.5, a = int(rng, 4, 7), b = one(rng, [a + 2, a + 1, a - 1]);
      const iso = { t: "sides", s: [b, a, a] }, equi = { t: "sides", s: [a, a, a] }, sc1 = { t: "sides", s: [a + 1, a, a - 1] }, sc2 = { t: "sides", s: [a + 2, a, a - 1] }, sc3 = { t: "sides", s: [a, a - 1, a + 2] };
      return eq ? figs(rng, "正三角形は どれ?", equi, [iso, sc1, sc2], (x) => ["正三角形は 3つの 辺の 長さが みんな 同じ", `${x}が 正三角形`])
        : figs(rng, "二等辺三角形は どれ?", iso, [sc1, sc2, sc3], (x) => ["二等辺三角形は 2つの 辺の 長さが 同じ", `${x}が 二等辺三角形`]);
    } },
    { id: "nagasa", lv: 1, w: 2, make: (rng) => {
      const a = int(rng, 4, 9), k = int(rng, 0, 2), s = k === 0 ? [a, a, a] : k === 1 ? [a, a, a - 1] : [a - 1, a, a + 1];
      const n = ["正三角形", "二等辺三角形", "どちらでも ない"];
      return pick(rng, `3つの 辺が ${s.join("cm、")}cmの 三角形です。いちばん ぴったりの 名前は?`, n[k], n, ["同じ 長さの 辺が いくつ あるかを 数える", k === 0 ? "3つとも 同じだから 正三角形" : k === 1 ? "2つ 同じだから 二等辺三角形" : "みんな ちがうから どちらでも ない"], { keep: n });
    } },
    { id: "mawari", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 3, 15);
      return rng() < 0.5 ? num(`1つの 辺が ${a}cmの 正三角形。まわりの 長さは 何cm?`, a * 3, ["正三角形の 3つの 辺は みんな 同じ 長さ", `${a} × 3 = ${a * 3}`], { unit: "cm" })
        : num(`まわりの 長さが ${a * 3}cmの 正三角形。1つの 辺は 何cm?`, a, ["同じ 長さの 辺が 3つ", `${a * 3} ÷ 3 = ${a}`], { unit: "cm" });
    } },
    { id: "kaku", lv: 2, w: 2, make: (rng) => figs(rng, "角が いちばん 大きいのは どれ?", { t: "ang", deg: int(rng, 95, 125), len: 50, turn: int(rng, 0, 3) }, [{ t: "ang", deg: int(rng, 70, 80), len: 92, turn: int(rng, 0, 3) }, { t: "ang", deg: int(rng, 40, 55), len: 100, turn: int(rng, 0, 3) }, { t: "ang", deg: int(rng, 20, 32), len: 78, turn: int(rng, 0, 3) }],
      (x) => ["角の 大きさは、辺の 長さでは なく 開きぐあいで くらべる", `いちばん 開いて いるのは ${x}`]) },
    { id: "onaji", lv: 2, w: 1, make: (rng) => {
      const eq = rng() < 0.5;
      return num(`${eq ? "正三角形" : "二等辺三角形"}で、大きさの 同じ 角は いくつ ある?`, eq ? 3 : 2, [{ text: "おって 重ねると たしかめられる", fig: { t: "sides", s: eq ? [6, 6, 6] : [4, 6, 6], marks: true } }, eq ? "3つとも 同じ 大きさ" : "2つの 角が 同じ 大きさ"], { unit: "つ" });
    } },
    { id: "en", lv: 3, w: 1, make: (rng) => {
      const r = int(rng, 3, 8), same = rng() < 0.4, n = ["正三角形", "二等辺三角形", "直角三角形"];
      return pick(rng, `半径 ${r}cmの 円を 使って かいた 三角形です。いちばん ぴったりの 名前は?`, same ? n[0] : n[1], n, ["円の 半径は どこも 同じ 長さ", same ? `3つの 辺が みんな ${r}cmだから 正三角形` : `2つの 辺が ${r}cmで 同じだから 二等辺三角形`], { keep: n, fig: { t: "intri", r, base: same ? r : r + (r > 5 ? -2 : 2) } });
    } },
  ],
};
