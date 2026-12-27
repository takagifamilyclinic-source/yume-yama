// 図の 正しさ：はずれの 形が 正解と まぎらわしくないか・図と 答えが 合っているか を、描いた SVG から 計算で たしかめる
import { test } from "node:test";
import assert from "node:assert/strict";
import { UNITS } from "../js/units.js";
import { buildUnitSession } from "../js/session.js";
import { figHTML } from "../js/ui/fig.js";
import { RIKA_G3 } from "../data/rika-g3.js";
import { seeded } from "./helpers.mjs";

const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], cross = (a, b) => a[0] * b[1] - a[1] * b[0], dot = (a, b) => a[0] * b[0] + a[1] * b[1], len = (a) => Math.hypot(...a);
const deg = (r) => (r * 180) / Math.PI;
// いちばん 大きい 多角形の 頂点
function shape(html) {
  const ps = [...html.matchAll(/<polygon points="([^"]+)"/g)].map((m) => m[1].trim().split(/\s+/).map((s) => s.split(",").map(Number)));
  const area = (p) => Math.abs(p.reduce((t, a, i) => t + cross(a, p[(i + 1) % p.length]), 0) / 2);
  return ps.sort((a, b) => area(b) - area(a))[0];
}
const edges = (p) => p.map((a, i) => sub(p[(i + 1) % p.length], a));
const angles = (p) => p.map((c, i) => { const a = sub(p[(i + p.length - 1) % p.length], c), b = sub(p[(i + 1) % p.length], c); return deg(Math.acos(Math.max(-1, Math.min(1, dot(a, b) / len(a) / len(b))))); });
// 向かい合う 辺の 向きの ずれ（度）
const skew = (p) => { const e = edges(p), f = (a, b) => deg(Math.asin(Math.min(1, Math.abs(cross(a, b)) / len(a) / len(b)))); return [f(e[0], e[2]), f(e[1], e[3])]; };
const ratio = (p) => { const l = edges(p).map(len); return Math.max(...l) / Math.min(...l); };
const square = (p) => p.length === 4 && angles(p).every((a) => Math.abs(a - 90) < 14); // 角が みんな 直角に 見える
const par = (p) => (p.length === 4 ? skew(p).map((x) => x < 14) : [false, false]); // 平行に 見える 組

// 問題の 文 → [その形に 見えるか（ゆるい）, 本当に その形か（きびしい）]
const RULES = [
  [/^台形は/, (p) => p.length === 4 && par(p).filter(Boolean).length === 1, (p) => { const [a, b] = skew(p).sort((x, y) => x - y); return a < 0.5 && b > 14; }],
  [/^平行四辺形は/, (p) => par(p).every(Boolean), (p) => Math.max(...skew(p)) < 0.5],
  [/^ひし形は/, (p) => p.length === 4 && ratio(p) < 1.15, (p) => ratio(p) < 1.01],
  [/^(長方形|ちょうほうけい)は/, square, (p) => p.length === 4 && angles(p).every((a) => Math.abs(a - 90) < 0.5)],
  [/^(正方形|せいほうけい)は/, (p) => square(p) && ratio(p) < 1.2, (p) => angles(p).every((a) => Math.abs(a - 90) < 0.5) && ratio(p) < 1.01],
  [/^ちょっかくさんかくけいは/, (p) => p.length === 3 && angles(p).some((a) => Math.abs(a - 90) < 13), (p) => p.length === 3 && angles(p).some((a) => Math.abs(a - 90) < 0.5)],
  // 三角形の はずれが 二等辺三角形に 見えると、それも 線対称に 見える
  [/^線対称な 形は/, (p) => p.length === 3 && (() => { const l = edges(p).map(len).sort((x, y) => x - y); return l[1] / l[0] < 1.12 || l[2] / l[1] < 1.12; })(), () => true],
];

