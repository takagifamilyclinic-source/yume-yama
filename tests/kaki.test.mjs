// 自分で 書く 漢字：お手本の データと、書いた 線の 判定
import { test } from "node:test";
import assert from "node:assert/strict";
import { KANJI_BY_GRADE } from "../js/units.js";
import { strokesOf, judgeStroke, openStrokes, freeWith, allowance, resample, lengthOf, looks, mistaken } from "../js/kaki.js";
import { defaultState, writeKanji, migrate, MAX_KAKI } from "../js/state.js";
import { t } from "../js/strings.js";
import { seeded } from "./helpers.mjs";

const GRADES = [1, 2, 3, 4, 5, 6];
const DATA = Object.fromEntries(
  await Promise.all(GRADES.map(async (g) => [g, (await import(`../data/kanji/kaki-g${g}.js`))[`KAKI_G${g}`]])),
);
const ALL = GRADES.flatMap((g) => KANJI_BY_GRADE[g].map((k) => ({ ...k, st: strokesOf(DATA[g][k.kanji]) })));
const before = (st, i) => st.map((_, j) => j < i);

test("お手本は 1026字ぜんぶ。画の数は 漢字の表と 同じ。線は ますの 中", () => {
  assert.equal(ALL.length, 1026);
  for (const g of GRADES) assert.deepEqual(Object.keys(DATA[g]).sort(), KANJI_BY_GRADE[g].map((k) => k.kanji).sort());
  for (const k of ALL) {
    assert.equal(k.st.length, k.strokes, k.kanji);
    for (const s of k.st) {
      assert.ok(s.len > 4, k.kanji);
      for (const [x, y] of s.pts) assert.ok(x > 0 && x < 109 && y > 0 && y < 109, k.kanji);
    }
  }
});

test("お手本どおりに 書けば 1026字ぜんぶ 書ける。逆向きは「向きが 反対」", () => {
  let back = 0;
  let turned = 0;
  for (const { kanji, st } of ALL) {
    const done = st.map(() => false);
    st.forEach((s, i) => {
      if (s.len > 14) {
        turned += 1;
        if (judgeStroke([...s.pts].reverse(), st, kanji, done).v === "back") back += 1;
      }
      const r = judgeStroke(s.pts, st, kanji, done);
      assert.deepEqual(r, { v: "ok", i }, `${kanji} ${i + 1}画目`);
      done[i] = true;
    });
  }
  assert.ok(back / turned > 0.999, `${back}/${turned}`);
});

test("少し ずれた 線・小さい 線・かたむいた 線は 通る（99.5%より 多く）", () => {
  const rnd = seeded(11);
  const gau = () => rnd() + rnd() + rnd() + rnd() - 2;
  let ok = 0;
  let n = 0;
  for (const { kanji, st, grade } of ALL) {
    const [ox, oy, turn, size] = [gau() * 4, gau() * 4, (gau() * 5 * Math.PI) / 180, 1 + gau() * 0.09];
    st.forEach((s, i) => {
      const [dx, dy] = [gau() * 4, gau() * 4];
      const line = s.pts.map(([x, y]) => {
        const [a, b] = [(x - 54.5) * size, (y - 54.5) * size];
        return [54.5 + a * Math.cos(turn) - b * Math.sin(turn) + ox + dx + gau() * 0.3, 54.5 + a * Math.sin(turn) + b * Math.cos(turn) + oy + dy + gau() * 0.3];
      });
      n += 1;
      if (judgeStroke(line, st, kanji, before(st, i), grade <= 2 ? 1.25 : 1.15).v === "ok") ok += 1;
    });
  }
  assert.ok(ok / n > 0.995, `${ok}/${n}`);
});

test("後の 画を 先に 書いたら 教える（99%より 多く）。順番を きめない 字は どちらからでも", () => {
  let told = 0;
  let n = 0;
  for (const { kanji, st } of ALL)
    st.forEach((_, i) => {
      for (const j of [i + 1, i + 2]) {
        if (j >= st.length || freeWith(kanji, i).includes(j)) continue;
        n += 1;
        if (judgeStroke(st[j].pts, st, kanji, before(st, i)).v !== "ok") told += 1;
      }
    });
  assert.ok(told / n > 0.99, `${told}/${n}`);
  for (const [kanji, order] of [["上", [1, 0, 2]], ["発", [0, 1, 3, 2, 4]], ["必", [4, 3, 2, 1, 0]], ["飛", [8, 7, 6, 5, 4, 3, 2, 1, 0]]]) {
    const { st } = ALL.find((k) => k.kanji === kanji);
    const done = st.map(() => false);
    for (const i of order) {
      assert.deepEqual(judgeStroke(st[i].pts, st, kanji, done), { v: "ok", i }, `${kanji} ${i + 1}画目`);
      done[i] = true;
    }
  }
});

