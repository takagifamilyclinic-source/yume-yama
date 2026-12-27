// 4年の算数。漢字は 小3まで（画面のほかの所に そろえる）。
import { int, one, shuffle, num, duo, pick, figs, dec, range } from "./util.js";
import { generateUpper } from "../math-gen-upper.js";
import { old, two } from "./g1.js";

// もとからある計算の問題を、新しい形に合わせる（高学年用）
// （文は 教科書の言葉に そろえる。むずかしい漢字の ふりがなは 画面側の js/ui/rich.js）
const WORDS = [["円しゅうりつ", "円周率"], ["面せき", "面積"], ["体せき", "体積"], ["ていへん", "底辺"], ["平行四へん形", "平行四辺形"], ["そこの 面積", "底面積"], ["半けい", "半径"], ["直けい", "直径"], ["平きん", "平均"], ["公やく数", "公約数"], ["反ひれい", "反比例"], ["ひれい", "比例"], ["わりきれる", "わり切れる"], ["わる数を ひっくりかえして かける", "わる数を 逆数に して かける"], ["中央ち", "中央値"], ["何しあい", "何試合"], ["ぜんぶで", "全部で"], ["ぜんぶ", "全部"], ["1れつ", "1列"], ["よこ", "横"], ["じっさい", "実さい"], ["へや", "部屋"], ["えらぶ", "選ぶ"], ["えらび方", "選び方"], ["1つの へんが", "1辺が"], ["へん", "辺"]];
export const words = (t) => WORDS.reduce((x, [a, b]) => x.split(a).join(b), String(t));
export const oldUp = (skill, steps) => (rng) => {
  const g = generateUpper(skill, rng);
  const q = { ...g, text: words(g.text), explanation: words(g.explanation) };
  const s = steps ? steps(q.text, q.answer, q) : [q.explanation];
  return { kind: q.choices ? "choice" : "number", text: q.text, answer: q.answer, ...(q.decimal ? { decimal: true } : {}), ...(q.choices ? { choices: q.choices } : {}), steps: s };
};
const place = { 10: "十の位", 100: "百の位", 1000: "千の位", 10000: "一万の位" };
const round = (n, k) => Math.round(n / k) * k;

const LINES = [
  ["1日の 気温", ["9時", "10時", "11時", "12時", "1時", "2時", "3時"], "度"],
  ["水を あたためた ときの 温度", ["0分", "2分", "4分", "6分", "8分", "10分", "12分"], "度"],
];

