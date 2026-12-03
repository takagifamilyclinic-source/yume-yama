import { test } from "node:test";
import assert from "node:assert/strict";
import {
  validateMeasure,
  addMeasure,
  removeMeasure,
  positionBand,
  kenteiFlag,
  normalCdf,
  schoolLevel,
} from "../js/measures.js";
import { defaultState } from "../js/state.js";
import { badgeOf } from "../js/badge.js";

const TODAY = "2026-12-03";
const moshi = (o = {}) => ({
  kind: "moshi",
  name: "テスト",
  date: "2026-11-03",
  ...o,
});
const fields = (r) => r.errors.map((e) => e.field);

test("偏差値19と81は断る・20と80は通る", () => {
  assert.equal(validateMeasure(moshi({ dev: 19 }), TODAY).ok, false);
  assert.equal(validateMeasure(moshi({ dev: 81 }), TODAY).ok, false);
  assert.equal(validateMeasure(moshi({ dev: 20 }), TODAY).ok, true);
  assert.equal(validateMeasure(moshi({ dev: "80" }), TODAY).ok, true);
});

test("偏差値に文字を入れると断る", () => {
  const r = validateMeasure(moshi({ dev: "abc" }), TODAY);
  assert.deepEqual(fields(r), ["dev"]);
});

test("偏差値も順位も空欄は断る", () =>
  assert.deepEqual(fields(validateMeasure(moshi(), TODAY)), ["dev"]));

test("順位が受験者数より大きいと断る・片方だけも断る", () => {
  assert.deepEqual(fields(validateMeasure(moshi({ rank: 11, n: 10 }), TODAY)), [
    "rank",
  ]);
  assert.deepEqual(fields(validateMeasure(moshi({ rank: 3 }), TODAY)), ["n"]);
  assert.deepEqual(fields(validateMeasure(moshi({ n: 100 }), TODAY)), ["rank"]);
  assert.equal(validateMeasure(moshi({ rank: 0, n: 10 }), TODAY).ok, false);
  assert.equal(validateMeasure(moshi({ rank: 10, n: 10 }), TODAY).ok, true);
});

test("未来の日付・ありえない日付・空の名前は断る", () => {
  assert.deepEqual(
    fields(validateMeasure(moshi({ dev: 50, date: "2026-12-04" }), TODAY)),
    ["date"],
  );
  assert.deepEqual(
    fields(validateMeasure(moshi({ dev: 50, date: "2026-02-30" }), TODAY)),
    ["date"],
  );
  assert.deepEqual(
    fields(validateMeasure(moshi({ dev: 50, date: "" }), TODAY)),
    ["date"],
  );
  assert.deepEqual(
    fields(validateMeasure(moshi({ dev: 50, name: "  " }), TODAY)),
    ["name"],
  );
  assert.equal(
    validateMeasure(moshi({ dev: 50, date: TODAY }), TODAY).ok,
    true,
  );
});

test("学校のテスト：得点が満点より大きい・満点0・知らない単元は断る", () => {
  const sc = (o) => ({
    kind: "school",
    unitId: "math-g3-div",
    date: "2026-12-01",
    score: 90,
    max: 100,
    ...o,
  });
  assert.equal(validateMeasure(sc({}), TODAY).ok, true);
  assert.deepEqual(fields(validateMeasure(sc({ score: 101 }), TODAY)), [
    "score",
  ]);
  assert.ok(fields(validateMeasure(sc({ max: 0 }), TODAY)).includes("max"));
  assert.deepEqual(fields(validateMeasure(sc({ score: "" }), TODAY)), [
    "score",
  ]);
  assert.deepEqual(fields(validateMeasure(sc({ unitId: "x" }), TODAY)), [
    "unitId",
  ]);
  assert.equal(validateMeasure(sc({ score: 0 }), TODAY).ok, true);
});

test("検定：級の範囲と合否を確かめる", () => {
  const k = (o) => ({
    kind: "kentei",
    type: "kanken",
    kyu: 8,
    passed: true,
    date: "2026-10-18",
    ...o,
  });
  assert.equal(validateMeasure(k({}), TODAY).ok, true);
  assert.deepEqual(fields(validateMeasure(k({ kyu: 11 }), TODAY)), ["kyu"]);
  assert.equal(validateMeasure(k({ type: "suken", kyu: 11 }), TODAY).ok, true);
  assert.deepEqual(fields(validateMeasure(k({ type: "x" }), TODAY)), ["type"]);
  assert.deepEqual(fields(validateMeasure(k({ passed: undefined }), TODAY)), [
    "passed",
  ]);
});

