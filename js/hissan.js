// 計算メモの「ひっ算の 形」（純粋）。問題の文から、ます目に 置く 字を 決める。
// 対応：整数どうしの たし算・ひき算・かけ算・わり算（「a op b = ?」の形だけ）。

const OPS = { "+": "+", "-": "−", "−": "−", "×": "×", "÷": "÷" };

// "233 + 179 = ?" → { a: "233", op: "+", b: "179" }。対応しない形は null
export function parseHissan(text) {
  const m = /^\s*(\d+)\s*([+\-−×÷])\s*(\d+)\s*=\s*\?\s*$/.exec(String(text));
  if (!m) return null;
  const [, a, raw, b] = m;
  const op = OPS[raw];
  // 1けたどうしは ひっ算に しない（九九や くり上がりの ない たし算）
  if (a.length < 2 && b.length < 2) return null;
  return { a, op, b };
}

// ます目の 字の ならび。cells: {row, col, ch}[]、lines: 線、bracket: わり算の かっこ。
// row・col は 0 から。左上に 1ます あける。
export function layoutHissan(p) {
  if (!p) return null;
  const cells = [];
  const put = (row, col, s) =>
    [...s].forEach((ch, i) => cells.push({ row, col: col + i, ch }));

  if (p.op === "÷") {
    // 19)133 の形。上の 行は 答えを 書く ところ
    const c0 = 1;
    put(2, c0, p.b);
    const dc = c0 + p.b.length; // わられる数の 1けためのます
    put(2, dc, p.a);
    return {
      cells,
      lines: [{ row: 2, from: dc, to: dc + p.a.length, edge: "top" }],
      bracket: { row: 2, col: dc },
      cols: dc + p.a.length + 1,
      rows: 7,
    };
  }

  const w = Math.max(p.a.length, p.b.length);
  const right = 1 + 1 + w; // 記号の ます＋数の はば（右はしの 次の 列）
  put(1, right - p.a.length, p.a);
  put(2, right - p.b.length, p.b);
  cells.push({ row: 2, col: 1, ch: p.op });
  return {
    cells,
    lines: [{ row: 2, from: 1, to: right, edge: "bottom" }],
    bracket: null,
    cols: right + 1,
    rows: 6,
  };
}
