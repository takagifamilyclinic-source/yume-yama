// おうちの パソコンの 中の 基地の 枠の 中で 開いた ときだけ、きょう 勉強した 数を 知らせる
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { kichiOrigin, tellKichi, aisatsu } from "../js/kichi-link.js";
import { defaultState } from "../js/state.js";

// にせものの 窓。L＝外側の ページの 住所（近い じゅん）
function mado(L) {
  const sent = [];
  const w = { sent, location: L ? { ancestorOrigins: L } : {} };
  w.parent = L && L.length ? { postMessage: (m, to) => sent.push([m, to]) } : w;
  return w;
}
const KICHI = "http://127.0.0.1:8823";
const kid = (daily) => ({ ...defaultState().profiles[0], name: "なまえ", daily: { ...defaultState().profiles[0].daily, ...daily } });

test("基地の 枠の 中だけを 見わける", () => {
  assert.equal(kichiOrigin(mado([KICHI])), KICHI);
  assert.equal(kichiOrigin(mado(["http://127.0.0.1:48994"])), "http://127.0.0.1:48994");
  for (const L of [null, [], ["https://example.com"], ["http://localhost:8823"], ["http://127.0.0.1:8823.example.com"], ["http://127.0.0.1"], ["https://127.0.0.1:8823"], ["null"], [KICHI, "https://example.com"], ["https://example.com", KICHI]])
    assert.equal(kichiOrigin(mado(L)), null, JSON.stringify(L));
});

test("住所を 教えて くれない ブラウザーでは、だまって なにも しない", () => {
  const w = { location: {}, parent: { postMessage: () => assert.fail("送っては いけない") } };
  assert.equal(kichiOrigin(w), null);
  assert.equal(tellKichi(w, kid({}), "2027-01-01"), false);
  const k = { get location() { throw new Error("だめ"); }, parent: {} };
  assert.equal(kichiOrigin(k), null);
});

test("送るのは 日づけ・しるし・数だけ。名前・学年・答えは 送らない。あて先は 基地だけ", () => {
  const w = mado([KICHI]);
  const p = kid({ date: "2027-01-01", quests: [{ slot: "warm", done: true }, { slot: "main", done: true }, { slot: "extra", done: false }] });
  assert.equal(tellKichi(w, p, "2027-01-01"), true);
  assert.deepEqual(w.sent, [[{ kichi: "yume", d: "2027-01-01", id: "p1", n: 3, q: 2, t: 3 }, KICHI]]);
});

test("きょう まだ 勉強して いなければ 0。きのうの 分は 送らない", () => {
  const w = mado([KICHI]);
  tellKichi(w, kid({ date: "2026-12-31", quests: [{ slot: "main", done: true }], chest: true }), "2027-01-01");
  assert.equal(w.sent[0][0].n, 0);
  assert.deepEqual(Object.keys(w.sent[0][0]).sort(), ["d", "id", "kichi", "n"], "きのうの クエストの 数を、きょうの 数として 送らない");
});

test("きょうの クエストの「おわった数・ぜんぶの数」も 知らせる（基地の あそびの かぎが あく めやす）", () => {
  const q = (...L) => { const w = mado([KICHI]); tellKichi(w, kid({ date: "2027-01-01", quests: L.map((done, i) => ({ slot: ["warm", "main", "extra", "rika", "shakai"][i], done })) }), "2027-01-01"); return [w.sent[0][0].q, w.sent[0][0].t]; };
  assert.deepEqual(q(false, false, false, false, false), [0, 5]);
  assert.deepEqual(q(true, false, true, false, false), [2, 5]);
  assert.deepEqual(q(true, true, true, true, true), [5, 5]);
  const w = mado([KICHI]); // 地図など クエスト以外の 勉強は、コイン（n）には 入るが、クエストの 数には 入らない
  tellKichi(w, kid({ date: "2027-01-01", quests: [{ slot: "warm", done: false }], free: ["note"] }), "2027-01-01");
  assert.deepEqual([w.sent[0][0].n, w.sent[0][0].q, w.sent[0][0].t], [2, 0, 1]);
});

test("あそぶ人を えらぶ前・枠の 外では 送らない", () => {
  const w = mado([KICHI]);
  assert.equal(tellKichi(w, undefined, "2027-01-01"), false);
  assert.equal(w.sent.length, 0);
  const soto = mado([]);
  assert.equal(tellKichi(soto, kid({}), "2027-01-01"), false);
});

test("ひらいた ときに「数を 知らせられる 版です」と だけ いう（基地は、この 返事が 来るまで かぎを かけない）", () => {
  const w = mado([KICHI]);
  assert.equal(aisatsu(w), true);
  assert.deepEqual(w.sent, [[{ kichi: "yume", kikeru: 1 }, KICHI]]);
  for (const L of [[], ["https://example.com"]]) { const s = mado(L); assert.equal(aisatsu(s), false); assert.equal(s.sent.length, 0); }
  const s = readFileSync(new URL("../js/app.js", import.meta.url), "utf8");
  assert.equal(s.match(/^aisatsu\(window\);/gm)?.length, 1);
});

test("記録を 書いた ときと 画面が かわった ときに 知らせる", () => {
  const s = readFileSync(new URL("../js/app.js", import.meta.url), "utf8");
  assert.match(s, /import \{ tellKichi, aisatsu \} from "\.\/kichi-link\.js"/);
  assert.equal(s.match(/tellKichi\(window, ctx\.profile\(\), ctx\.today\(\)\)/g)?.length, 2);
});