test("図形を えらぶ問題：正解は 本当に その形で、はずれは その形に 見えない", () => {
  const seen = new Map();
  for (const u of UNITS.filter((x) => x.subject === "math")) {
    // その単元に 絵を えらぶ問題が あるかを 先に 見る
    let has = false;
    for (let s = 1; s <= 60; s++) {
      if (s === 9 && !has) break;
      for (const q of buildUnitSession(u.id, 10, seeded(s * 31 + 7))) {
        if (!q.cfig) continue;
        has = true;
        const rule = RULES.find(([re]) => re.test(q.text));
        if (!rule) continue;
        const at = q.choices.indexOf(q.answer);
        q.cfig.forEach((f, i) => {
          const p = shape(figHTML(f));
          if (!p) return; // ハートなど 多角形で ない形
          const why = `${u.id}「${q.text}」 ${JSON.stringify(f)}`;
          if (i === at) assert.ok(rule[2](p), `正解の形が ちがう ${why}`);
          else assert.ok(!rule[1](p), `はずれが 正解に 見える ${why}`);
          const key = String(rule[0]);
          seen.set(key, (seen.get(key) ?? 0) + 1);
        });
      }
    }
  }
  assert.equal(seen.size, RULES.length, `出て こなかった問題が ある ${[...seen.keys()]}`);
});

// 1本の <path> の d を 点の 列に する（M L H V C Z・大文字だけ）
function trace(d) {
  const t = d.match(/[MLHVCZ]|-?\d*\.?\d+/g), out = [];
  let c = "", x = 0, y = 0, i = 0;
  const n = () => Number(t[i++]);
  while (i < t.length) {
    if (/[MLHVCZ]/.test(t[i])) c = t[i++];
    if (c === "Z") continue;
    if (c === "M" || c === "L") [x, y] = [n(), n()];
    else if (c === "H") x = n();
    else if (c === "V") y = n();
    else {
      const p = [x, y, n(), n(), n(), n(), n(), n()];
      for (let k = 1; k <= 24; k++) { const s = k / 24, r = 1 - s, w = [r ** 3, 3 * r * r * s, 3 * r * s * s, s ** 3]; out.push([w[0] * p[0] + w[1] * p[2] + w[2] * p[4] + w[3] * p[6], w[0] * p[1] + w[1] * p[3] + w[2] * p[5] + w[3] * p[7]]); }
      [x, y] = [p[6], p[7]];
      continue;
    }
    out.push([x, y]);
  }
  return out;
}
const inside = ([x, y], p) => p.reduce((t, [a, b], i) => { const [c, d] = p[(i + 1) % p.length]; return b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a ? !t : t; }, false);

