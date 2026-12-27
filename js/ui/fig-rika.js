// 理科の図（SVG の文字列）。data/rika-g*.js の {t:…} を受け取って描く。画面に触らない。
// 問われている所（ア・？）は だいだい色。＋きょくと Nきょくは 赤、－きょくと Sきょくは 青で そろえる。
import { INK, ASK, RED, BLUE, n2, pt, pol, seq, line, poly, path, rect, circ, oval, text, ask, svg, place } from "./fig-base.js";

const KANA = ["ア", "イ", "ウ", "エ"];
const spin = (body, d, x, y) => `<g transform="rotate(${n2(d)} ${n2(x)} ${n2(y)})">${body}</g>`;
const G1 = "#7cc46a", G2 = "#3f8a42", SOIL = "#c79a6b", SOIL2 = "#8d6237", WATER = "#a9dcf0", WLINE = "#4a9fc6";
const arrow = (a, b, c = BLUE, w = 6) => { const d = Math.atan2(b[1] - a[1], b[0] - a[0]), p = (r, t) => [b[0] + r * Math.cos(d + t), b[1] + r * Math.sin(d + t)]; return line(a, p(w * 1.8, Math.PI), c, w) + poly([b, p(w * 3, Math.PI - 0.5), p(w * 3, Math.PI + 0.5)], c, c, 1); };
const flame = (x, y, s = 1) => place(`<g transform="scale(${s})">${path("M0 0C-15 -8 -11 -22 -3 -36C1 -26 14 -20 11 -7C9 -1 5 1 0 0Z", "#ff9a3c", "#e2483d", 2)}${path("M0 -1C-6 -5 -4 -13 1 -19C5 -12 8 -4 0 -1Z", "#ffe27a", "none", 0)}</g>`, x, y);

// ---- 植物 ----
const leaf = (x, y, l, a, c = G1, d = G2) => spin(path(`M${x} ${y}C${x + l * 0.3} ${y - l * 0.34} ${x + l * 0.75} ${y - l * 0.26} ${x + l} ${y}C${x + l * 0.75} ${y + l * 0.26} ${x + l * 0.3} ${y + l * 0.34} ${x} ${y}Z`, c, d, 2.5) + line([x + l * 0.12, y], [x + l * 0.82, y], d, 1.8), a, x, y);
// 子葉＝丸くて ふちが なめらか。本葉＝先が とがり、ふちが ぎざぎざ（ヒマワリ）
const coty = (x, y, l, a) => spin(path(`M${x} ${y}C${n2(x + l * 0.12)} ${n2(y - l * 0.4)} ${x + l} ${n2(y - l * 0.46)} ${x + l} ${y}C${x + l} ${n2(y + l * 0.46)} ${n2(x + l * 0.12)} ${n2(y + l * 0.4)} ${x} ${y}Z`, "#c3eab0", G2, 2.5), a, x, y);
const honba = (x, y, l, a) => { const w = (t) => l * 0.36 * Math.sin(Math.PI * t ** 0.72), side = (s) => seq(5, (i) => { const t = (i + 0.7) / 5.6; return [[x + l * t, y + s * w(t)], [x + l * (t + 0.09), y + s * w(t + 0.09) * 0.7]]; }).flat(), up = side(-1), dn = side(1).reverse(); return spin(poly([[x, y], ...up, [x + l, y], ...dn], G1, G2, 2.5) + line([x + l * 0.1, y], [x + l * 0.86, y], G2, 1.8) + [0.34, 0.56].map((t) => path(`M${n2(x + l * t)} ${y}l${n2(l * 0.14)} ${n2(-l * 0.16)}M${n2(x + l * t)} ${y}l${n2(l * 0.14)} ${n2(l * 0.16)}`, "none", G2, 1.4)).join(""), a, x, y); };
const roots = (x, y, s = 1) => place(`<g transform="scale(${s})">${path("M0 0V34M0 6C-10 12 -16 20 -22 32M0 6C10 12 16 20 22 32M0 16C-6 22 -9 30 -11 40M0 16C6 22 9 30 11 40", "none", "#f3e3c0", 5)}${path("M0 0V34M0 6C-10 12 -16 20 -22 32M0 6C10 12 16 20 22 32M0 16C-6 22 -9 30 -11 40", "none", "#b98f58", 1.6)}</g>`, x, y);
const sunflower = (x, y, r) => seq(14, (i) => { const p = pol(x, y, r, (i * 360) / 14); return spin(oval(p[0], p[1], r * 0.52, r * 0.26, "#ffc93c", "#c98a12", 2), (i * 360) / 14, p[0], p[1]); }).join("") + circ(x, y, r * 0.74, "#8a5a2e", "#5f3a17", 2.5) + seq(8, (i) => { const p = pol(x, y, r * 0.42, i * 45); return circ(p[0], p[1], 2, "#d9a866", "none", 0); }).join("");
const ground = (W, y, H) => rect(0, y, W, H - y, SOIL, "none", 0) + line([0, y], [W, y], SOIL2, 4);
// 育つ じゅん 0=たね 1=子葉 2=葉が ふえる 3=花 4=実
function sodachi(k, W = 150, H = 172) {
  const x = W / 2, y = H - 40, o = [ground(W, y, H)];
  if (k === 0) o.push(spin(oval(x, y + 19, 9, 14, "#4d4038", "#251d18", 2.5) + line([x - 3, y + 10], [x - 3, y + 28], "#e9e0d2", 2) + line([x + 3, y + 10], [x + 3, y + 28], "#e9e0d2", 2), 60, x, y + 19));
  else {
    o.push(roots(x, y, k > 1 ? 0.9 : 0.6));
    const top = [0, y - 34, y - 78, y - 92, y - 92][k];
    o.push(line([x, y], [x, top], G2, k > 1 ? 7 : 5));
    if (k === 1) o.push(coty(x, top, 36, -24), coty(x, top, 36, 204));
    else {
      o.push(leaf(x, y - 26, 42, -22), leaf(x, y - 26, 42, 202), leaf(x, y - 52, 38, -30), leaf(x, y - 52, 38, 210));
      if (k === 2) o.push(leaf(x, top, 28, -52), leaf(x, top, 28, 232));
      if (k === 3) o.push(sunflower(x, top + 2, 21));
      if (k === 4) o.push(spin(circ(x, top + 6, 19, "#7a5632", "#4a2f17", 3) + seq(3, (i) => seq(3, (j) => oval(x - 9 + i * 9, top - 3 + j * 9, 2.6, 4, "#2b2320", "#e9e0d2", 1)).join("")).join("") + seq(9, (i) => { const p = pol(x, top + 6, 21, i * 40), q = pol(x, top + 6, 29, i * 40 + 8); return line(p, q, "#a88a4a", 4); }).join(""), 14, x, top + 6));
    }
  }
  return `<clipPath id="sd${k}"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10"/></clipPath><g clip-path="url(#sd${k})">${rect(0, 0, W, H, "#e8f6fb", "none", 0)}${o.join("")}</g>` + rect(1.5, 1.5, W - 3, H - 3, "none", "#cdbf9d", 3, 10);
}

