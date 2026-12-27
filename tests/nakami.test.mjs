// 版1.0 の中身：算数の倉庫・絵・ふりがな・答え合わせ・まちがいノート・日ごとの記録
import { test } from "node:test";
import assert from "node:assert/strict";
import { BANK, SKILLS, makeFrom, makeSet, keyOf } from "../js/math-bank.js";
import { MATH_UNITS } from "../data/units-math.js";
import { figHTML, FIG_TYPES } from "../js/ui/fig.js";
import { rich, withoutTerms, RUBY } from "../js/ui/rich.js";
import { judge, answerText } from "../js/answer.js";
import { applyNotes, dueNotes, nextNoteIn, NOTE_SIZE } from "../js/notebook.js";
import { buildUnitSession, buildNoteSession, retryQuestion } from "../js/session.js";
import { defaultState, recordStudy, migrate, LOG_DAYS, freeStudyResult, recordFreeStudy } from "../js/state.js";
import { KANJI_BY_GRADE, UNITS } from "../js/units.js";
import { addDays, dayGap } from "../js/badge.js";
import { earnedToday } from "../js/crane-link.js";
import { seeded } from "./helpers.mjs";

const EASY = new Set([1, 2, 3].flatMap((g) => KANJI_BY_GRADE[g].map((k) => k.kanji)));
const figsOf = (q) => [q.fig, ...(q.cfig ?? []), ...q.steps.map((s) => s.fig)].filter(Boolean);
const textsOf = (q) => [q.text, String(q.show ?? ""), ...(q.choices ?? []).map(String), ...q.steps.map((s) => (typeof s === "string" ? s : s.text ?? ""))];

function* draws(n = 60) {
  const rng = seeded(20261227);
  for (const skill of SKILLS)
    for (const p of BANK[skill]) for (let i = 0; i < n; i++) yield [skill, p.id, makeFrom(skill, p.id, rng)];
}

test("算数：単元の技と 倉庫の技が ぴったり合う", () => {
  assert.deepEqual([...new Set(MATH_UNITS.map((u) => u.skill))].sort(), [...SKILLS].sort());
});

test("算数：どの問題も 答え・手順が そろっている", () => {
  for (const [skill, pat, q] of draws()) {
    const at = `${skill}/${pat}: ${q.text}`;
    assert.ok(q.text && q.steps.length >= 1, at);
    for (const s of textsOf(q)) assert.ok(!/undefined|NaN|null|\[object/.test(s), `${at} → ${s}`);
    if (q.kind === "choice") {
      assert.equal(new Set(q.choices.map(String)).size, q.choices.length, at);
      assert.equal(q.choices.filter((c) => String(c) === String(q.answer)).length, 1, at);
      if (q.cfig) assert.equal(q.cfig.length, q.choices.length, at);
    } else {
      assert.equal(judge(q, String(q.answer)), "ok", at);
      for (const v of String(q.answer).split(",")) {
        assert.ok(/^\d+(\.\d+)?$/.test(v), `${at} → ${q.answer}`); // 数字キーだけで 打てる
        assert.ok(v.length <= 12, at);
        if (v.includes(".")) assert.ok(q.decimal, `${at} 小数点のキーが無い`);
      }
      if (q.parts) assert.equal(String(q.answer).split(",").length, q.layout === "mixed" ? 3 : q.parts.length, at);
    }
  }
});

test("算数：さいしょの手順に 答えを 書かない（ヒントに使うため）", () => {
  for (const [skill, pat, q] of draws(40)) {
    if (q.steps.length < 2 || q.kind !== "number" || q.parts) continue;
    if (skill === "graph3" && pat === "chigai") continue; // 多い 80・少ない 40 → ちがい 40 は たまたま 同じ数
    const first = typeof q.steps[0] === "string" ? q.steps[0] : q.steps[0].text;
    assert.ok(!new RegExp(`(= |は )${String(q.answer).replace(".", "\\.")}(?![0-9.])[^0-9]{0,4}$`).test(first), `${skill}/${pat}: ${first} → ${q.answer}`);
  }
});

test("算数：1回分は 同じ問題を くり返さない（種類の少ない型を のぞく）・やさしい順", () => {
  for (const skill of SKILLS) {
    const set = makeSet(skill, 10, seeded(7));
    assert.equal(set.length, 10);
    assert.ok(new Set(set.map(keyOf)).size >= 8, skill);
    assert.ok(set.every((q, i) => i === 0 || q.lv >= set[i - 1].lv), skill);
  }
});

test("絵：使う型は 全部 描ける・こわれた数が 無い・名前に 答えを 書かない", () => {
  const used = new Set();
  for (const [skill, pat, q] of draws(30))
    for (const f of figsOf(q)) {
      used.add(f.t);
      const out = figHTML(f);
      assert.ok(out.length > 60, `${skill}/${pat} ${f.t}`);
      assert.ok(!/NaN|undefined|Infinity/.test(out), `${skill}/${pat} ${JSON.stringify(f)}`);
      const box = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(out);
      if (box) assert.ok(box[1] >= 60 && box[1] <= 660 && box[2] >= 30 && box[2] <= 320, `${skill}/${pat} ${f.t} ${box[0]}`);
      const label = /aria-label="([^"]*)"/.exec(out)?.[1] ?? "";
      assert.ok(!/\d/.test(label), `${f.t}: ${label}`);
    }
  for (const t of used) assert.ok(FIG_TYPES.includes(t), t);
});

