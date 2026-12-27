// 算数の絵（すべて SVG の文字列）。js/math/*.js の fig:{t:…} を受け取って描く。画面に触らないので Node でも試せる。
// 色の決まり：短い針＝赤、長い針＝青。問われている所（ア・?）は いつも だいだい色。
import { blobCells } from "../math/blob.js";
import {
  INK, LINE, SOFT, GRID, AQUA, SKY, GOLD, SUN, LEAF, MINT, ROSE, RED, BLUE, ASK, PAPER, TONE, n2, pt,
  rad, pol, dist, mid, seq, esc, line, poly, path, rect, circ, oval, text, ask, svg, place,
} from "./fig-base.js";
import { RIKA_FIGS } from "./fig-rika.js";
import { SHAKAI_FIGS } from "./fig-shakai.js";
import { CHIZU_FIGS } from "./fig-chizu.js";

// 角の しるし。p が頂点、a・b が辺の向こうの点
function angleMark(p, a, b, label, o = {}) {
  const r = o.r ?? 30, da = Math.atan2(a[1] - p[1], a[0] - p[0]), db = Math.atan2(b[1] - p[1], b[0] - p[0]);
  let d = db - da;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  if (o.big) d = d > 0 ? d - 2 * Math.PI : d + 2 * Math.PI;
  const s = [p[0] + r * Math.cos(da), p[1] + r * Math.sin(da)], e = [p[0] + r * Math.cos(da + d), p[1] + r * Math.sin(da + d)];
  const right = Math.abs(Math.abs(d) - Math.PI / 2) < 0.012 && !o.round;
  const c = label === "ア" || label === "ウ" ? ASK : (o.c ?? BLUE);
  const m = da + d / 2, need = 15 / Math.tan(Math.max(0.05, Math.abs(d) / 2)), k0 = r + (o.gap ?? (typeof label === "string" && label.length > 2 ? 24 : 18));
  const k = Math.abs(d) < Math.PI && need > k0 ? (need > 62 ? -22 : need) : k0; // 細い角は 頂点の外に 字を おく
  const at = [p[0] + k * Math.cos(m), p[1] + k * Math.sin(m)];
  const mark = right
    ? path(`M${pt([p[0] + r * 0.62 * Math.cos(da), p[1] + r * 0.62 * Math.sin(da)])} L${pt([p[0] + r * 0.88 * Math.cos(m), p[1] + r * 0.88 * Math.sin(m)])} L${pt([p[0] + r * 0.62 * Math.cos(da + d), p[1] + r * 0.62 * Math.sin(da + d)])}`, "none", c, 3)
    : path(`M${pt(s)} A${r} ${r} 0 ${Math.abs(d) > Math.PI ? 1 : 0} ${d > 0 ? 1 : 0} ${pt(e)}`, "none", c, 4);
  if (label == null) return mark;
  return mark + (label === "ア" || label === "ウ" ? ask(at[0], at[1], label, 22) : text(at[0], at[1], label, 19, INK));
}
// 辺の まん中の外側に 字を おく（c は図形の中心）
function side(a, b, c, label, size = 21, off = 22) {
  const m = mid(a, b), nx = -(b[1] - a[1]), ny = b[0] - a[0], l = Math.hypot(nx, ny) || 1;
  const s = (m[0] - c[0]) * nx + (m[1] - c[1]) * ny >= 0 ? 1 : -1;
  const p = [m[0] + (s * nx * off) / l, m[1] + (s * ny * off) / l];
  return label === "ア" || label === "ウ" ? ask(p[0], p[1], label, 24) : text(p[0], p[1], label, size, label.includes("?") ? ASK : INK);
}
const center = (ps) => [ps.reduce((s, p) => s + p[0], 0) / ps.length, ps.reduce((s, p) => s + p[1], 0) / ps.length];
const ticks = (a, b, k, c = RED) => { // 同じ長さの しるし
  const m = mid(a, b), dx = (b[0] - a[0]) / dist(a, b), dy = (b[1] - a[1]) / dist(a, b);
  return seq(k, (i) => { const o = (i - (k - 1) / 2) * 7, p = [m[0] + dx * o, m[1] + dy * o]; return line([p[0] - dy * 8, p[1] + dx * 8], [p[0] + dy * 8, p[1] - dx * 8], c, 3); }).join("");
};
const gridBg = (w, h, s) => rect(1, 1, w - 2, h - 2, "#fff", SOFT, 2, 8) + seq(Math.floor(w / s) + 1, (i) => (i * s > 2 && i * s < w - 2 ? line([i * s, 2], [i * s, h - 2], GRID, 1.2) : "")).join("") + seq(Math.floor(h / s) + 1, (i) => (i * s > 2 && i * s < h - 2 ? line([2, i * s], [w - 2, i * s], GRID, 1.2) : "")).join("");
// 点の集まりを まわして、まん中に合わせる
function turnFit(ps, deg, W, H, scale = null, flip = false, margin = 14) {
  let q = ps.map(([x, y]) => { const X = flip ? -x : x, a = rad(deg); return [X * Math.cos(a) - y * Math.sin(a), X * Math.sin(a) + y * Math.cos(a)]; });
  const xs = q.map((p) => p[0]), ys = q.map((p) => p[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
  const k = scale ?? Math.min((W - margin * 2) / w, (H - margin * 2) / h);
  const ox = (Math.min(...xs) + Math.max(...xs)) / 2, oy = (Math.min(...ys) + Math.max(...ys)) / 2;
  return q.map(([x, y]) => [W / 2 + (x - ox) * k, H / 2 + (y - oy) * k]);
}

// ---- 小さな絵 ----
const ICON = {
  apple: (o) => `<path d="M20 11c-4-4-13-2-13 9 0 9 7 15 13 13 6 2 13-4 13-13 0-11-9-13-13-9z" fill="#ef4b46" stroke="#a92a2a" stroke-width="2"/><path d="M12 17c0-3 2-5 4-5" stroke="#ffb3ac" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M20 11c0-4 1-6 3-8" stroke="#7a4a21" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M23 6c3-3 7-2 8 0-2 3-6 3-8 0z" fill="#59b45c"/>`,
  berry: () => `<path d="M20 36C10 30 5 21 8 14c2-5 9-5 12-2 3-3 10-3 12 2 3 7-2 16-12 22z" fill="#f04458" stroke="#b02237" stroke-width="2"/><g fill="#ffe28a"><circle cx="14" cy="18" r="1.4"/><circle cx="21" cy="20" r="1.4"/><circle cx="27" cy="17" r="1.4"/><circle cx="17" cy="25" r="1.4"/><circle cx="24" cy="26" r="1.4"/></g><path d="M10 12c3-6 17-6 20 0-4 2-6 1-7-1-1 3-5 3-6 0-1 2-3 3-7 1z" fill="#4faf55"/>`,
  candy: () => `<path d="M4 13l9 5v4l-9 5zM36 13l-9 5v4l9 5z" fill="#ffb1cf" stroke="#d3648f" stroke-width="2" stroke-linejoin="round"/><circle cx="20" cy="20" r="10" fill="#ff7fb0" stroke="#d3648f" stroke-width="2"/><path d="M14 14c4 2 8 2 12 0M12 21c5 3 11 3 16 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  acorn: () => `<path d="M9 17c0 9 6 18 11 19 5-1 11-10 11-19z" fill="#c98140" stroke="#7d4a1c" stroke-width="2"/><path d="M7 17c0-7 6-11 13-11s13 4 13 11c-6 3-20 3-26 0z" fill="#8a5a2e" stroke="#5f3a17" stroke-width="2"/><path d="M20 6V2" stroke="#5f3a17" stroke-width="3" stroke-linecap="round"/><path d="M14 22c0 4 1 7 3 9" stroke="#ecb77f" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
  star: () => `<path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffd34d" stroke="#d69a17" stroke-width="2" stroke-linejoin="round"/>`,
  flower: () => `<g fill="#ff9ec4" stroke="#dd6b9b" stroke-width="1.6"><circle cx="20" cy="10" r="7"/><circle cx="30" cy="17" r="7"/><circle cx="26" cy="29" r="7"/><circle cx="14" cy="29" r="7"/><circle cx="10" cy="17" r="7"/></g><circle cx="20" cy="20" r="6" fill="#ffd34d" stroke="#d69a17" stroke-width="1.6"/>`,
  block: () => `<path d="M6 13l14-7 14 7v15l-14 7-14-7z" fill="#5fc6de" stroke="#1f87a3" stroke-width="2" stroke-linejoin="round"/><path d="M6 13l14 7 14-7M20 20v15" stroke="#1f87a3" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M6 13l14-7 14 7-14 7z" fill="#b5ebf6"/>`,
  child: () => `<path d="M8 37c0-9 5-13 12-13s12 4 12 13z" fill="#5fc6de" stroke="#1f87a3" stroke-width="2"/><circle cx="20" cy="15" r="9" fill="#ffd9b8" stroke="#b87b4e" stroke-width="2"/><path d="M11 14c0-8 18-8 18 0-5-1-7-3-9-4-2 2-5 4-9 4z" fill="#6b4326"/><circle cx="17" cy="17" r="1.3" fill="#2a3350"/><circle cx="23" cy="17" r="1.3" fill="#2a3350"/>`,
};
const icon = (k, x, y, s = 40) => `<svg x="${n2(x - s / 2)}" y="${n2(y - s / 2)}" width="${s}" height="${s}" viewBox="0 0 40 40">${ICON[k]()}</svg>`;

// 立体（まるみ・面の かげつき）
function solid({ k, c = 0, base = false, see = false }, W = 190, H = 170) {
  const [mid1, dark, light] = TONE[c % TONE.length], cx = W / 2, cy = H / 2, o = INK;
  const bf = base ? ASK : dark;
  if (k === "ball") return `<defs><radialGradient id="b${c}" cx="36%" cy="32%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></radialGradient></defs>` + oval(cx, cy + 58, 46, 8, "#e6eaf3", "none", 0) + circ(cx, cy, 58, `url(#b${c})`, o, 3);
  if (k === "cyl") {
    if (base) return path(`M${cx - 48} ${cy - 46} V${cy + 40} A48 16 0 0 0 ${cx + 48} ${cy + 40} V${cy - 46} A48 16 0 0 0 ${cx - 48} ${cy - 46}`, mid1, o) + path(`M${cx - 30} ${cy - 50} V${cy + 20}`, "none", light, 8) + oval(cx, cy + 40, 48, 16, bf, o);
    return path(`M${cx - 48} ${cy - 44} V${cy + 46} A48 16 0 0 0 ${cx + 48} ${cy + 46} V${cy - 44}`, mid1, o) + path(`M${cx - 30} ${cy - 22} V${cy + 46}`, "none", light, 8) + oval(cx, cy - 44, 48, 16, light, o);
  }
  if (k === "cone") return path(`M${cx} ${cy - 62} L${cx - 50} ${cy + 44} A50 16 0 0 0 ${cx + 50} ${cy + 44} Z`, mid1, o) + path(`M${cx - 6} ${cy - 36} L${cx - 30} ${cy + 36}`, "none", light, 8);
  const [w, h, d] = k === "cube" ? [84, 84, 34] : k === "triprism" ? [92, 60, 40] : [118, 62, 34];
  const x = cx - (w + d) / 2, y = cy - (h + d * 0.7) / 2, e = d * 0.7;
  if (k === "triprism") {
    if (base) { const p = [[cx - 52, cy + 30], [cx + 52, cy + 30], [cx + 14, cy + 62]], up = p.map(([a, b]) => [a, b - 92]); return poly([up[0], up[1], p[1], p[2], p[0]], mid1, o) + line(up[2], p[2], o) + poly([up[0], up[1], [up[1][0], up[1][1]]], mid1, o) + path(`M${pt(up[0])} L${pt(up[2])} L${pt(up[1])}`, light, o) + poly(p, bf, o); }
    const p = [[x, y + h + e], [x + w, y + h + e], [x + w / 2, y + e]], q = p.map(([a, b]) => [a + d, b - e]);
    return poly([p[2], q[2], q[1], p[1]], dark, o) + poly(p, mid1, o);
  }
  if (base) { // 下から 見上げた 箱
    const f = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], b = f.map(([a, c1]) => [a + d, c1 + e]);
    return poly(f, mid1, o) + poly([f[1], b[1], b[2], f[2]], light, o) + poly([f[3], f[2], b[2], b[3]], bf, o);
  }
  const f = [[x, y + e], [x + w, y + e], [x + w, y + e + h], [x, y + e + h]], b = f.map(([a, c1]) => [a + d, c1 - e]);
  if (see) return poly([f[0], b[0], b[1], f[1]], light, o, 3, 'fill-opacity=".75"') + poly([f[1], b[1], b[2], f[2]], dark, o, 3, 'fill-opacity=".45"') + poly(f, mid1, o, 3, 'fill-opacity=".45"') + [[b[0], b[3]], [b[3], b[2]], [b[3], f[3]]].map(([p, q]) => line(p, q, o, 2.5, 'stroke-dasharray="6 7"')).join("");
  return poly([f[0], b[0], b[1], f[1]], light, o) + poly([f[1], b[1], b[2], f[2]], dark, o) + poly(f, mid1, o);
}

function clockFace({ h, m, cap }, R = 92) {
  const c = R + 8, out = [circ(c, c, R, "#fff", "#e9a53a", 9), circ(c, c, R - 5, "none", "#fff3d6", 2)];
  for (let i = 0; i < 60; i++) out.push(line(pol(c, c, R - 8, i * 6), pol(c, c, R - (i % 5 ? 13 : 18), i * 6), i % 5 ? "#aab3c9" : INK, i % 5 ? 1.8 : 3.4));
  out.push(line([c, c], pol(c, c, R * 0.46, ((h % 12) + m / 60) * 30 - 90), RED, 9));
  out.push(line([c, c], pol(c, c, R - 10, m * 6 - 90), BLUE, 6), circ(c, c, 7, INK, "#fff", 2));
  // 数字は 針の上に のせる（針で かくれない）
  for (let i = 1; i <= 12; i++) { const p = pol(c, c, R - 31, i * 30 - 90); out.push(`${text(p[0], p[1] + 1, i, 21, INK).replace(`stroke="${PAPER}"`, 'stroke="#fff"')}`); }
  if (cap) out.push(text(c, c * 2 + 14, cap, 19));
  return { w: c * 2, h: c * 2 + (cap ? 28 : 0), body: out.join("") };
}

// 直角二等辺の 色板（1ますを ななめに切った 三角）
const HALF = { tl: [[0, 0], [1, 0], [0, 1]], tr: [[0, 0], [1, 0], [1, 1]], bl: [[0, 0], [1, 1], [0, 1]], br: [[1, 0], [1, 1], [0, 1]] };
const TILES = {
  2: ["0,0,tr 0,0,bl", "0,0,br 1,0,bl", "0,0,br 1,0,tl"],
  3: ["0,0,tr 0,0,bl 1,0,bl", "0,0,br 1,0,tr 1,0,bl", "0,0,tr 1,0,tr 1,0,bl"],
  4: ["0,0,br 1,0,tr 1,0,bl 2,0,bl", "0,0,tr 0,0,bl 1,0,tr 1,0,bl", "0,0,br 1,0,bl 0,1,tr 1,1,tl"],
  5: ["0,0,tr 0,0,bl 1,0,tr 1,0,bl 2,0,bl", "0,0,br 1,0,tr 1,0,bl 2,0,tr 2,0,bl", "0,0,tr 0,0,bl 0,1,tr 0,1,bl 1,1,bl"],
  6: ["0,0,br 1,0,bl 0,1,tr 0,1,bl 1,1,tr 1,1,bl", "0,0,tr 0,0,bl 1,0,tr 1,0,bl 2,0,tr 2,0,bl", "0,0,br 1,0,tr 1,0,bl 2,0,tr 2,0,bl 3,0,bl"],
  8: ["0,0,tr 0,0,bl 1,0,tr 1,0,bl 0,1,tr 0,1,bl 1,1,tr 1,1,bl", "1,0,br 2,0,bl 0,1,br 1,1,tr 1,1,bl 2,1,tr 2,1,bl 3,1,bl", "0,0,tr 0,0,bl 1,0,tr 1,0,bl 2,0,tr 2,0,bl 3,0,tr 3,0,bl"],
};
export const TILE_COUNTS = Object.fromEntries(Object.entries(TILES).map(([n, v]) => [n, v.map((s) => s.split(" ").length)]));

// 図形の もとの点
const SHAPE = {
  tri: [[[0, 5], [6, 5], [2, 0]], [[0, 4], [7, 5], [4, 0]], [[0, 5], [6, 4], [3, 0]], [[1, 6], [6, 3], [0, 0]]],
  quad: [[[0, 5], [6, 5], [5, 1], [1, 0]], [[0, 4], [5, 6], [7, 1], [2, 0]], [[0, 5], [7, 4], [6, 0], [2, 1]], [[1, 5], [6, 4], [5, 0], [0, 1]]],
  penta: [[[1, 5], [5, 5], [6, 2], [3, 0], [0, 2]], [[0, 4], [3, 6], [6, 4], [5, 0], [1, 1]], [[1, 5], [6, 5], [7, 2], [4, 0], [0, 1]], [[0, 5], [4, 6], [6, 3], [4, 0], [1, 1]]],
  rect: [[[0, 3], [6, 3], [6, 0], [0, 0]], [[0, 5], [3, 5], [3, 0], [0, 0]], [[0, 4], [7, 4], [7, 0], [0, 0]], [[0, 2], [5, 2], [5, 0], [0, 0]]],
  square: [[[0, 4], [4, 4], [4, 0], [0, 0]], [[0, 3], [3, 3], [3, 0], [0, 0]], [[0, 5], [5, 5], [5, 0], [0, 0]], [[0, 2], [2, 4], [4, 2], [2, 0]]],
  rtri: [[[0, 4], [5, 4], [0, 0]], [[0, 5], [3, 5], [3, 0]], [[0, 0], [6, 0], [6, 3]], [[0, 3], [3, 6], [6, 3]]],
  para: [[[0, 3], [5, 3], [7, 0], [2, 0]], [[0, 4], [4, 4], [6, 0], [2, 0]], [[2, 4], [7, 4], [5, 0], [0, 0]], [[0, 3], [4, 3], [6, 0], [2, 0]]],
  trap: [[[0, 4], [7, 4], [5, 0], [2, 0]]],
  rhombus: [[[0, 2], [3, 4], [6, 2], [3, 0]]],
};
const SYM = {
  kite: [[3, 0], [5, 2.4], [3, 7], [1, 2.4]], isotri: [[3, 0], [5.4, 6], [0.6, 6]], arrow: [[3, 0], [6, 3], [4.1, 3], [4.1, 6.4], [1.9, 6.4], [1.9, 3], [0, 3]],
  trap2: [[1.6, 0], [4.4, 0], [6, 4], [0, 4]], para: [[2, 0], [7, 0], [5, 3.4], [0, 3.4]], scal: [[0, 0], [6.8, 3.6], [0.8, 4.2]],
  zed: [[0, 0], [5, 0], [5, 1.6], [2.4, 4.4], [5, 4.4], [5, 6], [0, 6], [0, 4.4], [2.6, 1.6], [0, 1.6]], flag: [[0, 0], [5, 1.6], [1.2, 3.4], [1.2, 7], [0, 7]],
  ess: [[1.6, 0], [5, 0], [5, 1.6], [3.3, 1.6], [3.3, 6], [0, 6], [0, 4.4], [1.6, 4.4]], rect: [[0, 0], [6.4, 0], [6.4, 4], [0, 4]], square: [[0, 0], [5, 0], [5, 5], [0, 5]],
  eqtri: [[3, 0], [6, 5.196], [0, 5.196]], rhombus: [[3.4, 0], [6.8, 2.4], [3.4, 4.8], [0, 2.4]],
  penta: seq(5, (i) => pol(0, 0, 3.2, i * 72 - 90)), hexa: seq(6, (i) => pol(0, 0, 3.2, i * 60 - 90)),
};
const AXES = { rect: 2, square: 4, eqtri: 3, rhombus: 2, penta: 5, hexa: 6, isotri: 1 };
const triBySides = ([a, b, c]) => { const x = (c * c + a * a - b * b) / (2 * a); return [[0, 0], [a, 0], [x, -Math.sqrt(Math.max(0.01, c * c - x * x))]]; }; // a=底辺, b=右, c=左
const prismTop = (k, r) => (k === "tri" ? [[-r, -14], [-r * 0.12, r * 0.34], [r, -6]] : k === "quad" ? [[-r, 0], [-r * 0.2, r * 0.36], [r, 0], [r * 0.2, -r * 0.36]] : seq(k === "penta" ? 5 : 6, (i) => { const p = pol(0, 0, r, (i * 360) / (k === "penta" ? 5 : 6) + (k === "penta" ? 18 : 0)); return [p[0], p[1] * 0.36]; }));

const F = {
  items: ({ k, g, off = 0 }) => {
    const s = 44, per = 5, blocks = g.map((n) => ({ n, w: Math.min(n, per) * s + 22, h: Math.ceil(n / per) * s + 18 })), W = blocks.reduce((a, b) => a + b.w + 16, -16), H = Math.max(...blocks.map((b) => b.h));
    let x = 0, i0 = 0; const all = g.reduce((a, b) => a + b, 0);
    return svg(W, H, blocks.map((b) => { const o = rect(x + 2, 2, b.w - 4, H - 4, "#fff", SOFT, 3, 16) + seq(b.n, (i) => { const cx = x + 33 + (i % per) * s, cy = 9 + s / 2 + Math.floor(i / per) * s, gone = i0 + i >= all - off; return `<g${gone ? ' opacity=".42"' : ""}>${icon(k, cx, cy)}</g>` + (gone ? line([cx - 15, cy - 15], [cx + 15, cy + 15], RED, 5) + line([cx + 15, cy - 15], [cx - 15, cy + 15], RED, 5) : ""); }).join(""); x += b.w + 16; i0 += b.n; return o; }).join(""), "もの");
  },
  rows: ({ a, b }) => {
    const s = 32, W = Math.max(a, b) * s + 14, row = (n, y, c, e) => seq(n, (i) => rect(9 + i * s, y, s - 6, 34, c, e, 2.5, 6)).join(""), lo = Math.min(a, b), hi = Math.max(a, b);
    return svg(W, 112, rect(5 + lo * s, 2, (hi - lo) * s + 2, 108, "#fff0d8", ASK, 3, 10, 'stroke-dasharray="7 6"') + row(a, 12, "#ff8d8d", "#d24747") + row(b, 66, "#7cb8f2", "#2f7fd6"), "ならべた カード");
  },
  ten: ({ a, b, step }) => tenFrame(a, step === 2 ? 10 - a : 0, step === 2 ? b - (10 - a) : b),
  tenoff: ({ a, b, step }) => tenFrame(10, 0, a - 10, step === 2 ? b : 0),
  clock: (f) => { const c = clockFace(f); return svg(c.w, c.h, c.body, "とけい"); },
  clocks: ({ a, b }) => { const p = clockFace(a, 78), q = clockFace(b, 78); return svg(p.w * 2 + 56, p.h, p.body + place(q.body, p.w + 56, 0) + path(`M${p.w + 10} ${p.w / 2} H${p.w + 42} M${p.w + 32} ${p.w / 2 - 11} L${p.w + 44} ${p.w / 2} L${p.w + 32} ${p.w / 2 + 11}`, "none", ASK, 6), "ふたつの とけい"); },
  solid: (f) => svg(190, 170, solid(f), "つみき"),
  flat: ({ k }) => svg(150, 130, k === "circle" ? circ(75, 65, 50, SKY) : k === "rect" ? rect(20, 28, 110, 74, MINT) : poly([[22, 104], [128, 104], [75, 18]], ROSE), "かたち"),
  tiles: ({ n, v, cut }) => {
    const ts = TILES[n][v % TILES[n].length].split(" ").map((s) => { const [x, y, c] = s.split(","); return HALF[c].map(([a, b]) => [a + +x, b + +y]); });
    const mx = Math.max(...ts.flat().map((p) => p[0])), my = Math.max(...ts.flat().map((p) => p[1])), k = Math.min(260 / mx, 150 / my, 90), at = ([x, y]) => [12 + x * k, 12 + y * k], edges = {};
    for (const t of ts) for (let i = 0; i < 3; i++) { const e = [t[i], t[(i + 1) % 3]].map(String).sort().join("|"); (edges[e] ??= { a: t[i], b: t[(i + 1) % 3], n: 0 }).n++; }
    const es = Object.values(edges);
    const one = poly(HALF.bl.map(([x, y]) => [mx * k + 44 + x * 44, my * k + 12 - 44 + y * 44]), GOLD, INK, 3);
    return svg(mx * k + 100, my * k + 24, ts.map((t) => poly(t.map(at), AQUA, AQUA, 1.5)).join("") + es.filter((e) => e.n > 1 && cut).map((e) => line(at(e.a), at(e.b), "#fff", 3, 'stroke-dasharray="7 7"')).join("") + es.filter((e) => e.n === 1).map((e) => line(at(e.a), at(e.b), INK, 4)).join("") + one, "いろいたの かたち");
  },
  scatter: ({ g, seed }) => {
    let s = seed; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647); const list = Object.entries(g).flatMap(([k, n]) => Array(n).fill(k));
    const cells = seq(15).sort((a, b) => ((a * 7919 + seed) % 101) - ((b * 7919 + seed) % 101)), C = { circle: ["#7fd3ea", "#2ea7c4"], tri: ["#ffb0cc", "#e0588c"], rect: ["#ffdc7a", "#dba023"] };
    return svg(330, 200, rect(2, 2, 326, 196, "#fff", SOFT, 3, 14) + list.map((k, i) => { const c = cells[i], x = 34 + (c % 5) * 65 + (rnd() - 0.5) * 10, y = 36 + Math.floor(c / 5) * 64 + (rnd() - 0.5) * 8, r = 19 + rnd() * 6, t = rnd() * 60 - 30; return `<g transform="rotate(${n2(t)} ${n2(x)} ${n2(y)})">` + (k === "circle" ? circ(x, y, r, C.circle[0], C.circle[1]) : k === "rect" ? rect(x - r, y - r * 0.75, r * 2, r * 1.5, C.rect[0], C.rect[1]) : poly([[x - r, y + r * 0.8], [x + r, y + r * 0.8], [x, y - r]], C.tri[0], C.tri[1])) + "</g>"; }).join(""), "いろいろな かたち");
  },
  blocks: ({ t10, o }) => {
    const s = 15, W = t10 * 24 + (o ? 24 + Math.ceil(o / 5) * 24 : 0) + 8, cube = (x, y, c, e) => rect(x, y, s, s, c, e, 1.6, 2);
    return svg(W, s * 10 + 8, seq(t10, (i) => seq(10, (j) => cube(4 + i * 24, 4 + j * s, "#7fd3ea", "#1f87a3")).join("")).join("") + seq(o, (i) => cube(4 + t10 * 24 + 16 + Math.floor(i / 5) * 24, 4 + s * 10 - (i % 5) * 22 - s, "#ffd05c", "#c98b14")).join(""), "ぼうと ばら");
  },
  line: ({ min, max, step, big, at, p = 0, mul = 1, kind }) => {
    const W = 560, x0 = 34, x = (v) => x0 + ((v - min) / (max - min)) * (W - x0 * 2), y = 74, fmt = (v) => (kind === "maki" ? (v % 100 === 0 ? `${v / 100}m` : String(v % 100)) : p ? String(Number((v / 10 ** p).toFixed(p))) : String(Math.round(v * mul)));
    const N = Math.round((max - min) / step), marks = seq(N + 1, (i) => { const v = min + i * step, B = Math.abs(v % big) < 1e-6, M = Math.abs(v % (big / 2)) < 1e-6; return line([x(v), y], [x(v), y - (B ? 24 : M ? 17 : 11)], B ? INK : LINE, B ? 3.4 : 2) + (B ? text(x(v), y + (kind === "maki" ? 18 : 20), fmt(v), kind === "maki" && v % 100 === 0 ? 24 : 20, kind === "maki" && v % 100 === 0 ? RED : INK, "middle", false) : ""); }).join("");
    return svg(W, kind === "maki" ? 114 : 104, (kind === "maki" ? rect(4, 46, W - 8, 64, "#fff3b8", "#d9a92c", 3, 6) : line([10, y], [W - 10, y], INK, 4)) + marks + path(`M${n2(x(at))} 4 V34 M${n2(x(at) - 9)} 25 L${n2(x(at))} 40 L${n2(x(at) + 9)} 25`, "none", ASK, 6), "かずの せん");
  },
  hissan: ({ a, op, b, show = 9 }) => {
    const r = op === "+" ? a + b : a - b, L = Math.max(String(a).length, String(b).length, String(r).length) + 1, s = 36, W = L * s + 16, dig = (n, y, c, k = 99) => String(n).split("").reverse().map((d, i) => (i < k ? text(W - 8 - s * i - s / 2, y, d, 30, c, "middle", false) : "")).join("");
    let carry = ""; const A = String(a).split("").reverse().map(Number), B = String(b).split("").reverse().map(Number); let c = 0;
    for (let i = 0; i < Math.max(A.length, B.length) && i < show; i++) { const x = W - 8 - s * (i + 1) - s / 2; if (op === "+") { c = (A[i] ?? 0) + (B[i] ?? 0) + c >= 10 ? 1 : 0; if (c && i + 1 < L) carry += text(x, 14, "1", 17, RED, "middle", false); } else { c = (A[i] ?? 0) - c < (B[i] ?? 0) ? 1 : 0; if (c) carry += line([x - 11, 52], [x + 11, 32], RED, 3); } }
    return svg(W, 146, rect(2, 2, W - 4, 142, "#fff", SOFT, 3, 12) + carry + dig(a, 42, INK) + text(8 + s / 2, 78, op === "+" ? "+" : "−", 30, INK, "middle", false) + dig(b, 78, INK) + line([10, 98], [W - 10, 98], INK, 3) + dig(r, 122, RED, show), "ひっ算");
  },
  tape: ({ p, all, eq }) => {
    const W = 460, x0 = 8, y = 56, h = 46, ns = p.map(([v]) => (typeof v === "number" ? v : null)), known = ns.filter((v) => v != null), avg = known.reduce((a, b) => a + b, 0) / Math.max(1, known.length), w = eq ? p.map(() => 1) : ns.map((v) => Math.max(v ?? avg, avg * 0.35)), sum = w.reduce((a, b) => a + b, 0);
    let x = x0; const cells = p.map(([v, name], i) => { const ww = (w[i] / sum) * (W - 16), q = typeof v !== "number", o = rect(x, y, ww, h, q ? "#ffe2d3" : [SKY, SUN, MINT][eq ? 0 : i % 3], INK, 3, 4) + text(x + ww / 2, y + h / 2 + 1, v, p.length > 7 ? 17 : 22, q ? ASK : INK, "middle", false) + (name ? text(x + ww / 2, y + h + 18, name, 17) : ""); x += ww; return o; }).join("");
    const qa = typeof all !== "number" && !/\d/.test(String(all));
    return svg(W, y + h + (p.some((q) => q[1]) ? 32 : 8), path(`M${x0} ${y - 6} V${y - 16} H${W - 8} V${y - 6}`, "none", LINE, 2.5) + text(W / 2, y - 33, all, 22, qa ? ASK : INK) + cells, "テープの ず");
  },
  array: ({ r, c }) => { const s = Math.min(26, 230 / Math.max(r, 1)), g = 10, W = c * (s + g) + 10, H = r * s + 18; return svg(W, H, seq(c, (i) => rect(5 + i * (s + g), 3, s + 4, H - 6, "#fff", SOFT, 2.5, 12) + seq(r, (j) => circ(7 + i * (s + g) + s / 2, 9 + j * s + s / 2, s * 0.36, "#ff9b6a", "#d8622d", 2)).join("")).join(""), "ならんだ まる"); },
  plates: ({ per, n }) => {
    const cols = n > 4 ? Math.ceil(n / 2) : n, k = per > 6 ? 3 : per > 4 ? 3 : 2, s = 27, pw = k * s + 34, ph = Math.ceil(per / k) * s + 34, W = cols * (pw + 8), H = Math.ceil(n / cols) * (ph + 6);
    return svg(W, H, seq(n, (i) => { const x = (i % cols) * (pw + 8) + pw / 2 + 4, y = Math.floor(i / cols) * (ph + 6) + ph / 2 + 3; return oval(x, y, pw / 2, ph / 2, "#fff", "#9fb4d6", 3) + oval(x, y, pw / 2 - 9, ph / 2 - 9, "#f3f7ff", "#d5e0f2", 2) + seq(per, (j) => icon("berry", x + ((j % k) - (Math.min(k, per - Math.floor(j / k) * k) - 1) / 2) * s, y + (Math.floor(j / k) - (Math.ceil(per / k) - 1) / 2) * s, 26)).join(""); }).join(""), "おさらに のった いちご");
  },
  ruler: ({ mm, k }) => {
    const u = 4.9, x0 = 16, y = 74, W = x0 * 2 + 100 * u + 8, L = mm * u;
    const obj = k === "tape" ? rect(x0, 26, L, 30, "#ff9dbf", "#d9578a", 3, 3) + line([x0, 41], [x0 + L, 41], "#ffd3e3", 3) : k === "crayon" ? rect(x0, 24, L - 16, 32, "#7cc7ff", "#2f7fd6", 3, 4) + poly([[x0 + L - 16, 30], [x0 + L, 36], [x0 + L, 44], [x0 + L - 16, 50]], "#4a9fe8", "#2f7fd6", 3) : rect(x0, 26, L - 24, 28, "#ffd05c", "#c98b14", 3, 2) + poly([[x0 + L - 24, 26], [x0 + L, 40], [x0 + L - 24, 54]], "#f6dcb8", "#a9743a", 3) + poly([[x0 + L - 8, 35.4], [x0 + L, 40], [x0 + L - 8, 44.6]], INK, INK, 1);
    return svg(W, 146, rect(4, y, W - 8, 64, "#fff6d8", "#d9a92c", 3, 6) + seq(101, (i) => line([x0 + i * u, y + 2], [x0 + i * u, y + (i % 10 === 0 ? 26 : i % 5 === 0 ? 19 : 12)], i % 10 === 0 ? INK : "#8d94a8", i % 10 === 0 ? 3 : 1.5)).join("") + seq(11, (i) => text(x0 + i * 10 * u, y + 42, i, 19, INK, "middle", false)).join("") + line([x0, 18], [x0, y], ASK, 2, 'stroke-dasharray="5 5"') + line([x0 + L, 18], [x0 + L, y], ASK, 2, 'stroke-dasharray="5 5"') + obj, "ものさし");
  },
  masu2: ({ l, d }) => { const W = l * 104 + d * 52 + 20; return svg(W, 138, seq(l, (i) => cup(10 + i * 104, 14, 88, 112, 10, false) + text(54 + i * 104, 78, "1L", 26, "#0f6f86", "middle", false)).join("") + seq(d, (i) => cup(16 + l * 104 + i * 52, 72, 42, 54, 10, false) + text(37 + l * 104 + i * 52, 104, "1dL", 17, "#0f6f86", "middle", false)).join(""), "ます"); },
  masu: ({ full, part }) => svg((full + 1) * 118 + 8, 158, seq(full + 1, (i) => cup(10 + i * 118, 12, 92, 130, i < full ? 10 : part, true)).join("") + seq(full + 1, (i) => text(56 + i * 118, 24, "1L", 18, LINE, "middle", false)).join(""), "ます"),
  poly: ({ k, v, bad, names, sq }) => {
    const W = 180, H = 150; let ps = SHAPE[k][v % SHAPE[k].length];
    if (sq) { const s = 20, mx = Math.max(...ps.map((p) => p[0])), my = Math.max(...ps.map((p) => p[1])), ox = Math.round((9 - mx) / 2), oy = Math.round((7.5 - my) / 2); ps = ps.map(([x, y]) => [(x + ox) * s, (y + oy) * s]); return svg(W, H, gridBg(W, H, s) + poly(ps, "rgba(24,169,196,.32)", INK, 4), "かたち"); }
    ps = turnFit(ps, 0, W, H, null, false, names ? 34 : 18);
    if (bad === "open") return svg(W, H, path("M" + ps.map(pt).join(" L") + ` L${pt([ps[0][0] + (ps[ps.length - 1][0] - ps[0][0]) * 0.3, ps[0][1] + (ps[ps.length - 1][1] - ps[0][1]) * 0.3])}`, "none", INK, 5), "かたち");
    if (bad === "curve") { const a = ps[0], b = ps[1], c = center(ps), m = mid(a, b), q = [m[0] + (m[0] - c[0]) * 0.75, m[1] + (m[1] - c[1]) * 0.75]; return svg(W, H, path(`M${pt(a)} Q${pt([q[0], Math.min(H - 8, q[1])])} ${pt(b)} L${ps.slice(2).map(pt).join(" L")} Z`, SKY, INK, 5), "かたち"); }
    return svg(W, H, poly(ps, SKY, INK, 5) + (names ? ps.map((p) => circ(p[0], p[1], 6, ASK, "#fff", 2)).join("") + text(ps[0][0], Math.min(H - 10, ps[0][1] + 20), "ちょうてん", 16, ASK) + side(ps[1], ps[2], center(ps), "へん", 17, 22) : ""), "かたち");
  },
  corners: ({ at, turn }) => {
    const ds = [62, 118, 74, 132], K = ["ア", "イ", "ウ", "エ"], W = 480;
    return svg(W, 140, seq(4, (i) => { const d = i === at ? 90 : ds[i], t = ((turn + i * 2) % 8) * 45 + (i === at ? 20 : 0), c = [60 + i * 120, 66], half = d / 2, m = t; const p = [c[0] - 22 * Math.cos(rad(m)), c[1] - 22 * Math.sin(rad(m))], a = pol(p[0], p[1], 62, m - half), b = pol(p[0], p[1], 62, m + half); return poly([a, p, b], SUN, "none", 0) + path(`M${pt(a)} L${pt(p)} L${pt(b)}`, "none", INK, 5) + text(c[0], 128, K[i], 24, INK); }).join(""), "かど");
  },
  rect: ({ w, h, ask: q, area }) => {
    const k = Math.min(230 / w, 150 / h), W = w * k, H = h * k, x = 62, y = 38, c = [x + W / 2, y + H / 2], P = [[x, y], [x + W, y], [x + W, y + H], [x, y + H]];
    const corner = P.map((p, i) => { const s = 11, dx = i === 0 || i === 3 ? 1 : -1, dy = i < 2 ? 1 : -1; return path(`M${p[0] + dx * s} ${p[1]} v${dy * s} h${-dx * s}`, "none", BLUE, 2.5); }).join("");
    const lab = [];
    if (area) { lab.push(text(c[0], c[1], `${area}cm²`, 24, INK, "middle", false), side(P[0], P[3], c, `${h}cm`, 21, 34), side(P[0], P[1], c, "?cm", 21)); }
    else { if (q !== "x") lab.push(side(P[0], P[1], c, `${w}cm`)); lab.push(side(P[0], P[3], c, `${h}cm`, 21, 34)); if (q === "h") lab.push(side(P[1], P[2], c, "ア", 21, 26)); if (q === "w") lab.push(side(P[3], P[2], c, "ア", 21, 26)); }
    return svg(W + 124, H + 84 - (q === "w" ? 0 : 26), rect(x, y, W, H, SKY, INK, 4) + corner + lab.join(""), "四角い かたち");
  },
  frac: ({ k, n, d, uneven, cut }) => {
    const wholes = Math.max(1, Math.ceil(n / d)), col = (i) => (i < n ? (cut && i >= cut ? GOLD : AQUA) : "#fff");
    if (k === "circle") { const R = 62; return svg(wholes * 140 + 4, 136, seq(wholes, (w) => { const c = [70 + w * 140, 68], ang = uneven && d > 1 ? seq(d + 1, (i) => (i === 0 ? 0 : i === d ? 360 : i === 1 ? 62 : 62 + (298 / (d - 1)) * (i - 1))) : seq(d + 1, (i) => (i * 360) / d); return seq(d, (i) => { const a = pol(c[0], c[1], R, ang[i] - 90), b = pol(c[0], c[1], R, ang[i + 1] - 90); return path(`M${pt(c)} L${pt(a)} A${R} ${R} 0 ${ang[i + 1] - ang[i] > 180 ? 1 : 0} 1 ${pt(b)} Z`, col(w * d + i), INK, 3); }).join(""); }).join(""), "円を 分けた 図"); }
    if (k === "square") { const cols = d === 8 ? 4 : d === 4 ? 2 : d === 6 ? 3 : d === 10 ? 5 : d, rows = d / cols, s = 128; return svg(136, 136, seq(d, (i) => rect(4 + ((i % cols) * s) / cols, 4 + (Math.floor(i / cols) * s) / rows, s / cols, s / rows, col(i), INK, 3)).join(""), "四角を 分けた 図"); }
    const W = 330, h = 50; return svg(W + 8, wholes * 62, seq(wholes, (w) => { const cutx = uneven ? seq(d + 1, (i) => (i === 0 ? 0 : i === d ? 1 : i === 1 ? 0.18 : 0.18 + (0.82 / (d - 1)) * (i - 1))) : seq(d + 1, (i) => i / d); return seq(d, (i) => rect(4 + cutx[i] * W, 4 + w * 62, (cutx[i + 1] - cutx[i]) * W, h, col(w * d + i), INK, 3)).join(""); }).join(""), "テープを 分けた 図");
  },
  road: ({ a, b, c }) => {
    const A = [58, 128], B = [230, 40], C = [402, 128], house = (x, y, w, h, wall, roof) => rect(x - w / 2, y - h, w, h, wall, INK, 3) + poly([[x - w / 2 - 8, y - h], [x + w / 2 + 8, y - h], [x, y - h - 24]], roof, INK, 3) + rect(x - 7, y - 20, 14, 20, "#8a5a2e", INK, 2);
    return svg(460, 176, path(`M${pt(A)} L${pt(B)} L${pt(C)}`, "none", "#e3c08c", 20) + path(`M${pt(A)} L${pt(B)} L${pt(C)}`, "none", "#fff", 2.5, 'stroke-dasharray="10 9"') + line([A[0] + 26, A[1] + 6], [C[0] - 30, C[1] + 6], ASK, 4, 'stroke-dasharray="3 10"') + house(A[0], A[1] + 14, 40, 34, "#fff", "#ef6a5a") + house(C[0], C[1] + 14, 56, 42, "#fff6d8", "#2f7fd6") + circ(B[0], B[1] - 4, 20, LEAF, "#357c43", 3) + rect(B[0] - 4, B[1] + 14, 8, 14, "#8a5a2e", "none", 0) + text(A[0], 160, "家", 20) + text(C[0], 160, "学校", 20) + text(B[0] + 48, B[1] - 14, "公園", 20) + text(120, 68, `${a}m`, 21) + text(342, 68, `${b}m`, 21) + text(230, 152, `${c}m`, 21, ASK), "道の 図");
  },
  dial: ({ max, big, mid: md, small, v }) => {
    const R = 104, c = 116, a = (x) => (x / max) * 360 - 90, N = Math.round(max / small), K = big >= 1000;
    return svg(232, 262, rect(56, 204, 120, 50, "#ef6a5a", INK, 3, 12) + circ(c, c, R, "#fff", "#ef6a5a", 10) + seq(N, (i) => { const x = i * small, B = x % big === 0, M = md && x % md === 0, H = !md && x % (small * 5) === 0; return line(pol(c, c, R - 8, a(x)), pol(c, c, R - (B ? 26 : M ? 21 : H ? 18 : 14), a(x)), B ? INK : LINE, B ? 3.6 : M || H ? 2.6 : 1.6); }).join("") + (K ? "" : text(c, c + 34, "g", 20, LINE, "middle", false)) + line(pol(c, c, 20, a(v) + 180), pol(c, c, R - 12, a(v)), RED, 5) + circ(c, c, 9, RED, "#fff", 2) + seq(Math.round(max / big), (i) => { const p = pol(c, c, R - (K ? 50 : 42), a(i * big)); return text(p[0], p[1], K ? (i ? `${i}kg` : "0") : i * big, K ? 21 : 17, INK).replace(`stroke="${PAPER}"`, 'stroke="#fff"'); }).join(""), "はかり");
  },
  circle: ({ ask: q, r, d }) => {
    const c = [105, 100], R = 82, e = pol(c[0], c[1], R, -28), f = pol(c[0], c[1], R, 152), out = [circ(c[0], c[1], R, "#eaf8fb", INK, 4)];
    if (q === "c") out.push(circ(c[0], c[1], 6, ASK, "#fff", 2), ask(c[0] + 26, c[1] - 24));
    else if (q === "r" || r) out.push(line(c, e, q ? ASK : BLUE, 5), circ(c[0], c[1], 5, INK, "none", 0), q ? ask(c[0] + 30, c[1] - 42) : text(c[0] + 28, c[1] - 36, `${r}cm`, 22));
    else out.push(line(f, e, q ? ASK : BLUE, 5), circ(c[0], c[1], 5, INK, "none", 0), q ? ask(c[0] - 14, c[1] - 30) : text(c[0] - 14, c[1] - 28, `${d}cm`, 22));
    return svg(210, 200, out.join(""), "円");
  },
  balls: ({ n, m, w, ask: q }) => { const s = n > 3 ? 62 : 74, W = n * s, H = m * s, x = 14, y = 12; return svg(W + 74, H + 56, rect(x, y, W, H, "#fff6e3", "#a9743a", 6, 4) + seq(m, (j) => seq(n, (i) => `<g>${circ(x + s / 2 + i * s, y + s / 2 + j * s, s / 2 - 3, ["#8fdcf0", "#ffb3cd", "#ffe08a", "#bdeabd"][(i + j) % 4], INK, 3)}${path(`M${x + i * s + s * 0.28} ${y + j * s + s * 0.36} q${s * 0.08} ${-s * 0.14} ${s * 0.2} ${-s * 0.14}`, "none", "#fff", 5)}</g>`).join("")).join("") + path(`M${x} ${y + H + 10} v10 H${x + W} v-10`, "none", LINE, 2.5) + text(x + W / 2, y + H + 34, `${w}cm`, 22) + (q ? ask(x + W + 30, y + H / 2) : ""), "箱に 入った ボール"); },
  circles: ({ n }) => { const r = 46, W = n * r * 2; return svg(W + 60, 112, seq(n, (i) => circ(30 + r + i * r * 2, 54, r, "#eaf8fb", INK, 4) + circ(30 + r + i * r * 2, 54, 4, INK, "none", 0)).join("") + line([30, 54], [30 + W, 54], ASK, 4) + text(13, 54, "ア", 22, ASK) + text(W + 47, 54, "イ", 22, ASK), "ならんだ 円"); },
  fline: ({ d, n }) => { const W = 460, x = (i) => 30 + (i / d) * 400; return svg(W, 100, line([14, 66], [446, 66], INK, 4) + seq(d + 1, (i) => line([x(i), 66], [x(i), i === 0 || i === d ? 44 : 52], i === 0 || i === d ? INK : LINE, 3)).join("") + text(x(0), 86, "0", 21, INK, "middle", false) + text(x(d), 86, "1", 21, INK, "middle", false) + path(`M${n2(x(n))} 6 V34 M${n2(x(n) - 9)} 26 L${n2(x(n))} 40 L${n2(x(n) + 9)} 26`, "none", ASK, 6), "数の線"); },
  bar: ({ title, labels, values, step, unit }) => {
    const top = 10, W = 420, x0 = 58, y0 = 214, h = 168, y = (v) => y0 - (v / (step * top)) * h, bw = (W - x0 - 14) / labels.length;
    return svg(W, 256, text(W / 2 + 14, 14, title, 19) + text(x0 - 10, 22, unit, 15, LINE, "end") + seq(top + 1, (i) => line([x0, y(i * step)], [W - 8, y(i * step)], i % 5 ? "#dfe5f1" : "#a9b5d0", i % 5 ? 1.6 : 2.6) + (i % 5 ? "" : text(x0 - 10, y(i * step), i * step, 18, INK, "end", false))).join("") + labels.map((l, i) => rect(x0 + bw * i + bw * 0.24, y(values[i]), bw * 0.52, y0 - y(values[i]), [AQUA, "#ff9dbf", GOLD, LEAF, "#a98be8"][i % 5], INK, 2.5, 3) + text(x0 + bw * (i + 0.5), y0 + 22, l, l.length > 4 ? 15 : 18, INK, "middle", false)).join("") + line([x0, y0], [W - 8, y0], INK, 3.5) + line([x0, y0], [x0, 40], INK, 3.5), "ぼうグラフ");
  },
  table: ({ title, head, rows }) => `<div class="fig-table-wrap">${title ? `<p>${esc(title)}</p>` : ""}<table class="fig-table"><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td${c === "ア" ? ' class="is-ask"' : ""}>${esc(c)}</td>` : `<th>${esc(c)}</th>`)).join("")}</tr>`).join("")}</table></div>`,
  sides: ({ s, marks }) => { const p0 = triBySides(s), ps = turnFit(p0, 0, 210, 176, null, false, 38), c = center(ps); return svg(210, 176, poly(ps, SKY, INK, 4) + (marks ? (s[0] === s[1] ? ps.map((p, i) => angleMark(p, ps[(i + 1) % 3], ps[(i + 2) % 3], null, { r: 24, c: ASK, round: true })).join("") : [0, 1].map((i) => angleMark(ps[i], ps[(i + 1) % 3], ps[(i + 2) % 3], null, { r: 26, c: ASK, round: true })).join("")) : side(ps[0], ps[1], c, `${s[0]}cm`, 19) + side(ps[1], ps[2], c, `${s[1]}cm`, 19, 30) + side(ps[2], ps[0], c, `${s[2]}cm`, 19, 30)), "三角形"); },
  ang: ({ deg, len, turn }) => { const t = turn * 90, p = [[0, 0], pol(0, 0, len, t - deg / 2), pol(0, 0, len, t + deg / 2)], xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), o = [85 - (Math.min(...xs) + Math.max(...xs)) / 2, 75 - (Math.min(...ys) + Math.max(...ys)) / 2], q = p.map(([x, y]) => [x + o[0], y + o[1]]); return svg(170, 150, angleMark(q[0], q[1], q[2], null, { r: 22, c: ASK, round: true }) + path(`M${pt(q[1])} L${pt(q[0])} L${pt(q[2])}`, "none", INK, 5), "角"); },
  intri: ({ r, base }) => { const c = [105, 100], R = 82, h = Math.asin(base / 2 / r) * (180 / Math.PI), a = pol(c[0], c[1], R, 90 - h), b = pol(c[0], c[1], R, 90 + h); return svg(210, 200, circ(c[0], c[1], R, "#f4fbfd", LINE, 3) + poly([c, a, b], SUN, INK, 4) + circ(c[0], c[1], 5, INK, "none", 0) + text(c[0], (a[1] + 4 + R + c[1]) / 2 - 2, `${base}cm`, 18) + text(c[0] - 40, c[1] + 26, `${r}cm`, 18) + text(c[0] + 40, c[1] + 26, `${r}cm`, 18) + text(c[0], c[1] - 16, "中心", 16, LINE), "円と 三角形"); },
  protractor: ({ deg }) => {
    const c = [190, 176], R = 152; return svg(380, 208, path(`M${c[0] - R} ${c[1]} A${R} ${R} 0 0 1 ${c[0] + R} ${c[1]} Z`, "#fff8dc", "#d9a92c", 3) + seq(181, (i) => line(pol(c[0], c[1], R - 2, -i), pol(c[0], c[1], R - (i % 10 === 0 ? 18 : i % 5 === 0 ? 13 : 8), -i), i % 10 === 0 ? INK : "#a9a48c", i % 10 === 0 ? 2.4 : 1)).join("") + line(c, [c[0] + R + 30, c[1]], RED, 5) + line(c, pol(c[0], c[1], R + 18, -deg), RED, 5) + seq(19, (i) => { const p = pol(c[0], c[1], R - 30, -i * 10); return text(p[0], p[1] + (i % 18 ? 0 : 12), i * 10, 13, INK).replace(`stroke="${PAPER}"`, 'stroke="#fff8dc"'); }).join("") + path(`M${c[0] + 40} ${c[1]} A40 40 0 0 0 ${pt(pol(c[0], c[1], 40, -deg))}`, "none", ASK, 5) + ask(...pol(c[0], c[1], 62, -deg / 2), "ア", 22), "分度器");
  },
  lineang: ({ a }) => { const c = [170, 128]; return svg(340, 160, line([14, 128], [326, 128], INK, 5) + line(c, pol(c[0], c[1], 118, -a), INK, 5) + angleMark(c, [326, 128], pol(c[0], c[1], 100, -a), `${a}°`, { r: 32, round: true }) + angleMark(c, [14, 128], pol(c[0], c[1], 100, -a), "ア", { r: 38, c: ASK, round: true }), "直線と 角"); },
  jougi: ({ k, at }) => { const ps = k === 45 ? [[30, 160], [180, 160], [30, 10]] : [[30, 160], [200, 160], [30, 62]], ang = k === 45 ? [90, 45, 45] : [90, 30, 60], order = k === 45 ? [1, 0, 2] : [1, 2, 0], i = order[at], hole = ps.map((p) => { const c = center(ps); return [c[0] + (p[0] - c[0]) * 0.36, c[1] + (p[1] - c[1]) * 0.36]; }); return svg(232, 186, poly(ps, "#bfeedd", "#2f8f6b", 5) + poly(hole, PAPER, "#2f8f6b", 3) + ps.map((p, j) => (j === i ? angleMark(p, ps[(j + 1) % 3], ps[(j + 2) % 3], "ア", { r: ang[j] === 90 ? 26 : 34, gap: 14 }) : ang[j] === 90 ? angleMark(p, ps[(j + 1) % 3], ps[(j + 2) % 3], null, { r: 24 }) : "")).join(""), "三角じょうぎ"); },
  twoang: ({ a, b, sub }) => {
    const c = [170, 150], L = 118, e0 = pol(c[0], c[1], L, 0), eA = pol(c[0], c[1], L, -a), eB = pol(c[0], c[1], L, sub ? -b : -(a + b));
    const tri = (p, q, f, s) => poly([c, p, q], f, s, 3, 'fill-opacity=".55"');
    if (sub) return svg(330, 176, tri(e0, eA, "#bfeedd", "#2f8f6b") + tri(e0, eB, "#ffd9a8", "#d58a26") + angleMark(c, e0, eB, `${b}°`, { r: 40, round: true }) + angleMark(c, eB, eA, "ア", { r: 56, round: true }) + text(48, 26, `大きい 角 ${a}°`, 17, INK, "start"), "かさねた 三角じょうぎ");
    return svg(330, 194, tri(e0, eA, "#bfeedd", "#2f8f6b") + tri(eA, eB, "#ffd9a8", "#d58a26") + angleMark(c, e0, eA, `${a}°`, { r: 52, round: true, gap: 22 }) + angleMark(c, eA, eB, `${b}°`, { r: 52, round: true, gap: 22 }) + path(`M${c[0] + 26} ${c[1]} A26 26 0 ${a + b > 180 ? 1 : 0} 0 ${pt(pol(c[0], c[1], 26, -(a + b)))}`, "none", ASK, 6) + ask(c[0], c[1] + 22, "ア", 20), "かさねた 三角じょうぎ");
  },
  crossang: ({ a, ask: q }) => { const c = [150, 90], L = 118, p = [pol(c[0], c[1], L, 0), pol(c[0], c[1], L, -a), pol(c[0], c[1], L, 180), pol(c[0], c[1], L, 180 - a)]; return svg(300, 180, line(p[0], p[2], INK, 5) + line([c[0] + (p[1][0] - c[0]) * 0.72, c[1] + (p[1][1] - c[1]) * 0.72], [c[0] + (p[3][0] - c[0]) * 0.72, c[1] + (p[3][1] - c[1]) * 0.72], INK, 5) + angleMark(c, p[0], p[1], `${a}°`, { r: 30, round: true }) + (q === "op" ? angleMark(c, p[2], p[3], "ア", { r: 30, round: true }) : angleMark(c, p[1], p[2], "ア", { r: 30, round: true })), "交わる 直線"); },
  lineg: ({ title, labels, values, unit, max, big, small }) => { const W = 440, x0 = 50, y0 = 224, h = 180, y = (v) => y0 - (v / max) * h, dx = (W - x0 - 34) / (labels.length - 1), x = (i) => x0 + 8 + dx * i; return svg(W, 262, text(W / 2 + 10, 14, title, 18) + text(x0 - 9, 20, unit, 14, LINE, "end") + seq(max / small + 1, (i) => line([x0, y(i * small)], [W - 6, y(i * small)], i % (big / small) ? "#e7ecf5" : "#a9b5d0", i % (big / small) ? 1.1 : 2) + (i % (big / small) ? "" : text(x0 - 9, y(i * small), i * small, 16, INK, "end", false))).join("") + labels.map((l, i) => line([x(i), y0], [x(i), 44], "#d3dcec", 1.2) + text(x(i), y0 + 20, l, 15.5, INK, "middle", false)).join("") + line([x0, y0], [W - 6, y0], INK, 3) + line([x0, y0], [x0, 40], INK, 3) + path("M" + values.map((v, i) => pt([x(i), y(v)])).join(" L"), "none", RED, 4) + values.map((v, i) => circ(x(i), y(v), 5.5, RED, "#fff", 2)).join(""), "おれ線グラフ"); },
  grid: ({ w, h, cut }) => { const s = 30, W = (w + 2) * s, H = (h + 2) * s; return svg(W, H, gridBg(W, H, s) + seq(w * h, (i) => (i < w && i >= w - cut ? "" : rect((1 + (i % w)) * s, (1 + Math.floor(i / w)) * s, s, s, "#9fe0ee", "#1f87a3", 2))).join(""), "方眼"); },
  ell: ({ w, h, a, b, line: ln }) => { const k = Math.min(230 / w, 170 / h), x = 58, y = 34, X = (v) => x + v * k, Y = (v) => y + v * k, P = [[X(0), Y(0)], [X(w - a), Y(0)], [X(w - a), Y(b)], [X(w), Y(b)], [X(w), Y(h)], [X(0), Y(h)]]; return svg(w * k + 116, h * k + 72, (ln ? rect(X(w - a), Y(0), a * k, b * k, "#ffe2d3", ASK, 3, 0, 'stroke-dasharray="7 6"') : "") + poly(P, SKY, INK, 4) + text(X(0) - 30, Y(h / 2), `${h}cm`, 20) + text(X(w / 2), Y(h) + 22, `${w}cm`, 20) + text(X(w - a / 2), Y(b) - 16, `${a}cm`, 19) + text(X(w - a) + 28, Y(b / 2) - 6, `${b}cm`, 19), "L字の 形"); },
  twolines: ({ k, turn }) => { const W = 170, H = 150, c = [85, 75], rot = (p) => { const a = rad(turn); return [c[0] + p[0] * Math.cos(a) - p[1] * Math.sin(a), c[1] + p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }, L = 62, two = { perp: [[-L, 0], [L, 0], [0, -L], [0, L]], near: [[-L, 0], [L, 0], pol(0, 0, L, 73), pol(0, 0, L, 253)], cross: [[-L, 0], [L, 0], pol(0, 0, L, 48), pol(0, 0, L, 228)], para: [[-L, -18], [L, -18], [-L, 18], [L, 18]], slant: [[-L, -22], [L, -10], [-L, 22], [L, 8]] }[k].map(rot); return svg(W, H, line(two[0], two[1], INK, 5) + line(two[2], two[3], BLUE, 5), "ふたつの 直線"); },
  parawidth: ({ a }) => { const p = (x, y) => [40 + x + y * 0.0, 30 + y], s = -0.18, L1 = [[20, 52], [360, 52 + 340 * s + 60]], n = [Math.sin(Math.atan(-s)) * 0, 0]; const A = [24, 70], B = [360, 30], v = [B[0] - A[0], B[1] - A[1]], l = Math.hypot(...v), u = [v[0] / l, v[1] / l], q = [-u[1], u[0]], d = 78, off = (P) => [P[0] + q[0] * d, P[1] + q[1] * d], M = (t) => [A[0] + v[0] * t, A[1] + v[1] * t]; void p, L1, n; const m1 = M(0.28), m2 = M(0.74); return svg(400, 170, line(A, B, INK, 5) + line(off(A), off(B), INK, 5) + line(m1, off(m1), BLUE, 4) + line(m2, off(m2), ASK, 4) + angleMark(m1, B, off(m1), null, { r: 18 }) + angleMark(m2, A, off(m2), null, { r: 18, c: ASK }) + text(...mid(m1, off(m1)).map((z, i) => z + (i ? 0 : 36)), `${a}cm`, 21) + ask(mid(m2, off(m2))[0] + 30, mid(m2, off(m2))[1], "ウ", 22) + text(A[0] - 10, A[1], "ア", 21) + text(off(A)[0] - 14, off(A)[1], "イ", 21), "平行な 直線"); },
  paraang: ({ a, same }) => { const y1 = 52, y2 = 142, c1 = [190 + 45 / Math.tan(rad(a)), y1], c2 = [190 - 45 / Math.tan(rad(a)), y2], up = pol(c1[0], c1[1], 46, -a), dn = pol(c2[0], c2[1], 40, 180 - a), R = 360; return svg(380, 192, line([30, y1], [R, y1], INK, 5) + line([30, y2], [R, y2], INK, 5) + line(up, dn, BLUE, 5) + angleMark(c1, [R, y1], up, `${a}°`, { r: 26, round: true }) + (same ? angleMark(c2, [R, y2], c1, "ウ", { r: 26, round: true }) : angleMark(c2, [30, y2], c1, "ウ", { r: 26, round: true })) + text(16, y1, "ア", 21) + text(16, y2, "イ", 21), "平行な 直線と 角"); },
  quad: ({ k }) => { const s = 24, W = 216, H = 168, base = { trap: [[1, 5], [8, 5], [6, 1], [3, 1]], para: [[1, 5], [6, 5], [8, 2], [3, 2]], rhombus: [[1, 3.5], [4.5, 6], [8, 3.5], [4.5, 1]], rect: [[1, 5], [8, 5], [8, 1.0], [1, 1.0]], square: [[2, 6], [7, 6], [7, 1], [2, 1]], kite: [[4.5, 0.6], [7, 2.6], [4.5, 6.5], [2, 2.6]], free1: [[1, 5], [7, 6], [7, 1], [3, 2]], free2: [[1, 6], [7, 6], [6, 1], [2, 3]] }[k].map(([x, y]) => [x * s, y * s]); const eq = { trap: [], free1: [], free2: [], kite: [[0, 1, 1], [3, 0, 1], [1, 2, 2], [2, 3, 2]], para: [[0, 1, 1], [2, 3, 1], [1, 2, 2], [3, 0, 2]], rhombus: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 0, 1]], rect: [[0, 1, 1], [2, 3, 1], [1, 2, 2], [3, 0, 2]], square: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 0, 1]] }[k]; return svg(W, H, gridBg(W, H, s) + poly(base, "rgba(24,169,196,.3)", INK, 4) + eq.map(([i, j, n]) => ticks(base[i], base[j], n)).join(""), "四角形"); },
  quadask: ({ k, a, b, d = 70, ask: q }) => {
    if (k === "rhombus") { const P = [[20, 90], [120, 150], [220, 90], [120, 30]], c = [120, 90]; return svg(250, 184, poly(P, ROSE, INK, 4) + side(P[0], P[1], c, `${a}cm`, 21, 26) + [0, 1, 2, 3].map((i) => ticks(P[i], P[(i + 1) % 4], 1)).join(""), "ひし形"); }
    const L = 190, h = 96, t = h / Math.tan(rad(d)), x = Math.max(44, 44 - t), P = [[x, 146], [x + L, 146], [x + L + t, 50], [x + t, 50]], c = center(P), W = Math.max(...P.map((p) => p[0])) + 60;
    const out = [poly(P, SKY, INK, 4)];
    if (q === "len") out.push(side(P[0], P[1], c, `${b}cm`), side(P[0], P[3], c, `${a}cm`, 20, 34), side(P[2], P[3], c, "ア", 21, 24));
    else { out.push(angleMark(P[0], P[1], P[3], `${d}°`, { r: 26, round: true })); out.push(q === "op" ? angleMark(P[2], P[3], P[1], "ア", { r: 26, round: true }) : angleMark(P[1], P[2], P[0], "ア", { r: 26, round: true })); }
    return svg(W, 188, out.join(""), "平行四辺形");
  },
  areafig: ({ k, a, b, h, s }) => {
    const y1 = 150, y0 = 40, hh = y1 - y0, dash = 'stroke-dasharray="7 6"';
    if (k === "rhombus") { const P = [[20, 96], [140, 162], [260, 96], [140, 30]]; return svg(290, 190, poly(P, ROSE, INK, 4) + line(P[0], P[2], BLUE, 3, dash) + line(P[1], P[3], BLUE, 3, dash) + text(196, 82, `${a}cm`, 21) + text(170, 124, `${b}cm`, 21, INK, "start"), "ひし形"); }
    const x = 40, L = 190;
    if (k === "para") { const t = 46, P = [[x, y1], [x + L, y1], [x + L + t, y0], [x + t, y0]]; return svg(x + L + t + 50, 188, poly(P, SKY, INK, 4) + line([x + t, y0], [x + t, y1], ASK, 4, dash) + angleMark([x + t, y1], [x + L, y1], [x + t, y0], null, { r: 18, c: ASK }) + text(x + t + 34, y0 + hh / 2, `${h}cm`, 21) + text(x + L / 2, y1 + 22, `${b}cm`, 21) + text(x + L + t / 2 + 32, y0 + hh / 2 + 10, `${s}cm`, 19, LINE), "平行四辺形"); }
    if (k === "tri") { const t = 74, P = [[x, y1], [x + L, y1], [x + t, y0]]; return svg(x + L + 44, 188, poly(P, SUN, INK, 4) + line([x + t, y0], [x + t, y1], ASK, 4, dash) + angleMark([x + t, y1], [x + L, y1], [x + t, y0], null, { r: 18, c: ASK }) + text(x + t + 34, y0 + hh * 0.66, `${h}cm`, 21) + text(x + L / 2, y1 + 22, `${b}cm`, 21), "三角形"); }
    const B = 200, A = Math.max(60, (a / b) * B), o = (B - A) * 0.4, P = [[x, y1], [x + B, y1], [x + o + A, y0], [x + o, y0]]; return svg(x + B + 44, 190, poly(P, MINT, INK, 4) + line([x + o + 6, y0], [x + o + 6, y1], ASK, 4, dash) + angleMark([x + o + 6, y1], [x + B, y1], [x + o + 6, y0], null, { r: 18, c: ASK }) + text(x + o + 42, y0 + hh / 2, `${h}cm`, 21) + text(x + B / 2, y1 + 22, `${b}cm`, 21) + text(x + o + A / 2, y0 - 18, `${a}cm`, 21), "台形");
  },
  boxdim: ({ d, w, h }) => { const m = Math.max(d, w, h), k = 120 / m, W = Math.max(46, w * k), H = Math.max(40, h * k), D = Math.max(24, d * k * 0.55), x = 24, y = 24 + D * 0.7, f = [[x, y], [x + W, y], [x + W, y + H], [x, y + H]], b = f.map(([p, q]) => [p + D, q - D * 0.7]); return svg(x + W + D + 64, y + H + 40, poly([f[0], b[0], b[1], f[1]], "#dff6fb", INK, 3.5) + poly([f[1], b[1], b[2], f[2]], "#7fd3ea", INK, 3.5) + poly(f, "#b5ebf6", INK, 3.5) + text(x + W / 2, y + H + 20, `${w}cm`, 20) + text(x + W + D + 30, y - D * 0.7 + H / 2, `${h}cm`, 20) + text(x + W + D / 2 + 26, y + H - D * 0.2, `${d}cm`, 20), "箱の 形"); },
  cubes: ({ w, d, h }) => { const s = 34, e = 16, o = []; for (let z = 0; z < h; z++) for (let q = d - 1; q >= 0; q--) for (let i = 0; i < w; i++) { const x = 10 + i * s + q * e, y = 14 + (h - 1 - z) * s + (d - q) * e; o.push(poly([[x, y], [x + e, y - e], [x + s + e, y - e], [x + s, y]], "#d6f5fb", "#1f87a3", 2) + poly([[x + s, y], [x + s + e, y - e], [x + s + e, y - e + s], [x + s, y + s]], "#5fc2da", "#1f87a3", 2) + poly([[x, y], [x + s, y], [x + s, y + s], [x, y + s]], "#a5e4f1", "#1f87a3", 2)); } return svg(20 + w * s + d * e, 24 + h * s + d * e, o.join(""), "つみ木"); },
  ellbox: ({ w, h, d, a, b }) => { const k = Math.min(170 / w, 130 / h), D = 38, x = 50, y = 44, X = (v) => x + v * k, Y = (v) => y + v * k, P = [[X(0), Y(0)], [X(w - a), Y(0)], [X(w - a), Y(b)], [X(w), Y(b)], [X(w), Y(h)], [X(0), Y(h)]], q = P.map(([m, n]) => [m + D, n - D * 0.62]); return svg(w * k + D + 116, h * k + 84, poly([P[0], q[0], q[1], P[1]], "#dff6fb", INK, 3) + poly([P[1], q[1], q[2], P[2]], "#7fd3ea", INK, 3) + poly([P[2], q[2], q[3], P[3]], "#dff6fb", INK, 3) + poly([P[3], q[3], q[4], P[4]], "#7fd3ea", INK, 3) + poly(P, "#b5ebf6", INK, 3.5) + text(X(0) - 26, Y(h / 2), `${h}cm`, 18) + text(X(w / 2), Y(h) + 20, `${w}cm`, 18) + text(X(w - a) - 26, Y(b / 2) + 4, `${b}cm`, 17) + text(X(w - a / 2), Y(b) + 18, `${a}cm`, 17) + text(X(w) + D / 2 + 26, Y(h) - 6, `${d}cm`, 18), "L字の 立体"); },
  circlepart: ({ r, d, k }) => { if (k === "half") { const R = 100; return svg(250, 160, path(`M25 122 A${R} ${R} 0 0 1 225 122 Z`, "#9fe0ee", INK, 4) + (d ? text(125, 142, `${d}cm`, 22) : line([125, 122], [225, 122], ASK, 5) + circ(125, 122, 5, INK, "none", 0) + text(175, 142, `${r}cm`, 22)), "半円"); } const s = 150; return svg(s + 84, s + 46, rect(14, 12, s, s, "#9fe0ee", INK, 4) + circ(14 + s / 2, 12 + s / 2, s / 2, "#fff", INK, 3.5) + text(14 + s / 2, s + 32, `${r * 2}cm`, 21), "正方形と 円"); },
  triang: ({ a, b }) => {
    // いちばん大きい角を 上に おく（下の2つの字が ぶつからない）
    const v = [[a, `${a}°`], [b, `${b}°`], [180 - a - b, "ア"]].sort((x, y) => x[0] - y[0]), [p, q, r] = [v[0], v[1], v[2]], l = (100 * Math.sin(rad(q[0]))) / Math.sin(rad(r[0]));
    const ps = turnFit([[0, 0], [100, 0], [l * Math.cos(rad(p[0])), -l * Math.sin(rad(p[0]))]], 0, 320, 210, null, false, 26), g = (x) => (x[1] === "ア" ? undefined : 20);
    return svg(320, 210, poly(ps, SUN, INK, 4) + [p, q, r].map((x, i) => angleMark(ps[i], ps[(i + 1) % 3], ps[(i + 2) % 3], x[1], { r: 26, round: true, gap: g(x) })).join(""), "三角形");
  },
  quadang: ({ v }) => {
    let best = null; for (const L of [60, 75, 90, 110, 130]) { const A = [0, 0], B = [100, 0], D = [L * Math.cos(rad(v[0])), -L * Math.sin(rad(v[0]))], u = [Math.cos(rad(180 - v[1])), -Math.sin(rad(180 - v[1]))], w = rad(-v[0] + 180 - 0), e = [Math.cos(w + rad(v[3])), Math.sin(w + rad(v[3]))]; const det = u[0] * -e[1] + u[1] * e[0]; if (Math.abs(det) < 1e-6) continue; const rx = D[0] - B[0], ry = D[1] - B[1], t = (rx * -e[1] + ry * e[0]) / det, s = (u[0] * ry - u[1] * rx) / det; if (t > 25 && s > 25 && t < 200 && s < 220) { const m = Math.min(t, s, L); if (!best || m > best.m) best = { m, ps: [A, B, [B[0] + u[0] * t, B[1] + u[1] * t], D] }; } }
    const ps = turnFit(best?.ps ?? [[0, 0], [100, 0], [90, -80], [10, -80]], 0, 300, 210, null, false, 20), lab = [`${v[0]}°`, `${v[1]}°`, `${v[2]}°`, "ア"]; return svg(300, 210, poly(ps, MINT, INK, 4) + ps.map((p, i) => angleMark(p, ps[(i + 1) % 4], ps[(i + 3) % 4], lab[i], { r: 22, round: true, gap: 19 })).join(""), "四角形");
  },
  isoang: ({ b, ask: q }) => { const h = Math.min(150, 70 * Math.tan(rad(b))), w = h / Math.tan(rad(b)), ps = [[130 - w, 172], [130 + w, 172], [130, 172 - h]], W = 260; const k = turnFit(ps, 0, W, 200, Math.min(1, 220 / (w * 2)), false, 18); return svg(W, 200, poly(k, SUN, INK, 4) + ticks(k[0], k[2], 1) + ticks(k[1], k[2], 1) + (q === "top" ? angleMark(k[0], k[1], k[2], `${b}°`, { r: 22, round: true, gap: 20 }) + angleMark(k[2], k[0], k[1], "ア", { r: 22, round: true }) : angleMark(k[2], k[0], k[1], `${180 - 2 * b}°`, { r: 22, round: true, gap: 20 }) + angleMark(k[0], k[1], k[2], "ア", { r: 22, round: true })), "二等辺三角形"); },
  polysplit: ({ n }) => { const ps = seq(n, (i) => pol(100, 100, 84, (i * 360) / n - 90)); return svg(200, 200, poly(ps, MINT, INK, 4) + seq(n - 3, (i) => line(ps[0], ps[i + 2], ASK, 3.5, 'stroke-dasharray="7 6"')).join(""), "多角形"); },
  trisss: ({ s, turn, flip }) => { const W = 176, H = 160, k = 16; return svg(W, H, gridBg(W, H, k) + poly(turnFit(triBySides(s), turn, W, H, k, flip), "rgba(255,191,63,.45)", INK, 4), "三角形"); },
  congpair: ({ s, ask: q, turn }) => { const p = triBySides(s), k = 17, W = 400, H = 196, a = turnFit(p, 0, 200, H, k), b = turnFit(p, turn, 200, H, k).map(([x, y]) => [x + 200, y]), ca = center(a), cb = center(b), lab = [[0, 1], [1, 2], [2, 0]]; return svg(W, H, poly(a, SKY, INK, 4) + poly(b, SUN, INK, 4) + lab.map(([i, j], n) => side(a[i], a[j], ca, `${s[n]}cm`, 18, 24)).join("") + side(b[lab[q][0]], b[lab[q][1]], cb, "ア", 20, 24), "合同な 三角形"); },
  congang: ({ v, ask: q, turn }) => { const l = (100 * Math.sin(rad(v[1]))) / Math.sin(rad(v[2])), p = [[0, 0], [100, 0], [l * Math.cos(rad(v[0])), -l * Math.sin(rad(v[0]))]], a = turnFit(p, 0, 200, 186, null, false, 20), k = dist(a[0], a[1]) / 100, b = turnFit(p, turn, 200, 186, Math.min(k, 1.2)).map(([x, y]) => [x + 205, y]); return svg(410, 190, poly(a, SKY, INK, 4) + poly(b, SUN, INK, 4) + a.map((x, i) => angleMark(x, a[(i + 1) % 3], a[(i + 2) % 3], `${v[i]}°`, { r: 19, round: true, gap: 18 })).join("") + angleMark(b[q], b[(q + 1) % 3], b[(q + 2) % 3], "ア", { r: 20, round: true }), "合同な 三角形"); },
  band: ({ title, labels, values, sum }) => { const x0 = 16, L = 500, x = (v) => x0 + (v / 100) * L, y = 78; return svg(532, 146, text(266, 16, title, 18) + seq(101, (i) => line([x(i), y - 4], [x(i), y - (i % 10 === 0 ? 18 : i % 5 === 0 ? 13 : 9)], i % 10 === 0 ? INK : "#9aa6c0", i % 10 === 0 ? 2.4 : 1.1)).join("") + seq(11, (i) => text(x(i * 10), y - 28, i * 10, 14, INK, "middle", false)).join("") + values.map((v, i) => rect(x(sum[i]), y, (v / 100) * L, 46, ["#8fdcf0", "#ffc2d8", "#ffe08a", "#d9dfeb"][i], INK, 2.5) + text(x(sum[i] + v / 2), y + 24, labels[i], v < 13 ? 13 : 16, INK, "middle", false)).join("") + text(526, y + 62, "（%）", 14, LINE, "end"), "帯グラフ"); },
  pie: ({ title, labels, values, sum }) => { const c = [150, 158], R = 104; return svg(300, 296, text(150, 14, title, 18) + seq(100, (i) => line(pol(c[0], c[1], R, i * 3.6 - 90), pol(c[0], c[1], R + (i % 10 === 0 ? 14 : i % 5 === 0 ? 10 : 6), i * 3.6 - 90), i % 10 === 0 ? INK : "#9aa6c0", i % 10 === 0 ? 2.4 : 1.2)).join("") + seq(10, (i) => { const p = pol(c[0], c[1], R + 26, i * 36 - 90); return text(p[0], p[1], i * 10, 14, INK, "middle", false); }).join("") + values.map((v, i) => { const a = pol(c[0], c[1], R, sum[i] * 3.6 - 90), b = pol(c[0], c[1], R, sum[i + 1] * 3.6 - 90), m = pol(c[0], c[1], R * 0.6, (sum[i] + v / 2) * 3.6 - 90); return path(`M${pt(c)} L${pt(a)} A${R} ${R} 0 ${v > 50 ? 1 : 0} 1 ${pt(b)} Z`, ["#8fdcf0", "#ffc2d8", "#ffe08a", "#d9dfeb"][i], INK, 2.5) + text(m[0], m[1], labels[i], v < 13 ? 13 : 16, INK, "middle", false); }).join(""), "円グラフ"); },
  prism: ({ k, r, h }) => { const W = 210, H = 220, c = [100, 56], R = 66, L = 104; if (k === "cyl") return svg(r ? 250 : W, H, path(`M${c[0] - R} ${c[1]} v${L} a${R} 22 0 0 0 ${R * 2} 0 v${-L}`, "#8fdcf0", INK, 4) + oval(c[0], c[1], R, 22, "#dff6fb", INK, 4) + (r ? line(c, [c[0] + R, c[1]], ASK, 4) + circ(c[0], c[1], 4, INK, "none", 0) + text(c[0] + 30, c[1] - 36, `${r}cm`, 19) + text(c[0] + R + 36, c[1] + L / 2 + 10, `${h}cm`, 20) : ""), "円柱"); const t = prismTop(k, R).map(([x, y]) => [c[0] + x, c[1] + y]), b = t.map(([x, y]) => [x, y + L]), n = t.length, cy = center(t)[1]; const faces = seq(n, (i) => [t[i], t[(i + 1) % n], b[(i + 1) % n], b[i]]), front = faces.filter((f) => { const s = (f[1][0] - f[0][0]); return s < -0.01 || (Math.abs(s) < 0.01 && f[0][1] > cy); }), clockwise = (t[1][0] - t[0][0]) * (t[2][1] - t[1][1]) - (t[1][1] - t[0][1]) * (t[2][0] - t[1][0]) > 0; const vis = clockwise ? faces.filter((f) => f[1][0] - f[0][0] < -0.01) : faces.filter((f) => f[1][0] - f[0][0] > 0.01); void front; return svg(W, H, vis.map((f, i) => poly(f, ["#8fdcf0", "#6fc8df", "#a9e4f1"][i % 3], INK, 4)).join("") + poly(t, "#dff6fb", INK, 4), "角柱"); },
  net: ({ k, d, h }) => {
    if (k === "cyl") { const R = 28, L = 2 * Math.PI * R, x = 30, y = 66, H = 78; return svg(L + 60 + (h ? 40 : 0), y + H + 66, rect(x, y, L, H, "#8fdcf0", INK, 4) + circ(x + L / 2, y - R - 2, R, "#dff6fb", INK, 4) + circ(x + L / 2, y + H + R + 2, R, "#dff6fb", INK, 4) + (d ? line([x + L / 2 - R, y - R - 2], [x + L / 2 + R, y - R - 2], BLUE, 3) + text(x + L / 2 + R + 30, y - R - 2, `${d}cm`, 18) + text(x + L + 28, y + H / 2, `${h}cm`, 18) + path(`M${x} ${y + H + 8} v8 H${n2(x + L / 2 - R - 12)} M${n2(x + L / 2 + R + 12)} ${y + H + 16} H${n2(x + L)} v-8`, "none", ASK, 3) + text(x + 34, y + H + 32, "?cm", 18, ASK) : ""), "てん開図"); }
    const n = k === "tri" ? 3 : 4, s = 54, H = 84, x = 24, y = 62; return svg(n * s + 48, y + H + 62, seq(n, (i) => rect(x + i * s, y, s, H, ["#8fdcf0", "#a9e4f1"][i % 2], INK, 4)).join("") + (k === "tri" ? poly([[x + s, y], [x + 2 * s, y], [x + 1.5 * s, y - s * 0.866]], SUN, INK, 4) + poly([[x + s, y + H], [x + 2 * s, y + H], [x + 1.5 * s, y + H + s * 0.866]], SUN, INK, 4) : rect(x + s, y - s, s, s, SUN, INK, 4) + rect(x + s, y + H, s, s, SUN, INK, 4)), "てん開図");
  },
  tree: () => { const o = [], A = ["A", "B", "C"]; let y = 18; A.forEach((a) => { const r = A.filter((x) => x !== a), y1 = y + 18; o.push(text(24, y1, a, 24, INK)); r.forEach((b, i) => { const c = r[1 - i], yy = y + i * 36; o.push(line([40, y1], [92, yy], LINE, 2.5), text(108, yy, b, 24, INK), line([124, yy], [176, yy], LINE, 2.5), text(192, yy, c, 24, INK), text(262, yy, `${a}${b}${c}`, 20, BLUE)); }); y += 78; }); return svg(310, 244, o.join(""), "えだ分かれの 図"); },
  links: ({ n }) => { const ps = seq(n, (i) => pol(110, 106, 82, (i * 360) / n - 90)); return svg(220, 214, ps.flatMap((p, i) => ps.slice(i + 1).map((q) => line(p, q, AQUA, 3))).join("") + ps.map((p, i) => circ(p[0], p[1], 16, GOLD, INK, 3) + text(p[0], p[1] + 1, "ABCDEFG"[i], 17, INK, "middle", false)).join(""), "チームを むすぶ 線"); },
  dots: ({ v }) => { const lo = Math.min(...v) - 1, hi = Math.max(...v) + 1, s = 44, W = (hi - lo) * s + 60, m = Math.max(...v.map((x) => v.filter((y) => y === x).length)), H = m * 25 + 56, y = H - 34, seen = {}; return svg(W, H, line([12, y], [W - 12, y], INK, 4) + seq(hi - lo + 1, (i) => line([30 + i * s, y], [30 + i * s, y - 8], INK, 3) + text(30 + i * s, y + 20, lo + i, 19, INK, "middle", false)).join("") + v.map((x) => { seen[x] = (seen[x] ?? 0) + 1; return circ(30 + (x - lo) * s, y - 6 - seen[x] * 24 + 8, 10, "#ff9b6a", "#d8622d", 2.5); }).join(""), "ドットプロット"); },
  scalepair: ({ k, a, b }) => { const u = Math.min(250 / (k * b), 150 / (k * a), 40 / Math.max(1, a * 0.4)), hh = a * k * u, y = hh + 16, A = [[20, y], [20 + b * u, y], [20 + b * u * 0.25, y - a * u]], x = 20 + b * u + 46, B = [[x, y], [x + b * k * u, y], [x + b * k * u * 0.25, y - hh]]; return svg(x + b * k * u + 24, y + 44, poly(A, SKY, INK, 4) + poly(B, SUN, INK, 4) + text((A[0][0] + A[1][0]) / 2, y + 20, `${b}cm`, 20) + ask((B[0][0] + B[1][0]) / 2, y + 24, "ア", 22), "拡大図"); },
  sym: ({ k, turn = 0, axes }) => { if (k === "heart") { const W = 170, H = 150; return svg(W, H, `<g transform="rotate(${turn} 85 75)">${path("M85 122 C38 88 30 62 44 44 C58 28 78 36 85 54 C92 36 112 28 126 44 C140 62 132 88 85 122 Z", ROSE, INK, 4)}</g>`, "形"); } const W = 170, H = 150, raw = SYM[k], ps = turnFit(raw, turn, W, H, null, false, axes ? 30 : 20), c = AXES[k] && k !== "isotri" ? center(ps) : center(ps), n = AXES[k]; const ax = !axes || !n ? "" : seq(n, (i) => { let dir; if (k === "isotri") dir = 90; else if (k === "rect" || k === "rhombus") dir = i * 90; else if (k === "square") dir = i * 45; else dir = 90 + (i * 180) / n; const p = pol(c[0], c[1], 74, dir), q = pol(c[0], c[1], 74, dir + 180); return line(p, q, ASK, 3, 'stroke-dasharray="7 6"'); }).join(""); return svg(W, H, poly(ps, ["#ffe08a", "#8fdcf0", "#ffc2d8", "#c9f0c8"][Object.keys(SYM).indexOf(k) % 4], INK, 4) + ax, "形"); },
  symlen: ({ a, b }) => { const c = 170, P = [[c, 52], [c + 74, 94], [c + 48, 186], [c, 186]], Q = P.map(([x, y]) => [2 * c - x, y]); return svg(340, 236, poly([...P, ...Q.slice(1, 3).reverse()], SKY, INK, 4) + line([c, 24], [c, 212], ASK, 3.5, 'stroke-dasharray="8 7"') + text(c, 12, "ア", 20) + text(c, 224, "イ", 20) + side(P[0], P[1], [c, 130], `${a}cm`, 21, 26) + side(P[1], P[2], [c, 130], `${b}cm`, 21, 36) + side(Q[0], Q[1], [c, 130], "ウ", 22, 24), "線対称な 形"); },
  blob: ({ v }) => { const { R, cells, W: w, H: h } = blobCells(v), s = 24; return svg(w * s, h * s, gridBg(w * s, h * s, s) + cells.map(([x, y, full]) => rect(x * s, y * s, s, s, full ? "#8fdcf0" : "#ffe9ad", GRID, 1)).join("") + path("M" + R.map(([x, y]) => pt([x * s, y * s])).join(" L") + " Z", "none", INK, 4), "方眼の 上の 池"); },
  island: ({ k, a, b, h }) => { const P = k === "tri" ? [[40, 160], [270, 160], [130, 34]] : [[30, 158], [280, 158], [210, 40], [90, 40]], c = center(P); let d = ""; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; seq(6, (j) => { const t = j / 6, x = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t, w = ((i * 6 + j) % 3) * 6 - 4, l = Math.hypot(x - c[0], y - c[1]); d += `${d ? " L" : "M"}${pt([x + ((x - c[0]) / l) * w, y + ((y - c[1]) / l) * w])}`; }); }); const U = k === "tri" ? "km" : "m", x = k === "tri" ? 130 : 100; return svg(320, 200, path(d + " Z", "#bfe8b8", "#4d9a55", 5) + poly(P, "none", ASK, 3.5, 'stroke-dasharray="8 7"') + line([x, k === "tri" ? 34 : 40], [x, 158], BLUE, 3, 'stroke-dasharray="6 6"') + text(x + 36, 112, `${h}${U}`, 20) + text(155, 180, `${b}${U}`, 20) + (a ? text(150, 20, `${a}${U}`, 20) : ""), "島や 公園の 図"); },
};
function tenFrame(blue, orange, out, offN = 0) {
  const s = 36, o = [rect(4, 4, 5 * s + 8, 2 * s + 8, "#fff", INK, 3.5, 8)];
  for (let i = 1; i < 5; i++) o.push(line([8 + i * s, 6], [8 + i * s, 2 * s + 10], SOFT, 2));
  o.push(line([6, 8 + s], [5 * s + 10, 8 + s], SOFT, 2));
  const dot = (x, y, c, e, x2) => circ(x, y, 13, c, e, 2.5) + (x2 ? line([x - 12, y - 12], [x + 12, y + 12], RED, 4.5) + line([x + 12, y - 12], [x - 12, y + 12], RED, 4.5) : "");
  seq(10, (i) => { const x = 8 + s / 2 + (i % 5) * s, y = 8 + s / 2 + Math.floor(i / 5) * s; if (i < blue) o.push(dot(x, y, "#7fd3ea", "#1f87a3", i >= 10 - offN)); else if (i < blue + orange) o.push(dot(x, y, "#ffb07a", "#d8622d")); });
  seq(out, (i) => o.push(dot(5 * s + 44 + (i % 5) * 32, 8 + s / 2 + Math.floor(i / 5) * s, blue === 10 && !orange ? "#7fd3ea" : "#ffb07a", blue === 10 && !orange ? "#1f87a3" : "#d8622d")));
  return svg(5 * s + 34 + Math.min(5, Math.max(1, out)) * 32, 2 * s + 16, o.join(""), "かぞえる わく");
}
function cup(x, y, w, h, tenth, scale) {
  const hh = (h * tenth) / 10; return rect(x, y, w, h, "#fff", "none", 0, 6) + (tenth ? rect(x + 3, y + h - hh, w - 6, hh, "#8fdcf0", "none", 0, 3) + line([x + 4, y + h - hh], [x + w - 4, y + h - hh], "#2ea7c4", 3) : "") + (scale ? seq(9, (i) => line([x + 3, y + h - ((i + 1) * h) / 10], [x + (i === 4 ? 30 : 20), y + h - ((i + 1) * h) / 10], INK, i === 4 ? 2.6 : 1.8)).join("") : "") + path(`M${x} ${y} V${y + h - 6} q0 6 6 6 H${x + w - 6} q6 0 6 -6 V${y}`, "none", INK, 4);
}

// 理科・社会の図は 別のファイル（同じ {t:…} の 形で よぶ）
Object.assign(F, RIKA_FIGS, SHAKAI_FIGS, CHIZU_FIGS);

export const FIG_TYPES = Object.keys(F);
export function figHTML(fig) {
  const f = F[fig?.t];
  if (!f) return "";
  return f(fig);
}
