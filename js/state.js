// 保存・読み込み・移行・書き出し・取り込み（storage を引数で受ける。画面に依存しない）
import { unitById, KANJI_BY_GRADE } from "./units.js";
import { emptyRecord, evidenceDates } from "./badge.js";
import { levelOf } from "./level.js";
import { applyNotes, MAX_NOTES, NOTE_GAPS } from "./notebook.js";
import { enemyById, foesFromRecord, MAX_FOE } from "./enemies.js";
import {
  pickQuests,
  streakAfter,
  companionView,
  MAX_SHARDS,
  MAX_TICKETS,
  QUEST_SIZES,
  QUEST_LAYOUTS,
  MORE_REWARDS,
} from "./daily.js";

export const STORAGE_KEY = "yume-yama-v1";
export const BROKEN_KEY = STORAGE_KEY + "-broken";
export const SCHEMA = 2;
export const APP_ID = "yume-yama";
export const MAX_TRIES = 60;
export const MAX_GRADE = 6;

function defaultProfile(id, name, grade, showYama) {
  return {
    id,
    name,
    grade,
    showYama,
    goal: { highSchool: "", uniCategory: null, jobId: null, jobName: "" },
    costume: null,
    units: {},
    measures: [],
    placementDone: [],
    levelFloor: 0,
    // ここから下は schema 2（続けたくなる仕組み）。実力の表示には使わない。
    daily: emptyDaily(),
    streak: { count: 0, best: 0, last: null, tickets: 0 },
    shards: 0,
    companion: null,
    gates: {},
    // 学年をたしかめた年度（4月はじまり）。4月を過ぎたら、おうちの人にたずねる
    gradeYear: null,
    // まちがいノート（js/notebook.js）と、日ごとの勉強の記録（1週間のまとめ用）
    notes: [],
    graduated: 0,
    log: [],
    // やっつけた てき（てきの ずかん）。{ "enemy-g1-math": 回数 }
    foes: {},
    // 見ないで 書けた 漢字（かん字ずかん）。{ "校": 回数 }
    kaki: {},
  };
}

function emptyDaily(mainSubject = null) {
  return {
    date: null,
    quests: [],
    mainSubject,
    chest: false,
    back: false,
    more: 0,
    free: [],
  };
}

export function defaultState() {
  return {
    schema: SCHEMA,
    pin: null,
    profiles: [
      defaultProfile("p1", "3ねんせい", 3, true),
      defaultProfile("p2", "1ねんせい", 1, false),
    ],
  };
}

// 端末のローカル日付 "YYYY-MM-DD"
export function localDateStr(date = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

export const MAX_LEVEL_FLOOR = 200;

const clone = (x) => JSON.parse(JSON.stringify(x));

// 実在する日付の "YYYY-MM-DD" か
export function isRealDate(s) {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d, 12));
  return (
    t.getUTCFullYear() === y &&
    t.getUTCMonth() === m - 1 &&
    t.getUTCDate() === d
  );
}

const isInt = (x) => Number.isInteger(x);

const SUBJECT_IDS = ["math", "kanji"];
const GATE_KEY = /^(math|kanji|rika|shakai)-[1-6]$/;
const COMPANION_ID = /^n[1-8]$/;
const nat = (x, max) =>
  Number.isFinite(x) ? Math.min(max, Math.max(0, Math.floor(x))) : 0;

