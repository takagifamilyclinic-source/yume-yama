// 答え合わせ（純粋）。
//   "ok"   … せいかい
//   "same" … 分数の 大きさは 同じだが、書き方が ちがう（約分して いない など）。まちがいに しないで、直して もらう
//   "ng"   … まちがい
const nums = (v) => String(v).split(",").map((x) => (x.trim() === "" ? NaN : Number(x)));

function valueOf(layout, v) {
  const [w, d, n] = layout === "mixed" ? v : [0, v[0], v[1]];
  return d > 0 ? w + n / d : NaN;
}

export function judge(q, value) {
  if (q.kind === "choice") return String(value) === String(q.answer) ? "ok" : "ng";
  const want = nums(q.answer);
  const got = nums(value);
  if (got.length !== want.length || got.some(Number.isNaN)) return "ng";
  if (got.every((x, i) => x === want[i])) return "ok";
  if (q.layout === "frac" || q.layout === "mixed") {
    const a = valueOf(q.layout, want);
    const b = valueOf(q.layout, got);
    if (Math.abs(a - b) < 1e-9) return "same";
  }
  return "ng";
}

// 画面に出す 答えの文（「3じ 15ふん」「3/4」「12こ」）
export const answerText = (q) => q.show ?? `${q.answer}${q.unit ?? ""}`;
