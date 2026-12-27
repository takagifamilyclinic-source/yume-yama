// 漢字の 例文と、そこから 作る 問題
import { test } from "node:test";
import assert from "node:assert/strict";
import { KANJI_BY_GRADE, UNITS } from "../js/units.js";
import { BUN } from "../data/kanji/bun.js";
import { NITE } from "../data/kanji/nite.js";
import { ALSO_YOMI, SPECIAL } from "../data/kanji/yomi-more.js";
import { SAME_WORD, OKURI_ALSO } from "../data/kanji/onaji.js";
import { OKURI } from "../data/kanji/okuri.js";
import {
  INFO, bunOf, bunText, partsOf, okuriOf, okuriSlips, soundSlips, makeKanjiQuestion, isKanji,
} from "../js/kanji-bun.js";
import { buildUnitSession, buildNoteSession, buildGateSession, retryQuestion } from "../js/session.js";
import { buildPlacement } from "../js/placement.js";
import { bunHTML, stepView, speakText, rubyWord } from "../js/ui/bun-view.js";
import { seeded, himitsuWords } from "./helpers.mjs";

const all = Object.values(KANJI_BY_GRADE).flat();
const each = (fn) => all.forEach((k) => bunOf(k.kanji).forEach((b) => fn(k, b, `${k.grade}年 ${k.kanji}：${b.a}[${b.w}|${b.y}]${b.b}`)));
const RUBY = /\{([^{}|]+)\|([^{}|]+)\}/g;

test("1026字ぜんぶに 例文が 2つ以上。同じ文は 無い", () => {
  assert.equal(Object.keys(BUN).length, 1026);
  for (const k of all) {
    const list = BUN[k.kanji]?.split("/") ?? [];
    assert.ok(list.length >= 2, k.kanji);
    assert.equal(new Set(list).size, list.length, k.kanji);
  }
});

test("きく ことばに その字が 入り、文の ほかの所に 同じ字は 無い（書く問題の 答えが 見えて しまう）", () => {
  each((k, b, at) => {
    assert.ok(b.w.includes(k.kanji), at);
    assert.ok(!(b.a + b.b).includes(k.kanji), at);
  });
});

test("文の 漢字は その学年までに 習うものだけ。同じ学年の字には ふりがなが ある", () => {
  each((k, b, at) => {
    for (const c of bunText(b)) if (isKanji(c) && c !== "々") assert.ok(INFO.get(c)?.grade <= k.grade, `${at} … ${c}`);
    const bare = (b.a + b.b).replace(RUBY, "");
    for (const c of bare) if (isKanji(c)) assert.ok(INFO.get(c).grade < k.grade, `${at} … ${c} に ふりがなが 無い`);
  });
});

test("読みは、習う読みを つないだもの（ふりがなも）。読みが 文の ほかの所に 出ていない", () => {
  each((k, b, at) => {
    assert.ok(SPECIAL[b.w] === b.y || partsOf(b.w, b.y), at);
    for (const [, w, y] of (b.a + b.b).matchAll(RUBY)) assert.ok(SPECIAL[w] === y || partsOf(w, y), `${at} … ${w}=${y}`);
    const rest = (b.a + "/" + b.b).replace(RUBY, "$2").replace(/ /g, "");
    if (b.y.length > 1) assert.ok(!rest.includes(b.y), at);
  });
});

test("例文に 住んでいる所の 名前や、人の 名前が 無い", { skip: !himitsuWords && "手元の 一覧が 無い" }, () => {
  const text = Object.values(BUN).join("/");
  for (const w of himitsuWords) assert.ok(!text.includes(w), w);
});

test("形の 似た字の 表：全部の字に 4つ以上・自分は 入らない・学年を こえない", () => {
  for (const k of all) {
    const s = [...(NITE[k.kanji] ?? "")];
    assert.ok(s.length >= 4 && new Set(s).size === s.length && !s.includes(k.kanji), k.kanji);
    for (const c of s) assert.ok(INFO.get(c).grade <= k.grade, `${k.kanji} ${c}`);
  }
});

test("送りがなの表は、配当漢字にあり、読みの切れ目がデータと合う", () => {
  for (const [kanji, entry] of Object.entries(OKURI)) {
    assert.match(entry, /^[ぁ-ん]+-[ぁ-ん]+$/, kanji);
    assert.ok(INFO.get(kanji)?.yomi.includes(entry.split("-")[0]), kanji);
  }
});

