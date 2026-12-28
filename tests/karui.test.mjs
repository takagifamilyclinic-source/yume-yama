// 軽く 動かす しくみ：コマの 間かくを 見る ところ（pace.js）と、山の むこうを 見わける ところ（trail.js の behind）、うつる 分だけ 描く ところ（crowd3d.js）
import { test } from "node:test";
import assert from "node:assert/strict";
import { freshPace, makePace } from "../js/ui/pace.js";
import { makeTrail, TRAIL } from "../js/trail.js";
import * as T from "../js/vendor/three-lite.js";
import { LOOKS, fuse, makeCrowd, roundBall } from "../js/ui/crowd3d.js";
import { makeDraw } from "../js/ui/world3d.js";

// 端末の まね：draw … いまの 設定で 1コマに かかる 時間、screen … 画面が つぎに かわるまで（60回の 画面は 16.7）
function play(gfx, { draw, screen = 1000 / 60, sec = 20, busy = () => true, warm = 0 }) {
  const pace = makePace(gfx);
  const log = [];
  let ms = 1000;
  let last = ms;
  let drawn = 0;
  const end = ms + sec * 1000;
  let cost = 0;
  while (ms < end) {
    ms += Math.max(screen, Math.ceil(cost / screen - 1e-6) * screen);
    cost = 0;
    const gap = ms - last;
    if (pace.skip(ms, gap, busy(ms))) continue;
    last = ms;
    drawn += 1;
    cost = drawn < warm ? 60 : draw(gfx);
    if (pace.drew(gap, busy(ms))) log.push(`${gfx.ratio}/${gfx.shade ? "影" : "なし"}`);
  }
  return { log, fps: drawn / sec };
}

test("速い 端末：何も かえず、いつも 1秒 60回", () => {
  const g = freshPace(1.5);
  const a = play(g, { draw: () => 6, busy: () => false });
  assert.deepEqual(a.log, []);
  assert.ok(a.fps > 58, `${a.fps}`);
  assert.equal(g.tired, false);
});

test("開いた すぐ あとだけ おそい 時は、軽くしない", () => {
  const g = freshPace(1.5);
  assert.deepEqual(play(g, { draw: () => 6, warm: 40 }).log, []);
  assert.equal(g.ratio, 1.5);
});

test("絵が 重くて おそい 端末：細かさを 下げて 速く なったら、そのまま", () => {
  const g = freshPace(1.5);
  const a = play(g, { draw: (x) => (x.ratio > 1 ? 24 : 12) });
  assert.deepEqual(a.log, ["1/影"]);
  assert.equal(g.tired, false);
});

test("それでも とても おそい 端末：影も なくす", () => {
  const g = freshPace(1.5);
  const a = play(g, { draw: (x) => (x.ratio > 1 ? 80 : 60) - (x.shade ? 0 : 35), sec: 30 });
  assert.deepEqual(a.log, ["1/影", "1/なし"]);
});

test("省電力（画面が 1秒 30回）：ぼやけさせず、影も けさない", () => {
  const g = freshPace(1.5);
  const a = play(g, { draw: () => 6, screen: 1000 / 30, sec: 40 });
  assert.deepEqual(a.log, []);
  assert.deepEqual([g.ratio, g.shade, g.trial], [1.5, true, 0]);
  assert.ok(a.fps > 28, `${a.fps}`);
});

test("軽くしても 速く ならない 端末：もとに もどす", () => {
  const g = freshPace(1.5);
  play(g, { draw: () => 45, sec: 40 });
  assert.deepEqual([g.ratio, g.shade], [1.5, true]);
});

test("追いつかない 端末は、待って いる 間 30回に そろえる", () => {
  const g = freshPace(1);
  g.shade = false; // もう 軽く できる ことが ない
  const a = play(g, { draw: () => 24, busy: (ms) => ms < 6000, sec: 20 });
  assert.equal(g.tired, true);
  assert.ok(a.fps < 32, `${a.fps}`);
});

test("ボタンを おした すぐ あとは、3コマまで 絵を 休む（動いて いる 時は 休まない）", () => {
  for (const [busy, most] of [[false, 3], [true, 0]]) {
    const g = freshPace(1.5);
    const pace = makePace(g);
    g.touched = 1000;
    let rested = 0;
    for (let i = 1; i < 20; i += 1) if (pace.skip(1000 + (i * 1000) / 60 - 5, 16.7, busy)) rested += 1;
    assert.ok(busy ? rested === 0 : rested > 0 && rested <= most, `${rested}`);
  }
});

test("つづけて 何回 おしても、休んだ 分を「おそい」と 数えない", () => {
  const g = freshPace(1.5);
  const a = play(g, { draw: () => 6, busy: (ms) => ((g.touched = Math.floor(ms / 150) * 150), false), sec: 40 });
  assert.deepEqual([a.log, g.ratio, g.shade, g.tired], [[], 1.5, true, false]);
});

