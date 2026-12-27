// 立体の 山の地図：道の 形と、マスの ならび
import { test } from "node:test";
import assert from "node:assert/strict";
import { makeTrail, TRAIL } from "../js/trail.js";
import { mapNodes } from "../js/map-nodes.js";
import { unitsOf, GRADES } from "../js/units.js";
import { defaultState } from "../js/state.js";

const TAU = Math.PI * 2;
const SUBJECTS = ["math", "kanji", "rika", "shakai"];
const prof = (id = "p1") => defaultState().profiles.find((p) => p.id === id);
const counts = SUBJECTS.map((s) => mapNodes(prof(), s).nodes.length);

test("道：マスは 同じ間かくで、1つ 進むごとに かならず 上へ 登る", () => {
  for (const n of counts) {
    const t = makeTrail(n);
    assert.equal(t.stops.length, n);
    assert.ok(t.stops[0] > 0 && t.stops.at(-1) < t.end, `${n}: 道の 中に ある`);
    const gap = [];
    for (let i = 1; i < n; i++) {
      const a = t.point(t.stops[i - 1]);
      const b = t.point(t.stops[i]);
      assert.ok(t.height(t.stops[i]) > t.height(t.stops[i - 1]), `${n}: ${i} で 下がる`);
      gap.push(Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z));
    }
    const min = Math.min(...gap);
    const max = Math.max(...gap);
    assert.ok(min > 2.2 && max / min < 1.25, `${n}: 間かく ${min.toFixed(2)}〜${max.toFixed(2)}`);
    assert.ok(t.top > t.height(t.end), "てっぺんは 道の おわりより 高い");
  }
});

test("道：上の段と 下の段が 重ならない（立っている 主人公の 頭が つかえない）", () => {
  for (const n of counts) {
    const t = makeTrail(n);
    for (let a = 0; a + TAU <= t.end; a += 0.05) {
      assert.ok(t.height(a + TAU) - t.height(a) > 4.5, `${n}: ${a.toFixed(2)} の 上の段が 低い`);
      const wall = t.radius(a) - t.radius(a + TAU);
      assert.ok(wall > TRAIL.LIP + TRAIL.INNER, `${n}: ${a.toFixed(2)} の はばが せまい ${wall.toFixed(2)}`);
    }
  }
});

test("道：向きと 高さから、いま 見ている マスが 分かる", () => {
  for (const n of counts) {
    const t = makeTrail(n);
    for (const a of t.stops)
      for (const k of [-2, 0, 3])
        assert.ok(Math.abs(t.nearest(a + k * TAU, t.height(a)) - a) < 1e-6, `${n}: ${a}`);
    // 表の ひき方が 行きと 帰りで 合う
    for (let s = 0, was = -1; s <= t.length; s += t.length / 97) {
      const a = t.angleAt(s);
      assert.ok(a > was, "進むほど 角度が ふえる");
      was = a;
    }
  }
});

test("地図の マス：1年から 順に ならび、学年の おわりに かん門が 1つ", () => {
  for (const s of SUBJECTS) {
    const { nodes } = mapNodes(prof(), s);
    let i = 0;
    for (const g of GRADES) {
      const units = unitsOf(g, s);
      for (const u of units) assert.equal(nodes[i++].unit, u);
      if (units.some((u) => u.available)) {
        assert.equal(nodes[i].kind, "gate");
        assert.equal(nodes[i++].grade, g);
      }
    }
    assert.equal(i, nodes.length, s);
  }
});

test("地図の マス：主人公は 自分の学年より 上で まだ 銅でない 最初の 単元に 立つ", () => {
  const day = (n) => `2026-12-${String(n).padStart(2, "0")}`;
  const p = prof("p1");
  p.grade = 3;
  const first = unitsOf(3, "math")[0];
  let m = mapNodes(p, "math");
  assert.equal(m.nodes[m.here].unit.id, first.id);
  // 1つ目が 銅に なったら 2つ目へ
  p.units[first.id] = { tries: [{ d: day(1), c: 8, n: 10 }] };
  m = mapNodes(p, "math");
  assert.equal(m.nodes[m.here].unit.id, unitsOf(3, "math")[1].id);
  // 上が ぜんぶ おわったら、下の 学年の 空いている 所へ。ぜんぶ おわったら いちばん 上
  for (const g of [3, 4, 5, 6])
    for (const u of unitsOf(g, "math")) p.units[u.id] = { tries: [{ d: day(1), c: 8, n: 10 }] };
  m = mapNodes(p, "math");
  assert.equal(m.nodes[m.here].unit.id, unitsOf(1, "math")[0].id);
  for (const g of [1, 2])
    for (const u of unitsOf(g, "math")) p.units[u.id] = { tries: [{ d: day(1), c: 8, n: 10 }] };
  m = mapNodes(p, "math");
  assert.equal(m.here, m.nodes.length - 1);
});
