// 社会の図（SVG の文字列）。data/shakai-g*.js の {t:…} を受け取って描く。画面に触らない。
// 形は 本物と 見くらべて かいた（2026-12-27）：地図記号＝国土地理院「地図記号一覧」、道路標識＝国土交通省「道路標識一覧」。
import { INK, ASK, RED, BLUE, n2, pol, seq, line, poly, path, rect, circ, oval, text, ask, svg, place } from "./fig-base.js";

const K = "#1f1a17"; // 記号の 黒
// 角ばった線（記号・標識用）
const S = (d, w = 7, c = K, fill = "none") => `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="miter" stroke-linecap="butt"/>`;
const C = (x, y, r, w = 7, fill = "none", c = K) => circ(x, y, r, fill, c, w);
const spin = (body, d, x, y) => `<g transform="rotate(${d} ${x} ${y})">${body}</g>`;
const rays = (x, y, a, b, n, w, from = 0) => seq(n, (i) => { const p = pol(x, y, a, from + (i * 360) / n), q = pol(x, y, b, from + (i * 360) / n); return S(`M${n2(p[0])} ${n2(p[1])}L${n2(q[0])} ${n2(q[1])}`, w); }).join("");

// ---- 地図記号（120×120 の ますの中） ----
const KIGO = {
  gakko: S("M60 16V40M22 42H98", 10) + S("M86 44L30 102M34 44L90 102", 10),
  yubin: C(60, 60, 43, 8) + S("M33 42H87M33 60H87", 9) + S("M60 60V103", 9),
  koban: S("M32 16L88 104M88 16L32 104", 9),
  keisatsu: C(60, 60, 43, 8) + S("M30 30L90 90M90 30L30 90", 8),
  shobo: S("M24 18C26 50 42 57 60 57C78 57 94 50 96 18", 9) + S("M60 57V106", 9),
  byoin: S("M28 20H92V72L60 100L28 72Z", 6) + S("M60 34V78M38 56H82", 7),
  hokenjo: C(60, 60, 43, 6) + S("M60 30V90M30 60H90", 7),
  yakusho: C(60, 60, 45, 9) + C(60, 60, 29, 5),
  yakuba: C(60, 60, 42, 8),
  toshokan: spin(S("M60 38C49 27 33 26 18 33V88C33 81 49 82 60 93C71 82 87 81 102 88V33C87 26 71 27 60 38ZM60 38V93", 6.5), -12, 60, 60),
  hakubutsukan: S("M60 18L22 44H98Z", 7) + S("M32 46V94M50.5 46V94M69.5 46V94M88 46V94", 7) + S("M17 47H103M17 97H103", 7),
  rojin: S("M12 54L60 16L108 54", 9) + S("M30 42V98M90 42V98", 9) + S("M20 101H100", 9) + S("M49 72V62a11 11 0 0 1 22 0V98", 8),
  jinja: S("M18 24H102", 10) + S("M32 48H88", 8) + S("M38 24V104M82 24V104", 9),
  tera: S("M26 26H60V94H94M94 26V60H26V94", 10),
  onsen: S("M38 52C12 62 14 98 60 98C106 98 108 62 82 52", 7) + S("M41 32C33 43 49 52 41 68M60 18C49 34 71 46 60 70M79 32C71 43 87 52 79 68", 7),
  shiro: S("M20 96V50H42V24H78V50H100V96", 9),
  hatsuden: C(60, 60, 18, 8) + rays(60, 60, 18, 38, 4, 8, 45) + S("M60 42V20M60 78V100", 8) + S("M42 60H18V96M78 60H102V24", 9),
  todai: C(60, 60, 21, 6) + circ(60, 60, 8, K, K, 0) + rays(60, 60, 21, 42, 4, 6) + rays(60, 60, 21, 40, 4, 6, 45),
  fusha: C(60, 44, 11, 6) + S("M56 33L48 8M71 48L98 56M51 52L30 72M60 55V102M40 104H80", 7),
  minato: C(60, 20, 9, 6) + S("M60 29V100", 7) + S("M40 42H80", 7) + S("M24 80C34 98 50 101 60 101C70 101 86 98 96 80", 7) + poly([[12, 74], [36, 78], [20, 94]], K, K, 1) + poly([[108, 74], [84, 78], [100, 94]], K, K, 1),
  denshohi: S("M38 100V46a22 22 0 0 1 44 0V100", 9) + S("M28 103H94", 8) + S("M60 46V86", 6),
  ta: S("M47 34V86M73 34V86", 9),
  hatake: S("M32 42L60 76L88 42", 9),
  kaju: C(60, 72, 21, 8) + S("M60 51V22", 9),
  cha: [[60, 36], [38, 76], [82, 76]].map(([x, y]) => circ(x, y, 10, K, K, 0)).join(""),
  koyo: C(56, 54, 22, 8) + S("M56 76H98", 8),
  shinyo: S("M38 98L60 24L82 98", 8) + S("M62 98H102", 8),
  take: S("M60 28V94H98", 8) + S("M50 32L26 58M70 32L94 58", 8),
  arechi: S("M36 58V96M60 30V96M84 58V96", 9),
};
export const KIGO_KEYS = Object.keys(KIGO);
const frame = (w, h, fill = "#fff") => rect(1.5, 1.5, w - 3, h - 3, fill, "#d3c9ae", 3, 12);
const kigoAt = (k, x, y, s = 44) => rect(x - s / 2 - 3, y - s / 2 - 3, s + 6, s + 6, "#fff", "#b9ad8c", 1.6, 7) + `<svg x="${n2(x - s / 2)}" y="${n2(y - s / 2)}" width="${s}" height="${s}" viewBox="0 0 120 120">${KIGO[k]}</svg>`;