// ---- 虫（上から見た すがた。まん中が 0,0） ----
const legs = (list, c = INK, w = 4) => list.map(([x1, y1, x2, y2, x3, y3]) => [1, -1].map((s) => path(`M${s * x1} ${y1}L${s * x2} ${y2}L${s * x3} ${y3}`, "none", c, w)).join("")).join("");
const eyes = (x, y, r = 2.6) => circ(-x, y, r, "#fff", INK, 1.5) + circ(x, y, r, "#fff", INK, 1.5);
const MUSHI = {
  ari: legs([[7, -10, 30, -26, 38, -44], [8, -4, 36, -4, 50, 6], [7, 3, 30, 22, 38, 42]]) + path("M-5 -40L-16 -56L-26 -58M5 -40L16 -56L26 -58", "none", INK, 3.5) + oval(0, 32, 17, 24, "#5b4038", "#2b1d18", 3) + oval(0, -4, 10, 15, "#7a564a", "#2b1d18", 3) + oval(0, -32, 14, 14, "#5b4038", "#2b1d18", 3) + eyes(8, -36),
  kumo: legs([[8, -14, 30, -40, 26, -60], [10, -10, 44, -24, 56, -42], [10, -4, 46, 6, 58, 26], [8, 0, 30, 28, 32, 56]]) + oval(0, 26, 22, 27, "#8a6bb8", "#3f2c63", 3) + path("M-8 14L0 24L8 14M-10 28L0 38L10 28", "none", "#d9c8f2", 3.5) + oval(0, -12, 14, 16, "#6b4e97", "#3f2c63", 3) + circ(-5, -21, 2.6, "#fff", INK, 1.2) + circ(5, -21, 2.6, "#fff", INK, 1.2),
  dango: seq(7, (i) => [1, -1].map((s) => line([s * 20, -26 + i * 9], [s * 34, -28 + i * 10], INK, 3.5)).join("")).join("") + path("M-6 -40L-14 -56M6 -40L14 -56", "none", INK, 3.5) + path("M0 -46C26 -44 32 -14 28 14C24 40 10 48 0 48C-10 48 -24 40 -28 14C-32 -14 -26 -44 0 -46Z", "#6d7590", "#2c3247", 3) + seq(8, (i) => path(`M${-26 + Math.abs(i - 3.5) * 2} ${-26 + i * 9}Q0 ${-18 + i * 9} ${26 - Math.abs(i - 3.5) * 2} ${-26 + i * 9}`, "none", "#2c3247", 2.4)).join(""),
  mukade: seq(13, (i) => [1, -1].map((s) => path(`M${s * 8} ${-46 + i * 8}L${s * 26} ${-50 + i * 8.4}`, "none", "#d98a2b", 3.5)).join("")).join("") + path("M-5 -54L-18 -66M5 -54L18 -66", "none", "#d98a2b", 3) + rect(-10, -48, 20, 106, "#5b3a2e", "#2b1d18", 3, 9) + seq(12, (i) => line([-9, -40 + i * 8], [9, -40 + i * 8], "#2b1d18", 2)).join("") + circ(0, -52, 11, "#c65a35", "#2b1d18", 3) + eyes(5, -55, 2.2),
  cho: [1, -1].map((s) => path(`M${s * 5} -14C${s * 20} -58 ${s * 62} -54 ${s * 60} -26C${s * 58} -4 ${s * 28} 0 ${s * 5} -2Z`, "#fff", "#8a94ad", 3) + path(`M${s * 5} 2C${s * 30} 0 ${s * 52} 14 ${s * 44} 36C${s * 34} 52 ${s * 10} 32 ${s * 5} 12Z`, "#fff", "#8a94ad", 3) + circ(s * 38, -26, 5, "#4c5670", "none", 0) + path(`M${s * 60} -34C${s * 58} -48 ${s * 46} -51 ${s * 40} -49C${s * 48} -44 ${s * 56} -40 ${s * 60} -34Z`, "#4c5670", "#4c5670", 1)).join("") + legs([[5, -17, 17, -28, 24, -42], [6, -10, 24, -12, 36, -4], [5, -3, 18, 10, 24, 27]], INK, 2.8) + path("M-3 -28L-14 -50M3 -28L14 -50", "none", INK, 3) + circ(-14, -51, 2.6, INK, INK, 0) + circ(14, -51, 2.6, INK, INK, 0) + oval(0, 18, 5.5, 22, "#6b7590", INK, 2.5) + oval(0, -10, 6.5, 11, "#8a94ad", INK, 2.5) + circ(0, -25, 7, "#6b7590", INK, 2.5),
  tombo: [1, -1].map((s) => spin(oval(s * 34, -20, 30, 7.5, "#d9f1fa", "#5a8fb0", 2.5), s * -9, 0, -20) + spin(oval(s * 32, -4, 28, 8, "#d9f1fa", "#5a8fb0", 2.5), s * 9, 0, -4)).join("") + rect(-4.5, 2, 9, 58, "#e2583d", "#8f2a22", 2.5, 4) + seq(5, (i) => line([-4, 12 + i * 9], [4, 12 + i * 9], "#8f2a22", 1.8)).join("") + legs([[6, -24, 17, -38, 22, -54], [8, -16, 28, -32, 38, -46], [7, -2, 20, 12, 28, 30]], INK, 2.8) + oval(0, -12, 9, 16, "#c9482f", "#8f2a22", 2.5) + circ(-7, -33, 8, "#4f8f5a", INK, 2.5) + circ(7, -33, 8, "#4f8f5a", INK, 2.5),
  kabuto: legs([[16, -14, 36, -26, 44, -44], [20, 4, 42, 6, 52, 20], [16, 20, 34, 36, 36, 54]], "#3a2218", 5) + path("M0 -40V-58M0 -56C-6 -62 -14 -62 -18 -68M0 -56C6 -62 14 -62 18 -68", "none", "#3a2218", 6) + path("M0 -22C22 -20 28 0 26 20C22 46 10 54 0 54C-10 54 -22 46 -26 20C-28 0 -22 -20 0 -22Z", "#8a4b2a", "#3a2218", 3) + line([0, -8], [0, 52], "#3a2218", 2.6) + path("M-20 -16C-18 -32 18 -32 20 -16C12 -8 -12 -8 -20 -16Z", "#6b3820", "#3a2218", 3) + rect(-9, -42, 18, 14, "#6b3820", "#3a2218", 3, 5) + path("M-14 6C-16 18 -12 34 -8 42", "none", "#c98a5e", 4),
};
export const MUSHI_KEYS = Object.keys(MUSHI);

