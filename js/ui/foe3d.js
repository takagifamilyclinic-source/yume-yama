// てきと ぬしの うごきの 表。動かす 道具は puppet3d.js。ずかんの 文（js/enemies.js）に 書いて ある くせを、そのまま しぐさに して いる
// たたかいの しぐさは、けしき（battle3d.js）の 時間に 合わせる：
//   bash … 0.25びょうまで ためて、0.55びょうで ぶつかり、1.13びょうで もどる　　hurt … じゅもんが 当たって よろける　　fall … とばされる
// ほねの 名前は tools/nendo/ で つけた もの（R … +x がわ、L … −x がわ）
import { TAU, clamp, hold, hump, puppet, ramp, smooth } from "./puppet3d.js";
import { rear, toko, wag, yochi } from "./nakama3d.js";
const { sin, cos, abs, max, min, exp, PI } = Math;

// ---- 歩き方 ----
// 重い 足で のしのし
function noshi(m) {
  const s = sin(m.ph * 0.8);
  m.roll += 0.1 * m.w * s;
  m.up += 0.05 * m.w * abs(cos(m.ph * 0.8));
  m.lean += 0.08 * m.w;
  m.turn("ashiR", 0.55 * m.w * cos(m.ph * 0.8));
  m.turn("ashiL", -0.55 * m.w * cos(m.ph * 0.8));
}
// 足もとの 広い ものは、ふちを じくに して かたむく（まん中を じくに すると、前が 地面に めりこむ）。r … まん中から ふちまで
const fuchi = (m, r) => (m.pivot = [0, r * Math.sign(m.lean)]);
// ふわふわ うく
function fuwa(m, high) {
  m.up += high + 0.06 * sin(m.t * 1.9);
  m.lean += 0.3 * m.w;
}

// ---- 3つの 大きな 動き ----
// w … ためる 0→1→0、s … ぶつかる 0→1→0
function bash(m, k) {
  const t = k * 1.2;
  const w = ramp(t, 0, 0.2) * (1 - ramp(t, 0.26, 0.42));
  const s = ramp(t, 0.3, 0.5) * (1 - ramp(t, 0.64, 1.08));
  m.brow = 0.9 * max(w, s);
  m.lean += 0.3 * s - 0.16 * w;
  m.sq -= 0.1 * w;
  m.kind.hit?.(m, w, s, t);
}
// 当たった ところ：目を つぶって、手足が ばらばらに。大きな 一げき（p が 大きい）の あとは 目が 回る
function hurt(m, k, p) {
  const t = k * m.kind.hurtLen;
  const e = ramp(t, 0, 0.05) * (1 - ramp(t, 0.34, 0.8));
  const s = sin(m.t * 38) * exp(-4 * t);
  const giddy = p > 1.2 ? hold((t - 0.45) / 0.85, 0.3) : 0;
  m.lid = max(0.95 * e, 0.5 * giddy);
  m.brow = -max(e, giddy);
  m.turn("atama", -0.34 * e + 0.14 * giddy * sin(t * 13), 0, 0.12 * s + 0.2 * giddy * cos(t * 13));
  if (!m.has("atama")) m.turn("karada", 0.1 * giddy * sin(t * 13), 0, 0.08 * s + 0.14 * giddy * cos(t * 13));
  m.both("te", -0.7 * e, 0, 0.75 * e + 0.12 * s);
  m.both("ashi", -0.45 * e);
  m.both("mae", -0.6 * e);
  m.both("ushiro", 0.4 * e);
  m.both("mimi", -0.4 * e, 0, 0.1 * s);
  m.both("hane", 0.1 * e, 0, 0.7 * e + 0.2 * s);
  m.turn("kubi", -0.2 * e);
  for (const o of ["o1", "o2", "o3"]) m.turn(o, 0.2 * e, 0, 0.3 * s);
  m.turn("o", 0.4 * e);
  m.kind.ouch?.(m, e, s, t);
}
// やっつけられて とんで いく：手足を ばたばた
function fall(m, k) {
  const e = ramp(k, 0, 0.08);
  const s = sin(m.t * 27);
  m.lid = 0.95 * e;
  m.brow = -e;
  m.turn("atama", -0.25 * e, 0, 0.12 * s * e);
  m.both("te", 0, 0, e * (0.9 + 0.5 * s));
  m.both("hane", 0, 0, e * (0.6 + 0.5 * s));
  m.turn("ashiR", 0.8 * e * s);
  m.turn("ashiL", -0.8 * e * s);
  m.turn("maeR", 0.8 * e * s);
  m.turn("maeL", -0.8 * e * s);
  m.turn("ushiroR", -0.8 * e * s);
  m.turn("ushiroL", 0.8 * e * s);
  m.kind.ouch?.(m, 0.8 * e, s, 0);
}

// 太った 鳥の つばさを ひろげる
const wings = (m, a, fast = 0) => m.both("hane", 0, 0, a * (1 + 0.45 * sin(m.t * fast)));