// schema 2 で足した項目を、保存されていた中身から安全な形で取り出す
function gameFields(rp) {
  const shards = nat(rp.shards, MAX_SHARDS);
  const st = isObj(rp.streak) ? rp.streak : {};
  const last = isRealDate(st.last) ? st.last : null;
  const count = last ? nat(st.count, 100000) : 0;
  const streak = {
    count,
    best: Math.max(count, nat(st.best, 100000)),
    last,
    tickets: nat(st.tickets, MAX_TICKETS),
  };
  const gates = {};
  if (isObj(rp.gates))
    for (const [k, d] of Object.entries(rp.gates))
      if (GATE_KEY.test(k) && isRealDate(d)) gates[k] = d;

  const rd = isObj(rp.daily) ? rp.daily : {};
  const mainSubject = SUBJECT_IDS.includes(rd.mainSubject)
    ? rd.mainSubject
    : null;
  let daily = emptyDaily(mainSubject);
  const qs = Array.isArray(rd.quests) ? rd.quests : [];
  const okQuests =
    QUEST_LAYOUTS.some(
      (slots) =>
        slots.length === qs.length && slots.every((s, i) => qs[i]?.slot === s),
    ) &&
    qs.every(
      (q) =>
        isObj(q) &&
        unitById(q.unitId)?.available &&
        q.n === QUEST_SIZES[q.slot],
    );
  if (isRealDate(rd.date) && mainSubject && okQuests)
    daily = {
      date: rd.date,
      quests: qs.map((q) => ({
        slot: q.slot,
        unitId: q.unitId,
        n: q.n,
        done: q.done === true,
        ...(nat(q.half, 9) ? { half: nat(q.half, 9) } : {}),
      })),
      mainSubject,
      chest: rd.chest === true,
      back: rd.back === true,
      more: rd.chest === true ? nat(rd.more, 1000) : 0,
      ...(nat(rd.moreHalf, 9) ? { moreHalf: nat(rd.moreHalf, 9) } : {}),
      free: Array.isArray(rd.free)
        ? [...new Set(rd.free.filter((k) => typeof k === "string" && okFreeKey(k)))]
        : [],
    };
  const companion =
    typeof rp.companion === "string" &&
    COMPANION_ID.test(rp.companion) &&
    Number(rp.companion.slice(1)) <= companionView(shards).owned
      ? rp.companion
      : null;
  const gradeYear =
    Number.isInteger(rp.gradeYear) &&
    rp.gradeYear >= 2000 &&
    rp.gradeYear <= 2200
      ? rp.gradeYear
      : null;
  return {
    daily,
    streak,
    shards,
    companion,
    gates,
    gradeYear,
    notes: storedNotes(rp.notes),
    graduated: nat(rp.graduated, 100000),
    log: storedLog(rp.log),
  };
}

// まちがいノート：形の おかしい行・もう無い単元の行は 捨てる
function storedNotes(rows) {
  if (!Array.isArray(rows)) return [];
  return rows
    .filter(
      (n) =>
        isObj(n) &&
        unitById(n.u)?.available &&
        typeof n.k === "string" &&
        n.k.length > 0 &&
        n.k.length <= 24 &&
        isRealDate(n.due) &&
        isInt(n.st) &&
        n.st >= 0 &&
        n.st < NOTE_GAPS.length,
    )
    .map(({ u, k, due, st }) => ({ u, k, due, st }))
    .slice(-MAX_NOTES);
}

// てきの ずかん。まだ 項目が 無い（前の版の）記録なら、単元と 関門の 記録から 数える
function storedFoes(row, units, gates) {
  if (!isObj(row)) return foesFromRecord(units, gates);
  const out = {};
  for (const [id, n] of Object.entries(row)) if (enemyById(id) && nat(n, MAX_FOE)) out[id] = nat(n, MAX_FOE);
  return out;
}

// かん字ずかん。習う 1026字だけを うけとる
export const MAX_KAKI = 99;
const ALL_KANJI = new Set(Object.values(KANJI_BY_GRADE).flatMap((list) => list.map((k) => k.kanji)));
function storedKaki(row) {
  const out = {};
  if (isObj(row)) for (const [k, n] of Object.entries(row)) if (ALL_KANJI.has(k) && nat(n, MAX_KAKI)) out[k] = nat(n, MAX_KAKI);
  return out;
}

