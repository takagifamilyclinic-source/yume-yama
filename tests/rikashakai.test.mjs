// 理科・社会（3・4年）
import { test } from "node:test";
import assert from "node:assert/strict";
import { UNITS, unitsOf, subjectsFor } from "../js/units.js";
import {
  buildUnitSession,
  retryQuestion,
  buildGateSession,
} from "../js/session.js";
import { levelOf } from "../js/level.js";
import { pickQuests, pickMore } from "../js/daily.js";
import { defaultState, recordTry } from "../js/state.js";
import { KANJI_G1 } from "../data/kanji/g1.js";
import { KANJI_G2 } from "../data/kanji/g2.js";
import { KANJI_G3 } from "../data/kanji/g3.js";
import { KANJI_G4 } from "../data/kanji/g4.js";
import { figHTML } from "../js/ui/fig.js";
import { rich, withoutTerms } from "../js/ui/rich.js";
import { seeded } from "./helpers.mjs";

const KANJI = /[一-鿿]/;
const upTo = (n) =>
  new Set(
    [KANJI_G1, KANJI_G2, KANJI_G3, KANJI_G4]
      .slice(0, n)
      .flat()
      .map((k) => k.kanji),
  );
const OK = { 3: upTo(3), 4: upTo(4) };
const SIDE = UNITS.filter(
  (u) => u.subject === "rika" || u.subject === "shakai",
);
const prof = (s, id = "p1") => s.profiles.find((p) => p.id === id);
const figs = (it) => [it.fig, ...(it.pics ?? []), it.show].filter(Boolean);
// 図の中に 書いて ある 字
const inFig = (f) => figHTML(f).replace(/<[^>]*>/g, " ");

test("理科・社会は 3・4年に 単元が ある", () => {
  for (const s of ["rika", "shakai"])
    for (const g of [3, 4]) assert.ok(unitsOf(g, s).length >= 5, `${s} ${g}年`);
  assert.equal(unitsOf(1, "rika").length, 0);
});

test("どの問題も 4択が そろい、こたえは 1つだけ", () => {
  for (const u of SIDE) {
    assert.ok(u.items.length >= 10, `${u.id} は 10問以上`);
    const texts = new Set();
    for (const it of u.items) {
      assert.ok(it.text && it.answer && it.explanation, u.id);
      assert.equal(it.wrong.length, 3, `${u.id}: ${it.text}`);
      const all = [it.answer, ...it.wrong];
      assert.equal(new Set(all).size, 4, `${u.id}: 選択肢が重なる ${it.text}`);
      const key = it.text + JSON.stringify([it.fig, it.pics]);
      assert.ok(!texts.has(key), `${u.id}: 同じ問題 ${it.text}`);
      texts.add(key);
    }
  }
});

test("文の漢字は その学年まで（3年＝小3まで・4年＝小4まで）", () => {
  for (const u of SIDE)
    for (const it of u.items)
      for (const str of [it.text, it.answer, ...it.wrong, it.explanation, ...figs(it).map((f) => inFig(f).replace("横断禁止", ""))]) // ひょうしきの 実物の 字
        for (const ch of str.replaceAll("近畿地方", "")) // 「畿」は 小学校で 習わないが、地方の 名前。かならず ふりがなが つく（下の テスト）
          if (KANJI.test(ch) && ch !== "卍") // 卍は 地図記号そのもの
            assert.ok(OK[u.grade].has(ch), `${u.id}: 「${ch}」 / ${str}`);
});

test("近畿地方には かならず ふりがな。「近き」（ちかき と 読める）とは 書かない", () => {
  assert.match(rich("近畿地方の いちばん 東。"), /^<ruby>近畿地方<rt>きんきちほう<\/rt><\/ruby>の/);
  for (const u of UNITS.filter((x) => x.items)) assert.doesNotMatch(JSON.stringify([u.name, u.items]), /近き/, u.id);
});

