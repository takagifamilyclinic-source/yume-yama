// 5・6年の算数の問題づくり（純粋）。
// 問題 = { skillTag, text, answer, explanation, decimal?, choices? }
//   answer が数 … キーパッドで答える（decimal:true なら小数点のキーを出す）
//   choices あり … 4たく（分数の答え）
// 問題文と解説の漢字は小3までにする（下の学年の子が先どりしても読めるように）。
import { shuffle } from "./quiz-util.js";

const int = (rng, min, max) => Math.floor(rng() * (max - min + 1)) + min;
const one = (rng, arr) => arr[Math.floor(rng() * arr.length)];
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a / gcd(a, b)) * b;
// 整数 n を 10 や 100 でわった小数の表示（誤差を出さない）
const dec = (n, div) => String(n / div);
const PI100 = 314;

function q(skillTag, text, answer, explanation, extra = {}) {
  return { skillTag, text, answer, explanation, ...extra };
}

// 分数（約分ずみ）。分母が1なら整数で書く。
function frac(n, d) {
  const g = gcd(Math.abs(n), Math.abs(d));
  const a = n / g;
  const b = d / g;
  return { n: a, d: b, text: b === 1 ? String(a) : `${a}/${b}`, value: a / b };
}

// 4たくを作る。正解と同じ大きさの選択肢は入れない。
function fracChoices(rng, answer, candidates) {
  const out = [];
  const seen = new Set([answer.text]);
  const push = (f) => {
    if (!f || f.n <= 0 || f.d <= 0) return;
    if (Math.abs(f.value - answer.value) < 1e-9) return;
    if (seen.has(f.text)) return;
    seen.add(f.text);
    out.push(f.text);
  };
  for (const c of candidates) if (out.length < 3) push(c);
  let guard = 0;
  while (out.length < 3 && guard++ < 200)
    push(frac(answer.n + int(rng, -3, 4), answer.d + int(rng, 0, 3)));
  return shuffle(rng, [answer.text, ...out]);
}

