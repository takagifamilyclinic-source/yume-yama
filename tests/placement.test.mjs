import { test } from "node:test";
import assert from "node:assert/strict";
import {
  placementTargets,
  buildPlacement,
  applyPlacement,
  resetPlacement,
} from "../js/placement.js";
import { defaultState } from "../js/state.js";
import { unitsOf } from "../js/units.js";
import { badgeOf } from "../js/badge.js";
import { levelOf } from "../js/level.js";
import { seeded } from "./helpers.mjs";

test("3年生の対象は1・2年の算数と漢字の4つ、1年生は0", () => {
  const s = defaultState();
  assert.deepEqual(placementTargets(s.profiles[0]), [
    { grade: 1, subject: "math" },
    { grade: 1, subject: "kanji" },
    { grade: 2, subject: "math" },
    { grade: 2, subject: "kanji" },
  ]);
  assert.deepEqual(placementTargets(s.profiles[1]), []);
});

test("解ける単元が10以下なら各2問、11以上なら各1問", () => {
  assert.equal(buildPlacement(1, "kanji", seeded(1)).length, 16); // 8単元
  assert.equal(buildPlacement(2, "kanji", seeded(1)).length, 16); // 16単元
  assert.equal(buildPlacement(1, "math", seeded(1)).length, 14); // 7単元
  assert.equal(buildPlacement(3, "math", seeded(1)).length, 14); // 14単元
});

const allOk = (grade, subject, per, wrong = []) =>
  unitsOf(grade, subject)
    .filter((u) => u.available)
    .flatMap((u) =>
      Array.from({ length: per }, (_, i) => ({
        unitId: u.id,
        ok: !(wrong.includes(u.id) && i === 0),
      })),
    );

test("9割以上で全単元mastered（まちがえた単元も）", () => {
  const us = unitsOf(1, "kanji");
  const r = applyPlacement(
    defaultState(),
    "p1",
    1,
    "kanji",
    allOk(1, "kanji", 2, [us[0].id]),
  ); // 15/16
  assert.equal(r.total, 16);
  assert.equal(r.correct, 15);
  const p = r.state.profiles[0];
  for (const u of us) assert.equal(badgeOf(p.units[u.id]).badge, "mastered");
  assert.ok(p.placementDone.includes("1-kanji"));
});

test("9割未満なら全問正解の単元だけmastered", () => {
  const us = unitsOf(1, "kanji");
  const wrong = [us[0].id, us[1].id];
  const r = applyPlacement(
    defaultState(),
    "p1",
    1,
    "kanji",
    allOk(1, "kanji", 2, wrong),
  ); // 14/16 = 87.5%
  const p = r.state.profiles[0];
  assert.equal(r.mastered, 6);
  assert.equal(badgeOf(p.units[us[0].id]).badge, "none");
  assert.equal(badgeOf(p.units[us[2].id]).badge, "mastered");
  assert.ok(p.placementDone.includes("1-kanji"));
});

test("全問まちがいでも落ちず、済みになる", () => {
  const res = allOk(1, "math", 2).map((x) => ({ ...x, ok: false }));
  const r = applyPlacement(defaultState(), "p1", 1, "math", res);
  assert.equal(r.mastered, 0);
  assert.ok(r.state.profiles[0].placementDone.includes("1-math"));
});

test("済んだ組は対象から消え、やり直しで戻る", () => {
  let r = applyPlacement(defaultState(), "p1", 1, "math", allOk(1, "math", 2));
  assert.equal(placementTargets(r.state.profiles[0]).length, 3);
  const s = resetPlacement(r.state, "p1", 1, "math");
  assert.equal(placementTargets(s.profiles[0]).length, 4);
});

test("1・2年を全部通すと3年生はLv20から始まる", () => {
  let s = defaultState();
  for (const g of [1, 2])
    for (const sub of ["math", "kanji"]) {
      const per =
        unitsOf(g, sub).filter((u) => u.available).length <= 10 ? 2 : 1;
      s = applyPlacement(s, "p1", g, sub, allOk(g, sub, per)).state;
    }
  const p = s.profiles[0];
  assert.equal(levelOf(p.units, p.levelFloor).level, 20);
});

test("元のstateは変えない", () => {
  const s0 = defaultState();
  applyPlacement(s0, "p1", 1, "math", allOk(1, "math", 2));
  assert.deepEqual(s0, defaultState());
});
