// 親が入れる結果（模試・検定・学校のテスト）の検査と換算。純粋。
import { levelOf } from "./level.js";
import { unitById } from "./units.js";
import { addExt } from "./state.js";

export const DEV_MIN = 20;
export const DEV_MAX = 80;
export const DEV_BAND = 2.5;
export const RANK_BAND = 1.5;
export const SCHOOL_OK = 0.9;
export const SCHOOL_SHAKY = 0.6;

export const KENTEI = {
  kanken: { name: "漢検", minKyu: 1, maxKyu: 10 },
  suken: { name: "算数検定", minKyu: 1, maxKyu: 11 },
};

const isDateStr = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);

function isRealDate(s) {
  if (!isDateStr(s)) return false;
  const [y, m, d] = s.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d));
  return (
    t.getUTCFullYear() === y &&
    t.getUTCMonth() === m - 1 &&
    t.getUTCDate() === d
  );
}

// 空欄は undefined、数字として読めなければ NaN
function num(v) {
  if (v === undefined || v === null || String(v).trim() === "")
    return undefined;
  return Number(v);
}

// 入力を検査する。input の数値は文字列でもよい。todayStr は "YYYY-MM-DD"。
export function validateMeasure(input, todayStr) {
  const errors = [];
  const err = (field, message) => errors.push({ field, message });
  const date = input?.date;
  if (!isRealDate(date)) err("date", "日付を入れてください");
  else if (date > todayStr) err("date", "今日より先の日付は入れられません");

  let measure = null;
  if (input?.kind === "moshi") {
    const name = String(input.name ?? "")
      .trim()
      .slice(0, 30);
    if (!name) err("name", "テストの名前を入れてください");
    const dev = num(input.dev);
    const rank = num(input.rank);
    const n = num(input.n);
    if (dev === undefined && rank === undefined && n === undefined)
      err("dev", "偏差値か、順位と受験者数を入れてください");
    if (dev !== undefined && !(dev >= DEV_MIN && dev <= DEV_MAX))
      err("dev", `偏差値は${DEV_MIN}〜${DEV_MAX}で入れてください`);
    if (rank !== undefined || n !== undefined) {
      if (!Number.isInteger(n) || n < 1)
        err("n", "受験者数を1以上の整数で入れてください");
      if (!Number.isInteger(rank) || rank < 1)
        err("rank", "順位を1以上の整数で入れてください");
      else if (Number.isInteger(n) && rank > n)
        err("rank", "順位が受験者数より大きくなっています");
    }
    measure = { kind: "moshi", name, date };
    if (dev !== undefined) measure.dev = dev;
    if (rank !== undefined) Object.assign(measure, { rank, n });
  } else if (input?.kind === "kentei") {
    const def = KENTEI[input.type];
    const kyu = num(input.kyu);
    if (!def) err("type", "検定を選んでください");
    else if (!Number.isInteger(kyu) || kyu < def.minKyu || kyu > def.maxKyu)
      err("kyu", `級は${def.minKyu}〜${def.maxKyu}で入れてください`);
    if (typeof input.passed !== "boolean")
      err("passed", "合格・不合格を選んでください");
    measure = {
      kind: "kentei",
      type: input.type,
      kyu,
      passed: input.passed,
      date,
    };
  } else if (input?.kind === "school") {
    const unit = unitById(input.unitId);
    if (!unit) err("unitId", "単元を選んでください");
    const score = num(input.score);
    const max = num(input.max);
    if (!(max >= 1)) err("max", "満点を1以上で入れてください");
    if (!(score >= 0)) err("score", "得点を0以上で入れてください");
    else if (max >= 1 && score > max)
      err("score", "得点が満点より大きくなっています");
    measure = { kind: "school", unitId: input.unitId, score, max, date };
  } else {
    err("kind", "結果の種類を選んでください");
  }
  return errors.length ? { ok: false, errors } : { ok: true, measure };
}

export function schoolLevel(score, max) {
  const r = score / max;
  return r >= SCHOOL_OK ? "ok" : r >= SCHOOL_SHAKY ? "shaky" : "ng";
}

// 検査済みの結果を足す。学校のテストは単元の記録（ext）にも入れる。
export function addMeasure(state, profileId, measure) {
  const p = state.profiles.find((x) => x.id === profileId);
  if (!p) throw new Error(`unknown profile: ${profileId}`);
  const used = p.measures.map((m) => Number(String(m.id).slice(1)) || 0);
  const id = `m${Math.max(0, ...used) + 1}`;
  let next = state;
  if (measure.kind === "school")
    next = addExt(
      next,
      profileId,
      measure.unitId,
      schoolLevel(measure.score, measure.max),
      measure.date,
      id,
    );
  next = JSON.parse(JSON.stringify(next));
  next.profiles
    .find((x) => x.id === profileId)
    .measures.push({ ...measure, id });
  return next;
}

export function removeMeasure(state, profileId, measureId) {
  const next = JSON.parse(JSON.stringify(state));
  const p = next.profiles.find((x) => x.id === profileId);
  if (!p) throw new Error(`unknown profile: ${profileId}`);
  p.measures = p.measures.filter((m) => m.id !== measureId);
  for (const rec of Object.values(p.units))
    rec.ext = rec.ext.filter((e) => e.mid !== measureId);
  // まちがえて入れた結果で上がったレベルが残らないよう、下限を今の実力に合わせ直す
  p.levelFloor = levelOf(p.units, 0).raw;
  return next;
}

// 標準正規分布の累積分布（誤差関数の近似 Abramowitz–Stegun 7.1.26）
export function normalCdf(z) {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const poly =
    t *
    (0.254829592 +
      t *
        (-0.284496736 +
          t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  const erf = 1 - poly * Math.exp(-x * x);
  return z >= 0 ? 0.5 * (1 + erf) : 0.5 * (1 - erf);
}

const topShare = (dev) => 1 - normalCdf((dev - 50) / 10);

// 模試の結果 → 「そのテストを受けた子の中で、何人に1人か」の幅。模試以外は null。
export function positionBand(measure) {
  if (measure?.kind !== "moshi") return null;
  if (Number.isFinite(measure.dev)) {
    return {
      loOneIn: 1 / topShare(measure.dev - DEV_BAND),
      hiOneIn: 1 / topShare(measure.dev + DEV_BAND),
    };
  }
  if (Number.isFinite(measure.rank) && Number.isFinite(measure.n)) {
    const p = measure.rank / measure.n;
    return {
      loOneIn: 1 / Math.min(1, p * RANK_BAND),
      hiOneIn: 1 / (p / RANK_BAND),
    };
  }
  return null;
}

// 級 → 何年生相当か（小学生の範囲。それより上の級は 7 以上を返す）
export function kenteiGrade(type, kyu) {
  if (type === "kanken") return kyu >= 5 ? 11 - kyu : 7 + (4 - kyu);
  if (type === "suken") return kyu >= 6 ? 12 - kyu : 7 + (5 - kyu);
  return null;
}

// 合格した検定が、今の学年より先（saki）か学年どおり（doori）か。それ以外は null。
export function kenteiFlag(measure, grade) {
  if (measure?.kind !== "kentei" || measure.passed !== true) return null;
  const eq = kenteiGrade(measure.type, measure.kyu);
  if (eq === null) return null;
  return eq > grade ? "saki" : eq === grade ? "doori" : null;
}
