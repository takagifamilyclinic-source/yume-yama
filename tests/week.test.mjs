// おうちの人のページ「1週間のまとめ」の 計算
import { test } from "node:test";
import assert from "node:assert/strict";
import { weekSummary, weekWords, timeText, minuteTicks, stuckUnits, pct } from "../js/week.js";
import { defaultState, recordStudy, load, save } from "../js/state.js";
import { UNITS } from "../js/units.js";
import { addDays } from "../js/badge.js";

const T = "2026-12-27";
const row = (n, sec, s) => ({ d: addDays(T, -n), sec, s });
const child = (log, more = {}) => ({ ...defaultState().profiles[0], grade: 3, log, ...more });

test("きょうまでの 7日間と、その前の 7日間に 分かれる", () => {
  const w = weekSummary(
    child([
      row(20, 600, { math: [10, 1] }),
      row(13, 60, { math: [10, 5] }),
      row(7, 120, { kanji: [10, 7] }),
      row(6, 300, { math: [10, 8] }),
      row(0, 360, { math: [10, 9], kanji: [5, 3] }),
    ]),
    T,
  );
  assert.equal(w.from, "2026-12-21");
  assert.equal(w.days.length, 7);
  assert.deepEqual([w.now.days, w.now.sec, w.now.n, w.now.ok], [2, 660, 25, 20]);
  assert.deepEqual(w.now.s, { math: [20, 17], kanji: [5, 3] });
  assert.deepEqual([w.before.days, w.before.sec, w.before.n, w.before.ok], [2, 180, 20, 12]);
  assert.deepEqual(w.days.map((d) => d.n), [10, 0, 0, 0, 0, 0, 15]);
  assert.ok(w.days.every((d) => d.known));
});

test("使いはじめ：前の日は「記録なし」で、前の週とは くらべない", () => {
  const w = weekSummary(child([row(2, 90, { math: [5, 5] }), row(0, 60, { math: [5, 4] })]), T);
  assert.deepEqual(w.days.map((d) => d.known), [false, false, false, false, true, true, true]);
  assert.equal(w.before, null);
  // 12/25 に 始めたら、前の7日間が そろうのは 14日めの 1/7
  assert.equal(w.beforeFrom, "2027-01-07");
  const later = weekSummary(child([row(13, 90, { math: [5, 5] })]), T);
  assert.notEqual(later.before, null);
  assert.equal(weekSummary(child([row(12, 90, { math: [5, 5] })]), T).before, null);
});

test("文：記録なし・この週だけ 無い・低い教科を 言う・少ない問題数では 言わない", () => {
  assert.match(weekWords(weekSummary(child([]), T)), /まだ記録がありません/);
  assert.match(weekWords(weekSummary(child([row(9, 60, { math: [5, 5] })]), T)), /この7日間は/);
  const w = (s) => weekWords(weekSummary(child([row(1, 600, s)]), T));
  assert.equal(w({ math: [20, 19], kanji: [20, 12] }), "この7日間で1日、40問を解きました。正解率は78%です。漢字が60%で、いちばん低くなっています。");
  assert.equal(w({ math: [20, 19], kanji: [5, 1] }), "この7日間で1日、25問を解きました。正解率は80%です。");
  assert.match(w({ math: [20, 19], kanji: [20, 18] }), /どの教科も85%以上/);
  assert.doesNotMatch(w({ math: [20, 15], kanji: [20, 14] }), /いちばん低く/);
});

