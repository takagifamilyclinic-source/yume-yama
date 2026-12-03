import { test } from "node:test";
import assert from "node:assert/strict";
import {
  STORAGE_KEY,
  BROKEN_KEY,
  MAX_TRIES,
  defaultState,
  load,
  save,
  recordTry,
  addExt,
  setMastered,
  setPin,
  updateProfile,
  gradeUp,
  exportText,
  importText,
  localDateStr,
} from "../js/state.js";
import { badgeOf } from "../js/badge.js";
import { levelOf } from "../js/level.js";
import { unitsOf } from "../js/units.js";
import { fakeStorage } from "./helpers.mjs";

test("初期状態は2人・p1は3年でshowYamaがtrue・p2は1年でfalse", () => {
  const s = defaultState();
  assert.equal(s.profiles.length, 2);
  assert.deepEqual(
    s.profiles.map((p) => [p.id, p.grade, p.showYama]),
    [
      ["p1", 3, true],
      ["p2", 1, false],
    ],
  );
  assert.equal(s.pin, null);
});

test("saveしてloadすると同じ", () => {
  const st = fakeStorage();
  const s = recordTry(defaultState(), "p1", "math-g3-div", 9, 10, "2026-12-01");
  assert.equal(save(st, s), true);
  assert.deepEqual(load(st), s);
});

test("何も無ければ初期状態", () =>
  assert.deepEqual(load(fakeStorage()), defaultState()));

test("壊れたJSONは初期状態で起動し、中身を退避する", () => {
  const st = fakeStorage({ [STORAGE_KEY]: "{こわれた" });
  assert.deepEqual(load(st), defaultState());
  assert.equal(st.getItem(BROKEN_KEY), "{こわれた");
});

test("形のちがうJSON・新しすぎる版も初期状態で起動して退避する", () => {
  for (const bad of [
    '{"a":1}',
    "[]",
    "null",
    '{"schema":99,"profiles":[{"id":"p1"}]}',
  ]) {
    const st = fakeStorage({ [STORAGE_KEY]: bad });
    assert.deepEqual(load(st), defaultState());
    assert.equal(st.getItem(BROKEN_KEY), bad);
  }
});

test("getItemが例外を投げても初期状態で起動", () => {
  const st = {
    getItem() {
      throw new Error("SecurityError");
    },
    setItem() {
      throw new Error("SecurityError");
    },
  };
  assert.deepEqual(load(st), defaultState());
});

test("setItemが例外を投げたらsaveはfalseを返し落ちない", () => {
  const st = {
    getItem: () => null,
    setItem() {
      throw new Error("QuotaExceededError");
    },
  };
  assert.equal(save(st, defaultState()), false);
});

test("recordTryは元のstateを変えず、記録が増える", () => {
  const s0 = defaultState();
  const s1 = recordTry(s0, "p1", "math-g3-div", 7, 10, "2026-12-01");
  assert.deepEqual(s0, defaultState());
  assert.equal(s1.profiles[0].units["math-g3-div"].tries.length, 1);
  assert.equal(s1.profiles[1].units["math-g3-div"], undefined);
});

test("recordTryのあとlevelFloorはそのときのレベル以上", () => {
  let s = defaultState();
  const ids = [...unitsOf(1, "math"), ...unitsOf(1, "kanji")]
    .filter((u) => u.available)
    .map((u) => u.id);
  s = setMastered(s, "p1", ids, true);
  s = recordTry(s, "p1", "math-g3-div", 7, 10, "2026-12-01");
  const p = s.profiles[0];
  assert.ok(p.levelFloor >= 10);
  assert.equal(p.levelFloor, levelOf(p.units, 0).level);
});

test("masteredを取り消すとレベルも下がる", () => {
  let s = defaultState();
  const ids = unitsOf(1, "kanji").map((u) => u.id);
  s = setMastered(s, "p1", ids, true);
  const before = levelOf(s.profiles[0].units, s.profiles[0].levelFloor).level;
  s = setMastered(s, "p1", ids, false);
  const after = levelOf(s.profiles[0].units, s.profiles[0].levelFloor).level;
  assert.ok(before > 0);
  assert.equal(after, 0);
});

test("triesは60件を超えない・銀と金の根拠は残る", () => {
  let s = defaultState();
  const u = "math-g3-div";
  s = recordTry(s, "p1", u, 9, 10, "2026-01-01");
  s = recordTry(s, "p1", u, 9, 10, "2026-01-02");
  s = recordTry(s, "p1", u, 10, 10, "2026-01-09");
  for (let i = 0; i < 100; i++) s = recordTry(s, "p1", u, 5, 10, "2026-03-01");
  const rec = s.profiles[0].units[u];
  assert.ok(rec.tries.length <= MAX_TRIES);
  const b = badgeOf(rec);
  assert.equal(b.badge, "gold");
  assert.equal(b.silverOn, "2026-01-02");
  assert.equal(b.goldOn, "2026-01-09");
});

