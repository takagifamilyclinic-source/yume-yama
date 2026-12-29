// ほねの 入った キャラ（なかま・てき・ぬし・主人公）を 動かす おおもと。
// けしき（たたかい・地図・いしょう・ずかん）は 立つ 場所と 向きだけを 決め、
// 息・まばたき・見る 先・しぐさ・いきおいの あとから ゆれる ものは ここで 作る。
// 1ぴきずつの 動きは 表に 書く：nakama3d.js（なかま）・foe3d.js（てき・ぬし）・hero3d.js（主人公）
const { sin, cos, abs, min, max, exp, PI } = Math;
export const TAU = PI * 2;
export const clamp = (x, lo = 0, hi = 1) => min(hi, max(lo, x));
export const smooth = (k) => k * k * (3 - 2 * k);
export const hump = (k) => (k > 0 && k < 1 ? sin(k * PI) : 0); // 0→1→0
export const hold = (k, a = 0.2) => (k > 0 && k < 1 ? smooth(min(1, min(k, 1 - k) / a)) : 0); // すっと 入って、しばらく そのまま
export const ramp = (x, a, b) => smooth(clamp((x - a) / (b - a))); // a から b までに 0→1
export const wrap = (a) => a - TAU * Math.round(a / TAU);
export const mix = (a, b, k) => a + (b - a) * k;

// ゆれて のこる もの（耳・すず・かみの毛）。ねらいの 所へ、行きすぎながら 近づく
export function spring(hard, brake) {
  let x = 0;
  let v = 0;
  return (dt, to) => {
    v += (hard * (to - x) - brake * v) * dt;
    x += v * dt;
    return x;
  };
}

/* 動きの 表（kind）に 書く もの
     neck …… 頭が 回る はんい、air …… いつも 空中に いる
     rest(m) …… いつも する こと、walk(m) …… 歩き方（m.w … 0 止まって いる〜1 歩いて いる、m.ph … 足の はこび）
     after(m) … とんだ いきおい（m.vy・m.lag・m.side）が 決まった あとに ゆれる もの
     joy・play・shock・… と joyLen・playLen・… …… しぐさ (m, k, p) と その 長さ。k は 0〜1、p は 強さ
     plays・joys … 同じ しぐさが いくつも ある とき [[長さ, しぐさ], …]。つづけて 同じ ものは 出ない
     base・solve(m) …… 手や 足の「行き先」で 動かす とき（主人公）。base の 数を m.aim に うつし、しぐさが 書きかえ、solve が ほねに する */