// 方い
const DIR = { n: -90, ne: -45, e: 0, se: 45, s: 90, sw: 135, w: 180, nw: -135 };
const north = (x, y, s = 1) => place(`<g transform="scale(${s})">${poly([[0, -26], [9, 6], [0, 0], [-9, 6]], RED, INK, 2.5)}${line([0, 0], [0, 20], INK, 3.5)}${text(0, -40, "北", 20)}</g>`, x, y);

// ---- 人・自転車（標識用） ----
const man = (x, y, s, c) => place(`<g transform="scale(${s})">${circ(0, -36, 7.5, c, c, 0)}${path("M0 -24V-2", "none", c, 12)}${path("M-1 -23L-13 -8M1 -23L13 -10M-2 -2L-11 22M2 -2L11 22", "none", c, 6)}</g>`, x, y);
const bike = (x, y, s, c) => place(`<g transform="scale(${s})">${circ(-18, 0, 12, "none", c, 4)}${circ(18, 0, 12, "none", c, 4)}${path("M-18 0L-8 -18H11L0 0H-18M0 0L-10 -23M18 0L10 -24M4 -26L12 -25M-15 -24H-5", "none", c, 3.6)}</g>`, x, y);
const SB = "#1d5fae", SR = "#dd2430";
// 左へ 歩く ぼうしの 人（横断禁止の ひょうしき）。h＝まわりの 白い ふちの 太さ
const aruku = (c, h) => path("M69 46L72 68", "none", c, 12 + h * 2) + path("M67 47L60 58L56 68M74 48L83 57L85 68", "none", c, 5 + h * 2) + path("M70 69L66 79L57 88M75 69L79 79L88 85", "none", c, 7 + h * 2) + oval(69, 37, 6 + h, 6.5 + h, c, "none", 0) + path("M60 34.5L78 32.5", "none", c, 3 + h * 2) + path("M64 32L74 31L73 27.5L65 28.5Z", c, c, 2 + h * 2);
const disc = (fill, edge = "#fff") => circ(70, 70, 60, edge, "#c5cbd8", 1.5) + circ(70, 70, 56, fill, fill, 0);
const ring = circ(70, 70, 60, "#fff", "#c5cbd8", 1.5) + circ(70, 70, 50, "#fff", SR, 11);
const slash = line([34, 34], [106, 106], SR, 10).replace('"round"', '"butt"');
const SIGN = {
  tomare: poly([[10, 18], [130, 18], [70, 122]], "#fff", "#c5cbd8", 6) + poly([[17, 22], [123, 22], [70, 114]], SR, SR, 4) + text(70, 44, "止まれ", 22, "#fff", "middle", false),
  shinnyu: disc(SR) + rect(28, 58, 84, 24, "#fff", "#fff", 0),
  jitensha: ring + slash + bike(70, 80, 1.35, SB),
  hoko: disc(SB) + man(56, 80, 1.3, "#fff") + man(90, 91, 0.86, "#fff") + line([70, 72], [80, 82], "#fff", 5),
  jiho: disc(SB) + man(48, 60, 0.85, "#fff") + man(70, 66, 0.6, "#fff") + bike(84, 98, 1, "#fff"),
  jisen: disc(SB) + bike(70, 80, 1.5, "#fff"),
  ippo: rect(8, 44, 124, 52, "#fff", "#c5cbd8", 1.5, 4) + rect(12, 48, 116, 44, SB, SB, 0, 2) + poly([[24, 70], [50, 54], [50, 64], [116, 64], [116, 76], [50, 76], [50, 86]], "#fff", "#fff", 0),
  // 歩行者横断禁止：赤い わく・人の うしろを 通る 赤い ななめ線・道の 青い線 2本・字
  wataruna: rect(8, 8, 124, 124, "#fff", "#c5cbd8", 1.5, 9) + rect(12, 12, 116, 116, SR, SR, 0, 6) + rect(26, 26, 88, 88, "#fff", "#fff", 0) + `<clipPath id="wn"><rect x="26" y="26" width="88" height="88"/></clipPath><g clip-path="url(#wn)">${S("M20 20L120 120", 10, SR)}${S("M28 64L96 29M62 95L111 64", 3.4, SB)}${aruku("#fff", 4)}</g>` + aruku(SB, 0) + text(58, 104, "横断禁止", 14.5, SB, "middle", false),
};
export const SIGN_KEYS = Object.keys(SIGN);

