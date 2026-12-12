// きょうのクエスト・れんぞく日数・なかま（純粋）。
// バッジとレベルの計算には何も足さない。ここで決めるのは「今日なにを出すか」だけ。
import { UNITS, SIDE_FROM_GRADE } from "./units.js";
import { badgeOf, nextGoldDate, addDays } from "./badge.js";

export const QUEST_SIZES = {
  warm: 5,
  main: 10,
  extra: 5,
  rika: 5,
  shakai: 5,
  plus: 5,
};
// 1日のクエストの並び。3年からは理科・社会が毎日入り（30問）、
// 授業のない1・2年は「もうひとつ」で算数・漢字を足す（25問）。
// 先頭の3つだけの形は v0.7.2 までの記録（その日のとちゅうで版が上がっても消さないため）
export const QUEST_LAYOUTS = [
  ["warm", "main", "extra"],
  ["warm", "main", "extra", "rika", "shakai"],
  ["warm", "main", "extra", "plus"],
];
export const STEP_BACK_RATE = 0.5;
// もどった先でこの割合を取れたら、次は元の単元
export const STEP_RETURN_RATE = 0.8;
export const TICKET_EVERY = 7;
export const MAX_TICKETS = 2;
export const COMPANION_COSTS = [3, 5, 7, 10, 14, 18, 23, 28];
export const MAX_SHARDS = COMPANION_COSTS.reduce((a, b) => a + b, 0);

// ほんばんは算数と漢字の1日おき。理科・社会（SIDE）は 3年から毎日5問ずつと、つづき で出す。
const SUBJECTS = ["math", "kanji"];
const SIDE = ["rika", "shakai"];
const other = (s) => (s === "math" ? "kanji" : "math");
const hasSide = (profile, cands, s) =>
  profile.grade >= SIDE_FROM_GRADE && cands.some((u) => u.subject === s);

// "YYYY-MM-DD" → 通し日数
export function dayNumber(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
}

const rate = (t) => t.c / t.n;
const fullTries = (rec) => (rec?.tries ?? []).filter((t) => t.n >= 10);

// 2回つづけて5割未満の単元か
function struggling(rec) {
  const ts = fullTries(rec);
  if (ts.length < 2) return false;
  return ts.slice(-2).every((t) => rate(t) < STEP_BACK_RATE);
}

// つまずいている単元について、今日出す単元を決める。
// もどった先で8割を取るまでは1つ前の単元、取れたら元の単元。つまずいていなければ null。
function stepBackTarget(profile, unit, units) {
  const rec = profile.units[unit.id];
  if (!struggling(rec)) return null;
  let prev = null;
  for (const u of units)
    if (u.subject === unit.subject && u.available && u.order < unit.order)
      if (!prev || u.order > prev.order) prev = u;
  if (!prev) return null;
  const lastDay = fullTries(rec).at(-1).d;
  const cleared = fullTries(profile.units[prev.id]).some(
    (t) => t.d > lastDay && rate(t) >= STEP_RETURN_RATE,
  );
  return cleared
    ? { unit, steppedBack: false }
    : { unit: prev, steppedBack: true };
}

function mainFor(profile, subject, cands) {
  const mine = cands.filter((u) => u.subject === subject);
  const badge = (u) => badgeOf(profile.units[u.id]).badge;
  for (const u of mine) {
    const b = badge(u);
    if (b !== "weak" && b !== "bronze") continue;
    const back = stepBackTarget(profile, u, cands);
    if (back) return back;
  }
  const first = (test) => mine.find(test);
  const u =
    first((x) => badge(x) === "bronze") ??
    first((x) => badge(x) === "weak") ??
    first(
      (x) => ["none", "tried"].includes(badge(x)) && x.grade >= profile.grade,
    );
  return u ? { unit: u, steppedBack: false } : null;
}

// 得意な単元（銀以上・しゅうとくずみ）から、日によって違うものを1つ
function strongUnit(profile, cands, subject, day, exclude) {
  const list = cands.filter(
    (u) =>
      (!subject || u.subject === subject) &&
      !exclude.has(u.id) &&
      ["silver", "gold", "mastered"].includes(
        badgeOf(profile.units[u.id]).badge,
      ),
  );
  return list.length ? list[day % list.length] : null;
}

// 理科・社会：いまの学年の単元を1日1つずつ順に回す（5・6年はまだ問題がないので、ある中でいちばん上の学年）。
// 5問の回はバッジの記録にならないため、バッジで選ぶと毎日同じ単元になってしまう。
function sideUnit(profile, cands, subject, day) {
  const mine = cands.filter(
    (u) => u.subject === subject && u.grade <= profile.grade,
  );
  if (!mine.length) return null;
  const top = Math.max(...mine.map((u) => u.grade));
  const list = mine.filter((u) => u.grade === top);
  return list[day % list.length];
}