test("10問の回は 同じ問題が 重ならない・まちがい直しは 同じ問題", () => {
  for (const u of SIDE) {
    const qs = buildUnitSession(u.id, 10);
    assert.equal(new Set(qs.map((q) => q.target)).size, 10, u.id);
    for (const q of qs) assert.ok(q.choices.includes(q.answer));
    for (const q of qs) {
      const r = retryQuestion(q);
      assert.equal(r.target, q.target);
      assert.ok(r.retry);
      if (q.cfig) assert.equal(r.cfig[r.choices.indexOf(r.answer)], q.cfig[q.choices.indexOf(q.answer)], q.text);
      else assert.equal(r.answer, q.answer);
    }
  }
  assert.equal(buildGateSession(3, "rika").length, 10);
});

test("理科・社会を やっても 手つかずでも、レベルは 算数・漢字だけで 決まる", () => {
  let s = defaultState();
  const before = levelOf(prof(s).units).level;
  s = recordTry(s, "p1", unitsOf(3, "rika")[0].id, 10, 10, "2026-12-05");
  const after = levelOf(prof(s).units);
  assert.equal(after.level, before);
  assert.ok(after.bySubject.rika >= 0);
});

test("理科・社会の タブは 3年から", () => {
  assert.deepEqual(subjectsFor(1), ["math", "kanji"]);
  assert.deepEqual(subjectsFor(3), ["math", "kanji", "rika", "shakai"]);
});

test("3年の クエストに 理科・社会が 毎日 入り、単元は 日ごとに かわる・1年には 出ない", () => {
  const seen = new Set();
  const seen1 = new Set();
  for (let d = 1; d <= 12; d++) {
    const day = `2026-12-${String(d).padStart(2, "0")}`;
    const p = prof(defaultState());
    const r = pickQuests(p, day);
    for (const s of ["rika", "shakai"]) {
      const u = UNITS.find(
        (x) => x.id === r.quests.find((q) => q.slot === s).unitId,
      );
      assert.equal(u.subject, s);
      assert.equal(u.grade, 3); // まだ習わない4年の単元は出さない
      seen.add(u.id);
    }
    const p1 = prof(defaultState(), "p2");
    const r1 = pickQuests(p1, day);
    for (const q of r1.quests)
      seen1.add(UNITS.find((u) => u.id === q.unitId).subject);
    // ほんばんは 算数か漢字
    assert.ok(["math", "kanji"].includes(r.mainSubject));
  }
  // 12日で、3年の理科・社会の単元が ひととおり出る
  assert.equal(seen.size, unitsOf(3, "rika").length + unitsOf(3, "shakai").length);
  assert.ok(!seen1.has("rika") && !seen1.has("shakai"));
});

test("3年の つづきは 算数・漢字・理科・社会を じゅんに 回る", () => {
  const p = prof(defaultState());
  const subs = [0, 1, 2, 3].map((r) => pickMore(p, "2026-12-05", r).subject);
  assert.deepEqual(new Set(subs), new Set(["math", "kanji", "rika", "shakai"]));
});

test("図の問題：どの図も 描ける・こわれた数が 無い・絵を えらぶ問題は 4まいとも ちがう絵", () => {
  let n = 0;
  for (const u of SIDE)
    for (const it of u.items) {
      if (!it.fig && !it.pics) continue;
      n++;
      const at = `${u.id}: ${it.text}`;
      for (const f of figs(it)) {
        const out = figHTML(f);
        assert.ok(out.length > 60, `${at} ${f.t}`);
        assert.ok(!/NaN|undefined|Infinity|null/.test(out), `${at} ${JSON.stringify(f)}`);
        // 読み上げの 名前に 答えを 書かない
        const label = /aria-label="([^"]*)"/.exec(out)?.[1] ?? "";
        if (f !== it.show && it.answer.length > 1) assert.ok(!label.includes(it.answer), `${at} → ${label}`);
      }
      if (it.pics) {
        assert.equal(it.pics.length, 4, at);
        assert.equal(new Set(it.pics.map(figHTML)).size, 4, at);
        assert.ok(!/[アイウエ]は|[アイウエ]が/.test(it.explanation), `${at} 絵は まぜるので、せつめいに ア〜エを 書かない`);
      }
      // 図に ？が あるのに 問いが ない、その 反対も ない
      if (it.fig && /？/.test(it.text)) assert.ok(inFig(it.fig).includes("？"), at);
      for (const c of ["ア", "イ", "ウ", "エ"])
        if ([it.answer, ...it.wrong].includes(c)) assert.ok(inFig(it.fig).includes(c), `${at} 図に ${c}が ない`);
    }
  assert.ok(n >= 120, `図の問題 ${n}問`);
});