// ---- 昔と 今の 道具（170×140） ----
const steel = "#eef2f7", edge = "#6b7590";
const TOOL = {
  // せんたく板と たらい
  arai1: oval(85, 104, 74, 22, "#b9834a", "#6d4421", 3) + path("M11 88V104M159 88V104", "none", "#6d4421", 3) + path("M11 86C11 108 159 108 159 86L152 112C146 130 24 130 18 112Z", "#c99557", "#6d4421", 3) + oval(85, 86, 74, 20, "#a9dcec", "#6d4421", 3) + spin(rect(66, 12, 46, 84, "#e2b67c", "#7d5128", 3, 4) + seq(8, (i) => line([72, 24 + i * 8.5], [106, 24 + i * 8.5], "#a87139", 3)).join(""), 14, 88, 60) + path("M22 104C60 116 110 116 148 104", "none", "#6d4421", 2.5),
  // しぼり機（ローラー）つきの せんたく機
  arai2: rect(38, 52, 88, 80, steel, edge, 3, 6) + rect(38, 52, 88, 14, "#cfd8e6", edge, 3, 4) + circ(82, 100, 9, "#fff", edge, 3) + line([82, 100], [88, 94], edge, 3) + rect(46, 14, 70, 11, "#fff", edge, 3, 5) + rect(46, 29, 70, 11, "#fff", edge, 3, 5) + path("M42 10V52M120 10V52", "none", edge, 5) + path("M120 27H138V10H150", "none", edge, 4.5) + path("M58 26C54 44 70 46 64 52", "none", "#7cc4e0", 5) + path("M48 132V138M116 132V138", "none", edge, 5),
  // 二そう式
  arai3: rect(14, 34, 142, 96, steel, edge, 3, 6) + rect(14, 34, 142, 22, "#cfd8e6", edge, 3, 5) + line([98, 56], [98, 130], edge, 2.5) + rect(24, 62, 64, 10, "#fff", edge, 2.5, 3) + rect(106, 62, 40, 10, "#fff", edge, 2.5, 3) + [38, 62, 124].map((x) => circ(x, 45, 6.5, "#fff", edge, 2.5) + line([x, 45], [x, 40], edge, 2.5)).join("") + text(56, 100, "あらう", 15, INK, "middle", false) + text(127, 100, "しぼる", 13, INK, "middle", false),
  // ドラム式
  arai4: rect(38, 8, 94, 124, "#fff", edge, 3, 10) + rect(38, 8, 94, 24, "#e1e7f0", edge, 3, 10) + rect(48, 14, 30, 12, "#2d3a55", edge, 2, 3) + circ(118, 20, 5, "#7fd3ea", edge, 2) + circ(85, 80, 36, "#cfd8e6", edge, 4) + circ(85, 80, 26, "#9fd8ea", edge, 3) + path("M66 88C76 76 92 100 104 84", "none", "#fff", 4) + path("M70 68A20 20 0 0 1 84 60", "none", "#fff", 4),
  // 木の 長火ばち：はいの 上に 炭と 鉄びん、火ばし
  hibachi: path("M14 74L30 56H146L160 74Z", "#8a5a30", "#4a2b10", 3) + path("M27 71L37 60H139L148 71Z", "#cfc9bf", "#4a2b10", 2.5) + poly([[92, 68], [98, 58], [110, 60], [108, 69]], "#3a2f2b", "#1d1613", 2) + poly([[106, 69], [112, 57], [126, 61], [122, 70]], "#3a2f2b", "#1d1613", 2) + path("M97 64L104 62M112 65L120 63M107 60L111 66", "none", "#ff6a2a", 4) + path("M100 50C95 43 104 39 99 31M116 50C111 43 120 39 115 31", "none", "#ff9d5c", 3.5) + path("M130 66L143 18M136 67L152 22", "none", "#4c5670", 4) + path("M38 66L42 58M74 66L70 58", "none", "#2b2f3a", 4) + path("M34 40C34 26 78 26 78 40C80 52 70 60 56 60C42 60 32 52 34 40Z", "#3d4557", "#1b2030", 3) + path("M77 42C86 40 88 34 94 32", "none", "#1b2030", 6) + path("M38 32C38 6 74 6 74 32", "none", "#1b2030", 4) + oval(56, 30, 13, 4, "#5a6480", "#1b2030", 2.5) + circ(56, 24, 3.5, "#5a6480", "#1b2030", 2) + rect(14, 74, 146, 54, "#b9793f", "#4a2b10", 3, 3) + path("M20 84C52 80 70 88 98 84M22 118C44 114 70 122 100 117M108 86C124 82 140 88 154 84", "none", "#8a5a30", 2) + rect(108, 92, 44, 28, "#a5672f", "#4a2b10", 2.5, 2) + path("M124 106a6 6 0 0 0 12 0", "none", "#2b2f3a", 3.5) + rect(18, 128, 14, 7, "#8a5a30", "#4a2b10", 2.5) + rect(142, 128, 14, 7, "#8a5a30", "#4a2b10", 2.5),
  andon: rect(52, 22, 66, 84, "#ffe9a8", "#5f3a17", 4, 2) + oval(85, 74, 20, 26, "#fff6d0", "none", 0) + path("M85 88C74 78 82 70 85 58C90 70 97 78 85 88Z", "#ff9a3c", "none", 0) + path("M52 62H118M85 22V48", "none", "#5f3a17", 2.5) + rect(46, 104, 78, 10, "#7a4a21", "#4a2b10", 3, 2) + path("M52 114V130M118 114V130M52 22C60 6 110 6 118 22", "none", "#5f3a17", 4.5),
  kamado: path("M20 132V84C20 66 36 60 85 60C134 60 150 66 150 84V132Z", "#c9a27c", "#7c5636", 3) + path("M58 132V110C58 92 112 92 112 110V132Z", "#3a2a20", "#7c5636", 3) + path("M85 130C66 118 78 112 80 100C88 108 104 114 85 130Z", "#ff8a32", "#e2483d", 2) + path("M70 132L100 124M70 124L100 132", "none", "#8a5a2e", 5) + oval(85, 60, 46, 9, "#3d4557", "#20263a", 3) + path("M47 56C46 36 60 32 85 32C110 32 124 36 123 56Z", "#5a6480", "#20263a", 3) + rect(48, 22, 74, 11, "#b9834a", "#6d4421", 3, 2) + rect(64, 13, 10, 10, "#a87139", "#6d4421", 2.5) + rect(96, 13, 10, 10, "#a87139", "#6d4421", 2.5),
  kuroden: path("M34 122C28 78 52 56 85 56C118 56 142 78 136 122Z", "#2c2f38", "#111", 3) + circ(85, 92, 27, "#e9ecf2", "#111", 3) + seq(10, (i) => { const p = pol(85, 92, 18.5, 50 + i * 29); return circ(p[0], p[1], 4, "#2c2f38", "#111", 1); }).join("") + circ(85, 92, 8, "#fff", "#111", 2) + path("M24 50C24 26 146 26 146 50C146 60 124 60 122 48C112 42 58 42 48 48C46 60 24 60 24 50Z", "#2c2f38", "#111", 3) + path("M62 50V58M108 50V58", "none", "#111", 6) + path("M34 40C50 31 80 30 100 31", "none", "#6d7386", 3),
  suihanki: path("M32 122C26 78 32 50 85 50C138 50 144 78 138 122C130 132 40 132 32 122Z", "#fff", edge, 3) + path("M34 72C40 34 130 34 136 72C110 64 60 64 34 72Z", "#e1e7f0", edge, 3) + rect(62, 84, 46, 26, "#2d3a55", edge, 2.5, 5) + text(85, 98, "ごはん", 12, "#bdf0ff", "middle", false) + circ(124, 98, 5, "#ff9a3c", edge, 2) + circ(46, 98, 5, "#7fd3ea", edge, 2) + path("M70 26C64 20 76 14 70 6M98 26C92 20 104 14 98 6", "none", "#b9c6da", 4),
  reizoko: rect(48, 6, 74, 128, "#fff", edge, 3, 7) + line([48, 50], [122, 50], edge, 3) + path("M58 20V40M58 60V92", "none", edge, 5) + path("M96 20L108 32M108 20L96 32M102 17V35M93 26H111", "none", "#7cc4e0", 2.5),
  senpuki: circ(85, 48, 40, "#eaf6fb", edge, 3.5) + seq(3, (i) => spin(path("M85 48C74 26 92 12 100 22C106 32 94 42 85 48Z", "#8fd3e8", "#3b8fae", 2), i * 120, 85, 48)).join("") + circ(85, 48, 7, "#fff", edge, 3) + path("M85 88V122", "none", edge, 7) + oval(85, 126, 32, 8, "#e1e7f0", edge, 3),
  light: `<g transform="translate(0 6) scale(1 .96)">` + circ(85, 40, 30, "#fff3b0", "#d6a72b", 3) + path("M70 66H100V74H70ZM73 74H97V82H73Z", "#cfd8e6", edge, 2.5) + path("M76 58L80 40L85 48L90 40L94 58", "none", "#d6a72b", 3) + rays(85, 40, 36, 48, 8, 4).split(K).join("#ffbf3f") + path("M85 82V110", "none", edge, 5) + oval(85, 118, 34, 9, "#e1e7f0", edge, 3) + "</g>",
};
export const TOOL_KEYS = Object.keys(TOOL);