// 日ごとの記録 { d: 日付, s: {教科: [といた数, せいかい数]}, sec: といていた 秒 }
export const LOG_DAYS = 62;
const LOG_SUBJECTS = ["math", "kanji", "rika", "shakai"];
function storedLog(rows) {
  if (!Array.isArray(rows)) return [];
  const out = [];
  for (const r of rows) {
    if (!isObj(r) || !isRealDate(r.d) || !isObj(r.s)) continue;
    if (out.some((x) => x.d === r.d)) continue;
    const s = {};
    for (const k of LOG_SUBJECTS) {
      const v = r.s[k];
      if (Array.isArray(v) && isInt(v[0]) && isInt(v[1]) && v[0] > 0 && v[1] >= 0 && v[1] <= v[0])
        s[k] = [v[0], v[1]];
    }
    const w = Array.isArray(r.w) && isInt(r.w[0]) && isInt(r.w[1]) && r.w[0] > 0 && r.w[1] >= 0 ? { w: [nat(r.w[0], 86400), nat(r.w[1], 9999)] } : {};
    out.push({ d: r.d, s, sec: nat(r.sec, 86400), ...w });
  }
  return out.sort((a, b) => (a.d < b.d ? -1 : 1)).slice(-LOG_DAYS);
}

// 1回といた分を、まちがいノートと 日ごとの記録に 入れる。
//   results = [{unitId, k, ok}]（まちがい直しは 入れない）、isNote = ノートの問題を やった回
//   sec … 問題を といて いた 秒、write … 漢字を 書く れんしゅうの 秒、chars … れんしゅうで 見ないで 書けた 字の 数
export function recordStudy(state, profileId, results, todayStr, { sec = 0, write = 0, chars = 0, isNote = false } = {}) {
  if (!isRealDate(todayStr)) throw new Error("日付が不正");
  return withProfile(state, profileId, (p) => {
    const r = applyNotes(p.notes, results, todayStr, isNote);
    p.notes = r.notes;
    p.graduated = (p.graduated ?? 0) + r.graduated;
    let day = (p.log ??= []).find((x) => x.d === todayStr);
    if (!day) p.log.push((day = { d: todayStr, s: {}, sec: 0 }));
    for (const x of results) {
      const sub = unitById(x.unitId)?.subject;
      if (!sub) continue;
      const row = (day.s[sub] ??= [0, 0]);
      row[0] += 1;
      if (x.ok) row[1] += 1;
    }
    day.sec = nat(day.sec + sec, 86400);
    if (write > 0) day.w = [nat((day.w?.[0] ?? 0) + write, 86400), nat((day.w?.[1] ?? 0) + chars, 9999)];
    p.log = p.log.sort((a, b) => (a.d < b.d ? -1 : 1)).slice(-LOG_DAYS);
  });
}

// その日の最初にクエストを決める。同じ日・時計がもどった日は何も変えない。
export function rollDaily(state, profileId, todayStr) {
  if (!isRealDate(todayStr)) throw new Error("日付が不正");
  const cur = state.profiles.find((p) => p.id === profileId);
  if (!cur) throw new Error(`unknown profile: ${profileId}`);
  // 日付がちがえば作り直す（時計が先に進んでから直されたときも、止まらないように）
  if (cur.daily.date === todayStr) return state;
  return withProfile(state, profileId, (p) => {
    p.gradeYear ??= schoolYear(todayStr);
    const r = pickQuests(p, todayStr);
    p.daily = {
      date: todayStr,
      quests: r.quests,
      mainSubject: r.mainSubject,
      chest: false,
      back: r.steppedBack,
      more: 0,
      free: [],
    };
  });
}

