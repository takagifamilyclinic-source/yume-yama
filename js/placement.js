// はじめのチェック：下の学年の単元を、短い確認テストでまとめて「しゅうとく ずみ」にする。
import { unitsOf, SUBJECTS } from "./units.js";
import { buildUnitSession } from "./session.js";
import { setMastered } from "./state.js";

export const PASS_RATE = 0.9;
const key = (grade, subject) => `${grade}-${subject}`;

// プロフィールの学年より下で、まだ済んでいない学年×教科
export function placementTargets(profile) {
  const out = [];
  for (let grade = 1; grade < profile.grade; grade++)
    for (const subject of SUBJECTS) {
      const has = unitsOf(grade, subject).some((u) => u.available);
      if (has && !profile.placementDone.includes(key(grade, subject)))
        out.push({ grade, subject });
    }
  return out;
}

// 解ける単元が10以下なら各2問、11以上なら各1問
export function buildPlacement(grade, subject, rng = Math.random) {
  const units = unitsOf(grade, subject).filter((u) => u.available);
  const per = units.length <= 10 ? 2 : 1;
  return units.flatMap((u) => buildUnitSession(u.id, per, rng, { yubi: false }));
}

// results: {unitId, ok}[]（1問につき1件）
export function applyPlacement(state, profileId, grade, subject, results) {
  const units = unitsOf(grade, subject).filter((u) => u.available);
  const ids = new Set(units.map((u) => u.id));
  const mine = results.filter((r) => ids.has(r.unitId));
  const total = mine.length;
  const correct = mine.filter((r) => r.ok).length;
  let masteredIds;
  if (total > 0 && correct / total >= PASS_RATE) {
    masteredIds = units.map((u) => u.id);
  } else {
    masteredIds = units
      .map((u) => u.id)
      .filter((id) => {
        const rs = mine.filter((r) => r.unitId === id);
        // 1問だけでは当てずっぽうと見分けられないので、2問以上の全問正解だけ
        return rs.length >= 2 && rs.every((r) => r.ok);
      });
  }
  let next = masteredIds.length
    ? setMastered(state, profileId, masteredIds, true)
    : JSON.parse(JSON.stringify(state));
  const p = next.profiles.find((x) => x.id === profileId);
  if (!p) throw new Error(`unknown profile: ${profileId}`);
  if (!p.placementDone.includes(key(grade, subject)))
    p.placementDone.push(key(grade, subject));
  return { state: next, total, correct, mastered: masteredIds.length };
}

// やり直せるようにする（しゅうとく ずみ は消さない）
export function resetPlacement(state, profileId, grade, subject) {
  const next = JSON.parse(JSON.stringify(state));
  const p = next.profiles.find((x) => x.id === profileId);
  if (!p) throw new Error(`unknown profile: ${profileId}`);
  p.placementDone = p.placementDone.filter((k) => k !== key(grade, subject));
  return next;
}
