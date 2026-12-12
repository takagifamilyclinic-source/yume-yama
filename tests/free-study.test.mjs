// クエスト以外の勉強でも クレーンのコイン
import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultState, rollDaily, recordFreeStudy, freeStudyResult, migrate } from "../js/state.js";
import { earnedToday, COIN } from "../js/crane-link.js";

const DAY = "2026-12-12";
const p1 = (s) => s.profiles[0];
const coins = (s, day = DAY) => earnedToday(p1(s), day);
const rec = (s, key, c = 8, n = 10, day = DAY) => recordFreeStudy(s, "p1", key, c, n, day);

test("地図の単元・関門・はじめのチェックで 1回2まい。クエストが手つかずでも もらえる", () => {
  let s = rollDaily(defaultState(), "p1", DAY);
  s = rec(s, "math-g3-div");
  assert.equal(coins(s), COIN.free);
  s = rec(s, "gate:rika-3", 9);
  s = rec(s, "check:math-2", 12, 20);
  assert.equal(coins(s), COIN.free * 3);
});

test("同じ所は1日1回・やっつけていなければ なし・次の日は また もらえる", () => {
  let s = rec(defaultState(), "math-g3-div", 7);
  assert.equal(coins(s), 2);
  assert.equal(freeStudyResult(p1(s), "math-g3-div", 10, 10, DAY), "same");
  s = rec(s, "math-g3-div", 10);
  assert.equal(coins(s), 2);
  assert.equal(freeStudyResult(p1(s), "math-g1-add", 6, 10, DAY), "low");
  s = rec(s, "math-g1-add", 6);
  assert.equal(coins(s), 2);
  s = rec(s, "math-g3-div", 10, 10, "2026-12-13");
  assert.equal(coins(s, "2026-12-13"), 2);
});

test("やっつけていない回は数えない：6問 → つぎに7問なら もらえる（関門は9問・はじめのチェックは半分）", () => {
  for (const [key, lose, win] of [["math-g3-div", 6, 7], ["gate:math-3", 8, 9], ["check:math-2", 4, 5]]) {
    let s = defaultState();
    for (let i = 0; i < 3; i += 1) s = rec(s, key, lose);
    assert.equal(coins(s), 0, key);
    s = rec(s, key, win);
    assert.equal(coins(s), 2, key);
  }
});

test("保存して読みなおしても残る。へんな しるしは捨てる。前の版の記録も読める", () => {
  const s = rec(defaultState(), "math-g3-div");
  const raw = JSON.parse(JSON.stringify(s));
  assert.deepEqual(migrate(raw), s);
  p1(raw).daily.free.push("nazo", 3, "gate:eigo-1", "math-g3-div");
  assert.deepEqual(p1(migrate(raw)).daily.free, ["math-g3-div"]);
  delete p1(raw).daily.free;
  assert.deepEqual(p1(migrate(raw)).daily.free, []);
  assert.throws(() => rec(s, "nazo"));
});
