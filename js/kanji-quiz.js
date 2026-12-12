// 漢字の出題（純粋）。まなびクエストの kanji-quiz.js を元に、
// 「問う字は targets から、まちがいの選択肢は pool（同じ学年の全字）から」に直したもの。
// 送りがなのある字は「悪い・わるい」の形で出し、選択肢の送りがなもそろえる。
import { pick, sampleUnique, shuffle } from "./quiz-util.js";
import { OKURI, ALSO } from "../data/kanji/okuri.js";

// 字 → 画面に出す形と読み。送りがなが無い字は tail が空
export function kanjiWord(k) {
  const entry = OKURI[k.kanji];
  if (!entry) return { word: k.kanji, yomi: k.yomi[0], tail: "" };
  const [stem, tail] = entry.split("-");
  return { word: k.kanji + tail, yomi: stem + tail, tail };
}

const OKURI_WORDS = Object.keys(OKURI).map((kanji) => ({
  kanji,
  ...kanjiWord({ kanji }),
}));

// 送りがなのある字の、まちがいの選択肢になることば。
// 送りがなの同じものを 同じ学年→ほかの学年 の順に、足りなければ 最後の1字が同じもので埋める
function okuriDummies(target, w, pool, key, rng) {
  const inPool = new Set(pool.map((k) => k.kanji));
  const ok = OKURI_WORDS.filter(
    (o) =>
      o.kanji !== target.kanji &&
      o.yomi !== w.yomi &&
      ALSO[target.kanji] !== o.yomi &&
      ALSO[o.kanji] !== w.yomi,
  );
  const same = ok.filter((o) => o.tail === w.tail);
  const tiers = [
    same.filter((o) => inPool.has(o.kanji)),
    same,
    ok.filter((o) => o.tail.at(-1) === w.tail.at(-1)),
    ok,
  ];
  const out = [];
  for (const tier of tiers) {
    if (out.length >= 3) break;
    out.push(
      ...sampleUnique(
        rng,
        tier.map((o) => o[key]),
        3 - out.length,
        new Set(out),
      ),
    );
  }
  return out;
}

// kind: "read"（漢字→よみ） | "write"（よみ→漢字）
export function makeKanjiQuestionFrom(targets, pool, kind, rng = Math.random) {
  if (!targets?.length) throw new Error("targets が空");
  if (kind !== "read" && kind !== "write")
    throw new Error(`unknown kind: ${kind}`);
  const target = pick(rng, targets);
  const w = kanjiWord(target);
  // 送りがなの無い字には、送りがなの無い字だけをまぜる（「わる」のような切れた読みを出さない）
  const plain = pool.filter(
    (k) => k.kanji !== target.kanji && !OKURI[k.kanji],
  );
  const note = target.meaning === w.yomi ? "" : `(${target.meaning})`;

  if (kind === "read") {
    const answer = w.yomi;
    const dummies = w.tail
      ? okuriDummies(target, w, pool, "yomi", rng)
      : sampleUnique(
          rng,
          plain.map((k) => k.yomi[0]),
          3,
          new Set([answer, ...target.yomi]),
        );
    return {
      kind: "choice",
      form: "read",
      target: target.kanji,
      text: `「${w.word}」の よみは どれ?`,
      choices: shuffle(rng, [answer, ...dummies]),
      answer,
      explanation: w.tail
        ? `${w.word} = ${w.yomi}${note}`
        : `${target.kanji} = ${target.meaning}`,
    };
  }

  const answer = w.word;
  const dummies = w.tail
    ? okuriDummies(target, w, pool, "word", rng)
    : sampleUnique(
        rng,
        plain.filter((k) => !k.yomi.includes(w.yomi)).map((k) => k.kanji),
        3,
        new Set([answer]),
      );
  return {
    kind: "choice",
    form: "write",
    target: target.kanji,
    text: `「${w.yomi}」の かんじは どれ?`,
    choices: shuffle(rng, [answer, ...dummies]),
    answer,
    explanation: `${w.yomi} = ${w.word}${note}`,
  };
}
