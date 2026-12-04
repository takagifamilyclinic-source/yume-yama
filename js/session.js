// 1単元ぶんの問題を作る（純粋）。
import { unitById, unitsOf, KANJI_BY_GRADE } from "./units.js";
import { shuffle } from "./quiz-util.js";
import { generateQuestion } from "./math-gen.js";
import { generateUpper, isUpperSkill } from "./math-gen-upper.js";
import { makeKanjiQuestionFrom } from "./kanji-quiz.js";

export function buildUnitSession(unitId, count = 10, rng = Math.random) {
  const unit = unitById(unitId);
  if (!unit) throw new Error(`unknown unit: ${unitId}`);
  if (!unit.available) throw new Error(`unit not available: ${unitId}`);

  if (unit.subject === "math") {
    return Array.from({ length: count }, () => {
      const q = isUpperSkill(unit.skill)
        ? generateUpper(unit.skill, rng)
        : generateQuestion(unit.skill, rng);
      const out = {
        unitId,
        kind: q.choices ? "choice" : "number",
        text: q.text,
        answer: q.answer,
        explanation: q.explanation,
      };
      if (q.choices) out.choices = q.choices;
      if (q.decimal) out.decimal = true;
      return out;
    });
  }

  // 理科・社会：問題集から、なるべく同じ問題が重ならないように
  if (unit.items) {
    const order = shuffle(
      rng,
      unit.items.map((_, i) => i),
    );
    return Array.from({ length: count }, (_, i) => {
      const idx = order[i % order.length];
      const it = unit.items[idx];
      return {
        unitId,
        kind: "choice",
        form: "quiz",
        target: `${unitId}#${idx}`,
        text: it.text,
        choices: shuffle(rng, [it.answer, ...it.wrong]),
        answer: it.answer,
        explanation: it.explanation,
      };
    });
  }

  const pool = KANJI_BY_GRADE[unit.grade];
  const inUnit = new Set(unit.kanji);
  const targets = pool.filter((k) => inUnit.has(k.kanji));
  const half = Math.ceil(count / 2);
  return Array.from({ length: count }, (_, i) => ({
    unitId,
    ...makeKanjiQuestionFrom(targets, pool, i < half ? "read" : "write", rng),
  }));
}

// 関門：その学年・教科の遊べる単元から、なるべくばらけるように混ぜる
export function buildGateSession(
  grade,
  subject,
  count = 10,
  rng = Math.random,
) {
  const units = shuffle(
    rng,
    unitsOf(grade, subject).filter((u) => u.available),
  );
  if (!units.length) throw new Error(`no units: ${grade} ${subject}`);
  return Array.from(
    { length: count },
    (_, i) => buildUnitSession(units[i % units.length].id, 1, rng)[0],
  );
}

// まちがい直し用の1問。算数は同じ単元の別の問題、漢字は同じ字（選択肢の並びだけ変える）。
export function retryQuestion(q, rng = Math.random) {
  if (q.target) return { ...q, choices: shuffle(rng, q.choices), retry: true };
  return { ...buildUnitSession(q.unitId, 1, rng)[0], retry: true };
}
