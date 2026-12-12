// 計算メモ：ます目の 紙に 指で 書ける。問題ごとに 白紙に もどる。記録には 何も 残さない。
import { h } from "./dom.js";
import { t } from "../strings.js";
import { parseHissan, layoutHissan } from "../hissan.js";

const CELL = 44; // ます目 1つの 大きさ（CSSピクセル）
const HEIGHT = CELL * 7;
const INK = "#1d3557";
const PRINT = "#7a8a99"; // ひっ算の 形で 置いた 字（自分で 書いた 字と 見分ける）

export function memoPad(q, g) {
  const parsed = q.kind === "number" ? parseHissan(q.text) : null;
  const canvas = h("canvas", {
    class: "memo-canvas",
    "aria-label": t("memo.title", g).replace(/<[^>]+>/g, ""),
  });
  const strokes = []; // [{x,y}][]
  let layout = null;
  let cur = null;
  let width = 0;
  let height = HEIGHT; // 横向きでは CSS で 高くなる

  function size() {
    const dpr = window.devicePixelRatio || 1;
    width = canvas.clientWidth || 320;
    height = canvas.clientHeight || HEIGHT;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function draw() {
    const c = canvas.getContext("2d");
    c.clearRect(0, 0, width, height);
    c.fillStyle = "#fffdf6";
    c.fillRect(0, 0, width, height);
    // ます目
    c.strokeStyle = "#d9e3ec";
    c.lineWidth = 1;
    c.beginPath();
    for (let x = CELL; x < width; x += CELL) {
      c.moveTo(x + 0.5, 0);
      c.lineTo(x + 0.5, height);
    }
    for (let y = CELL; y < height; y += CELL) {
      c.moveTo(0, y + 0.5);
      c.lineTo(width, y + 0.5);
    }
    c.stroke();
    if (layout) drawLayout(c);
    c.strokeStyle = INK;
    c.lineWidth = 3.5;
    c.lineCap = "round";
    c.lineJoin = "round";
    for (const s of strokes) {
      c.beginPath();
      s.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)));
      if (s.length === 1) c.lineTo(s[0].x + 0.1, s[0].y);
      c.stroke();
    }
  }

  function drawLayout(c) {
    c.fillStyle = PRINT;
    c.font = `700 ${Math.round(CELL * 0.72)}px ${getComputedStyle(canvas).fontFamily || "sans-serif"}`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    for (const { row, col, ch } of layout.cells)
      c.fillText(ch, col * CELL + CELL / 2, row * CELL + CELL / 2 + 2);
    c.strokeStyle = PRINT;
    c.lineWidth = 3;
    c.lineCap = "round";
    c.beginPath();
    for (const ln of layout.lines) {
      const y = (ln.edge === "top" ? ln.row : ln.row + 1) * CELL;
      c.moveTo(ln.from * CELL + 2, y);
      c.lineTo(ln.to * CELL - 2, y);
    }
    c.stroke();
    if (layout.bracket) {
      // わり算の「)」
      const x = layout.bracket.col * CELL;
      const y0 = layout.bracket.row * CELL;
      c.beginPath();
      c.moveTo(x - 2, y0);
      c.quadraticCurveTo(x + 10, y0 + CELL / 2, x - 2, y0 + CELL);
      c.stroke();
    }
  }

  const pos = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  canvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    canvas.setPointerCapture?.(e.pointerId);
    cur = [pos(e)];
    strokes.push(cur);
    draw();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!cur) return;
    e.preventDefault();
    cur.push(pos(e));
    draw();
  });
  const end = () => (cur = null);
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);

  const btn = (key, onClick, extra = "") =>
    h("button", {
      class: "memo-btn" + extra,
      type: "button",
      html: t(key, g),
      onClick,
    });

  const tools = h(
    "div",
    { class: "memo-tools" },
    parsed
      ? btn(
          "memo.hissan",
          () => {
            layout = layoutHissan(parsed);
            draw();
          },
          " is-main",
        )
      : null,
    btn("memo.undo", () => {
      strokes.pop();
      draw();
    }),
    btn("memo.clear", () => {
      strokes.length = 0;
      layout = null;
      draw();
    }),
  );

  const box = h(
    "section",
    { class: "memo" },
    h("p", { class: "memo-title", html: t("memo.title", g) }),
    canvas,
    tools,
  );
  // 画面に 入ってから 大きさを 決める
  requestAnimationFrame(size);
  const ro =
    typeof ResizeObserver === "function" ? new ResizeObserver(size) : null;
  ro?.observe(canvas);
  return box;
}