// ---- 1年の 行事（170×140） ----
const bamboo = (x, top, h, w = 17) => rect(x - w / 2, top + 10, w, h, "#7fc06a", "#3d7a34", 2.5) + path(`M${x - w / 2} ${top + 16}L${x + w / 2} ${top}V${top + 14}`, "#d9efb4", "#3d7a34", 2.5) + line([x - w / 2, top + 40], [x + w / 2, top + 40], "#3d7a34", 2.5);
const carp = (y, c, d, l) => path(`M40 ${y}C${40 + l * 0.35} ${y - 9} ${40 + l * 0.75} ${y - 3} ${40 + l} ${y - 9}L${40 + l - 13} ${y + 11}L${40 + l} ${y + 31}C${40 + l * 0.75} ${y + 25} ${40 + l * 0.35} ${y + 31} 40 ${y + 22}Z`, c, d, 2.5) + circ(56, y + 8, 6, "#fff", d, 2) + circ(57, y + 8, 2.4, INK, INK, 0) + seq(3, (i) => path(`M${74 + i * 15} ${y + 2}a8 8 0 0 1 0 18`, "none", "#fff", 2.5)).join("");
const EVENT = {
  kadomatsu: oval(85, 128, 52, 8, "#e6e0cd", "none", 0) + bamboo(68, 26, 80) + bamboo(102, 36, 70) + bamboo(85, 6, 100, 19) + path("M46 92C34 80 34 66 44 58C48 68 54 74 60 80C56 66 60 54 68 50C68 64 74 72 85 84C96 72 102 64 102 50C110 54 114 66 110 80C116 74 122 68 126 58C136 66 136 80 124 92Z", "#3f8f4c", "#23602f", 2.5) + rect(48, 88, 74, 40, "#e2c078", "#8f6a2c", 3, 4) + seq(3, (i) => path(`M48 ${98 + i * 10}H122`, "none", "#8f6a2c", 3)).join("") + circ(85, 86, 8, "#e2483d", "#8f2a22", 2),
  mame: `<g transform="translate(6 9) scale(.93)">` + path("M36 58C30 20 64 8 85 8C106 8 140 20 134 58C130 96 108 118 85 118C62 118 40 96 36 58Z", "#e8574b", "#8f2a22", 3) + path("M56 16L48 -2L66 9ZM114 16L122 -2L104 9Z", "#ffd34d", "#a8741a", 2.5) + path("M44 26C52 12 118 12 126 26C118 34 108 24 100 32C94 24 76 24 70 32C62 24 52 34 44 26Z", "#3a2a20", "#20140d", 2) + path("M52 46L76 54M118 46L94 54", "none", "#3a2a20", 6) + circ(66, 62, 7, "#fff", INK, 2) + circ(104, 62, 7, "#fff", INK, 2) + circ(67, 63, 3, INK, INK, 0) + circ(103, 63, 3, INK, INK, 0) + path("M60 88C72 82 98 82 110 88C104 104 66 104 60 88Z", "#fff", "#8f2a22", 2.5) + path("M70 85L74 95L78 84M92 84L96 95L100 85", "none", "#8f2a22", 2) + seq(9, (i) => circ(20 + ((i * 37) % 130), 126 + (i % 3) * 5, 5, "#f0cf8a", "#a8741a", 1.8)).join("") + "</g>",
  hina: rect(12, 12, 146, 78, "#f4cf63", "#a8741a", 3, 3) + path("M60 12V90M110 12V90", "none", "#a8741a", 2) + poly([[20, 112], [84, 112], [64, 58], [40, 58]], "#3d6fb0", "#22426e", 2.5) + poly([[88, 112], [152, 112], [130, 58], [108, 58]], "#e8667f", "#93304a", 2.5) + path("M40 112L52 62L64 112", "none", "#bcd3ef", 3) + path("M108 112L119 62L132 112", "none", "#ffd0dc", 3) + circ(52, 46, 15, "#ffe2c8", "#8a5b3c", 2.2) + circ(119, 46, 15, "#ffe2c8", "#8a5b3c", 2.2) + path("M37 44C36 28 68 28 67 44C60 36 44 36 37 44Z", "#20222b", "#111", 1.5) + path("M52 31V14L58 20V31", "#20222b", "#111", 2) + path("M103 50C98 26 140 26 135 50C132 40 128 36 119 36C110 36 106 40 103 50Z", "#20222b", "#111", 1.5) + path("M111 27L114 20L119 25L124 20L127 27Z", "#ffd34d", "#a8741a", 2) + [46, 58, 113, 125].map((x) => circ(x, 48, 1.8, INK, INK, 0)).join("") + rect(8, 112, 154, 22, "#d8433b", "#8f2a22", 3, 2),
  koi: path("M30 16V138", "none", "#8a8f9c", 6) + circ(30, 17, 7, "#ffd34d", "#a8741a", 2.5) + rays(30, 17, 7, 14, 6, 3).split(K).join("#a8741a") + place(carp(24, "#2f3648", "#151925", 118), -6, 0) + place(carp(62, "#e2483d", "#8f2a22", 100), -6, 0) + place(carp(100, "#3d8fd0", "#1d5585", 78), -6, 0),
  tanabata: path("M30 136C50 100 74 60 128 14", "none", "#4f9a48", 7) + [[60, 88, -60], [84, 58, -70], [104, 38, 10], [56, 100, 160], [92, 52, 170], [118, 22, -20], [76, 70, 190]].map(([x, y, a]) => spin(path(`M${x} ${y}C${x + 12} ${y - 7} ${x + 26} ${y - 5} ${x + 36} ${y}C${x + 26} ${y + 5} ${x + 12} ${y + 6} ${x} ${y}`, "#6fbf5f", "#357a33", 1.8), a, x, y)).join("") + [[62, 80, "#ff7fa6"], [86, 58, "#ffd34d"], [110, 36, "#6fc7e6"], [136, 20, "#ff9d5c"]].map(([x, y, c]) => line([x, y], [x + 4, y + 14], "#6b7590", 1.6) + rect(x - 5, y + 14, 18, 42, c, "#6b7590", 2, 2) + path(`M${x + 4} ${y + 21}V${y + 48}`, "none", "#fff", 2.4)).join(""),
  tsukimi: rect(2, 2, 166, 136, "#2b3a68", "#2b3a68", 0, 10) + circ(122, 40, 27, "#ffe68a", "#ffd34d", 2) + [[30, 26], [62, 18], [150, 86], [84, 40]].map(([x, y]) => circ(x, y, 2, "#fff", "#fff", 0)).join("") + [[-26, 0], [0, 0], [26, 0], [-13, -21], [13, -21], [0, -42]].map(([x, y]) => circ(74 + x, 92 + y, 13.5, "#fffdf6", "#b8a98a", 2)).join("") + poly([[36, 106], [112, 106], [104, 114], [44, 114]], "#d9ab6b", "#7d5128", 2.5) + rect(50, 114, 48, 18, "#c99557", "#7d5128", 2.5) + path("M20 136C22 100 16 74 6 56M26 136C28 104 30 84 36 64", "none", "#cbb374", 3) + path("M6 56C2 46 6 40 2 32M6 56C8 48 14 44 14 36M36 64C36 54 42 50 42 42", "none", "#f0e2b0", 5),
};
export const EVENT_KEYS = Object.keys(EVENT);

