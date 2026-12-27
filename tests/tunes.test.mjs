// 曲の 楽譜
import { test } from "node:test";
import assert from "node:assert/strict";
import { TUNES, compile, parseBar, chordTones, midi, hz } from "../js/tunes.js";

test("どの曲も 16小節・1小節は ちょうど 4はく", () => {
  for (const [name, tu] of Object.entries(TUNES)) {
    assert.equal(tu.chords.length, 16, name);
    assert.equal(tu.melody.length, 16, name);
    tu.melody.forEach((b, i) => assert.equal(parseBar(b).reduce((s, q) => s + q.len, 0), 4, `${name} ${i + 1}小節: ${b}`));
  }
});

test("小節の 1ぱくめと、のばす音は 和音の 音（にごらない）", () => {
  for (const [name, tu] of Object.entries(TUNES))
    tu.melody.forEach((b, i) => {
      const ok = new Set(chordTones(tu.chords[i]).map((n) => n % 12));
      for (const q of parseBar(b)) {
        if (q.note === null) continue;
        if (q.len >= 1.5) assert.ok(ok.has(q.note % 12), `${name} ${i + 1}小節 ${b}（${tu.chords[i]}）`);
      }
    });
});

test("音の 高さは 子どもに きつくない はんい（うた：ミ4〜ド6）", () => {
  for (const [name, tu] of Object.entries(TUNES))
    for (const e of compile(tu).events) {
      if (e.inst === "lead") assert.ok(e.note >= midi("E4") && e.note <= midi("C6"), `${name} ${e.note}`);
      if (e.inst === "bass") assert.ok(hz(e.note) > 60 && hz(e.note) < 250, `${name} bass ${hz(e.note)}`);
    }
});
