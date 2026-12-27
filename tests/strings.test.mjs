import { test } from "node:test";
import assert from "node:assert/strict";
import { STRINGS, t, unitLabel, dateLabel, softStop } from "../js/strings.js";
import { unitById } from "../js/units.js";
import { KANJI_G1 } from "../data/kanji/g1.js";
import { KANJI_G2 } from "../data/kanji/g2.js";
import { KANJI_G3 } from "../data/kanji/g3.js";

const KANJI = /[一-鿿]/;
const upToG3 = new Set(
  [...KANJI_G1, ...KANJI_G2, ...KANJI_G3].map((k) => k.kanji),
);

test("全キーにlowとmidがある", () => {
  for (const [k, v] of Object.entries(STRINGS)) {
    assert.equal(typeof v.low, "string", k);
    assert.equal(typeof v.mid, "string", k);
    assert.ok(v.low && v.mid, k);
  }
});

test("lowには漢字が1字もない", () => {
  for (const [k, v] of Object.entries(STRINGS))
    assert.ok(!KANJI.test(v.low), `${k}: ${v.low}`);
});

test("midで<ruby>の外にある漢字はすべて小1〜小3の配当漢字", () => {
  for (const [k, v] of Object.entries(STRINGS)) {
    const bare = v.mid.replace(/<ruby>.*?<\/ruby>/g, "");
    for (const ch of bare)
      if (KANJI.test(ch)) assert.ok(upToG3.has(ch), `${k}: 「${ch}」は小4以上`);
  }
});

test("midのrubyにはふりがな(rt)がある", () => {
  for (const [k, v] of Object.entries(STRINGS))
    for (const m of v.mid.matchAll(/<ruby>(.*?)<\/ruby>/g))
      assert.ok(/<rt>[ぁ-ん]+<\/rt>/.test(m[1]), k);
});

test("lowとmidで差し込みの名前が同じ", () => {
  const names = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
  for (const [k, v] of Object.entries(STRINGS))
    assert.deepEqual(names(v.low), names(v.mid), k);
});

test("学年1・2はlow、3以上はmid", () => {
  assert.equal(t("subject.math", 1), "さんすう");
  assert.equal(t("subject.math", 2), "さんすう");
  assert.equal(t("subject.math", 3), "算数");
  assert.equal(t("subject.math", 6), "算数");
});

test("知らないキーは例外", () => assert.throws(() => t("nope", 1)));

test("varsの値はエスケープされる", () => {
  const s = t("home.fresh", 3, { unit: '<b onclick="x">&' });
  assert.ok(!s.includes("<b"));
  assert.ok(s.includes("&lt;b"));
  assert.ok(s.includes("&amp;"));
});

test("ゆめのやまの但し書きがある", () => {
  assert.equal(t("yama.caveat", 1).replaceAll("\u200b", ""), "これは めやす。きまっては いない。");
});

test("「、」「。」の あとに、折り返してよい 見えない切れ目が 入る（Safari 用）", () => {
  assert.equal(softStop("もんだいは、3にちご、7にちごにも。"), "もんだいは、\u200b3にちご、\u200b7にちごにも。");
  // 空白・記号・タグの 前には 入れない
  assert.equal(softStop("はい、 どうぞ。」と。）<b>"), "はい、 どうぞ。」と。）<b>");
  assert.equal(softStop("おわり。<b>"), "おわり。<b>");
});

test("unitLabelとdateLabel", () => {
  const u = unitById("math-g3-div");
  assert.equal(unitLabel(u, 1), "わりざん");
  assert.equal(unitLabel(u, 3), "わり算");
  assert.equal(dateLabel("2026-12-09", 1), "12がつ9にち");
  assert.equal(dateLabel("2026-12-09", 3), "12月9日");
});
