// おうちの人のページの「1週間のまとめ」（純粋）。
// 材料は js/state.js の log（日ごとの記録）と notes（まちがいノート）。
import { addDays } from "./badge.js";
import { dueNotes } from "./notebook.js";
import { unitById, SIDE_FROM_GRADE, KANJI_BY_GRADE, GRADES } from "./units.js";
import { buildNoteSession } from "./session.js";

export const WEEK = 7;
export const SUBJECT_NAME = { math: "算数", kanji: "漢字", rika: "理科", shakai: "社会" };
const SUBS = Object.keys(SUBJECT_NAME);
export const pct = (ok, n) => (n ? Math.round((ok / n) * 100) : null);

// 秒 → 「1時間5分」。1分に ならないときは「1分未満」
export function timeText(sec) {
  if (sec < 60) return sec > 0 ? "1分未満" : "0分";
  const m = Math.round(sec / 60);
  if (m < 60) return `${m}分`;
  return `${Math.floor(m / 60)}時間${m % 60 ? `${m % 60}分` : ""}`;
}

// sec … 勉強した 時間（問題を といた 時間＋漢字を 書く練習）。write … そのうち 書く練習、chars … 練習で 書けた のべの 字数
function sum(rows) {
  const out = { days: 0, sec: 0, write: 0, chars: 0, n: 0, ok: 0, s: {} };
  for (const r of rows) {
    const [write, chars] = r.w ?? [0, 0];
    if (!Object.keys(r.s).length && !write) continue;
    out.days += 1;
    out.sec += r.sec + write;
    out.write += write;
    out.chars += chars;
    for (const [k, [n, ok]] of Object.entries(r.s)) {
      const x = (out.s[k] ??= [0, 0]);
      x[0] += n;
      x[1] += ok;
      out.n += n;
      out.ok += ok;
    }
  }
  return out;
}

// 日ごとの記録を、きょうまでの 7日間と その前の 7日間に 分けて 数える。
//   since … 記録が 始まった日（無ければ null）。その前の日は「0分」でなく「記録なし」
//   before … 前の7日間。7日分の記録が そろっていないうちは null（くらべると まちがうため）
//   beforeFrom … くらべられるように なる日
export function weekSummary(profile, today) {
  const log = profile.log ?? [];
  const since = log[0]?.d ?? null;
  const from = addDays(today, 1 - WEEK);
  const prevFrom = addDays(from, -WEEK);
  const between = (a, b) => log.filter((r) => r.d >= a && r.d <= b);
  const days = Array.from({ length: WEEK }, (_, i) => {
    const d = addDays(from, i);
    return { d, ...sum(between(d, d)), known: since !== null && d >= since };
  });
  const now = sum(between(from, today));
  const seen = new Set(log.flatMap((r) => Object.keys(r.s)));
  return {
    from,
    to: today,
    since,
    days,
    now,
    before: since !== null && since <= prevFrom ? sum(between(prevFrom, addDays(from, -1))) : null,
    beforeFrom: since === null ? null : addDays(since, WEEK * 2 - 1),
    subjects: SUBS.filter((k) => ["math", "kanji"].includes(k) || profile.grade >= SIDE_FROM_GRADE || seen.has(k)),
  };
}

// いちばん上の 1文（大人向け）。教科の よしあしは、10問 以上 といた教科だけで 言う
const ENOUGH = 10;
export function weekWords(w) {
  if (w.since === null) return "まだ記録がありません。問題を解くと、ここに1週間のまとめが出ます。";
  const write = w.now.write ? `漢字を書く練習は${timeText(w.now.write)}${w.now.chars ? `（のべ${w.now.chars}字）` : ""}です。` : "";
  if (!w.now.n) return write ? `この7日間で${w.now.days}日、勉強しました。${write}問題を解いた記録はありません。` : "この7日間は、問題を解いた記録がありません。";
  const out = [`この7日間で${w.now.days}日、${w.now.n}問を解きました。正解率は${pct(w.now.ok, w.now.n)}%です。`];
  const rows = Object.entries(w.now.s)
    .filter(([, [n]]) => n >= ENOUGH)
    .map(([k, [n, ok]]) => [SUBJECT_NAME[k], pct(ok, n)])
    .sort((a, b) => a[1] - b[1]);
  if (rows.length >= 2) {
    const [name, low] = rows[0];
    if (low >= 85) out.push("どの教科も85%以上です。");
    else if (rows.at(-1)[1] - low >= 10) out.push(`${name}が${low}%で、いちばん低くなっています。`);
  }
  return out.join("") + write;
}

// いま つまずいている所：まちがいノートに 残っている問題を、単元ごとに まとめる
//   what … 漢字は「待（読み）」、算数は 問題の例、理科・社会は 問題の文
const KIND = { read: "読み", write: "書き", yubi: "手で書く" };
export function stuckUnits(profile, today, max = 5) {
  const by = new Map();
  for (const n of profile.notes ?? []) {
    if (!unitById(n.u)) continue;
    if (!by.has(n.u)) by.set(n.u, []);
    by.get(n.u).push(n);
  }
  let seed = 7;
  const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rows = [...by].map(([id, ns]) => {
    const unit = unitById(id);
    let what;
    if (unit.subject === "kanji")
      what = ns.map(({ k }) => {
        const [kind, c] = k.split(":");
        return `${c}（${KIND[kind] ?? KIND.read}）`;
      });
    else
      what = buildNoteSession(ns.slice(0, 2), rng)
        // 図を 見て 答える問題は、文だけ では 分からないので 出さない
        .filter((q) => !q.fig && !q.cfig)
        .map((q) => q.text.replace(/\s+/g, " "));
    return { unit, n: ns.length, what: [...new Set(what)], math: unit.subject === "math" };
  });
  return {
    rows: rows.sort((a, b) => b.n - a.n || a.unit.grade - b.unit.grade).slice(0, max),
    all: (profile.notes ?? []).length,
    due: dueNotes(profile.notes, today).length,
    graduated: profile.graduated ?? 0,
  };
}

// 手で 書けた 漢字（かん字ずかんの 花まる）を 学年ごとに 数える
export function writtenKanji(profile) {
  return GRADES.map((grade) => {
    const list = KANJI_BY_GRADE[grade];
    return { grade, n: list.filter((k) => profile.kaki?.[k.kanji]).length, all: list.length };
  }).filter((r) => r.n > 0);
}

// 目もり：0 から、きりの よい数で 4本 まで
export function minuteTicks(maxMin) {
  const step = [1, 2, 5, 10, 15, 20, 30, 60, 120, 240].find((s) => maxMin / s <= 3) ?? 480;
  const top = Math.max(1, Math.ceil(maxMin / step));
  return Array.from({ length: top + 1 }, (_, i) => i * step);
}
