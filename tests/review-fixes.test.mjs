// 最終レビューで見つかった穴をふさぐテスト。
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  defaultState,
  recordTry,
  exportText,
  importText,
  migrate,
} from "../js/state.js";
import { badgeOf } from "../js/badge.js";
import { levelOf, costumesUnlocked } from "../js/level.js";
import { applyPlacement } from "../js/placement.js";
import { addMeasure, removeMeasure } from "../js/measures.js";
import { unitsOf } from "../js/units.js";
import { himitsuWords } from "./helpers.mjs";
import { KEN_NAME } from "../data/ken.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function tampered(fn) {
  const raw = JSON.parse(exportText(defaultState()));
  const data = raw.state ?? raw;
  fn(data.profiles[0]);
  return JSON.stringify(raw);
}

test("取り込み：実在しない日付の記録は捨てられ、画面の計算が落ちない", () => {
  const text = tampered((p) => {
    p.units["math-g3-div"] = {
      tries: [
        { d: "x", c: 10, n: 10 },
        { d: "y", c: 10, n: 10 },
        { d: "2026-02-31", c: 10, n: 10 },
        { d: "2026-12-01", c: 9, n: 10 },
      ],
      ext: [{ d: "zz", level: "ok" }],
      mastered: false,
    };
  });
  const r = importText(defaultState(), text);
  assert.equal(r.ok, true);
  const rec = r.state.profiles[0].units["math-g3-div"];
  assert.deepEqual(rec.tries, [{ d: "2026-12-01", c: 9, n: 10 }]);
  assert.deepEqual(rec.ext, []);
  assert.doesNotThrow(() => levelOf(r.state.profiles[0].units));
});

test("取り込み：正解数が問題数をこえる記録は捨てる", () => {
  const text = tampered((p) => {
    p.units["math-g3-div"] = {
      tries: [
        { d: "2026-11-01", c: 99, n: 1 },
        { d: "2026-11-02", c: 99, n: 1 },
        { d: "2026-11-20", c: 99, n: 1 },
        { d: "2026-11-21", c: -1, n: 10 },
        { d: "2026-11-22", c: 1.5, n: 10 },
        { d: "2026-11-23", c: 0, n: 0 },
      ],
      ext: [],
      mastered: false,
    };
  });
  const r = importText(defaultState(), text);
  assert.equal(r.ok, true);
  assert.deepEqual(r.state.profiles[0].units["math-g3-div"].tries, []);
  assert.equal(badgeOf(r.state.profiles[0].units["math-g3-div"]).badge, "none");
});

test("取り込み：レベルの下限は上限つきの整数に直す", () => {
  const r = importText(defaultState(), tampered((p) => (p.levelFloor = 1e12)));
  assert.equal(r.ok, true);
  const floor = r.state.profiles[0].levelFloor;
  assert.ok(Number.isInteger(floor) && floor >= 0 && floor <= 200);
  assert.ok(costumesUnlocked(floor).length <= 40);
  const r2 = importText(defaultState(), tampered((p) => (p.levelFloor = -3.7)));
  assert.equal(r2.state.profiles[0].levelFloor, 0);
});

test("取り込み：形のおかしい「外の結果」は捨てる", () => {
  const text = tampered((p) => {
    p.measures = [
      { id: "m1", kind: "moshi", name: "テスト", date: "2026-11-03", dev: 58 },
      { id: "m2", kind: "moshi", name: "テスト", date: "なし", dev: 58 },
      { id: "m3", kind: "moshi", name: "テスト", date: "2026-11-03", dev: 500 },
      { id: "m4", kind: "へん", date: "2026-11-03" },
      {
        id: "m5",
        kind: "school",
        unitId: "無い",
        score: 1,
        max: 2,
        date: "2026-11-03",
      },
      {
        id: "m6",
        kind: "kentei",
        type: "kanken",
        kyu: 7,
        passed: true,
        date: "2026-10-18",
      },
      {
        kind: "kentei",
        type: "kanken",
        kyu: 7,
        passed: true,
        date: "2026-10-18",
      },
    ];
  });
  const r = importText(defaultState(), text);
  assert.equal(r.ok, true);
  assert.deepEqual(
    r.state.profiles[0].measures.map((m) => m.id),
    ["m1", "m6"],
  );
});

