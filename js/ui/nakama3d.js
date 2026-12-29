// なかま（つれて いく 動物）の うごきの 表。動かす 道具は puppet3d.js
// ほねの 名前は tools/nendo/ で つけた もの（R … +x がわ、L … −x がわ）：
//   ne 足もと、karada からだ、kubi、atama 頭、me 目、mimi 耳、o しっぽ、hane 羽、saki 羽の 先、te うで、mae・ushiro・ashi 足、
//   tosaka、ago、nimotsu にもつ、nuno スカーフの はし、suzu、hige、mi どんぐり、rantan
import { TAU, clamp, hold, hump, puppet, smooth } from "./puppet3d.js";
const { sin, cos, abs, max, PI } = Math;

// ---- 歩き方 ----
export function yochi(m) {
  const s = sin(m.ph); // よちよち
  m.roll += 0.14 * m.w * s;
  m.lean += 0.1 * m.w;
  m.up += 0.1 * m.w * abs(cos(m.ph));
  m.turn("ashiR", 0.65 * m.w * cos(m.ph));
  m.turn("ashiL", -0.65 * m.w * cos(m.ph));
  m.turn("atama", 0, 0, -0.1 * m.w * s);
}
export function toko(m) {
  const s = sin(m.ph); // とことこ：ななめの 足が いっしょに 出る
  const a = 0.62 * m.w;
  m.turn("maeR", a * s);
  m.turn("ushiroL", a * s);
  m.turn("maeL", -a * s);
  m.turn("ushiroR", -a * s);
  m.up += 0.12 * m.w * abs(cos(m.ph));
  m.turn("karada", 0.05 * m.w * sin(m.ph * 2), 0.05 * m.w * s);
  m.turn("atama", -0.07 * m.w * sin(m.ph * 2));
}
function pyon(m) {
  const q = (((m.ph * 0.62) / TAU) % 1) * PI; // ぴょんぴょん：上がる ときは 上むき、下りる ときは 下むき
  m.up += 0.55 * m.w * sin(q);
  m.lean -= 0.26 * m.w * cos(q);
  m.both("ushiro", 0.8 * m.w * cos(q));
  m.both("mae", -0.75 * m.w * sin(q));
}
function pata(m) {
  const busy = max(m.w, m.hot); // ぱたぱた：いつも 空中。いそがしい ほど 早く はばたく
  m.flap += m.dt * (10 + 10 * busy);
  const s = sin(m.flap);
  m.up += 0.6 + 0.07 * sin(m.t * 1.9) - 0.05 * s;
  m.lean += 0.08 + 0.34 * m.w;
  m.both("hane", 0, 0.12 * cos(m.flap), 0.05 + (0.42 + 0.14 * busy) * s);
  m.both("saki", 0, 0, 0.34 * sin(m.flap - 1.1));
  m.both("ashi", 0.7);
  m.turn("o", 0.1 * s);
}

// あと足で 立つ（こしを 中心に おきあがる）
export function rear(m, a) {
  m.lean -= a;
  m.pivot = m.hip;
  m.both("ushiro", a);
}
// どんぐりを 持った うでを 上げる（かたを 中心に、どんぐりも いっしょに 回る）
function lift(m, a) {
  m.both("te", a);
  m.move("mi", 0, -0.16 * cos(a) - 0.48 * sin(a) + 0.16, -0.16 * sin(a) + 0.48 * cos(a) - 0.48);
  m.turn("mi", a * 0.6);
}
// しっぽの ふしを、根もとから 先へ おくれて ふる
export function wag(m, names, wide, fast, late) {
  names.forEach((name, i) => m.turn(name, 0.22 * m.lag, wide * sin(m.wave * fast - i * late) + 0.35 * m.side));
}