// クエスト以外の勉強（地図・バッジずかん・関門・はじめのチェック・4回め からの つづき）で、
// クレーンのコインになるか。"ok"＝なる／"same"＝きょう もう数えた／"low"＝まだ やっつけていない（数えない）。
// key＝単元の id か "gate:math-3" か "check:math-2"。同じ key は1日1回（かんたんな単元のくりかえしで ためないため）、
// やっつけるまでは数えない（何度でも やりなおせる）。はじめのチェックは たたかいでないので、半分で よい。
const okFreeKey = (k) =>
  k === "note" ||
  !!unitById(k) ||
  /^(gate|check):(math|kanji|rika|shakai)-[1-6]$/.test(k);
// 「やっつけた」になる割合。けっかの画面（play.js）も これを使う
export const WIN_RATE = 0.7;
export const GATE_RATE = 0.9;
const CHECK_RATE = 0.5;
// まちがいノートは にがてな問題ばかり なので、半分で よい
const freeRate = (key) =>
  key.startsWith("gate:")
    ? GATE_RATE
    : key.startsWith("check:") || key === "note"
      ? CHECK_RATE
      : WIN_RATE;
export function freeStudyResult(profile, key, correct, total, todayStr) {
  if (!(total > 0) || correct / total < freeRate(key)) return "low";
  const d = profile.daily;
  return d.date === todayStr && (d.free ?? []).includes(key) ? "same" : "ok";
}
export function recordFreeStudy(state, profileId, key, correct, total, todayStr) {
  if (!okFreeKey(key)) throw new Error(`しるしが不正: ${key}`);
  // 日付をまたいで終えた回は、その日の分にする
  const s = rollDaily(state, profileId, todayStr);
  const cur = s.profiles.find((p) => p.id === profileId);
  if (freeStudyResult(cur, key, correct, total, todayStr) !== "ok") return s;
  return withProfile(s, profileId, (p) => {
    p.daily.free = [...(p.daily.free ?? []), key];
  });
}

// クエスト・つづき を「1回終えた」と数えるか。score＝{ won: やっつけた, half: 半分以上せいかい }。
// やっつけたら数える。にげられた回は数えない（とちゅうで あきらめて でたらめに おしても クリアにならない）。
// にがてな単元で止まらないよう、半分以上の回が HALF_CLEAR 回たまったら、にげられても数える。
export const HALF_CLEAR = 2;
const clears = (score, halfBefore) =>
  !score || score.won || (score.half && (halfBefore ?? 0) + 1 >= HALF_CLEAR);

// 宝箱のあとの「つづき」を1回終えた。1日 MORE_REWARDS 回までかけら1こ。
// 宝箱が開く前・日付がちがう日の記録は数えない。
export function completeMore(state, profileId, todayStr, score = null) {
  const cur = state.profiles.find((p) => p.id === profileId);
  if (!cur) throw new Error(`unknown profile: ${profileId}`);
  if (!isRealDate(todayStr)) throw new Error("日付が不正");
  if (!cur.daily.chest || cur.daily.date !== todayStr) return state;
  if (!clears(score, cur.daily.moreHalf)) {
    if (!score.half) return state;
    return withProfile(state, profileId, (p) => {
      p.daily.moreHalf = (p.daily.moreHalf ?? 0) + 1;
    });
  }
  return withProfile(state, profileId, (p) => {
    delete p.daily.moreHalf;
    p.daily.more = (p.daily.more ?? 0) + 1;
    if (p.daily.more <= MORE_REWARDS)
      p.shards = Math.min(MAX_SHARDS, p.shards + 1);
  });
}

// クエストを1つ終えた。全部そろった最初の1回だけ、宝箱（かけら1こ）。
export function completeQuest(
  state,
  profileId,
  slot,
  todayStr,
  score = null,
) {
  const cur = state.profiles.find((p) => p.id === profileId);
  if (!cur) throw new Error(`unknown profile: ${profileId}`);
  if (!isRealDate(todayStr)) throw new Error("日付が不正");
  // 日付をまたいで終えた回も数える（れんぞくは、終えた日につく）
  const quest = cur.daily.quests.find((q) => q.slot === slot);
  if (!quest) return state;
  if (!quest.done && !clears(score, quest.half)) {
    if (!score.half) return state;
    return withProfile(state, profileId, (p) => {
      const q = p.daily.quests.find((x) => x.slot === slot);
      q.half = (q.half ?? 0) + 1;
    });
  }
  return withProfile(state, profileId, (p) => {
    p.daily.quests.find((q) => q.slot === slot).done = true;
    p.streak = streakAfter(p.streak, todayStr);
    if (!p.daily.chest && p.daily.quests.every((q) => q.done)) {
      p.daily.chest = true;
      p.shards = Math.min(MAX_SHARDS, p.shards + 1);
    }
  });
}

