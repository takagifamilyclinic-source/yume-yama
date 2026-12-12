import { test } from "node:test";
import assert from "node:assert/strict";
import {
  defaultState,
  migrate,
  recordTry,
  exportText,
  importText,
  rollDaily,
  completeQuest,
  setGate,
  updateProfile,
  gradeUp,
  gradeDown,
  keepGrade,
  gradeDue,
  noteGradeYear,
  SCHEMA,
} from "../js/state.js";
import { badgeOf } from "../js/badge.js";
import { levelOf } from "../js/level.js";

const p1 = (s) => s.profiles[0];

test("schema 1 のデータは、記録を1つも変えずに 2 になる", () => {
  let s = defaultState();
  s = recordTry(s, "p1", "math-g3-div", 9, 10, "2026-11-20");
  const v1 = JSON.parse(JSON.stringify(s));
  v1.schema = 1;
  for (const p of v1.profiles) {
    delete p.daily;
    delete p.streak;
    delete p.shards;
    delete p.companion;
    delete p.gates;
  }
  const out = migrate(v1);
  assert.equal(out.schema, SCHEMA);
  assert.equal(SCHEMA, 2);
  assert.deepEqual(p1(out).units, p1(s).units);
  assert.deepEqual(p1(out).streak, { count: 0, best: 0, last: null, tickets: 0 });
  assert.equal(p1(out).shards, 0);
  assert.deepEqual(p1(out).gates, {});
  assert.equal(p1(out).daily.date, null);
  // 書き出しファイル（schema 1）も読める
  const file = JSON.stringify({ app: "yume-yama", schema: 1, state: v1 });
  assert.equal(importText(defaultState(), file).ok, true);
});

test("こわれた値は捨てるか、範囲に直す", () => {
  const raw = JSON.parse(exportText(defaultState())).state;
  Object.assign(raw.profiles[0], {
    shards: 1e9,
    companion: 42,
    streak: { count: -5, best: "x", last: "2026-02-31", tickets: 99 },
    gates: { "math-3": "2026-12-01", "math-9": "2026-12-01", "kanji-2": "zz", x: 1 },
    daily: {
      date: "2026-12-03",
      mainSubject: "へん",
      chest: "yes",
      quests: [
        { slot: "warm", unitId: "math-g1-add", n: 5, done: true },
        { slot: "main", unitId: "無い", n: 10, done: false },
        { slot: "boss", unitId: "math-g1-add", n: 5, done: false },
      ],
    },
  });
  const p = p1(migrate(raw));
  assert.ok(p.shards <= 108);
  assert.equal(p.companion, null);
  assert.deepEqual(p.streak, { count: 0, best: 0, last: null, tickets: 2 });
  assert.deepEqual(p.gates, { "math-3": "2026-12-01" });
  // 枠が3つそろっていないクエストは捨てて、次に開いたとき作り直す
  assert.equal(p.daily.date, null);
});

test("rollDaily：その日の最初に5つ決め、同じ日は変えない", () => {
  let s = rollDaily(defaultState(), "p1", "2026-12-03");
  assert.equal(p1(s).daily.date, "2026-12-03");
  assert.equal(p1(s).daily.quests.length, 5);
  const again = rollDaily(s, "p1", "2026-12-03");
  assert.deepEqual(again, s);
  const next = rollDaily(s, "p1", "2026-12-04");
  assert.equal(p1(next).daily.date, "2026-12-04");
  assert.equal(p1(next).daily.mainSubject, "kanji");
});

test("completeQuest：5つで宝箱が1回だけ開き、かけらが1こ", () => {
  let s = rollDaily(defaultState(), "p1", "2026-12-03");
  s = completeQuest(s, "p1", "warm", "2026-12-03");
  assert.equal(p1(s).streak.count, 1);
  assert.equal(p1(s).shards, 0);
  s = completeQuest(s, "p1", "main", "2026-12-03");
  s = completeQuest(s, "p1", "extra", "2026-12-03");
  s = completeQuest(s, "p1", "rika", "2026-12-03");
  assert.equal(p1(s).daily.chest, false);
  s = completeQuest(s, "p1", "shakai", "2026-12-03");
  assert.equal(p1(s).shards, 1);
  assert.equal(p1(s).daily.chest, true);
  s = completeQuest(s, "p1", "extra", "2026-12-03");
  assert.equal(p1(s).shards, 1);
  assert.equal(p1(s).streak.count, 1);
});

test("前の版（3つのクエスト）の きょうの記録は、版が上がっても そのまま残る", () => {
  const s = rollDaily(defaultState(), "p1", "2026-12-03");
  const raw = JSON.parse(JSON.stringify(s));
  const d = raw.profiles[0].daily;
  d.quests = d.quests.slice(0, 3).map((q) => ({ ...q, done: true }));
  d.chest = true;
  d.more = 2;
  const back = migrate(raw);
  assert.deepEqual(p1(back).daily, d);
  // 新しい形も 保存して読みなおせる
  for (const p of rollDaily(s, "p2", "2026-12-03").profiles)
    assert.ok([4, 5].includes(p.daily.quests.length));
  const s2 = rollDaily(s, "p2", "2026-12-03");
  assert.deepEqual(migrate(JSON.parse(JSON.stringify(s2))), s2);
});