const KINDS = {
  // ---- 1年
  "enemy-g1-math": {
    // ドングリン：ゼリーの どんぐり。おどろくと、ぷるぷる ゆれて 2つに 見える
    neck: 0.55,
    walk(m) {
      m.up += 0.22 * m.w * abs(cos(m.ph)); // ぴょこ ぴょこ
      m.roll += 0.07 * m.w * sin(m.ph);
      m.lean += 0.1 * m.w;
      fuchi(m, 1);
    },
    rest(m) {
      const s = sin(m.t * 1.9);
      const j = m.sway("puru", 140, 4.5, -clamp(m.vy * 0.025, -0.06, 0.06) + 0.022 * sin(m.t * 2.7) + m.ring);
      m.size("karada", 1 + 0.5 * j, 1 - j, 1 + 0.5 * j);
      m.size("suso", 1 + 0.4 * j, 1 - 0.5 * j, 1 + 0.4 * j);
      m.turn("ue", 0.25 * m.lag, 0, 0.045 * s + 0.6 * m.side); // 上の ほうは おくれて ゆれる
      m.turn("boushi", 0.15 * m.lag, 0, 0.05 * sin(m.t * 1.9 - 0.8) + 0.5 * m.side);
      m.move("boushi", 0, 0.06 * max(0, -m.lag), 0);
      m.turn("eda", 0, 0, m.sway("eda", 170, 5, 0.9 * m.side + 0.1 * s));
    },
    joyLen: 1.25,
    joy(m, k, p) {
      m.up += 0.55 * p * abs(sin(k * TAU));
      m.turn("ue", 0, 0, 0.16 * hold(k) * sin(k * TAU * 2));
      const hat = hump((k - 0.08) / 0.44) + 0.7 * hump((k - 0.58) / 0.38); // ぼうしが ぽんと とぶ
      m.move("boushi", 0, 0.34 * p * hat, 0);
      m.turn("boushi", 0, 1.2 * hat, 0.25 * hat);
    },
    playLen: 2.6,
    play(m, k) {
      const t = k * 2.6;
      const up = hump((t - 0.15) / 0.36); // びくっ
      m.up += 0.26 * up;
      m.move("boushi", 0, 0.22 * up, 0);
      const e = hold((t - 0.5) / 1.5, 0.16);
      const q = sin(m.t * 58) > 0 ? e : -e; // 右、左、右、左…。はやいので 2つに 見える
      m.move("karada", 0.1 * q, 0, 0);
      m.turn("ue", 0, 0, -0.07 * q);
      m.size("meR", 1 + 0.18 * max(up, e));
      m.size("meL", 1 + 0.18 * max(up, e));
    },
    hit(m, w, s) {
      m.size("karada", 1 + 0.17 * w - 0.05 * s, 1 - 0.22 * w + 0.1 * s);
      m.turn("ue", 0.1 * w + 0.12 * s);
      m.turn("boushi", 0.1 * w - 0.3 * s);
      m.move("boushi", 0, 0.12 * s, 0);
      fuchi(m, 1);
    },
    ouch(m, e, s) {
      m.size("karada", 1 + 0.18 * e, 1 - 0.26 * e);
      m.ring = 0.16 * s;
      m.move("boushi", 0, 0.32 * e, 0);
      m.turn("boushi", 0, 0, 0.4 * s);
    },
  },
  "enemy-g1-kanji": {
    // スミポタ：すみの しずく。ふでで 空に へんてこな 字を 書く
    neck: 0.85,
    walk(m) {
      const s = sin(m.ph * 0.9); // 足は ない。ぬるん ぬるんと すべる
      m.lean += 0.16 * m.w;
      m.roll += 0.09 * m.w * s;
      m.size("karada", 1 + 0.05 * m.w * s, 1 - 0.06 * m.w * s);
    },
    rest(m) {
      const s = sin(m.t * 1.6);
      m.turn("saki1", 0.4 * m.lag, 0, 0.07 * s + 0.7 * m.side); // 頭の 先が ゆらゆら
      m.turn("saki2", 0.5 * m.lag, 0, 0.14 * sin(m.t * 1.6 - 0.9) + 0.9 * m.side);
      m.turn("teR", 0.05 * s + 0.35 * m.lag, 0, 0.05 + 0.04 * s);
      m.turn("teL", 0.04 * s + 0.2 * m.lag, 0, -0.04 * sin(m.t * 1.6 - 0.5));
      m.turn("fude", 0.05 * s + 0.3 * m.lag, 0, 0.04 * sin(m.t * 1.3));
      wag(m, ["o1", "o2"], 0.16 + 0.14 * m.hot, 0.8, 0.7);
    },
    joyLen: 1.25,
    joy(m, k, p) {
      const e = hold(k, 0.18);
      const j = abs(sin(k * TAU));
      m.up += 0.45 * p * j;
      m.turn("teL", -0.4 * e, 0, -1.1 * e);
      m.turn("fude", 0.3 * e, 0, 1.25 * e + 0.2 * e * sin(m.t * 15)); // ふでは 上に むけて ふる
      m.turn("teR", -0.4 * e, 0, 1.2 * e + 0.25 * e * sin(m.t * 22));
      m.size("saki1", 1, 1 + 0.25 * j, 1);
      m.turn("atama", -0.1 * e, 0, 0.1 * e * sin(k * TAU * 2));
    },
    playLen: 3.4,
    play(m, k) {
      const e = hold(k / 0.84, 0.13); // よこ・たて・くるん
      const yoko = ramp(k, 0.14, 0.27) - 0.5 * ramp(k, 0.29, 0.35);
      const tate = hump((k - 0.36) / 0.18);
      const maru = TAU * clamp((k - 0.55) / 0.17);
      m.turn("teL", e * (-1.05 + 0.55 * tate + 0.24 * sin(maru)), e * (0.62 - 1.05 * yoko + 0.24 * (cos(maru) - 1)), 0);
      m.turn("karada", 0, e * (0.3 - 0.6 * yoko), 0.07 * e * (1 - 2 * yoko)); // 体ごと 大きく 書く
      m.turn("atama", -0.08 * e, -0.3 * e + 0.3 * e * yoko, 0);
      m.turn("atama", 0, 0, 0.3 * hold((k - 0.8) / 0.2, 0.3)); // あれ？ へんな 字
    },
    hit(m, w, s) {
      m.turn("teL", 0.4 * w - 1.25 * s, 0.5 * s, -0.7 * w); // ふでを ふりかぶって、ぺたん
      m.turn("fude", -0.5 * w + 2.1 * s);
      m.size("karada", 1 + 0.1 * w - 0.06 * s, 1 - 0.14 * w + 0.12 * s);
      m.turn("atama", -0.18 * w + 0.16 * s);
    },
    ouch(m, e, s) {
      m.size("karada", 1 + 0.1 * e, 1 - 0.14 * e);
      m.turn("saki1", -0.5 * e, 0, 0.7 * s);
      m.turn("saki2", -0.4 * e, 0, 0.9 * s);
      m.turn("fude", 0.5 * e, 0, 0.4 * s);
    },
  },
  // ---- 2年
  "enemy-g2-kanji": {
    // チョウドロン：ちょうちん。上の わを 中心に ゆれて、火が ゆらぐ
    neck: 0.45,
    air: true,
    lit: true,
    walk: (m) => fuwa(m, 0.2),
    rest(m) {
      const s = sin(m.t * 1.5);
      m.turn("karada", 0.05 * sin(m.t * 1.1) + 0.3 * m.lag - 0.35 * m.w, 0, 0.09 * s + 0.6 * m.side);
      m.turn("wa", 0, 0.3 * sin(m.t * 0.6), -0.12 * s);
      m.turn("fusa", 0.4 * m.lag, 0, 0.14 * sin(m.t * 1.5 - 1) - 0.06 * s + 0.6 * m.side);
      m.turn("fusa2", 0.5 * m.lag, 0, 0.2 * sin(m.t * 1.5 - 1.8) + 0.7 * m.side);
      m.shine += 0.1 + 0.05 * sin(m.t * 2.1) + 0.025 * sin(m.t * 11);
    },
    // びよーんと のびて、くるりと 回る
    joyLen: 1.3,
    joy(m, k, p) {
      const j = sin(k * TAU * 2);
      m.up += 0.3 * p * hump(k);
      m.size("karada", 1 - 0.1 * j * hold(k), 1 + 0.16 * j * hold(k));
      m.spin += TAU * smooth(clamp(k * 1.2));
      m.shine += 0.35 * hold(k);
    },
    playLen: 2.6,
    play(m, k) {
      const e = hold(k, 0.2); // 道を てらす：ぽうっと 明るく なって、左右を 見る
      m.shine += 0.4 * e;
      m.turn("karada", 0.12 * e, 0.7 * e * sin(k * TAU), 0.12 * e * sin(k * TAU));
    },
    hit(m, w, s) {
      m.size("karada", 1 + 0.12 * w - 0.08 * s, 1 - 0.2 * w + 0.16 * s);
      m.turn("karada", 0.35 * w - 0.55 * s);
      m.shine += 0.5 * s;
    },
    ouch(m, e, s) {
      m.size("karada", 1 + 0.14 * e, 1 - 0.18 * e);
      m.turn("fusa", 0, 0, 0.8 * s);
      m.turn("fusa2", 0, 0, 1 * s);
      m.shine -= 0.12 * e;
    },
  },
  "enemy-g2-math": {
    // ソロバード：とぶ 前に、かならず 数を 数える
    neck: 0.8,
    walk: yochi,
    rest(m) {
      m.both("hane", 0, 0, 0.05 + 0.03 * sin(m.t * 2.2) + 0.25 * m.w);
      m.turn("tosaka", 0.4 * m.lag + 0.05 * sin(m.t * 1.9), 0, 0.5 * m.side);
      m.turn("kazari", 0.22 * m.lag + 0.03 * sin(m.t * 2.2 - 0.6), 0, 0.3 * m.side);
      m.turn("o", 0.1 * sin(m.t * 4) + 0.3 * m.lag);
    },
    joyLen: 1.15,
    joy(m, k, p) {
      const j = abs(sin(k * TAU));
      m.up += 0.5 * p * j;
      wings(m, 1.05 * hold(k, 0.14), 40);
      m.both("ashi", 0.5 * j);
      m.turn("atama", -0.16 * hold(k));
      m.lid = 0.6 * hold((k - 0.15) / 0.7);
    },
    playLen: 2.9,
    play(m, k) {
      const t = k * 2.9; // いち・に・さん…で、ぴょん
      for (let i = 0; i < 3; i++) {
        const q = hump((t - 0.15 - i * 0.55) / 0.42);
        m.turn("atama", 0.2 * q, 0, 0.12 * q * (i - 1));
        m.turn("kazari", 0.1 * q);
        m.turn(i === 1 ? "haneL" : "haneR", 0, 0, (i === 1 ? -0.6 : 0.6) * q);
      }
      const j = hump((t - 1.95) / 0.6);
      m.up += 0.45 * j;
      wings(m, 1.1 * hold((t - 1.85) / 0.85, 0.2), 44);
      m.both("ashi", 0.6 * j);
    },
    hit(m, w, s) {
      wings(m, 0.5 * w + 1.1 * s, 0);
      m.both("hane", 0.5 * w);
      m.turn("atama", -0.3 * w + 0.42 * s);
      m.move("atama", 0, 0, 0.14 * s);
      m.turn("o", -0.5 * s);
    },
  },
  // ---- 3年
  "enemy-g3-math": {
    // カクカクガニ：ましかくの カニ。よこにしか 歩けないので、かどで こまる
    neck: 0.3,
    // 8本の 足を はこぶ（e … 大きさ、q … 進みぐあい）
    steps(m, e, q) {
      for (let i = 1; i < 5; i++)
        for (const [s, a] of [
          ["R", 1],
          ["L", -1],
        ]) {
          const p = q + i * PI + (a < 0 ? PI : 0); // となりの 足とは たがいちがい
          m.turn(`asi${i}${s}`, 0, 0, a * e * 0.32 * max(0, sin(p)));
          m.turn(`sune${i}${s}`, 0, 0, a * e * 0.4 * cos(p));
        }
    },
    walk(m) {
      m.spin -= 1.45 * m.w; // 体は よこ向きの まま 進む
      m.kind.steps(m, m.w, m.ph * 1.7);
      m.up += 0.05 * m.w * abs(sin(m.ph * 1.7));
    },
    rest(m) {
      const s = sin(m.t * 1.7);
      m.move("karada", 0, 0.018 * sin(m.t * 2.1) - 0.05 * max(0, m.lag), 0);
      m.both("te", 0, 0, 0.06 * s - 0.3 * m.lag);
      m.both("hasami", 0, 0, 0.05 * sin(m.t * 1.7 - 0.8) - 0.2 * m.lag);
      const snip = (at) => hump((((m.t * 0.38 + at) % 1) - 0.5) / 0.07) + hump((((m.t * 0.38 + at) % 1) - 0.59) / 0.07); // ときどき ちょきちょき
      m.turn("tumeR", 0, 0, -0.32 * snip(0));
      m.turn("tumeL", 0, 0, 0.32 * snip(0.37));
    },
    joyLen: 1.3,
    joy(m, k, p) {
      const e = hold(k, 0.16);
      m.up += 0.4 * p * abs(sin(k * TAU));
      m.both("te", 0, 0, 0.42 * e);
      m.both("tume", 0, 0, e * (-0.08 + 0.26 * sin(m.t * 25)));
      m.kind.steps(m, 0.7 * e, m.t * 13);
    },
    playLen: 3.6,
    play(m, k) {
      const a = m.hand;
      const go = ramp(k, 0.05, 0.2) - ramp(k, 0.8, 0.95); // つつつ…と よこへ
      const busy = hold((k - 0.02) / 0.21, 0.2) - hold((k - 0.77) / 0.21, 0.2);
      m.move("ne", 0.3 * a * go, 0, 0);
      m.kind.steps(m, abs(busy), m.t * 21 * a * (busy < 0 ? -1 : 1));
      const bend = 0.4 * (ramp(k, 0.3, 0.34) - ramp(k, 0.42, 0.46)) + 0.75 * (ramp(k, 0.5, 0.54) - ramp(k, 0.64, 0.68)); // かどを まがりたい。かくっ、かくっ
      m.spin -= bend * a;
      m.kind.steps(m, 0.7 * hump((k - 0.29) / 0.06) + 0.7 * hump((k - 0.49) / 0.06), 1.2);
      m.turn("karada", 0, 0.14 * sin(m.t * 19) * hold((k - 0.68) / 0.12, 0.3)); // やっぱり むり
      m.lid = 0.5 * hold((k - 0.66) / 0.16, 0.3);
    },
    hit(m, w, s) {
      m.both("te", -0.5 * w + 0.95 * s, 0, 0.35 * w - 0.25 * s); // はさみを 引いて、ちょきん
      m.both("tume", 0, 0, 0.3 * w - 0.4 * s);
      m.kind.steps(m, max(w, s), m.t * 16);
      fuchi(m, 0.6);
    },
    ouch(m, e, s) {
      m.move("karada", 0, -0.12 * e, 0);
      for (let i = 1; i < 5; i++) m.both(`asi${i}`, 0, 0, 0.26 * e + 0.08 * s);
      m.both("tume", 0, 0, 0.3 * e);
      m.both("hasami", 0, 0, 0.3 * s);
    },
  },
  "enemy-g3-kanji": {
    // ヨムゾー：歩く 古い 本。わすれられた 漢字を しまって いる
    neck: 0.5,
    browY: 0.04,
    // 表紙を ひらく。ページも ついて くる
    open(m, a) {
      m.turn("hyoushi", 0, -a);
      m.turn("kami2", 0, -0.72 * a);
      m.turn("kami1", 0, -0.45 * a);
    },
    walk(m) {
      const q = m.ph * 0.9;
      m.turn("ashiR", 0.7 * m.w * cos(q));
      m.turn("ashiL", -0.7 * m.w * cos(q));
      m.turn("suneR", 0.75 * m.w * max(0, sin(q)));
      m.turn("suneL", 0.75 * m.w * max(0, -sin(q)));
      m.up += 0.05 * m.w * abs(cos(q));
      m.roll += 0.07 * m.w * sin(q);
      m.lean += 0.08 * m.w;
    },
    rest(m) {
      const s = sin(m.t * 1.5);
      m.turn("karada", 0, 0, 0.1 + 0.02 * s); // すこし かたむいて いる
      m.kind.open(m, 0.05 + 0.03 * s + 0.5 * abs(m.lag) + 0.12 * m.w);
      m.turn("shiori", 0, 0, m.sway("siori", 120, 4, 0.06 * sin(m.t * 1.9) - m.vy * 0.07 + 0.5 * m.side));
    },
    joyLen: 1.25,
    joy(m, k, p) {
      const j = abs(sin(k * TAU));
      m.up += 0.45 * p * j;
      m.kind.open(m, 0.6 * j); // 表紙を ぱたぱた
      m.turn("ashiR", -0.55 * j);
      m.turn("ashiL", 0.4 * j);
      m.both("sune", 0.6 * j);
      m.brow = -0.3 * hold(k);
    },
    playLen: 2.8,
    play(m, k) {
      const e = hold(k, 0.16); // 大きく ひらいて、ページを ぱらぱら…
      const f = hold((k - 0.2) / 0.56, 0.2);
      m.turn("hyoushi", 0, -1.75 * e);
      m.turn("kami2", 0, -0.75 * f * (1 + sin(m.t * 11)));
      m.turn("kami1", 0, -0.42 * f * (1 + sin(m.t * 11 - 1.1)));
      m.turn("karada", 0, 0.3 * e, 0);
      m.sq -= 0.07 * hump((k - 0.9) / 0.1); // ぱたん
    },
    hit(m, w, s) {
      m.kind.open(m, 1.15 * w); // がばっと ひらいて、ぱくっと はさむ
      m.turn("karada", -0.1 * w + 0.14 * s);
      m.turn("ashiR", -0.3 * w - 0.5 * s);
      m.turn("ashiL", 0.3 * w + 0.4 * s);
      m.both("sune", 0.3 * s);
    },
    ouch(m, e, s) {
      m.kind.open(m, 0.8 * e + 0.25 * abs(s));
      m.turn("shiori", 0, 0, 0.7 * s);
      m.both("sune", 0.5 * e);
    },
  },
  "enemy-g3-rika": {
    // ホタランプ：道が わに なって つながると、おなかの 豆電球が つく
    neck: 0.8,
    lit: true,
    walk: yochi,
    rest(m) {
      const s = sin(m.t * 1.8);
      const f = sin(m.t * 46);
      const buzz = max(0, sin(m.t * 0.8) - 0.75) * 4; // ときどき、羽を ぶるるっ
      m.both("hane", 0, 0.12 * buzz * f, 0.05 * s + 0.3 * m.w * f - 0.3 * m.lag);
      m.both("sita", 0, 0.1 * buzz * f, 0.05 * sin(m.t * 1.8 - 0.6) + 0.25 * m.w * f - 0.2 * m.lag);
      const [x, z] = [m.sway("antX", 130, 5, -m.vy * 0.07), m.sway("antZ", 130, 5, 0.7 * m.side)];
      m.turn("antR", x + 0.05 * sin(m.t * 2.3), 0, z);
      m.turn("antL", x + 0.05 * sin(m.t * 2.3 + 1.4), 0, z);
      m.both("te", 0.04 * s + 0.2 * m.lag, 0, 0.03 * s);
      m.size("onaka", 1 + 0.015 * sin(m.t * 1.4));
      m.shine += 0.05 + 0.05 * sin(m.t * 1.4);
    },
    joyLen: 1.4,
    joy(m, k, p) {
      const e = hold(k, 0.18);
      const f = sin(m.t * 44);
      m.up += 0.6 * p * hump(k) + 0.03 * e * sin(m.t * 12);
      m.both("hane", 0, 0.1 * e * f, e * (0.25 + 0.4 * f));
      m.both("sita", 0, 0, e * (0.15 + 0.35 * sin(m.t * 44 - 1)));
      m.both("te", -0.7 * e, 0, e);
      m.both("ashi", 0.5 * e);
      m.shine += 0.3 * e;
    },
    playLen: 3.2,
    play(m, k) {
      const e = hold(k, 0.14); // 手と 手を つないで、わに する
      m.both("te", -0.22 * e, -0.3 * e, 0);
      const wait = hold(k / 0.44, 0.3); // つくかな？ と おなかを のぞく
      const on = ramp(k, 0.42, 0.45) * (1 - ramp(k, 0.86, 0.97)); // ぴかっ
      m.turn("atama", 0.24 * wait - 0.1 * on);
      m.shine += 0.5 * on + 0.2 * hump((k - 0.3) / 0.06);
      m.size("onaka", 1 + 0.07 * on);
      m.sq += 0.07 * hump((k - 0.42) / 0.12);
      m.lid = 0.55 * hold((k - 0.56) / 0.3, 0.25);
    },
    hit(m, w, s) {
      m.both("te", 0.2 * w, 0, 0.7 * w + 0.5 * s);
      m.turn("karada", 0.1 * w - 0.5 * s); // 光る おなかで ぽよん
      m.size("onaka", 1 + 0.16 * s);
      m.both("hane", 0, 0, 0.5 * w + 0.3 * s * sin(m.t * 44));
      m.shine += 0.15 * w + 0.45 * s;
    },
    ouch(m, e, s) {
      m.both("ant", -0.5 * e, 0, 0.5 * s);
      m.shine -= 0.14 * e;
    },
  },
  "enemy-g3-shakai": {
    // マチマイマイ：せなかの 町ごと、ゆっくり ひっこし
    neck: 0.65,
    // のびる（＋）・ちぢむ（−）。体は ななめを 向いて いる
    nobi(m, e) {
      m.move("kubi", -0.16 * e, 0, 0.24 * e);
      m.move("o2", 0.07 * e, 0, -0.1 * e);
    },
    walk(m) {
      const s = sin(m.ph * 0.6);
      m.kind.nobi(m, 0.7 * m.w * s);
      m.move("kara", -0.03 * m.w * sin(m.ph * 0.6 - 1), 0, 0.05 * m.w * sin(m.ph * 0.6 - 1));
      m.turn("kara", 0.05 * m.w * cos(m.ph * 0.6));
    },
    rest(m) {
      const s = sin(m.t * 1.2);
      m.kind.nobi(m, 0.09 * s);
      const [x, z] = [m.sway("antX", 90, 4, -m.vy * 0.08), m.sway("antZ", 90, 4, 0.8 * m.side)];
      m.turn("antR", x + 0.08 * sin(m.t * 1.7), 0, z + 0.08 * sin(m.t * 1.3));
      m.turn("antL", x + 0.08 * sin(m.t * 1.7 + 1.7), 0, z + 0.08 * sin(m.t * 1.1 + 0.8));
      m.turn("kara", 0.04 * m.lag, 0, 0.012 * s + 0.15 * m.side);
      m.turn("machi", 0.1 * m.lag, 0, 0.012 * sin(m.t * 1.2 - 0.8) + 0.25 * m.side);
      m.turn("o1", 0, 0.05 * sin(m.t * 1.1));
      m.turn("o2", 0, 0.09 * sin(m.t * 1.1 - 0.9));
    },
    joyLen: 1.4,
    joy(m, k, p) {
      const e = hold(k, 0.18);
      const j = abs(sin(k * TAU));
      m.up += 0.22 * p * j;
      m.kind.nobi(m, 0.5 * e);
      m.size("kubi", 1, 1 + 0.1 * e, 1);
      m.move("machi", 0, 0.05 * j, 0); // 町も ぴょこん
      m.turn("atama", -0.08 * e, 0, 0.14 * e * sin(k * TAU * 2));
      m.both("ant", 0, 0, 0.25 * e * sin(m.t * 15));
    },
    playLen: 3.8,
    play(m, k) {
      const e = ramp(k, 0.06, 0.18) * (1 - ramp(k, 0.48, 0.66)); // からに かくれて、そうっと 出て くる
      const peek = hold((k - 0.62) / 0.36, 0.25);
      m.kind.nobi(m, -0.85 * e + 0.35 * peek);
      m.size("kubi", 1 - 0.05 * e, 1 - 0.15 * e + 0.05 * peek);
      m.size("antR", 1, 1 - 0.7 * e, 1);
      m.size("antL", 1, 1 - 0.7 * e, 1);
      m.turn("atama", 0.12 * e, 0.45 * m.hand * peek * sin(clamp((k - 0.66) / 0.3) * TAU));
      m.lid = 0.95 * e;
    },
    hit(m, w, s) {
      m.kind.nobi(m, -0.8 * w + 1.3 * s); // ちぢんで、びよーん
      m.size("kubi", 1, 1 - 0.1 * w + 0.08 * s, 1);
      m.turn("atama", -0.1 * w + 0.05 * s);
      m.both("ant", 0.2 * w - 0.5 * s);
      m.move("machi", 0, 0.05 * s, 0);
      m.lean *= 0.45; // せなかの 町が おもい
      fuchi(m, 0.75);
    },
    ouch(m, e, s) {
      m.kind.nobi(m, -0.8 * e);
      m.size("antR", 1, 1 - 0.55 * e, 1);
      m.size("antL", 1, 1 - 0.55 * e, 1);
      m.turn("machi", 0, 0, 0.06 * s);
    },
  },
  // ---- 4年
  "enemy-g4-kanji": {
    // フクロハカセ：まき物を 読んで、うなずく
    neck: 1.1,
    walk: yochi,
    rest(m) {
      m.both("mimi", 0.2 * m.lag, 0, 0.02 * sin(m.t * 1.6));
      m.turn("haneL", 0, 0, -0.05 - 0.03 * sin(m.t * 1.9) - 0.2 * m.w);
      m.turn("haneR", 0.03 * sin(m.t * 1.5), 0, 0.03);
      m.turn("maki", 0.1 * m.lag, 0, 0.04 * sin(m.t * 1.5 - 0.7));
      m.turn("boushi", 0.12 * m.lag, 0, 0.12 * m.side);
      m.move("boushi", 0, 0.05 * max(0, -m.lag), 0);
      m.turn("fusa", m.sway("fusaX", 60, 3.2, -m.vy * 0.1 + 0.08 * sin(m.t * 1.7)), 0, m.sway("fusaZ", 60, 3.2, 1.2 * m.side + 0.1 * sin(m.t * 1.3)));
      m.turn("o", 0.06 * sin(m.t * 2) + 0.3 * m.lag);
    },
    joyLen: 1.25,
    joy(m, k, p) {
      const j = abs(sin(k * TAU));
      m.up += 0.36 * p * j;
      m.turn("haneR", -0.5 * hold(k), 0, 0.55 * hold(k)); // まき物を 上げる
      m.turn("haneL", 0, 0, -hold(k) * (0.9 + 0.35 * sin(m.t * 30)));
      m.move("boushi", 0, 0.22 * j * p, 0);
      m.turn("atama", -0.12 * hold(k));
    },
    playLen: 3.4,
    play(m, k) {
      const e = hold(k, 0.13); // まき物を 目で おって、「なるほど」
      m.turn("haneR", -0.5 * e, 0, 0.12 * e);
      m.turn("atama", 0.24 * e, 0.42 * e + 0.16 * e * sin(k * TAU * 3), 0.06 * e);
      const nod = hump((k - 0.72) / 0.1) + hump((k - 0.84) / 0.1);
      m.turn("atama", 0.2 * nod);
      m.lid = 0.25 * e + 0.6 * nod;
    },
    hit(m, w, s) {
      m.turn("haneR", -1.5 * w + 0.35 * s, 0, 0.5 * w); // まき物で ぽかり
      m.turn("haneL", 0, 0, -0.5 * w - 0.9 * s);
      m.turn("atama", -0.2 * w + 0.22 * s);
    },
    ouch(m, e, s) {
      m.move("boushi", 0, 0.24 * e, -0.06 * e);
      m.turn("boushi", -0.3 * e, 0, 0.3 * s);
    },
  },
  "enemy-g4-math": {
    // ゼンマイロ：はぐるまで 動く ロボット。ときどき 止まって しまう
    neck: 0.55,
    lit: true,
    walk(m) {
      m.gear = (m.gear ?? 0) + m.dt * (1.6 + 9 * m.w + 7 * m.hot);
      m.lean += 0.2 * m.w;
      m.up += 0.02 * m.w * abs(sin(m.ph * 2));
    },
    rest(m) {
      const tick = m.gear + 0.12 * sin(m.gear * 8); // かちっ、かちっと 回る
      m.turn("hagR", tick % TAU);
      m.turn("hagL", -(tick % TAU));
      m.turn("wa", (tick * 1.4) % TAU);
      m.lean += 0.025 * sin(m.t * 1.7);
      m.roll += 0.02 * sin(m.t * 1.25);
      m.both("ant", m.sway("antX", 160, 5, -m.vy * 0.1 + 0.3 * m.ring), 0, 0.05 * sin(m.t * 2.3) + m.sway("antZ", 160, 5, 0.6 * m.side));
      m.shine += 0.03 * sin(m.t * 6);
    },
    joyLen: 1.2,
    joy(m, k, p) {
      m.gear += m.dt * 14 * hold(k);
      m.spin += TAU * smooth(clamp(k * 1.15)); // 一りん車で くるり
      m.roll += 0.14 * hold(k);
      m.up += 0.16 * p * abs(sin(k * TAU));
      m.ring = 0.8 * sin(m.t * 24) * hold(k);
      m.shine += 0.14 * hold(k);
    },
    playLen: 2.6,
    play(m, k) {
      // じゅんばんを まちがえて、止まる → ぶるっと して、また 動く
      const off = ramp(k, 0.12, 0.3) * (1 - ramp(k, 0.62, 0.7));
      m.gear -= m.dt * 1.6 * off;
      m.lean += 0.2 * off;
      m.lid = 0.8 * off;
      m.shine -= 0.16 * off;
      const on = hold((k - 0.64) / 0.36, 0.2);
      m.gear += m.dt * 12 * on;
      m.roll += 0.05 * on * sin(m.t * 44);
      m.ring = 0.7 * on * sin(m.t * 30);
    },
    hit(m, w, s) {
      m.gear += m.dt * (16 * w + 22 * s);
      m.lean += 0.32 * s - 0.24 * w;
      m.shine += 0.25 * s;
    },
    ouch(m, e, s) {
      m.gear -= m.dt * 20 * e;
      m.ring = 1.2 * s;
      m.roll += 0.12 * s;
    },
  },
  "enemy-g4-rika": {
    // ポタール：水。ぷるぷる ゆれて、ゆげが のぼる
    neck: 0.6,
    walk(m) {
      const s = sin(m.ph);
      m.up += 0.16 * m.w * abs(cos(m.ph));
      m.roll += 0.1 * m.w * s;
      m.turn("ashiR", 0.6 * m.w * cos(m.ph));
      m.turn("ashiL", -0.6 * m.w * cos(m.ph));
    },
    rest(m) {
      const j = m.sway("puru", 150, 5, -m.vy * 0.03 + 0.02 * sin(m.t * 3.1) + m.ring); // ぷるぷる
      m.size("karada", 1 + 0.55 * j, 1 - j, 1 + 0.55 * j);
      m.both("te", 0, 0, 0.1 * sin(m.t * 2.2) + 0.5 * m.lag);
      m.turn("kanmuri", 0, 0, 0.2 * m.side);
      const r = 0.5 + 0.5 * sin(m.t * 1.4); // ゆげは もくもく のぼって、もどる
      m.move("yuge0", 0.03 * sin(m.t * 1.3), 0.03 * r, 0);
      m.turn("yuge0", 0.3 * m.lag, 0, 0.1 * sin(m.t * 1.3) + 0.5 * m.side);
      m.turn("yuge", 0.3 * m.lag, 0.3 * sin(m.t * 0.7), 0.12 * sin(m.t * 1.3 - 0.8) + 0.6 * m.side);
      m.size("yuge", 0.94 + 0.12 * r);
    },
    joyLen: 1.2,
    joy(m, k, p) {
      const j = abs(sin(k * TAU));
      m.up += 0.5 * p * j;
      m.both("te", 0, 0, 1.3 * hold(k) + 0.2 * sin(m.t * 24) * hold(k));
      m.size("yuge", 1 + 0.35 * hold(k));
      m.move("kanmuri", 0, 0.12 * j, 0);
    },
    playLen: 2.4,
    play(m, k) {
      const low = hold(k / 0.55, 0.3); // ぎゅうっと ちぢんで…
      const puff = hump((k - 0.5) / 0.4); // ぷしゅーっと ゆげを 出す
      m.size("karada", 1 + 0.12 * low - 0.08 * puff, 1 - 0.16 * low + 0.14 * puff);
      m.lid = 0.8 * low;
      m.size("yuge", 1 - 0.25 * low + 0.6 * puff);
      m.move("yuge0", 0, 0.24 * puff, 0);
      m.move("kanmuri", 0, 0.1 * puff, 0);
      m.both("te", 0, 0, -0.2 * low + 0.9 * puff);
    },
    hit(m, w, s) {
      m.size("karada", 1 + 0.16 * w - 0.08 * s, 1 - 0.2 * w + 0.16 * s);
      m.both("te", -0.9 * s, 0, 0.7 * w + 0.4 * s);
      m.size("yuge", 1 + 0.4 * w);
    },
    ouch(m, e, s) {
      m.ring = 0.16 * s;
      m.move("yuge", 0, 0.14 * e, -0.1 * e);
      m.size("yuge", 1 - 0.3 * e);
    },
  },
  "enemy-g4-shakai": {
    // ドンドコ：たいこ。昔から つづく リズムを、ぜんぶ おぼえて いる
    neck: 0.6,
    walk: yochi,
    rest(m) {
      const beat = max(0, sin(m.t * 4.4)); // いつも リズムを とる
      m.sq -= 0.018 * beat;
      m.turn("teR", 0.12 * sin(m.t * 4.4) + 0.4 * m.lag, 0, 0.06);
      m.turn("teL", -0.12 * sin(m.t * 4.4) + 0.4 * m.lag, 0, -0.06);
      m.turn("musubi", 0.5 * m.lag, 0, 0.08 * sin(m.t * 2.2) + 0.6 * m.side);
      m.both("bachi", 0.08 * sin(m.t * 4.4 - 0.7));
    },
    joyLen: 1.2,
    joy(m, k, p) {
      const j = abs(sin(k * TAU));
      m.up += 0.45 * p * j;
      m.both("te", -0.35 * hold(k), 0, 0.62 * hold(k));
      m.both("bachi", 0, 0, hold(k) * (-0.55 + 0.3 * sin(m.t * 26)));
      m.both("ashi", 0.4 * j);
    },
    // どん・どん・どんどこ どん
    playLen: 3,
    play(m, k) {
      const t = k * 3;
      [0.2, 0.7, 1.2, 1.42, 1.64, 1.9, 2.4].forEach((at, i) => {
        const q = hump((t - at + 0.16) / 0.34);
        const last = i === 6;
        for (const [s, a] of [
          ["R", 1],
          ["L", -1],
        ])
          if (last || (i % 2 ? s === "L" : s === "R")) {
            m.turn(`te${s}`, -0.75 * q, a * -0.55 * q, a * 0.2 * q);
            m.turn(`bachi${s}`, 0.9 * q);
          }
        m.sq -= (last ? 0.12 : 0.06) * hump((t - at) / 0.2);
        m.up += (last ? 0.16 : 0) * hump((t - at) / 0.36);
      });
    },
    hit(m, w, s) {
      m.both("te", -0.7 * w + 0.55 * s, -0.5 * s, 0.55 * w); // ばちを ふり上げて、どん
      m.both("bachi", -0.5 * w + 1.15 * s, 0, -0.35 * w);
    },
    ouch(m, e, s) {
      m.turn("musubi", 0, 0, 0.6 * s);
      m.both("te", 0.5 * e, 0, -0.5 * e);
      m.both("bachi", 0, 0, -0.5 * e + 0.5 * s);
    },
  },
  // ---- 5年
  "enemy-g5-kanji": {
    // フデギツネ：しっぽの 筆で、夜空に 字を 書く
    neck: 0.9,
    walk: toko,
    rest(m) {
      m.both("mimi", 0.3 * m.lag - 0.25 * m.w);
      wag(m, ["o1", "o2", "o3", "o4"], 0.08 + 0.1 * m.hot + 0.04 * m.w, 0.8, 0.6);
      m.move("sumi", 0.02 * sin(m.t * 2.6), 0.05 * sin(m.t * 1.8), 0); // すみの つぶが うかぶ
      m.turn("sumi", 0, 0, 0.3 * sin(m.t * 1.1));
    },
    joyLen: 1.2,
    joy(m, k, p) {
      const q = (k - 0.12) / 0.5;
      const j = hump(q);
      m.sq -= 0.14 * hump(k / 0.14);
      m.up += 0.7 * p * j + 0.28 * hump((k - 0.66) / 0.34);
      m.lean -= j > 0 ? 0.3 * cos(q * PI) * hold(q, 0.2) : 0;
      m.both("mae", -0.85 * j);
      m.both("ushiro", 0.85 * j);
      m.hot = 1;
    },
    playLen: 3.2,
    play(m, k) {
      const e = hold(k, 0.12); // よこ・たて・はらい・点
      const a = [0.16, 0.34, 0.54, 0.76].map((at) => hump((k - at + 0.09) / 0.18));
      m.turn("atama", -0.1 * e, 0.8 * e, -0.1 * e); // しっぽの 先を 見る
      m.turn("o1", 0.1 * e, 0.45 * e * (a[0] - a[2]), 0);
      m.turn("o2", -0.25 * e * a[1], 0.4 * e * (a[0] - a[2]), 0.2 * e * a[2]);
      m.turn("o3", 0.45 * e * a[1], 0, 0.35 * e * (a[0] - a[2]));
      m.turn("o4", 0.5 * e * (a[1] + a[3]), 0, 0.4 * e * (a[0] - a[2]));
      m.size("sumi", 1 + 0.7 * e * a[3]);
    },
    hit(m, w, s) {
      m.both("mae", 0.3 * w - 0.9 * s);
      m.both("ushiro", -0.2 * w + 0.7 * s);
      m.lean -= 0.35 * s; // 前足から とびかかる
      m.turn("atama", 0.25 * w - 0.05 * s);
      for (const o of ["o1", "o2", "o3", "o4"]) m.turn(o, -0.16 * w + 0.36 * s); // しっぽの 筆を 頭ごしに ふる
      m.size("sumi", 1 + 0.8 * s);
    },
  },
  "enemy-g5-math": {
    // クリスタロン：体が ばらばらに 分かれても、同じ 形に もどる
    neck: 0.7,
    lit: true,
    walk: noshi,
    rest(m) {
      const s = sin(m.t * 1.7);
      m.both("kata", 0.03 * s + 0.3 * m.lag, 0, 0.03 * s);
      m.both("ude", 0.04 * sin(m.t * 1.7 - 0.7) + 0.3 * m.lag);
      m.move("mimiR", 0, 0.03 * sin(m.t * 1.9), 0);
      m.move("mimiL", 0, 0.03 * sin(m.t * 1.9 + 2), 0);
      m.turn("koshi", 0, 0.05 * sin(m.t * 1.1), 0.02 * s);
      m.move("kake", 0, 0.05 * sin(m.t * 1.3), 0);
      m.turn("kake", 0, 0.16 * sin(m.t * 0.6), 0.06 * sin(m.t * 0.9));
      m.shine += 0.05 + 0.05 * sin(m.t * 1.8);
    },
    // ばらばらに 分かれて、かちっと もどる
    apart(m, e) {
      m.move("atama", 0, 0.2 * e, 0);
      m.move("mimiR", 0.14 * e, 0.12 * e, 0);
      m.move("mimiL", -0.14 * e, 0.12 * e, 0);
      m.move("kataR", 0.16 * e, 0.08 * e, 0);
      m.move("kataL", -0.16 * e, 0.08 * e, 0);
      m.move("udeR", 0.1 * e, -0.06 * e, 0.04 * e);
      m.move("udeL", -0.1 * e, -0.06 * e, 0.04 * e);
      m.move("karada", 0, 0.1 * e, 0);
      m.size("kake", 1 + 0.22 * e);
      m.both("mimi", 0, 0.6 * e);
    },
    joyLen: 1.25,
    joy(m, k, p) {
      const j = hump(k / 0.7);
      m.up += 0.34 * p * j;
      m.kind.apart(m, 0.9 * j);
      m.both("kata", 0, 0, 0.7 * hold(k));
      m.shine += 0.25 * hump((k - 0.6) / 0.3);
    },
    playLen: 2.6,
    play(m, k) {
      const e = ramp(k, 0.1, 0.35) * (1 - ramp(k, 0.68, 0.76));
      m.kind.apart(m, e);
      m.turn("atama", 0, TAU * ramp(k, 0.3, 0.68));
      m.shine += 0.3 * hump((k - 0.72) / 0.2);
      m.sq -= 0.05 * hump((k - 0.74) / 0.12);
    },
    hit(m, w, s) {
      m.both("kata", 0.5 * w - 1.5 * s, 0, 0.5 * w);
      m.both("ude", -0.5 * w - 0.3 * s);
      m.kind.apart(m, 0.25 * w);
      m.turn("atama", -0.15 * w + 0.2 * s);
      m.shine += 0.3 * s;
    },
    ouch(m, e) {
      m.kind.apart(m, 0.85 * e);
      m.shine += 0.2 * e;
    },
  },
  // ---- 6年
  "enemy-g6-kanji": {
    // ポンポコムシャ：大きな 筆を やりの ように ふる。はらつづみも とくい
    neck: 0.8,
    walk: yochi,
    rest(m) {
      const s = sin(m.t * 1.8);
      m.both("kata", 0, 0, 0.05 * s + 0.4 * m.lag);
      m.both("sikoro", 0, 0, 0.03 * s + 0.35 * max(-0.1, -m.lag));
      m.turn("kusa", -0.05 + 0.04 * s - 0.4 * m.lag - 0.3 * m.w * abs(sin(m.ph)));
      m.both("kusa", 0, 0, 0.05 + 0.04 * s + 0.4 * max(0, -m.lag));
      m.turn("teR", 0.05 * s + 0.4 * m.w * sin(m.ph), 0, 0.05);
      m.turn("ho", 0.1 * m.lag, 0, 0.05 * sin(m.t * 1.3) + 0.4 * m.side);
      wag(m, ["o1", "o2", "o3"], 0.1 + 0.12 * m.hot, 0.7, 0.7);
    },
    joyLen: 1.25,
    joy(m, k, p) {
      const e = hold(k, 0.18);
      const j = abs(sin(k * TAU));
      m.up += 0.4 * p * j;
      m.turn("teL", -0.5 * e, 0, -0.5 * e); // 筆を つき上げる
      m.turn("fude", 0.5 * e, 0, 0.42 * e);
      m.turn("teR", -0.6 * e, 0, 1.3 * e);
      m.both("ashi", 0.35 * j);
    },
    // ぽん・ぽこ・ぽん
    playLen: 2.8,
    play(m, k) {
      const t = k * 2.8;
      const e = hold(k, 0.1);
      m.turn("teR", -0.55 * e, -0.75 * e, 0);
      [0.35, 0.7, 0.95, 1.2, 1.65, 1.9, 2.15].forEach((at) => {
        const q = hump((t - at + 0.1) / 0.24);
        m.turn("teR", 0.28 * q, -0.1 * q, 0.1 * q);
        const b = hump((t - at) / 0.2);
        m.size("karada", 1 + 0.035 * b, 1 - 0.02 * b);
        m.turn("atama", 0.05 * b);
      });
      m.turn("karada", -0.12 * e);
      m.lid = 0.7 * e; // いい気もち
    },
    hit(m, w, s) {
      m.turn("karada", 0, -0.35 * w + 0.4 * s);
      m.turn("teL", 0.5 * w - 0.9 * s, 0, -0.35 * w);
      m.turn("fude", -0.5 * w + 1.9 * s, 0, 0.2 * w); // 筆を ふりかぶって、前へ
      m.turn("teR", 0.4 * s, 0, 0.6 * w + 0.4 * s);
    },
    ouch(m, e, s) {
      m.turn("fude", -0.4 * e, 0, -0.3 * e);
      m.both("sikoro", 0, 0, 0.6 * e + 0.2 * s);
      m.turn("kusa", -0.6 * e);
    },
  },
  "enemy-g6-math": {
    // ホシドラン：せなかの 星の ならびを、見やぶられるのが こわい
    neck: 0.9,
    lit: true,
    walk: noshi,
    rest(m) {
      const s = sin(m.t * 1.6);
      m.both("hane", 0, 0, 0.08 * s + 0.3 * m.w * sin(m.t * 19) - 0.25 * m.lag);
      m.both("saki", 0, 0, 0.07 * sin(m.t * 1.6 - 0.9) - 0.2 * m.lag);
      m.both("te", 0.06 * s + 0.4 * m.lag, 0, 0.03);
      m.both("mimi", 0.2 * m.lag, 0, 0.03 * sin(m.t * 1.4));
      wag(m, ["o1", "o2", "o3"], 0.12 + 0.12 * m.hot, 0.6, 0.8);
      m.shine += 0.03 + 0.03 * sin(m.t * 2.2);
    },
    joyLen: 1.4,
    joy(m, k, p) {
      const e = hold(k, 0.18);
      const s = sin(m.t * 23);
      m.up += 0.6 * p * hump(k) - 0.04 * e * s;
      m.both("hane", 0, 0, e * (0.3 + 0.6 * s));
      m.both("saki", 0, 0, 0.4 * e * sin(m.t * 23 - 1));
      m.both("te", -0.7 * e, 0, 0.5 * e);
      m.both("ashi", 0.4 * e);
      m.turn("atama", -0.14 * e);
      m.shine += 0.16 * e;
    },
    playLen: 2.8,
    play(m, k) {
      // うしろを ふり向いて、星が かくれて いるか たしかめる → ほっと する
      const e = hold(k / 0.72, 0.18);
      const ok = hold((k - 0.68) / 0.32, 0.3);
      m.turn("kubi", 0, 0.7 * m.hand * e, 0);
      m.turn("atama", 0.1 * e + 0.12 * ok, 0.75 * m.hand * e, 0.08 * m.hand * e);
      m.turn("karada", 0, 0.24 * m.hand * e);
      m.both("hane", 0, 0.25 * e, 0.35 * e);
      m.both("te", -0.7 * e, -0.3 * e, 0);
      m.lid = 0.85 * ok;
      m.shine += 0.14 * e * (0.5 + 0.5 * sin(m.t * 9));
    },
    hit(m, w, s) {
      m.both("te", -0.6 * w - 1.3 * s, 0, 0.7 * w);
      m.both("hane", 0, 0, 0.6 * w - 0.2 * s);
      m.turn("kubi", -0.25 * w + 0.3 * s);
      m.turn("atama", -0.15 * w + 0.12 * s);
      for (const o of ["o1", "o2"]) m.turn(o, 0.2 * w);
    },
  },
  // ---- ぬし
  "boss-g1": {
    // キングドングリン：おこると、かんむりが ずれる
    neck: 0.55,
    walk(m) {
      m.up += 0.16 * m.w * abs(cos(m.ph));
      m.roll += 0.1 * m.w * sin(m.ph);
      m.both("te", 0, 0, 0.35 * m.w * abs(sin(m.ph)));
    },
    rest(m) {
      const s = sin(m.t * 1.7);
      const j = m.sway("puru", 130, 4.5, -clamp(m.vy * 0.02, -0.035, 0.035) + 0.018 * sin(m.t * 2.5) + m.ring); // のびすぎると、かんむりが 画面から はみ出す
      m.size("karada", 1 + 0.5 * j, 1 - j, 1 + 0.5 * j);
      m.size("suso", 1 + 0.4 * j, 1 - 0.4 * j, 1 + 0.4 * j);
      m.turn("atama", 0.2 * m.lag, 0, 0.3 * m.side);
      m.both("te", 0.25 * m.lag, 0, 0.06 + 0.06 * s + 0.3 * max(0, -m.lag));
      m.turn("kanmuri", 0, 0, 0.02 * s - 0.35 * m.side);
      m.move("kanmuri", 0, 0.05 * max(0, -m.lag), 0);
    },
    joyLen: 1.4,
    joy(m, k, p) {
      const e = hold(k, 0.18);
      const j = abs(sin(k * TAU));
      m.up += 0.42 * p * j;
      m.both("te", -0.3 * e, 0, 1.25 * e + 0.22 * e * sin(m.t * 22));
      m.move("kanmuri", 0, 0.2 * p * j, 0);
      m.turn("kanmuri", 0, TAU * smooth(k));
    },
    playLen: 3.2,
    play(m, k) {
      const e = hold(k / 0.68, 0.16); // ぷんぷん おこる
      const slip = ramp(k, 0.12, 0.48) * (1 - ramp(k, 0.75, 0.86)); // かんむりが ずれて きて…
      const fix = hump((k - 0.71) / 0.22); // ぴょんと 直す
      m.size("karada", 1 + 0.06 * e, 1 + 0.02 * e);
      m.roll += 0.025 * e * sin(m.t * 36);
      m.both("te", 0, 0, 0.4 * e + 0.08 * e * sin(m.t * 36) + 0.9 * fix);
      m.lid = 0.38 * e;
      m.turn("kanmuri", 0.1 * slip, 0, -0.34 * slip);
      m.move("kanmuri", 0.11 * slip, -0.05 * slip + 0.28 * fix, 0.05 * slip);
      m.up += 0.2 * fix;
    },
    hit(m, w, s) {
      m.size("karada", 1 + 0.12 * w - 0.015 * s, 1 - 0.16 * w + 0.03 * s);
      m.both("te", -0.3 * w - 1.1 * s, 0, 1.3 * w + 0.2 * s);
      m.turn("kanmuri", 0, 0, -0.3 * s);
      m.move("kanmuri", 0.08 * s, 0, 0);
      fuchi(m, 0.6);
    },
    ouch(m, e, s) {
      m.size("karada", 1 + 0.15 * e, 1 - 0.2 * e);
      m.ring = 0.14 * s;
      m.move("kanmuri", 0, 0.24 * e, 0);
      m.turn("kanmuri", 0, 0, 0.35 * s - 0.2 * e);
    },
  },
  "boss-g2": {
    // ゴロゴロック：岩の 守り神。せなかの けっしょうに 力を ためる
    neck: 0.45,
    browY: 0.05,
    lit: true,
    walk: noshi,
    rest(m) {
      const s = sin(m.t * 1.5);
      m.both("kata", 0.05 * s + 0.3 * m.lag, 0, 0.04 * s);
      m.both("ude", 0.05 * sin(m.t * 1.5 - 0.7) + 0.3 * m.lag);
      m.turn("kanmuri", 0, 0, 0.2 * m.side);
      m.shine += 0.02 + 0.02 * sin(m.t * 1.7);
    },
    joyLen: 1.5,
    joy(m, k, p) {
      const e = hold(k, 0.2); // 両手を 上げて、どすん
      m.both("kata", -0.35 * e, 0, 1.75 * e);
      m.both("ude", 0, 0, 0.3 * e * sin(m.t * 15));
      m.up += 0.26 * p * abs(sin(k * TAU));
      m.move("kanmuri", 0, 0.06 * abs(sin(k * TAU)), 0);
      m.brow = 0.5 * e;
    },
    playLen: 2.8,
    play(m, k) {
      const e = hold(k, 0.14); // むねを どん、どんと たたく
      const t = k * 2.8;
      m.both("kata", -0.7 * e, 0, 0.15 * e);
      [0.5, 0.85, 1.2, 1.55, 1.9].forEach((at, i) => {
        const q = hump((t - at + 0.14) / 0.3);
        const [s, a] = i % 2 ? ["L", -1] : ["R", 1];
        m.turn(`kata${s}`, -0.2 * q, -0.4 * a * q, 0);
        m.turn(`ude${s}`, -0.3 * q, -0.5 * a * q, 0);
        m.sq -= 0.03 * hump((t - at) / 0.16);
      });
      m.lean -= 0.06 * e;
      m.brow = 0.8 * e;
      m.shine += 0.14 * e;
    },
    hit(m, w, s) {
      m.both("kata", -0.7 * w - 1.5 * s, 0, 1.9 * w); // 両うでを ふり上げて、たたきつける
      m.both("ude", -0.3 * w - 0.3 * s);
      m.shine += 0.22 * w + 0.12 * s;
    },
    ouch(m, e, s) {
      m.both("kata", -0.5 * e, 0, 0.8 * e + 0.1 * s);
      m.move("kanmuri", 0, 0.16 * e, 0);
      m.turn("kanmuri", 0, 0, 0.3 * s);
    },
  },
  "boss-g3": {
    // キノコダイオウ：マントが じまん。雨の 日は ごきげん
    neck: 0.6,
    walk: noshi,
    rest(m) {
      const s = sin(m.t * 1.4);
      m.turn("kasa", 0.02 * sin(m.t * 2.4) + 0.25 * m.lag, 0, 0.025 * sin(m.t * 1.4 - 0.6) + 0.35 * m.side); // かさは おくれて ゆれる
      m.turn("kanmuri", 0, 0, 0.12 * m.side);
      m.both("te", 0.05 * s + 0.3 * m.lag, 0, 0.02 + 0.02 * s);
      m.turn("manto", 0.05 + 0.04 * s + 0.35 * m.w + 0.45 * max(-0.1, -m.lag), 0.5 * m.side, 0.02 * sin(m.t * 1.1));
      m.turn("manto2", 0.05 + 0.06 * sin(m.t * 1.4 - 0.9) + 0.3 * m.w + 0.5 * max(-0.1, -m.lag), 0.5 * m.side, 0.03 * sin(m.t * 1.1 - 0.7));
    },
    joyLen: 1.6,
    joy(m, k, p) {
      const e = hold(k, 0.18); // くるりと 回って、マントを ひるがえす
      m.spin += TAU * smooth(clamp(k * 1.12));
      m.up += 0.3 * p * hump(k / 0.9);
      m.both("te", -1.2 * e, -0.35 * e);
      m.turn("manto", 0.34 * e);
      m.turn("manto2", 0.3 * e);
      m.size("manto2", 1 + 0.12 * e, 1, 1);
      m.lid = 0.5 * hold((k - 0.2) / 0.6);
    },
    playLen: 3.6,
    play(m, k) {
      const e = hold(k / 0.6, 0.18); // 雨かな？ 手を 出して、空を 見る
      m.turn("teR", -1.35 * e, -0.15 * e, 0.12 * e);
      m.turn("atama", -0.15 * e, 0.2 * e, 0);
      m.turn("kasa", -0.09 * e);
      for (const at of [0.2, 0.32, 0.4, 0.47]) m.turn("kasa", 0.07 * hump((k - at) / 0.06)); // ぽつ、ぽつ
      const fun = hold((k - 0.56) / 0.44, 0.2); // 雨だ！ ごきげん
      m.roll += 0.09 * fun * sin(k * TAU * 6);
      m.up += 0.09 * fun * abs(sin(k * TAU * 6));
      m.both("te", -0.9 * fun, 0, 0.1 * fun);
      m.turn("ashiR", -0.35 * fun * max(0, sin(k * TAU * 6)));
      m.turn("ashiL", -0.35 * fun * max(0, -sin(k * TAU * 6)));
      m.turn("kasa", 0, 0, -0.1 * fun * sin(k * TAU * 6 - 0.8));
      m.lid = 0.6 * fun;
    },
    hit(m, w, s) {
      m.both("te", 0.3 * w - 1.4 * s, 0, 0.1 * w);
      m.turn("atama", -0.16 * w + 0.26 * s); // かさで どーん
      m.turn("kasa", -0.08 * w + 0.12 * s);
      m.turn("manto", 0.35 * s);
      m.turn("manto2", 0.35 * s);
    },
    ouch(m, e, s) {
      m.both("te", -0.2 * e, 0, -0.35 * e); // マントから 手が 出すぎない ように
      m.move("kasa", 0, 0.1 * e, 0);
      m.turn("kasa", 0, 0, 0.2 * s);
      m.move("kanmuri", 0, 0.14 * e, 0);
      m.turn("kanmuri", 0, 0, 0.3 * s);
      m.turn("manto", 0.3 * e);
      m.turn("manto2", 0.35 * e, 0, 0.1 * s);
    },
  },
  "boss-g4": {
    // クマヨロイ：木の よろいの くま。えだの 剣を ふる
    neck: 0.75,
    browY: 0.035,
    walk: noshi,
    rest(m) {
      const s = sin(m.t * 1.7);
      m.turn("teR", 0.04 * s + 0.35 * m.lag, 0, 0.03);
      m.turn("teL", 0.05 * s + 0.35 * m.lag, 0, -0.03 * s - 0.03);
      m.turn("eda", 0.05 * sin(m.t * 1.7 - 0.6) + 0.2 * m.lag);
      m.turn("happa", -0.04 + 0.05 * sin(m.t * 2.1) - 0.4 * max(0, -m.lag), 0, 0.03 * sin(m.t * 1.4));
      m.turn("o", 0, 0.4 * (0.2 + m.hot) * sin(m.t * 9), 0);
      m.turn("kanmuri", 0, 0, 0.15 * m.side);
    },
    joyLen: 1.4,
    joy(m, k, p) {
      const e = hold(k, 0.18);
      m.turn("teR", -1.35 * e, 0, 0.3 * e); // えだを かかげる
      m.turn("eda", -0.5 * e);
      m.turn("teL", -0.5 * e, 0, -1.05 * e);
      m.up += 0.3 * p * abs(sin(k * TAU));
      m.both("ashi", 0.3 * abs(sin(k * TAU)));
      m.move("kanmuri", 0, 0.05 * abs(sin(k * TAU)), 0);
      m.turn("atama", -0.12 * e, 0, 0.08 * e);
      m.lid = 0.5 * hold((k - 0.2) / 0.6);
    },
    playLen: 3,
    play(m, k) {
      const e = hold(k, 0.16); // 大きな あくび（森を 見はって、ねむい）
      m.turn("teL", -1.15 * e, 0.5 * e, 0.1 * e);
      m.turn("atama", -0.24 * e, 0.12 * e, 0.12 * e);
      m.turn("karada", -0.06 * e);
      m.lid = 0.95 * hold((k - 0.1) / 0.75, 0.2);
      m.brow = -0.6 * e;
      const s = k > 0.82 ? hump((k - 0.82) / 0.18) * sin(m.t * 34) : 0; // ぶるぶるっ
      m.turn("atama", 0, 0.14 * s, 0.14 * s);
    },
    hit(m, w, s) {
      m.turn("karada", 0, 0.3 * w - 0.4 * s);
      m.turn("teR", -1.9 * w - 0.7 * s, 0, 0.3 * w); // えだを ふりかぶって、ふり下ろす
      m.turn("eda", -0.7 * w + 0.5 * s);
      m.turn("teL", 0.3 * w + 0.3 * s, 0, -0.6 * w - 0.3 * s);
      m.turn("atama", -0.1 * w + 0.14 * s);
    },
    ouch(m, e, s) {
      m.move("kanmuri", 0, 0.16 * e, 0);
      m.turn("kanmuri", 0, 0, 0.3 * s);
      m.turn("eda", 0.5 * e);
      m.turn("happa", -0.7 * e);
    },
  },
  "boss-g5": {
    // モクモクライ：かみなり雲。角が 光ったら、もうすぐ ゴロゴロ 鳴る
    neck: 0.6,
    browY: 0.04,
    lit: true,
    walk: noshi,
    rest(m) {
      const s = sin(m.t * 1.4);
      m.size("karada", 1 + 0.02 * s, 1 - 0.012 * s, 1 + 0.025 * s); // もくもく ふくらむ
      m.size("atama", 1 + 0.014 * sin(m.t * 1.4 - 1));
      m.both("te", 0.06 * sin(m.t * 1.4 - 0.5) + 0.3 * m.lag, 0, 0.06 * sin(m.t * 1.4 - 0.8));
      m.both("tsuno", 0, 0, 0.02 * sin(m.t * 2.4));
      m.turn("kanmuri", 0, 0, 0.2 * m.side);
    },
    joyLen: 1.4,
    joy(m, k, p) {
      const e = hold(k, 0.18);
      m.up += 0.34 * p * abs(sin(k * TAU));
      m.both("te", -0.3 * e, 0, 1.2 * e + 0.25 * e * sin(m.t * 18));
      m.size("karada", 1 + 0.05 * e * sin(m.t * 12));
      m.both("ashi", 0.35 * abs(sin(k * TAU)));
      m.brow = 0.4 * e;
    },
    playLen: 2.8,
    play(m, k) {
      // 角が ぴかっ、ぴかっ → ゴロゴロ ふるえる
      const flash = hump((k - 0.16) / 0.08) + hump((k - 0.28) / 0.08) + 0.5 * hump((k - 0.36) / 0.06);
      const roll = hold((k - 0.42) / 0.5, 0.2);
      m.shine += 0.55 * flash + 0.06 * roll;
      m.size("tsunoR", 1 + 0.22 * flash);
      m.size("tsunoL", 1 + 0.22 * flash);
      m.size("karada", 1 + 0.05 * roll, 1 - 0.02 * roll);
      m.roll += 0.02 * roll * sin(m.t * 40);
      m.both("te", -0.3 * roll, 0, 0.5 * roll + 0.05 * roll * sin(m.t * 40));
      m.brow = 0.9 * max(roll, min(1, flash));
    },
    hit(m, w, s, t) {
      m.both("te", -0.5 * w - 1.35 * s, 0, 1.5 * w);
      m.size("karada", 1 + 0.1 * w - 0.04 * s, 1 + 0.03 * w);
      m.shine += 0.5 * hump((t - 0.4) / 0.24) + 0.2 * w * max(0, sin(m.t * 50));
      m.size("tsunoR", 1 + 0.2 * w);
      m.size("tsunoL", 1 + 0.2 * w);
    },
    ouch(m, e, s) {
      m.size("karada", 1 + 0.09 * e, 1 - 0.1 * e);
      m.move("kanmuri", 0, 0.16 * e, 0);
      m.turn("kanmuri", 0, 0, 0.3 * s);
      m.both("tsuno", 0, 0, 0.25 * s);
    },
  },
  "boss-g6": {
    // オウゴンリュウ：ここまで 登って きた 人を、しずかに みとめる
    neck: 0.9,
    browY: 0.04,
    lit: true,
    walk: toko,
    rest(m) {
      const s = sin(m.t * 1.3);
      m.both("hane", 0, 0, 0.06 * s - 0.25 * m.lag);
      m.both("saki", 0, 0, 0.06 * sin(m.t * 1.3 - 0.9) - 0.2 * m.lag);
      m.both("mimi", 0.2 * m.lag, 0, 0.04 * sin(m.t * 1.1));
      wag(m, ["o1", "o2", "o3"], 0.09 + 0.08 * m.hot, 0.45, 0.8);
      const f = 0.5 * sin(m.t * 9) + 0.5 * sin(m.t * 13.7); // しっぽの 火
      m.size("honoo", 1 + 0.06 * f, 1 + 0.12 * f, 1 + 0.06 * f);
      m.turn("honoo", 0, 0, 0.1 * sin(m.t * 5) + 0.5 * m.side);
      m.turn("kanmuri", 0, 0, 0.1 * m.side);
      m.shine += 0.03 + 0.03 * sin(m.t * 1.6);
    },
    joyLen: 1.7,
    joy(m, k, p) {
      const e = hold(k, 0.18);
      const s = sin(m.t * 19);
      rear(m, 0.42 * e); // 前足を 上げて、羽を 広げる
      m.up += 0.2 * p * hump(k);
      m.both("mae", -0.7 * e);
      m.both("hane", 0, 0, e * (0.5 + 0.35 * s));
      m.both("saki", 0, 0, 0.35 * e * sin(m.t * 19 - 1));
      m.turn("kubi", 0.16 * e);
      m.turn("atama", 0.16 * e);
      m.size("honoo", 1 + 0.5 * e);
      m.shine += 0.16 * e;
    },
    playLen: 3.4,
    play(m, k) {
      // 首を のばして 遠くを 見て、しずかに うなずく
      const e = hold(k / 0.7, 0.2);
      const nod = hold((k - 0.68) / 0.32, 0.35);
      m.turn("kubi", -0.24 * e + 0.12 * nod);
      m.turn("atama", 0.06 * e + 0.24 * nod, 0.45 * m.hand * e);
      m.both("hane", 0, 0.12 * e, 0.4 * e);
      m.both("saki", 0, 0, 0.18 * e);
      m.lid = 0.95 * nod;
    },
    hit(m, w, s) {
      rear(m, 0.42 * w);
      m.both("mae", -0.8 * w - 0.45 * s);
      m.both("hane", 0, 0, 0.85 * w - 0.1 * s);
      m.both("saki", 0, 0, 0.3 * w);
      m.turn("kubi", 0.02 * w + 0.2 * s);
      m.turn("atama", 0.14 * w - 0.06 * s);
      m.size("honoo", 1 + 0.6 * w + 0.4 * s);
      m.shine += 0.2 * w + 0.15 * s;
    },
    ouch(m, e, s) {
      m.move("kanmuri", 0, 0.14 * e, 0);
      m.turn("kanmuri", 0, 0, 0.3 * s);
      m.size("honoo", 1 - 0.35 * e);
    },
  },
};
for (const kind of Object.values(KINDS)) Object.assign(kind, { bash, bashLen: 1.2, hurt, hurtLen: 1.3, fall, fallLen: 1.2 });
export const FOES_ALIVE = Object.keys(KINDS);

// actor … world3d.js の makeActor が 返した もの。平らな 絵（モデルが 読めなかった とき）なら null
export const liveFoe = (actor, rnd) => puppet(actor, KINDS[actor?.name], rnd);