// てきを やっつけた（ずかんに のる）
export function beatFoe(state, profileId, foeId) {
  if (!enemyById(foeId)) throw new Error(`てきが不正: ${foeId}`);
  return withProfile(state, profileId, (p) => {
    p.foes = { ...p.foes, [foeId]: Math.min(MAX_FOE, (p.foes?.[foeId] ?? 0) + 1) };
  });
}

// 見ないで 書けた 漢字（かん字ずかんに のる）
export function writeKanji(state, profileId, kanjis) {
  return withProfile(state, profileId, (p) => {
    p.kaki = { ...p.kaki };
    for (const k of kanjis) if (ALL_KANJI.has(k)) p.kaki[k] = Math.min(MAX_KAKI, (p.kaki[k] ?? 0) + 1);
  });
}

// 関門の旗（地図の上のしるし。バッジやレベルには関係しない）
export function setGate(state, profileId, key, todayStr) {
  if (!GATE_KEY.test(key)) throw new Error(`関門が不正: ${key}`);
  if (!isRealDate(todayStr)) throw new Error("日付が不正");
  return withProfile(state, profileId, (p) => {
    p.gates[key] ??= todayStr;
  });
}

// 保存されていた「外の結果」の形を確かめる（おかしいものは読み込まない）
function validStoredMeasure(m) {
  if (!isObj(m) || typeof m.id !== "string" || !isRealDate(m.date))
    return false;
  if (m.kind === "moshi") {
    if (typeof m.name !== "string" || !m.name) return false;
    const hasDev = m.dev !== undefined;
    const hasRank = m.rank !== undefined || m.n !== undefined;
    if (!hasDev && !hasRank) return false;
    if (hasDev && !(Number.isFinite(m.dev) && m.dev >= 20 && m.dev <= 80))
      return false;
    if (
      hasRank &&
      !(isInt(m.rank) && isInt(m.n) && m.rank >= 1 && m.rank <= m.n)
    )
      return false;
    return true;
  }
  if (m.kind === "kentei")
    return (
      (m.type === "kanken" || m.type === "suken") &&
      isInt(m.kyu) &&
      m.kyu >= 1 &&
      m.kyu <= 11 &&
      typeof m.passed === "boolean"
    );
  if (m.kind === "school")
    return (
      !!unitById(m.unitId) &&
      Number.isFinite(m.score) &&
      Number.isFinite(m.max) &&
      m.max >= 1 &&
      m.score >= 0 &&
      m.score <= m.max
    );
  return false;
}
const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);

