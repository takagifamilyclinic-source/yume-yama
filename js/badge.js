// 挑戦の記録からバッジを導く（純粋）。バッジそのものは保存しない。
//
// UnitRecord = {
//   tries: {d:"YYYY-MM-DD", c:正解数, n:問題数}[],   アプリ内で解いた記録
//   ext:   {d:"YYYY-MM-DD", level:"ok"|"shaky"|"ng"}[], 学校のテストなど外から入った結果
//   mastered: boolean,                                 「しゅうとく ずみ」
// }

export const BRONZE_RATE = 0.7;
export const SILVER_RATE = 0.9;
export const SILVER_DAYS = 2;
export const GOLD_WAIT_DAYS = 7;

export function emptyRecord() {
  return { tries: [], ext: [], mastered: false };
}

// "YYYY-MM-DD" に日数を足す。UTCの正午で計算し、時差や夏時間の影響を受けない。
export function addDays(dateStr, days) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d, 12));
  t.setUTCDate(t.getUTCDate() + days);
  return t.toISOString().slice(0, 10);
}

// from から to まで 何日か（to が 前なら マイナス）
export function dayGap(from, to) {
  const n = (s) => {
    const [y, m, d] = s.split("-").map(Number);
    return Math.round(Date.UTC(y, m - 1, d) / 86400000);
  };
  return n(to) - n(from);
}

const rate = (t) => (t.n > 0 ? t.c / t.n : 0);

// 9割以上を取った日（重複なし・古い順）
export function silverDates(rec) {
  const days = new Set();
  for (const t of rec?.tries ?? []) if (rate(t) >= SILVER_RATE) days.add(t.d);
  return [...days].sort();
}

export function badgeOf(rec) {
  const none = { badge: "none", silverOn: null, goldOn: null };
  if (!rec) return none;
  const tries = rec.tries ?? [];
  const ext = rec.ext ?? [];

  const days = silverDates(rec);
  const silverOn = days.length >= SILVER_DAYS ? days[SILVER_DAYS - 1] : null;
  let goldOn = null;
  if (silverOn) {
    const from = addDays(silverOn, GOLD_WAIT_DAYS);
    goldOn = days.find((d) => d >= from) ?? null;
  }

  if (goldOn) return { badge: "gold", silverOn, goldOn };
  if (rec.mastered) return { badge: "mastered", silverOn, goldOn };
  if (silverOn) return { badge: "silver", silverOn, goldOn };

  const bronze =
    tries.some((t) => rate(t) >= BRONZE_RATE) ||
    ext.some((e) => e.level === "ok");
  if (bronze) return { badge: "bronze", silverOn, goldOn };

  // 外の結果の「最新」は日付が新しいもの。同じ日なら後から入れたもの。
  let latest = null;
  for (const e of ext) if (!latest || e.d >= latest.d) latest = e;
  if (tries.length > 0 || latest?.level === "ng")
    return { badge: "weak", silverOn, goldOn };
  if (ext.length > 0) return { badge: "tried", silverOn, goldOn };
  return none;
}

// 銀のとき、金に挑戦できる最初の日。銀でなければ null。
export function nextGoldDate(rec) {
  const b = badgeOf(rec);
  if (!b.silverOn || b.goldOn) return null;
  return addDays(b.silverOn, GOLD_WAIT_DAYS);
}

// 記録を間引くときに残すべき日（銀と金の根拠）
export function evidenceDates(rec) {
  const b = badgeOf(rec);
  const days = silverDates(rec);
  const keep = new Set(days.slice(0, SILVER_DAYS));
  if (b.goldOn) keep.add(b.goldOn);
  return keep;
}
