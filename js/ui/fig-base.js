// 図（SVG の文字列）を かく ための 小さな部品と 色。fig.js（算数）・fig-rika.js・fig-shakai.js が 使う。画面に触らない。
export const INK = "#2a3350", LINE = "#7d88a6", SOFT = "#d7dff0", GRID = "#cfd9ec";
export const AQUA = "#18a9c4", SKY = "#c9eef5", GOLD = "#ffbf3f", SUN = "#fff0c2", LEAF = "#58b368", MINT = "#d4f0d8";
export const PINK = "#ff86b3", ROSE = "#ffdce9", RED = "#e2483d", BLUE = "#2f7fd6", ASK = "#f0642b", PAPER = "#fffdf6", WOOD = "#c98d52";
export const TONE = [["#ffcf5c", "#f0a92b", "#ffe59d"], ["#6fd0e6", "#2ea7c4", "#b8ecf6"], ["#ff9dbf", "#e86b98", "#ffd0e0"], ["#8fd58f", "#52ab58", "#c9f0c8"], ["#b79df0", "#8a6bd6", "#ddd0fb"]];

export const n2 = (n) => Math.round(n * 100) / 100;
export const pt = (p) => `${n2(p[0])},${n2(p[1])}`;
export const rad = (d) => (d * Math.PI) / 180;
export const pol = (cx, cy, r, d) => [cx + r * Math.cos(rad(d)), cy + r * Math.sin(rad(d))]; // 右が0度・下まわり
export const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
export const seq = (n, f = (i) => i) => Array.from({ length: n }, (_, i) => f(i));
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const line = (a, b, c = INK, w = 3, more = "") => `<line x1="${n2(a[0])}" y1="${n2(a[1])}" x2="${n2(b[0])}" y2="${n2(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${more}/>`;
export const poly = (ps, fill = SKY, c = INK, w = 3, more = "") => `<polygon points="${ps.map(pt).join(" ")}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${more}/>`;
export const path = (d, fill = "none", c = INK, w = 3, more = "") => `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${more}/>`;
export const rect = (x, y, w, h, fill = SKY, c = INK, sw = 3, r = 0, more = "") => `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="${r}" fill="${fill}" stroke="${c}" stroke-width="${sw}" ${more}/>`;
export const circ = (x, y, r, fill = SKY, c = INK, w = 3, more = "") => `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="${fill}" stroke="${c}" stroke-width="${w}" ${more}/>`;
export const oval = (x, y, rx, ry, fill = SKY, c = INK, w = 3) => `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(rx)}" ry="${n2(ry)}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
// 文字。halo=true で まわりを紙の色で ふちどる（線の上でも読める）
export const text = (x, y, s, size = 20, fill = INK, anchor = "middle", halo = true) =>
  `<text x="${n2(x)}" y="${n2(y)}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="central" font-weight="800"${halo ? ` stroke="${PAPER}" stroke-width="${n2(size / 4.5)}" stroke-linejoin="round" paint-order="stroke"` : ""}>${esc(s)}</text>`;
export const ask = (x, y, s = "ア", size = 26) => circ(x, y, size * 0.72, "#fff", ASK, 3) + text(x, y + 1, s, size * 0.86, ASK, "middle", false);
// --w・--h は CSS で 大きさを 決めるのに 使う（css/play.css の .fig-svg）
export const svg = (w, h, body, label = "ず") => `<svg class="fig-svg" viewBox="0 0 ${n2(w)} ${n2(h)}" width="${n2(w)}" height="${n2(h)}" style="--w:${n2(w)};--h:${n2(h)}" role="img" aria-label="${label}">${body}</svg>`;
export const place = (o, x, y) => `<g transform="translate(${n2(x)} ${n2(y)})">${o}</g>`;