test("順番を きめない 字の 表は、その字の 画の数を こえない。ふつうの 字は 次の 1画だけ", () => {
  let free = 0;
  for (const { kanji, st } of ALL) {
    const open = st.map((_, i) => freeWith(kanji, i));
    open.forEach((list, i) => assert.ok(list.includes(i) && list.every((j) => j >= 0 && j < st.length), `${kanji} ${i}`));
    if (open.some((list) => list.length > 1)) free += 1;
  }
  assert.ok(free >= 30 && free <= 45, String(free));
  const kou = ALL.find((k) => k.kanji === "校").st;
  assert.deepEqual(openStrokes("校", kou.map(() => false)), [0]);
  assert.deepEqual(openStrokes("校", kou.map(() => true)), []);
});

test("口の 2画目：角で 止めたら「つづけて」、2画を つなげたら「分けて」。点は 短くても よいが、さわっただけは 数えない", () => {
  const { st } = ALL.find((k) => k.kanji === "口");
  const done = before(st, 1);
  assert.equal(judgeStroke(st[1].pts.slice(0, 13), st, "口", done).v, "cut");
  assert.equal(judgeStroke([...st[0].pts, ...st[1].pts], st, "口", before(st, 0)).v, "long");
  assert.equal(judgeStroke([[20, 20], [20.5, 20.5]], st, "口", done).v, "short");
  assert.equal(judgeStroke([[20, 20]], st, "口", done).v, "short");
  assert.equal(judgeStroke([[5, 100], [100, 5]], st, "口", done).v, "no");
});

// はしと はしを むすんだ 線からの、いちばん 大きい ふくらみ
const bulge = (p) => {
  const [a, z] = [p[0], p.at(-1)];
  const len = Math.hypot(z[0] - a[0], z[1] - a[1]) || 1;
  return Math.max(...p.map((q) => Math.abs(((z[0] - a[0]) * (q[1] - a[1]) - (z[1] - a[1]) * (q[0] - a[0])) / len)));
};
const easeOf = (grade) => (grade <= 2 ? 1.25 : 1.15);

test("曲がる 画を まっすぐ 書いたら 通さない（1026字の 曲がる画 ぜんぶ）", () => {
  let n = 0;
  const through = [];
  for (const { kanji, st, grade } of ALL)
    st.forEach((s, i) => {
      if (bulge(s.pts) < 12) return;
      n += 1;
      const [a, z] = [s.pts[0], s.pts.at(-1)];
      const line = Array.from({ length: 16 }, (_, j) => [a[0] + ((z[0] - a[0]) * j) / 15, a[1] + ((z[1] - a[1]) * j) / 15]);
      const r = judgeStroke(line, st, kanji, before(st, i), easeOf(grade));
      if (r.v === "ok" && r.i === i) through.push(kanji + (i + 1));
    });
  assert.ok(n > 1300, String(n));
  assert.deepEqual(through, []);
  const kuchi = ALL.find((k) => k.kanji === "口").st;
  assert.equal(judgeStroke([kuchi[1].pts[0], kuchi[1].pts.at(-1)], kuchi, "口", before(kuchi, 1), 1.25).v, "bend");
});