// ---- 電気 ----
const cell = (x, y, plusLeft = true, s = 1) => place(`<g transform="scale(${plusLeft ? -s : s} ${s})">${rect(30, -7, 8, 14, "#cfd6e4", INK, 2.5, 2)}${rect(-32, -16, 62, 32, "#2f3b5c", INK, 3, 5)}${rect(8, -16, 22, 32, "#e2583d", INK, 3, 4)}</g><g transform="scale(${s})">${text(plusLeft ? -19 : 19, 1, "＋", 19, "#fff", "middle", false)}${text(plusLeft ? 20 : -20, 1, "－", 19, "#fff", "middle", false)}</g>`, x, y);
const bulb = (x, y, on, s = 1, power = 1) => place(`<g transform="scale(${s})">${on ? circ(0, -14, 26 + power * 6, "#fff2a8", "none", 0, `opacity=".${power > 1 ? 9 : 6}"`) + seq(8, (i) => { const a = pol(0, -14, 25 + power * 2, i * 45 + 22.5), b = pol(0, -14, 31 + power * 9, i * 45 + 22.5); return a[1] > 6 ? "" : line(a, b, "#ffb52e", 4); }).join("") : ""}${circ(0, -14, 19, on ? "#ffe45c" : "#eef2f7", INK, 3)}${path("M-7 -2L-5 -16L0 -9L5 -16L7 -2", "none", on ? "#e2583d" : "#8a94ad", 2.5)}${rect(-9, 3, 18, 14, "#c9a24a", INK, 2.5, 2)}${line([-9, 8], [9, 11], INK, 1.8)}${rect(-5, 17, 10, 5, "#8a94ad", INK, 2)}</g>`, x, y);
const wire = (d, c = "#2f9e58") => path(d, "none", "#1f5c36", 6.5) + path(d, "none", c, 3.6);
// 3年の回路。k=ok / cut（切れている）/ same（同じ きょくに 2本）/ one（どう線が 1本だけ）/ open（スイッチが 開いている）/ close（スイッチを 入れた）
// どう線の はしは 電池の 下に もぐらせる（すき間が あると「切れている」に 見える）
function kairo(k, off) {
  const W = 180, H = 142, o = [];
  const L = "M58 106H18V34C18 20 62 20 82 40", R = "M116 106H162V34C162 20 118 20 98 40";
  if (k === "ok") o.push(wire(L), wire(R));
  if (k === "cut") o.push(wire(L), wire("M116 106H162V84"), wire("M162 52V34C162 20 118 20 98 40"), line([162, 81], [162, 76], "#c9803f", 3), line([162, 55], [162, 60], "#c9803f", 3));
  if (k === "same") o.push(wire("M58 111H18V34C18 20 62 20 82 40"), wire("M58 101H38V78C38 68 46 65 56 65H90V54"));
  if (k === "one") o.push(wire(R));
  if (k === "open" || k === "close") o.push(wire(L), wire("M116 106H162V88"), wire("M162 44V34C162 20 118 20 98 40"), line([162, 88], k === "open" ? [140, 52] : [162, 44], "#c98a2b", 6), circ(162, 88, 4.5, "#fff", INK, 2.5), circ(162, 44, 4.5, "#fff", INK, 2.5));
  o.push(cell(90, 106, true), bulb(90, 38, (k === "ok" || k === "close") && !off, 0.92));
  return svg(W, H + 16, place(o.join(""), 0, 16), "回路");
}
// 間に 物を はさむ
const MONO = {
  kugi: [42, path("M-34 -5H22L36 0L22 5H-34Z", "#9aa6bd", "#4c5670", 2.5) + rect(-40, -10, 7, 20, "#9aa6bd", "#4c5670", 2.5, 2)],
  wagomu: [40, oval(0, 0, 36, 10, "none", "#c98a4a", 6)], waribashi: [42, rect(-40, -7, 80, 6, "#ecc98f", "#a87139", 2, 2) + rect(-40, 2, 80, 6, "#ecc98f", "#a87139", 2, 2)],
  coin: [22, circ(0, 0, 19, "#c9803f", "#7d4a1c", 3) + text(0, 1, "10", 18, "#5f3510", "middle", false)], jogi: [44, rect(-42, -10, 84, 20, "#cfeef8", "#4a9fc6", 2.5, 2) + seq(11, (i) => line([-36 + i * 7, -10], [-36 + i * 7, i % 5 ? -4 : 0], "#4a9fc6", 1.8)).join("")],
  garasu: [18, path("M-16 -20H16L12 20H-12Z", "#e4f5fb", "#6cb6d6", 3) + line([-9, -12], [-7, 10], "#fff", 4)], arumi: [38, path("M-30 -8L-31 13L-23 9L-15 15L-6 10L3 16L12 10L21 15L30 10V-8Z", "#e8edf4", "#7d88a6", 2.5) + path("M-24 -3L-18 7M-13 -4L-9 8M1 -3L-3 7M8 -4L14 7M24 -3L19 8", "none", "#aab6ca", 2) + path("M-20 -2L-16 4M5 -3L8 3M20 -2L17 4", "none", "#fff", 2.4) + rect(-36, -20, 72, 14, "#cfd8e6", "#7d88a6", 2.5, 7) + line([-28, -16], [22, -16], "#fff", 3) + circ(29, -13, 4, "#b9812a", "#7d5128", 1.8)],
};
const NAME = { kugi: "鉄の くぎ", wagomu: "わゴム", waribashi: "わりばし", coin: "10円玉", jogi: "プラスチック", garasu: "ガラス", arumi: "アルミはく" };
function hasamu(k, on) {
  const [half, body] = MONO[k], g = half * 1.12;
  return svg(192, 150, wire(`M58 34H18V122H${n2(90 - g)}`) + wire(`M116 34H162V122H${n2(90 + g)}`) + cell(90, 34, true) + place(`<g transform="scale(1.12)">${body}</g>`, 90, 122) + circ(90 - g, 122, 4, "#fff", INK, 2.5) + circ(90 + g, 122, 4, "#fff", INK, 2.5) + bulb(162, 86, on, 0.62), "回路に はさむ もの");
}
// 4年の回路。one / choku（直列）/ hei（へい列）/ gyaku（2この 向きが 反対＝－極どうしが つながる）
function kairo2(k, off) {
  const o = [], W = 200, H = 168;
  const on = k !== "gyaku" && !off, pw = k === "choku" ? 2 : 1;
  if (k === "hei") {
    o.push(wire("M100 46C60 30 22 40 22 66V106H76"), wire("M22 106V146H76"), wire("M100 46C140 30 178 40 178 66V106H120"), wire("M178 106V146H120"));
    o.push(circ(22, 106, 4, INK, INK, 0), circ(178, 106, 4, INK, INK, 0), cell(100, 106, true, 0.82), cell(100, 146, true, 0.82));
  } else if (k === "one") o.push(wire("M100 46C60 30 22 40 22 66V122H72"), wire("M100 46C140 30 178 40 178 66V122H122"), cell(100, 122, true, 0.92));
  else o.push(wire("M100 46C60 30 14 40 14 66V122H38"), wire("M100 46C140 30 186 40 186 66V122H156"), wire("M84 122H116"), cell(63, 122, true, 0.86), cell(137, 122, k !== "gyaku", 0.86));
  o.push(bulb(100, 40, on, 0.92, pw === 2 ? 2 : 0.4));
  return svg(W, H + 18, place(o.join(""), 0, 18), "かん電池と 豆電球");
}

// ---- じしゃく ----
const mag = (x, y, l, r, w = 108, h = 34) => { // l・r は 左右の きょく（N・S・?。"" は 字を かくした 灰色）
  const c = (p) => (p === "N" ? "#e2583d" : p === "S" ? "#3d7fd0" : p ? "#fff" : "#c3c9d6"), part = (p, X, first) => rect(X, y - h / 2, w / 2, h, c(p), INK, 3, 3) + (p === "?" ? text(X + w / 4, y + 1, "？", 26, ASK, "middle", false) : text(X + w / 4, y + 1, p, 22, "#fff", "middle", false)) + (first ? "" : "");
  return part(l, x - w / 2, true) + part(r, x, false);
};
const clip = (x, y, a = 0) => spin(path(`M${x - 4} ${y + 14}V${y - 2}a4 4 0 0 1 8 0V${y + 18}a6 6 0 0 1 -12 0V${y - 4}`, "none", "#6b7590", 2.4), a, x, y);