test("知らないprofileId・unitId・おかしな数や日付のrecordTryは例外", () => {
  const s = defaultState();
  assert.throws(() => recordTry(s, "px", "math-g3-div", 1, 10, "2026-12-01"));
  assert.throws(() => recordTry(s, "p1", "nope", 1, 10, "2026-12-01"));
  assert.throws(() => recordTry(s, "p1", "math-g3-div", 11, 10, "2026-12-01"));
  assert.throws(() => recordTry(s, "p1", "math-g3-div", -1, 10, "2026-12-01"));
  assert.throws(() => recordTry(s, "p1", "math-g3-div", 1, 0, "2026-12-01"));
  assert.throws(() => recordTry(s, "p1", "math-g3-div", 1, 10, "12/1"));
});

test("addExtで外の結果が入る・levelは検査する", () => {
  const s = addExt(defaultState(), "p2", "math-g1-add", "ok", "2026-12-01");
  assert.equal(badgeOf(s.profiles[1].units["math-g1-add"]).badge, "bronze");
  assert.throws(() => addExt(s, "p2", "math-g1-add", "great", "2026-12-01"));
});

test("書き出しにpinの値が含まれない", () => {
  const s = setPin(defaultState(), "4826");
  const text = exportText(s);
  assert.ok(!text.includes("4826"));
  assert.equal(JSON.parse(text).app, "yume-yama");
});

test("取り込み：壊れた文字列・appが違う・schemaが大きい・形が違う → 断り、元は変わらない", () => {
  const s = setPin(defaultState(), "1234");
  const snap = JSON.stringify(s);
  const good = JSON.parse(exportText(s));
  const cases = [
    ["{", "parse"],
    ["", "parse"],
    [JSON.stringify({ ...good, app: "manabi-quest" }), "app"],
    [JSON.stringify({ ...good, schema: 3 }), "newer"],
    [JSON.stringify({ ...good, state: { schema: 1 } }), "shape"],
    [JSON.stringify({ ...good, state: null }), "shape"],
    ["[1,2]", "app"],
  ];
  for (const [text, reason] of cases) {
    const r = importText(s, text);
    assert.equal(r.ok, false);
    assert.equal(r.reason, reason, text.slice(0, 30));
  }
  assert.equal(JSON.stringify(s), snap);
});

test("取り込み：正しいデータ → 進捗が入り、pinは今のまま", () => {
  let a = setPin(defaultState(), "1111");
  a = recordTry(a, "p1", "math-g3-div", 9, 10, "2026-12-01");
  const text = exportText(a);
  const b = setPin(defaultState(), "2222");
  const r = importText(b, text);
  assert.equal(r.ok, true);
  assert.equal(r.state.pin, "2222");
  assert.equal(r.state.profiles[0].units["math-g3-div"].tries.length, 1);
});

test("setPinは4桁の数字だけ", () => {
  assert.equal(setPin(defaultState(), "0007").pin, "0007");
  for (const bad of ["123", "12345", "abcd", 1234, ""])
    assert.throws(() => setPin(defaultState(), bad));
});

test("updateProfileは決まった項目だけ・名前は空にできない", () => {
  let s = updateProfile(defaultState(), "p2", {
    name: " はな ",
    showYama: true,
    goal: { highSchool: "○○高校", uniCategory: "med", jobId: "doctor", jobName: "" },
  });
  const p = s.profiles[1];
  assert.equal(p.name, "はな");
  assert.equal(p.showYama, true);
  assert.deepEqual(p.goal, {
    highSchool: "○○高校",
    uniCategory: "med",
    jobId: "doctor", jobName: "" });
  assert.throws(() => updateProfile(s, "p2", { grade: 6 }));
  assert.throws(() => updateProfile(s, "p2", { units: {} }));
  assert.throws(() => updateProfile(s, "p2", { name: "  " }));
});

test("gradeUpは6で止まる", () => {
  let s = defaultState();
  for (let i = 0; i < 10; i++) s = gradeUp(s, "p1");
  assert.equal(s.profiles[0].grade, 6);
});

test("localDateStrは端末のローカル日付", () =>
  assert.equal(localDateStr(new Date(2026, 11, 3, 23, 59)), "2026-12-03"));
