// 主人公の うごきの 表。動かす 道具は puppet3d.js
// 手と 足は「行き先」で 動かす（ひじと ひざの 曲げ方は、あとから 計算する）。つえは、手が どこに あっても 決めた 向きに なる。
//   m.aim … handR・handL 手、staff つえの かたむき（x 前へ・y ねじる・z 横へ）、footR・footL 足の うら、hip こしの ずれ
//   L（x＜0）が つえを 持つ 手。前から 見ると 左がわ、たたかいでは カメラの がわに なる
// ほねの 名前：mune むね、te うで、hiji ひじから 先、tue つえ、tama つえの 先、ashi もも、hiza すね、mayu まゆ、
//   fusa たばねた かみ、ribon、boushi ぼうし、bousaki ぼうしの 先、manto マント、nimotsu せおい ぶくろ、kaban こしの かばん、tiara
import { TAU, clamp, hold, hump, mix, puppet, ramp, smooth } from "./puppet3d.js";
const { sin, cos, abs, max, min, sqrt, asin, atan2, hypot, PI } = Math;

// ---- 行き先から、ほねの 向きを もとめる ----
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const plus = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const unit = (a) => {
  const l = hypot(...a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
// 向き a を 向き b へ 回す 表（3×3。いちばん 近い 回り方）
function swing(a, b) {
  const c = max(-0.98, dot(a, b));
  const [x, y, z] = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const k = 1 / (1 + c);
  return [
    [c + x * x * k, x * y * k - z, x * z * k + y],
    [x * y * k + z, c + y * y * k, y * z * k - x],
    [x * z * k - y, y * z * k + x, c + z * z * k],
  ];
}
const times = (a, b) => a.map((r) => [0, 1, 2].map((j) => r[0] * b[0][j] + r[1] * b[1][j] + r[2] * b[2][j]));
const flip = (a) => [0, 1, 2].map((i) => [a[0][i], a[1][i], a[2][i]]);
const on = (a, v) => a.map((r) => dot(r, v));
// 角度（YXZ の 順）と 3×3 の 行き来
const angles = (a) => [asin(clamp(-a[1][2], -1, 1)), atan2(a[0][2], a[2][2]), atan2(a[1][0], a[1][1])];
function table([x, y, z]) {
  const [a, b, c, d, e, f] = [cos(x), sin(x), cos(y), sin(y), cos(z), sin(z)];
  return [
    [c * e + d * f * b, d * e * b - c * f, a * d],
    [a * f, a * e, -b],
    [c * f * b - d * e, d * f + c * e * b, a * c],
  ];
}
// 2本の ほね（うで・足）を 行き先まで のばす。side … ひじ・ひざの 出る 向き。返り値 … 先の ほねの 向き
function reach(m, upper, lower, hand, target, side) {
  const elbow = m.at(lower);
  const [a, b] = [hypot(...elbow), hypot(...hand)];
  const dir = unit(target);
  const d = clamp(hypot(...target), abs(a - b) + 0.02, a + b - 0.0015);
  const c = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1);
  const out = unit(plus(side ?? elbow, dir, -dot(side ?? elbow, dir)));
  const e = plus(dir.map((x) => x * a * c), out, a * sqrt(1 - c * c));
  const r1 = swing(unit(elbow), unit(e));
  const r2 = swing(unit(hand), on(flip(r1), unit(plus(dir.map((x) => x * d), e, -1))));
  m.set(upper, ...angles(r1));
  m.set(lower, ...angles(r2));
  return times(r1, r2);
}
const HAND = [0.05, -0.215, 0.11]; // ひじから 手（つえを 持たない 方）
const FOOT = [0, -0.39, 0]; // ひざから 足の うら
const base = { handR: [0.35, 0.715, 0.09], handL: [-0.385, 0.86, 0.255], staff: [0, 0, 0], footR: [0.12, 0, 0.01], footL: [-0.12, 0, 0.01], hip: [0, 0, 0] };
const ROOT = { R: [0.17, 1.13, -0.01], L: [-0.17, 1.13, -0.01] }; // かた

function solve(m) {
  const { hip, staff } = m.aim;
  for (const b of ["karada", "ashiR", "ashiL"]) m.move(b, ...hip);
  for (const s of ["R", "L"]) {
    const top = plus(m.at(`ashi${s}`), hip);
    reach(m, `ashi${s}`, `hiza${s}`, FOOT, plus(m.aim[`foot${s}`], top, -1), [s === "R" ? 0.12 : -0.12, 0, 1]);
  }
  reach(m, "teR", "hijiR", HAND, plus(m.aim.handR, ROOT.R, -1), m.elbowR);
  const arm = reach(m, "teL", "hijiL", m.at("tue"), plus(m.aim.handL, ROOT.L, -1), m.elbowL);
  m.set("tue", ...angles(times(flip(arm), table(staff))));
}

// 行き先を e（0〜1）だけ (x, y, z) に 近づける
function to(m, name, x, y, z, e) {
  const a = m.aim[name];
  a[0] = mix(a[0], x, e);
  a[1] = mix(a[1], y, e);
  a[2] = mix(a[2], z, e);
}
// つえの 向き。小さな つえ（p2-1 の 木の えだ）は、もともと 前へ ねて いる
const POSE = {
  staff: { up: [0.12, 0, 0.1], fore: [1.28, 0, 0], back: [-0.55, 0, 0.1], run: [-0.52, 0, 0.12], guard: [0.1, 0, -0.75], side: [0.1, 0, 0.35] },
  wand: { up: [-1.25, 0.5, 0], fore: [-0.12, 0.68, 0], back: [-2.1, 0.4, 0], run: [-0.35, 0.3, 0], guard: [-0.9, 1.2, 0], side: [-0.9, -0.2, 0] },
};
const staff = (m, how, e) => to(m, "staff", ...POSE[m.has("tama") || m.kind.long ? "staff" : "wand"][how], e);
// こしを 落とす
const crouch = (m, e) => (m.aim.hip[1] -= 0.15 * e);
// 空中で 足を ちぢめる
function tuck(m, e) {
  to(m, "footR", 0.13, 0.2, -0.16, e);
  to(m, "footL", -0.12, 0.17, 0.12, e);
}

// ---- 走る（m.w … 0 止まって いる〜1 走って いる） ----
function walk(m) {
  const { w, aim } = m;
  if (w < 0.005) return;
  const p = m.ph / TAU;
  for (const [foot, at] of [
    ["footR", p % 1],
    ["footL", (p + 0.5) % 1],
  ]) {
    const back = at < 0.5; // 地めんを うしろへ けって、上げて 前へ
    const q = back ? at * 2 : at * 2 - 1;
    aim[foot][2] += w * (back ? mix(0.21, -0.23, q) : mix(-0.23, 0.21, smooth(q)));
    aim[foot][1] += w * (back ? 0 : 0.17 * sin(q * PI));
  }
  const s = sin(m.ph);
  aim.hip[1] -= w * (0.05 - 0.035 * s * s);
  m.up += w * 0.07 * abs(s);
  m.lean += 0.1 * w;
  m.turn("karada", 0.05 * w, 0.1 * w * cos(m.ph));
  m.turn("atama", -0.08 * w, -0.06 * w * cos(m.ph), 0.03 * w * s);
  to(m, "handR", 0.36, 0.9 - 0.03 * cos(m.ph), 0.02 - 0.27 * cos(m.ph), w);
  to(m, "handL", -0.37, 0.95 + 0.03 * s, 0.24 + 0.09 * cos(m.ph), w);
  staff(m, "run", w);
}

// ---- いつも する こと ----
function rest(m) {
  const { aim, t } = m;
  const slow = sin(t * 0.9);
  aim.hip[0] += 0.014 * slow; // 体の 重みを、右足と 左足に かわるがわる のせる
  m.turn("karada", 0, 0, -0.016 * slow);
  m.turn("mune", 0.012 * sin(t * 2.4), 0, 0.026 * slow);
  m.turn("atama", 0, 0, -0.012 * slow);
  aim.handR[1] += 0.008 * sin(t * 2.4 - 0.5);
  aim.handR[2] += 0.012 * sin(t * 1.2);
  if (m.has("tama")) m.turn("tama", 0, (t * 0.9) % TAU);
}

// ---- いきおいの あとから ゆれる もの：かみの毛・マント・かばん・ぼうし ----
function after(m) {
  const { t, w } = m;
  const wind = 0.6 * sin(t * 1.5) + 0.4 * sin(t * 2.7 + 1);
  const late = (name, hard, brake) => m.sway(name, hard, brake, -m.vy * 0.1); // ＋ … 落ちて いて、ふわっと 上がる
  const up = late("up", 90, 9);
  const up2 = late("up2", 50, 7);
  const turn = m.sway("turn", 46, 5, m.side);
  const turn2 = m.sway("turn2", 26, 4, m.side);
  // 上の お子さんの たば（右か 左に 1つ）
  const s = m.has("fusa") ? Math.sign(m.at("fusa")[0]) : 0;
  m.turn("fusa", 0.32 * w + 0.03 * wind, 0, s * (0.035 * wind + 0.4 * clamp(up, -0.4, 1.4)) + 0.5 * turn);
  m.turn("fusa2", 0.3 * w + 0.05 * sin(t * 1.5 - 0.9), 0, s * (0.05 * sin(t * 1.9 - 0.8) + 0.5 * clamp(up2, -0.4, 1.4)) + 0.6 * turn2);
  m.turn("ribon", 0.2 * w, 0, 0.05 * sin(t * 2.3) + s * 0.3 * up);
  // 下の お子さんの ふたつ結び（ふしが 3つ。先ほど おくれる）
  for (const [n, a] of [
    ["R", 1],
    ["L", -1],
  ]) {
    m.turn(`fusa${n}1`, 0.2 * w + 0.02 * wind, 0, a * (0.03 * sin(t * 1.6 + a) + 0.3 * clamp(up, -0.25, 1.5)) + 0.35 * turn);
    m.turn(`fusa${n}2`, 0.26 * w + 0.03 * sin(t * 1.5 - 0.7), 0, a * (0.04 * sin(t * 1.6 - 0.8 + a) + 0.4 * clamp(up2, -0.3, 1.5)) + 0.45 * turn2);
    m.turn(`fusa${n}3`, 0.3 * w + 0.05 * sin(t * 1.5 - 1.5), 0, a * (0.06 * sin(t * 1.6 - 1.6 + a) + 0.45 * clamp(up2, -0.3, 1.5)) + 0.5 * turn2);
  }
  // マントは 体の 中へ 入らない ように、うしろへだけ ふくらむ
  const puff = max(0, 0.05 + 0.04 * wind + 0.5 * w + 0.62 * clamp(up, -0.2, 1.7) + 0.45 * abs(turn));
  m.turn("manto", puff, 0, 0.3 * turn);
  m.turn("manto2", max(0, 0.06 * sin(t * 1.5 - 1) + 0.3 * w + 0.5 * clamp(up2, -0.1, 1.5)), 0, 0.3 * turn2);
  // ぼうし・ティアラは、落ちる ときに ちょっと うく
  const fly = clamp(up, 0, 1);
  m.move("boushi", 0, 0.09 * fly, 0);
  m.turn("boushi", -0.12 * fly, 0, 0.12 * turn);
  m.turn("bousaki", 0.12 * wind + 0.5 * m.lag, 0, 0.16 * sin(t * 1.3) + 0.8 * turn2);
  m.move("tiara", 0, 0.035 * fly, 0);
  m.turn("nimotsu", 0.14 * up, 0, 0.12 * turn);
  for (const b of ["kaban", "kabanR", "kabanL"]) m.turn(b, 0.05 * sin(t * 1.7) + 0.3 * up, 0, 0.4 * turn + 0.12 * w * sin(m.ph));
}

// ---- じゅもん。けしき（battle3d.js）の 時間に 合わせる：0.16びょうで とび、0.36びょうで 玉が 出る ----
function cast(m, k) {
  const t = k * 1.45;
  const low = ramp(t, 0, 0.12) * (1 - ramp(t, 0.16, 0.24));
  const high = ramp(t, 0.13, 0.3) * (1 - ramp(t, 0.42, 0.58));
  const aim = ramp(t, 0.42, 0.58) * (1 - ramp(t, 1, 1.42));
  const air = ramp(t, 0.18, 0.32) * (1 - ramp(t, 0.5, 0.66));
  crouch(m, low + 0.6 * ramp(t, 0.62, 0.7) * (1 - ramp(t, 0.8, 1)));
  tuck(m, air);
  to(m, "handL", -0.45, 0.98, 0, low);
  staff(m, "back", low);
  to(m, "handL", -0.5, 1.36, 0.2, high);
  staff(m, "up", high);
  to(m, "handL", -0.24, 1.13, 0.43, aim);
  staff(m, "fore", aim);
  to(m, "handR", 0.42, 0.9, 0.26, low);
  to(m, "handR", 0.58, 1.16, 0.08, high);
  to(m, "handR", 0.42, 0.82, -0.24, aim);
  to(m, "footR", 0.15, 0, -0.17, aim * (1 - air));
  to(m, "footL", -0.13, 0, 0.17, aim * (1 - air));
  m.turn("mune", 0.1 * low - 0.16 * high + 0.1 * aim, -0.32 * aim);
  m.turn("atama", -0.22 * high + 0.04 * aim, 0.24 * aim);
  m.brow = 0.9 * max(high, aim);
  m.size("tama", 1 + 0.35 * max(high, aim));
  m.turn("tama", 0, 9 * TAU * 0.25 * smooth(min(1, t)));
}
// かいしんの いちげき：つえを 空へ 上げて 星を よび、1.06びょうで ふり下ろす
function smash(m, k) {
  const t = k * 2.2;
  const low = ramp(t, 0, 0.12) * (1 - ramp(t, 0.16, 0.24));
  const high = ramp(t, 0.13, 0.34) * (1 - ramp(t, 1.02, 1.16));
  const down = ramp(t, 1.02, 1.18) * (1 - ramp(t, 1.7, 2.15));
  const air = ramp(t, 0.18, 0.32) * (1 - ramp(t, 0.5, 0.66));
  const wide = ramp(t, 0.6, 0.72) * (1 - ramp(t, 1.7, 2.1));
  crouch(m, low + 0.35 * wide + 0.6 * down);
  tuck(m, air);
  to(m, "handL", -0.45, 0.98, 0, low);
  staff(m, "back", low);
  to(m, "handL", -0.47, 1.4, 0.16, high);
  staff(m, "up", high);
  to(m, "handL", -0.2, 0.98, 0.42, down);
  staff(m, "fore", down);
  to(m, "handR", 0.58, 1.2, 0.05, high);
  to(m, "handR", 0.45, 0.85, -0.22, down);
  to(m, "footR", 0.24, 0, -0.15, wide);
  to(m, "footL", -0.2, 0, 0.17, wide);
  m.turn("mune", 0.1 * low - 0.24 * high + 0.26 * down, -0.3 * down);
  m.turn("atama", -0.42 * high * ramp(t, 0.3, 0.6) - 0.02 * down, 0.24 * down);
  const shake = high * ramp(t, 0.7, 1) * 0.012; // ちからを ためて ぷるぷる
  m.aim.handL[0] += shake * sin(m.t * 70);
  m.brow = max(high, down);
  m.size("tama", 1 + 0.6 * high + 0.2 * down);
  m.turn("tama", 0, 5 * TAU * 0.25 * t);
}

// まちがえた とき（0びょうで ぶつかる）：うでで よけて、しりもちは つかない。すぐ 気を とりなおす
function hurt(m, k) {
  const t = k * 1.15;
  const e = ramp(t, 0, 0.09) * (1 - ramp(t, 0.42, 0.85));
  const sad = ramp(t, 0.3, 0.6) * (1 - ramp(t, 0.85, 1.15));
  crouch(m, 0.75 * e);
  to(m, "handR", 0.2, 1.16, 0.41, e);
  to(m, "handL", -0.3, 1.12, 0.38, e);
  staff(m, "guard", e);
  to(m, "footR", 0.2, 0, -0.2, e);
  to(m, "footL", -0.15, 0.05, 0.12, e);
  m.turn("mune", -0.18 * e, 0.12 * e);
  m.turn("atama", 0.26 * e + 0.12 * sad, 0.1 * e, 0.05 * e * sin(m.t * 46) + 0.16 * sad * sin(m.t * 17));
  m.lid = 0.95 * e;
  m.brow = -1 * max(e, sad);
}

// ---- うれしい とき ----
const joys = [
  // つえを つき上げて、とぶ
  [
    1.15,
    (m, k, p) => {
      const j = hump((k - 0.14) / 0.56);
      const e = hold(k, 0.18);
      crouch(m, 0.9 * hump(k / 0.2) + 0.8 * hump((k - 0.68) / 0.2));
      m.up += 0.46 * p * j;
      tuck(m, 0.85 * j);
      to(m, "handL", -0.5, 1.38, 0.18, e);
      staff(m, "up", e);
      to(m, "handR", 0.42, 1.24, 0.27, e); // こぶしを にぎって「やった」
      m.turn("mune", -0.12 * e);
      m.turn("atama", -0.16 * e, 0, 0.08 * e * m.hand);
      m.brow = 0.5 * e;
      m.size("tama", 1 + 0.4 * e);
    },
  ],
  // ばんざいで、2かい とぶ
  [
    1.25,
    (m, k, p) => {
      const j = abs(sin(clamp((k - 0.06) / 0.86) * TAU));
      const e = hold(k, 0.14);
      m.up += 0.32 * p * j * e;
      tuck(m, 0.5 * j * e);
      to(m, "handR", 0.56, 1.34 + 0.05 * j, 0.06, e);
      to(m, "handL", -0.53, 1.34 + 0.05 * j, 0.1, e);
      staff(m, "side", e);
      m.turn("mune", -0.1 * e, 0, 0.08 * e * sin(k * TAU * 2));
      m.turn("atama", -0.14 * e, 0, -0.1 * e * sin(k * TAU * 2));
      m.lid = k > 0.2 && k < 0.8 ? 0.72 : 0; // 目を 細めて わらう
    },
  ],
  // くるっと 回って、きめの ポーズ
  [
    1.5,
    (m, k, p) => {
      const j = hump(k / 0.46);
      const e = hold(k, 0.16);
      const pose = ramp(k, 0.4, 0.52) * (1 - ramp(k, 0.88, 1));
      m.spin += TAU * smooth(clamp(k / 0.46));
      m.up += 0.26 * p * j;
      tuck(m, 0.6 * j);
      to(m, "handL", -0.5, 1.3, 0.2, e);
      staff(m, "side", e);
      to(m, "handR", 0.6, 1.08, 0.06, e * (1 - pose));
      to(m, "handR", 0.37, 1.3, 0.33, pose);
      to(m, "footR", 0.24, 0, 0.02, pose);
      crouch(m, 0.3 * pose);
      m.turn("mune", 0, 0, -0.1 * pose);
      m.turn("atama", -0.06 * pose, 0, 0.14 * pose);
      m.brow = 0.6 * pose;
      m.size("tama", 1 + 0.5 * hump((k - 0.4) / 0.3));
    },
  ],
];

// ---- ひまな ときの しぐさ ----
// 手を ふる
const wave = [
  2.3,
  (m, k) => {
    const e = hold(k, 0.16);
    const s = sin(k * TAU * 4.5);
    to(m, "handR", 0.5 + 0.09 * s * e, 1.36 - 0.02 * abs(s), 0.2, e);
    m.turn("mune", 0, 0, 0.05 * e);
    m.turn("atama", -0.04 * e, 0, -0.12 * e);
    m.lid = 0.45 * hold((k - 0.25) / 0.5, 0.3);
  },
];
// つえを 前で くるくる 回す
const twirl = [
  1.9,
  (m, k) => {
    const e = hold(k, 0.2);
    to(m, "handL", -0.36, 1.06, 0.45, e);
    m.aim.staff[2] -= TAU * 2 * ramp(k, 0.18, 0.78);
    m.aim.staff[0] += 0.12 * e;
    to(m, "handR", 0.3, 0.86, -0.1, e); // もう かたほうは こしの うしろ
    m.turn("mune", 0, 0.1 * e);
    m.turn("atama", 0.08 * e, -0.2 * e);
    crouch(m, 0.5 * hump((k - 0.76) / 0.2));
    m.brow = 0.5 * e;
  },
];
// せのびを して、とおくを 見まわす
const lookout = [
  2.8,
  (m, k) => {
    const e = hold(k, 0.14);
    m.aim.hip[1] += 0.004 * e;
    m.up += 0.035 * e;
    for (const f of ["footR", "footL"]) m.aim[f][1] -= 0.03 * e;
    m.turn("mune", -0.08 * e, 0.18 * e * sin(k * TAU));
    m.turn("atama", -0.12 * e, 0.5 * e * sin(k * TAU), 0);
    to(m, "handR", 0.33, 0.98, 0.32, e);
  },
];
// うーんと のびを する
const stretch = [
  2.6,
  (m, k) => {
    const e = hold(k, 0.3);
    const s = 0.012 * hold(k, 0.42) * sin(m.t * 30);
    to(m, "handR", 0.52 + s, 1.36, -0.02, e);
    to(m, "handL", -0.5, 1.34 + s, 0.04, e);
    staff(m, "side", e);
    m.turn("mune", -0.2 * e, 0, 0.06 * e);
    m.turn("atama", -0.2 * e, 0, -0.08 * e);
    m.lid = 0.95 * hold(k, 0.24);
    m.aim.hip[1] -= 0.05 * hump((k - 0.7) / 0.3);
  },
];
// からだを ゆらして、おどる
const dance = [
  2.6,
  (m, k) => {
    const e = hold(k, 0.14);
    const s = sin(k * TAU * 3);
    m.aim.hip[0] += 0.055 * e * s;
    m.aim.hip[1] -= 0.045 * e * (1 - abs(s));
    m.aim.footR[1] += 0.07 * e * max(0, s);
    m.aim.footL[1] += 0.07 * e * max(0, -s);
    m.turn("mune", 0, 0, 0.13 * e * s);
    m.turn("atama", 0, 0, -0.18 * e * s);
    to(m, "handR", 0.46, 1.02 - 0.12 * s, 0.24, e);
    to(m, "handL", -0.45, 1.02 + 0.1 * s, 0.26, e);
    m.lid = 0.6 * hold((k - 0.2) / 0.6, 0.2);
  },
];
// その場で くるり
const spin = [
  1.3,
  (m, k) => {
    const e = hold(k, 0.2);
    m.spin += m.hand * TAU * smooth(clamp((k - 0.08) / 0.7));
    m.up += 0.1 * hump((k - 0.1) / 0.6);
    to(m, "handR", 0.6, 1.02, 0.02, e);
    to(m, "handL", -0.56, 1.06, 0.1, e);
    staff(m, "side", e);
    to(m, "footL", -0.1, 0.12, -0.12, hold((k - 0.08) / 0.68, 0.2));
    crouch(m, 0.6 * hump((k - 0.7) / 0.25));
  },
];
// ぴょん ぴょんと 2かい
const hops = [
  1.2,
  (m, k) => {
    const j = abs(sin(k * TAU));
    m.up += 0.16 * j;
    tuck(m, 0.4 * j);
    to(m, "handR", 0.48, 0.92 + 0.1 * j, 0.12, hold(k, 0.2));
    m.turn("atama", 0, 0, 0.1 * sin(k * TAU));
  },
];

const both = { neck: 0.95, browY: 0.022, base, rest, walk, after, solve, cast, castLen: 1.45, smash, smashLen: 2.2, hurt, hurtLen: 1.15, joys };
const KINDS = {
  p1: { ...both, plays: [wave, twirl, lookout, stretch] },
  p2: { ...both, plays: [wave, dance, spin, hops, stretch] },
};
// 絵の つえの 先（つえの ほねから 見た 場所）。先に 飾り（tama）が ある ものは、その ほねを つかう
const LONG = new Set(["hero-p1-1"]);
const TIP = { "hero-p1-1": [-0.1, 0.98, -0.04], "hero-p2-1": [-0.34, 0.11, 0.43] };
export const tipOf = (name) => TIP[name] ?? null;

// actor … world3d.js の makeActor が 返した もの
export function liveHero(actor, rnd) {
  const [, who] = /^hero-(p\d)-/.exec(actor?.name ?? "") ?? [];
  const kind = KINDS[who];
  return kind ? puppet(actor, { ...kind, long: LONG.has(actor.name) }, rnd) : null;
}