// 流れの図の 部品
const box = (x, y, w, h, s, fill = "#fff", size = 18) => rect(x, y, w, h, fill, INK, 3, 10) + String(s).split("\n").map((l, i, a) => text(x + w / 2, y + h / 2 + (i - (a.length - 1) / 2) * (size + 3), l, size, INK, "middle", false)).join("");
const askBox = (x, y, w, h) => rect(x, y, w, h, "#fff3ec", ASK, 4, 10) + text(x + w / 2, y + h / 2 + 1, "？", 38, ASK, "middle", false);
const arrow = (a, b, c = BLUE, w = 6) => { const d = Math.atan2(b[1] - a[1], b[0] - a[0]), p = (r, t) => [b[0] + r * Math.cos(d + t), b[1] + r * Math.sin(d + t)]; return line(a, p(11, Math.PI), c, w) + poly([b, p(18, Math.PI - 0.5), p(18, Math.PI + 0.5)], c, c, 1); };
const hill = (x, y, s = 1) => place(`<g transform="scale(${s})">${path("M-44 26L-14 -26L6 6L18 -10L46 26Z", "#8fcf8f", "#3f7d46", 3)}${path("M-22 -12L-14 -26L-5 -12L-12 -8Z", "#fff", "#3f7d46", 2)}</g>`, x, y);
const house = (x, y, s = 1) => place(`<g transform="scale(${s})">${rect(-22, -4, 44, 30, "#fff3d6", INK, 3)}${poly([[-30, -2], [0, -28], [30, -2]], "#e8766b", INK, 3)}${rect(-6, 8, 13, 18, "#b9834a", INK, 2.5)}</g>`, x, y);
const plant = (x, y, s = 1) => place(`<g transform="scale(${s})">${rect(-32, -2, 64, 28, "#dfe6f2", INK, 3)}${rect(12, -30, 12, 28, "#c8d2e3", INK, 3)}${seq(3, (i) => rect(-25 + i * 14, 6, 8, 9, "#8fd3e8", INK, 2)).join("")}</g>`, x, y);