export function puppet(actor, kind, rnd = Math.random) {
  if (!kind || !actor?.bones) return null;
  const { bones } = actor;
  const rest = [...bones.values()].map((b) => [b, b.position.x, b.position.y, b.position.z]);
  for (const b of bones.values()) b.rotation.order = "YXZ";
  const hip = bones.get("ushiroR")?.position;
  const lag = spring(130, 13);
  const side = spring(70, 9);
  const sways = new Map();
  const m = {
    kind,
    hip: hip ? [hip.y, hip.z] : [0, 0],
    has: (name) => bones.has(name),
    at: (name) => rest.find(([b]) => b === bones.get(name))?.slice(1),
    turn(name, x = 0, y = 0, z = 0) {
      const r = bones.get(name)?.rotation;
      if (r) r.set(r.x + x, r.y + y, r.z + z);
    },
    // 左右 いっしょに（L は 鏡の むき）
    both(name, x = 0, y = 0, z = 0) {
      m.turn(`${name}R`, x, y, z);
      m.turn(`${name}L`, x, -y, -z);
    },
    move(name, x, y, z) {
      const p = bones.get(name)?.position;
      if (p) p.set(p.x + x, p.y + y, p.z + z);
    },
    size(name, x, y = x, z = x) {
      const s = bones.get(name)?.scale;
      if (s) s.set(s.x * x, s.y * y, s.z * z);
    },
    set(name, x, y, z) {
      bones.get(name)?.rotation.set(x, y, z);
    },
    now: (name) => bones.get(name).rotation,
    // 名前ごとの ばね。いまの ゆれを 返す
    sway(name, hard, brake, to) {
      if (!sways.has(name)) sways.set(name, spring(hard, brake));
      return sways.get(name)(m.dt, to);
    },
    t: rnd() * 20,
    ph: 0,
    w: 0,
    hot: 0, // うれしさ（しっぽを ふる 早さ）
    flap: 0,
    wave: 0,
    hand: 1, // しぐさの むき
    vy: 0, // 上下の いきおい
    lag: 0, // 上下の いきおいの あとから ゆれる 分
    side: 0, // 向きを かえた あとから ゆれる 分
    shine: 0, // 光る 強さ
    ring: 0, // しぐさが ゆらす 分（すず・ゼリー）
    aim: {},
  };
  let act = null; // {what, run, at, len, p, twirl}
  const shown = rest.map(() => [0, 0, 0, 0, 0, 0, 1, 1, 1]); // いま 見えて いる 姿（場所・向き・大きさ）
  let from = null; // しぐさが かわる 前の 姿。なめらかに つなぐ
  let blend = 1;
  let wait = 2 + rnd() * 3; // つぎの しぐさまで
  let turnOf = Math.floor(rnd() * 97); // plays の ばん
  let blink = 1 + rnd() * 2;
  let shut = 0;
  let flick = null; // 耳を ぴくっと
  let earWait = 1 + rnd() * 3;
  let gaze = 0;
  let seen = "main";
  let headY = 0;
  let headX = 0;
  let upWas = 0;
  let liftWas = 0;
  let land = 0;
  let yawWas = null;
  let rounds = 0;
  const watch = (who, sec) => ((seen = who), (gaze = sec));
  const copy = (aim) => Object.fromEntries(Object.entries(aim).map(([k, v]) => [k, [...v]]));
  function keep() {
    if (!m.dt) return;
    from = { bones: shown.map((v) => [...v]), aim: copy(m.aim) };
    blend = 0;
  }
  function start(what, p = 1) {
    let run = kind[what];
    let len = kind[`${what}Len`];
    const many = kind[`${what}s`];
    if (many) {
      turnOf += 1 + Math.floor(rnd() * (many.length - 1)); // おなじ しぐさを つづけない
      [len, run] = many[turnOf % many.length];
    }
    if (!run) return;
    keep();
    act = { what, run, at: m.t, len, p, twirl: false };
  }

  // speed … 進む 早さ、eyes … 見る 先 {main, me（あそんで いる 人）, hero}（からだから 見た 左右・上下の 角度）、cheer … ずっと よろこぶ
  // lift … けしきが もち上げて いる 高さ（モデルの 大きさで。かみの毛や マントが ふわっと なる）
  function step(dt, { speed = 0, eyes = {}, cheer = false, calm = false, lift = 0 } = {}) {
    if (!(dt > 0)) return;
    m.dt = dt;
    m.t += dt;
    for (const [b, x, y, z] of rest) {
      b.position.set(x, y, z);
      b.rotation.set(0, 0, 0);
      b.scale.set(1, 1, 1);
    }
    Object.assign(m, { up: 0, lean: 0, spin: 0, roll: 0, back: 0, sq: 0, lid: 0, brow: 0, shine: 0, pivot: [0, 0] });
    if (kind.base) m.aim = copy(kind.base);
    const ease = (r) => 1 - exp(-r * dt);
    m.w += ((speed > 0.15 && !calm ? 1 : 0) - m.w) * ease(14);
    m.ph += (7 + 1.1 * min(speed, 9)) * dt;
    m.hot *= exp(-0.9 * dt);
    m.wave += dt * (2.6 + 9 * m.hot + 5 * m.w);

    // ---- しぐさ
    if (calm) act = null;
    if (act && m.t - act.at >= act.len) {
      wait = act.what === "play" ? 4 + rnd() * 5 : 2.5 + rnd() * 3;
      if (act.what === "shock") watch("hero", 1.6);
      act = null;
    }
    if (!act && cheer && !calm) {
      start("joy");
      rounds += 1;
      act.twirl = rounds % 3 === 0 && !kind.air;
      m.hot = 1;
      watch("me", act.len);
    } else if (!act && !calm && m.w < 0.1 && (wait -= dt) < 0) {
      start("play");
      m.hand = rnd() < 0.5 ? -1 : 1;
    }

    kind.walk?.(m);
    kind.rest(m);
    m.ring = 0; // ひとつ 前の コマの しぐさが 鳴らした 分は、rest が うけとった
    if (act) {
      const k = clamp((m.t - act.at) / act.len);
      act.run(m, k, act.p);
      if (act.twirl) m.spin += TAU * smooth(k);
    }

    // ---- 見る 先
    if ((gaze -= dt) < 0) {
      const r = rnd();
      watch(r < 0.5 ? "main" : r < 0.82 ? "me" : "hero", 1.1 + rnd() * 2.6);
    }
    const [ey, ex] = (m.w > 0.3 ? null : eyes[seen]) ?? eyes.main ?? [0, 0];
    headY += (clamp(ey, -kind.neck, kind.neck) - headY) * ease(6);
    headX += (clamp(ex, -0.5, 0.5) - headX) * ease(6);
    const tilt = 0.02 * sin(m.t * 1.1);
    if (m.has("atama")) {
      const share = m.has("kubi") ? 0.45 : 0;
      m.turn("karada", 0, 0.14 * headY);
      m.turn("kubi", headX * share, headY * share * 0.86);
      m.turn("atama", headX * (1 - share) + tilt, headY * (1 - share) * 0.86, -0.1 * headY + 0.02 * sin(m.t * 0.8));
    } else m.turn("karada", 0.4 * headX + tilt, headY); // 頭と 体が 1つの ものは、体ごと むく

    // ---- 息・まばたき・まゆ・耳
    const breath = sin(m.t * 2.4);
    m.size("karada", 1 + 0.012 * breath, 1 + 0.016 * breath, 1 + 0.012 * breath);
    if ((blink -= dt) < 0) {
      shut = 0.17;
      blink = rnd() < 0.2 ? 0.26 : 1.8 + rnd() * 3.4;
    }
    shut = max(0, shut - dt);
    const lid = max(m.lid, shut > 0 ? sin((shut / 0.17) * PI) : m.lid);
    for (const e of ["meR", "meL"]) m.size(e, 1, max(0.09, 1 - lid), 1);
    if (m.has("mayuR")) {
      // brow … ＋で きりっと、−で こまった まゆ
      m.both("mayu", 0, 0, 0.3 * m.brow);
      const y = (kind.browY ?? 0.03) * (m.brow < 0 ? -m.brow : -0.5 * m.brow) - 0.35 * (kind.browY ?? 0.03) * max(0, lid);
      m.move("mayuR", 0, y, 0);
      m.move("mayuL", 0, y, 0);
    }
    if ((earWait -= dt) < 0) {
      flick = { at: m.t, who: rnd() < 0.5 ? "R" : "L" };
      earWait = 1.6 + rnd() * 4;
    }
    if (flick && !calm) {
      const k = (m.t - flick.at) / 0.26;
      const s = flick.who === "R" ? 1 : -1;
      if (k >= 1) flick = null;
      else m.turn(`mimi${flick.who}`, -0.16 * hump(k), 0, s * 0.2 * sin(k * TAU));
    }

    // ---- いきおいの あとから ゆれる もの
    const own = clamp((m.up - upWas) / dt, -7, 7);
    if (upWas > 0.04 && m.up <= 0.02 && !kind.air) land = min(1, 0.4 + abs(own) * 0.12);
    upWas = m.up;
    m.vy = clamp(own + (lift - liftWas) / dt, -7, 7);
    liftWas = lift;
    land *= exp(-9 * dt);
    const yaw = actor.root.rotation.y + m.spin;
    const rate = yawWas === null ? 0 : clamp(wrap(yaw - yawWas) / dt, -8, 8);
    yawWas = yaw;
    m.lag = lag(dt, m.vy * 0.11);
    m.side = side(dt, -rate * 0.06);
    m.sq += min(0.1, abs(own) * 0.016) - 0.15 * land;
    kind.after?.(m);

    // ---- 足もとの ほね：とぶ・かたむく・回る
    const root = bones.get("ne");
    const [c, s, [py, pz]] = [cos(m.lean), sin(m.lean), m.pivot];
    const y = py - (py * c - pz * s);
    const z = pz - (py * s + pz * c) - m.back;
    root.rotation.set(m.lean, m.spin, m.roll);
    root.position.set(root.position.x + z * sin(m.spin), root.position.y + m.up + y, root.position.z + z * cos(m.spin));
    root.scale.set(1 - m.sq * 0.5, 1 + m.sq, 1 - m.sq * 0.5);

    // ---- 前の しぐさの 姿から、なめらかに つなぐ
    if (from) {
      blend = min(1, blend + dt / 0.12);
      const e = 1 - smooth(blend);
      const near = (now, was) => now + wrap(was - now) * e;
      rest.forEach(([b], i) => {
        const w = from.bones[i];
        b.position.set(mix(b.position.x, w[0], e), mix(b.position.y, w[1], e), mix(b.position.z, w[2], e));
        b.rotation.set(near(b.rotation.x, w[3]), near(b.rotation.y, w[4]), near(b.rotation.z, w[5]));
        b.scale.set(mix(b.scale.x, w[6], e), mix(b.scale.y, w[7], e), mix(b.scale.z, w[8], e));
      });
      for (const [name, was] of Object.entries(from.aim)) m.aim[name] = m.aim[name].map((x, i) => mix(x, was[i], e));
      if (blend >= 1) from = null;
    }
    rest.forEach(([b], i) => {
      const w = shown[i];
      [w[0], w[1], w[2]] = [b.position.x, b.position.y, b.position.z];
      [w[3], w[4], w[5]] = [b.rotation.x, b.rotation.y, b.rotation.z];
      [w[6], w[7], w[8]] = [b.scale.x, b.scale.y, b.scale.z];
    });
    kind.solve?.(m);
    if (kind.lit) for (const q of actor.mats ?? []) q.emissiveIntensity = actor.glow + m.shine;
  }

  return {
    step,
    // うれしい！（power … かいしんの ときは 大きく とぶ）
    joy(power = 1) {
      start("joy", power);
      m.hot = 1;
      watch("me", act.len + 0.8);
    },
    shock: () => start("shock"),
    play: () => start("play"),
    // たたかいの しぐさ（表に ある ものだけ）
    act: (what, power) => start(what, power),
    // いまの しぐさ（ためす ため）
    get now() {
      return act?.what ?? (m.w > 0.3 ? "walk" : "idle");
    },
    // 光る 分（けしきが 材料の 明るさを 決める とき、足す）
    get shine() {
      return kind.lit ? m.shine : 0;
    },
  };
}
