// バッジからレベルと衣装を導く（純粋）。
import { UNITS, CORE_SUBJECTS } from "./units.js";
import { badgeOf } from "./badge.js";

export const POINTS = {
  none: 0,
  tried: 0,
  weak: 0,
  bronze: 0.4,
  silver: 0.7,
  gold: 1,
  mastered: 1,
};
export const LEVEL_PER_GRADE = 10;
export const COSTUME_EVERY = 15;
export const MAX_COSTUMES = 3;

// 学年ごとに「解ける単元の点の平均 × 10」を足す。じゅんびちゅうは分母に入れない。
function rawLevel(records, units) {
  const byGrade = new Map();
  for (const u of units) {
    if (!u.available) continue;
    const g = byGrade.get(u.grade) ?? { sum: 0, n: 0 };
    g.sum += POINTS[badgeOf(records[u.id]).badge];
    g.n += 1;
    byGrade.set(u.grade, g);
  }
  let total = 0;
  for (const g of byGrade.values()) total += (g.sum / g.n) * LEVEL_PER_GRADE;
  // 0.1+0.2 のような誤差で切り捨てがずれないよう、わずかに足してから切り捨てる
  return Math.floor(total + 1e-9);
}

// レベル（と衣装）は算数・漢字だけで決める。理科・社会を足すと、
// 手つかずの単元で平均が下がり、今までのレベルが下がって見えてしまうため。
// 理科・社会の伸びは bySubject（ホームの棒）で見せる。
export function levelOf(unitRecords = {}, floor = 0, units = UNITS) {
  const raw = rawLevel(
    unitRecords,
    units.filter((u) => CORE_SUBJECTS.includes(u.subject)),
  );
  const bySubject = {};
  for (const s of new Set(units.map((u) => u.subject)))
    bySubject[s] = rawLevel(
      unitRecords,
      units.filter((u) => u.subject === s),
    );
  return { level: Math.max(raw, floor), raw, bySubject };
}

export function costumesUnlocked(level) {
  const out = [];
  for (
    let lv = COSTUME_EVERY;
    lv <= level && out.length < MAX_COSTUMES;
    lv += COSTUME_EVERY
  )
    out.push(`c${String(lv).padStart(2, "0")}`);
  return out;
}

export function costumeLevel(id) {
  return Number(id.slice(1));
}
