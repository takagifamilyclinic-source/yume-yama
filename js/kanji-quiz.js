// 漢字の出題（純粋）。まなびクエストの kanji-quiz.js を元に、
// 「問う字は targets から、まちがいの選択肢は pool（同じ学年の全字）から」に直したもの。
import { pick, sampleUnique, shuffle } from "./quiz-util.js";

// kind: "read"（漢字→よみ） | "write"（よみ→漢字）
export function makeKanjiQuestionFrom(targets, pool, kind, rng = Math.random) {
  if (!targets?.length) throw new Error("targets が空");
  if (kind !== "read" && kind !== "write")
    throw new Error(`unknown kind: ${kind}`);
  const target = pick(rng, targets);

  if (kind === "read") {
    const answer = target.yomi[0];
    const otherYomi = [];
    for (const k of pool)
      if (k.kanji !== target.kanji) otherYomi.push(...k.yomi);
    const dummies = sampleUnique(
      rng,
      otherYomi,
      3,
      new Set([answer, ...target.yomi]),
    );
    return {
      kind: "choice",
      form: "read",
      target: target.kanji,
      text: `「${target.kanji}」の よみは どれ?`,
      choices: shuffle(rng, [answer, ...dummies]),
      answer,
      explanation: `${target.kanji} = ${target.meaning}`,
    };
  }

  const answer = target.kanji;
  const shown = target.yomi[0];
  const others = pool
    .filter((k) => k.kanji !== target.kanji && !k.yomi.includes(shown))
    .map((k) => k.kanji);
  const dummies = sampleUnique(rng, others, 3, new Set([answer]));
  return {
    kind: "choice",
    form: "write",
    target: target.kanji,
    text: `「${shown}」の かんじは どれ?`,
    choices: shuffle(rng, [answer, ...dummies]),
    answer,
    explanation: `${shown} = ${target.kanji}(${target.meaning})`,
  };
}