// 読み込んだ中身を今の形にそろえる。形がおかしければ null。
export function migrate(raw) {
  if (!isObj(raw) || typeof raw.schema !== "number") return null;
  if (raw.schema > SCHEMA || raw.schema < 1) return null;
  // 1→2：足した項目（daily など）は、無ければ下で空の値が入る。既存の記録はそのまま。
  if (!Array.isArray(raw.profiles) || raw.profiles.length === 0) return null;
  const base = defaultState();
  const out = {
    schema: SCHEMA,
    pin:
      typeof raw.pin === "string" && /^\d{4}$/.test(raw.pin) ? raw.pin : null,
    profiles: [],
  };
  for (const rp of raw.profiles) {
    if (!isObj(rp) || typeof rp.id !== "string") return null;
    const d =
      base.profiles.find((p) => p.id === rp.id) ??
      defaultProfile(rp.id, "なまえ", 1, false);
    const units = {};
    if (isObj(rp.units))
      for (const [id, r] of Object.entries(rp.units)) {
        if (!isObj(r)) continue;
        units[id] = {
          tries: Array.isArray(r.tries)
            ? r.tries.filter(
                (t) =>
                  isObj(t) &&
                  isRealDate(t.d) &&
                  isInt(t.c) &&
                  isInt(t.n) &&
                  t.n > 0 &&
                  t.c >= 0 &&
                  t.c <= t.n,
              )
            : [],
          ext: Array.isArray(r.ext)
            ? r.ext.filter(
                (e) =>
                  isObj(e) &&
                  isRealDate(e.d) &&
                  ["ok", "shaky", "ng"].includes(e.level),
              )
            : [],
          mastered: r.mastered === true,
        };
      }
    const game = gameFields(rp);
    out.profiles.push({
      id: rp.id,
      name: typeof rp.name === "string" && rp.name ? rp.name : d.name,
      grade:
        Number.isInteger(rp.grade) && rp.grade >= 1 && rp.grade <= MAX_GRADE
          ? rp.grade
          : d.grade,
      showYama: typeof rp.showYama === "boolean" ? rp.showYama : d.showYama,
      goal: {
        highSchool:
          typeof rp.goal?.highSchool === "string" ? rp.goal.highSchool : "",
        uniCategory:
          typeof rp.goal?.uniCategory === "string" ? rp.goal.uniCategory : null,
        jobId: typeof rp.goal?.jobId === "string" ? rp.goal.jobId : null,
        jobName: typeof rp.goal?.jobName === "string" ? rp.goal.jobName : "",
      },
      costume: typeof rp.costume === "string" ? rp.costume : null,
      units,
      measures: Array.isArray(rp.measures)
        ? rp.measures.filter(validStoredMeasure)
        : [],
      placementDone: Array.isArray(rp.placementDone)
        ? rp.placementDone.filter((x) => typeof x === "string")
        : [],
      levelFloor: Number.isFinite(rp.levelFloor)
        ? Math.min(MAX_LEVEL_FLOOR, Math.max(0, Math.floor(rp.levelFloor)))
        : 0,
      ...game,
      foes: storedFoes(rp.foes, units, game.gates),
      kaki: storedKaki(rp.kaki),
    });
  }
  return out;
}

export function load(storage) {
  let text = null;
  try {
    text = storage.getItem(STORAGE_KEY);
  } catch {
    return defaultState();
  }
  if (text === null || text === undefined) return defaultState();
  let state = null;
  try {
    state = migrate(JSON.parse(text));
  } catch {
    state = null;
  }
  if (state) return state;
  // 壊れている（または新しすぎる）中身は消さずに退避する
  try {
    storage.setItem(BROKEN_KEY, text);
  } catch {
    /* 退避できなくても起動は続ける */
  }
  return defaultState();
}

