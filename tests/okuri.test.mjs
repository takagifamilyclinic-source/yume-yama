import { test } from "node:test";
import assert from "node:assert/strict";
import { KANJI_BY_GRADE } from "../js/units.js";
import { OKURI, ALSO } from "../data/kanji/okuri.js";
import { kanjiWord, makeKanjiQuestionFrom } from "../js/kanji-quiz.js";

const all = Object.values(KANJI_BY_GRADE).flat();
const byKanji = new Map(all.map((k) => [k.kanji, k]));

// 同じ終わり方のことばが3つ無い字。選択肢の終わりがそろわないのは、この字だけ
const RARE = new Set(
  "自ら 同じ 泳ぐ 急ぐ 幸せ 主な 全て 注ぐ 平ら 健やか 最も 初め 静か 必ず".split(" "),
);

test("送りがなの表は、配当漢字にあり、読みの切れ目がデータと合う", () => {
  for (const [kanji, entry] of Object.entries(OKURI)) {
    assert.match(entry, /^[ぁ-ん]+-[ぁ-ん]+$/, kanji);
    assert.ok(byKanji.get(kanji)?.yomi.includes(entry.split("-")[0]), kanji);
  }
});

test("悪 は「悪い・わるい」で出る。送りがなの無い字は1字のまま", () => {
  assert.deepEqual(kanjiWord(byKanji.get("悪")), {
    word: "悪い",
    yomi: "わるい",
    tail: "い",
  });
  assert.equal(kanjiWord(byKanji.get("駅")).word, "駅");
});

test("全部の字・両方の向きで、4択・正解は1つ・切れた読みが出ない", () => {
  const words = new Map(all.map((k) => [kanjiWord(k).word, k]));
  for (const pool of Object.values(KANJI_BY_GRADE))
    for (const k of pool)
      for (const kind of ["read", "write"])
        for (let i = 0; i < 15; i++) {
          const q = makeKanjiQuestionFrom([k], pool, kind);
          const w = kanjiWord(k);
          const at = `${w.word} ${kind} ${q.choices}`;
          assert.equal(new Set(q.choices).size, 4, at);
          assert.ok(q.choices.includes(q.answer), at);
          assert.ok(q.text.includes(kind === "read" ? w.word : w.yomi), at);
          for (const c of q.choices.filter((c) => c !== q.answer)) {
            if (kind === "read") {
              assert.ok(!k.yomi.includes(c) && ALSO[k.kanji] !== c, at);
              assert.ok(all.some((o) => kanjiWord(o).yomi === c), at);
            } else {
              const o = words.get(c);
              assert.ok(o, at);
              assert.notEqual(kanjiWord(o).yomi, w.yomi, at);
              assert.notEqual(ALSO[o.kanji], w.yomi, at);
            }
            // 送りがなの終わりで答えが分からない（仲間の少ない字は除く）
            if (w.tail && !RARE.has(w.word)) assert.equal(c.at(-1), w.word.at(-1), at);
          }
        }
});
