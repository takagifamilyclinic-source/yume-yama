// 日本地図：形の データ・図・4年の 地図の 問題
import { test } from "node:test";
import assert from "node:assert/strict";
import { UNITS } from "../js/units.js";
import { figHTML } from "../js/ui/fig.js";
import { VIEWS, viewOf } from "../js/ui/fig-chizu.js";
import { KEN, MINAMI, MID, BOX, SIZE, UMINASHI } from "../data/chizu.js";
import { KEN_NAME } from "../data/ken.js";

const CODES = Object.keys(KEN_NAME).sort();
const name = (c) => KEN_NAME[c][0];
const codeOf = Object.fromEntries(CODES.map((c) => [name(c), c]));
const ITEMS = UNITS.filter((u) => /^shakai-g4-chizu/.test(u.id)).flatMap((u) => u.items.map((it) => ({ ...it, unit: u.id })));
const W = 400, H = 340;
const spot = (view, c) => { const v = viewOf(view); return [(MID[c][0] - v.x0) * v.k, (MID[c][1] - v.y0) * v.k]; };

test("47都道府県：名前と 読みが そろい、形も ぜんぶ ある（奄美・沖縄は 別わく）", () => {
  assert.equal(CODES.length, 47);
  assert.equal(new Set(CODES.map(name)).size, 47);
  for (const c of CODES) {
    assert.match(name(c), /[都道府県]$/);
    assert.match(KEN_NAME[c][1], /^[ぁ-ん]+(けん|ふ|と|どう)$/);
  }
  assert.deepEqual(Object.keys(KEN).sort(), CODES.filter((c) => c !== "47"));
  assert.deepEqual(Object.keys(MINAMI).sort(), ["46", "47"]);
  for (const c of Object.keys(KEN)) {
    const [l, t, r, b] = BOX[c], [x, y] = MID[c];
    assert.ok(l >= 0 && t >= 0 && r <= SIZE[0] && b <= SIZE[1] && l < x && x < r && t < y && y < b, name(c));
    assert.match(KEN[c], /^(M-?\d+ -?\d+l[-\d ]+z)+$/, name(c));
  }
  assert.deepEqual(UMINASHI.map(name), ["栃木県", "群馬県", "埼玉県", "山梨県", "長野県", "岐阜県", "滋賀県", "奈良県"]);
});

test("地図の 問題：47都道府県を 1つ残らず きく。赤い 所・ア〜エの 所は 答えと 合っている", () => {
  const asked = new Set();
  for (const it of ITEMS) {
    const f = it.fig;
    if (it.text === "赤い 所は どこ?") {
      assert.deepEqual(f.on.map(name), [it.answer], it.explanation);
      asked.add(f.on[0]);
      for (const w of it.wrong) assert.ok(codeOf[w], w);
      if (f.view) for (const w of it.wrong) assert.ok(viewOf(f.view).list.includes(codeOf[w]) || (([x, y]) => x > 0 && x < W && y > 0 && y < H)(spot(f.view, codeOf[w])), `${it.answer}の はずれ ${w}が 地図の 中に ない`);
      assert.equal(it.show?.on[0] ?? f.on[0], f.on[0]);
    } else if (f?.abc) {
      assert.equal(new Set(f.abc).size, 4);
      assert.equal(`${name(f.abc["アイウエ".indexOf(it.answer)])}は どれ?`, it.text);
      assert.equal(it.show.on[0], f.abc["アイウエ".indexOf(it.answer)]);
    } else if (it.pics) assert.equal(`${name(it.pics[0].k)}の 形は どれ?`, it.text);
  }
  assert.deepEqual([...asked].sort(), CODES);
  const land = ITEMS.find((it) => it.answer === "海に 面して いない");
  assert.deepEqual(land.fig.on, UMINASHI);
  assert.deepEqual(land.explanation.match(/[^・。]+県/g), UMINASHI.map(name));
});

test("地方の 問題：8地方は 47都道府県を ちょうど 1回ずつ 分ける（北海道は 1つで 1地方）", () => {
  const areas = ITEMS.filter((it) => it.text === "赤い 所は 何地方?");
  assert.equal(areas.length, 7);
  assert.deepEqual(["01", ...areas.flatMap((it) => it.fig.on)].sort(), CODES);
  const n = Object.fromEntries(areas.map((it) => [it.answer, it.fig.on.length]));
  assert.deepEqual(n, { 東北地方: 6, 関東地方: 7, 中部地方: 9, 近畿地方: 7, 中国地方: 5, 四国地方: 4, 九州地方: 8 });
});

test("せつめいの「○○県の 北・南・東・西」は 地図の とおり", () => {
  const TO = { 北: -90, 北東: -45, 東: 0, 南東: 45, 南: 90, 南西: 135, 西: 180, 北西: -135 };
  let n = 0;
  for (const it of ITEMS) {
    const c = it.fig?.view && (it.show?.on ?? it.fig.on)[0];
    if (!c) continue;
    for (const [, from, to] of it.explanation.matchAll(/([^ 、。・]+?[都府県])の (?:すぐ )?(北東|南東|南西|北西|北|南|東|西)(?:どなり)?(?=[。、])/g)) {
      const a = MID[codeOf[from]], b = MID[c];
      const d = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
      const off = Math.abs(((d - TO[to] + 540) % 360) - 180);
      assert.ok(off < 52, `${name(c)}：${from}の ${to}（ずれ ${Math.round(off)}度）`);
      n += 1;
    }
    for (const [, a, b] of it.explanation.matchAll(/([^ 、。]+?県)と ([^ 、。]+?県)の 間/g)) {
      const [p, q, m] = [MID[codeOf[a]], MID[codeOf[b]], MID[c]];
      const [u, v] = [[p[0] - m[0], p[1] - m[1]], [q[0] - m[0], q[1] - m[1]]];
      assert.ok(u[0] * v[0] + u[1] * v[1] < 0, `${name(c)}は ${a}と ${b}の 間`);
      n += 1;
    }
  }
  assert.ok(n >= 18, String(n));
});

test("図：ア〜エの 丸と 名前は 地図の 中に あり、案内図に かくれず、重ならない", () => {
  const guide = (v) => { const w = 84, h = (SIZE[1] * w) / SIZE[0], x = v.at[0] === "l" ? 7 : W - w - 7, y = v.at[1] === "t" ? 7 : H - h - 7; return [x, y, x + w, y + h]; };
  const far = (list, view, r, label) => {
    const g = guide(viewOf(view)), p = list.map((c) => spot(view, c));
    p.forEach(([x, y], i) => {
      assert.ok(x > r && x < W - r && y > r && y < H - r, `${label} ${name(list[i])} はみ出す ${x | 0},${y | 0}`);
      assert.ok(x + r < g[0] || x - r > g[2] || y + r < g[1] || y - r > g[3], `${label} ${name(list[i])} 案内図の 下`);
    });
    return p;
  };
  for (const v of VIEWS) far(viewOf(v).list, v, 9, `名前 ${v}`);
  for (const it of ITEMS) {
    if (!it.fig?.abc) continue;
    const p = far(it.fig.abc, it.fig.view, 14, it.text);
    p.forEach((a, i) => p.slice(i + 1).forEach((b) => assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) > 27, `${it.text} 丸が 重なる`)));
    const html = figHTML(it.fig);
    // 丸と、その県の 形の 両方が おせる
    for (const k of "アイウエ") assert.equal(html.split(`data-pick="${k}"`).length - 1, 2, `${it.text} ${k}`);
  }
  for (const it of ITEMS) if (it.fig && !it.fig.abc) assert.ok(!figHTML(it.fig).includes("data-pick"));
});
