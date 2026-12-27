// てきの ずかん
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { FOES, foesFromRecord, enemyById, enemyOf, MAX_FOE } from "../js/enemies.js";
import { defaultState, beatFoe, migrate, exportText, importText, WIN_RATE } from "../js/state.js";
import { UNITS, SUBJECTS, unitsOf } from "../js/units.js";

const T = "2026-12-27";

test("てきは 22ひき。名前・文は ぜんぶ ちがい、絵の ファイルが ある", () => {
  assert.equal(FOES.length, 22);
  for (const key of ["id", "name"]) assert.equal(new Set(FOES.map((f) => f[key])).size, 22, key);
  assert.equal(new Set(FOES.map((f) => f.text.mid)).size, 22);
  const files = fs.readdirSync(new URL("../assets/", import.meta.url), { recursive: true }).map(String);
  for (const f of FOES) {
    assert.ok(f.text.low && f.text.mid, f.id);
    assert.ok(files.some((x) => new RegExp(`(^|/)${f.id}\\.(webp|png)$`).test(x)), `絵が無い: ${f.id}`);
  }
});

test("問題の ある 学年・教科には、かならず てきが いる（会いに行ける）", () => {
  for (let g = 1; g <= 6; g++)
    for (const s of SUBJECTS) {
      const open = unitsOf(g, s).some((u) => u.available);
      const foe = FOES.find((f) => f.grade === g && f.subject === s && !f.boss);
      assert.equal(Boolean(foe), open, `${g}年 ${s}`);
      if (foe) assert.equal(enemyOf(g, s, false).id, foe.id);
    }
  for (let g = 1; g <= 6; g++) assert.equal(FOES.filter((f) => f.grade === g && f.boss).length, 1);
});

test("たおすと 数が ふえ、上限で 止まる。知らない てきは 受けつけない", () => {
  let s = defaultState();
  s = beatFoe(s, "p1", "enemy-g1-math");
  s = beatFoe(s, "p1", "enemy-g1-math");
  assert.equal(s.profiles[0].foes["enemy-g1-math"], 2);
  assert.deepEqual(s.profiles[1].foes, {});
  s.profiles[0].foes["enemy-g1-math"] = MAX_FOE;
  assert.equal(beatFoe(s, "p1", "enemy-g1-math").profiles[0].foes["enemy-g1-math"], MAX_FOE);
  assert.throws(() => beatFoe(s, "p1", "enemy-g9-math"));
});

// 前の版の 記録（foes が 無い）
const oldRecord = () => {
  const s = defaultState();
  const p = s.profiles[0];
  const add = UNITS.find((u) => u.id === "math-g1-add");
  const ka = UNITS.find((u) => u.subject === "kanji" && u.grade === 2);
  const win = Math.ceil(WIN_RATE * 10);
  p.units[add.id] = { tries: [{ d: "2026-12-01", n: 10, c: win }, { d: "2026-12-02", n: 10, c: win - 1 }, { d: "2026-12-03", n: 10, c: 10 }], ext: [], mastered: false };
  p.units[ka.id] = { tries: [{ d: "2026-12-01", n: 10, c: 2 }], ext: [], mastered: false };
  p.gates = { "math-1": "2026-12-05" };
  for (const x of s.profiles) delete x.foes;
  return s;
};

test("前の版の 記録からも、もう やっつけた てきが ずかんに のる", () => {
  const p = migrate(oldRecord()).profiles[0];
  assert.equal(p.foes["enemy-g1-math"], 2); // 7割を こえた 2回
  assert.equal(p.foes["enemy-g2-kanji"], undefined); // にげられた だけ
  assert.ok(p.foes["boss-g1"] >= 1); // 関門の 旗
  assert.deepEqual(p.foes, foesFromRecord(p.units, p.gates));
});

test("いまの版の 記録は そのまま。おかしい行は 捨てる", () => {
  const s = oldRecord();
  s.profiles[0].foes = { "enemy-g3-math": 4, "enemy-g9-x": 3, "boss-g2": -1, "enemy-g2-math": "x" };
  assert.deepEqual(migrate(s).profiles[0].foes, { "enemy-g3-math": 4 });
  s.profiles[0].foes = {};
  assert.deepEqual(migrate(s).profiles[0].foes, {});
});

test("書き出し → 取り込みで ずかんが 残る", () => {
  const s = beatFoe(defaultState(), "p2", "boss-g1");
  const r = importText(defaultState(), exportText(s));
  assert.equal(r.ok, true);
  assert.deepEqual(r.state.profiles[1].foes, { "boss-g1": 1 });
  assert.equal(enemyById("boss-g1").id, "boss-g1");
});