const GENERATORS = {
  // ---------- 5年 ----------
  "dec-mul": (rng) => {
    if (rng() < 0.5) {
      let a = int(rng, 11, 99);
      if (a % 10 === 0) a += 1;
      const b = int(rng, 2, 9);
      const ans = (a * b) / 10;
      return q(
        "dec-mul",
        `${dec(a, 10)} × ${b} = ?`,
        ans,
        `${a} × ${b} = ${a * b}。小数点を 1つ もどして ${ans}`,
        { decimal: true },
      );
    }
    const a = int(rng, 2, 9);
    const b = int(rng, 2, 9);
    const ans = (a * b) / 100;
    return q(
      "dec-mul",
      `${dec(a, 10)} × ${dec(b, 10)} = ?`,
      ans,
      `${a} × ${b} = ${a * b}。小数点を 2つ もどして ${ans}`,
      { decimal: true },
    );
  },
  "dec-div": (rng) => {
    const d = one(rng, [2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 16, 24, 25]);
    const ans = int(rng, 2, 9);
    const a = d * ans;
    return q(
      "dec-div",
      `${dec(a, 10)} ÷ ${dec(d, 10)} = ?`,
      ans,
      `どちらも 10倍して ${a} ÷ ${d} = ${ans}`,
    );
  },
  volume: (rng) => {
    if (rng() < 0.3) {
      const a = int(rng, 2, 9);
      return q(
        "volume",
        `1つの へんが ${a}cm の 立方体の 体せきは 何cm³?`,
        a * a * a,
        `${a} × ${a} × ${a} = ${a * a * a}`,
      );
    }
    const a = int(rng, 2, 9);
    const b = int(rng, 2, 9);
    const c = int(rng, 2, 9);
    return q(
      "volume",
      `たて ${a}cm、よこ ${b}cm、高さ ${c}cm の 直方体の 体せきは 何cm³?`,
      a * b * c,
      `たて × よこ × 高さ = ${a} × ${b} × ${c} = ${a * b * c}`,
    );
  },
  "lcm-gcd": (rng) => {
    if (rng() < 0.5) {
      const a = int(rng, 2, 9);
      let b = int(rng, 2, 12);
      if (b === a) b += 1;
      const ans = lcm(a, b);
      return q(
        "lcm-gcd",
        `${a} と ${b} の 公倍数の うち、いちばん 小さい 数は?`,
        ans,
        `${a} の 倍数と ${b} の 倍数で、はじめて 同じに なるのは ${ans}`,
      );
    }
    const g = int(rng, 2, 9);
    const pairs = [
      [1, 2],
      [1, 3],
      [2, 3],
      [3, 4],
      [2, 5],
      [3, 5],
      [4, 5],
    ];
    const [m, n] = one(rng, pairs);
    return q(
      "lcm-gcd",
      `${g * m} と ${g * n} の 公やく数の うち、いちばん 大きい 数は?`,
      g,
      `${g * m} = ${g} × ${m}、${g * n} = ${g} × ${n}。どちらも わりきれる いちばん 大きい 数は ${g}`,
    );
  },
  "frac-add": (rng) => {
    let b = int(rng, 2, 8);
    let d = int(rng, 2, 8);
    if (b === d) d = d === 8 ? 3 : d + 1;
    const a = int(rng, 1, b - 1);
    const c = int(rng, 1, d - 1);
    const l = lcm(b, d);
    const x = a * (l / b);
    const y = c * (l / d);
    const minus = rng() < 0.4 && x !== y;
    if (minus) {
      const big = x > y ? [a, b, x] : [c, d, y];
      const small = x > y ? [c, d, y] : [a, b, x];
      const ans = frac(big[2] - small[2], l);
      return q(
        "frac-add",
        `${big[0]}/${big[1]} − ${small[0]}/${small[1]} = ?`,
        ans.text,
        `分母を ${l} に そろえて ${big[2]}/${l} − ${small[2]}/${l} = ${ans.text}`,
        {
          choices: fracChoices(rng, ans, [
            frac(
              Math.abs(big[0] - small[0]) || 1,
              Math.abs(big[1] - small[1]) || 1,
            ),
            frac(big[2] + small[2], l),
            frac(Math.abs(big[0] - small[0]) || 1, l),
          ]),
        },
      );
    }
    const ans = frac(x + y, l);
    return q(
      "frac-add",
      `${a}/${b} + ${c}/${d} = ?`,
      ans.text,
      `分母を ${l} に そろえて ${x}/${l} + ${y}/${l} = ${ans.text}`,
      {
        choices: fracChoices(rng, ans, [
          frac(a + c, b + d),
          frac(a + c, l),
          frac(a * c, b * d),
        ]),
      },
    );
  },
  average: (rng) => {
    const n = int(rng, 3, 5);
    const mean = int(rng, 6, 30);
    const vals = Array.from({ length: n }, () => mean);
    for (let i = 0; i < n - 1; i++) {
      const dlt = int(rng, 0, 5);
      vals[i] += dlt;
      vals[i + 1] -= dlt;
    }
    const list = shuffle(rng, vals);
    return q(
      "average",
      `${list.join("、")} の 平きんは?`,
      mean,
      `ぜんぶ たすと ${mean * n}。${mean * n} ÷ ${n} = ${mean}`,
    );
  },
  speed: (rng) => {
    const v = int(rng, 3, 12) * 5;
    const t = int(rng, 2, 6);
    const d = v * t;
    const kind = int(rng, 0, 2);
    if (kind === 0)
      return q(
        "speed",
        `${d}km を ${t}時間で 走る 車の 時速は 何km?`,
        v,
        `道のり ÷ 時間 = ${d} ÷ ${t} = ${v}`,
      );
    if (kind === 1)
      return q(
        "speed",
        `時速 ${v}km で ${t}時間 進むと 何km?`,
        d,
        `速さ × 時間 = ${v} × ${t} = ${d}`,
      );
    return q(
      "speed",
      `時速 ${v}km で ${d}km 進むには 何時間 かかる?`,
      t,
      `道のり ÷ 速さ = ${d} ÷ ${v} = ${t}`,
    );
  },
  area: (rng) => {
    const kind = int(rng, 0, 2);
    if (kind === 0) {
      const b = int(rng, 2, 12);
      let hh = int(rng, 2, 12);
      if ((b * hh) % 2 === 1) hh += 1;
      return q(
        "area",
        `ていへん ${b}cm、高さ ${hh}cm の 三角形の 面せきは 何cm²?`,
        (b * hh) / 2,
        `ていへん × 高さ ÷ 2 = ${b} × ${hh} ÷ 2 = ${(b * hh) / 2}`,
      );
    }
    if (kind === 1) {
      const b = int(rng, 2, 12);
      const hh = int(rng, 2, 12);
      return q(
        "area",
        `ていへん ${b}cm、高さ ${hh}cm の 平行四へん形の 面せきは 何cm²?`,
        b * hh,
        `ていへん × 高さ = ${b} × ${hh} = ${b * hh}`,
      );
    }
    const a = int(rng, 2, 8);
    const b = a + int(rng, 1, 6);
    let hh = int(rng, 2, 10);
    if (((a + b) * hh) % 2 === 1) hh += 1;
    return q(
      "area",
      `上が ${a}cm、下が ${b}cm、高さ ${hh}cm の 台形の 面せきは 何cm²?`,
      ((a + b) * hh) / 2,
      `(上 + 下) × 高さ ÷ 2 = (${a} + ${b}) × ${hh} ÷ 2 = ${((a + b) * hh) / 2}`,
    );
  },
  percent: (rng) => {
    if (rng() < 0.5) {
      const base = int(rng, 2, 20) * 100;
      const p = int(rng, 1, 19) * 5;
      return q(
        "percent",
        `${base}円の ${p}% は 何円?`,
        (base * p) / 100,
        `${p}% は 0.${String(p).padStart(2, "0")}。${base} × 0.${String(p).padStart(2, "0")} = ${(base * p) / 100}`,
      );
    }
    const whole = one(rng, [20, 40, 60, 80, 200]);
    const ans = int(rng, 1, 19) * 5;
    const part = (whole * ans) / 100;
    return q(
      "percent",
      `${whole}人の うち ${part}人は 何%?`,
      ans,
      `${part} ÷ ${whole} × 100 = ${ans}`,
    );
  },
  "unit-rate": (rng) => {
    const k = int(rng, 2, 9);
    const a = int(rng, 2, 9);
    if (rng() < 0.5)
      return q(
        "unit-rate",
        `${a}m² の へやに ${a * k}人 います。1m² あたり 何人?`,
        k,
        `${a * k} ÷ ${a} = ${k}`,
      );
    const price = k * 10;
    return q(
      "unit-rate",
      `${a}こで ${a * price}円の おかしは、1こ あたり 何円?`,
      price,
      `${a * price} ÷ ${a} = ${price}`,
    );
  },
  angle: (rng) => {
    if (rng() < 0.6) {
      const a = int(rng, 4, 20) * 5;
      const b = int(rng, 4, Math.floor((170 - a) / 5)) * 5;
      return q(
        "angle",
        `三角形の 2つの 角が ${a}° と ${b}° です。のこりの 角は 何°?`,
        180 - a - b,
        `三角形の 3つの 角を たすと 180°。180 − ${a} − ${b} = ${180 - a - b}`,
      );
    }
    const a = int(rng, 12, 24) * 5;
    const b = int(rng, 12, 22) * 5;
    const c = int(rng, 10, 20) * 5;
    return q(
      "angle",
      `四角形の 3つの 角が ${a}°、${b}°、${c}° です。のこりの 角は 何°?`,
      360 - a - b - c,
      `四角形の 4つの 角を たすと 360°。360 − ${a} − ${b} − ${c} = ${360 - a - b - c}`,
    );
  },
  circumference: (rng) => {
    if (rng() < 0.5) {
      const d = int(rng, 2, 20);
      const ans = (d * PI100) / 100;
      return q(
        "circumference",
        `直けい ${d}cm の 円の まわりの 長さは 何cm?（円しゅうりつは 3.14）`,
        ans,
        `直けい × 3.14 = ${d} × 3.14 = ${ans}`,
        { decimal: true },
      );
    }
    const r = int(rng, 1, 10);
    const ans = (2 * r * PI100) / 100;
    return q(
      "circumference",
      `半けい ${r}cm の 円の まわりの 長さは 何cm?（円しゅうりつは 3.14）`,
      ans,
      `直けいは ${2 * r}cm。${2 * r} × 3.14 = ${ans}`,
      { decimal: true },
    );
  },

  // ---------- 6年 ----------
  "frac-mul": (rng) => {
    const b = int(rng, 2, 9);
    const d = int(rng, 2, 9);
    const a = int(rng, 1, b - 1);
    const c = int(rng, 1, d - 1);
    const ans = frac(a * c, b * d);
    return q(
      "frac-mul",
      `${a}/${b} × ${c}/${d} = ?`,
      ans.text,
      `分母どうし、分子どうしを かける。${a * c}/${b * d} = ${ans.text}`,
      {
        choices: fracChoices(rng, ans, [
          frac(a * d, b * c),
          frac(a + c, b + d),
          frac(a * c, b + d),
        ]),
      },
    );
  },
  "frac-div": (rng) => {
    const b = int(rng, 2, 9);
    const d = int(rng, 2, 9);
    const a = int(rng, 1, b - 1);
    const c = int(rng, 1, d - 1);
    const ans = frac(a * d, b * c);
    return q(
      "frac-div",
      `${a}/${b} ÷ ${c}/${d} = ?`,
      ans.text,
      `わる数を ひっくりかえして かける。${a}/${b} × ${d}/${c} = ${ans.text}`,
      {
        choices: fracChoices(rng, ans, [
          frac(a * c, b * d),
          frac(b * c, a * d),
          frac(a + d, b + c),
        ]),
      },
    );
  },
  letter: (rng) => {
    const kind = int(rng, 0, 3);
    const a = int(rng, 2, 12);
    const x = int(rng, 2, 15);
    if (kind === 0)
      return q(
        "letter",
        `x + ${a} = ${x + a} の とき、x は?`,
        x,
        `x = ${x + a} − ${a} = ${x}`,
      );
    if (kind === 1)
      return q(
        "letter",
        `x − ${a} = ${x} の とき、x は?`,
        x + a,
        `x = ${x} + ${a} = ${x + a}`,
      );
    if (kind === 2)
      return q(
        "letter",
        `x × ${a} = ${x * a} の とき、x は?`,
        x,
        `x = ${x * a} ÷ ${a} = ${x}`,
      );
    return q(
      "letter",
      `x ÷ ${a} = ${x} の とき、x は?`,
      x * a,
      `x = ${x} × ${a} = ${x * a}`,
    );
  },
  ratio: (rng) => {
    const pairs = [
      [1, 2],
      [1, 3],
      [2, 3],
      [3, 4],
      [2, 5],
      [3, 5],
      [4, 5],
      [5, 6],
      [3, 7],
    ];
    const [m, n] = one(rng, pairs);
    const k = int(rng, 2, 9);
    if (rng() < 0.5)
      return q(
        "ratio",
        `${m * k}:${n * k} を かんたんに すると ${m}:□。□は?`,
        n,
        `どちらも ${k} で わる。${m * k} ÷ ${k} = ${m}、${n * k} ÷ ${k} = ${n}`,
      );
    return q(
      "ratio",
      `${m}:${n} = ${m * k}:□。□は?`,
      n * k,
      `${m} を ${k}倍して ${m * k}。${n} も ${k}倍して ${n * k}`,
    );
  },
  "circle-area": (rng) => {
    const r = int(rng, 1, 10);
    const ans = (r * r * PI100) / 100;
    return q(
      "circle-area",
      `半けい ${r}cm の 円の 面せきは 何cm²?（円しゅうりつは 3.14）`,
      ans,
      `半けい × 半けい × 3.14 = ${r} × ${r} × 3.14 = ${ans}`,
      { decimal: true },
    );
  },
  prism: (rng) => {
    const hh = int(rng, 2, 12);
    if (rng() < 0.6) {
      const s = int(rng, 3, 30);
      const name = rng() < 0.5 ? "角柱" : "円柱";
      return q(
        "prism",
        `そこの 面せきが ${s}cm²、高さが ${hh}cm の ${name}の 体せきは 何cm³?`,
        s * hh,
        `そこの 面せき × 高さ = ${s} × ${hh} = ${s * hh}`,
      );
    }
    const b = int(rng, 2, 10);
    let th = int(rng, 2, 10);
    if ((b * th) % 2 === 1) th += 1;
    const s = (b * th) / 2;
    return q(
      "prism",
      `そこが「ていへん ${b}cm、高さ ${th}cm の 三角形」で、柱の 高さが ${hh}cm の 三角柱の 体せきは 何cm³?`,
      s * hh,
      `そこの 面せきは ${b} × ${th} ÷ 2 = ${s}。${s} × ${hh} = ${s * hh}`,
    );
  },
  proportion: (rng) => {
    if (rng() < 0.5) {
      const k = int(rng, 2, 9);
      const x1 = int(rng, 2, 6);
      let x2 = int(rng, 2, 12);
      if (x2 === x1) x2 += 1;
      return q(
        "proportion",
        `y は x に ひれい します。x が ${x1} の とき y は ${k * x1}。x が ${x2} の とき y は?`,
        k * x2,
        `y = ${k} × x。${k} × ${x2} = ${k * x2}`,
      );
    }
    const k = one(rng, [12, 18, 24, 30, 36, 48, 60]);
    const divs = [];
    for (let i = 2; i < k; i++) if (k % i === 0) divs.push(i);
    const x1 = one(rng, divs);
    let x2 = one(rng, divs);
    if (x2 === x1) x2 = divs[(divs.indexOf(x1) + 1) % divs.length];
    return q(
      "proportion",
      `y は x に 反ひれい します。x が ${x1} の とき y は ${k / x1}。x が ${x2} の とき y は?`,
      k / x2,
      `x × y は いつも ${k}。${k} ÷ ${x2} = ${k / x2}`,
    );
  },
  cases: (rng) => {
    const kind = int(rng, 0, 2);
    if (kind === 0) {
      const n = int(rng, 3, 5);
      let f = 1;
      const parts = [];
      for (let i = n; i >= 1; i--) {
        f *= i;
        parts.push(i);
      }
      return q(
        "cases",
        `${n}人が 1れつに ならぶ ならび方は 何通り?`,
        f,
        `${parts.join(" × ")} = ${f}`,
      );
    }
    const n = int(rng, 3, 7);
    const ans = (n * (n - 1)) / 2;
    if (kind === 1)
      return q(
        "cases",
        `${n}チームが、どの チームとも 1回ずつ たたかうと、ぜんぶで 何しあい?`,
        ans,
        `${n} × ${n - 1} ÷ 2 = ${ans}（同じ 組を 2回 数えない）`,
      );
    return q(
      "cases",
      `${n}しゅるいの くだものから 2しゅるいを えらぶ えらび方は 何通り?`,
      ans,
      `${n} × ${n - 1} ÷ 2 = ${ans}（じゅんばんは かんけい ない）`,
    );
  },
  data: (rng) => {
    const n = one(rng, [5, 7]);
    if (rng() < 0.5) {
      const vals = Array.from({ length: n }, () => int(rng, 1, 20));
      const sorted = [...vals].sort((a, b) => a - b);
      const ans = sorted[(n - 1) / 2];
      return q(
        "data",
        `${vals.join("、")} を 小さい じゅんに ならべた とき、まん中の 数（中央ち）は?`,
        ans,
        `ならべると ${sorted.join("、")}。まん中は ${ans}`,
      );
    }
    const mode = int(rng, 1, 9);
    const others = [];
    let v = 1;
    while (others.length < n - 3) {
      if (v !== mode) others.push(v + int(rng, 0, 1) * 10);
      v += 2;
    }
    const uniq = [...new Set(others)].filter((x) => x !== mode);
    while (uniq.length < n - 3) uniq.push(30 + uniq.length);
    const vals = shuffle(rng, [mode, mode, mode, ...uniq]);
    return q(
      "data",
      `${vals.join("、")} の 中で、いちばん 多く 出てくる 数は?`,
      mode,
      `${mode} が 3回 出てくる`,
    );
  },
  scale: (rng) => {
    const s = one(rng, [1000, 2000, 5000, 10000, 25000, 50000]);
    const c = int(rng, 2, 9);
    return q(
      "scale",
      `1:${s} の 地図で ${c}cm の 長さは、じっさいには 何m?`,
      (c * s) / 100,
      `${c} × ${s} = ${c * s}cm。100 で わって ${(c * s) / 100}m`,
    );
  },
};

export const UPPER_SKILLS = Object.keys(GENERATORS);

export function isUpperSkill(skillTag) {
  return Object.hasOwn(GENERATORS, skillTag);
}

export function generateUpper(skillTag, rng = Math.random) {
  const gen = GENERATORS[skillTag];
  if (!gen) throw new Error(`unknown skill: ${skillTag}`);
  return gen(rng);
}
