// 指で 書く（純粋）。書いた 線が、お手本の「次の 1画」に 合っているかを しらべる。
// 座標は 109×109 の ます（お手本の データと 同じ。データは 10倍の 整数）。
//   データ … data/kanji/kaki-g*.js（KanjiVG から。CC BY-SA 3.0）
export const BOX = 109;
const N = 24; // 1画を くらべる 点の 数

// ---- お手本の 線を 点に する ----
// "x,yc…"（10倍の 整数・3次曲線）→ 等しい 間の N点
function flatten(d) {
  const v = d.match(/-?\d+/g).map(Number);
  let [x, y] = v;
  const out = [[x / 10, y / 10]];
  for (let i = 2; i < v.length; i += 6) {
    const p = [x + v[i], y + v[i + 1], x + v[i + 2], y + v[i + 3], x + v[i + 4], y + v[i + 5]];
    for (let k = 1; k <= 12; k++) {
      const t = k / 12;
      const s = 1 - t;
      const w = [s * s * s, 3 * s * s * t, 3 * s * t * t, t * t * t];
      out.push([(w[0] * x + w[1] * p[0] + w[2] * p[2] + w[3] * p[4]) / 10, (w[0] * y + w[1] * p[1] + w[2] * p[3] + w[3] * p[5]) / 10]);
    }
    [x, y] = [p[4], p[5]];
  }
  return out;
}
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const lengthOf = (pts) => pts.reduce((t, p, i) => (i ? t + dist(p, pts[i - 1]) : 0), 0);

// 点の 列を、同じ 間の n点に ならべなおす
export function resample(pts, n = N) {
  const total = lengthOf(pts);
  if (total < 0.01) return Array.from({ length: n }, () => [...pts[0]]);
  const step = total / (n - 1);
  const out = [[...pts[0]]];
  let walked = 0;
  for (let i = 1; i < pts.length && out.length < n; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const seg = dist(a, b);
    while (seg > 0 && walked + seg >= step * out.length - 1e-9 && out.length < n) {
      const t = (step * out.length - walked) / seg;
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
    walked += seg;
  }
  while (out.length < n) out.push([...pts.at(-1)]);
  return out;
}

// 字の データ → 画の 一覧 [{d, pts, len}]
export function strokesOf(data) {
  return data.split("|").map((s) => {
    const raw = flatten(s);
    return { d: "M" + s, pts: resample(raw), len: lengthOf(raw) };
  });
}

// ---- くらべる ----
const center = (p) => [p.reduce((t, a) => t + a[0], 0) / p.length, p.reduce((t, a) => t + a[1], 0) / p.length];
const mean = (a, b) => a.reduce((t, p, i) => t + dist(p, b[i]), 0) / a.length;
const heading = (p) => [p.at(-1)[0] - p[0][0], p.at(-1)[1] - p[0][1]];
const angle = (a, b) => {
  const la = Math.hypot(...a);
  const lb = Math.hypot(...b);
  if (la < 1e-6 || lb < 1e-6) return 0;
  return (Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1]) / la / lb))) * 180) / Math.PI;
};

// 線の 曲がりぐあい：はしと はしを むすんだ 線から、いちばん はなれた 所までの 長さ（ふくらむ 側を ＋−で）
function bend(p) {
  const [hx, hy] = heading(p);
  const len = Math.hypot(hx, hy) || 1;
  let most = 0;
  for (const [x, y] of p) {
    const d = (hx * (y - p[0][1]) - hy * (x - p[0][0])) / len;
    if (Math.abs(d) > Math.abs(most)) most = d;
  }
  return most;
}
// 曲がる 画なのに、まっすぐ 書いて いないか（お手本の 4割は 同じ 側へ ふくらむ こと）
function tooStraight(a, s) {
  const b = bend(s.pts);
  return Math.abs(b) >= 12 && bend(a) * Math.sign(b) < Math.abs(b) * 0.4;
}

