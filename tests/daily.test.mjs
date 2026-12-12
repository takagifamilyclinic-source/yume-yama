import { test } from "node:test";
import assert from "node:assert/strict";
import {
  pickQuests,
  streakAfter,
  streakView,
  companionView,
  COMPANION_COSTS,
} from "../js/daily.js";
import { defaultState, recordTry, setMastered } from "../js/state.js";
import { unitsOf, unitById, UNITS } from "../js/units.js";

const prof = (s, id = "p1") => s.profiles.find((p) => p.id === id);
const slot = (r, name) => r.quests.find((q) => q.slot === name);

test("3年のクエストは じゅんび5・ほんばん10・おまけ5・理科5・社会5 の30問", () => {
  const r = pickQuests(prof(defaultState()), "2026-12-03");
  assert.deepEqual(
    r.quests.map((q) => [q.slot, q.n, q.done]),
    [
      ["warm", 5, false],
      ["main", 10, false],
      ["extra", 5, false],
      ["rika", 5, false],
      ["shakai", 5, false],
    ],
  );
  for (const q of r.quests) assert.ok(unitById(q.unitId).available);
});

test("1年のクエストは もうひとつ が入って25問。同じ単元は重ならない", () => {
  for (const day of ["2026-12-03", "2026-12-04"]) {
    const r = pickQuests(prof(defaultState(), "p2"), day);
    assert.deepEqual(
      r.quests.map((q) => q.slot),
      ["warm", "main", "extra", "plus"],
    );
    assert.equal(r.quests.reduce((a, q) => a + q.n, 0), 25);
    assert.equal(new Set(r.quests.map((q) => q.unitId)).size, 4);
  }
});

test("4〜6年でも 理科・社会が入る", () => {
  for (const grade of [4, 5, 6]) {
    const p = { ...prof(defaultState()), grade };
    const r = pickQuests(p, "2026-12-03");
    assert.equal(r.quests.length, 5);
    assert.equal(unitById(slot(r, "rika").unitId).grade, 4);
  }
});

test("初日のほんばんは算数の手つかずの単元、おまけは漢字", () => {
  const r = pickQuests(prof(defaultState()), "2026-12-03");
  const main = unitById(slot(r, "main").unitId);
  assert.equal(main.subject, "math");
  assert.equal(main.grade, 3);
  assert.equal(r.mainSubject, "math");
  assert.equal(unitById(slot(r, "extra").unitId).subject, "kanji");
});

test("ほんばんの教科は日がわり", () => {
  const p = prof(defaultState());
  p.daily = { date: "2026-12-03", quests: [], mainSubject: "math", chest: false };
  const r = pickQuests(p, "2026-12-04");
  assert.equal(r.mainSubject, "kanji");
  assert.notEqual(unitById(slot(r, "extra").unitId).subject, "kanji");
});

test("今日 金にできる銀は、教科を問わず最優先", () => {
  let s = defaultState();
  s = recordTry(s, "p1", "math-g3-div", 9, 10, "2026-11-20");
  s = recordTry(s, "p1", "math-g3-div", 9, 10, "2026-11-21");
  const p = prof(s);
  p.daily = { date: "2026-11-27", quests: [], mainSubject: "math", chest: false };
  // まだ7日たっていない日は選ばない
  assert.notEqual(slot(pickQuests(p, "2026-11-27"), "main").unitId, "math-g3-div");
  assert.equal(slot(pickQuests(p, "2026-11-28"), "main").unitId, "math-g3-div");
});

test("銅の単元は、手つかずより先にほんばんに出る", () => {
  let s = defaultState();
  const units = unitsOf(3, "math").filter((u) => u.available);
  s = recordTry(s, "p1", units[1].id, 8, 10, "2026-12-01");
  assert.equal(slot(pickQuests(prof(s), "2026-12-03"), "main").unitId, units[1].id);
});

test("じゅんびは銀以上・しゅうとくずみから。ほんばんと同じ単元にはしない", () => {
  let s = defaultState();
  const g2 = unitsOf(2, "math").filter((u) => u.available).map((u) => u.id);
  s = setMastered(s, "p1", g2, true);
  const r = pickQuests(prof(s), "2026-12-03");
  assert.ok(g2.includes(slot(r, "warm").unitId));
  assert.notEqual(slot(r, "warm").unitId, slot(r, "main").unitId);
});