test("migrate は入力を書きかえない", () => {
  const raw = JSON.parse(exportText(defaultState()));
  const data = raw.state ?? raw;
  data.profiles[0].levelFloor = 1e12;
  const before = JSON.stringify(data);
  migrate(data);
  assert.equal(JSON.stringify(data), before);
});

test("はじめのチェック：1問だけ当たった単元は、9割未満ならしゅうとくずみにしない", () => {
  const units = unitsOf(2, "kanji").filter((u) => u.available);
  assert.ok(units.length > 10);
  // 各単元1問。4単元だけ正解（当てずっぽうの期待値）
  const results = units.map((u, i) => ({ unitId: u.id, ok: i < 4 }));
  const r = applyPlacement(defaultState(), "p1", 2, "kanji", results);
  assert.equal(r.mastered, 0);
  assert.ok(r.state.profiles[0].placementDone.includes("2-kanji"));
  assert.equal(levelOf(r.state.profiles[0].units).raw, 0);
});

test("はじめのチェック：2問とも正解の単元は、9割未満でもしゅうとくずみ", () => {
  const units = unitsOf(1, "math").filter((u) => u.available);
  const results = units.flatMap((u, i) => [
    { unitId: u.id, ok: true },
    { unitId: u.id, ok: i === 0 },
  ]);
  const r = applyPlacement(defaultState(), "p1", 1, "math", results);
  assert.equal(r.mastered, 1);
});

test("時計がもどっても、銀の日は前にずれない（待たずに金にならない）", () => {
  let s = defaultState();
  s = recordTry(s, "p1", "math-g3-div", 9, 10, "2026-12-02");
  s = recordTry(s, "p1", "math-g3-div", 9, 10, "2026-12-10");
  assert.equal(
    badgeOf(s.profiles[0].units["math-g3-div"]).silverOn,
    "2026-12-10",
  );
  // 時計が 12-03 にもどった状態で9問
  s = recordTry(s, "p1", "math-g3-div", 9, 10, "2026-12-03");
  const b = badgeOf(s.profiles[0].units["math-g3-div"]);
  assert.equal(b.badge, "silver");
  assert.equal(b.silverOn, "2026-12-10");
  // 7日あければ金
  s = recordTry(s, "p1", "math-g3-div", 9, 10, "2026-12-17");
  assert.equal(badgeOf(s.profiles[0].units["math-g3-div"]).badge, "gold");
});

test("まちがえて入れた学校テストを消すと、上がったレベルも元にもどる", () => {
  const g3 = [...unitsOf(3, "math"), ...unitsOf(3, "kanji")].filter(
    (u) => u.available,
  );
  let s = defaultState();
  for (const u of g3)
    s = addMeasure(s, "p1", {
      kind: "school",
      unitId: u.id,
      score: 100,
      max: 100,
      date: "2026-12-01",
    });
  const up = levelOf(s.profiles[0].units, s.profiles[0].levelFloor).level;
  assert.ok(up > 0);
  for (const m of s.profiles[0].measures) s = removeMeasure(s, "p1", m.id);
  assert.equal(levelOf(s.profiles[0].units, s.profiles[0].levelFloor).level, 0);
});

test("公開するファイルに、住んでいる地域が分かる言葉が無い", { skip: !himitsuWords && "手元の 一覧が 無い" }, () => {
  const words = himitsuWords;
  const walk = (dir) =>
    readdirSync(join(root, dir)).flatMap((name) => {
      const rel = `${dir}/${name}`;
      return statSync(join(root, rel)).isDirectory() ? walk(rel) : [rel];
    });
  const files = [
    "index.html",
    "README.md",
    "manifest.json",
    "sw.js",
    ...walk("js"),
    ...walk("css"),
    ...walk("data"),
    ...walk("tests").filter((f) => !f.endsWith(".local.json")),
    ...walk("tools").filter((f) => /\.(py|mjs|md|json|bat)$/.test(f)),
  ];
  const all47 = Object.values(KEN_NAME).map(([name]) => name);
  for (const f of files) {
    let text = readFileSync(join(root, f), "utf8");
    // 47都道府県が ぜんぶ ならぶ 表は、住んでいる 所の 手がかりに ならない
    if (all47.every((k) => text.includes(k))) for (const k of all47) text = text.replaceAll(k, "");
    for (const w of words) assert.ok(!text.includes(w), `${f} に「${w}」`);
  }
});
