import { test } from "node:test";
import assert from "node:assert/strict";
import { UNITS, unitById, unitsOf } from "../js/units.js";
import { buildUnitSession } from "../js/session.js";
import { KANJI_G1 } from "../data/kanji/g1.js";
import { KANJI_G2 } from "../data/kanji/g2.js";
import { KANJI_G3 } from "../data/kanji/g3.js";

test("idは重複しない", () => {
  assert.equal(new Set(UNITS.map((u) => u.id)).size, UNITS.length);
});

test("算数は 69単元 すべてで 問題が作れる（じゅんびちゅうは無い）", () => {
  const av = UNITS.filter((u) => u.subject === "math" && u.available);
  assert.equal(av.length, 69);
  for (const u of av) assert.equal(buildUnitSession(u.id, 3).length, 3);
});

test("漢字は小1〜小6の全1026字がどれか1つの単元に入る", () => {
  const all = UNITS.filter((u) => u.subject === "kanji").flatMap(
    (u) => u.kanji,
  );
  assert.equal(all.length, 1026);
  assert.equal(new Set(all).size, 1026);
});

test("1年の漢字は8単元・全部available", () => {
  const us = unitsOf(1, "kanji");
  assert.equal(us.length, 8);
  assert.ok(us.every((u) => u.available && u.kanji.length === 10));
  assert.equal(us[0].id, "kanji-g1-01");
});

test("4年の漢字は21単元（最後は端数2字）", () => {
  const us = unitsOf(4, "kanji");
  assert.equal(us.length, 21);
  assert.equal(us.at(-1).kanji.length, 2);
});

test("unitsOfはorder順", () => {
  for (const g of [1, 2, 3, 4, 5, 6])
    for (const s of ["math", "kanji"]) {
      const us = unitsOf(g, s);
      assert.ok(us.length > 0);
      for (let i = 1; i < us.length; i++)
        assert.ok(us[i - 1].order < us[i].order);
    }
});

test("unitByIdは無ければundefined", () => {
  assert.equal(unitById("math-g3-div").grade, 3);
  assert.equal(unitById("nope"), undefined);
});

test("単元のnameの漢字は小3まで、kanaに漢字はない", () => {
  const ok = new Set(
    [...KANJI_G1, ...KANJI_G2, ...KANJI_G3].map((k) => k.kanji),
  );
  for (const u of UNITS) {
    for (const ch of u.name)
      if (/[一-鿿]/.test(ch))
        assert.ok(ok.has(ch), `${u.id} name に小4以上の字: ${ch}`);
    assert.ok(!/[一-鿿]/.test(u.kana), `${u.id} kana に漢字`);
  }
});