test("小さめに 書いた 字を「切った」と 言わない。角で 止めた 線は 見のがさない", () => {
  let cut = 0;
  let small = 0;
  let stop = 0;
  let told = 0;
  for (const { kanji, st, grade } of ALL)
    st.forEach((s, i) => {
      const [cx, cy] = [0, 1].map((k) => s.pts.reduce((t, p) => t + p[k], 0) / s.pts.length);
      for (const k of [0.72, 0.78, 0.8, 0.83, 0.88]) {
        small += 1;
        if (judgeStroke(s.pts.map(([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * k]), st, kanji, before(st, i), easeOf(grade)).v !== "ok") cut += 1;
      }
      const far = s.pts.map((p) => bulge([s.pts[0], p, s.pts.at(-1)]));
      const at = far.indexOf(Math.max(...far));
      if (far[at] < 12 || at < 4 || at > 19) return;
      stop += 1;
      if (judgeStroke(s.pts.slice(0, at + 1), st, kanji, before(st, i), easeOf(grade)).v !== "ok") told += 1;
    });
  assert.ok(cut / small < 0.001, `${cut}/${small}`);
  assert.ok(told / stop > 0.99, `${told}/${stop}`);
});

const byKanji = Object.fromEntries(ALL.map((k) => [k.kanji, k]));
const rivalsOf = (kanji) => looks(kanji).map(([k, how]) => [k, how, byKanji[k].st]);

test("べつの字を 書いて ぜんぶの 画が 通る 組は、1つ のこらず「まちがえやすい字」の 表に ある", () => {
  const same = (n) => ALL.filter((k) => k.st.length === n);
  let pairs = 0;
  for (const a of ALL)
    for (const b of same(a.st.length)) {
      if (a === b) continue;
      const done = a.st.map(() => false);
      const through = b.st.every((s) => {
        const r = judgeStroke(s.pts, a.st, a.kanji, done, easeOf(a.grade));
        if (r.v === "ok") done[r.i] = true;
        return r.v === "ok";
      });
      if (!through) continue;
      pairs += 1;
      assert.ok(looks(a.kanji).some(([k]) => k === b.kanji), `${a.kanji}←${b.kanji}`);
    }
  assert.ok(pairs >= 35, String(pairs));
});

test("士を 書いたら 土に しない。ことばは ひらがなの 文も ある。正しく 書いた字は、少し くずれても 通る", () => {
  const rnd = seeded(5);
  const gau = () => rnd() + rnd() + rnd() + rnd() - 2;
  let ng = 0;
  let n = 0;
  for (const { kanji, st } of ALL) {
    const rivals = rivalsOf(kanji);
    if (!rivals.length) continue;
    for (const [k, how, other] of rivals) {
      const m = mistaken(other.map((s) => s.pts), st, rivals);
      assert.equal(m?.kanji, k, `${kanji}←${k}`);
      assert.ok(m.by.length && m.by.every((i) => i < st.length), `${kanji}←${k}`);
      for (const g of [1, 3]) assert.match(t(`mix.${how}`, g, { k }), new RegExp(`^「${k}」に (みえる|見える)。`));
    }
    assert.equal(mistaken(st.map((s) => s.pts), st, rivals), null, kanji);
    for (let r = 0; r < 20; r++) {
      const [ox, oy, turn, size] = [gau() * 4, gau() * 4, (gau() * 5 * Math.PI) / 180, 1 + gau() * 0.09];
      const lines = st.map((s) => {
        const [dx, dy] = [gau() * 3.6, gau() * 3.6];
        return s.pts.map(([x, y]) => {
          const [a, b] = [(x - 54.5) * size, (y - 54.5) * size];
          return [54.5 + a * Math.cos(turn) - b * Math.sin(turn) + ox + dx, 54.5 + a * Math.sin(turn) + b * Math.cos(turn) + oy + dy];
        });
      });
      n += 1;
      if (mistaken(lines, st, rivals)) ng += 1;
    }
  }
  assert.ok(ng / n < 0.01, `${ng}/${n}`);
  // 天の 上の 線が 短いだけなら 通す（どちらの 長さで 書いても 天）
  const ten = byKanji.天.st.map((s) => s.pts);
  const mid = (ten[0][0][0] + ten[0].at(-1)[0]) / 2;
  assert.equal(mistaken([ten[0].map(([x, y]) => [mid + (x - mid) * 0.7, y]), ...ten.slice(1)], byKanji.天.st, rivalsOf("天")), null);
});

test("線を 同じ 間の 点に ならべなおす", () => {
  const p = resample([[0, 0], [10, 0], [10, 10]], 5);
  assert.deepEqual(p, [[0, 0], [5, 0], [10, 0], [10, 5], [10, 10]]);
  assert.equal(lengthOf(p), 20);
  assert.equal(resample([[3, 3], [3, 3]], 4).length, 4);
  assert.deepEqual([1, 5, 6, 12, 20].map(allowance), [0, 0, 1, 2, 3]);
});

test("書けた 漢字の 記録：足す・読みなおしても のこる・知らない字や おかしい数は すてる・前の版の 記録も 読める", () => {
  let st = writeKanji(defaultState(), "p2", ["校", "校", "森", "鬱"]);
  assert.deepEqual(st.profiles[1].kaki, { 校: 2, 森: 1 });
  assert.deepEqual(st.profiles[0].kaki, {});
  assert.deepEqual(migrate(JSON.parse(JSON.stringify(st))).profiles[1].kaki, { 校: 2, 森: 1 });
  for (let i = 0; i < 120; i++) st = writeKanji(st, "p2", ["校"]);
  assert.equal(st.profiles[1].kaki.校, MAX_KAKI);
  const raw = JSON.parse(JSON.stringify(st));
  raw.profiles[1].kaki = { 校: "3", 森: -1, 鬱: 4, 犬: 7, a: 1 };
  assert.deepEqual(migrate(raw).profiles[1].kaki, { 犬: 7 });
  delete raw.profiles[1].kaki;
  assert.deepEqual(migrate(raw).profiles[1].kaki, {});
});
