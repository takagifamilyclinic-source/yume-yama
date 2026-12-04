import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildUnitSession,
  buildGateSession,
  retryQuestion,
} from "../js/session.js";
import { unitById, unitsOf, GRADES, SUBJECTS } from "../js/units.js";

test("関門：その学年・教科の遊べる単元から10問。単元はなるべくばらける", () => {
  for (const g of GRADES)
    for (const sub of SUBJECTS) {
      // 理科・社会は 3・4年だけ
      if (!unitsOf(g, sub).some((u) => u.available)) continue;
      const qs = buildGateSession(g, sub);
      assert.equal(qs.length, 10);
      const avail = unitsOf(g, sub).filter((u) => u.available);
      for (const q of qs) {
        const u = unitById(q.unitId);
        assert.equal(u.grade, g);
        assert.equal(u.subject, sub);
        assert.ok(u.available);
      }
      const kinds = new Set(qs.map((q) => q.unitId)).size;
      assert.equal(kinds, Math.min(10, avail.length));
    }
});

test("まちがい直し：算数は同じ単元の別の問題、漢字は同じ字", () => {
  const m = buildUnitSession("math-g3-div", 1)[0];
  const rm = retryQuestion(m);
  assert.equal(rm.unitId, m.unitId);
  assert.equal(rm.retry, true);
  const k = buildUnitSession("kanji-g1-01", 1)[0];
  const rk = retryQuestion(k);
  assert.equal(rk.retry, true);
  assert.equal(rk.target, k.target);
  assert.equal(rk.answer, k.answer);
  assert.deepEqual([...rk.choices].sort(), [...k.choices].sort());
});
