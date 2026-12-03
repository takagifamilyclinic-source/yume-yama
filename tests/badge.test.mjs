import { test } from "node:test";
import assert from "node:assert/strict";
import { badgeOf, nextGoldDate, emptyRecord, addDays } from "../js/badge.js";

const t = (d, c, n = 10) => ({ d, c, n });
const rec = (tries = [], ext = [], mastered = false) => ({
  tries,
  ext,
  mastered,
});
const e = (d, level) => ({ d, level });

test("何もなければnone", () => {
  assert.equal(badgeOf(undefined).badge, "none");
  assert.equal(badgeOf(emptyRecord()).badge, "none");
});

test("7問で銅", () =>
  assert.equal(badgeOf(rec([t("2026-12-01", 7)])).badge, "bronze"));

test("6問は苦手", () =>
  assert.equal(badgeOf(rec([t("2026-12-01", 6)])).badge, "weak"));

test("同じ日に9問を3回でも銀にならない", () =>
  assert.equal(
    badgeOf(rec([t("2026-12-01", 9), t("2026-12-01", 10), t("2026-12-01", 9)]))
      .badge,
    "bronze",
  ));

test("別の日に9問を2回で銀・silverOnは2日目", () => {
  const b = badgeOf(rec([t("2026-12-01", 9), t("2026-12-02", 9)]));
  assert.equal(b.badge, "silver");
  assert.equal(b.silverOn, "2026-12-02");
  assert.equal(b.goldOn, null);
});

test("8問を何日続けても銀にならない", () =>
  assert.equal(
    badgeOf(rec([t("2026-12-01", 8), t("2026-12-02", 8), t("2026-12-03", 8)]))
      .badge,
    "bronze",
  ));

test("銀の6日後は金にならず、7日後は金", () => {
  const base = [t("2026-12-01", 9), t("2026-12-02", 9)];
  assert.equal(badgeOf(rec([...base, t("2026-12-08", 10)])).badge, "silver");
  const g = badgeOf(rec([...base, t("2026-12-09", 9)]));
  assert.equal(g.badge, "gold");
  assert.equal(g.goldOn, "2026-12-09");
});

test("銀の7日後でも8問では金にならない", () => {
  const base = [t("2026-12-01", 9), t("2026-12-02", 9)];
  assert.equal(badgeOf(rec([...base, t("2026-12-09", 8)])).badge, "silver");
});

test("記録の並びが日付順でなくても同じ結果（時計が戻った場合）", () => {
  const g = badgeOf(
    rec([t("2026-12-09", 9), t("2026-12-02", 9), t("2026-12-01", 9)]),
  );
  assert.equal(g.badge, "gold");
  assert.equal(g.silverOn, "2026-12-02");
});

test("問題数が10でなくても割合で数える・0問は落ちない", () => {
  assert.equal(badgeOf(rec([t("2026-12-01", 14, 20)])).badge, "bronze");
  assert.equal(badgeOf(rec([t("2026-12-01", 0, 0)])).badge, "weak");
});

test("extのokは銅まで（何回あっても）", () => {
  assert.equal(badgeOf(rec([], [e("2026-12-01", "ok")])).badge, "bronze");
  assert.equal(
    badgeOf(rec([], [e("2026-12-01", "ok"), e("2026-12-05", "ok")])).badge,
    "bronze",
  );
});

test("extのshakyだけはtried、最新がngはweak", () => {
  assert.equal(badgeOf(rec([], [e("2026-12-01", "shaky")])).badge, "tried");
  assert.equal(
    badgeOf(rec([], [e("2026-12-01", "shaky"), e("2026-12-03", "ng")])).badge,
    "weak",
  );
  assert.equal(
    badgeOf(rec([], [e("2026-12-03", "ng"), e("2026-12-05", "shaky")])).badge,
    "tried",
  );
});

test("masteredはmastered、金の条件も満たせばgold", () => {
  assert.equal(badgeOf(rec([], [], true)).badge, "mastered");
  assert.equal(
    badgeOf(
      rec(
        [t("2026-12-01", 9), t("2026-12-02", 9), t("2026-12-09", 9)],
        [],
        true,
      ),
    ).badge,
    "gold",
  );
});

test("nextGoldDateは銀の7日後。銀でない・金のあとはnull", () => {
  assert.equal(
    nextGoldDate(rec([t("2026-12-01", 9), t("2026-12-02", 9)])),
    "2026-12-09",
  );
  assert.equal(nextGoldDate(rec([t("2026-12-01", 9)])), null);
  assert.equal(
    nextGoldDate(
      rec([t("2026-12-01", 9), t("2026-12-02", 9), t("2026-12-09", 9)]),
    ),
    null,
  );
});

test("月をまたぐ・年をまたぐ・うるう日をまたぐ7日後", () => {
  assert.equal(addDays("2026-12-28", 7), "2027-01-04");
  assert.equal(addDays("2026-11-27", 7), "2026-12-04");
  assert.equal(addDays("2028-02-25", 7), "2028-03-03");
});