// 書いた 線 u（点の列）と 画 s の へだたり。小さいほど 近い。
//   place … 場所の ずれ、shape … 場所を そろえた ときの 形の ずれ、turn … 向きの ずれ（度）
export function gap(u, s) {
  const a = resample(u);
  const [ca, cs] = [center(a), center(s.pts)];
  const shifted = a.map((p) => [p[0] - ca[0] + cs[0], p[1] - ca[1] + cs[1]]);
  return {
    place: dist(ca, cs),
    shape: mean(shifted, s.pts),
    whole: mean(a, s.pts),
    start: dist(a[0], s.pts[0]),
    end: dist(a.at(-1), s.pts.at(-1)),
    turn: angle(heading(a), heading(s.pts)),
    ratio: lengthOf(u) / Math.max(1, s.len),
  };
}

// 書いた 線 u が、画 s と 言えるか。ease … 1より 大きいほど 甘い（1・2年生の 字は 1.25）
export function fits(u, s, ease = 1) {
  return near(u, s, ease) && !tooStraight(resample(u), s);
}
// 場所・長さ・向きが 合って いるか（曲がりぐあいは 見ない）
function near(u, s, ease) {
  const g = gap(u, s);
  const short = s.len < 22; // 点・短い はらい
  // 長い 画ほど、少しくらい ずれても よい
  const room = (13 + Math.min(9, s.len * 0.09)) * ease;
  if (g.place > room + 4) return false;
  if (g.start > room + 9 || g.end > room + 11) return false;
  if (g.shape > (4.5 + s.len * 0.085) * ease) return false;
  if (short) return g.turn < 75 && lengthOf(u) < 46 && lengthOf(u) > 2.2;
  const loop = Math.hypot(...heading(s.pts)) < s.len * 0.45; // 大きく 曲がる 画は、はしと はしの 向きが あてに ならない
  if (g.turn > (loop ? 80 : 48)) return false;
  return g.ratio > 0.5 && g.ratio < 1.75;
}

// 線の はじめから 長さ len までを とり出す
function head(pts, len) {
  const out = [pts[0]];
  let left = len;
  for (let i = 1; i < pts.length; i++) {
    const seg = dist(pts[i - 1], pts[i]);
    if (seg >= left) {
      const t = seg ? left / seg : 0;
      out.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t]);
      return out;
    }
    out.push(pts[i]);
    left -= seg;
  }
  return out;
}
const asStroke = (pts) => ({ pts: resample(pts), len: lengthOf(pts) });
// 指の 細かい ふるえを ならす（こまかすぎる 点を ぬく）
function calm(pts) {
  const out = [pts[0]];
  for (const p of pts) if (dist(p, out.at(-1)) >= 2.4) out.push(p);
  if (out.length > 1 && dist(pts.at(-1), out.at(-1)) > 0.8) out.push(pts.at(-1));
  return out.length > 1 ? out : [pts[0], pts.at(-1)];
}

// 角で 切って いないか。はじめを そろえて、「同じ 長さまでの お手本」の ほうが ずっと 近く、
// のこりが 曲がった 先なら、切った と みる（はねだけ 無いのは 数えない）
function isCut(u, s) {
  const len = lengthOf(u);
  if (len < 7 || s.len - len < Math.max(12, s.len * 0.17)) return false;
  const a = resample(u);
  // 小さめに 書いた だけで、おわりの 折れ・はねまで 書けて いる
  const tail = (p) => [p[N - 1][0] - p[N - 4][0], p[N - 1][1] - p[N - 4][1]];
  if (len > s.len * 0.6 && angle(tail(a), tail(s.pts)) < 45) return false;
  const from = (q) => mean(a.map((x) => [x[0] - a[0][0] + q[0][0], x[1] - a[0][1] + q[0][1]]), q);
  if (from(resample(head(s.pts, len))) > from(s.pts) * 0.5) return false;
  const at = Math.min(N - 3, Math.round((len / s.len) * (N - 1)));
  return angle([a[N - 1][0] - a[N - 9][0], a[N - 1][1] - a[N - 9][1]], [s.pts[N - 1][0] - s.pts[at][0], s.pts[N - 1][1] - s.pts[at][1]]) > 42;
}