test("120回の 画面でも 60回まで", () => {
  const a = play(freshPace(1.5), { draw: () => 4, screen: 1000 / 120 });
  assert.ok(a.fps > 55 && a.fps < 62, `${a.fps}`);
});

test("ためして いる 途中で 画面が かわったら、もとに もどして やりなおす", () => {
  const g = freshPace(1.5);
  Object.assign(g, { ratio: 1, trial: 33 });
  makePace(g);
  assert.deepEqual([g.ratio, g.trial], [1.5, 0]);
});

// ---- 山の むこう ----
const TAU = Math.PI * 2;
// 山の ほんとうの 高さの ひかえめな 見つもり（道の「たな」と、つぎの 1周までの「かべ」。map3d.js の 形と 同じ 式）
const mix = (a, b, k) => a + (b - a) * k;
const smooth = (k) => k * k * (3 - 2 * k);
function ground(trail, x, z) {
  const r = Math.hypot(x, z);
  const { LIP, INNER, SUMMIT } = TRAIL;
  const { end, top } = trail;
  const part = (a) => smooth(Math.min(1, Math.max(0, (a - end) / TAU))); // 道の おわりから てっぺんへ
  const along = (a, out) => mix(trail.radius(Math.min(a, end)) + out, SUMMIT, part(a));
  const high = (a) => mix(trail.height(Math.min(a, end)), top, part(a));
  const first = (((Math.atan2(x, z) / TAU) % 1) + 1) % 1;
  let y = -99;
  for (let a = first * TAU; a <= end + TAU; a += TAU) {
    if (along(a, LIP) - 0.2 >= r) y = Math.max(y, high(a) - 0.65);
    const foot = along(a, -INNER);
    const head = along(a + TAU, LIP) - 0.18;
    const v = Math.min(1, (foot - r - 0.55) / Math.max(0.01, foot - head)); // 0.55 … 岩の でこぼこの 分
    if (v > 0) y = Math.max(y, mix(high(a), high(a + TAU) - 0.62, v ** (4 / 3)) - 0.1);
  }
  return y;
}
test("「山の むこう」と 言った 玉は、どこも 見えない", () => {
  const trail = makeTrail(75);
  let s = 5;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  let hid = 0;
  for (let i = 0; i < 4000; i++) {
    const a = rnd() * TAU;
    const far = trail.base + 6 + rnd() * 16;
    const eye = { x: far * Math.sin(a), y: 1 + rnd() * (trail.top + 6), z: far * Math.cos(a) };
    const b = rnd() * TAU;
    const at = rnd() * (trail.base + 13);
    const ball = { x: at * Math.sin(b), y: rnd() * trail.top, z: at * Math.cos(b), r: 0.5 + rnd() * 3 };
    if (!trail.behind(eye, ball)) continue;
    hid += 1;
    for (let k = 0; k < 12; k++) {
      const u = rnd() * 2 - 1;
      const w = rnd() * TAU;
      const q = Math.sqrt(1 - u * u);
      const p = [ball.x + ball.r * q * Math.cos(w), ball.y + ball.r * u, ball.z + ball.r * q * Math.sin(w)];
      let blocked = false;
      for (let j = 1; j < 400 && !blocked; j++) {
        const m = j / 400;
        blocked = eye.y + (p[1] - eye.y) * m < ground(trail, eye.x + (p[0] - eye.x) * m, eye.z + (p[2] - eye.z) * m);
      }
      assert.ok(blocked, JSON.stringify({ eye, ball, p }));
    }
  }
  assert.ok(hid > 400, `かくれた 数 ${hid}`);
});

test("山の こちらがわは「むこう」と 言わない・まうしろは 言う", () => {
  const trail = makeTrail(75);
  for (const stop of trail.stops) {
    const q = trail.point(stop, 0, 0.5);
    const e = trail.point(stop, 17, 3);
    assert.equal(trail.behind(e, { ...q, r: 1.5 }), false);
  }
  const low = trail.stops[8];
  const back = trail.point(low, 0, 0.5);
  const eye = trail.point(low + Math.PI, 17, 3);
  assert.equal(trail.behind({ x: eye.x, y: back.y + 3, z: eye.z }, { ...back, r: 1.5 }), true);
});