test("completeQuest：日付をまたいで終えても数える（れんぞくは終えた日）", () => {
  let s = rollDaily(defaultState(), "p1", "2026-12-03");
  s = completeQuest(s, "p1", "warm", "2026-12-04");
  assert.equal(p1(s).daily.quests[0].done, true);
  assert.equal(p1(s).streak.count, 1);
  assert.equal(p1(s).streak.last, "2026-12-04");
  // 次にホームを開くと、その日の3つに変わる。れんぞくは残る
  const next = rollDaily(s, "p1", "2026-12-04");
  assert.equal(p1(next).daily.date, "2026-12-04");
  assert.equal(p1(next).daily.quests.some((q) => q.done), false);
  assert.equal(p1(next).streak.count, 1);
});

test("時計が先に進んでから直されても、クエストは止まらない", () => {
  let s = rollDaily(defaultState(), "p1", "2027-06-01");
  s = completeQuest(s, "p1", "warm", "2027-06-01");
  // 時計を正しい日にもどした
  s = rollDaily(s, "p1", "2026-12-02");
  assert.equal(p1(s).daily.date, "2026-12-02");
  assert.equal(p1(s).daily.quests.some((q) => q.done), false);
  s = completeQuest(s, "p1", "warm", "2026-12-02");
  assert.equal(p1(s).daily.quests[0].done, true);
  assert.equal(p1(s).streak.last, "2026-12-02");
  assert.equal(p1(s).streak.count, 1);
  s = rollDaily(s, "p1", "2026-12-03");
  s = completeQuest(s, "p1", "warm", "2026-12-03");
  assert.equal(p1(s).streak.count, 2);
});

test("クエストと関門は、バッジとレベルを動かさない", () => {
  let s = rollDaily(defaultState(), "p1", "2026-12-03");
  for (const slot of ["warm", "main", "extra"])
    s = completeQuest(s, "p1", slot, "2026-12-03");
  s = setGate(s, "p1", "math-3", "2026-12-03");
  assert.equal(p1(s).gates["math-3"], "2026-12-03");
  assert.equal(levelOf(p1(s).units, p1(s).levelFloor).level, 0);
  for (const r of Object.values(p1(s).units))
    assert.equal(badgeOf(r).badge, "none");
  // 旗の日付は、立て直しても最初の日のまま
  s = setGate(s, "p1", "math-3", "2026-12-09");
  assert.equal(p1(s).gates["math-3"], "2026-12-03");
  assert.throws(() => setGate(s, "p1", "math-9", "2026-12-03"));
});

test("なかまは、持っている数の中からだけ選べる", () => {
  let s = defaultState();
  assert.equal(p1(updateProfile(s, "p1", { companion: "n1" })).companion, null);
  s.profiles[0].shards = 3;
  assert.equal(p1(updateProfile(s, "p1", { companion: "n1" })).companion, "n1");
  assert.equal(p1(updateProfile(s, "p1", { companion: "n2" })).companion, null);
});

test("学年：4月を過ぎたら「上げますか」を出し、答えたらその年度は出さない", () => {
  let s = rollDaily(defaultState(), "p1", "2026-12-04");
  assert.equal(p1(s).gradeYear, 2026);
  assert.equal(gradeDue(p1(s), "2027-03-31"), false);
  assert.equal(gradeDue(p1(s), "2027-04-01"), true);
  const up = gradeUp(s, "p1", "2027-04-01");
  assert.equal(p1(up).grade, p1(s).grade + 1);
  assert.equal(gradeDue(p1(up), "2027-04-02"), false);
  assert.equal(gradeDue(p1(up), "2028-04-01"), true);
  const keep = keepGrade(s, "p1", "2027-04-01");
  assert.equal(p1(keep).grade, p1(s).grade);
  assert.equal(gradeDue(p1(keep), "2027-05-01"), false);
});

test("学年：下げられる（1年で止まる）。記録は変わらない。6年生には出さない", () => {
  let s = rollDaily(defaultState(), "p1", "2026-12-04");
  s = recordTry(s, "p1", "math-g3-div", 9, 10, "2026-12-04");
  const g = p1(s).grade;
  const down = gradeDown(s, "p1");
  assert.equal(p1(down).grade, g - 1);
  assert.deepEqual(p1(down).units, p1(s).units);
  let t = s;
  for (let i = 0; i < 10; i++) t = gradeDown(t, "p1");
  assert.equal(p1(t).grade, 1);
  for (let i = 0; i < 10; i++) t = gradeUp(t, "p1", "2026-12-04");
  assert.equal(p1(t).grade, 6);
  assert.equal(gradeDue(p1(t), "2030-04-01"), false);
});

test("学年：年度の印は保存しても残り、こわれた値は捨てる。印が無ければ出さない", () => {
  const s = rollDaily(defaultState(), "p1", "2026-12-04");
  const raw = JSON.parse(exportText(s)).state;
  assert.equal(migrate(raw).profiles[0].gradeYear, 2026);
  raw.profiles[0].gradeYear = "x";
  const m = migrate(raw);
  assert.equal(m.profiles[0].gradeYear, null);
  assert.equal(gradeDue(m.profiles[0], "2030-04-01"), false);
  assert.equal(p1(noteGradeYear(m, "p1", "2027-02-01")).gradeYear, 2026);
});
