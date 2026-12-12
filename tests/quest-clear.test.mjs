// クエスト・つづき は、やっつけたら1回と数える（でたらめに おして終えても数えない）
import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultState, rollDaily, completeQuest, completeMore, migrate } from "../js/state.js";
import { earnedToday } from "../js/crane-link.js";

const DAY = "2026-12-12";
const p1 = (s) => s.profiles[0];
const LOW = { won: false, half: false };
const HALF = { won: false, half: true };
const WIN = { won: true, half: true };
const q = (s, slot) => p1(s).daily.quests.find((x) => x.slot === slot);
const start = () => rollDaily(defaultState(), "p1", DAY);

test("半分より下は 何回やっても クリアにならない（コイン・れんぞくも動かない）", () => {
  let s = start();
  for (let i = 0; i < 5; i += 1) s = completeQuest(s, "p1", "rika", DAY, LOW);
  assert.equal(q(s, "rika").done, false);
  assert.equal(earnedToday(p1(s), DAY), 0);
  assert.equal(p1(s).streak.count, 0);
  s = completeQuest(s, "p1", "rika", DAY, WIN);
  assert.equal(q(s, "rika").done, true);
  assert.equal(earnedToday(p1(s), DAY), 1);
});

test("半分以上が2回で クリア。1回めは 保存して読みなおしても残る", () => {
  let s = completeQuest(start(), "p1", "main", DAY, HALF);
  assert.equal(q(s, "main").done, false);
  s = migrate(JSON.parse(JSON.stringify(s)));
  s = completeQuest(s, "p1", "main", DAY, LOW);
  assert.equal(q(s, "main").done, false);
  s = completeQuest(s, "p1", "main", DAY, HALF);
  assert.equal(q(s, "main").done, true);
});

test("クリアしたクエストを もう一度やって にげられても、クリアのまま", () => {
  let s = completeQuest(start(), "p1", "rika", DAY, WIN);
  s = completeQuest(s, "p1", "rika", DAY, LOW);
  assert.equal(q(s, "rika").done, true);
});

test("つづき も同じ。数えなければ 1日3回の分は へらない", () => {
  let s = start();
  for (const { slot } of p1(s).daily.quests) s = completeQuest(s, "p1", slot, DAY, WIN);
  const shards = p1(s).shards;
  s = completeMore(s, "p1", DAY, LOW);
  assert.equal(p1(s).daily.more, 0);
  s = completeMore(s, "p1", DAY, HALF);
  s = migrate(JSON.parse(JSON.stringify(s)));
  assert.equal(p1(s).daily.more, 0);
  s = completeMore(s, "p1", DAY, HALF);
  assert.equal(p1(s).daily.more, 1);
  assert.equal(p1(s).shards, shards + 1);
  s = completeMore(s, "p1", DAY, HALF); // 数えなおし
  assert.equal(p1(s).daily.more, 1);
  s = completeMore(s, "p1", DAY, WIN);
  assert.equal(p1(s).daily.more, 2);
});