// ---- 8ぴき。size … 大きさ、neck … 頭が 回る はんい、joy … よろこぶ、play … ひまな ときの しぐさ（k は 0〜1） ----
const KINDS = {
  "nakama-1": {
    size: 0.92, // ひよこ
    neck: 0.8,
    walk: yochi,
    rest(m) {
      m.both("hane", 0, 0, 0.05 + 0.03 * sin(m.t * 2.3) + 0.2 * m.w);
      m.turn("tosaka", m.lag, 0, 0.07 * sin(m.t * 2.9) + 0.5 * m.side);
      m.turn("nimotsu", 0.18 * m.lag, 0, 0.2 * m.side);
      m.turn("o", 0.1 * sin(m.t * 5) + 0.3 * m.lag);
    },
    joyLen: 1.1,
    joy(m, k, p) {
      const j = abs(sin(k * TAU));
      m.up += 0.62 * p * j;
      m.both("hane", 0, 0, hold(k, 0.14) * (1.05 + 0.5 * sin(m.t * 40)));
      m.turn("ago", 0.5 * abs(sin(k * TAU * 2)));
      m.turn("atama", -0.18 * hold(k));
      m.both("ashi", 0.55 * j);
    },
    playLen: 1.1,
    play(m, k) {
      m.both("hane", 0, 0, hold(k, 0.25) * (0.5 + 0.35 * sin(m.t * 34))); // はばたきの けいこ
      m.up += 0.1 * abs(sin(k * TAU * 1.5));
      m.turn("ago", 0.4 * hump((k - 0.1) * 3) + 0.4 * hump((k - 0.55) * 3));
    },
  },
  "nakama-2": {
    size: 1.16, // うさぎ
    neck: 0.9,
    walk: pyon,
    rest(m) {
      m.both("mimi", 0.75 * m.lag - 0.4 * m.w, 0, 0.05 * m.side);
      m.both("mimi2", 0.95 * m.lag - 0.35 * m.w, 0, 0.035 * sin(m.t * 1.7));
      m.turn("o", 0, 0.5 * m.hot * sin(m.t * 26), 0);
    },
    joyLen: 1.2,
    joy(m, k, p) {
      const q = k / 0.6;
      const j = hump(q);
      m.up += 1.0 * p * j + 0.38 * hump((k - 0.64) / 0.36);
      m.lean -= q < 1 ? 0.28 * cos(q * PI) * hold(q, 0.2) : 0;
      m.both("ushiro", 0.85 * j);
      m.both("mae", -1.0 * j);
    },
    playLen: 2.4,
    play(m, k) {
      const e = hold(k, 0.2); // 立ち上がって、はなを ひくひく
      rear(m, 0.62 * e);
      m.turn("atama", 0.42 * e + 0.035 * e * sin(m.t * 26));
      m.both("mae", -0.5 * e + 0.08 * e * sin(m.t * 7));
    },
  },
  "nakama-3": {
    size: 1.04, // りす
    neck: 0.8,
    walk: pyon,
    rest(m) {
      m.both("mimi", 0.6 * m.lag, 0, 0.04 * m.side);
      ["o1", "o2", "o3", "o4"].forEach((o, i) => m.turn(o, 0.035 * sin(m.t * 1.9 - i * 0.6) + (0.2 + 0.08 * i) * m.lag, 0, 0.05 * sin(m.t * 1.3 - i * 0.5) + 0.22 * m.side));
    },
    joyLen: 1.15,
    joy(m, k, p) {
      const air = (k - 0.12) / 0.72; // どんぐりを ぽーんと なげて、とびながら うけとる
      lift(m, -0.42 * hump(k / 0.3) - 0.5 * hold((k - 0.24) / 0.76, 0.25));
      m.move("mi", 0, 1.25 * hump(air), 0.16 * hold(air, 0.3));
      m.turn("mi", TAU * smooth(clamp(air)));
      m.up += 0.55 * p * abs(sin(k * TAU));
      m.turn("atama", -0.3 * hold(k));
    },
    playLen: 2.2,
    play(m, k) {
      const e = hold(k, 0.16); // こりこり かじる
      const bite = e * clamp(sin(m.t * 5) * 3) * sin(m.t * 42);
      lift(m, -0.33 * e + 0.03 * bite);
      m.turn("atama", 0.24 * e + 0.03 * bite);
    },
  },
  "nakama-4": {
    size: 1, // 小鳥
    neck: 0.8,
    walk: pata,
    rest(m) {
      m.both("mimi", 0, 0, 0.12 + 0.08 * sin(m.flap - 0.8) + 0.3 * abs(m.lag));
    },
    joyLen: 1.1,
    joy(m, k, p) {
      m.lean -= TAU * smooth(clamp(k * 1.12)); // ちゅうがえり
      m.pivot = [0.95, 0];
      m.up += 0.6 * p * hump(k);
      m.turn("ago", 0.35 * hold(k));
    },
    playLen: 0.95,
    play(m, k) {
      m.spin += TAU * smooth(k); // くるり
      m.up += 0.22 * hump(k);
      m.turn("ago", 0.3 * hump(k * 2) + 0.3 * hump(k * 2 - 1));
    },
  },
  "nakama-5": {
    size: 1.1, // きつね
    neck: 1,
    walk: toko,
    rest(m) {
      m.both("mimi", 0.4 * m.lag - 0.3 * m.w);
      wag(m, ["o1", "o2", "o3", "o4"], 0.12 + 0.14 * m.hot + 0.04 * m.w, 1, 0.6);
    },
    joyLen: 1.15,
    joy(m, k, p) {
      const q = (k - 0.14) / 0.5; // ねらって、とびつく
      const j = hump(q);
      m.sq -= 0.16 * hump(k / 0.16);
      m.up += 0.95 * p * j + 0.35 * hump((k - 0.68) / 0.32);
      m.lean -= j > 0 ? 0.38 * cos(q * PI) * hold(q, 0.2) : 0;
      m.both("mae", -0.95 * j);
      m.both("ushiro", 0.95 * j);
    },
    playLen: 1.9,
    play(m, k) {
      m.turn("atama", 0, 0, 0.34 * m.hand * hold(k, 0.16)); // くびを かしげて、しっぽを ふる
      m.hot = max(m.hot, 0.8 * hold(k));
    },
  },
  "nakama-6": {
    size: 1.12, // やぎ
    neck: 0.9,
    walk: toko,
    rest(m) {
      m.both("mimi", 0, 0, -0.9 * m.lag + 0.05 * sin(m.t * 1.9) - 0.16 * m.w);
      m.turn("hige", 0.5 * m.lag + 0.05 * sin(m.t * 2.1) + 0.2 * m.w, 0, 0.5 * m.side);
      m.turn("o", 0, 0, (0.06 + 0.5 * m.hot) * sin(m.t * 19));
    },
    joyLen: 1.3,
    joy(m, k, p) {
      const e = hold(k, 0.22); // うしろ足で 立って、前足を ぱたぱた
      rear(m, 0.62 * e);
      m.up += 0.3 * p * abs(sin(k * TAU)) * e;
      m.turn("maeR", e * (-0.75 + 0.4 * sin(m.t * 21)));
      m.turn("maeL", e * (-0.75 - 0.4 * sin(m.t * 21)));
      m.turn("atama", 0.35 * e);
      m.ring = 0.8 * e * sin(m.t * 17);
    },
    playLen: 1.1,
    play(m, k) {
      const s = hump(k) * sin(m.t * 25); // 頭を ぶるぶる。すずが なる
      m.turn("atama", 0.12 * hump(k), 0.12 * s, 0.26 * s);
      m.both("mimi", 0, 0, -0.5 * abs(s));
      m.ring = 0.7 * s;
    },
  },
  "nakama-7": {
    size: 1.02, // ふくろう
    neck: 1.3,
    walk: yochi,
    rest(m) {
      m.both("mimi", 0.3 * m.lag, 0, 0.03 * sin(m.t * 1.6));
      m.turn("haneL", 0, 0, -0.04 - 0.03 * sin(m.t * 2) - 0.18 * m.w);
      m.turn("haneR", 0, 0, 0.04 * sin(m.t * 1.4));
      m.turn("o", 0.08 * sin(m.t * 2) + 0.3 * m.lag);
    },
    joyLen: 1.2,
    joy(m, k, p) {
      const e = hold(k, 0.16); // ランタンを かかげて、もう かたほうの 羽を ふる
      m.up += 0.42 * p * abs(sin(k * TAU));
      m.turn("haneR", -0.15 * e, 0, 0.5 * e);
      m.turn("haneL", 0, 0, -e * (1.05 + 0.4 * sin(m.t * 27)));
      m.turn("atama", -0.12 * e, 0, 0.12 * m.hand * e);
    },
    playLen: 2.9,
    play(m, k) {
      m.turn("atama", 0, 1.5 * m.hand * hold(k, 0.2), 0.24 * m.hand * hump(k * 2 - 0.5)); // 頭だけ くるりと まわして、よこを 見る
    },
  },
  "nakama-8": {
    size: 1.2, // 竜の 子
    neck: 1,
    walk: toko,
    rest(m) {
      const fast = max(m.w * 0.6, 0) * sin(m.t * 20);
      m.both("mimi", 0.3 * m.lag, 0, -0.35 * m.lag + 0.03 * sin(m.t * 1.5));
      m.both("hane", 0, 0, 0.07 * sin(m.t * 1.6) + 0.3 * fast - 0.25 * m.lag);
      m.both("saki", 0, 0, 0.06 * sin(m.t * 1.6 - 0.9) + 0.2 * fast - 0.2 * m.lag);
      wag(m, ["o1", "o2", "o3"], 0.13 + 0.12 * m.hot, 0.6, 0.8);
    },
    joyLen: 1.35,
    joy(m, k, p) {
      const e = hold(k, 0.2); // 羽ばたいて、ちょっとだけ とぶ
      const s = sin(m.t * 23);
      rear(m, 0.4 * e);
      m.up += 0.75 * p * hump(k) - 0.04 * e * s;
      m.both("hane", 0, 0, e * (0.25 + 0.7 * s));
      m.both("saki", 0, 0, 0.45 * e * sin(m.t * 23 - 1));
      m.both("mae", -0.5 * e);
      m.turn("kubi", -0.12 * e);
      m.turn("atama", 0.3 * e);
    },
    playLen: 2,
    play(m, k) {
      const e = hold(k, 0.3); // のびを して、羽を 広げる
      const s = k > 0.55 ? 0.12 * hump((k - 0.55) / 0.45) * sin(m.t * 40) : 0;
      m.both("hane", 0, 0.25 * e, 0.42 * e + s);
      m.both("saki", 0, 0, 0.22 * e + s);
      m.turn("kubi", -0.28 * e);
      m.turn("atama", -0.1 * e);
    },
  },
};
export const nakamaSize = (name) => KINDS[name]?.size ?? 1;

