// けっかの 紙：どの 画面の 大きさでも、下がわ いっぱいに 出る。
// （12/29 院長の iPhone で、漢字を ゆびで 書いた あとの「やっつけた！」が 上に ちぢんで、字が ボタンに かくれた。
//   書く 問題の「行の 高さ」の 決まりが、けっかの 画面にも 効いて いた）
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = (f) => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");
const play = read("js/ui/play.js");
const sheets = [...read("index.html").matchAll(/<link rel="stylesheet" href="\.\/([^"]+)"/g)].map((m) => read(m[1]).replace(/\/\*[\s\S]*?\*\//g, ""));

// CSS を（条件, 名前, 中身）に ほどく
function rules(css, media = [], out = []) {
  for (let i = 0; i < css.length; ) {
    const a = css.indexOf("{", i);
    if (a < 0) break;
    let n = 1;
    let b = a + 1;
    for (; n; b += 1) n += css[b] === "{" ? 1 : css[b] === "}" ? -1 : 0;
    const head = css.slice(i, a).trim();
    const body = css.slice(a + 1, b - 1);
    if (head.startsWith("@media")) rules(body, [...media, head.slice(6)], out);
    else if (!head.startsWith("@")) for (const s of head.split(",")) out.push({ media, s: s.trim(), body });
    i = b;
  }
  return out;
}
const all = sheets.flatMap((c) => rules(c));
const hit = (q, w, h) =>
  [...q.matchAll(/\(([^)]+)\)/g)].every(([, c]) => {
    const [k, v] = c.split(":").map((x) => x.trim());
    const num = () => (v.includes("/") ? v.split("/").reduce((a, b) => a / b) : parseFloat(v));
    const now = { "max-width": w <= num(), "min-width": w >= num(), "max-height": h <= num(), "min-height": h >= num(), "max-aspect-ratio": w / h <= num() + 1e-9, "min-aspect-ratio": w / h >= num() - 1e-9 };
    return k in now ? now[k] : false;
  });
// いちばん 外の わく（.pl）に 効く、いちばん 強い 決まり
function kimari(name, cls, w, h) {
  const re = new RegExp(`(?:^|[;{\\s])${name}\\s*:\\s*([^;]+)`);
  let best = null;
  for (const { media, s, body } of all) {
    if (!/^\.pl(?:\.[\w-]+|:not\(\.[\w-]+\))*$/.test(s) || !media.every((q) => hit(q, w, h))) continue;
    const not = [...s.matchAll(/:not\(\.([\w-]+)\)/g)].map((m) => m[1]);
    const has = [...s.replace(/:not\([^)]*\)/g, "").matchAll(/\.([\w-]+)/g)].map((m) => m[1]);
    if (!has.every((c) => cls.includes(c)) || not.some((c) => cls.includes(c))) continue;
    const v = body.match(re)?.[1].replace(/\s+/g, " ").trim();
    if (v && (!best || has.length + not.length >= best.n)) best = { v, n: has.length + not.length };
  }
  return best?.v;
}

const SIZES = [["iPhone たて", 393, 852], ["小さい iPhone", 375, 667], ["iPhone よこ", 852, 393], ["iPad たて", 820, 1180], ["iPad よこ", 1180, 820]];
const show = play.slice(play.indexOf("const show = () => {\n      //"), play.indexOf('mode("end");'));

test("けっかに なったら、問題の ときの しるしを ぜんぶ はずす", () => {
  const cls = show.match(/root\.className = "([^"]+)" \+ \(stage \? "" : " is-quiet"\)/)?.[1];
  assert.equal(cls, "pl is-end");
});

test("けっかの 紙の 行は、書く 問題の あとでも かわらない", () => {
  const cls = show.match(/root\.className = "([^"]+)"/)[1].split(" ");
  for (const [name, w, h] of SIZES) {
    const rows = kimari("grid-template-rows", cls, w, h);
    const areas = kimari("grid-template-areas", cls, w, h);
    const wide = w > h;
    assert.equal(areas, wide ? '"win end"' : '"win" "end"', name);
    // 上は けしき（のこり ぜんぶ）、下は 紙（中身の 高さ。画面の 7〜8わり まで）
    assert.match(rows, wide ? /^minmax\(0, 1fr\)$/ : /^minmax\(1[28]0px, 1fr\) fit-content\([78]0%\)$/, name);
  }
});

test("この 試験は、前の まちがいを 見つけられる", () => {
  // しるしが のこって いたら、けっかの 紙は 書く 問題の 行に なって いた
  assert.match(kimari("grid-template-rows", ["pl", "is-end", "is-yubi"], 393, 852), /minmax\(200px, 2fr\)/);
});