// 書いた 線 u を 見る。done … もう 書いた 画（true）の 一覧
//   { v: "ok", i } … i番目の 画として よい
//   v: "back" … 向きが 逆 ／ "order" … もっと 後の 画を 先に 書いた
//      "cut" … とちゅうで 切った ／ "long" … 次の 画まで つなげた ／ "bend" … 曲がる 所を まっすぐ 書いた
//      "no" … 合わない ／ "short" … 短すぎる（数えない）
export function judgeStroke(line0, strokes, kanji, done, ease = 1) {
  if (line0.length < 2) return { v: "short" };
  const u = calm(line0);
  if (lengthOf(u) < 2.2) return { v: "short" };
  const ok = (line, s) => fits(line, s, ease);
  const now = openStrokes(kanji, done);
  const rest = strokes.map((_, i) => i).filter((i) => !done[i] && !now.includes(i));
  const whole = (i) => gap(u, strokes[i]).whole;
  const best = (list) => list.filter((i) => ok(u, strokes[i])).sort((a, b) => whole(a) - whole(b))[0];
  const hit = best(now);
  const later = best(rest);
  if (hit !== undefined) {
    // ならんだ 線（三・目・馬の 点）で、次の 線の 場所に ぴったりなら、先に 書いて しまった と みる
    if (later !== undefined && whole(hit) > 9 && whole(later) < whole(hit) * 0.42) return { v: "order" };
    return isCut(u, strokes[hit]) ? { v: "cut" } : { v: "ok", i: hit };
  }
  const len = lengthOf(u);
  const turned = [...u].reverse();
  if (now.some((i) => ok(turned, strokes[i]))) return { v: "back" };
  // 角で 切った：線の はじめの ほうだけなら 合う
  const pre = (i) => asStroke(head(strokes[i].pts, len));
  if (now.some((i) => isCut(u, strokes[i]) && ok(u, pre(i)) && (later === undefined || gap(u, pre(i)).whole < whole(later)))) return { v: "cut" };
  if (now.some((i) => near(u, strokes[i], ease) && (later === undefined || whole(i) < whole(later)))) return { v: "bend" };
  if (later !== undefined) return { v: "order" };
  // つなげた：次の 画と つづけた 1本なら 合う
  if (now.some((i) => strokes[i + 1] && !done[i + 1] && ok(u, asStroke([...strokes[i].pts, ...strokes[i + 1].pts])))) return { v: "long" };
  return { v: "no" };
}

// 書き順が 2とおり以上 知られて いる 字。その 画の 中では、どの じゅんに 書いても よい。
// 文部省『筆順指導の手びき』（1958）は、のせなかった 筆順も「誤りとするものではない」と している。
const FREE = {
  上: "1-2", 点: "1-2", 店: "4-5", 成: "1-2", 盛: "1-2", 感: "1-2", 城: "4-5", 誠: "8-9", 減: "4-5", 臓: "8-9", 蔵: "4-5",
  耳: "1-6", 取: "1-6", 最: "5-10", 職: "1-6", 聖: "1-6", 聞: "9-14", 厳: "6-12",
  馬: "1-6", 駅: "1-6", 験: "1-6", 無: "2-8", 発: "3-5", 登: "3-5", 必: "1-5", 秘: "6-10", 密: "4-8", 飛: "1-9", 興: "1-13",
  潟: "4-9", 再: "4-6", 座: "8-9", 収: "1-2", 乗: "2-7", 垂: "2-8", 郵: "2-8", 寒: "4-8", 構: "5-14", 講: "8-17", 卵: "1-7", 兆: "1-6", 衆: "7-12",
};
// at番目（0から）の かわりに 書いても よい 画の 番号
export function freeWith(kanji, at) {
  const m = /^(\d+)-(\d+)$/.exec(FREE[kanji] ?? "");
  if (!m || at + 1 < Number(m[1]) || at + 1 > Number(m[2])) return [at];
  return Array.from({ length: m[2] - m[1] + 1 }, (_, i) => Number(m[1]) - 1 + i);
}

// いま 書いて よい 画の 番号（ふつうは 1つ）
export function openStrokes(kanji, done) {
  const at = done.findIndex((x) => !x);
  return at < 0 ? [] : freeWith(kanji, at).filter((i) => !done[i]);
}

