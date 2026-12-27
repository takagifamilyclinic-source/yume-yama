import { test } from "node:test";
import assert from "node:assert/strict";
import { UPPER_SKILLS, generateUpper } from "../js/math-gen-upper.js";
import { buildUnitSession } from "../js/session.js";
import { unitsOf, KANJI_BY_GRADE } from "../js/units.js";
import { KANJI_G1 } from "../data/kanji/g1.js";
import { KANJI_G2 } from "../data/kanji/g2.js";
import { KANJI_G3 } from "../data/kanji/g3.js";
import { seeded } from "./helpers.mjs";

const OK = new Set([...KANJI_G1, ...KANJI_G2, ...KANJI_G3].map((k) => k.kanji));
const KANJI = /[一-鿿]/;

test("5・6年の算数：どの問題も答えが決まり、文の漢字は小3まで", () => {
  for (const skill of UPPER_SKILLS)
    for (let seed = 1; seed <= 300; seed++) {
      const q = generateUpper(skill, seeded(seed));
      assert.ok(q.text && q.explanation, skill);
      for (const ch of q.text + q.explanation)
        if (KANJI.test(ch)) assert.ok(OK.has(ch), `${skill}: ${ch} / ${q.text}`);
      assert.ok(!/NaN|undefined|Infinity/.test(q.text + q.explanation), `${skill}: ${q.text} / ${q.explanation}`);
      if (q.choices) {
        assert.equal(q.choices.length, 4, `${skill}: ${q.text}`);
        assert.equal(new Set(q.choices).size, 4);
        assert.equal(q.choices.filter((c) => c === q.answer).length, 1);
        // 同じ大きさの選択肢が2つ無い
        const val = (s) => { const [n, d = "1"] = s.split("/"); return Number(n) / Number(d); };
        const vals = q.choices.map(val);
        for (let i = 0; i < 4; i++)
          for (let j = i + 1; j < 4; j++)
            assert.ok(Math.abs(vals[i] - vals[j]) > 1e-9, `${skill}: ${q.choices}`);
      } else {
        assert.equal(typeof q.answer, "number");
        assert.ok(Number.isFinite(q.answer) && q.answer > 0, `${skill}: ${q.text}`);
        if (!q.decimal) assert.ok(Number.isInteger(q.answer), `${skill}: ${q.text} = ${q.answer}`);
        // キーパッドで打った文字と一致する（小数は2けたまで）
        assert.equal(String(Number(String(q.answer))), String(q.answer));
        assert.ok(String(q.answer).length <= 8, `${skill}: ${q.answer}`);
        assert.ok(/^\d+(\.\d{1,2})?$/.test(String(q.answer)), `${skill}: ${q.answer}`);
      }
    }
});

test("5・6年の算数：答えを別の計算で確かめる（抜き取り）", () => {
  for (let seed = 1; seed <= 200; seed++) {
    let q = generateUpper("dec-div", seeded(seed));
    let m = q.text.match(/^([\d.]+) ÷ ([\d.]+)/);
    assert.ok(Math.abs(Number(m[1]) / Number(m[2]) - q.answer) < 1e-9, q.text);
    q = generateUpper("dec-mul", seeded(seed));
    m = q.text.match(/^([\d.]+) × ([\d.]+)/);
    assert.ok(Math.abs(Number(m[1]) * Number(m[2]) - q.answer) < 1e-9, q.text);
    q = generateUpper("average", seeded(seed));
    const vals = q.text.split(" の")[0].split("、").map(Number);
    assert.equal(vals.reduce((a, b) => a + b, 0) / vals.length, q.answer);
    assert.ok(vals.every((v) => v > 0), q.text);
    q = generateUpper("frac-mul", seeded(seed));
    m = q.text.match(/^(\d+)\/(\d+) × (\d+)\/(\d+)/).slice(1).map(Number);
    const [n, d = "1"] = q.answer.split("/");
    assert.ok(Math.abs((m[0] * m[2]) / (m[1] * m[3]) - Number(n) / Number(d)) < 1e-9, q.text);
    q = generateUpper("frac-div", seeded(seed));
    m = q.text.match(/^(\d+)\/(\d+) ÷ (\d+)\/(\d+)/).slice(1).map(Number);
    const [n2, d2 = "1"] = q.answer.split("/");
    assert.ok(Math.abs((m[0] * m[3]) / (m[1] * m[2]) - Number(n2) / Number(d2)) < 1e-9, q.text);
    q = generateUpper("frac-add", seeded(seed));
    m = q.text.match(/^(\d+)\/(\d+) ([+−]) (\d+)\/(\d+)/);
    const lhs = Number(m[1]) / Number(m[2]) + (m[3] === "+" ? 1 : -1) * (Number(m[4]) / Number(m[5]));
    const [n3, d3 = "1"] = q.answer.split("/");
    assert.ok(Math.abs(lhs - Number(n3) / Number(d3)) < 1e-9, q.text);
    q = generateUpper("percent", seeded(seed));
    q = generateUpper("data", seeded(seed));
    if (q.text.includes("多く")) {
      const xs = q.text.split(" の")[0].split("、").map(Number);
      const cnt = (v) => xs.filter((x) => x === v).length;
      assert.ok(xs.every((x) => x === q.answer || cnt(x) < cnt(q.answer)), q.text);
    }
  }
});

test("5・6年：算数も漢字も単元ごとに10問つくれる", () => {
  for (const g of [5, 6]) {
    assert.ok(unitsOf(g, "math").filter((u) => u.available).length >= 10);
    for (const s of ["math", "kanji"])
      for (const u of unitsOf(g, s).filter((x) => x.available)) {
        const qs = buildUnitSession(u.id, 10, seeded(g * 7));
        assert.equal(qs.length, 10);
        for (const q of qs)
          if (q.kind === "choice") {
            // 「偶数? 奇数?」のように 答えが2つしか無いものは 2つ
            assert.ok(q.choices.length >= 2 && q.choices.length <= 4, `${u.id}: ${q.text}`);
            assert.equal(new Set(q.choices).size, q.choices.length, `${u.id}: ${q.text}`);
            assert.ok(q.choices.includes(q.answer));
          }
      }
  }
});

test("5・6年の漢字：字数は配当表どおり（193字・191字）で、読みはひらがな", () => {
  assert.equal(KANJI_BY_GRADE[5].length, 193);
  assert.equal(KANJI_BY_GRADE[6].length, 191);
  const all = new Set();
  for (const g of [1, 2, 3, 4, 5, 6])
    for (const k of KANJI_BY_GRADE[g]) {
      assert.ok(!all.has(k.kanji), `重複: ${k.kanji}`);
      all.add(k.kanji);
    }
  for (const g of [5, 6])
    for (const k of KANJI_BY_GRADE[g]) {
      assert.equal(k.grade, g);
      assert.ok(k.yomi.length >= 1);
      for (const y of k.yomi) assert.match(y, /^[ぁ-んー]+$/, k.kanji);
    }
});