for (const grade of [1, 2, 3, 4, 5, 6])
  test(`${grade}年の 全部の字・全部の 形で、4つの ちがう 選択肢・正解は 1つ`, () => {
    for (const k of KANJI_BY_GRADE[grade])
      for (const kind of ["read", "write"])
        for (let s = 1; s <= 14; s++) {
          const q = makeKanjiQuestion(k.kanji, kind, seeded(s * 131 + k.strokes));
          const at = `${k.kanji} ${q.form} ${q.bun.w}（${q.bun.y}） ${q.choices.join("/")}`;
          assert.equal(q.choices.length, 4, at);
          assert.equal(new Set(q.choices).size, 4, at);
          assert.equal(q.answer, q.form === "read" ? q.bun.y : q.bun.w, at);
          assert.equal(q.choices.filter((c) => c === q.answer).length, 1, at);
          if (kind === "read") {
            assert.equal(q.form, "read", at);
            for (const c of q.choices) {
              assert.match(c, /^[ぁ-んー]+$/, at);
              assert.ok(c === q.answer || !(ALSO_YOMI[q.bun.w] ?? []).includes(c), at);
            }
          } else {
            for (const c of q.choices) {
              assert.ok(!(SAME_WORD[q.bun.w] ?? []).includes(c), at);
              for (const x of c) if (isKanji(x) && x !== "々") assert.ok(INFO.get(x).grade <= grade, at);
            }
            if (q.form === "write") for (const c of q.choices) assert.equal(c.length, q.answer.length, at);
            else assert.ok(grade >= 2 && !OKURI_ALSO.includes(q.bun.w), at);
          }
          assert.ok(q.steps.length >= 1 && q.steps[0].text.includes(q.answer), at);
          for (const c of Object.keys(q.why)) assert.ok(q.choices.includes(c) && c !== q.answer, at);
        }
  });

test("書く問題で まちがえた字には、かならず 正しい字との くらべっこが つく", () => {
  for (const k of all.filter((_, i) => i % 5 === 0)) {
    const q = makeKanjiQuestion(k.kanji, "write", seeded(k.strokes * 17), { okuri: false });
    for (const c of q.choices)
      if (c !== q.answer) assert.deepEqual(q.why[c].pair.map((p) => p.k), [k.kanji, [...c].find((x) => isKanji(x) && !q.bun.w.includes(x))]);
  }
});

test("えらんだ ものが ほんとうに ある ことばなら、その 読みや つかい方を 見せる", () => {
  const seen = { yomi: false, bun: false };
  for (let s = 1; s < 60; s++) {
    const q = makeKanjiQuestion("待", "write", seeded(s), { okuri: false });
    if (q.why["持つ"]) (seen.yomi = true), assert.equal(q.why["持つ"].text, "「持つ」は 「もつ」と 読む。");
    const r = makeKanjiQuestion("熱", "write", seeded(s), { okuri: false });
    if (r.why["暑い"]) (seen.bun = true), assert.ok(r.why["暑い"].bun[0].w === "暑い" && /つかい方/.test(r.why["暑い"].text));
  }
  assert.deepEqual(seen, { yomi: true, bun: true });
});

test("おくりがなの まちがい：歩るく・楽い は 出す、表わす・集る は 出さない", () => {
  const find = (k, w) => bunOf(k).find((b) => b.w === w);
  assert.deepEqual(okuriSlips(find("歩", "歩く")), ["歩るく"]);
  assert.deepEqual(okuriSlips(find("楽", "楽しい")), ["楽のしい", "楽い"]);
  assert.deepEqual(okuriSlips(find("表", "表す")), []);
  assert.ok(!okuriSlips(find("集", "集まる")).includes("集る"));
  each((k, b) => {
    if (okuriOf(b)) for (const s of okuriSlips(b)) assert.ok(s !== b.w && s.startsWith(k.kanji) && s.length >= 2, s);
  });
});

test("のばす音・小さい字の まちがい", () => {
  assert.ok(soundSlips("がっこう").includes("がこう"));
  assert.ok(soundSlips("がっこう").includes("がっこ"));
  assert.ok(soundSlips("としょかん").includes("としょうかん"));
  assert.ok(!soundSlips("やま").length);
});

test("1回の 挑戦：単元の 10字が 1回ずつ・読む4、えらぶ3、自分で 書く3", () => {
  for (const id of ["kanji-g1-01", "kanji-g3-05", "kanji-g6-10"]) {
    const u = UNITS.find((x) => x.id === id);
    const qs = buildUnitSession(id, 10, seeded(5));
    assert.deepEqual(qs.map((q) => q.target).sort(), [...u.kanji].sort());
    assert.deepEqual(["read:", "write:", "yubi:"].map((x) => qs.filter((q) => q.k.startsWith(x)).length), [4, 3, 3]);
  }
});