// ---- うつる 分だけ 描く ----
function field(covers = null, fov = 40) {
  let s = 3;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const list = Array.from({ length: 3000 }, () => ({ x: (rnd() - 0.5) * 80, y: rnd() * 3, z: (rnd() - 0.5) * 80, s: 0.1 + rnd() * 0.3, c: "#ff8800" }));
  const scene = new T.Scene();
  const crowd = makeCrowd(scene, (p) => `${Math.floor(p.x / 5)},${Math.floor(p.z / 5)}`);
  crowd.add(LOOKS.pebble(), new T.MeshStandardMaterial(), list);
  const lamp = new T.DirectionalLight();
  lamp.position.set(5, 9, 5);
  const cam = new T.PerspectiveCamera(fov, 390 / 664, 0.1, 200);
  const screen = { w: 390, h: 664, covers };
  const see = (x, y, z, yaw) => {
    cam.position.set(x, y, z);
    cam.lookAt(x + Math.sin(yaw) * 10, 0, z + Math.cos(yaw) * 10);
    cam.updateMatrixWorld();
    cam.updateProjectionMatrix();
    crowd.look(cam, lamp, screen);
    const drawn = new Map();
    for (const m of crowd.sets[0].meshes)
      for (let i = 0; i < (m.visible ? m.count : 0); i++) {
        const a = m.instanceMatrix.array;
        const key = [12, 13, 14].map((k) => a[i * 16 + k].toFixed(3)).join();
        drawn.set(key, (drawn.get(key) ?? 0) + 1);
      }
    const v = new T.Vector3();
    const spots = list.map((p) => {
      v.set(p.x, p.y, p.z);
      const front = v.clone().sub(cam.position).dot(cam.getWorldDirection(new T.Vector3())) > 0.2;
      v.project(cam);
      const f = Math.fround;
      return { on: front && Math.abs(v.x) < 1 && Math.abs(v.y) < 1, px: ((v.x + 1) / 2) * 390, py: ((1 - v.y) / 2) * 664, n: drawn.get([f(p.x), f(p.y), f(p.z)].map((q) => q.toFixed(3)).join()) ?? 0 };
    });
    return { spots, count: [...drawn.values()].reduce((a, b) => a + b, 0) };
  };
  return { see, list, crowd };
}

test("画面に うつる 飾りは ぜんぶ 1回ずつ 描き、うつらない 分は はぶく", () => {
  const { see, list } = field();
  for (let i = 0; i < 24; i++) {
    const { spots, count } = see(Math.sin(i) * 20, 2 + (i % 5) * 2, Math.cos(i * 1.7) * 20, i * 0.8);
    for (const q of spots) {
      assert.ok(q.n <= 1, "2回 描いた");
      if (q.on) assert.equal(q.n, 1, "見える ものを 描いて いない");
    }
    assert.ok(count < list.length * 0.6, `${count}`);
  }
});

test("紙の 下の 飾りは はぶき、紙の 外の 飾りは 描く", () => {
  const paper = { x: 20, y: 300, w: 350, h: 340 };
  const a = field(null, 110); // ホームと 同じ くらい 広く うつる カメラ
  const b = field([paper], 110);
  let less = 0;
  for (let i = 0; i < 12; i++) {
    const args = [Math.sin(i) * 12, 25, Math.cos(i) * 12, i * 0.9];
    less += a.see(...args).count - b.see(...args).count;
    for (const q of b.see(...args).spots) {
      const under = q.px > paper.x && q.px < paper.x + paper.w && q.py > paper.y && q.py < paper.y + paper.h;
      if (q.on && !under) assert.equal(q.n, 1);
    }
  }
  assert.ok(less > 200, `${less}`);
});

test("花・玉の 形：点を まとめても、面の 数と 大きさは 同じ", () => {
  const ball = roundBall(2);
  assert.equal(ball.index.count / 3, 180);
  assert.equal(ball.attributes.position.count, 92);
  const two = fuse(ball, [{ x: 0, y: 0, z: 0, s: 1 }, { x: 5, y: 0, z: 0, sx: 2, sy: 1, sz: 1 }]);
  two.computeBoundingBox();
  assert.ok(Math.abs(two.boundingBox.min.x + 1) < 0.06 && Math.abs(two.boundingBox.max.x - 7) < 0.12);
  assert.equal(two.index.count, ball.index.count * 2);
  const { geo, rough } = LOOKS.petals();
  assert.ok(rough.index.count * 3 < geo.index.count);
});

// three.js（r170）の まね：形は「前に たしかめた コマの 数」が ちがう 時だけ 送る。数は、影を 描く 前に 1つ 進む
test("影を 描かない コマでも、ほかの 画面が 片づけた 形を 送り直す（主人公が 消えない）", () => {
  let sent = true; // 形が グラフィックに とどいて いるか
  let seen = -1;
  let broken = false;
  const info = { render: { frame: 0 } };
  const shadowMap = { needsUpdate: false };
  const check = () => {
    if (seen === info.render.frame) return;
    seen = info.render.frame;
    sent = true;
  };
  const r = {
    info,
    shadowMap,
    render() {
      check();
      info.render.frame += 1;
      if (shadowMap.needsUpdate) check();
      shadowMap.needsUpdate = false;
      if (!sent) broken = true; // 送られて いない まま 描くと、そのあと ずっと 出ない
    },
  };
  const now = performance.now;
  let ms = 1000;
  performance.now = () => ms;
  try {
    const draw = makeDraw({ r, shade: true }, { updateMatrixWorld() {} });
    const scene = { userData: {} };
    for (let i = 0; i < 40; i += 1) {
      draw(scene, { castShadow: true }, { w: 1, h: 1 });
      ms += 1000 / 60;
      sent = false; // コマの 間に、ほかの 画面が 片づけた
      seen = Math.min(seen, info.render.frame);
    }
  } finally {
    performance.now = now;
  }
  assert.equal(broken, false);
});
