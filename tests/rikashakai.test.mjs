// 理科・社会（3・4年）
import { test } from "node:test";
import assert from "node:assert/strict";
import { UNITS, unitsOf, subjectsFor } from "../js/units.js";
import {
  buildUnitSession,
  retryQuestion,
  buildGateSession,
} from "../js/session.js";
import { levelOf } from "../js/level.js";
import { pickQuests, pickMore } from "../js/daily.js";
import { defaultState, recordTry } from "../js/state.js";
import { KANJI_G1 } from "../data/kanji/g1.js";
import { KANJI_G2 } from "../data/kanji/g2.js";
import { KANJI_G3 } from "../data/kanji/g3.js";
import { KANJI_G4 } from "../data/kanji/g4.js";

const KANJI = /[一-鿿]/;
const upTo = (n) =>
  new Set(
    [KANJI_G1, KANJI_G2, KANJI_G3, KANJI_G4]
      .slice(0, n)
      .flat()
      .map((k) => k.kanji),
  );
const OK = { 3: upTo(3), 4: upTo(4) };
const SIDE = UNITS.filter(
  (u) => u.subject === "rika" || u.subject === "shakai",
);
const prof = (s, id = "p1") => s.profiles.find((p) => p.id === id);

test("理科・社会は 3・4年に 単元が ある", () => {
  for (const s of ["rika", "shakai"])
    for (const g of [3, 4]) assert.ok(unitsOf(g, s).length >= 5, `${s} ${g}年`);
  assert.equal(unitsOf(1, "rika").length, 0);
});

test("どの問題も 4択が そろい、こたえは 1つだけ", () => {
  for (const u of SIDE) {
    assert.ok(u.items.length >= 10, `${u.id} は 10問以上`);
    const texts = new Set();
    for (const it of u.items) {
      assert.ok(it.text && it.answer && it.explanation, u.id);
      assert.equal(it.wrong.length, 3, `${u.id}: ${it.text}`);
      const all = [it.answer, ...it.wrong];
      assert.equal(new Set(all).size, 4, `${u.id}: 選択肢が重なる ${it.text}`);
      assert.ok(!texts.has(it.text), `${u.id}: 同じ問題 ${it.text}`);
      texts.add(it.text);
    }
  }
});

test("文の漢字は その学年まで（3年＝小3まで・4年＝小4まで）", () => {
  for (const u of SIDE)
    for (const it of u.items)
      for (const str of [it.text, it.answer, ...it.wrong, it.explanation])
        for (const ch of str)
          if (KANJI.test(ch) && ch !== "卍") // 卍は 地図記号そのもの
            assert.ok(OK[u.grade].has(ch), `${u.id}: 「${ch}」 / ${str}`);
});

test("10問の回は 同じ問題が 重ならない・まちがい直しは 同じ問題", () => {
  for (const u of SIDE) {
    const qs = buildUnitSession(u.id, 10);
    assert.equal(new Set(qs.map((q) => q.target)).size, 10, u.id);
    for (const q of qs) assert.ok(q.choices.includes(q.answer));
    const r = retryQuestion(qs[0]);
    assert.equal(r.target, qs[0].target);
    assert.equal(r.answer, qs[0].answer);
  }
  assert.equal(buildGateSession(3, "rika").length, 10);
});

test("理科・社会を やっても 手つかずでも、レベルは 算数・漢字だけで 決まる", () => {
  let s = defaultState();
  const before = levelOf(prof(s).units).level;
  s = recordTry(s, "p1", unitsOf(3, "rika")[0].id, 10, 10, "2026-12-05");
  const after = levelOf(prof(s).units);
  assert.equal(after.level, before);
  assert.ok(after.bySubject.rika >= 0);
});

test("理科・社会の タブは 3年から", () => {
  assert.deepEqual(subjectsFor(1), ["math", "kanji"]);
  assert.deepEqual(subjectsFor(3), ["math", "kanji", "rika", "shakai"]);
});

test("3年の クエストに 理科・社会が 毎日 入り、単元は 日ごとに かわる・1年には 出ない", () => {
  const seen = new Set();
  const seen1 = new Set();
  for (let d = 1; d <= 12; d++) {
    const day = `2026-12-${String(d).padStart(2, "0")}`;
    const p = prof(defaultState());
    const r = pickQuests(p, day);
    for (const s of ["rika", "shakai"]) {
      const u = UNITS.find(
        (x) => x.id === r.quests.find((q) => q.slot === s).unitId,
      );
      assert.equal(u.subject, s);
      assert.equal(u.grade, 3); // まだ習わない4年の単元は出さない
      seen.add(u.id);
    }
    const p1 = prof(defaultState(), "p2");
    const r1 = pickQuests(p1, day);
    for (const q of r1.quests)
      seen1.add(UNITS.find((u) => u.id === q.unitId).subject);
    // ほんばんは 算数か漢字
    assert.ok(["math", "kanji"].includes(r.mainSubject));
  }
  // 12日で、3年の理科・社会の単元が ひととおり出る
  assert.equal(seen.size, unitsOf(3, "rika").length + unitsOf(3, "shakai").length);
  assert.ok(!seen1.has("rika") && !seen1.has("shakai"));
});

test("3年の つづきは 算数・漢字・理科・社会を じゅんに 回る", () => {
  const p = prof(defaultState());
  const subs = [0, 1, 2, 3].map((r) => pickMore(p, "2026-12-05", r).subject);
  assert.deepEqual(new Set(subs), new Set(["math", "kanji", "rika", "shakai"]));
});