test("ふりがな：小3までに 習わない漢字は、どの問題の文でも 読みが つく", () => {
  const miss = new Map();
  for (const [skill, , q] of draws(80))
    for (const s of textsOf(q))
      for (const c of withoutTerms(s)) if (/[一-龥]/.test(c) && !EASY.has(c)) miss.set(c, `${skill}: ${s}`);
  assert.deepEqual([...miss], []);
  // 1・2年の算数には 漢字を 使わない
  const rng = seeded(3);
  for (const u of MATH_UNITS.filter((x) => x.grade <= 2))
    for (const p of BANK[u.skill]) for (let i = 0; i < 40; i++) for (const s of textsOf(makeFrom(u.skill, p.id, rng))) assert.ok(!/[一-龥]/.test(s), `${u.id}: ${s}`);
  for (const [w, yomi] of Object.entries(RUBY)) assert.match(yomi, /^[ぁ-んー]+$/, w);
});

test("文の形：分数を たてに積む・記号・タグが まざらない", () => {
  assert.equal(rich("3/4"), '<span class="fr"><span>3</span><span>4</span></span>');
  assert.match(rich("2 4/6 + 1"), /^<span class="mx">2<span class="fr">/);
  assert.equal(rich("5 - 2 = ?"), "5 − 2 = ?");
  assert.equal(rich("<b>"), "&lt;b&gt;");
  assert.equal(rich("時速 60km/時"), "時速 60km/時");
  assert.match(rich("3割"), /<rt>わり<\/rt>/);
  assert.match(rich("割り算"), /<rt>わ<\/rt>/);
});

test("答え合わせ：約分していない分数は まちがいに しない", () => {
  const f = { kind: "number", layout: "frac", answer: "4,3" };
  assert.equal(judge(f, "4,3"), "ok");
  assert.equal(judge(f, "8,6"), "same");
  assert.equal(judge(f, "8,5"), "ng");
  assert.equal(judge(f, "0,0"), "ng");
  assert.equal(judge(f, "4,"), "ng");
  const m = { kind: "number", layout: "mixed", answer: "1,2,1" };
  assert.equal(judge(m, "1,4,2"), "same");
  assert.equal(judge({ kind: "number", answer: 2.5 }, "2.50"), "ok");
  assert.equal(judge({ kind: "number", answer: 25 }, "2.5"), "ng");
  assert.equal(judge({ kind: "choice", answer: "ア" }, "ア"), "ok");
  assert.equal(answerText({ answer: 12, unit: "こ" }), "12こ");
  assert.equal(answerText({ answer: "3,15", show: "3じ 15ふん" }), "3じ 15ふん");
});

const T0 = "2026-12-27";
test("ノート：次の日 → 3日後 → 7日後、3回できたら 卒業", () => {
  const u = "math-g3-time";
  let { notes } = applyNotes([], [{ unitId: u, k: "mae", ok: false }, { unitId: u, k: "ato", ok: true }], T0);
  assert.deepEqual(notes, [{ u, k: "mae", due: addDays(T0, 1), st: 0 }]);
  assert.equal(dueNotes(notes, T0).length, 0);
  assert.equal(nextNoteIn(notes, T0), 1);
  let day = T0;
  for (const gap of [1, 3, 7]) {
    day = addDays(day, gap);
    assert.equal(dueNotes(notes, addDays(day, -1)).length, 0);
    assert.equal(dueNotes(notes, day).length, 1);
    const r = applyNotes(notes, [{ unitId: u, k: "mae", ok: true }], day, true);
    notes = r.notes;
    assert.equal(r.graduated, gap === 7 ? 1 : 0);
  }
  assert.deepEqual(notes, []);
  assert.equal(nextNoteIn([], T0), null);
});