// ---- べつの字に なって いないか ----
// 1画ずつ お手本の 線に そろえるので、「士」を 書いて いても「土」に なって しまう。
// 書きおわったら、書いた ままの 線を、目あての字と まちがえやすい字の 両方と くらべる。
// 組は、1026字の 総あたり（べつの字を 書いて、ぜんぶの 画が 通る もの）で 見つけた。tests/kaki.test.mjs が たしかめる。
//   うしろの ことば … どこが ちがうか（strings.js の "mix.～"。無ければ「～に 見える」だけ）
const LOOKS = {
  土: { 士: "lower", 工: "out" }, 士: { 土: "upper", 工: "out" }, 工: { 土: "in", 士: "in", 子: "" },
  末: { 未: "upper" }, 未: { 末: "lower" }, 田: { 由: "in" }, 由: { 田: "out" }, 用: { 申: "" },
  天: { 夫: "in", 元: "", 尺: "" }, 夫: { 天: "out", 元: "", 尺: "" }, 矢: { 失: "in", 央: "", 兄: "" }, 失: { 矢: "out", 央: "", 史: "" },
  牛: { 午: "out", 手: "", 中: "" }, 午: { 牛: "in", 手: "" }, 手: { 牛: "", 午: "" }, 力: { 刀: "out" }, 刀: { 力: "in" },
  人: { 入: "mid", 八: "join" }, 入: { 人: "over", 八: "join" }, 八: { 人: "apart", 入: "apart" },
  十: { 七: "straight", 丁: "out" }, 丁: { 十: "in", 七: "" }, 才: { 万: "" }, 友: { 反: "" }, 反: { 友: "" }, 央: { 史: "" }, 史: { 央: "" },
  皿: { 冊: "", 四: "" }, 冊: { 皿: "" }, 件: { 仲: "" }, 休: { 仮: "" }, 林: { 板: "" }, 全: { 合: "" }, 耳: { 早: "" },
};
// まちがえやすい字と、ちがいの ことば [[字, ことば], …]
export const looks = (kanji) => Object.entries(LOOKS[kanji] ?? {});

// 場所と 大きさを そろえる（ぜんぶの 点の まん中を 0、ひろがりを 1に）
function even(lines) {
  const list = lines.map((p) => resample(p));
  const all = list.flat();
  const [x, y] = center(all);
  const r = Math.sqrt(all.reduce((t, p) => t + (p[0] - x) ** 2 + (p[1] - y) ** 2, 0) / all.length) || 1;
  return list.map((p) => p.map((q) => [(q[0] - x) / r, (q[1] - y) / r]));
}
// 書いた 線ぜんぶ（画の 番号じゅん）が、own と other の どちら寄りか。0 … own と 同じ／1 … other と 同じ
//   by … 画ごとの 寄りぐあい（other との ちがいが 大きい 画だけ）
export function lean(lines, own, other) {
  const [u, a, b] = [lines, own.map((s) => s.pts), other.map((s) => s.pts)].map(even);
  const one = u.map((line, i) => {
    let up = 0;
    let all = 0;
    line.forEach((p, j) => {
      const [dx, dy] = [b[i][j][0] - a[i][j][0], b[i][j][1] - a[i][j][1]];
      up += (p[0] - a[i][j][0]) * dx + (p[1] - a[i][j][1]) * dy;
      all += dx * dx + dy * dy;
    });
    return [up, all];
  });
  const total = one.reduce((t, x) => t + x[1], 0);
  return { at: one.reduce((t, x) => t + x[0], 0) / total, by: one.flatMap(([up, all], i) => (all > total * 0.2 && up > all * 0.5 ? [i] : [])) };
}
// rivals … [[字, ことば, 画の 一覧], …]。はっきり べつの字の ほうに 近い ときだけ { kanji, how, by } を 返す
export function mistaken(lines, own, rivals) {
  const all = rivals.map(([kanji, how, strokes]) => ({ kanji, how, ...lean(lines, own, strokes) })).filter((x) => x.at > 0.75);
  return all.sort((a, b) => Math.abs(a.at - 1) - Math.abs(b.at - 1))[0] ?? null;
}

// この 字は、何回まで お手本を 見て よいか（こえたら「おしい」）
export const allowance = (n) => Math.floor(n / 6);