test("まちがいノート：同じ字・同じ きき方で もう一度。まちがい直しは 同じ問題", () => {
  const [a, b] = buildNoteSession([{ u: "kanji-g3-01", k: "read:悪" }, { u: "kanji-g3-01", k: "write:安" }], seeded(3));
  assert.equal(a.k, "read:悪");
  assert.equal(a.form, "read");
  assert.equal(b.k, "write:安");
  const r = retryQuestion(a, seeded(9));
  assert.ok(r.retry && r.bun === a.bun);
  assert.deepEqual([...r.choices].sort(), [...a.choices].sort());
  const [y] = buildNoteSession([{ u: "kanji-g3-01", k: "yubi:安" }], seeded(4));
  assert.ok(y.yubi && y.k === "yubi:安" && y.target === "安");
  assert.ok(retryQuestion(y, seeded(2)).yubi);
});

test("5問の回は 読む2・書くのは 1問か 2問。はじめのチェックでは 書かせない。関門は 3つの きき方が まざる", () => {
  const n = (qs, x) => qs.filter((q) => q.k.startsWith(x)).length;
  const hands = new Set();
  for (let s = 1; s < 40; s++) {
    const qs = buildUnitSession("kanji-g2-03", 5, seeded(s * 7));
    assert.equal(n(qs, "read:"), 2);
    hands.add(n(qs, "yubi:"));
    for (const c of [1, 2, 10]) assert.equal(n(buildUnitSession("kanji-g2-03", c, seeded(s), { yubi: false }), "yubi:"), 0);
    assert.equal(n(buildPlacement(2, "kanji", seeded(s)), "yubi:"), 0);
    const gate = buildGateSession(2, "kanji", 10, seeded(s * 3));
    assert.deepEqual([n(gate, "read:"), n(gate, "write:"), n(gate, "yubi:")], [4, 3, 3]);
  }
  assert.deepEqual([...hands].sort(), [1, 2]);
  // 1問だけの 回（はじめのチェック）は、読みに かたよらない
  const ones = Array.from({ length: 60 }, (_, s) => buildUnitSession("kanji-g2-03", 1, seeded(s * 11 + 1), { yubi: false })[0].k.split(":")[0]);
  assert.ok(ones.filter((k) => k === "read").length > 12 && ones.filter((k) => k === "write").length > 12);
});

test("自分で 書く問題：1026字ぜんぶで 作れる。えらぶ形にも なれる。せつめいの はじめは 書き順", () => {
  for (const k of all) {
    const q = makeKanjiQuestion(k.kanji, "yubi", seeded(k.strokes * 29 + 3));
    assert.equal(q.answer, q.bun.w);
    assert.ok(q.choices.includes(q.answer) && q.choices.length === 4, k.kanji);
    assert.equal(q.steps[0].kaki, k.kanji);
    assert.ok(q.steps[0].text.includes(String(k.strokes)), k.kanji);
    assert.ok(q.text !== q.pickText && q.form === "write");
  }
});

test("問題の文と せつめいの 漢字は、その学年までに 習うものだけ", () => {
  for (const k of all)
    for (const kind of ["read", "write", "yubi"])
      for (let s = 1; s <= 3; s++) {
        const q = makeKanjiQuestion(k.kanji, kind, seeded(s * 53 + k.strokes));
        for (const x of [q.text, q.pickText ?? "", ...q.steps.map((x) => x.text), ...Object.values(q.why).map((x) => x.text)])
          for (const c of x) if (isKanji(c) && c !== "々") assert.ok(INFO.get(c)?.grade <= k.grade, `${k.grade}年 ${k.kanji}: ${x} … ${c}`);
      }
});

test("画面の 文：きく形では 答えが 見えない。答えの あとは ふりがなつき", () => {
  each((k, b, at) => {
    const read = bunHTML(b, "read");
    assert.ok(!/[{}|[\]]/.test(read + bunHTML(b, "write") + bunHTML(b, "done")), at);
    if (b.y.length > 1) assert.ok(!read.replace(/<[^>]+>/g, "").replace(/ /g, "").includes(b.y), at);
    assert.ok(!bunHTML(b, "write").includes(k.kanji), at);
    assert.ok(!isKanji(k.kanji) || bunHTML(b, "done").includes("<rt>"), at);
    assert.match(speakText(b), new RegExp(b.y), at);
  });
  assert.equal(rubyWord("楽しい", "たのしい"), "<ruby>楽<rt>たの</rt></ruby>しい");
  assert.match(stepView({ pair: [{ k: "待", y: "ま", m: "まつ" }, { k: "持", y: "も", m: "もつ" }] }), /is-right.*待.*is-wrong.*持/);
});