export const G4 = {
  "big-add": [
    { id: "calc", lv: 1, w: 3, make: old("big-add", (t, ans) => { const [a, b] = two(t); return [{ text: "一の位から じゅん番に たす", fig: { t: "hissan", a, op: "+", b, show: 1 } }, { text: `くり上がりを わすれずに。答えは ${ans}`, fig: { t: "hissan", a, op: "+", b, show: 9 } }]; }) },
    { id: "kousei", lv: 1, w: 2, make: (rng) => { const a = int(rng, 2, 98), b = one(rng, [0, int(rng, 1, 9) * 1000, int(rng, 11, 99) * 100]); return num(`${a}億${b ? `${b}万` : ""}を「万」だけを 使って 表すと 何万?`, a * 10000 + b, ["1億は 10000万", `${a}億は ${a * 10000}万${b ? `。合わせて ${a * 10000 + b}万` : ""}`], { unit: "万" }); } },
    { id: "kazu", lv: 1, w: 2, make: (rng) => { const a = int(rng, 2, 9), b = int(rng, 1, 9), k = one(rng, [["億", "千万"], ["億", "百万"], ["千万", "百万"], ["百万", "十万"]]); const p = { 億: 8, 千万: 7, 百万: 6, 十万: 5 }; const v = a * 10 ** p[k[0]] + b * 10 ** p[k[1]]; const z = (n) => String(n).replace(/\B(?=(\d{4})+(?!\d))/g, " "); return pick(rng, `${k[0]}を ${a}こ、${k[1]}を ${b}こ 合わせた 数は?`.replace(/^億/, "一億"), z(v), [z(v * 10), z(v / 10), z(a * 10 ** p[k[0]] + b * 10 ** (p[k[1]] - 1))], ["右から 4けたごとに 区切ると、万・億の 位が 分かる", `${z(v)}`]); } },
    { id: "bai", lv: 2, w: 2, make: (rng) => { const a = int(rng, 12, 98), k = one(rng, [10, 100]), up = rng() < 0.5; return up ? num(`${a}億を ${k}倍した 数は 何億?`, a * k, [`${k}倍すると 位が ${k === 10 ? 1 : 2}つ 上がる`, `0が ${k === 10 ? 1 : 2}つ ふえて ${a * k}億`], { unit: "億" }) : num(`${a * k}億を ${k}で わった 数は 何億?`, a, [`${k}で わると 位が ${k === 10 ? 1 : 2}つ 下がる`, `0が ${k === 10 ? 1 : 2}つ へって ${a}億`], { unit: "億" }); } },
    { id: "hikaku", lv: 2, w: 1, make: (rng) => { const a = int(rng, 3, 9), s = [`${a}億`, `${a}000万`, `${a - 1}億9999万`, `${a}0000万より 1万 小さい 数`]; return pick(rng, "いちばん 大きい 数は どれ?", s[0], [s[1], s[2], s[3]], [`${a}億 = ${a}0000万。「万」に そろえて くらべる`, `いちばん 大きいのは ${s[0]}`]); } },
    { id: "chou", lv: 3, w: 1, make: (rng) => { const a = int(rng, 2, 9); return num(`${a}兆は 何億?`, a * 10000, ["1兆は 1億の 1万倍", `${a}兆 = ${a * 10000}億`], { unit: "億" }); } },
  ],
  "mul-2x2": [
    { id: "calc", lv: 1, w: 5, make: old("mul-2x2", (t, ans) => { const [a, b] = two(t), o = b % 10, d = b - o; return [`${b}を ${d}と ${o}に 分けて かける`, o ? `${a} × ${o} = ${a * o}、${a} × ${d} = ${a * d}。合わせて ${ans}` : `${a} × ${d / 10} = ${(a * d) / 10}。10倍して ${ans}`]; }) },
    { id: "bun", lv: 2, w: 3, make: (rng) => { const a = int(rng, 24, 98), b = int(rng, 12, 38); const [s, u] = one(rng, [[`1さつ ${a}円の ノートを ${b}さつ 買います。代金は 何円?`, "円"], [`1列に ${a}人ずつ、${b}列 ならんで います。全部で 何人?`, "人"], [`1箱に ${a}本 入った えんぴつが ${b}箱 あります。全部で 何本?`, "本"]]); return num(s, a * b, ["1つ分の 数 × いくつ分", `${a} × ${b} = ${a * b}`], { unit: u }); } },
    { id: "san", lv: 3, w: 1, make: (rng) => { const a = int(rng, 112, 398), b = int(rng, 12, 48), o = b % 10, d = b - o; return num(`${a} × ${b} = ?`, a * b, [`${b}を ${d}と ${o}に 分けて かける`, `${a} × ${o} = ${a * o}、${a} × ${d} = ${a * d}。合わせて ${a * b}`]); } },
  ],
  "div-1digit": [
    { id: "calc", lv: 1, w: 5, make: (rng) => {
      const b = int(rng, 2, 9), q = int(rng, 12, 98), a = b * q;
      const t = Math.floor(q / 10) * 10;
      return num(`${a} ÷ ${b} = ?`, q, [`大きい 位から わる。まず ${b} × ${t} = ${b * t} を ひく`, `のこり ${a - b * t} を ${b}で わって ${q - t}。合わせて ${q}`]);
    } },
    { id: "amari", lv: 2, w: 3, make: (rng) => {
      const b = int(rng, 3, 9), q = int(rng, 12, 87), r = int(rng, 1, b - 1), a = b * q + r;
      return duo(`${a} ÷ ${b} = ?`, [{}, { pre: "あまり" }], [q, r], [`大きい 位から わる。あまりは ${b}より 小さく なる`, `${b} × ${q} = ${b * q}。${a} - ${b * q} = ${r}`]);
    } },
    { id: "bun", lv: 2, w: 2, make: (rng) => {
      const b = int(rng, 3, 9), q = int(rng, 13, 65);
      const [s, u] = one(rng, [[`色紙が ${b * q}まい あります。${b}人で 同じ 数ずつ 分けると、1人分は 何まい?`, "まい"], [`${b * q}cmの テープを ${b}cmずつに 切ると、何本 できる?`, "本"], [`${b * q}この たまごを ${b}こずつ パックに 入れます。パックは 何こ いる?`, "こ"]]);
      return num(s, q, ["同じ 数ずつ 分けるから わり算", `${b * q} ÷ ${b} = ${q}`], { unit: u });
    } },
  ],
  "div-2digit": [
    { id: "calc", lv: 1, w: 5, make: old("div-2digit", (t, q) => {
      const [a, b] = two(t);
      return [`${b}を ${round(b, 10)}と 見て、答えの けんとうを つける`, `${b} × ${q} = ${a} だから ${q}`];
    }) },
    { id: "amari", lv: 2, w: 3, make: (rng) => {
      const b = int(rng, 12, 39), q = int(rng, 3, 9), r = int(rng, 1, b - 1), a = b * q + r;
      return duo(`${a} ÷ ${b} = ?`, [{}, { pre: "あまり" }], [q, r], [`${b}を ${round(b, 10)}と 見て けんとうを つける。大きすぎたら 1 へらす`, `${b} × ${q} = ${b * q}。${a} - ${b * q} = ${r}`]);
    } },
    { id: "bun", lv: 3, w: 2, make: (rng) => {
      const b = int(rng, 12, 36), q = int(rng, 6, 9), r = int(rng, 1, b - 1), a = b * q + r;
      return num(`${a}人が ${b}人乗りの バスに 乗ります。全員が 乗るには、バスは 何台 いる?`, q + 1, [`${a} ÷ ${b} = ${q} あまり ${r}。のこった 人は どう する?`, `のこりの ${r}人にも 1台 いる。${q} + 1 = ${q + 1}`], { unit: "台" });
    } },
  ],
  order: [
    { id: "calc", lv: 1, w: 5, make: (rng) => {
      const b = int(rng, 2, 9), c = int(rng, 2, 9), k = int(rng, 0, 2);
      if (k === 0) { const a = int(rng, 5, 60); return num(`${a} + ${b} × ${c} = ?`, a + b * c, ["かけ算を 先に 計算する", `${b} × ${c} = ${b * c}。${a} + ${b * c} = ${a + b * c}`]); }
      if (k === 1) { const a = b * c + int(rng, 3, 50); return num(`${a} - ${b} × ${c} = ?`, a - b * c, ["かけ算を 先に 計算する", `${b} × ${c} = ${b * c}。${a} - ${b * c} = ${a - b * c}`]); }
      const a = int(rng, 5, 40); return num(`${a} + ${b * c} ÷ ${b} = ?`, a + c, ["わり算を 先に 計算する", `${b * c} ÷ ${b} = ${c}。${a} + ${c} = ${a + c}`]);
    } },
    { id: "kakko", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 3, 9), b = int(rng, 2, 8), c = int(rng, 2, 9);
      return num(`(${a} + ${b}) × ${c} = ?`, (a + b) * c, ["( ) の 中を 先に 計算する", `${a} + ${b} = ${a + b}。${a + b} × ${c} = ${(a + b) * c}`]);
    } },
    { id: "shiki", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 3, 9) * 10, b = int(rng, 2, 6), c = one(rng, [500, 1000]);
      return pick(rng, `1こ ${a}円の おかしを ${b}こ 買って、${c}円 出しました。おつりを もとめる 式は?`, `${c} - ${a} × ${b}`, [`${c} - ${a} + ${b}`, `(${c} - ${a}) × ${b}`, `${a} × ${b} - ${c}`], ["出した お金から 代金を ひく", `代金は ${a} × ${b}。だから ${c} - ${a} × ${b}`]);
    } },
    { id: "kufuu", lv: 3, w: 2, make: (rng) => {
      const b = int(rng, 12, 45), a = one(rng, [99, 101, 98, 102]), d = Math.abs(a - 100), op = a > 100 ? "+" : "-";
      return num(`${a} × ${b} = ?`, a * b, [`${a}を 100 ${op} ${d} と 見る`, `100 × ${b} = ${100 * b}、${d} × ${b} = ${d * b}。${100 * b} ${op} ${d * b} = ${a * b}`]);
    } },
  ],

  // ---- 角 ----
  angle4: [
    { id: "yomu", lv: 1, w: 3, make: (rng) => {
      const deg = one(rng, [20, 30, 35, 40, 50, 55, 65, 70, 80, 100, 110, 115, 125, 130, 145, 150, 160]);
      return num("アの 角は 何度?", deg, [`0の 線から 目もりを 読む。${deg > 90 ? "90度より 大きい" : "90度より 小さい"}`, `目もりは ${deg}度`], { unit: "度", fig: { t: "protractor", deg } });
    } },
    { id: "chokusen", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 5, 31) * 5, b = a === 90 ? 85 : a;
      return num("アの 角は 何度?", 180 - b, ["まっすぐな 線（半回転）の 角は 180度", `180 - ${b} = ${180 - b}`], { unit: "度", fig: { t: "lineang", a: b } });
    } },
    { id: "jougi", lv: 2, w: 2, make: (rng) => {
      const set = one(rng, [[45, 90, 45], [30, 60, 90]]), at = int(rng, 0, 2);
      return num("三角じょうぎの アの 角は 何度?", set[at], [set[0] === 45 ? "この 三角じょうぎの 角は 45度・45度・90度" : "この 三角じょうぎの 角は 30度・60度・90度", `アは ${set[at]}度`], { unit: "度", fig: { t: "jougi", k: set[0], at } });
    } },
    { id: "kumi", lv: 3, w: 2, make: (rng) => {
      const [a, b] = one(rng, [[45, 60], [45, 30], [90, 30], [90, 45], [90, 60], [60, 45]]), sub = a > b && rng() < 0.4;
      return num(`三角じょうぎを 2まい 使って 角を 作りました。アの 角は 何度?`, sub ? a - b : a + b, [`使って いる 角は ${a}度と ${b}度`, sub ? `重なって いるから ひく。${a} - ${b} = ${a - b}` : `となりに ならべたから たす。${a} + ${b} = ${a + b}`], { unit: "度", fig: { t: "twoang", a, b, sub } });
    } },
    { id: "mukai", lv: 3, w: 2, make: (rng) => {
      const a = int(rng, 6, 16) * 5, x = a === 90 ? 80 : a, k = rng() < 0.5;
      return num("2本の 直線が 交わって います。アの 角は 何度?", k ? x : 180 - x, [k ? "向かい合う 角の 大きさは 同じ" : "まっすぐな 線の 角は 180度", k ? `だから ${x}度` : `180 - ${x} = ${180 - x}`], { unit: "度", fig: { t: "crossang", a: x, ask: k ? "op" : "side" } });
    } },
    { id: "kaiten", lv: 1, w: 1, make: (rng) => {
      const [s, a, why] = one(rng, [["1回転の 角は 何度?", 360, "直角 4つ分。90 × 4 = 360"], ["半回転の 角は 何度?", 180, "直角 2つ分。90 × 2 = 180"], ["直角は 何度?", 90, "おり紙の かどと 同じ 大きさ"], ["時計の 長い はりは、15分で 何度 回る?", 90, "1回転の 4分の1。360 ÷ 4 = 90"], ["時計の 長い はりは、30分で 何度 回る?", 180, "半回転"]]);
      return num(s, a, ["直角（90度）が いくつ分かを 考える", why], { unit: "度" });
    } },
  ],

  // ---- 折れ線グラフ ----
  linegraph4: [
    { id: "yomu", lv: 1, w: 3, make: (rng) => { const g = makeLine(rng), i = int(rng, 0, 6); return num(`${g.labels[i]}の ${g.unit === "度" ? "温度" : "数"}は 何${g.unit}?`, g.values[i], [`${g.labels[i]}の 所を 上に たどって、左の 目もりを 読む`, `${g.values[i]}${g.unit}`], { unit: g.unit, fig: g }); } },
    { id: "saikou", lv: 1, w: 1, make: (rng) => { const g = makeLine(rng), v = Math.max(...g.values), a = g.labels[g.values.indexOf(v)]; return pick(rng, "いちばん 高いのは いつ?", a, shuffle(rng, g.labels.filter((x) => x !== a)), ["線の いちばん 高い 所を さがす", `${a}で ${v}${g.unit}`], { fig: g }); } },
    { id: "henka", lv: 2, w: 3, make: (rng) => {
      const g = makeLine(rng), d = g.values.slice(1).map((x, i) => x - g.values[i]), m = Math.max(...d);
      if (d.filter((x) => x === m).length > 1 || m <= 0) return G4.linegraph4[3].make(rng);
      const i = d.indexOf(m), name = (j) => `${g.labels[j]}から ${g.labels[j + 1]}`;
      return pick(rng, "上がり方が いちばん 大きいのは いつ?", name(i), shuffle(rng, d.map((_, j) => j).filter((j) => j !== i)).map(name), ["線の かたむきが いちばん 急な 所を さがす", `${name(i)}で ${m}${g.unit} 上がって いる`], { fig: g });
    } },
    { id: "sa", lv: 2, w: 2, make: (rng) => { const g = makeLine(rng), i = int(rng, 0, 5), a = g.values[i], b = g.values[i + 1]; if (a === b) return G4.linegraph4[0].make(rng); return num(`${g.labels[i]}から ${g.labels[i + 1]}までに、何${g.unit} ${b > a ? "上がった" : "下がった"}?`, Math.abs(b - a), [`${g.labels[i]}は ${a}${g.unit}、${g.labels[i + 1]}は ${b}${g.unit}`, `${Math.max(a, b)} - ${Math.min(a, b)} = ${Math.abs(b - a)}`], { unit: g.unit, fig: g }); } },
    { id: "dochira", lv: 2, w: 1, make: (rng) => {
      const [s, a] = one(rng, [["1日の 気温の かわり方", "折れ線グラフ"], ["5人の せの 高さくらべ", "ぼうグラフ"], ["毎月 はかった 自分の 体重", "折れ線グラフ"], ["すきな きゅう食の 人数", "ぼうグラフ"], ["あさがおの つるの のび方", "折れ線グラフ"], ["図書室の 本の しゅるい別の 数", "ぼうグラフ"]]);
      return pick(rng, `${s}を 表すのは どちらの グラフ?`, a, ["折れ線グラフ", "ぼうグラフ"], ["時間と ともに かわる ようすは 折れ線、大きさくらべは ぼう", `だから ${a}`], { keep: ["折れ線グラフ", "ぼうグラフ"] });
    } },
  ],

  // ---- がい数 ----
  round4: [
    { id: "sute", lv: 1, w: 4, make: (rng) => {
      const n = int(rng, 1203, 98765), k = one(rng, n > 20000 ? [100, 1000, 10000] : [10, 100, 1000]), digit = Math.floor(n / (k / 10)) % 10;
      return num(`${n}を 四捨五入で ${place[k]}までの がい数に すると?`, round(n, k), [`${place[k]}の すぐ下の 数字を 見る。0〜4は 切りすて、5〜9は 切り上げ`, `すぐ下の 数字は ${digit}だから ${digit >= 5 ? "切り上げて" : "切りすてて"} ${round(n, k)}`]);
    } },
    { id: "keta", lv: 2, w: 2, make: (rng) => {
      const n = int(rng, 1105, 98940), len = String(n).length, m = one(rng, [1, 2]), k = 10 ** (len - m);
      return num(`${n}を 四捨五入で 上から ${m}けたの がい数に すると?`, round(n, k), [`上から ${m + 1}けた目の 数字を 見る`, `${m + 1}けた目は ${String(n)[m]}だから ${Number(String(n)[m]) >= 5 ? "切り上げて" : "切りすてて"} ${round(n, k)}`]);
    } },
    { id: "hani", lv: 3, w: 2, make: (rng) => {
      const k = one(rng, [10, 100]), v = int(rng, 3, 60) * k, low = rng() < 0.5;
      return num(`四捨五入で ${place[k]}までの がい数に すると ${v}に なる 整数で、いちばん ${low ? "小さい" : "大きい"}のは?`, low ? v - k / 2 : v + k / 2 - 1, [low ? "ちょうど 切り上がる はじめの 数を 考える" : "切りすてに なる さいごの 数を 考える", { text: `${v - k / 2}から ${v + k / 2 - 1}までが ${v}に なる`, fig: { t: "line", min: (v - k) / (k / 10), max: (v + k) / (k / 10), step: 1, big: 10, at: (low ? v - k / 2 : v + k / 2) / (k / 10), mul: k / 10 } }]);
    } },
    { id: "mitsu", lv: 2, w: 2, make: (rng) => {
      const a = int(rng, 1120, 6870), b = int(rng, 1130, 5890), k = 1000;
      return num(`${a} + ${b} の 答えを、千の位までの がい数に して から 見積もると?`, round(a, k) + round(b, k), [`先に それぞれを がい数に する。${round(a, k)}と ${round(b, k)}`, `${round(a, k)} + ${round(b, k)} = ${round(a, k) + round(b, k)}`]);
    } },
    { id: "ijou", lv: 2, w: 1, make: (rng) => {
      const n = int(rng, 11, 60), [w, a, why] = one(rng, [["以上", n, `${n}以上は ${n}を ふくむ`], ["未満", n - 1, `${n}未満は ${n}を ふくまない`], ["以下", n, `${n}以下は ${n}を ふくむ`]]);
      return num(`${n}${w}の 整数で、いちばん ${w === "以上" ? "小さい" : "大きい"}のは?`, a, ["以上・以下は その 数を ふくむ。未満は ふくまない", why]);
    } },
  ],

  // ---- 小数 ----
  decimal4: [
    { id: "kousei", lv: 1, w: 2, make: (rng) => {
      const n = int(rng, 101, 987), v = n % 10 === 0 ? n + 3 : n;
      return rng() < 0.5 ? num(`0.01を ${v}こ 集めた 数は?`, dec(v, 2), ["0.01が 100こで 1、10こで 0.1", `0.01が ${v}こで ${dec(v, 2)}`], { decimal: true }) : num(`${dec(v, 2)}は 0.01を 何こ 集めた 数?`, v, ["1は 0.01が 100こ", `${dec(v, 2)}は 0.01が ${v}こ`], { unit: "こ" });
    } },
    { id: "line", lv: 1, w: 2, make: (rng) => {
      const from = int(rng, 1, 40) * 10, at = from + int(rng, 1, 19), x = at % 10 === 0 ? at + 4 : at;
      return num("やじるしの 数は いくつ?", dec(x, 2), ["0.1を 10こに 分けて いる。1目もりは 0.01", `答えは ${dec(x, 2)}`], { decimal: true, fig: { t: "line", min: from, max: from + 20, step: 1, big: 10, at: x, p: 2 } });
    } },
    { id: "tasu", lv: 2, w: 2, make: (rng) => { const a = int(rng, 105, 680), b = int(rng, 104, 298); return num(`${dec(a, 2)} + ${dec(b, 2)} = ?`, dec(a + b, 2), ["小数点を たてに そろえて たす", `0.01が ${a + b}こで ${dec(a + b, 2)}`], { decimal: true }); } },
    { id: "hiku", lv: 2, w: 2, make: (rng) => { const a = int(rng, 320, 899), b = int(rng, 105, a - 60); return num(`${dec(a, 2)} - ${dec(b, 2)} = ?`, dec(a - b, 2), ["小数点を たてに そろえて ひく", `0.01が ${a - b}こで ${dec(a - b, 2)}`], { decimal: true }); } },
    { id: "kake", lv: 2, w: 3, make: (rng) => { const a = int(rng, 12, 89), b = int(rng, 2, 9); return num(`${dec(a)} × ${b} = ?`, dec(a * b), [`0.1が ${a}こと 考える`, `${a} × ${b} = ${a * b}。0.1が ${a * b}こで ${dec(a * b)}`], { decimal: true }); } },
    { id: "waru", lv: 3, w: 3, make: (rng) => { const b = int(rng, 2, 9), q = int(rng, 3, 38); return num(`${dec(b * q)} ÷ ${b} = ?`, dec(q), [`0.1が ${b * q}こと 考える`, `${b * q} ÷ ${b} = ${q}。0.1が ${q}こで ${dec(q)}`], { decimal: true }); } },
    { id: "wariki", lv: 3, w: 1, make: (rng) => { const [a, b] = one(rng, [[3, 4], [5, 4], [7, 5], [9, 4], [6, 8], [7, 2], [11, 4], [13, 5], [2, 8], [18, 8]]); return num(`${a} ÷ ${b} = ?（わり切れるまで）`, String(a / b), [`${a}を ${a}.0、${a}.00と 考えて つづけて わる`, `${b} × ${a / b} = ${a}`], { decimal: true }); } },
  ],

  // ---- 分数 ----
  frac4: [
    { id: "kakari", lv: 1, w: 3, make: (rng) => { const d = int(rng, 2, 8), w = int(rng, 1, 3), n = int(rng, 1, d - 1); return duo(`${w * d + n}/${d}を 帯分数に すると?`, [{}, {}, {}], [w, d, n], [`${w * d + n} ÷ ${d} = ${w} あまり ${n}`, { text: `${w}と ${n}/${d}`, fig: { t: "frac", k: "bar", n: w * d + n, d } }], { layout: "mixed" }); } },
    { id: "kari", lv: 1, w: 3, make: (rng) => { const d = int(rng, 2, 8), w = int(rng, 1, 4), n = int(rng, 1, d - 1); return duo(`${w} ${n}/${d}を 仮分数に すると?`, [{}, {}], [d, w * d + n], [`1は ${d}/${d}。${w}は ${w * d}/${d}`, `${w * d} + ${n} = ${w * d + n}。だから ${w * d + n}/${d}`], { layout: "frac" }); } },
    { id: "zu", lv: 1, w: 2, make: (rng) => { const d = one(rng, [3, 4, 5, 6]), n = d + int(rng, 1, d - 1); return duo("色を ぬった 所を 仮分数で 答えよう", [{}, {}], [d, n], [`1つを ${d}こに 分けて いる。色の ついた 数を 数える`, `1/${d}が ${n}こで ${n}/${d}`], { layout: "frac", fig: { t: "frac", k: one(rng, ["bar", "circle"]), n, d } }); } },
    { id: "tasu", lv: 2, w: 2, make: (rng) => { const d = int(rng, 4, 9), a = int(rng, 2, d - 1), b = int(rng, d - a + 1, d - 1); return duo(`${a}/${d} + ${b}/${d} = ?（仮分数で）`, [{}, {}], [d, a + b], [`1/${d}が いくつ分かで 考える`, `${a} + ${b} = ${a + b}。だから ${a + b}/${d}`], { layout: "frac" }); } },
    { id: "hiku", lv: 2, w: 2, make: (rng) => { const d = int(rng, 4, 9), a = d + int(rng, 1, d - 1), b = int(rng, 2, d - 1); return duo(`${a}/${d} - ${b}/${d} = ?`, [{}, {}], [d, a - b], [`1/${d}が ${a}こから ${b}こ ひく`, `${a} - ${b} = ${a - b}。だから ${a - b}/${d}`], { layout: "frac" }); } },
    { id: "hikaku", lv: 2, w: 1, make: (rng) => { const n = int(rng, 1, 3), ds = shuffle(rng, [4, 5, 6, 7, 8, 9]).slice(0, 4), m = Math.min(...ds); return pick(rng, "いちばん 大きい 分数は どれ?", `${n}/${m}`, ds.filter((d) => d !== m).map((d) => `${n}/${d}`), ["分子が 同じ ときは、分母が 小さい ほど 大きい", `だから ${n}/${m}`]); } },
    { id: "obi", lv: 3, w: 2, make: (rng) => { const d = int(rng, 4, 9), a = int(rng, 1, 3), b = int(rng, 1, d - 2), c = int(rng, 1, 3), e = int(rng, 1, d - 1 - b); return duo(`${a} ${b}/${d} + ${c} ${e}/${d} = ?`, [{}, {}, {}], [a + c, d, b + e], ["整数どうし、分数どうしを たす", `${a} + ${c} = ${a + c}、${b}/${d} + ${e}/${d} = ${b + e}/${d}`], { layout: "mixed" }); } },
  ],

  // ---- 面積 ----
  area4: [
    { id: "masu", lv: 1, w: 2, make: (rng) => { const w = int(rng, 3, 7), h = int(rng, 2, 5), cut = rng() < 0.5 ? int(rng, 1, Math.min(w, h) - 1 || 1) : 0; const n = w * h - cut; return num("色の ついた 所の 面積は 何cm²?（1ますは 1cm²）", n, ["1cm²の ますが いくつ あるかを 数える", cut ? `${w} × ${h} = ${w * h}。かけて いる ${cut}ますを ひいて ${n}` : `たて ${h}、横 ${w}で ${h} × ${w} = ${n}`], { unit: "cm²", fig: { t: "grid", w, h, cut } }); } },
    { id: "chou", lv: 1, w: 3, make: (rng) => { const sq = rng() < 0.3, h = int(rng, 4, 15), w = sq ? h : h + int(rng, 1, 12); return num(`${sq ? "正方形" : "長方形"}の 面積は 何cm²?`, w * h, [sq ? "正方形の 面積 = 1辺 × 1辺" : "長方形の 面積 = たて × 横", `${h} × ${w} = ${w * h}`], { unit: "cm²", fig: { t: "rect", w, h } }); } },
    { id: "hen", lv: 2, w: 2, make: (rng) => { const h = int(rng, 3, 12), w = int(rng, 5, 18); return num(`面積が ${w * h}cm²の 長方形です。横の 長さは 何cm?`, w, [`たて × 横 = 面積。${h} × □ = ${w * h}`, `${w * h} ÷ ${h} = ${w}`], { unit: "cm", fig: { t: "rect", w, h, ask: "w", area: w * h } }); } },
    { id: "eru", lv: 3, w: 3, make: (rng) => { const w = int(rng, 7, 12), h = int(rng, 6, 10), a = int(rng, 2, w - 3), b = int(rng, 2, h - 3); return num("この 形の 面積は 何cm²?", w * h - a * b, ["大きい 長方形から、かけた 所を ひく", { text: `${h} × ${w} = ${w * h}、${b} × ${a} = ${a * b}。${w * h} - ${a * b} = ${w * h - a * b}`, fig: { t: "ell", w, h, a, b, line: true } }], { unit: "cm²", fig: { t: "ell", w, h, a, b } }); } },
    { id: "tani", lv: 3, w: 2, make: (rng) => { const [s, a, u, why] = one(rng, [["1m²は 何cm²?", 10000, "cm²", "1辺が 100cmの 正方形。100 × 100 = 10000"], ["1km²は 何m²?", 1000000, "m²", "1辺が 1000mの 正方形。1000 × 1000 = 1000000"], ["1aは 何m²?", 100, "m²", "1辺が 10mの 正方形。10 × 10 = 100"], ["1haは 何m²?", 10000, "m²", "1辺が 100mの 正方形。100 × 100 = 10000"], ["3aは 何m²?", 300, "m²", "1aは 100m²。100 × 3 = 300"], ["2haは 何m²?", 20000, "m²", "1haは 10000m²。10000 × 2 = 20000"], ["4m²は 何cm²?", 40000, "cm²", "1m²は 10000cm²。10000 × 4 = 40000"]]); return num(s, a, ["正方形の 1辺の 長さで 考える", why], { unit: u }); } },
  ],

  // ---- 垂直と 平行 ----
  parallel4: [
    { id: "suichoku", lv: 1, w: 2, make: (rng) => figs(rng, "2本の 直線が 垂直なのは どれ?", { t: "twolines", k: "perp", turn: int(rng, 0, 11) * 15 }, [{ t: "twolines", k: "near", turn: int(rng, 0, 11) * 15 }, { t: "twolines", k: "cross", turn: int(rng, 0, 11) * 15 }, { t: "twolines", k: "para", turn: int(rng, 0, 11) * 15 }], (a) => ["直角に 交わる 2本の 直線を 垂直と いう", `三角じょうぎの 直角が ぴったり 合うのは ${a}`]) },
    { id: "heikou", lv: 1, w: 2, make: (rng) => figs(rng, "2本の 直線が 平行なのは どれ?", { t: "twolines", k: "para", turn: int(rng, 0, 11) * 15 }, [{ t: "twolines", k: "slant", turn: int(rng, 0, 11) * 15 }, { t: "twolines", k: "cross", turn: int(rng, 0, 11) * 15 }, { t: "twolines", k: "perp", turn: int(rng, 0, 11) * 15 }], (a) => ["どこまで のばしても 交わらない 2本が 平行", `はばが どこも 同じなのは ${a}`]) },
    { id: "haba", lv: 1, w: 1, make: (rng) => { const a = int(rng, 3, 9); return num("アと イの 直線は 平行です。ウの 長さは 何cm?", a, ["平行な 直線の はばは、どこでも 同じ", `だから ${a}cm`], { unit: "cm", fig: { t: "parawidth", a } }); } },
    { id: "kaku", lv: 2, w: 3, make: (rng) => { const x = int(rng, 7, 16) * 5, a = x === 90 ? 75 : x, same = rng() < 0.6; return num("アと イの 直線は 平行です。ウの 角は 何度?", same ? a : 180 - a, [same ? "平行な 直線は、ほかの 直線と 同じ 角度で 交わる" : "同じ 角度の 所を 見つけて、180度から ひく", same ? `だから ${a}度` : `180 - ${a} = ${180 - a}`], { unit: "度", fig: { t: "paraang", a, same } }); } },
    { id: "kotoba", lv: 2, w: 2, make: (rng) => { const [s, a, w] = one(rng, [["1本の 直線に 垂直な 2本の 直線は、たがいに どう なって いる?", "平行", ["垂直", "ななめ", "重なる"]], ["長方形の となり合う 辺は、たがいに どう なって いる?", "垂直", ["平行", "同じ 長さ", "ななめ"]], ["長方形の 向かい合う 辺は、たがいに どう なって いる?", "平行", ["垂直", "交わる", "ななめ"]], ["線路の 2本の レールのように、はばが どこも 同じ 2本の 直線は?", "平行", ["垂直", "ななめ", "直角"]]]); return pick(rng, s, a, w, ["図を かいて たしかめよう", `答えは ${a}`]); } },
  ],

  // ---- いろいろな 四角形 ----
  quad4: [
    { id: "namae", lv: 1, w: 3, make: (rng) => { const [k, n, why] = one(rng, QUADS), names = QUADS.map((x) => x[1]); return pick(rng, "この 四角形に いちばん ぴったりの 名前は?", n, shuffle(rng, names.filter((x) => x !== n)), [`辺の 長さと、平行な 辺の 組を しらべる`, `${why.replace(/な$/, "")}。だから ${n}`], { fig: { t: "quad", k, marks: true } }); } },
    { id: "doko", lv: 1, w: 2, make: (rng) => { const [k, n, why] = one(rng, QUADS); return figs(rng, `${n}は どれ?`, { t: "quad", k, marks: true }, shuffle(rng, NOT[k]).slice(0, 3).map((x) => ({ t: "quad", k: x, marks: true })), (a) => [`${why}のは どれ?`, `${a}が ${n}`]); } },
    { id: "henka", lv: 2, w: 3, make: (rng) => { const a = int(rng, 4, 9), b = a + int(rng, 2, 5), d = int(rng, 10, 15) * 5, k = int(rng, 0, 3); if (k === 0) return num("平行四辺形です。アの 長さは 何cm?", b, ["平行四辺形の 向かい合う 辺の 長さは 同じ", `だから ${b}cm`], { unit: "cm", fig: { t: "quadask", k: "para", a, b, ask: "len" } }); if (k === 1) return num("平行四辺形です。アの 角は 何度?", d, ["平行四辺形の 向かい合う 角の 大きさは 同じ", `だから ${d}度`], { unit: "度", fig: { t: "quadask", k: "para", a, b, d, ask: "op" } }); if (k === 2) return num("平行四辺形です。アの 角は 何度?", 180 - d, ["平行四辺形の となり合う 角を たすと 180度", `180 - ${d} = ${180 - d}`], { unit: "度", fig: { t: "quadask", k: "para", a, b, d, ask: "next" } }); return num("ひし形です。まわりの 長さは 何cm?", a * 4, ["ひし形の 4つの 辺は みんな 同じ 長さ", `${a} × 4 = ${a * 4}`], { unit: "cm", fig: { t: "quadask", k: "rhombus", a, ask: "round" } }); } },
    { id: "taikaku", lv: 3, w: 3, make: (rng) => { const [s, a, why] = one(rng, [["2本の 対角線の 長さが 同じで、垂直に 交わる 四角形は?", "正方形", "長方形は 長さだけ、ひし形は 垂直だけ"], ["2本の 対角線が 垂直に 交わるが、長さが ちがう 四角形は?", "ひし形", "正方形は 長さも 同じ"], ["2本の 対角線の 長さは 同じだが、垂直に 交わらない 四角形は?", "長方形", "正方形は 垂直にも 交わる"]]); return pick(rng, s, a, ["正方形", "長方形", "ひし形", "平行四辺形"], ["四角形に 対角線を 引いて くらべる", `${why}。だから ${a}`]); } },
  ],
};
const QUADS = [
  ["trap", "台形", "向かい合う 1組の 辺だけが 平行な"],
  ["para", "平行四辺形", "向かい合う 2組の 辺が 平行な"],
  ["rhombus", "ひし形", "4つの 辺の 長さが みんな 同じな"],
  ["rect", "長方形", "4つの 角が みんな 直角な"],
  ["square", "正方形", "4つの 辺の 長さが 同じで、角が みんな 直角な"],
];
// ちがう答えに 使ってよい形。長方形も 平行四辺形の 仲間なので、答えが 2つに ならないように 分けておく
const NOT = {
  trap: ["kite", "free1", "free2"],
  para: ["trap", "kite", "free1", "free2"],
  rhombus: ["para", "rect", "trap", "kite"],
  rect: ["para", "rhombus", "trap", "kite"],
  square: ["para", "rhombus", "trap", "rect"],
};
function makeLine(rng) {
  const [title, labels, unit] = one(rng, LINES);
  let v = int(rng, 8, 16);
  const values = labels.map((_, i) => {
    const x = v;
    v = Math.max(4, Math.min(29, v + (title.includes("気温") && i >= 4 ? int(rng, -4, 1) : int(rng, 0, 5))));
    return x;
  });
  return { t: "lineg", title, labels, values, unit, max: 30, big: 5, small: 1 };
}
