// 計算メモの「ひっ算の 形」
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseHissan, layoutHissan } from "../js/hissan.js";
import { UNITS } from "../js/units.js";
import { buildUnitSession } from "../js/session.js";
import { STRINGS } from "../js/strings.js";

test("たし算・ひき算・かけ算・わり算の 文を 読める", () => {
  assert.deepEqual(parseHissan("233 + 179 = ?"), { a: "233", op: "+", b: "179" });
  assert.deepEqual(parseHissan("349 - 258 = ?"), { a: "349", op: "−", b: "258" });
  assert.deepEqual(parseHissan("98 × 9 = ?"), { a: "98", op: "×", b: "9" });
  assert.deepEqual(parseHissan("133 ÷ 19 = ?"), { a: "133", op: "÷", b: "19" });
});

test("1けたどうし・小数・文の 問題は ひっ算に しない", () => {
  assert.equal(parseHissan("5 + 4 = ?"), null);
  assert.equal(parseHissan("6.9 × 7 = ?"), null);
  assert.equal(parseHissan("40人の うち 6人は 何%?"), null);
});

test("たて書きは 右そろえ・記号は 2だんめの 左・線は 2だんめの 下", () => {
  const L = layoutHissan(parseHissan("98 × 9 = ?"));
  const at = (r, c) => L.cells.find((x) => x.row === r && x.col === c)?.ch;
  // 右はしの 列が そろう
  assert.equal(at(1, 3), "8");
  assert.equal(at(2, 3), "9");
  assert.equal(at(1, 2), "9");
  assert.equal(at(2, 1), "×");
  assert.deepEqual(L.lines, [{ row: 2, from: 1, to: 4, edge: "bottom" }]);
});

test("わり算は 19)133 の 形で、わられる数の 上に 線", () => {
  const L = layoutHissan(parseHissan("133 ÷ 19 = ?"));
  const row2 = L.cells.filter((x) => x.row === 2).map((x) => x.ch).join("");
  assert.equal(row2, "19133");
  assert.deepEqual(L.bracket, { row: 2, col: 3 });
  assert.deepEqual(L.lines, [{ row: 2, from: 3, to: 6, edge: "top" }]);
});

test("3・4年の 大きい 数の 問題は ひっ算の 形に できる", () => {
  for (const id of ["math-g3-add3", "math-g3-sub3", "math-g3-mul21", "math-g4-big", "math-g4-div2", "math-g4-mul22"])
    // 文章題は 式を 自分で 立てる（形は 出さない）。計算だけの問題は 全部 形に できる
    for (const q of buildUnitSession(id, 20).filter((x) => x.text.endsWith(" = ?"))) {
      const L = layoutHissan(parseHissan(q.text));
      assert.ok(L, `${id}: ${q.text}`);
      // ます目 7だん・はばは 12ますに おさまる
      assert.ok(L.cols <= 12 && L.rows <= 7, `${id}: ${q.text}`);
    }
  assert.ok(UNITS.some((u) => u.id === "math-g4-div2"));
});

test("計算メモの 文が ある", () => {
  for (const k of ["memo.title", "memo.hissan", "memo.undo", "memo.clear"]) assert.ok(STRINGS[k], k);
});
