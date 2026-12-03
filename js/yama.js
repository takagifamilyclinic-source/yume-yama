// 「ゆめのやま」と「つぎの いっぽ」の表示データを作る（純粋）。
// 合否や「届いた・届かない」の判定は作らない。
import { UNITS } from "./units.js";
import { badgeOf, nextGoldDate } from "./badge.js";
import { positionBand, kenteiFlag, KENTEI } from "./measures.js";
import { uniCategoryById, jobById } from "../data/goals.js";

export const TOP_ONE_IN = 1000; // 1000人に1人で頂上

// 何人に1人か → 山の高さ（0〜1）
export function heightOf(oneIn) {
  if (!(oneIn > 1)) return 0;
  const h = Math.log10(oneIn) / Math.log10(TOP_ONE_IN);
  return Math.min(1, Math.max(0, h));
}

// つぎの いっぽ：金にいちばん近い単元と、苦手な単元を1つずつ。
// どちらも無いときのために、まだ手を付けていない最初の単元（fresh）も返す。
export function nextSteps(profile, todayStr, units = UNITS) {
  const maxGrade = profile.grade + 1;
  const cands = units.filter((u) => u.available && u.grade <= maxGrade);
  let ready = null;
  let silver = null;
  let bronze = null;
  let weak = null;
  let fresh = null;
  for (const u of cands) {
    const rec = profile.units[u.id];
    const b = badgeOf(rec).badge;
    if (b === "silver") {
      silver ??= u.id;
      const d = nextGoldDate(rec);
      if (d && d <= todayStr) ready ??= u.id;
    } else if (b === "bronze") bronze ??= u.id;
    else if (b === "weak") weak ??= u.id;
    else if ((b === "none" || b === "tried") && u.grade >= profile.grade)
      fresh ??= u.id;
  }
  return { nearGold: ready ?? silver ?? bronze, weak, fresh };
}

export function yamaView(profile, todayStr) {
  const cat = uniCategoryById(profile.goal?.uniCategory);
  const goal = cat
    ? {
        id: cat.id,
        name: cat.name,
        kana: cat.kana,
        oneIn: cat.oneIn,
        height: heightOf(cat.oneIn),
      }
    : null;

  // 位置は一番新しい模試から。同じ日なら後から入れたもの。
  let latest = null;
  for (const m of profile.measures ?? [])
    if (m.kind === "moshi" && (!latest || m.date >= latest.date)) latest = m;
  let position = null;
  const band = latest ? positionBand(latest) : null;
  if (band)
    position = {
      loOneIn: band.loOneIn,
      hiOneIn: band.hiOneIn,
      loHeight: heightOf(band.loOneIn),
      hiHeight: heightOf(band.hiOneIn),
      testName: latest.name,
      date: latest.date,
    };

  // 検定の旗：種類ごとに一番新しい「合格」
  const flags = [];
  for (const type of Object.keys(KENTEI)) {
    let best = null;
    for (const m of profile.measures ?? [])
      if (m.kind === "kentei" && m.type === type && m.passed === true)
        if (!best || m.date >= best.date) best = m;
    const flag = best ? kenteiFlag(best, profile.grade) : null;
    if (flag) flags.push({ type, kyu: best.kyu, flag });
  }

  const job = jobById(profile.goal?.jobId);
  return {
    show: profile.showYama === true,
    goal,
    position,
    flags,
    waypoints: {
      highSchool: profile.goal?.highSchool ?? "",
      job: job ? job.kid : (profile.goal?.jobName ?? ""),
      jobKana: job ? job.kana : (profile.goal?.jobName ?? ""),
    },
    next: nextSteps(profile, todayStr),
  };
}