test("水の 深さの 地図：ア〜エは 答えの とおりの 色の 上に ある", () => {
  const q = UNITS.find((u) => u.id === "shakai-g4-saigai").items.filter((it) => it.fig?.t === "hazard");
  assert.equal(q.length, 2);
  const html = figHTML(q[0].fig), legend = [...html.matchAll(/<rect[^>]*width="26"[^>]*fill="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(legend.length, 3);
  const areas = [...html.matchAll(/<path d="([^"]+)" fill="([^"]+)"/g)].filter((m) => legend.includes(m[2])).map((m) => [trace(m[1]), m[2]]);
  assert.equal(areas.length, 3);
  const marks = Object.fromEntries([...html.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"[^>]*\/><text[^>]*>([ア-エ])<\/text>/g)].map((m) => [m[3], [Number(m[1]), Number(m[2])]]));
  // 丸の まん中だけで なく、丸が まるごと その色の 上に ある
  const color = (k) => { const s = new Set(); for (let d = 0; d < 360; d += 30) { const p = [marks[k][0] + 15 * Math.cos((d * Math.PI) / 180), marks[k][1] + 15 * Math.sin((d * Math.PI) / 180)]; s.add(areas.filter(([a]) => inside(p, a)).at(-1)?.[1] ?? "なし"); } return [...s].join("・"); };
  const got = { ア: color("ア"), イ: color("イ"), ウ: color("ウ"), エ: color("エ") };
  assert.deepEqual(got, { ア: legend[1], イ: "なし", ウ: legend[0], エ: legend[2] });
  assert.equal(q.find((it) => it.text.includes("つからない")).answer, "イ");
  assert.equal(q.find((it) => it.text.includes("深く")).answer, "ウ");
});

test("回路の 図：どう線の はしは 電池・豆電球・ほかの どう線に とどいて いる（切れて 見えない）", () => {
  for (const f of [..."ok close".split(" ").map((k) => ({ t: "kairo", k })), ..."one hei choku gyaku".split(" ").map((k) => ({ t: "kairo2", k }))]) {
    const html = figHTML(f);
    const wires = [...html.matchAll(/<path d="([^"]+)" fill="none" stroke="#1f5c36"/g)].map((m) => trace(m[1]));
    const cells = [...html.matchAll(/<g transform="translate\(([\d.]+) ([\d.]+)\)"><g transform="scale\((-?[\d.]+) ([\d.]+)\)"><rect x="30"/g)].map((m) => m.slice(1, 5).map(Number));
    const bulb = html.match(/<g transform="translate\(([\d.]+) ([\d.]+)\)"><g transform="scale\(([\d.]+)\)"><circle/).slice(1, 4).map(Number);
    assert.ok(cells.length >= 1 && wires.length >= 2, JSON.stringify(f));
    const inCell = (p) => cells.some(([x, y, , s]) => Math.abs(p[0] - x) < 34 * s && Math.abs(p[1] - y) < 14 * s);
    const inBulb = (p) => Math.abs(p[0] - bulb[0]) < 12 * bulb[2] && p[1] > bulb[1] - 4 && p[1] < bulb[1] + 24 * bulb[2];
    const near = (p, w) => w.some((a, i) => i && (() => { const b = w[i - 1], v = sub(a, b), t = Math.max(0, Math.min(1, dot(sub(p, b), v) / (dot(v, v) || 1))); return len(sub(p, [b[0] + v[0] * t, b[1] + v[1] * t])) < 2; })());
    const onSwitch = (p) => [...html.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="4.5"/g)].some((m) => len(sub(p, [Number(m[1]), Number(m[2])])) < 2);
    wires.forEach((w, i) => [w[0], w.at(-1)].forEach((p) => assert.ok(inCell(p) || inBulb(p) || onSwitch(p) || wires.some((o, j) => j !== i && near(p, o)), `${JSON.stringify(f)} の どう線が ${p} で 切れて いる`)));
    // 2この 電池は、つながって いる
    if (f.k === "choku" || f.k === "gyaku") assert.ok(wires.some((w) => w.length === 2 && inCell(w[0]) && inCell(w[1]) && w[0][0] < 100 && w[1][0] > 100), `${f.k}：電池と 電池の 間に どう線が ない`);
  }
});

test("虫の 絵：あしの 数が 本物と 同じ（こん虫 6本・クモ 8本・ダンゴムシ 14本）", () => {
  const legs = (k) => [...figHTML({ t: "mushi", k }).matchAll(/<path d="M[^ML]+L[^ML]+L[^MLZC]+" fill="none"/g)].length;
  assert.deepEqual(Object.fromEntries(["ari", "cho", "tombo", "kabuto", "kumo"].map((k) => [k, legs(k)])), { ari: 6, cho: 6, tombo: 6, kabuto: 6, kumo: 8 });
  assert.equal([...figHTML({ t: "mushi", k: "dango" }).matchAll(/<line x1="-?20"/g)].length, 14);
});

test("じしゃくの 問題：反対がわの 字で 答えが 分からない・明かりが つく 答えは ついた 図で 教える", () => {
  const items = (key) => RIKA_G3.find((u) => u.key === key).items;
  for (const it of items("jishaku")) if (it[4]?.fig?.t === "jishaku2") { assert.ok(it[4].fig.b.includes("?")); assert.ok(it[4].fig.b.includes(""), it[0]); }
  for (const it of items("denki").filter((x) => x[4]?.show ?? x[4]?.pics)) if (/つくのは|どう すれば つく/.test(it[0])) assert.match(figHTML(it[4].show ?? it[4].pics[0]), /#ffe45c/, `「${it[0]}」の 説明の 図で 明かりが ついて いない`);
});

test("せつめいの 紙：手順を 出すとき 画面ぜんたいを 動かさない・「次へ」は 下に とまる", async () => {
  const { readFile } = await import("node:fs/promises");
  const js = await readFile(new URL("../js/ui/play.js", import.meta.url), "utf8");
  const css = await readFile(new URL("../css/play.css", import.meta.url), "utf8");
  assert.ok(!/\.scrollIntoView\b/.test(js), "scrollIntoView は 紙の 外（画面）まで ずらす");
  assert.match(css, /\.pl-tell\.is-ng > \.tell-next,\s*\.pl-tell\.is-ng::after \{[^}]*position: sticky/);
});