test("2回つづけて5割未満なら、次は1つ前の単元。そこで8割を取れば、次は元の単元", () => {
  let s = defaultState();
  const units = unitsOf(3, "math").filter((u) => u.available);
  const [prev, hard] = [units[0], units[1]];
  s = recordTry(s, "p1", hard.id, 4, 10, "2026-12-01");
  s = recordTry(s, "p1", hard.id, 3, 10, "2026-12-01");
  assert.equal(slot(pickQuests(prof(s), "2026-12-02"), "main").unitId, prev.id);
  const nextMain = (st, day) => {
    const p = prof(st);
    p.daily = { date: "2026-12-02", quests: [], mainSubject: "kanji", chest: false };
    return pickQuests(p, day);
  };
  // 7割ではまだ もどったまま
  const s7 = recordTry(s, "p1", prev.id, 7, 10, "2026-12-02");
  assert.equal(slot(nextMain(s7, "2026-12-03"), "main").unitId, prev.id);
  assert.equal(nextMain(s7, "2026-12-03").steppedBack, true);
  // 8割なら、銅になった prev より先に、元の単元が出る
  const s8 = recordTry(s, "p1", prev.id, 8, 10, "2026-12-02");
  const r = nextMain(s8, "2026-12-03");
  assert.equal(slot(r, "main").unitId, hard.id);
  assert.equal(r.steppedBack, false);
  // 元の単元でまた5割未満なら、もう一度もどる
  const again = recordTry(s8, "p1", hard.id, 2, 10, "2026-12-03");
  assert.equal(slot(nextMain(again, "2026-12-04"), "main").unitId, prev.id);
  // 元の単元で5割以上なら、ふつうの順番にもどる（銅の prev が先）
  const ok = recordTry(s8, "p1", hard.id, 6, 10, "2026-12-03");
  assert.equal(nextMain(ok, "2026-12-04").steppedBack, false);
});

test("教科の最初の単元では、もどらず同じ単元のまま", () => {
  let s = defaultState();
  const first = UNITS.find((u) => u.subject === "math" && u.available);
  s = recordTry(s, "p2", first.id, 2, 10, "2026-12-01");
  s = recordTry(s, "p2", first.id, 2, 10, "2026-12-01");
  assert.equal(slot(pickQuests(prof(s, "p2"), "2026-12-02"), "main").unitId, first.id);
});

test("全部 金でも、クエストは そろう", () => {
  let s = defaultState();
  for (const u of UNITS.filter((x) => x.available && x.grade <= 2)) {
    s = recordTry(s, "p2", u.id, 10, 10, "2026-01-01");
    s = recordTry(s, "p2", u.id, 10, 10, "2026-01-02");
    s = recordTry(s, "p2", u.id, 10, 10, "2026-01-20");
  }
  const r = pickQuests(prof(s, "p2"), "2026-12-03");
  assert.equal(r.quests.length, 4);
});

test("同じ日・同じ記録なら、同じクエストになる", () => {
  const p = prof(defaultState());
  assert.deepEqual(pickQuests(p, "2026-12-03"), pickQuests(p, "2026-12-03"));
});

const S0 = { count: 0, best: 0, last: null, tickets: 0 };

test("れんぞく：毎日なら1ずつ、同じ日は増えない", () => {
  let st = streakAfter(S0, "2026-12-01");
  assert.equal(st.count, 1);
  st = streakAfter(st, "2026-12-01");
  assert.equal(st.count, 1);
  st = streakAfter(st, "2026-12-02");
  assert.equal(st.count, 2);
  assert.equal(st.best, 2);
});

test("れんぞく：7日でおやすみ券1枚、2枚まで", () => {
  let st = S0;
  for (let d = 1; d <= 21; d++)
    st = streakAfter(st, `2026-11-${String(d).padStart(2, "0")}`);
  assert.equal(st.count, 21);
  assert.equal(st.tickets, 2);
});

test("れんぞく：1日あいても券があれば切れない。無ければ1から", () => {
  let st = { count: 7, best: 7, last: "2026-12-01", tickets: 1 };
  st = streakAfter(st, "2026-12-03");
  assert.deepEqual([st.count, st.tickets], [8, 0]);
  st = streakAfter(st, "2026-12-05");
  assert.deepEqual([st.count, st.best], [1, 8]);
});

test("れんぞく：時計がもどったら、数はそのままで最後の日を付け直す", () => {
  const st = { count: 3, best: 3, last: "2026-12-05", tickets: 0 };
  const back = streakAfter(st, "2026-12-02");
  assert.deepEqual(back, { count: 3, best: 3, last: "2026-12-02", tickets: 0 });
  assert.equal(streakAfter(back, "2026-12-03").count, 4);
});

test("れんぞくの見せ方：切れていたら0", () => {
  const st = { count: 5, best: 5, last: "2026-12-01", tickets: 0 };
  assert.equal(streakView(st, "2026-12-01").count, 5);
  assert.equal(streakView(st, "2026-12-02").count, 5);
  assert.equal(streakView(st, "2026-12-03").count, 0);
  assert.equal(streakView({ ...st, tickets: 1 }, "2026-12-03").count, 5);
});

test("なかま：かけら 3・5・7… で1ぴきずつ", () => {
  assert.deepEqual(COMPANION_COSTS, [3, 5, 7, 10, 14, 18, 23, 28]);
  assert.deepEqual(companionView(0), { owned: 0, have: 0, need: 3 });
  assert.deepEqual(companionView(3), { owned: 1, have: 0, need: 5 });
  assert.deepEqual(companionView(9), { owned: 2, have: 1, need: 7 });
  assert.deepEqual(companionView(999), { owned: 8, have: 0, need: 0 });
});