export function save(storage, state) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
// 記録の 持ちぬし。ほかの 画面（もう1つの タブ・「もどる」で 生きかえった 前の ページ）が 書いた 記録を、
// つかう 前に かならず 読みなおす。古い 中身から 作った 記録で 上書きすると、そのあとの 勉強が 消えるため
export function keeper(storage) {
  const read = () => {
    try {
      return storage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  };
  let state = load(storage);
  let seen = read();
  return {
    get() {
      const text = read();
      if (typeof text === "string" && text !== seen) {
        seen = text;
        try {
          state = migrate(JSON.parse(text)) ?? state;
        } catch {
          /* こわれた 中身には 合わせない。いまの 記録を つかう */
        }
      }
      return state;
    },
    // 保存できたら true。できなくても、この 画面の 中では つづけられる
    set(next) {
      state = next;
      const ok = save(storage, state);
      if (ok) seen = read();
      return ok;
    },
    // 保存しないで、この 画面の 中だけ 入れかえる
    restart(next) {
      state = next;
      seen = read();
    },
  };
}

function withProfile(state, profileId, fn) {
  const next = clone(state);
  const p = next.profiles.find((x) => x.id === profileId);
  if (!p) throw new Error(`unknown profile: ${profileId}`);
  fn(p);
  return next;
}

function recordOf(p, unitId) {
  if (!unitById(unitId)) throw new Error(`unknown unit: ${unitId}`);
  p.units[unitId] ??= emptyRecord();
  return p.units[unitId];
}

const isDateStr = isRealDate;

// 新しい順に MAX_TRIES 件まで残す。銀と金の根拠になった日の記録は捨てない。
function trimTries(rec) {
  if (rec.tries.length <= MAX_TRIES) return;
  const keepDays = evidenceDates(rec);
  const kept = [];
  const seenEvidence = new Set();
  let budget = MAX_TRIES;
  for (let i = rec.tries.length - 1; i >= 0; i--) {
    const t = rec.tries[i];
    const isEvidence =
      keepDays.has(t.d) &&
      t.n > 0 &&
      t.c / t.n >= 0.9 &&
      !seenEvidence.has(t.d);
    if (isEvidence) {
      seenEvidence.add(t.d);
      kept.push(t);
      budget--;
    } else if (budget > keepDays.size - seenEvidence.size) {
      kept.push(t);
      budget--;
    }
  }
  rec.tries = kept.reverse();
}

function raiseFloor(p) {
  p.levelFloor = Math.max(p.levelFloor, levelOf(p.units, p.levelFloor).level);
}

export function recordTry(state, profileId, unitId, correct, total, dateStr) {
  if (!Number.isInteger(total) || total <= 0) throw new Error("total が不正");
  if (!Number.isInteger(correct) || correct < 0 || correct > total)
    throw new Error("correct が不正");
  if (!isDateStr(dateStr)) throw new Error("日付が不正");
  return withProfile(state, profileId, (p) => {
    const rec = recordOf(p, unitId);
    // 端末の時計がもどっていても、記録の日付は前へもどさない
    // （古い日付が後から入ると、銀の日が前にずれて待たずに金になるため）
    let d = dateStr;
    for (const t of rec.tries) if (t.d > d) d = t.d;
    rec.tries.push({ d, c: correct, n: total });
    trimTries(rec);
    raiseFloor(p);
  });
}

// mid は、この結果の元になった「親が入れた結果」の id（消すときに使う）
export function addExt(state, profileId, unitId, level, dateStr, mid = null) {
  if (!["ok", "shaky", "ng"].includes(level)) throw new Error("level が不正");
  if (!isDateStr(dateStr)) throw new Error("日付が不正");
  return withProfile(state, profileId, (p) => {
    const e = { d: dateStr, level };
    if (mid) e.mid = mid;
    recordOf(p, unitId).ext.push(e);
    raiseFloor(p);
  });
}

export function setMastered(state, profileId, unitIds, value) {
  return withProfile(state, profileId, (p) => {
    for (const id of unitIds) recordOf(p, id).mastered = value === true;
    if (value === true) raiseFloor(p);
    // 取り消したときはレベルも下がるように、下限を今の実力に合わせ直す
    else p.levelFloor = levelOf(p.units, 0).raw;
  });
}

export function setPin(state, pin) {
  if (typeof pin !== "string" || !/^\d{4}$/.test(pin))
    throw new Error("暗証番号は4桁の数字");
  return { ...clone(state), pin };
}

const PATCHABLE = new Set(["name", "showYama", "goal", "costume", "companion"]);

export function updateProfile(state, profileId, patch) {
  for (const k of Object.keys(patch))
    if (!PATCHABLE.has(k)) throw new Error(`変更できない項目: ${k}`);
  return withProfile(state, profileId, (p) => {
    if ("name" in patch) {
      const name = String(patch.name).trim().slice(0, 12);
      if (!name) throw new Error("名前が空");
      p.name = name;
    }
    if ("showYama" in patch) p.showYama = patch.showYama === true;
    if ("costume" in patch)
      p.costume = typeof patch.costume === "string" ? patch.costume : null;
    if ("companion" in patch) {
      const c = patch.companion;
      const ok =
        typeof c === "string" &&
        COMPANION_ID.test(c) &&
        Number(c.slice(1)) <= companionView(p.shards).owned;
      p.companion = ok ? c : null;
    }
    if ("goal" in patch) {
      const g = patch.goal ?? {};
      p.goal = {
        highSchool:
          typeof g.highSchool === "string"
            ? g.highSchool.trim().slice(0, 30)
            : p.goal.highSchool,
        uniCategory:
          g.uniCategory === null || typeof g.uniCategory === "string"
            ? g.uniCategory
            : p.goal.uniCategory,
        jobId:
          g.jobId === null || typeof g.jobId === "string"
            ? g.jobId
            : p.goal.jobId,
        jobName:
          typeof g.jobName === "string"
            ? g.jobName.trim().slice(0, 20)
            : p.goal.jobName,
      };
    }
  });
}

// 年度（4月はじまり）
export function schoolYear(dateStr) {
  const [y, m] = dateStr.split("-").map(Number);
  return m >= 4 ? y : y - 1;
}

// 4月を過ぎて、まだ学年をたしかめていない
export function gradeDue(profile, todayStr) {
  return (
    profile.gradeYear != null &&
    profile.grade < MAX_GRADE &&
    schoolYear(todayStr) > profile.gradeYear
  );
}

// 年度の印がまだ無ければ、今の年度を入れる
export function noteGradeYear(state, profileId, todayStr) {
  const cur = state.profiles.find((p) => p.id === profileId);
  if (!cur || cur.gradeYear != null || !isRealDate(todayStr)) return state;
  return withProfile(state, profileId, (p) => {
    p.gradeYear = schoolYear(todayStr);
  });
}

export function gradeUp(state, profileId, todayStr) {
  return withProfile(state, profileId, (p) => {
    if (p.grade < MAX_GRADE) p.grade += 1;
    if (isRealDate(todayStr)) p.gradeYear = schoolYear(todayStr);
  });
}

// 押しまちがいを戻す。記録は何も変えない。
export function gradeDown(state, profileId) {
  return withProfile(state, profileId, (p) => {
    if (p.grade > 1) p.grade -= 1;
  });
}

// 「今のまま」と答えた：この年度はもうたずねない
export function keepGrade(state, profileId, todayStr) {
  if (!isRealDate(todayStr)) throw new Error("日付が不正");
  return withProfile(state, profileId, (p) => {
    p.gradeYear = schoolYear(todayStr);
  });
}

export function exportText(state, now = new Date()) {
  const s = clone(state);
  s.pin = s.pin ? "****" : null;
  return JSON.stringify({
    app: APP_ID,
    schema: SCHEMA,
    exportedAt: now.toISOString(),
    state: s,
  });
}

// 取り込み。断るときは今のデータを変えない。暗証番号は今のものを保つ。
export function importText(state, text) {
  let obj;
  try {
    obj = JSON.parse(text);
  } catch {
    return { ok: false, reason: "parse" };
  }
  if (!isObj(obj) || obj.app !== APP_ID) return { ok: false, reason: "app" };
  if (typeof obj.schema !== "number") return { ok: false, reason: "shape" };
  if (obj.schema > SCHEMA) return { ok: false, reason: "newer" };
  const src = isObj(obj.state) ? { ...obj.state, pin: null } : null;
  const next = src ? migrate(src) : null;
  if (!next) return { ok: false, reason: "shape" };
  next.pin = state.pin;
  return { ok: true, state: next };
}
