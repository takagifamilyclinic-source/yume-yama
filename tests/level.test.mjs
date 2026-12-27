import { test } from "node:test";
import assert from "node:assert/strict";
import { levelOf, costumesUnlocked } from "../js/level.js";
import { UNITS } from "../js/units.js";

const mastered = { tries: [], ext: [], mastered: true };
const bronze = {
  tries: [{ d: "2026-12-01", c: 7, n: 10 }],
  ext: [],
  mastered: false,
};
const recs = (pred, rec = mastered) =>
  Object.fromEntries(UNITS.filter(pred).map((u) => [u.id, rec]));

test("何もなければ0", () => {
  const l = levelOf({});
  assert.equal(l.level, 0);
  assert.deepEqual(l.bySubject, { math: 0, kanji: 0, rika: 0, shakai: 0 });
});

test("1年の解ける単元が全部masteredでLv10", () =>
  assert.equal(levelOf(recs((u) => u.grade === 1 && u.available)).level, 10));

test("1・2年が全部masteredでLv20、1〜6年でLv60", () => {
  assert.equal(levelOf(recs((u) => u.grade <= 2 && u.available)).level, 20);
  assert.equal(levelOf(recs((u) => u.available)).level, 60);
});

test("じゅんびちゅうの単元に記録があっても数えない", () => {
  const all = recs((u) => u.grade === 1);
  assert.equal(levelOf(all).level, 10);
});

test("全部銅なら1学年ぶんは4", () =>
  assert.equal(
    levelOf(recs((u) => u.grade === 1 && u.available, bronze)).level,
    4,
  ));

test("bySubjectは教科ごとに数える", () => {
  const l = levelOf(recs((u) => u.subject === "kanji" && u.grade === 1));
  assert.equal(l.bySubject.kanji, 10);
  assert.equal(l.bySubject.math, 0);
});

test("floorより下がらない", () => assert.equal(levelOf({}, 12).level, 12));

test("単元が増えてrawが下がってもfloorで保つ", () => {
  const a = [{ id: "a", subject: "math", grade: 1, available: true }];
  const b = [...a, { id: "b", subject: "math", grade: 1, available: true }];
  const r = { a: mastered };
  assert.equal(levelOf(r, 0, a).level, 10);
  assert.equal(levelOf(r, 0, b).raw, 5);
  assert.equal(levelOf(r, 10, b).level, 10);
});

test("足した単元（added）：手つかずでも今までの数え方より下がらず、できた分だけ必ず進む", () => {
  const old = (u) => u.available && !u.added;
  const before = (recs) => {
    // 足す前の数え方（学年ごとの平均 × 10）
    const by = {};
    for (const u of UNITS.filter((x) => old(x) && ["math", "kanji"].includes(x.subject))) {
      const g = (by[u.grade] ??= [0, 0]);
      g[0] += recs[u.id] ? (recs[u.id].mastered ? 1 : 0.4) : 0;
      g[1] += 1;
    }
    return Math.floor(Object.values(by).reduce((s, [a, n]) => s + (a / n) * 10, 0) + 1e-9);
  };
  const cases = [
    recs((u) => old(u) && u.grade <= 2),
    recs((u) => old(u) && u.grade <= 3, bronze),
    recs((u) => old(u) && u.order % 3 === 0),
    recs(old),
  ];
  for (const r of cases) assert.equal(levelOf(r).level, before(r));
  // 新しい単元だけを1つずつ進めても、下がることは無い
  let r = recs((u) => old(u) && u.grade <= 3, bronze);
  let prev = levelOf(r).bySubject.math;
  for (const u of UNITS.filter((x) => x.added)) {
    r = { ...r, [u.id]: mastered };
    const now = levelOf(r).bySubject.math;
    assert.ok(now >= prev, u.id);
    prev = now;
  }
  assert.ok(prev > levelOf(recs((u) => old(u) && u.grade <= 3, bronze)).bySubject.math);
  assert.equal(levelOf(recs((u) => u.available)).level, 60);
});

test("どの教科も、単元が ふえた だけでは ホームの棒が 下がらない", () => {
  const old = (u) => u.available && !u.added;
  for (const [make, top] of [[mastered, 10], [bronze, 4]])
    for (const grade of [3, 4]) {
      const r = levelOf(Object.fromEntries(UNITS.filter((u) => old(u) && u.grade === grade).map((u) => [u.id, make]))).bySubject;
      for (const s of ["math", "kanji", "rika", "shakai"]) assert.equal(r[s], top, `${grade}年 ${s}`);
    }
  assert.ok(UNITS.filter((u) => u.id.startsWith("shakai-g4-chizu")).every((u) => u.added));
});

test("衣装はLv5ごと", () => {
  assert.deepEqual(costumesUnlocked(14), []);
  assert.deepEqual(costumesUnlocked(15), ["c15"]);
  assert.deepEqual(costumesUnlocked(31), ["c15", "c30"]);
  assert.deepEqual(costumesUnlocked(999), ["c15", "c30", "c45"]);
});
