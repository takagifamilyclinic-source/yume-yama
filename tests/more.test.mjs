// 宝箱のあとの「つづき」
import { test } from "node:test";
import assert from "node:assert/strict";
import { pickMore, MORE_REWARDS } from "../js/daily.js";
import {
  defaultState,
  rollDaily,
  completeQuest,
  completeMore,
  recordTry,
  load,
} from "../js/state.js";
import { unitById, unitsOf } from "../js/units.js";

const prof = (s, id = "p1") => s.profiles.find((p) => p.id === id);
const DAY = "2026-12-05";

function openChest(s, id = "p1") {
  s = rollDaily(s, id, DAY);
  for (const { slot } of prof(s, id).daily.quests)
    s = completeQuest(s, id, slot, DAY);
  return s;
}

test("宝箱が開く前のつづきは数えない", () => {
  let s = rollDaily(defaultState(), "p1", DAY);
  const after = completeMore(s, "p1", DAY);
  assert.equal(after, s);
});

test("つづきは 1日3回まで かけら1こ、そのあとも数だけは増える", () => {
  let s = openChest(defaultState());
  const base = prof(s).shards;
  for (let i = 1; i <= MORE_REWARDS + 2; i++) {
    s = completeMore(s, "p1", DAY);
    assert.equal(prof(s).daily.more, i);
    assert.equal(prof(s).shards, base + Math.min(i, MORE_REWARDS));
  }
});

test("日付がちがうつづきは数えない・次の日は0から", () => {
  let s = openChest(defaultState());
  s = completeMore(s, "p1", DAY);
  assert.equal(completeMore(s, "p1", "2026-12-06"), s);
  s = rollDaily(s, "p1", "2026-12-06");
  assert.equal(prof(s).daily.more, 0);
});

test("つづきの単元は教科を1回ごとに入れかえ、手つかずの単元へ進む", () => {
  const s = openChest(defaultState());
  const p = prof(s);
  const a = unitById(pickMore(p, DAY, 0).id);
  const b = unitById(pickMore(p, DAY, 1).id);
  assert.equal(a.subject, p.daily.mainSubject);
  assert.notEqual(b.subject, a.subject);
  assert.ok(a.available && b.available);
  assert.ok(a.grade >= p.grade && a.grade <= p.grade + 1);
});

test("銅を取った単元の次は、その先の単元が出る", () => {
  let s = openChest(defaultState());
  const sub = prof(s).daily.mainSubject;
  const first = pickMore(prof(s), DAY, 0);
  s = recordTry(s, "p1", first.id, 8, 10, DAY);
  const next = pickMore(prof(s), DAY, 4); // 4教科で 1回り
  assert.equal(next.subject, sub);
  assert.notEqual(next.id, first.id);
  const list = unitsOf(next.grade, sub);
  assert.ok(list.some((u) => u.id === next.id));
});

test("保存して読みなおしても つづきの回数が残る", () => {
  let s = openChest(defaultState());
  s = completeMore(s, "p1", DAY);
  s = completeMore(s, "p1", DAY);
  const store = new Map();
  const storage = {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  };
  storage.setItem("yume-yama-v1", JSON.stringify(s));
  const back = load(storage);
  assert.equal(prof(back).daily.more, 2);
});
