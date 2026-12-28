// 山の道（純粋）。ふもとから てっぺんまで、山の まわりを 回りながら 登る 1本の道の 形を 計算する。
// a … 回った角度（ラジアン・0 がふもと）。画面では 右へ 進むほど 大きくなる。
const TAU = Math.PI * 2;
export const TRAIL = {
  TOP: 6, // 道の おわりでの 半径
  SHRINK: 5.8, // 1周で せまくなる 分
  RISE: 5.9, // 1周で 登る 高さ
  LIP: 1.35, // 道の まん中から 外の ふちまで
  INNER: 3, // 道の まん中から 内の かべまで（木や花を おく）
  LEAD: 5, // はじめの 1つ目までの 道のり
  TAIL: 5, // さいごの あとの 道のり
  SUMMIT: 2.3, // てっぺんの 広場の 半径
  LAST: 2.4, // 道の おわりから てっぺんまでの 高さ
};

export function makeTrail(count) {
  const { TOP, SHRINK, RISE, LEAD, TAIL } = TRAIL;
  const gap = Math.min(4, Math.max(2.8, 60 / count));
  const len = (count - 1) * gap + LEAD + TAIL;
  // 道のり = π(SHRINK·n² + 2·TOP·n) となる 周の数 n
  const turns =
    (-2 * TOP + Math.sqrt(4 * TOP * TOP + (4 * SHRINK * len) / Math.PI)) /
    (2 * SHRINK);
  const end = turns * TAU;
  const base = TOP + SHRINK * turns;
  // 道の まん中の 半径と 高さ。すこし うねらせる（はじめと おわりは うねらせない）
  const calm = (a) => Math.min(1, a / 0.8, Math.max(0, end - a) / 0.8);
  const radius = (a) =>
    base - (SHRINK * a) / TAU + Math.max(0, calm(a)) * 0.32 * Math.sin(a * 5.3 + 0.6);
  const flat = 0.5; // はじめは 平らで、だんだん 登る
  const height = (a) =>
    (RISE / TAU) * (a - flat * (1 - Math.exp(-a / flat))) +
    Math.max(0, calm(a)) * 0.11 * Math.sin(a * 6.7); // 登る 分より 小さく うねらせる（下り坂に しない）

  // 道のり → 角度 の 表
  const M = Math.max(200, Math.ceil(end * 60));
  const sum = [0];
  for (let i = 1; i <= M; i++) {
    const a0 = ((i - 1) / M) * end;
    const a1 = (i / M) * end;
    const r = (radius(a0) + radius(a1)) / 2;
    sum.push(
      sum[i - 1] + Math.hypot(r * (a1 - a0), radius(a1) - radius(a0), height(a1) - height(a0)),
    );
  }
  const full = sum[M];
  function angleAt(s) {
    const d = Math.min(full, Math.max(0, s));
    let lo = 0;
    let hi = M;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (sum[m] <= d) lo = m;
      else hi = m;
    }
    const k = (d - sum[lo]) / Math.max(1e-6, sum[hi] - sum[lo]);
    return ((lo + k) / M) * end;
  }
  const point = (a, out = 0, up = 0) => {
    const r = radius(a) + out;
    return { x: r * Math.sin(a), y: height(a) + up, z: r * Math.cos(a) };
  };
  const step = (full - LEAD - TAIL) / Math.max(1, count - 1);
  const stops = Array.from({ length: count }, (_, i) => angleAt(LEAD + i * step));

  return {
    count,
    turns,
    end,
    base,
    length: full,
    step,
    radius,
    height,
    point,
    angleAt,
    stops,
    top: height(end) + TRAIL.LAST,
    // 目 eye から 見て、まん中 c・半径 c.r の 玉が まるごと 山の むこうに かくれて いるか。
    // 山は いちばん やせた 形（内の ふちを つないだ とんがり）で 数える＝見える ものを「かくれた」と 言わない
    behind(eye, c) {
      const slope = RISE / SHRINK;
      const foot = (base - TRAIL.INNER) * slope - 1;
      const roof = height(end) + TRAIL.LAST - 1;
      for (let i = 1; i < 20; i++) {
        const k = i / 20;
        const y = eye.y + (c.y - eye.y) * k;
        const fat = c.r * k; // そこでの、玉へ むかう 見通しの 太さ
        if (y + fat > roof) continue;
        const far = Math.hypot(eye.x + (c.x - eye.x) * k, eye.z + (c.z - eye.z) * k);
        if (y + far * slope + fat * 1.43 < foot) return true;
      }
      return false;
    },
    // 向き phi・高さ y に いちばん近い 道の 角度
    nearest(phi, y) {
      const first = ((phi % TAU) + TAU) % TAU;
      let best = Math.min(first, end);
      for (let a = first; a <= end + 1e-9; a += TAU)
        if (Math.abs(height(a) - y) < Math.abs(height(best) - y)) best = a;
      return best;
    },
  };
}
