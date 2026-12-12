import { test } from "node:test";
import assert from "node:assert/strict";
import { buildUnitSession } from "../js/session.js";
import { unitById } from "../js/units.js";
import { kanjiWord } from "../js/kanji-quiz.js";
import { KANJI_G1 } from "../data/kanji/g1.js";
import { seeded } from "./helpers.mjs";

test("算数は10問・全問その単元・数字で答える", () => {
  const qs = buildUnitSession("math-g3-div", 10, seeded(1));
  assert.equal(qs.length, 10);
  assert.ok(
    qs.every(
      (q) =>
        q.unitId === "math-g3-div" &&
        q.kind === "number" &&
        typeof q.answer === "number" &&
        q.text &&
        q.explanation,
    ),
  );
});

test("漢字は4択で正解が選択肢に1つだけ", () => {
  for (const seed of [2, 3, 4, 5]) {
    for (const q of buildUnitSession("kanji-g1-01", 10, seeded(seed))) {
      assert.equal(q.kind, "choice");
      assert.equal(q.unitId, "kanji-g1-01");
      assert.equal(q.choices.length, 4);
      assert.equal(new Set(q.choices).size, 4);
      assert.equal(q.choices.filter((c) => c === q.answer).length, 1);
    }
  }
});

test("漢字で問われる字は単元の字だけ・読みと書きが半分ずつ", () => {
  const u = unitById("kanji-g1-02");
  const qs = buildUnitSession(u.id, 10, seeded(7));
  assert.equal(qs.filter((q) => q.form === "read").length, 5);
  assert.equal(qs.filter((q) => q.form === "write").length, 5);
  for (const q of qs) assert.ok(u.kanji.includes(q.target), q.target);
});

test("書きの問題：同じ読みを持つ字がまちがい選択肢に入らない", () => {
  const byKanji = new Map(KANJI_G1.map((k) => [k.kanji, k]));
  for (const seed of [11, 12, 13, 14, 15, 16]) {
    for (const uid of ["kanji-g1-01", "kanji-g1-05", "kanji-g1-08"]) {
      for (const q of buildUnitSession(uid, 10, seeded(seed))) {
        if (q.form !== "write") continue;
        const { yomi, tail } = kanjiWord(byKanji.get(q.target));
        if (tail) continue; // 送りがなのある字は okuri.test.mjs で見る
        for (const c of q.choices)
          if (c !== q.answer)
            assert.ok(!byKanji.get(c).yomi.includes(yomi), `${c} も ${yomi}`);
      }
    }
  }
});

test("端数の単元（2字）でも10問できる", () => {
  const qs = buildUnitSession("kanji-g4-21", 10, seeded(9));
  assert.equal(qs.length, 10);
});

test("じゅんびちゅうの単元は例外", () => {
  assert.throws(() => buildUnitSession("math-g3-weight"));
});

test("知らないidは例外", () => {
  assert.throws(() => buildUnitSession("nope"));
});
