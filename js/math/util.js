// 算数の問題づくりの道具（純粋）。
// 1問 = {
//   kind: "number" | "choice",
//   text, answer, steps:[文 | {text, fig}],      steps は解説の手順。steps[0] は「ヒント」にも使うので、答えを書かない（2つ以上あるとき）
//   unit?                                         … 答えのうしろに出す単位（こ・cm など）
//   parts?:[{pre?,u?}], layout?:"row"|"frac"|"mixed" … 数を2つ以上答える。answer は "3,15" の形、show は「3じ15ふん」
//   fig?                                          … 問題の絵（js/ui/fig.js が描く）
//   cfig?:[絵…]                                   … 選ぶものが絵のとき（choices は ア・イ・ウ・エ）
//   decimal?:true                                 … 小数点のキーを出す
// }
import { shuffle } from "../quiz-util.js";

export { shuffle };
export const int = (rng, a, b) => Math.floor(rng() * (b - a + 1)) + a;
export const one = (rng, arr) => arr[Math.floor(rng() * arr.length)];
export const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
export const KANA = ["ア", "イ", "ウ", "エ", "オ", "カ"];
export const range = (n, f = (i) => i) => Array.from({ length: n }, (_, i) => f(i));
// 小数の誤差を出さない（n は整数、p は小数の けた数）
export const dec = (n, p = 1) => String(Number((n / 10 ** p).toFixed(p)));

const list = (x) => [].concat(x);

export const num = (text, answer, steps, extra = {}) => ({
  kind: "number",
  text,
  answer: Number(answer),
  steps: list(steps),
  ...(String(answer).includes(".") ? { decimal: true } : {}),
  ...extra,
});

// 数を2つ以上答える。show は画面に出す答えの文
export function duo(text, parts, answers, steps, extra = {}) {
  const layout = extra.layout ?? "row";
  const show =
    layout === "frac"
      ? `${answers[1]}/${answers[0]}`
      : layout === "mixed"
        ? `${answers[0]} ${answers[2]}/${answers[1]}`
        : parts.map((p, i) => `${p.pre ? p.pre + " " : ""}${answers[i]}${p.u ?? ""}`).join(" ");
  return {
    kind: "number",
    text,
    parts,
    layout,
    answer: answers.join(","),
    show,
    steps: list(steps),
    ...extra,
  };
}
// 分数で答える（分母・分子の じゅんに 入れる）
export const fracAns = (text, d, n, steps, extra = {}) =>
  duo(text, [{}, {}], [d, n], steps, { layout: "frac", ...extra });

// 4たく（ちがう答えは 重なりを のぞいて 3つまで）
export function pick(rng, text, answer, wrong, steps, extra = {}) {
  const a = String(answer);
  const others = [...new Set(wrong.map(String))].filter((x) => x !== a).slice(0, 3);
  return {
    kind: "choice",
    text,
    answer: a,
    choices: extra.keep
      ? [a, ...others].sort((x, y) => extra.keep.indexOf(x) - extra.keep.indexOf(y))
      : shuffle(rng, [a, ...others]),
    steps: list(steps),
    ...Object.fromEntries(Object.entries(extra).filter(([k]) => k !== "keep")),
  };
}

// 絵から えらぶ。good が 正しい絵、bads が ちがう絵。steps は 答えの記号を受け取る関数でもよい
export function figs(rng, text, good, bads, steps, extra = {}) {
  const order = shuffle(rng, [good, ...bads]);
  const at = order.indexOf(good);
  return {
    kind: "choice",
    text,
    answer: KANA[at],
    choices: KANA.slice(0, order.length),
    cfig: order,
    steps: list(typeof steps === "function" ? steps(KANA[at]) : steps),
    ...extra,
  };
}

// ---- ひらがなの 数え方（1・2年） ----
export const fun = (n) => ([1, 3, 4, 6, 8, 0].includes(n % 10) ? "ぷん" : "ふん");
export const hon = (n) =>
  n % 10 === 3 ? "ぼん" : [1, 6, 8, 0].includes(n % 10) ? "ぽん" : "ほん";
export const hiki = (n) =>
  n % 10 === 3 ? "びき" : [1, 6, 8, 0].includes(n % 10) ? "ぴき" : "ひき";

// 時こく：分の通し（0〜719）と 時・分
export const hm = (t) => {
  const x = ((t % 720) + 720) % 720;
  return { h: Math.floor(x / 60) || 12, m: x % 60 };
};
export const clock = (t, more = {}) => ({ t: "clock", ...hm(t), ...more });