test("ノート：とちゅうで まちがえたら 次の日から・ふつうの回の せいかいでは 進まない", () => {
  const u = "math-g3-time";
  const n = [{ u, k: "mae", due: T0, st: 2 }];
  assert.deepEqual(applyNotes(n, [{ unitId: u, k: "mae", ok: false }], T0, true).notes, [{ u, k: "mae", due: addDays(T0, 1), st: 0 }]);
  assert.deepEqual(applyNotes(n, [{ unitId: u, k: "mae", ok: true }], T0).notes, n);
  assert.equal(dayGap("2026-12-30", "2027-01-02"), 3);
});

test("ノートの問題：どの教科でも 作れる・算数は 同じ型で 出る", () => {
  const notes = [];
  for (const u of UNITS) {
    const qs = buildUnitSession(u.id, 4, seeded(u.order + 1));
    for (const q of qs) assert.ok(typeof q.k === "string" && q.k.length <= 24, `${u.id} ${q.k}`);
    notes.push({ u: u.id, k: qs[0].k, q: qs[0] });
  }
  const again = buildNoteSession(notes, seeded(5));
  assert.equal(again.length, notes.length);
  again.forEach((q, i) => {
    assert.equal(q.unitId, notes[i].u);
    assert.equal(q.k, notes[i].k);
    if (notes[i].q.target) assert.equal(q.target, notes[i].q.target);
  });
  const q = buildUnitSession("math-g3-time", 1, seeded(9))[0];
  assert.equal(retryQuestion(q, seeded(1)).pat, q.pat);
  assert.ok(NOTE_SIZE >= 5);
});

test("記録：ノートと 日ごとの数が 残り、読みこみ直しても 同じ", () => {
  const u = "math-g3-time";
  let s = recordStudy(defaultState(), "p1", [{ unitId: u, k: "mae", ok: false }, { unitId: "kanji-g3-01", k: "read:悪", ok: true }], T0, { sec: 95 });
  s = recordStudy(s, "p1", [{ unitId: u, k: "ato", ok: true }], T0, { sec: 30.7 });
  const p = s.profiles[0];
  assert.deepEqual(p.log, [{ d: T0, s: { math: [2, 1], kanji: [1, 1] }, sec: 125 }]);
  assert.equal(p.notes.length, 1);
  assert.deepEqual(migrate(JSON.parse(JSON.stringify(s))), s);
  assert.deepEqual(s.profiles[1].log, []);
  for (let i = 1; i <= 80; i++) s = recordStudy(s, "p1", [{ unitId: u, k: "ato", ok: true }], addDays(T0, i));
  assert.equal(s.profiles[0].log.length, LOG_DAYS);
});

test("記録：形のおかしい行は 読みこまない・前の版の記録も 開ける", () => {
  const s = defaultState();
  delete s.profiles[0].notes;
  delete s.profiles[0].log;
  delete s.profiles[0].graduated;
  assert.deepEqual(migrate(s).profiles[0].notes, []);
  s.profiles[0].notes = [{ u: "nope", k: "a", due: T0, st: 0 }, { u: "math-g3-time", k: "", due: T0, st: 0 }, { u: "math-g3-time", k: "mae", due: "2026-13-40", st: 0 }, { u: "math-g3-time", k: "mae", due: T0, st: 9 }, null, { u: "math-g3-time", k: "mae", due: T0, st: 1, x: 5 }];
  s.profiles[0].log = [{ d: "x" }, { d: T0, s: { math: [3, 5], kanji: [2, 1], zzz: [1, 1] }, sec: -4 }, { d: T0, s: {} }];
  const p = migrate(s).profiles[0];
  assert.deepEqual(p.notes, [{ u: "math-g3-time", k: "mae", due: T0, st: 1 }]);
  assert.deepEqual(p.log, [{ d: T0, s: { kanji: [2, 1] }, sec: 0 }]);
});

test("ノートの回も クレーンのコインに なる（半分で よい・1日1回）", () => {
  let s = defaultState();
  assert.equal(freeStudyResult(s.profiles[0], "note", 2, 6, T0), "low");
  s = recordFreeStudy(s, "p1", "note", 3, 6, T0);
  assert.equal(earnedToday(s.profiles[0], T0), 2);
  assert.equal(freeStudyResult(s.profiles[0], "note", 6, 6, T0), "same");
  assert.deepEqual(migrate(JSON.parse(JSON.stringify(s))).profiles[0].daily.free, ["note"]);
});