test("図の問題：10問の うち 4問より 多く 入る・えらんだ絵の 名前を 教える・答えの絵を 見せる", () => {
  const rng = seeded(1227);
  for (const u of SIDE) {
    const n = u.items.filter((it) => it.fig || it.pics).length;
    for (let i = 0; i < 20; i++) {
      const qs = buildUnitSession(u.id, 10, rng);
      const seen = qs.filter((q) => q.fig || q.cfig);
      assert.ok(seen.length >= Math.min(4, n), `${u.id} ${seen.length}`);
      for (const q of qs) {
        const it = u.items[Number(q.k.slice(1))];
        assert.equal(q.choices.length, 4);
        if (it.fig || it.pics) assert.ok(q.steps[0].fig && q.steps[0].text === it.explanation);
        if (!q.cfig) continue;
        const right = q.choices.indexOf(q.answer);
        assert.equal(q.cfig[right], it.pics[0], it.text);
        q.choices.forEach((c, j) => assert.ok(q.why[c].includes([it.answer, ...it.wrong][it.pics.indexOf(q.cfig[j])]), it.text));
      }
    }
  }
});

test("図の問題：正しい絵の 場所は かたよらない・図の中の ア〜エは じゅんに ならぶ", () => {
  const rng = seeded(7);
  const at = { ア: 0, イ: 0, ウ: 0, エ: 0 };
  let all = 0;
  for (const u of SIDE)
    for (let i = 0; i < 12; i++)
      for (const q of buildUnitSession(u.id, 10, rng)) {
        const abc = q.choices.filter((c) => /^[アイウエ]$/.test(c));
        assert.deepEqual(abc, abc.slice().sort());
        if (q.cfig) at[q.answer]++, all++;
      }
  for (const n of Object.values(at)) assert.ok(n > all * 0.18 && n < all * 0.32, JSON.stringify(at));
});

test("4年の 理科・社会：小4で 習う漢字には ふりがなが つく（3年の子も 読める）・読みを まちがえない", () => {
  const say = (s) => rich(s).replace(/<ruby>[^<]*<rt>([^<]*)<\/rt><\/ruby>/g, "$1").replaceAll("\u200b", "");
  for (const u of SIDE)
    for (const it of u.items)
      for (const s of [it.text, it.answer, ...it.wrong, it.explanation])
        for (const ch of withoutTerms(s)) if (KANJI.test(ch) && ch !== "卍") assert.ok(OK[3].has(ch), `${u.id}: 「${ch}」に ふりがなが 無い / ${s}`);
  for (const [a, b] of [
    ["星ざの 位置は?", "星ざの いちは?"],
    ["見る 方位を 下に", "見る ほういを 下に"],
    ["川の 水位", "川の すいい"],
    ["輪を 熱すると", "わを ねっすると"],
    ["熱が つたわる", "ねつが つたわる"],
    ["冷めるまで 待つ。冷やす。冷ぞう庫", "さめるまで 待つ。ひやす。れいぞう庫"],
    ["伝える。伝しょうひ", "つたえる。でんしょうひ"],
    ["ちゅうしゃ器。うるしの 器", "ちゅうしゃき。うるしの うつわ"],
    ["変わる。変化。大変", "かわる。へんか。たいへん"],
    ["鹿児島県と 徳島県と 広島県", "かごしまけんと とくしまけんと ひろしまけん"],
    ["大分県と 鳥取県の 半島", "おおいたけんと とっとりけんの はんとう"],
  ])
    assert.equal(say(a), b);
  // 行の おわりで 分かれると 読みにくい ことば
  assert.equal(rich("－極から"), "－\u2060<ruby>極<rt>きょく</rt></ruby>から");
  assert.equal(rich("エ→ウ→イ→ア。"), '<span class="nw">エ→ウ→イ→ア</span>。');
});
