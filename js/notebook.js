// まちがいノート（純粋）。まちがえた問題を おぼえておき、次の日 → 3日後 → 7日後 に もう一度 出す。
// 3回とも できたら 卒業（ノートから 消える）。どこかで まちがえたら、また 次の日から。
//   1件 = { u: 単元のid, k: しるし, due: 出す日, st: 0|1|2 }
//   しるし … 算数＝型の名前（数は 毎回 かわる）、漢字＝"read:山"・"write:山"・"yubi:山"、理科・社会＝"#問題の番号"
import { addDays, dayGap } from "./badge.js";

export const NOTE_GAPS = [1, 3, 7];
export const NOTE_SIZE = 6; // 1回に 出す数
export const MAX_NOTES = 80;

const same = (a, u, k) => a.u === u && a.k === k;

// きょう 出す分（古い やくそくから）
export function dueNotes(notes, today) {
  return (notes ?? [])
    .filter((n) => n.due <= today)
    .sort((a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : b.st - a.st));
}

// 次に 出るまでの 日数（きょうの分が 無いとき）。ノートが 空なら null
export function nextNoteIn(notes, today) {
  const days = (notes ?? []).map((n) => dayGap(today, n.due));
  return days.length ? Math.min(...days) : null;
}

// 1回分の けっかを ノートに 入れる。results = [{unitId, k, ok}]。
// isNote … ノートの 問題を やった回（できたら 次の だんへ）。ほかの回は、まちがいを 書きたすだけ。
export function applyNotes(notes, results, today, isNote = false) {
  const out = (notes ?? []).map((n) => ({ ...n }));
  let graduated = 0;
  for (const r of results) {
    if (!r.k) continue;
    const i = out.findIndex((n) => same(n, r.unitId, r.k));
    if (!r.ok) {
      const row = { u: r.unitId, k: r.k, due: addDays(today, NOTE_GAPS[0]), st: 0 };
      if (i >= 0) out[i] = row;
      else out.push(row);
      continue;
    }
    if (!isNote || i < 0) continue;
    if (out[i].st >= NOTE_GAPS.length - 1) {
      out.splice(i, 1);
      graduated += 1;
    } else {
      out[i].st += 1;
      out[i].due = addDays(today, NOTE_GAPS[out[i].st]);
    }
  }
  return { notes: out.slice(-MAX_NOTES), graduated };
}