// びっくり（まちがえた とき）：小さく とびのき、耳を ふせて 目を つぶる。すぐ もとに もどる
function shock(m, k) {
  const e = hold((k - 0.1) / 0.9, 0.2);
  const side = m.has("hige"); // やぎの 耳は 横むき
  m.up += 0.3 * hump(k / 0.24) - (m.has("saki") && !m.has("kubi") ? 0.3 * e : 0);
  m.back += 0.2 * e;
  m.sq -= 0.14 * e;
  m.turn("atama", 0.26 * e, 0, 0.04 * e * sin(m.t * 48));
  m.both("mimi", side ? 0 : -0.55 * e, 0, side ? -0.5 * e : 0);
  m.both("mimi2", -0.5 * e);
  m.both("hane", 0, 0, 0.3 * e);
  m.lid = k < 0.24 ? -0.18 : 0.9 * e;
}

// 首に まいた もの・持ちものの ゆれ
function after(m) {
  m.both("nuno", -0.12 * sin(m.t * 3.1) - 0.45 * m.w + 0.5 * m.lag, 0, 0.1 * sin(m.t * 2.3) + 0.5 * m.side);
  if (m.has("suzu")) m.turn("suzu", m.sway("suzuX", 110, 4, -m.vy * 0.12 + 0.35 * m.w * sin(m.ph) + 0.6 * m.ring), 0, m.sway("suzuZ", 110, 4, m.side + 0.3 * m.w * cos(m.ph) + m.ring));
  if (m.has("rantan")) {
    const arm = m.now("haneR"); // うでが かたむいても、ランタンは まっすぐ 下がる
    m.turn("rantan", m.sway("rantanX", 46, 2.4, -m.vy * 0.06 + 0.05 * sin(m.t * 1.7)) - arm.x, 0, m.sway("rantanZ", 46, 2.4, m.side + 0.06 * sin(m.t * 1.3) + 0.3 * m.w * sin(m.ph)) - arm.z);
  }
}
for (const kind of Object.values(KINDS)) Object.assign(kind, { shock, shockLen: 0.95, after, air: kind.walk === pata });

// actor … world3d.js の makeActor が 返した もの。ほねが なければ（平らな 絵なら）null
export const liven = (actor, rnd) => puppet(actor, KINDS[actor?.name], rnd);
