// 1単元ぶんの問題を作る（純粋）。
import { unitById, unitsOf, KANJI_BY_GRADE } from "./units.js";
import { shuffle } from "./quiz-util.js";
import { makeSet, makeOne, makeFrom } from "./math-bank.js";
import { makeKanjiQuestion, kanjiPlan, kanjiKinds } from "./kanji-bun.js";

// 算数の1問を 画面に わたす形に する。k は まちがいノートの しるし（型の名前）
const stepText = (s) => (typeof s === "string" ? s : s.text);
const mathQ = (unitId, skill, q) => ({
  unitId,
  skill,
  ...q,
  k: q.pat,
  explanation: q.steps.map(stepText).join("。"),
});

// 理科・社会の1問。
//   絵を えらぶ問題（pics）は、絵を まぜて ア〜エの ふだを つける。えらんだ絵の 名前は、ざんねんの ときに 教える
//   図の中の ア・イ・ウを 答える問題は、その じゅんに ならべる
const KANA = ["ア", "イ", "ウ", "エ"];
function quizQ(unit, idx, rng) {
  const it = unit.items[idx];
  const all = [it.answer, ...it.wrong];
  const q = {
    unitId: unit.id,
    kind: "choice",
    form: "quiz",
    target: `${unit.id}#${idx}`,
    k: `#${idx}`,
    text: it.text,
    explanation: it.explanation,
  };
  if (it.fig) q.fig = it.fig;
  if (it.pics) {
    const order = shuffle(rng, all.map((_, i) => i));
    q.choices = KANA.slice();
    q.cfig = order.map((i) => it.pics[i]);
    q.answer = KANA[order.indexOf(0)];
    q.why = Object.fromEntries(order.map((i, at) => [KANA[at], `${KANA[at]}は 「${all[i]}」。`]));
  } else {
    const abc = all.filter((c) => KANA.includes(c)).sort();
    q.choices = abc.length > 1 ? [...abc, ...all.filter((c) => !abc.includes(c))] : shuffle(rng, all);
    q.answer = it.answer;
  }
  const show = it.show ?? it.pics?.[0] ?? it.fig;
  if (show) q.steps = [{ text: it.explanation, fig: show }];
  return q;
}

// 出す じゅん。図の問題が ある単元は、10問の うち 4問は 図の問題に する
const PIC_SHARE = 0.4;
function quizOrder(items, count, rng) {
  const idx = shuffle(rng, items.map((_, i) => i));
  const pics = idx.filter((i) => items[i].fig || items[i].pics);
  const first = pics.slice(0, Math.round(count * PIC_SHARE));
  const rest = idx.filter((i) => !first.includes(i));
  return shuffle(rng, [...first, ...rest.slice(0, Math.max(0, count - first.length))]);
}

// 漢字の1問（kind は read・write・yubi。write は おくりがなを きく形に なることも ある）
function kanjiQ(unit, kanji, kind, rng) {
  return { unitId: unit.id, ...makeKanjiQuestion(kanji, kind, rng), k: `${kind}:${kanji}` };
}

// yubi: false … 漢字で、自分で 書く問題を 出さない
export function buildUnitSession(unitId, count = 10, rng = Math.random, { yubi = true } = {}) {
  const unit = unitById(unitId);
  if (!unit) throw new Error(`unknown unit: ${unitId}`);
  if (!unit.available) throw new Error(`unit not available: ${unitId}`);

  if (unit.subject === "math")
    return (
      count === 1 ? [makeOne(unit.skill, rng)] : makeSet(unit.skill, count, rng)
    ).map((q) => mathQ(unitId, unit.skill, q));

  // 理科・社会：問題集から、なるべく同じ問題が重ならないように
  if (unit.items) {
    const order = quizOrder(unit.items, count, rng);
    return Array.from({ length: count }, (_, i) =>
      quizQ(unit, order[i % order.length], rng),
    );
  }

  // 漢字：単元の字を 1回ずつ。読む・えらぶ・自分で 書くを まぜて 出す
  return kanjiPlan([...unit.kanji], count, rng, { yubi }).map((x) => kanjiQ(unit, x.kanji, x.kind, rng));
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
  if (subject === "kanji")
    return kanjiKinds(count, rng).map((kind, i) => {
      const u = units[i % units.length];
      return kanjiQ(u, u.kanji[Math.floor(rng() * u.kanji.length)], kind, rng);
    });
  return Array.from(
    { length: count },
    (_, i) => buildUnitSession(units[i % units.length].id, 1, rng)[0],
  );
}

// まちがいノートの分。notes = [{u, k}]。算数は 同じ型で 数の ちがう問題、ほかは 同じ問題
export function buildNoteSession(notes, rng = Math.random) {
  return notes.map(({ u, k }) => {
    const unit = unitById(u);
    if (unit.subject === "math") return mathQ(u, unit.skill, makeFrom(unit.skill, k, rng));
    if (unit.items) {
      const idx = Number(k.slice(1));
      return quizQ(unit, unit.items[idx] ? idx : 0, rng);
    }
    const [kind, kanji] = k.split(":");
    return KANJI_BY_GRADE[unit.grade].some((x) => x.kanji === kanji)
      ? kanjiQ(unit, kanji, ["write", "yubi"].includes(kind) ? kind : "read", rng)
      : buildUnitSession(u, 1, rng)[0];
  });
}

// まちがい直し用の1問。算数は同じ型で数のちがう問題、漢字・理科・社会は同じ問題（選択肢や絵の並びだけ変える）。
export function retryQuestion(q, rng = Math.random) {
  if (q.form === "quiz") return { ...quizQ(unitById(q.unitId), Number(q.k.slice(1)), rng), retry: true };
  if (q.target) return { ...q, choices: shuffle(rng, q.choices), retry: true };
  return { ...mathQ(q.unitId, q.skill, makeFrom(q.skill, q.pat, rng)), retry: true };
}
