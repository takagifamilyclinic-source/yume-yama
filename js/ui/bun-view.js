// 漢字の 問題の 文を 画面の形に する。文字列だけを あつかう（Node で 試せる）。
//   文の 中の {漢字|かんじ} は ふりがな。きく ことばは <b class="bun-t">
import { partsOf } from "../kanji-bun.js";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ruby = (w, y) => `<ruby>${esc(w)}<rt>${esc(y)}</rt></ruby>`;
export const rubyText = (s) => esc(s).replace(/\{([^{}|]+)\|([^{}|]+)\}/g, "<ruby>$1<rt>$2</rt></ruby>");

// ことばの ふりがな。1字ずつに 分けられれば、漢字の 上だけに つける（楽しい → 楽に たの）
export function rubyWord(w, y) {
  const parts = partsOf(w, y);
  return parts ? parts.map((p) => (p.kana ? esc(p.c) : ruby(p.c, p.y))).join("") : ruby(w, y);
}

// form … read（漢字のまま）／ write・okuri（ひらがなで 出す）／ done（答えを 入れて、ふりがなつき）
export function bunHTML(b, form) {
  const t =
    form === "done"
      ? `<b class="bun-t is-done">${rubyWord(b.w, b.y)}</b>`
      : form === "read"
        ? `<b class="bun-t">${esc(b.w)}</b>`
        : `<b class="bun-t is-kana">${esc(b.y)}</b>`;
  return rubyText(b.a) + t + rubyText(b.b);
}

// せつめいの 絵の 部分
export function stepView(st) {
  let out = "";
  if (st.parts) {
    out += `<div class="bun-parts">${st.parts
      .map(([c, y]) => `<span class="bun-part${y ? "" : " is-tail"}"><small>${esc(y)}</small><b>${esc(c)}</b></span>`)
      .join("")}</div>`;
  }
  if (st.pair) {
    out += `<div class="bun-pair">${st.pair
      .map((k, i) => `<div class="${i ? "is-wrong" : "is-right"}"><b>${esc(k.k)}</b><p><span>${esc(k.y)}</span><small>${esc(k.m)}</small></p></div>`)
      .join("")}</div>`;
  }
  if (st.bun) out += `<ul class="bun-list">${st.bun.slice(0, 2).map((b) => `<li>${bunHTML(b, "done")}</li>`).join("")}</ul>`;
  return out;
}

// 読み上げの 文（きく ことばと ふりがなの ことばは、かなで わたす）
export const speakText = (b) => (b.a.replace(/\{[^{}|]+\|([^{}|]+)\}/g, "$1") + b.y + b.b.replace(/\{[^{}|]+\|([^{}|]+)\}/g, "$1")).replace(/ /g, "");