test("漢字を 書く練習だけの 日も「勉強した日」。時間に 入り、保存しても のこる", () => {
  const box = new Map();
  const storage = { getItem: (k) => box.get(k) ?? null, setItem: (k, v) => box.set(k, v) };
  let s = defaultState();
  for (let i = 3; i >= 0; i--) s = recordStudy(s, "p1", [], addDays(T, -i), { write: 600, chars: 7 });
  save(storage, s);
  const only = weekSummary(load(storage).profiles[0], T);
  assert.deepEqual([only.now.days, only.now.sec, only.now.write, only.now.chars, only.now.n], [4, 2400, 2400, 28, 0]);
  assert.equal(weekWords(only), "この7日間で4日、勉強しました。漢字を書く練習は40分（のべ28字）です。問題を解いた記録はありません。");
  // 問題と 練習が 同じ日に ある
  s = recordStudy(s, "p1", [{ unitId: "math-g3-div", k: "x", ok: true }], T, { sec: 5 });
  const both = weekSummary(s.profiles[0], T);
  assert.deepEqual([both.now.days, both.now.sec, both.now.write, both.now.n], [4, 2405, 2400, 1]);
  assert.match(weekWords(both), /^この7日間で4日、1問を解きました。正解率は100%です。漢字を書く練習は40分（のべ28字）です。/);
  // おかしな 記録は すてる
  const raw = JSON.parse(box.values().next().value);
  raw.profiles[0].log[0].w = ["9", 1];
  raw.profiles[0].log[1].w = [60, -1];
  storage.setItem([...box.keys()][0], JSON.stringify(raw));
  assert.deepEqual(load(storage).profiles[0].log.map((r) => r.w?.[0]), [undefined, undefined, 600, 600]);
});

test("理科・社会の行は、3年から（記録が あれば 1・2年でも）", () => {
  assert.deepEqual(weekSummary(child([], { grade: 1 }), T).subjects, ["math", "kanji"]);
  assert.deepEqual(weekSummary(child([], { grade: 3 }), T).subjects, ["math", "kanji", "rika", "shakai"]);
  assert.deepEqual(weekSummary(child([row(1, 9, { rika: [5, 5] })], { grade: 2 }), T).subjects, ["math", "kanji", "rika"]);
});

test("時間の 書き方と 目もり", () => {
  assert.deepEqual([0, 30, 60, 89, 3570, 3600, 3900].map(timeText), ["0分", "1分未満", "1分", "1分", "1時間", "1時間", "1時間5分"]);
  assert.deepEqual(minuteTicks(27), [0, 10, 20, 30]);
  assert.deepEqual(minuteTicks(8), [0, 5, 10]);
  assert.deepEqual(minuteTicks(0.4), [0, 1]);
  assert.deepEqual(minuteTicks(90), [0, 30, 60, 90]);
  for (let m = 1; m < 700; m++) assert.ok(minuteTicks(m).at(-1) >= m && minuteTicks(m).length <= 5, String(m));
  assert.equal(pct(0, 0), null);
});

test("つまずいている所：単元ごとに まとめ、漢字は 字と 読み書き・算数は 例が 出る", () => {
  const ka = UNITS.find((u) => u.subject === "kanji" && u.grade === 3);
  const wari = UNITS.find((u) => u.id === "math-g3-div");
  const c = [...ka.kanji].map((k) => (typeof k === "string" ? k : k.kanji)).slice(0, 2);
  const notes = [
    { u: ka.id, k: `read:${c[0]}`, due: T, st: 0 },
    { u: ka.id, k: `write:${c[1]}`, due: addDays(T, 1), st: 0 },
    { u: wari.id, k: "x", due: T, st: 1 },
  ];
  const r = stuckUnits(child([], { notes, graduated: 4 }), T);
  assert.deepEqual([r.all, r.due, r.graduated], [3, 2, 4]);
  assert.deepEqual(r.rows.map((x) => [x.unit.id, x.n]), [[ka.id, 2], [wari.id, 1]]);
  assert.deepEqual(r.rows[0].what, [`${c[0]}（読み）`, `${c[1]}（書き）`]);
  assert.match(r.rows[1].what[0], /÷/);
  // 何回 開いても 同じ例
  assert.deepEqual(stuckUnits(child([], { notes }), T).rows[1].what, r.rows[1].what);
});

test("本物の 記録から つながる：recordStudy → 保存 → 読みこみ → まとめ", () => {
  const box = new Map();
  const storage = { getItem: (k) => box.get(k) ?? null, setItem: (k, v) => box.set(k, v) };
  let s = defaultState();
  s = recordStudy(s, "p1", [{ unitId: "math-g3-div", k: "x", ok: true }, { unitId: "math-g3-div", k: "x", ok: false }], T, { sec: 75 });
  save(storage, s);
  const w = weekSummary(load(storage).profiles[0], T);
  assert.deepEqual([w.now.days, w.now.n, w.now.ok, w.now.sec], [1, 2, 1, 75]);
  assert.equal(w.since, T);
});
