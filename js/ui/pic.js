// 絵（assets/*.webp）を出す。読めないときは、色つきの簡単な絵に落とす。
import { h, s } from "./dom.js";

function blob(color, size, mark) {
  return s(
    "svg",
    {
      viewBox: "0 0 100 100",
      width: size,
      height: size,
      "aria-hidden": "true",
    },
    s("ellipse", {
      cx: 50,
      cy: 58,
      rx: 38,
      ry: 34,
      fill: color,
      stroke: "#ffffff",
      "stroke-width": 6,
    }),
    s("ellipse", {
      cx: 50,
      cy: 58,
      rx: 38,
      ry: 34,
      fill: "none",
      stroke: "#47270b",
      "stroke-width": 2.5,
    }),
    s("circle", { cx: 37, cy: 52, r: 6, fill: "#2b1a0a" }),
    s("circle", { cx: 63, cy: 52, r: 6, fill: "#2b1a0a" }),
    s("path", {
      d: "M40 70 Q50 78 60 70",
      fill: "none",
      stroke: "#2b1a0a",
      "stroke-width": 3.5,
      "stroke-linecap": "round",
    }),
    mark
      ? s("text", {
          x: 50,
          y: 30,
          "text-anchor": "middle",
          "font-size": 22,
          "font-weight": 700,
          fill: "#47270b",
          text: mark,
        })
      : null,
  );
}

const svg = (size, ...kids) =>
  s(
    "svg",
    {
      viewBox: "0 0 100 100",
      width: size,
      height: size,
      "aria-hidden": "true",
    },
    ...kids,
  );
const INK = "#47270b";

// 宝箱（絵が無いとき）
function chestSvg(open, size) {
  const line = { stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" };
  return svg(
    size,
    open
      ? s("path", { d: "M22 44 L50 6 L78 44 Z", fill: "#fff3b0", opacity: 0.9 })
      : null,
    open
      ? s("path", {
          d: "M14 40 L20 18 L80 18 L86 40 Z",
          fill: "#8a5a2b",
          ...line,
        })
      : s("path", {
          d: "M14 50 Q14 24 50 24 Q86 24 86 50 Z",
          fill: "#b9824a",
          ...line,
        }),
    open
      ? s("rect", {
          x: 18,
          y: 38,
          width: 64,
          height: 10,
          fill: "#ffd76a",
          ...line,
        })
      : null,
    s("rect", {
      x: 14,
      y: 48,
      width: 72,
      height: 40,
      rx: 4,
      fill: "#b9824a",
      ...line,
    }),
    s("rect", { x: 14, y: 48, width: 72, height: 8, fill: "#e8b84a", ...line }),
    s("rect", {
      x: 43,
      y: 50,
      width: 14,
      height: 18,
      rx: 3,
      fill: "#ffd76a",
      ...line,
    }),
  );
}

// 光のかけら（絵が無いとき）
function shardSvg(size) {
  return svg(
    size,
    s("path", {
      d: "M50 6 L80 40 L50 94 L20 40 Z",
      fill: "#9be7ff",
      stroke: "#ffffff",
      "stroke-width": 7,
      "stroke-linejoin": "round",
    }),
    s("path", {
      d: "M50 6 L80 40 L50 94 L20 40 Z",
      fill: "#9be7ff",
      stroke: "#2a6f8f",
      "stroke-width": 3,
      "stroke-linejoin": "round",
    }),
    s("path", {
      d: "M50 6 L50 94 M20 40 L80 40",
      stroke: "#e6fbff",
      "stroke-width": 2.5,
      fill: "none",
    }),
  );
}

// names は「先に試す順」。どれも読めなければ簡単な絵（draw があればそれ）。
export function pic(
  names,
  size,
  color = "#8fc7a0",
  mark = "",
  cls = "",
  draw = null,
) {
  const list = [].concat(names);
  const wrap = h("span", { class: "pic " + cls });
  const img = h("img", { alt: "", height: size });
  let i = 0;
  img.addEventListener("error", () => {
    i += 1;
    if (i < list.length) img.src = `./assets/${list[i]}.webp`;
    else wrap.replaceChildren(draw ? draw(size) : blob(color, size, mark));
  });
  img.src = `./assets/${list[0]}.webp`;
  wrap.append(img);
  return wrap;
}

const ENEMY_COLOR = {
  math: "#f2a65a",
  kanji: "#b79cf0",
  rika: "#7cc6a4",
  shakai: "#e8b45c",
};
// 理科・社会の敵の絵がまだ無いあいだは、算数・漢字の絵を借りる
const BORROW = { rika: "math", shakai: "kanji" };
export const enemyName = (grade, subject) => `enemy-g${grade}-${subject}`;
export const bossName = (grade) => `boss-g${grade}`;
// その学年の絵がまだ無いときは、1・2年の絵を借りる
const loan = (grade, subject) => enemyName(grade % 2 ? 1 : 2, subject);
export const enemyPic = (grade, sub, boss, size) => {
  const subject = BORROW[sub] ?? sub;
  return enemyPicOf(grade, subject, boss, size, ENEMY_COLOR[sub]);
};
// 3Dの舞台で使う絵の名前（先に試す順）
export const enemyNames = (grade, sub, boss) => {
  const subject = BORROW[sub] ?? sub;
  const list = [enemyName(grade, subject), loan(grade, subject)];
  return boss ? [bossName(grade), ...list] : list;
};
const enemyPicOf = (grade, subject, boss, size, color) =>
  boss
    ? pic(
        [bossName(grade), enemyName(grade, subject), loan(grade, subject)],
        size,
        "#e2574c",
        "★",
        "pic-boss",
      )
    : pic(
        [enemyName(grade, subject), loan(grade, subject)],
        size,
        color,
        "",
        "pic-enemy",
      );
export const nakamaPic = (n, size) =>
  pic(`nakama-${n}`, size, "#ffd76a", "", "pic-nakama");
export const chestPic = (open, size) =>
  pic(open ? "chest-open" : "chest-closed", size, "", "", "pic-chest", (z) =>
    chestSvg(open, z),
  );
export const shardPic = (size) =>
  pic("shard", size, "", "", "pic-shard", shardSvg);