test("種類が無いと断る", () =>
  assert.deepEqual(fields(validateMeasure({ date: TODAY }, TODAY)), ["kind"]));

test("学校のテスト：95/100はok、70/100はshaky、50/100はng、45/50はok", () => {
  assert.equal(schoolLevel(95, 100), "ok");
  assert.equal(schoolLevel(90, 100), "ok");
  assert.equal(schoolLevel(70, 100), "shaky");
  assert.equal(schoolLevel(50, 100), "ng");
  assert.equal(schoolLevel(45, 50), "ok");
});

test("addMeasure：学校のテストは単元に銅を付け、消すと戻る", () => {
  const m = validateMeasure(
    {
      kind: "school",
      unitId: "math-g3-div",
      date: "2026-12-01",
      score: 95,
      max: 100,
    },
    TODAY,
  ).measure;
  const s0 = defaultState();
  const s1 = addMeasure(s0, "p1", m);
  assert.deepEqual(s0, defaultState());
  const p = s1.profiles[0];
  assert.equal(p.measures.length, 1);
  assert.equal(badgeOf(p.units["math-g3-div"]).badge, "bronze");
  const s2 = removeMeasure(s1, "p1", p.measures[0].id);
  assert.equal(s2.profiles[0].measures.length, 0);
  assert.equal(badgeOf(s2.profiles[0].units["math-g3-div"]).badge, "none");
});

test("addMeasureのidは重ならない（消したあとに足しても）", () => {
  const m = validateMeasure(moshi({ dev: 55 }), TODAY).measure;
  let s = addMeasure(defaultState(), "p1", m);
  s = addMeasure(s, "p1", m);
  s = removeMeasure(s, "p1", s.profiles[0].measures[0].id);
  s = addMeasure(s, "p1", m);
  const ids = s.profiles[0].measures.map((x) => x.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("normalCdfの代表値", () => {
  assert.ok(Math.abs(normalCdf(0) - 0.5) < 1e-6);
  assert.ok(Math.abs(normalCdf(1) - 0.841345) < 1e-5);
  assert.ok(Math.abs(normalCdf(2) - 0.97725) < 1e-5);
  assert.ok(Math.abs(normalCdf(-2) - 0.02275) < 1e-5);
});

test("偏差値50は2人に1人をはさむ帯、偏差値70は約44人に1人をはさむ帯", () => {
  const a = positionBand({ kind: "moshi", dev: 50 });
  assert.ok(a.loOneIn < 2 && 2 < a.hiOneIn);
  const b = positionBand({ kind: "moshi", dev: 70 });
  assert.ok(b.loOneIn < 44 && 44 < b.hiOneIn);
  assert.ok(b.loOneIn > 20 && b.hiOneIn < 90);
});

test("順位10/1000は100人に1人をはさむ・1位/1人でも落ちない", () => {
  const b = positionBand({ kind: "moshi", rank: 10, n: 1000 });
  assert.ok(b.loOneIn < 100 && 100 < b.hiOneIn);
  const c = positionBand({ kind: "moshi", rank: 1, n: 1 });
  assert.equal(c.loOneIn, 1);
  assert.ok(Number.isFinite(c.hiOneIn));
});

test("検定は帯を返さない", () =>
  assert.equal(positionBand({ kind: "kentei" }), null));

test("小3が漢検7級合格はsaki、8級合格はdoori、9級合格と不合格はnull", () => {
  const k = (kyu, passed = true, type = "kanken") => ({
    kind: "kentei",
    type,
    kyu,
    passed,
  });
  assert.equal(kenteiFlag(k(7), 3), "saki");
  assert.equal(kenteiFlag(k(8), 3), "doori");
  assert.equal(kenteiFlag(k(9), 3), null);
  assert.equal(kenteiFlag(k(7, false), 3), null);
  assert.equal(kenteiFlag(k(9, true, "suken"), 3), "doori");
  assert.equal(kenteiFlag(k(11, true, "suken"), 1), "doori");
  assert.equal(kenteiFlag(k(4), 6), "saki");
});
