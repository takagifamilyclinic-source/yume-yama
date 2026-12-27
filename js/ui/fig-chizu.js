// 日本地図の 図（SVG の文字列）。形は data/chizu.js（国土地理院のデータから 作ったもの）。画面に 触らない。
import { INK, ASK, n2, rect, text, ask, svg } from "./fig-base.js";
import { SIZE, KEN, ZENTAI, MINAMI, MINAMI_SIZE, MID, BOX } from "../../data/chizu.js";
import { KEN_NAME } from "../../data/ken.js";

const SEA = "#cdeaf6", LAND = "#fbf1d3", EDGE = "#a8905c", HIT = "#f4694a", HIT_EDGE = "#8f2a1b", PICK = "#ffdca8";
const W = 400, H = 340;
const codes = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i).padStart(2, "0"));
// 見せる はんい：[まん中x, まん中y, たての長さ, 案内図の 場所, 名前を 書く 都道府県]。1目もり=0.5km
const VIEW = {
  tohoku: [2210, 1550, 1130, "lt", codes(2, 7)],
  kanto: [2090, 2250, 590, "rb", codes(8, 14)],
  chubu: [1720, 2131, 950, "lt", codes(15, 23)],
  kinki: [1350, 2562, 590, "rb", codes(24, 30)],
  chugoku: [816, 2436, 660, "lt", codes(31, 35)],
  shikoku: [935, 2772, 490, "rb", codes(36, 39)],
  kyushu: [420, 3052, 830, "rb", codes(40, 46)],
};
export const VIEWS = Object.keys(VIEW);
export const viewOf = (view) => {
  const [cx, cy, vh, at, list] = VIEW[view], k = H / vh, vw = W / k;
  return { k, vw, vh, x0: cx - vw / 2, y0: cy - vh / 2, at, list };
};

const land = (d, on, w, abc = "") => `<path d="${d}" fill="${on ? HIT : abc ? PICK : LAND}" stroke="${on ? HIT_EDGE : EDGE}" stroke-width="${w}" stroke-linejoin="round" fill-rule="evenodd"${abc && ` data-pick="${abc}"`}/>`;
// 赤い 所を 後から かく（となりの 線に かくれない）
const lands = (table, on, w, abc = []) => Object.entries(table).sort((a, b) => on.includes(a[0]) - on.includes(b[0])).map(([c, d]) => land(d, on.includes(c), on.includes(c) ? w * 1.5 : w, "アイウエ"[abc.indexOf(c)])).join("");
const map = (w, h, body) => svg(w, h, body, "日本の 地図").replace('class="fig-svg"', 'class="fig-svg is-map"');
const short = (c) => KEN_NAME[c][0].replace(/[都府県]$/, "");

// 日本ぜんたい（奄美・沖縄は 左上の わくの 中）
function whole(on) {
  const w = 420, k = w / SIZE[0], h = SIZE[1] * k, m = 0.8 / k;
  return map(
    w,
    h,
    `<g transform="scale(${k.toFixed(5)})">${rect(0, 0, SIZE[0], SIZE[1], SEA, "none", 0)}${lands(KEN, on, m)}<g transform="translate(30 30)">${rect(0, 0, MINAMI_SIZE[0], MINAMI_SIZE[1], "#d9f0f9", "#6f9fb8", m * 1.6, 20)}${Object.keys(MINAMI).filter((c) => on.includes(c)).map((c) => `<path d="${MINAMI[c]}" fill="none" stroke="${HIT}" stroke-width="${n2(m * 5)}" stroke-linejoin="round"/>`).join("")}${lands(MINAMI, on, m * 0.7)}</g></g>` + rect(1, 1, w - 2, h - 2, "none", "#9db9c6", 2, 10),
  );
}

export const CHIZU_FIGS = {
  // 地図。on=赤く ぬる 都道府県、abc=ア〜エを つける 4つ、view=はんい（無ければ 日本ぜんたい）、name=名前を 書く
  japan: ({ on = [], abc = [], view, name = false }) => {
    if (!view) return whole(on);
    const { k, vw, vh, x0, y0, at, list } = viewOf(view);
    const X = (x) => (x - x0) * k, Y = (y) => (y - y0) * k;
    const shown = Object.fromEntries(Object.entries(KEN).filter(([c]) => { const b = BOX[c]; return b[2] > x0 && b[0] < x0 + vw && b[3] > y0 && b[1] < y0 + vh; }));
    // 案内図：日本の どこを 見て いるか
    const gw = 84, gk = gw / SIZE[0], gh = SIZE[1] * gk, gx = at[0] === "l" ? 7 : W - gw - 7, gy = at[1] === "t" ? 7 : H - gh - 7;
    const guide = `<g transform="translate(${gx} ${n2(gy)})">${rect(0, 0, gw, gh, "#eaf7fc", "#6f9fb8", 1.6, 6)}<path transform="scale(${gk.toFixed(5)})" d="${ZENTAI}" fill="#a9bd8c"/>${rect(Math.max(1, x0 * gk), y0 * gk, Math.min(vw * gk, gw - 2 - x0 * gk), vh * gk, "none", ASK, 2.2, 2)}</g>`;
    const label = (c) => text(X(MID[c][0]), Y(MID[c][1]), short(c), n2(Math.max(13, Math.min(19, MID[c][2] * k * 0.8))), INK);
    const marks = name ? list.map(label).join("") : abc.map((c, i) => `<g data-pick="${"アイウエ"[i]}">${ask(X(MID[c][0]), Y(MID[c][1]), "アイウエ"[i], 19)}</g>`).join("");
    return map(
      W,
      H,
      `<clipPath id="jp"><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="10"/></clipPath><g clip-path="url(#jp)">${rect(0, 0, W, H, SEA, "none", 0)}<g transform="scale(${k.toFixed(5)}) translate(${n2(-x0)} ${n2(-y0)})">${lands(shown, on, 1.3 / k, abc)}</g>${guide}${marks}</g>` + rect(1, 1, W - 2, H - 2, "none", "#9db9c6", 2, 10),
    );
  },
  // 都道府県 1つの 形（北が 上）。いちばん 大きい 島を わくに 合わせる
  ken: ({ k }) => {
    const d = KEN[k].slice(0, KEN[k].indexOf("z") + 1), n = d.match(/-?\d+/g).map(Number), xs = [n[0]], ys = [n[1]];
    for (let i = 2; i < n.length; i += 2) xs.push(xs.at(-1) + n[i]), ys.push(ys.at(-1) + n[i + 1]);
    const [l, t, r, b] = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], s = 118 / Math.max(r - l, b - t);
    return svg(150, 150, rect(1.5, 1.5, 147, 147, "#eaf7fc", "#b9d3df", 3, 12) + `<g transform="translate(${n2(75 - ((l + r) / 2) * s)} ${n2(75 - ((t + b) / 2) * s)}) scale(${s.toFixed(5)})"><path d="${d}" fill="${HIT}" stroke="${HIT_EDGE}" stroke-width="${n2(2.4 / s)}" stroke-linejoin="round"/></g>`, "都道府県の 形");
  },
};
