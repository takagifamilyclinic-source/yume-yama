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

test("衣装はLv5ごと", () => {
  assert.deepEqual(costumesUnlocked(14), []);
  assert.deepEqual(costumesUnlocked(15), ["c15"]);
  assert.deepEqual(costumesUnlocked(31), ["c15", "c30"]);
  assert.deepEqual(costumesUnlocked(999), ["c15", "c30", "c45"]);
});