export function pickQuests(profile, todayStr, units = UNITS) {
  const maxGrade = profile.grade + 1;
  const cands = units.filter((u) => u.available && u.grade <= maxGrade);
  const day = dayNumber(todayStr);
  const prevSubject = profile.daily?.mainSubject ?? null;
  const pref = prevSubject ? other(prevSubject) : SUBJECTS[0];

  // ほんばん
  let main = null;
  const ready = cands.find((u) => {
    const d = nextGoldDate(profile.units[u.id]);
    return d && d <= todayStr;
  });
  if (ready) main = { unit: ready, steppedBack: false };
  main ??=
    mainFor(profile, pref, cands) ?? mainFor(profile, other(pref), cands);
  if (!main) {
    // 進める単元が無い（全部 金・待っている銀だけ）：今の学年から日がわりで
    const pool = cands.filter((u) => u.subject === pref);
    const list = pool.length ? pool : cands;
    main = { unit: list[day % list.length], steppedBack: false };
  }
  const mainSubject = main.unit.subject;
  const used = new Set([main.unit.id]);

  const fallback = (subject) =>
    mainFor(
      profile,
      subject,
      cands.filter((u) => !used.has(u.id)),
    )?.unit ??
    cands.find((u) => u.subject === subject && !used.has(u.id)) ??
    main.unit;

  // じゅんび
  const warm =
    strongUnit(profile, cands, null, day, used) ?? fallback(mainSubject);
  used.add(warm.id);

  // おまけ：反対の教科（算数の日は漢字、漢字の日は算数）
  const ex = other(mainSubject);
  const extra = strongUnit(profile, cands, ex, day, used) ?? fallback(ex);
  used.add(extra.id);

  const q = (slot, unit) => ({
    slot,
    unitId: unit.id,
    n: QUEST_SIZES[slot],
    done: false,
  });
  const quests = [q("warm", warm), q("main", main.unit), q("extra", extra)];
  const sides = SIDE.map((s) =>
    hasSide(profile, cands, s) ? sideUnit(profile, cands, s, day) : null,
  );
  if (sides.every(Boolean))
    SIDE.forEach((s, i) => quests.push(q(s, sides[i])));
  else {
    // もうひとつ：算数と漢字を日がわりで
    const sub = SUBJECTS[day % 2];
    quests.push(
      q("plus", strongUnit(profile, cands, sub, day, used) ?? fallback(sub)),
    );
  }
  return {
    quests,
    mainSubject,
    steppedBack: main.steppedBack,
  };
}

// 宝箱のあとの「つづき」。何回でもできる。かけらは1日 MORE_REWARDS 回まで。
export const MORE_SIZE = 10;
export const MORE_REWARDS = 3;

// つづきで出す単元。round=今日なん回目か（0から）。本番の教科から1回ごとに入れかえ、
// にがて → まだの単元（今の学年から先）→ どう → 得意 の順で、前へ進む単元を選ぶ。
export function pickMore(profile, todayStr, round = 0, units = UNITS) {
  const cands = units.filter(
    (u) => u.available && u.grade <= profile.grade + 1,
  );
  if (!cands.length) return null;
  const day = dayNumber(todayStr);
  const start = profile.daily?.mainSubject ?? SUBJECTS[0];
  // 本番の教科 → 反対の教科 → 理科 → 社会 の じゅんに 1回ずつ
  const cycle = [
    start,
    other(start),
    ...SIDE.filter((s) => hasSide(profile, cands, s)),
  ];
  const subject = cycle[round % cycle.length];
  const badge = (u) => badgeOf(profile.units[u.id]).badge;
  const pick = (sub) => {
    const mine = cands.filter((u) => u.subject === sub);
    const u =
      mine.find((x) => badge(x) === "weak") ??
      mine.find(
        (x) => ["none", "tried"].includes(badge(x)) && x.grade >= profile.grade,
      ) ??
      mine.find((x) => badge(x) === "bronze") ??
      strongUnit(profile, cands, sub, day + round, new Set());
    if (!u) return null;
    return stepBackTarget(profile, u, cands)?.unit ?? u;
  };
  return (
    pick(subject) ?? pick(other(subject)) ?? cands[(day + round) % cands.length]
  );
}

// クエストを1つ終えた日を数える
export function streakAfter(streak, dayStr) {
  const st = { ...streak };
  if (st.last && dayStr === st.last) return st;
  // 時計がもどった：数はそのままで、最後の日を今日に付け直す
  if (st.last && dayStr < st.last) {
    st.last = dayStr;
    return st;
  }
  const gap = st.last ? dayNumber(dayStr) - dayNumber(st.last) : 1;
  const missed = gap - 1;
  if (!st.last || missed > st.tickets) st.count = 1;
  else {
    st.tickets -= missed;
    st.count += 1;
  }
  if (st.count % TICKET_EVERY === 0)
    st.tickets = Math.min(MAX_TICKETS, st.tickets + 1);
  st.best = Math.max(st.best, st.count);
  st.last = dayStr;
  return st;
}

// 今日の時点で、まだつづいているか
export function streakView(streak, todayStr) {
  if (!streak?.last)
    return { count: 0, tickets: streak?.tickets ?? 0, best: streak?.best ?? 0 };
  const missed = Math.max(0, dayNumber(todayStr) - dayNumber(streak.last) - 1);
  const alive = missed <= streak.tickets;
  return {
    count: alive ? streak.count : 0,
    tickets: alive ? streak.tickets - missed : streak.tickets,
    best: streak.best,
  };
}

// かけらの数 → なかまの数と、次の1ぴきまでの進み
export function companionView(shards) {
  let rest = Math.max(0, Math.floor(shards));
  let owned = 0;
  for (const cost of COMPANION_COSTS) {
    if (rest < cost) return { owned, have: rest, need: cost };
    rest -= cost;
    owned += 1;
  }
  return { owned, have: 0, need: 0 };
}

export { addDays };
