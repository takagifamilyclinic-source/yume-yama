// 単元の台帳の入口（算数・漢字・理科・社会）。純粋モジュール。
import { MATH_UNITS } from "../data/units-math.js";
import { RIKA_G3 } from "../data/rika-g3.js";
import { RIKA_G4 } from "../data/rika-g4.js";
import { SHAKAI_G3 } from "../data/shakai-g3.js";
import { SHAKAI_G4 } from "../data/shakai-g4.js";
import { KANJI_G1 } from "../data/kanji/g1.js";
import { KANJI_G2 } from "../data/kanji/g2.js";
import { KANJI_G3 } from "../data/kanji/g3.js";
import { KANJI_G4 } from "../data/kanji/g4.js";
import { KANJI_G5 } from "../data/kanji/g5.js";
import { KANJI_G6 } from "../data/kanji/g6.js";

export const KANJI_BY_GRADE = {
  1: KANJI_G1,
  2: KANJI_G2,
  3: KANJI_G3,
  4: KANJI_G4,
  5: KANJI_G5,
  6: KANJI_G6,
};

export const GRADES = [1, 2, 3, 4, 5, 6];
export const KANJI_UNIT_SIZE = 10;

// 漢字は学年の配列を並び順のまま10字ずつ区切る（教科書の順への並べ替えは後の段）。
function kanjiUnits() {
  const out = [];
  for (const grade of GRADES) {
    const list = KANJI_BY_GRADE[grade];
    for (let i = 0, n = 1; i < list.length; i += KANJI_UNIT_SIZE, n++) {
      out.push({
        id: `kanji-g${grade}-${String(n).padStart(2, "0")}`,
        subject: "kanji",
        grade,
        name: `${grade}年の漢字 ${n}`,
        kana: `${grade}ねんの かんじ ${n}`,
        available: true,
        kanji: list.slice(i, i + KANJI_UNIT_SIZE).map((k) => k.kanji),
        cosCode: null,
      });
    }
  }
  return out;
}

// 理科・社会：手で作った4択の問題集（3・4年）。1問＝[もんだい, こたえ, [ちがう答え3つ], かいせつ, 図（あれば）]
const QUIZ_SETS = [
  ["rika", 3, RIKA_G3],
  ["rika", 4, RIKA_G4],
  ["shakai", 3, SHAKAI_G3],
  ["shakai", 4, SHAKAI_G4],
];

function quizUnits() {
  const out = [];
  for (const [subject, grade, list] of QUIZ_SETS)
    for (const u of list)
      out.push({
        id: `${subject}-g${grade}-${u.key}`,
        subject,
        grade,
        name: u.name,
        kana: u.kana,
        available: true,
        ...(u.added ? { added: true } : {}), // 後から 足した 単元（レベルの 数え方＝js/level.js）
        // 5つ目は 図：{fig} 見て 答える図／{pics:[正しい絵, ちがう絵3つ]} 絵を えらぶ／{show} 答えの あとに 見せる図
        items: u.items.map(([text, answer, wrong, explanation, pic]) => ({
          text,
          answer,
          wrong,
          explanation,
          ...pic,
        })),
        cosCode: null,
      });
  return out;
}

export const UNITS = [...MATH_UNITS, ...kanjiUnits(), ...quizUnits()].map((u, i) => ({
  ...u,
  order: i,
}));

const BY_ID = new Map(UNITS.map((u) => [u.id, u]));

export function unitById(id) {
  return BY_ID.get(id);
}

export function unitsOf(grade, subject) {
  return UNITS.filter((u) => u.grade === grade && u.subject === subject);
}

export const SUBJECTS = ["math", "kanji", "rika", "shakai"];
// レベル・ほんばん・はじめのチェックの中心になる教科（理科・社会は足し算しない）
export const CORE_SUBJECTS = ["math", "kanji"];
// 理科・社会は 3年から（学校と同じ）
export const SIDE_FROM_GRADE = 3;

// その学年の子に見せる教科
export function subjectsFor(grade) {
  return SUBJECTS.filter(
    (s) => CORE_SUBJECTS.includes(s) || grade >= SIDE_FROM_GRADE,
  );
}
