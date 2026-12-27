// 算数の問題の倉庫（純粋）。技の名前ごとに「型」を持ち、型を まんべんなく・やさしい順に出す。
// 型の中身は js/math/g1.js 〜 g56.js。1問の形は js/math/util.js の先頭に書いてある。
import { G1 } from "./math/g1.js";
import { G2 } from "./math/g2.js";
import { G3 } from "./math/g3.js";
import { G4 } from "./math/g4.js";
import { G5, G6 } from "./math/g56.js";
import { shuffle } from "./quiz-util.js";

export const BANK = { ...G1, ...G2, ...G3, ...G4, ...G5, ...G6 };
export const SKILLS = Object.keys(BANK);

const patternsOf = (skill) => {
  const ps = BANK[skill];
  if (!ps) throw new Error(`unknown skill: ${skill}`);
  return ps;
};

// 同じ問題かどうかを見分ける札（絵がちがえば別の問題）
export const keyOf = (q) =>
  `${q.text}|${q.answer}|${JSON.stringify(q.fig ?? "")}|${JSON.stringify(q.cfig ?? "")}`;

// 型を1つ指定して1問
export function makeFrom(skill, patId, rng = Math.random) {
  const ps = patternsOf(skill);
  const p = ps.find((x) => x.id === patId) ?? ps[0];
  return { ...p.make(rng), pat: p.id, lv: p.lv };
}

// 重みに合わせて count 個の型を選ぶ。どの型も なるべく1回は出て、多いものほど多く出る
function plan(ps, count, rng) {
  const sum = ps.reduce((s, p) => s + p.w, 0);
  const rows = shuffle(rng, ps).map((p) => ({ p, want: (count * p.w) / sum, n: 0 }));
  for (let i = 0; i < count; i++) {
    rows.sort((a, b) => b.want - b.n - (a.want - a.n));
    rows[0].n += 1;
  }
  return rows.flatMap((r) => Array(r.n).fill(r.p));
}

// 1回分。やさしい → むずかしい の順。同じ問題は続けて出さない
export function makeSet(skill, count, rng = Math.random) {
  const ps = patternsOf(skill);
  const seen = new Set();
  const out = plan(ps, count, rng).map((p) => {
    let q;
    for (let t = 0; t < 30; t++) {
      q = { ...p.make(rng), pat: p.id, lv: p.lv };
      if (!seen.has(keyOf(q))) break;
    }
    seen.add(keyOf(q));
    return q;
  });
  // 同じ段の中は ばらばらの順
  const slot = new Map(out.map((q) => [q, rng()]));
  return out.sort((a, b) => a.lv - b.lv || slot.get(a) - slot.get(b));
}

// 1問だけ（関門・かくにん用。むずかしすぎない型から）
export function makeOne(skill, rng = Math.random) {
  const ps = patternsOf(skill);
  const sum = ps.reduce((s, p) => s + p.w, 0);
  let r = rng() * sum;
  const p = ps.find((x) => (r -= x.w) < 0) ?? ps[ps.length - 1];
  return { ...p.make(rng), pat: p.id, lv: p.lv };
}