const KANA = ["ア", "イ", "ウ", "エ"];
export const SHAKAI_FIGS = {
  // 地図記号 1つ
  kigo: ({ k }) => svg(120, 120, frame(120, 120) + `<g transform="translate(12 12) scale(.8)">${KIGO[k]}</g>`, "地図記号"),
  // 町の地図。s=[[記号, 列0-3, 行0-2],…]、eki=駅の ある列
  machi: ({ s, eki }) => {
    const X = (c) => 50 + c * 88, Y = (r) => 44 + r * 78, W = 424, H = 250;
    const roads = seq(3, (i) => rect(X(i) + 37, 2, 14, H - 4, "#fff", "#cfc7ae", 1.6)).join("") + seq(2, (i) => rect(2, Y(i) + 32, 356, 14, "#fff", "#cfc7ae", 1.6)).join("") + seq(3, (i) => seq(2, (j) => rect(X(i) + 38, Y(j) + 31, 12, 16, "#fff", "#fff", 0)).join("")).join("");
    const rail = eki == null ? "" : line([4, H - 14], [356, H - 14], INK, 9) + line([6, H - 14], [354, H - 14], "#fff", 5, 'stroke-dasharray="14 14"') + rect(X(eki) - 25, H - 28, 50, 26, "#fff", INK, 3, 4) + text(X(eki), H - 15, "駅", 18, INK, "middle", false);
    return svg(W, H, `<clipPath id="mc"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12"/></clipPath><g clip-path="url(#mc)">${rect(0, 0, W, H, "#edf3d8", "none", 0)}${roads}${rail}${path(`M372 -6C352 60 388 110 366 160C352 200 380 230 372 ${H + 6}H${W + 6}V-6Z`, "#a9dcf0", "#6cb6d6", 2.5)}</g>` + rect(1.5, 1.5, W - 3, H - 3, "none", "#b9ad8c", 3, 12) + s.map(([k, c, r]) => kigoAt(k, X(c), Y(r) - (eki != null && r === 2 ? 8 : 0), 46)).join("") + text(398, 176, "海", 22, "#1f6fa8") + rect(W - 42, 8, 34, 72, "#fff", "#b9ad8c", 1.5, 7) + north(W - 25, 56, 0.74), "町の 地図");
  },
  // 方い：n=北の向き(度・上が0)、q=きかれている 向き
  houi: ({ q, turn = 0, eight = true }) => {
    const c = [110, 110], at = (d, r) => pol(c[0], c[1], r, DIR[d] + turn), t = (d, s) => { const p = at(d, 90); return d === q ? ask(p[0], p[1], "？", 26) : text(p[0], p[1], s, 24); };
    return svg(220, 220, circ(110, 110, 68, "#fffdf6", "#c9b47c", 5) + (eight ? ["ne", "se", "sw", "nw"].map((d) => line(c, at(d, 48), "#b6bfd3", 5)).join("") : "") + ["n", "e", "s", "w"].map((d) => { const a = at(d, 62), v = DIR[d] + turn, l = pol(c[0], c[1], 20, v - 45), r = pol(c[0], c[1], 20, v + 45); return poly([a, l, c], d === "n" ? "#f58d86" : "#fff", INK, 2.4) + poly([a, r, c], d === "n" ? RED : "#c9d2e4", INK, 2.4); }).join("") + circ(110, 110, 5, INK, "#fff", 2) + t("n", "北") + (q === "n" ? "" : t(q, "")), "方い");
  },
  sign: ({ k }) => svg(140, 140, SIGN[k], "ひょうしき"),
  tool: ({ k }) => svg(170, 140, TOOL[k], "道具"),
  event: ({ k }) => svg(170, 142, EVENT[k], "行事"),
  // ねふだ
  nefuda: ({ name, from, price, unit }) => svg(300, 176, spin(rect(8, 10, 284, 156, "#fff", "#4f9a48", 5, 12) + rect(8, 10, 284, 46, "#5fae56", "#4f9a48", 5, 12) + text(150, 34, name, 28, "#fff", "middle", false) + text(30, 84, "さん地", 18, "#5b6782", "start", false) + text(150, 84, from, 24, INK, "middle", false) + text(30, 134, unit, 20, INK, "start", false) + text(270, 130, price, 44, RED, "end", false), 0, 150, 88), "店の ねふだ"),
  // 119番の 電話が つながる 先
  renraku: () => svg(440, 226, [[330, 8, "消ぼうしょ"], [330, 64, "けいさつしょ"], [330, 120, "病院"], [330, 176, "水道局など"]].map(([x, y, s]) => arrow([244, 113], [x - 4, y + 21], "#8a94ad", 5) + box(x, y, 104, 42, s, "#fff", 16)).join("") + arrow([92, 113], [146, 113], RED, 7) + place(`<g transform="scale(.5)">${TOOL.kuroden}</g>`, 4, 70) + text(48, 158, "119番", 20, RED) + askBox(150, 76, 96, 74), "119番の 電話の つながり"),
  // 水の たび：q=jo（きれいに する所）/ ge（使った水の 行き先）
  mizu: ({ q }) => svg(480, 224, path("M96 62C140 50 150 90 176 74", "none", "#7cc4e8", 13) + hill(54, 44, 1.15) + path("M70 74C84 60 108 58 118 66L112 84C100 78 84 80 74 88Z", "#7cc4e8", "#3d8fb8", 2.5) + text(54, 92, "ダム", 18) + text(140, 94, "川", 18) + (q === "jo" ? askBox(180, 28, 96, 66) : plant(228, 58, 1.1) + text(228, 104, "じょう水場", 17)) + arrow([284, 60], [346, 60]) + house(392, 60, 1.15) + text(392, 106, "家・学校", 17) + line([392, 120], [392, 164], "#9aa3b8", 6) + arrow([392, 164], [316, 164], "#9aa3b8") + (q === "ge" ? askBox(208, 130, 100, 68) : plant(260, 160, 1.1) + text(260, 206, "下水しょり場", 17)) + arrow([200, 164], [128, 164]) + path("M4 146C30 132 50 158 78 144C96 136 108 146 116 150V220H4Z", "#8fd0ee", "#5aaed4", 2.5) + text(58, 190, "川・海", 18), "水の 通り道"),
  // もえる ごみの ゆくえ
  gomi: ({ q }) => {
    const truck = place(`${rect(-34, -20, 44, 30, "#8fd58f", INK, 3, 4)}${path("M10 -12H26L36 0V10H10Z", "#fff", INK, 3)}${circ(-20, 12, 8, "#555", INK, 3)}${circ(22, 12, 8, "#555", INK, 3)}`, 158, 74);
    const bag = path("M34 92C24 70 34 60 44 56L38 44H62L56 56C68 60 78 70 66 92Z", "#dfe6f2", INK, 3);
    return svg(480, 150, bag + arrow([84, 74], [116, 74]) + truck + arrow([204, 74], [236, 74]) + (q === "yaku" ? askBox(242, 40, 94, 66) : plant(290, 72, 1.15)) + arrow([344, 74], [376, 74]) + (q === "ume" ? askBox(382, 40, 94, 66) : path("M384 98C400 66 440 60 474 98Z", "#c9b79a", INK, 3) + path("M396 92C410 80 440 78 462 92", "none", "#8d7a5c", 3)) + text(50, 118, "もえる ごみ", 16) + text(158, 118, "しゅう集車", 16) + (q === "yaku" ? "" : text(290, 118, "せいそう工場", 16)) + (q === "ume" ? "" : text(429, 118, "うめ立てる 所", 15)) + text(360, 52, "はい", 15), "ごみの ゆくえ");
  },
  // 大雨の ときの きけんな 所（ハザードマップ）
  hazard: ({ at, home }) => {
    const P = { kawa: [119, 146], naka: [226, 176], hashi: [300, 92], yama: [372, 40], oka: [396, 150] };
    return svg(440, 262, `<clipPath id="hz"><rect x="2" y="2" width="436" height="216" rx="12"/></clipPath><g clip-path="url(#hz)">${rect(0, 0, 440, 220, "#f7f8fa", "none", 0)}${path("M60 -10C330 10 380 130 330 240H-10V70C20 60 40 30 60 -10Z", "#ffdd75", "none", 0)}${path("M96 -10C250 40 300 120 262 240H20C30 170 60 90 96 -10Z", "#f7b98e", "none", 0)}${path("M118 -10C190 70 200 140 176 240H84C110 170 90 80 118 -10Z", "#ec8a8f", "none", 0)}${path("M128 -10C170 80 150 150 128 240", "none", "#5bb1e0", 22)}${path("M340 -10C330 40 360 74 440 80V-10Z", "#a8d8a0", "#6aa866", 2.5)}${path("M364 -10C360 26 380 54 440 58", "none", "#6aa866", 2)}</g>` + rect(1.5, 1.5, 437, 217, "none", "#b9ad8c", 3, 12) + at.map((k, i) => ask(P[k][0], P[k][1], KANA[i], 24)).join("") + (home ? house(P[home][0], P[home][1], 0.62) : "") + text(134, 206, "川", 17, "#1f6fa8") + text(410, 24, "山", 17, "#2f6d34") + [["#ec8a8f", "3m より深い"], ["#f7b98e", "0.5〜3m"], ["#ffdd75", "0.5m まで"]].map(([c, s], i) => rect(20 + i * 144, 232, 26, 20, c, INK, 2, 3) + text(52 + i * 144, 243, s, 15, INK, "start", false)).join(""), "水の 深さの 地図");
  },
};