// ---- 月 ----
function moon(k, x = 75, y = 70, r = 50) {
  const D = "#4a5784", L = "#ffe68a", o = [circ(x, y, r, D, "#7d8ab8", 2)];
  if (k === "man") o.push(circ(x, y, r, L, "#ffd34d", 2));
  if (k === "jogen") o.push(path(`M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}Z`, L, "#ffd34d", 2));
  if (k === "kagen") o.push(path(`M${x} ${y - r}A${r} ${r} 0 0 0 ${x} ${y + r}Z`, L, "#ffd34d", 2));
  if (k === "mika") o.push(path(`M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}A${n2(r * 1.22)} ${n2(r * 1.22)} 0 0 0 ${x} ${y - r}Z`, L, "#ffd34d", 2));
  return o.join("");
}
// ---- 星（実さいの 位置［赤経・赤い］から 場所を 計算した。明るいほど 大きい） ----
const STAR = {
  orion: { s: [[88.79, 7.41, 0.5, "#ff9a6b"], [81.28, 6.35, 1.6], [83.0, -0.3, 2.2], [84.05, -1.2, 1.7], [85.19, -1.94, 1.8], [78.63, -8.2, 0.1, "#cfe4ff"], [86.94, -9.67, 2.1], [83.78, 9.93, 3.4]], l: [[1, 2], [0, 7], [1, 7], [2, 3], [3, 4], [0, 4], [2, 5], [4, 6], [5, 6], [0, 1]] },
  sasori: { s: [[247.35, -26.43, 1.0, "#ff8a6b"], [240.08, -22.62, 2.3], [241.36, -19.81, 2.6], [239.71, -26.11, 2.9], [245.3, -25.59, 2.9], [248.97, -28.22, 2.8], [252.54, -34.29, 2.3], [252.97, -38.05, 3.0], [253.65, -42.36, 3.6], [258.04, -43.24, 3.3], [264.33, -43.0, 1.9], [265.62, -39.03, 2.4], [263.4, -37.1, 1.6]], l: [[2, 1], [1, 3], [1, 4], [4, 0], [0, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]] },
  hokuto: { s: [[165.93, 61.75, 1.8], [165.46, 56.38, 2.4], [178.46, 53.69, 2.4], [183.86, 57.03, 3.3], [193.51, 55.96, 1.8], [200.98, 54.93, 2.2], [206.89, 49.31, 1.9]], l: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]] },
  cassio: { s: [[2.29, 59.15, 2.3], [10.13, 56.54, 2.2], [14.18, 60.72, 2.5], [21.45, 60.24, 2.7], [28.6, 63.67, 3.4]], l: [[0, 1], [1, 2], [2, 3], [3, 4]] },
  natsu: { s: [[279.23, 38.78, 0.0, "#dbe9ff"], [310.36, 45.28, 1.3], [297.7, 8.87, 0.8]], l: [[0, 1], [1, 2], [2, 0]] },
};
export const STAR_KEYS = Object.keys(STAR);
// 天の一部を 平らに うつす（心しゃ図法）。北が上・東が左＝見上げた ときの 向き
function sky(k, W, H, turn = 0, m = 24) {
  const { s, l } = STAR[k], R = Math.PI / 180, v = s.map(([a, d]) => [Math.cos(d * R) * Math.cos(a * R), Math.cos(d * R) * Math.sin(a * R), Math.sin(d * R)]);
  const c = [0, 1, 2].map((i) => v.reduce((t, p) => t + p[i], 0)), n = Math.hypot(...c), a0 = Math.atan2(c[1], c[0]), d0 = Math.asin(c[2] / n);
  let q = s.map(([a, d]) => { const A = a * R - a0, D = d * R, z = Math.sin(d0) * Math.sin(D) + Math.cos(d0) * Math.cos(D) * Math.cos(A); return [-(Math.cos(D) * Math.sin(A)) / z, -(Math.cos(d0) * Math.sin(D) - Math.sin(d0) * Math.cos(D) * Math.cos(A)) / z]; });
  q = q.map(([x, y]) => [x * Math.cos(turn * R) - y * Math.sin(turn * R), x * Math.sin(turn * R) + y * Math.cos(turn * R)]);
  const xs = q.map((p) => p[0]), ys = q.map((p) => p[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys), f = Math.min((W - m * 2) / w, (H - m * 2) / h);
  const p = q.map(([x, y]) => [W / 2 + (x - (Math.min(...xs) + Math.max(...xs)) / 2) * f, H / 2 + (y - (Math.min(...ys) + Math.max(...ys)) / 2) * f]);
  const dust = seq(26, (i) => circ(8 + ((i * 97) % (W - 16)), 8 + ((i * 61) % (H - 16)), 0.9, "#8f9cc9", "none", 0)).join("");
  return { p, body: rect(1, 1, W - 2, H - 2, "#1f2b52", "#16203f", 2, 10) + dust + l.map(([a, b]) => line(p[a], p[b], "#6f7fb8", 2)).join("") + s.map(([, , g, col], i) => circ(p[i][0], p[i][1], 6.2 - g * 1.25, col ?? "#fff", "none", 0)).join("") };
}

// ---- 折れ線（1日の 気温） ----
const KION = { hare: [13, 16, 18, 20, 22, 23, 21], ame: [14, 14, 14.5, 15, 15, 14.5, 14], saka: [22, 20, 16, 13, 12, 15, 19], sagaru: [23, 21, 19, 17, 15, 13, 11] };
function kion({ k, at }) {
  const big = at != null, W = big ? 420 : 200, H = big ? 250 : 154, x0 = big ? 46 : 30, y0 = H - (big ? 46 : 24), h = big ? 176 : 106, y = (v) => y0 - ((v - 5) / 20) * h, dx = (W - x0 - 20) / 6, x = (i) => x0 + 6 + dx * i, v = KION[k];
  return svg(W, H, seq(big ? 21 : 5, (i) => { const t = big ? 5 + i : 5 + i * 5; return line([x0, y(t)], [W - 6, y(t)], t % 5 ? "#e7ecf5" : "#bcc6dc", t % 5 ? 1 : 1.8) + (t % 5 ? "" : text(x0 - 7, y(t), t, big ? 16 : 12, INK, "end", false)); }).join("") + ["9", "10", "11", "正午", "1", "2", "3"].map((s, i) => { const lab = ["9", "11", "1", "3"], hr = [9, 10, 11, 12, 1, 2, 3][i]; return line([x(i), y0], [x(i), y0 - h], "#dbe2ef", 1.2) + (big || i % 2 === 0 ? text(x(i), y0 + (big ? 17 : 12), big ? (hr === 12 ? "正午" : hr) : lab[i / 2], big ? 16 : 12, INK, "middle", false) : ""); }).join("") + line([x0, y0], [W - 6, y0], INK, 3) + line([x0, y0], [x0, y0 - h - 6], INK, 3) + text(x0 - 6, big ? 11 : 8, "℃", big ? 15 : 12, INK, "end", false) + path("M" + v.map((t, i) => pt([x(i), y(t)])).join(" L"), "none", RED, big ? 4 : 3.5) + v.map((t, i) => circ(x(i), y(t), big ? 5.5 : 4, RED, "#fff", 1.8)).join("") + (big ? text(x(1), y0 + 36, "午前", 15, "#6b7590", "middle", false) + text(x(5) - dx / 2, y0 + 36, "午後", 15, "#6b7590", "middle", false) + text(W - 4, y0 + 36, "（時）", 15, "#6b7590", "end", false) : ""), "気温の グラフ");
}

// ---- サクラの 1年 ----
function sakura(k) {
  const trunk = path("M66 140C72 108 68 92 60 78M84 140C80 108 88 92 98 74M75 108C74 84 78 70 76 56", "none", "#7a5240", 13) + path("M60 80L38 62M62 78L56 50M98 76L122 60M96 78L104 48M76 60L70 34M76 58L90 34", "none", "#7a5240", 6);
  const spots = [[40, 52], [62, 36], [86, 30], [110, 42], [126, 60], [30, 72], [54, 66], [78, 54], [102, 66], [120, 82], [42, 88], [92, 48]];
  const crown = (a, b, c) => spots.map(([x, y], i) => circ(x, y, 19, [a, b][i % 2], c, 1.6)).join("") + spots.map(([x, y], i) => circ(x, y, 14, [a, b][i % 2], "none", 0)).join("");
  const g = rect(0, 134, 150, 16, k === "fuyu" ? "#d9c7a4" : "#a8d98f", "none", 0);
  const deco = k === "haru" ? spots.flatMap(([x, y], i) => [[x - 6, y - 5], [x + 7, y + 4]].map(([a, b]) => seq(5, (j) => { const p = pol(a, b, 3.4, j * 72 + i * 20); return circ(p[0], p[1], 2.4, "#ffdbe8", "none", 0); }).join("") + circ(a, b, 1.5, "#e86b98", "none", 0))).join("") : k === "natsu" ? spots.map(([x, y], i) => leaf(x - 8, y, 17, (i * 53) % 360, "#5cb35a", "#2f7a3a")).join("") : k === "aki" ? spots.map(([x, y], i) => leaf(x - 8, y, 16, (i * 53) % 360, i % 3 ? "#e8743a" : "#d9502f", "#9a3b1c")).join("") + seq(5, (i) => leaf(12 + i * 28, 140, 13, i * 40, "#e8743a", "#9a3b1c")).join("") : [[38, 62], [56, 50], [122, 60], [104, 48], [70, 34], [90, 34]].map(([x, y]) => oval(x, y - 3, 3.6, 5.5, "#b5805e", "#5a3626", 1.8)).join("");
  return svg(150, 150, rect(0, 0, 150, 150, k === "fuyu" ? "#eef1f6" : "#e8f6fb", "none", 0) + g + (k === "fuyu" ? trunk + deco : (k === "haru" ? crown("#ffb9d2", "#ffc9dd", "#ee8fb3") : k === "natsu" ? crown("#79c46a", "#8bd07a", "#3f8a42") : crown("#f2a154", "#f0b45f", "#b86a24")) + trunk.replace(/M75 108C74 84 78 70 76 56/, "M75 108V92") .replace(/<path d="M60 80[^>]*>/, "") + deco) + rect(1.5, 1.5, 147, 147, "none", "#cdbf9d", 3, 8), "サクラの 木");
}

// ---- ちゅうしゃ器（上から おす）。air・水 は 高さ ----
function chusha({ air, water, push }) {
  const W = 130, H = 220, x = 40, w = 50, bottom = 193, top = bottom - air - water;
  return svg(W, H, rect(x, 69, w, bottom - 69, "#fff", "none", 0) + (water ? rect(x + 2, bottom - water, w - 4, water, WATER, "none", 0) + line([x + 2, bottom - water], [x + w - 2, bottom - water], WLINE, 3) + text(x + w / 2, bottom - water / 2, "水", 17, "#1f6fa8", "middle", false) : "") + (air ? text(x + w / 2, bottom - water - air / 2 + 1, "空気", air < 24 ? 14 : 17, "#6b7590", "middle", false) : "") + path(`M${x} 63V${bottom}H${x + w}V63`, "none", INK, 4) + path(`M${x - 10} 63H${x}M${x + w} 63H${x + w + 10}`, "none", INK, 5) + rect(x + 3, top - 13, w - 6, 13, "#4c5670", INK, 2.5, 3) + rect(x + w / 2 - 7, top - 60, 14, 48, "#cfd6e4", INK, 2.5) + rect(x + w / 2 - 20, top - 68, 40, 10, "#cfd6e4", INK, 2.5, 3) + rect(x - 14, bottom, w + 28, 14, "#8d7a5c", INK, 2.5, 3) + (push ? arrow([x + w / 2 + 36, 6], [x + w / 2 + 36, 34], RED, 5) : ""), "ちゅうしゃ器");
}
// びん＋せっけんの まく
const FLASK = { fuku: "M52 34C48 6 88 6 84 34", heko: "M52 34C54 52 82 52 84 34", taira: "M52 34H84" };
function flask(k, { yu, q } = {}) {
  return svg(136, 160, (yu ? rect(8, 78, 120, 74, yu === "yu" ? "#ffd9c2" : "#d6ecfa", INK, 3, 6) + (yu === "yu" ? path("M20 70C14 62 24 58 18 48M118 70C112 62 122 58 116 48", "none", "#f0a07a", 3.5) : seq(4, (i) => rect(14 + (i % 2) * 90, 84 + Math.floor(i / 2) * 26, 18, 16, "#fff", "#7fb8dc", 2, 3)).join("")) + text(68, 142, yu === "yu" ? "湯" : "氷水", 16, yu === "yu" ? "#b0502a" : "#1f6fa8", "middle", false) : "") + path("M52 34V66C34 76 26 92 26 104C26 124 110 124 110 104C110 92 102 76 84 66V34", "#ffffffcc", INK, 3.5) + (q ? ask(68, 20, "？", 24) : path(FLASK[k], k === "taira" ? "none" : "#d9f3ffcc", "#4a9fc6", 4)), "丸い びん");
}

// ---- 人の うで。きん肉は 細い けんで、関節の 向こうの ほねに つく ----
function ude({ q = true, bend = true }) {
  const bone = (a, b) => { const d = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(d), ny = Math.cos(d); return line(a, b, "#c9bfa8", 17) + line(a, b, "#fffaf0", 12) + [a, b].map(([x, y]) => circ(x + nx * 5, y + ny * 5, 7, "#fffaf0", "#c9bfa8", 2.5) + circ(x - nx * 5, y - ny * 5, 7, "#fffaf0", "#c9bfa8", 2.5)).join(""); };
  const SK = "#ffe0c4", SE = "#d09a72", ken = (d) => path(d, "none", "#b98a78", 9) + path(d, "none", "#fbe9dc", 5.5), lab = (x, y, s) => text(x, y, s, 19, "#6b5a45");
  // こい色＝ちぢんだ きん肉（太い）。うすい色＝ゆるんだ きん肉（細長い）… 色で 答えが 分からないよう、同じ 色に する
  const M1 = "#f08a80", M2 = "#a8403c";
  const body = bend
    ? path("M30 96C80 66 150 78 204 98C216 76 216 58 214 46C202 38 200 20 212 12C226 2 258 2 268 14C278 26 272 40 264 48C266 88 262 134 236 154C170 170 90 166 30 158Z", SK, SE, 3) + path("M216 28C226 24 236 24 240 30M240 20C250 18 258 20 260 27M214 40C224 36 234 37 238 42", "none", SE, 3) + bone([44, 124], [212, 126]) + bone([226, 124], [242, 58]) + ken("M46 114C54 106 60 104 72 102M186 106C204 108 220 104 230 98") + ken("M48 134C56 140 64 142 76 143M196 146C212 144 218 138 224 130") + path("M66 104C88 62 156 66 192 107C158 122 96 120 66 104Z", M1, M2, 3) + path("M70 143C106 158 166 158 204 145C170 134 104 132 70 143Z", M1, M2, 3)
    : path("M26 78C100 60 180 70 250 76C310 76 350 78 376 80C392 66 410 62 420 66C426 70 420 76 412 80C430 80 446 84 446 90C450 96 444 100 440 102C442 110 430 116 418 117C400 122 386 122 374 120C320 132 100 148 26 142Z", SK, SE, 3) + path("M412 80C404 84 398 88 392 92M440 102C430 102 420 102 412 101", "none", SE, 3) + bone([40, 108], [198, 106]) + bone([220, 104], [364, 100]) + ken("M42 98C50 92 56 90 64 88M194 92C212 90 226 92 240 97") + ken("M44 118C52 124 58 126 68 127M196 124C208 122 214 118 222 112") + path("M58 89C100 72 158 76 202 92C160 100 102 100 58 89Z", M1, M2, 3) + path("M60 126C98 150 166 148 204 122C168 110 100 112 60 126Z", M1, M2, 3);
  const mark = q ? (bend ? ask(130, 92, "ア", 25) + ask(138, 146, "イ", 24) : ask(130, 87, "ア", 24) + ask(134, 129, "イ", 25)) : ask(bend ? 220 : 209, bend ? 126 : 105, "？", 26);
  return svg(bend ? 290 : 456, bend ? 176 : 176, body + mark + (bend ? lab(172, 50, "内がわ") + lab(262, 162, "外がわ") : lab(210, 44, "内がわ") + lab(210, 162, "外がわ")), "うでの ほねと きん肉");
}

export const RIKA_FIGS = {
  sodachi: ({ k }) => svg(150, 172, sodachi(k), "育つ ようす"),
  // 植物の 体。q=ne/kuki/ha/hana
  shokubutsu: ({ q }) => {
    const x = 120, y = 150, P = { hana: [178, 34], ha: [206, 92], kuki: [62, 128], ne: [182, 178] }, T = { hana: [146, 34], ha: [160, 98], kuki: [114, 128], ne: [136, 170] };
    return svg(240, 212, `<clipPath id="sb"><rect x="2" y="2" width="236" height="208" rx="12"/></clipPath><g clip-path="url(#sb)">${rect(0, 0, 240, 212, "#e8f6fb", "none", 0)}${ground(240, y, 212)}</g>${roots(x, y, 1.15)}${line([x, y], [x, 44], G2, 8)}${leaf(x, y - 32, 56, -20)}${leaf(x, y - 32, 56, 200)}${leaf(x, y - 62, 46, -28)}${leaf(x, y - 62, 46, 208)}${sunflower(x, 38, 23)}${line(P[q], T[q], ASK, 3.5)}${ask(P[q][0], P[q][1], "？", 28)}${rect(1.5, 1.5, 237, 209, "none", "#cdbf9d", 3, 12)}`, "植物の 体");
  },
  shiyo: () => svg(214, 176, ground(214, 142, 176) + line([100, 142], [100, 40], G2, 7) + coty(100, 98, 50, -10) + coty(100, 98, 50, 190) + honba(100, 56, 60, -34) + honba(100, 56, 60, 214) + line([176, 122], [138, 96], ASK, 3.5) + ask(180, 124, "？", 28), "子葉と 葉"),
  mushi: ({ k }) => svg(140, 146, place(MUSHI[k], 70, k === "kabuto" ? 78 : k === "ari" ? 70 : k === "mukade" ? 78 : 74), "虫"),
  // こん虫の体に 色わけ。q=atama/mune/hara
  karada: ({ q }) => { const P = { atama: [186, 34], mune: [202, 54], hara: [186, 140] }, T = { atama: [122, 44], mune: [111, 77], hara: [124, 122] }; return svg(230, 176, place(`<g transform="scale(1.24)">${legs([[7, -10, 30, -26, 38, -44], [8, -4, 36, -4, 50, 6], [7, 3, 30, 22, 38, 42]])}${path("M-5 -40L-16 -56L-26 -58M5 -40L16 -56L26 -58", "none", INK, 3.5)}${oval(0, 32, 17, 24, "#8fc7f0", "#2b3a68", 3)}${oval(0, -4, 10, 15, "#ffd34d", "#7a5a10", 3)}${oval(0, -32, 14, 14, "#ff9d9d", "#8f2a22", 3)}</g>`, 100, 84) + line(P[q], T[q], ASK, 3.5) + ask(P[q][0], P[q][1], "？", 28), "アリの 体"); },
  // あしの つく所を かえた アリ。n=[頭, むね, はら] の 1がわの 本数
  ariashi: ({ n }) => { const Y = [-32, -4, 32], RX = [13, 9, 16]; return svg(140, 146, place(legs(n.flatMap((c, i) => seq(c, (j) => { const t = c === 1 ? 0 : (j / (c - 1)) * 2 - 1, y = Y[i] + t * 8; return [RX[i] - 2, y, 32, y + t * 14 - (c === 1 ? 4 : 0), 46, y + t * 20 + 6]; }))) + path("M-5 -42L-14 -56M5 -42L14 -56", "none", INK, 3.5) + oval(0, 32, 17, 24, "#8fc7f0", "#2b3a68", 3) + oval(0, -4, 10, 15, "#ffd34d", "#7a5a10", 3) + oval(0, -32, 14, 14, "#ff9d9d", "#8f2a22", 3), 70, 74), "アリの 絵"); },
  // 真上から 見た ぼうと 太陽。sun=e/s/w
  kage: ({ sun }) => {
    const A = { n: -90, e: 0, s: 90, w: 180 }, W = 300, H = 262, c = [150, 112], S1 = pol(c[0], c[1], 1, A[sun]), sp = [c[0] + (S1[0] - c[0]) * 124, c[1] + (S1[1] - c[1]) * 122];
    const N = [["n", "ア", "北"], ["e", "イ", "東"], ["s", "ウ", "南"], ["w", "エ", "西"]];
    return svg(W, H, rect(1.5, 1.5, W - 3, H - 3, "#f3ead2", "#cdbf9d", 3, 12) + N.map(([d, s]) => { const p = pol(c[0], c[1], 62, A[d]), a = pol(c[0], c[1], 10, A[d]); return line(a, p, "#c3b79a", 16) + ask(p[0], p[1], s, 23); }).join("") + N.map(([d, , t]) => { const p = d === "n" || d === "s" ? [c[0] + (d === sun ? 38 : 0), d === "n" ? 18 : sun === "s" ? H - 28 : c[1] + 98] : [d === "e" ? W - 20 : 20, c[1] + (d === sun ? 34 : 0)]; return text(p[0], p[1], t, 22); }).join("") + circ(c[0], c[1], 11, "#8a5a2e", INK, 3) + circ(c[0], c[1], 4, "#d9ab6b", "none", 0) + place(circ(0, 0, 13, "#ffb52e", "#e2783d", 2.5) + seq(8, (i) => line(pol(0, 0, 17, i * 45), pol(0, 0, 23, i * 45), "#ffb52e", 4)).join(""), sp[0], sp[1]), "上から 見た ぼうと 太陽");
  },
  // かがみの光の 重なり（ア3まい・イ2まい・ウ1まい・エなし）
  hikari: () => svg(330, 214, rect(1.5, 1.5, 327, 211, "#59627f", "#3f4763", 3, 10) + [[52, 36, 130, 96], [102, 58, 130, 96], [128, 22, 96, 110]].map(([x, y, w, h]) => rect(x, y, w, h, "#fff0a0", "none", 0, 2, 'fill-opacity=".4"')).join("") + ask(155, 94, "ア", 23) + ask(203, 96, "イ", 22) + ask(76, 66, "ウ", 23) + ask(284, 176, "エ", 24), "かべに 当たった 光"),
  // 虫めがね。ア＝近い・イ＝光が 1点・ウ＝遠い
  lens: () => svg(400, 200, seq(5, (i) => line([14, 35 + i * 30], [120, 35 + i * 30], "#ffb52e", 3.5) + path(`M120 ${35 + i * 30}L262 95L372 ${n2(95 + (95 - 35 - i * 30) * 0.775)}`, "none", "#ffb52e", 3.5)).join("") + oval(120, 95, 15, 78, "#cfeefb", "#4a9fc6", 4) + [[190, 28, "ア"], [262, 9, "イ"], [334, 30, "ウ"]].map(([x, r, s]) => line([x, 95 - Math.max(r, 24) - 14], [x, 95 + Math.max(r, 24) + 14], "#2a3350", 5) + ask(x, 95 + Math.max(r, 24) + 34, s, 23)).join("") + text(58, 14, "日光", 17) + text(120, 190, "虫めがね", 16), "虫めがねと 光"),
  // わゴムギターの ふるえ。a=0〜3
  gomu: ({ a }) => svg(180, 104, rect(16, 28, 148, 62, "#e2b67c", "#7d5128", 3, 6) + rect(26, 38, 128, 42, "#a87139", "#7d5128", 2.5, 4) + line([26, 34], [26, 84], "#5f3a17", 5) + line([154, 34], [154, 84], "#5f3a17", 5) + (a ? seq(3, (i) => [1, -1].map((s) => path(`M26 58Q90 ${58 + s * a * 13 * (1 - i * 0.33)} 154 58`, "none", i ? "#ffb0a0" : "#e2483d", i ? 2 : 3)).join("")).join("") : line([26, 58], [154, 58], "#e2483d", 4)), "ふるえる わゴム"),
  // 糸電話。k=pin/taru/tsuma/kire
  ito: ({ k }) => { const cup = (x, s) => place(`<g transform="scale(${s} 1)">${path("M0 -13L-30 -19V19L0 13Z", "#ffcf5c", "#b9812a", 3)}${oval(-30, 0, 5, 19, "#fff2cc", "#b9812a", 3)}</g>`, x, 50); const o = [cup(44, 1), cup(196, -1)]; if (k === "pin") o.push(line([44, 50], [196, 50], INK, 3)); if (k === "taru") o.push(path("M44 50C80 100 160 100 196 50", "none", INK, 3)); if (k === "tsuma") o.push(line([44, 50], [196, 50], INK, 3), [[102, 98, 117, 57], [140, 98, 124, 57]].map(([a, b, c, d]) => line([a, b], [c, d], "#b97a50", 19) + line([a, b], [c, d], "#ffe0c4", 14)).join("") + oval(115, 58, 3.6, 5, "#ffc9b0", "#d9a07a", 1.5) + oval(126, 58, 3.6, 5, "#ffc9b0", "#d9a07a", 1.5)); if (k === "kire") o.push(path("M44 50C70 52 84 56 98 76", "none", INK, 3), path("M196 50C170 52 156 56 142 76", "none", INK, 3)); return svg(240, 104, o.join(""), "糸電話"); },
  // 2つの じしゃく。a・b＝向かい合う きょくを ふくむ 左右、f=hiku/oshi
  jishaku2: ({ a, b, f }) => svg(340, 96, mag(82, 58, ...a) + mag(258, 58, ...b) + (f === "hiku" ? arrow([92, 22], [154, 22], RED, 5) + arrow([248, 22], [186, 22], RED, 5) : arrow([154, 22], [92, 22], RED, 5) + arrow([186, 22], [248, 22], RED, 5)), "2つの じしゃく"),
  // クリップの つき方。p=[左はし, 左よりの中, まん中, 右よりの中, 右はし] の 数
  clips: ({ p }) => svg(190, 112, mag(95, 34, "N", "S", 150, 32) + p.flatMap((n, i) => seq(n, (j) => clip([26, 60, 95, 130, 164][i] + (j % 2 ? 9 : -5) + (n === 1 ? 3 : 0), 56 + Math.floor(j / 2) * 19, (j % 2 ? 14 : -10)))).join(""), "じしゃくと クリップ"),
  // off＝明かりを 消して 描く（どれが つくかを きく とき）
  kairo: ({ k, off }) => kairo(k, off),
  hasamu: ({ k, on }) => hasamu(k, on),
  kairo2: ({ k, off }) => kairo2(k, off),
  mono: ({ k }) => svg(140, 104, place(`<g transform="scale(1.5)">${MONO[k][1]}</g>`, 70, 40) + text(70, 90, NAME[k], 17, INK, "middle", false), "もの"),
  // ねん土の 重さ
  nendo: () => { const dai = (x, s, body, q) => place(body + rect(-56, -6, 112, 10, "#dfe6f2", INK, 3, 4) + path("M-44 4H44L56 48H-56Z", "#f6d35b", INK, 3) + rect(-34, 14, 68, 24, q ? "#fff3ec" : "#eaf6e6", q ? ASK : INK, 2.5, 4) + text(0, 27, s, 18, q ? ASK : INK, "middle", false), x, 92); return svg(330, 148, dai(82, "300g", circ(0, -34, 28, "#c9855a", "#7d4a2c", 3) + path("M-14 -46A20 20 0 0 1 2 -54", "none", "#e8b795", 5)) + dai(248, "？", path("M-50 -8C-54 -26 50 -26 50 -8Z", "#c9855a", "#7d4a2c", 3) + path("M-34 -17C-20 -20 0 -21 14 -20", "none", "#e8b795", 4), true) + arrow([146, 60], [184, 60]), "ねん土の 重さ"); },
  // てんびん。l・r の 大きさは同じ
  tenbin: () => svg(280, 176, path("M140 40V150", "none", INK, 7) + rect(96, 150, 88, 12, "#8a94ad", INK, 3, 4) + spin(line([44, 46], [236, 46], INK, 7) + circ(140, 46, 8, "#ffbf3f", INK, 3), -10, 140, 46) + [[46, 63, "ア", "#c98a4a"], [234, 29, "イ", "#aab3c4"]].map(([x, y, s, c]) => path(`M${x} ${y}L${x - 28} ${y + 58}M${x} ${y}L${x + 28} ${y + 58}`, "none", INK, 2.5) + path(`M${x - 34} ${y + 58}H${x + 34}C${x + 26} ${y + 74} ${x - 26} ${y + 74} ${x - 34} ${y + 58}Z`, "#dfe6f2", INK, 3) + rect(x - 15, y + 28, 30, 30, "#e9eef6", INK, 3, 3) + text(x, y + 44, s, 20, ASK, "middle", false)).join(""), "てんびん"),
  kion,
  sakura: ({ k }) => sakura(k),
  chusha,
  flask: ({ k, yu, q }) => flask(k, { yu, q }),
  // 空気・水・金ぞくの ふえ方。アが 空気
  fueru: () => { const W = 340, y = 150; return svg(W, 196, [[60, 84, "ア", "#cfeefb"], [170, 16, "イ", "#7cc4e8"], [280, 4, "ウ", "#aab3c4"]].map(([x, h, s, c]) => rect(x - 24, y - 62, 48, 62, c, INK, 3, 3) + (h > 60 ? "" : "") + rect(x - 24, y - 62 - h, 48, h, "#ffb0a0", RED, 3, 2, 'stroke-dasharray="6 5"') + ask(x, y + 26, s, 25)).join("") + line([14, y], [W - 14, y], INK, 4) + text(W - 90, 16, "赤い 所＝ふえた 分", 15, "#b03a2a", "middle", false), "あたためて ふえた かさ"); },
  // コの字の 金ぞくの 板。● を 熱する
  ita: () => svg(280, 206, path("M24 24H256V74H84V130H256V182H24Z", "#dfe3ea", INK, 4) + ask(232, 50, "ア", 24) + ask(54, 50, "イ", 24) + ask(54, 156, "ウ", 24) + ask(140, 156, "エ", 24) + circ(232, 156, 13, "#ff7a2f", "#b0361c", 3) + flame(262, 204, 0.86) + line([240, 166], [254, 180], "#b0361c", 2.5), "金ぞくの 板"),
  // 水の あたたまり方。k=ok/gyaku/yoko/ue。左下を 熱する
  tairyu: ({ k }) => { const A = { ok: [[[52, 108], [52, 48]], [[62, 36], [110, 36]], [[122, 48], [122, 108]], [[112, 118], [64, 118]]], gyaku: [[[52, 48], [52, 108]], [[62, 118], [110, 118]], [[122, 108], [122, 48]], [[112, 36], [64, 36]]], yoko: [[[52, 50], [120, 50]], [[52, 82], [120, 82]], [[52, 114], [120, 114]]], ue: [[[52, 112], [52, 44]], [[87, 112], [87, 44]], [[122, 112], [122, 44]]] }[k]; return svg(174, 178, rect(26, 24, 122, 106, WATER, "none", 0) + line([28, 24], [146, 24], WLINE, 3) + path("M20 10H26V132H148V10H154", "none", INK, 4) + A.map(([a, b]) => arrow(a, b, RED, 5)).join("") + flame(48, 172, 0.95), "ビーカーの 水"); },
  // 水を 熱した ときの グラフ（7分で 100℃）
  futto: ({ a } = {}) => { const W = 400, x0 = 54, y0 = 194, x = (i) => x0 + i * 32, y = (t) => y0 - t * 1.5, v = [20, 32, 45, 58, 71, 84, 95, 100, 100, 100, 100]; return svg(W, 232, seq(6, (i) => line([x0, y(i * 20)], [W - 8, y(i * 20)], "#d3dcec", 1.6) + text(x0 - 8, y(i * 20), i * 20, 16, INK, "end", false)).join("") + seq(6, (i) => text(x(i * 2), y0 + 16, i * 2, 16, INK, "middle", false)).join("") + line([x0, y0], [W - 6, y0], INK, 3) + line([x0, y0], [x0, 22], INK, 3) + text(x0 - 6, 14, "℃", 15, INK, "end", false) + text(W - 8, y0 + 32, "ねっした 時間（分）", 14, "#6b7590", "end", false) + path("M" + v.map((t, i) => pt([x(i), y(t)])).join(" L"), "none", RED, 4) + v.map((t, i) => circ(x(i), y(t), 5, RED, "#fff", 1.8)).join("") + (a ? path(`M${x(7)} ${y(100) + 12}V${y(100) + 26}H${x(10)}V${y(100) + 12}`, "none", ASK, 3) + ask(x(8.5), y(100) + 44, "ア", 24) : ""), "水の 温度の グラフ"); },
  // やかんの 口。ア＝すぐ近く（見えない） イ＝白い ゆげ
  yakan: () => svg(330, 190, path("M58 82C50 118 54 150 64 158H164C174 150 178 118 170 82C150 68 78 68 58 82Z", "#aab6ca", INK, 3.5) + path("M168 108C196 104 200 84 214 70L226 78C216 100 208 128 172 136Z", "#aab6ca", INK, 3.5) + path("M70 78C70 34 158 34 158 78", "none", INK, 7) + oval(114, 72, 44, 9, "#c9d2e0", INK, 3) + circ(114, 60, 7, "#4c5670", INK, 2.5) + rect(48, 160, 132, 8, "#4c5670", INK, 2, 3) + flame(90, 190, 0.6) + flame(116, 190, 0.6) + flame(142, 190, 0.6) + [[266, 38, 15], [284, 26, 18], [304, 40, 15], [286, 50, 16]].map(([a, b, r]) => circ(a, b, r, "#f4f8fc", "#b9c6da", 2)).join("") + [[272, 38, 11], [286, 34, 14], [298, 40, 11]].map(([a, b, r]) => circ(a, b, r, "#f4f8fc", "none", 0)).join("") + line([250, 92], [234, 66], ASK, 3) + ask(256, 100, "ア", 24) + line([306, 84], [290, 44], ASK, 3) + ask(308, 92, "イ", 24), "やかんの 口"),
  ude,
  tsuki: ({ k }) => svg(150, 140, rect(1, 1, 148, 138, "#1f2b52", "#16203f", 2, 10) + [[18, 24], [130, 30], [24, 112], [132, 118]].map(([x, y]) => circ(x, y, 1.8, "#cfd8f5", "none", 0)).join("") + moon(k), "月の 形"),
  // 東の空の 月。どちらへ 動く？ ア=右ななめ上 イ=左ななめ上 ウ=真下 エ=左
  tsukimichi: () => { const c = [180, 104], T = [[-38, "ア", 74], [218, "イ", 74], [90, "ウ", 58], [180, "エ", 78]]; return svg(360, 224, `<clipPath id="tm"><rect x="2" y="2" width="356" height="220" rx="12"/></clipPath><g clip-path="url(#tm)">${rect(0, 0, 360, 224, "#2b3a68", "none", 0)}${path("M0 196C40 184 60 194 90 188C130 178 160 196 200 190C250 182 300 194 360 186V224H0Z", "#16203f", "none", 0)}</g>` + T.map(([a, s, r]) => { const p = pol(c[0], c[1], 32, a), q = pol(c[0], c[1], r, a), t = pol(c[0], c[1], r + 18, a); return arrow(p, q, "#ffd34d", 5) + (s === "ウ" ? ask(c[0] + 30, q[1] - 10, s, 23) : ask(t[0], t[1], s, 23)); }).join("") + moon("man", c[0], c[1], 25) + text(180, 211, "東", 22, "#fff", "middle", false) + text(28, 211, "北", 18, "#c5cff0", "middle", false) + text(332, 211, "南", 18, "#c5cff0", "middle", false), "東の 空の 月"); },
  hoshi: ({ k, turn = 0 }) => svg(180, 160, sky(k, 180, 160, turn).body, "星の ならび"),
  // 夏の大三角。q=0ベガ 1デネブ 2アルタイル
  natsu: ({ q }) => { const W = 300, H = 230, { p, body } = sky("natsu", W, H, -45, 52), N = ["ベガ", "デネブ", "アルタイル"]; return svg(W, H, body + p.map((a, i) => { const dy = a[1] < H / 2 ? -26 : 26; return i === q ? ask(a[0], a[1] + dy, "？", 25) : text(a[0], a[1] + dy, N[i], 18, "#fff", "middle", false); }).join(""), "夏の 大三角"); },
  // 地面の 高い所・低い所
  jimen: () => svg(420, 190, seq(9, (i) => line([26 + i * 46, 14 + (i % 2) * 12], [20 + i * 46, 34 + (i % 2) * 12], "#6cb6d6", 3.5)).join("") + path("M0 70C50 62 80 74 120 106C150 130 186 152 226 150C262 148 280 118 316 104C350 90 390 92 420 88V190H0Z", SOIL, SOIL2, 4) + ask(46, 52, "ア", 24) + ask(140, 96, "イ", 24) + ask(224, 128, "ウ", 24) + ask(372, 72, "エ", 24), "校庭を 横から 見た 図"),
  // つぶの 大きさ。r=つぶの 半径
  tsubu: ({ r }) => { const o = []; for (let y = 60, j = 0; y < 138; y += r * 1.8, j++) for (let x = 34 + (j % 2) * r; x < 118; x += r * 2.05) o.push(circ(x, y, r * 0.94, ["#d9b27c", "#c99a5e", "#b98a52"][Math.round(x + j) % 3], "#8d6237", r > 3 ? 1.6 : 0.5)); return svg(150, 158, `<clipPath id="tb${r}"><path d="M28 44H122L114 140H36Z"/></clipPath><g clip-path="url(#tb${r})">${rect(20, 40, 110, 104, "#a87f4e", "none", 0)}${rect(20, 38, 110, 20, WATER, "none", 0)}${o.join("")}</g>` + path("M26 20L36 140H114L124 20", "none", INK, 4) + arrow([75, 8], [75, 42], WLINE, 5), "土の つぶ"); },
};
