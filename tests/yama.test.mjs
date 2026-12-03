import { test } from "node:test";
import assert from "node:assert/strict";
import { heightOf, yamaView, nextSteps } from "../js/yama.js";
import { defaultState, recordTry, updateProfile } from "../js/state.js";
import { addMeasure } from "../js/measures.js";
import { UNI_CATEGORIES, JOBS, COHORT } from "../data/goals.js";

const TODAY = "2026-12-20";
const p1 = (s) => s.profiles[0];

test("heightOf: 1→0、1000→1、10000→1、117はその間", () => {
  assert.equal(heightOf(1), 0);
  assert.equal(heightOf(0.5), 0);
  assert.equal(heightOf(1000), 1);
  assert.equal(heightOf(10000), 1);
  assert.ok(heightOf(117) > 0.6 && heightOf(117) < 0.75);
  assert.ok(heightOf(2) < heightOf(117));
});

test("showYamaがfalseならshow:false", () => {
  const s = defaultState();
  assert.equal(yamaView(s.profiles[1], TODAY).show, false);
  assert.equal(yamaView(s.profiles[0], TODAY).show, true);
});

test("測っていなければpositionはnull、目標が未設定ならgoalはnull", () => {
  const v = yamaView(p1(defaultState()), TODAY);
  assert.equal(v.position, null);
  assert.equal(v.goal, null);
  assert.deepEqual(v.flags, []);
});

test("目標を決めると高さが出る", () => {
  const s = updateProfile(defaultState(), "p1", {
    goal: { highSchool: "○○高校", uniCategory: "med", jobId: "doctor" },
  });
  const v = yamaView(p1(s), TODAY);
  assert.ok(Math.abs(v.goal.oneIn - 117.14) < 0.1);
  assert.equal(v.goal.height, heightOf(v.goal.oneIn));
  assert.equal(v.waypoints.highSchool, "○○高校");
  assert.equal(v.waypoints.job, "お医者さん");
});

test("職業は自由入力の名前も出せる", () => {
  const s = updateProfile(defaultState(), "p1", {
    goal: { jobId: null, jobName: "うちゅうひこうし" },
  });
  assert.equal(yamaView(p1(s), TODAY).waypoints.job, "うちゅうひこうし");
});

test("新しいほうの模試を使い、幅のある帯で返す", () => {
  let s = defaultState();
  s = addMeasure(s, "p1", {
    kind: "moshi",
    name: "6月",
    date: "2026-06-07",
    dev: 40,
  });
  s = addMeasure(s, "p1", {
    kind: "moshi",
    name: "11月",
    date: "2026-11-03",
    dev: 60,
  });
  s = addMeasure(s, "p1", {
    kind: "moshi",
    name: "古い",
    date: "2025-11-03",
    dev: 70,
  });
  const v = yamaView(p1(s), TODAY);
  assert.equal(v.position.testName, "11月");
  assert.ok(v.position.loHeight < v.position.hiHeight);
  assert.ok(v.position.loOneIn < 6.3 && 6.3 < v.position.hiOneIn);
});

test("検定だけのときはpositionを出さず、旗だけ立てる", () => {
  const s = addMeasure(defaultState(), "p1", {
    kind: "kentei",
    type: "kanken",
    kyu: 7,
    passed: true,
    date: "2026-10-18",
  });
  const v = yamaView(p1(s), TODAY);
  assert.equal(v.position, null);
  assert.deepEqual(v.flags, [{ type: "kanken", kyu: 7, flag: "saki" }]);
});

test("返り値に合否や判定を表すキーがない", () => {
  let s = updateProfile(defaultState(), "p1", { goal: { uniCategory: "med" } });
  s = addMeasure(s, "p1", {
    kind: "moshi",
    name: "t",
    date: "2026-11-03",
    dev: 60,
  });
  const text = JSON.stringify(yamaView(p1(s), TODAY));
  for (const word of [
    "pass",
    "fail",
    "reach",
    "verdict",
    "judge",
    "合格",
    "不合格",
  ])
    assert.ok(!text.includes(word), word);
});

test("nextSteps：金に挑戦できる単元と苦手の単元を1つずつ返す", () => {
  let s = defaultState();
  s = recordTry(s, "p1", "math-g3-add3", 9, 10, "2026-12-01");
  s = recordTry(s, "p1", "math-g3-add3", 9, 10, "2026-12-02"); // 銀。金は12/09から
  s = recordTry(s, "p1", "math-g3-div", 7, 10, "2026-12-01"); // 銅（並びは前）
  s = recordTry(s, "p1", "math-g3-sub3", 3, 10, "2026-12-01"); // 苦手
  const n = nextSteps(p1(s), TODAY);
  assert.equal(n.nearGold, "math-g3-add3");
  assert.equal(n.weak, "math-g3-sub3");
});

test("nextSteps：銀が無ければ銅、何も無ければ今の学年の最初の単元をfreshで返す", () => {
  let s = recordTry(defaultState(), "p1", "math-g3-div", 7, 10, "2026-12-01");
  assert.equal(nextSteps(p1(s), TODAY).nearGold, "math-g3-div");
  const n = nextSteps(p1(defaultState()), TODAY);
  assert.equal(n.nearGold, null);
  assert.equal(n.weak, null);
  assert.equal(n.fresh, "math-g3-div");
});

test("nextSteps：2学年以上先の単元はすすめない", () => {
  const s = recordTry(defaultState(), "p2", "math-g4-big", 3, 10, "2026-12-01");
  assert.equal(nextSteps(s.profiles[1], TODAY).weak, null);
});

test("goals：oneInは1より大きい有限の数・出典のurlはhttps", () => {
  assert.equal(COHORT.value, 1100314);
  for (const c of UNI_CATEGORIES) {
    assert.ok(Number.isFinite(c.oneIn) && c.oneIn > 1, c.id);
    assert.ok(c.source.url.startsWith("https://"));
    assert.ok(c.source.year && c.basis);
    assert.ok(!/[一-鿿]/.test(c.kana));
  }
  const byId = Object.fromEntries(UNI_CATEGORIES.map((c) => [c.id, c.oneIn]));
  assert.ok(Math.abs(byId.univ - 1.706) < 0.01);
  assert.ok(Math.abs(byId.med - 117.14) < 0.1);
  assert.ok(Math.abs(byId["med-public"] - 193.65) < 0.1);
});

test("goals：JOBSのneedsはUNI_CATEGORIESのidにある", () => {
  const ids = new Set(UNI_CATEGORIES.map((c) => c.id));
  for (const j of JOBS) {
    assert.ok(ids.has(j.needs));
    assert.ok(j.source.url.startsWith("https://"));
  }
});

test("goals：こどもに見せる名前（name・kid）の漢字は小3まで", async () => {
  const { KANJI_G1 } = await import("../data/kanji/g1.js");
  const { KANJI_G2 } = await import("../data/kanji/g2.js");
  const { KANJI_G3 } = await import("../data/kanji/g3.js");
  const ok = new Set([...KANJI_G1, ...KANJI_G2, ...KANJI_G3].map((k) => k.kanji));
  const check = (label, text) => {
    for (const ch of text)
      if (/[一-鿿]/.test(ch)) assert.ok(ok.has(ch), `${label}: ${ch}`);
  };
  for (const c of UNI_CATEGORIES) check(c.id, c.name);
  for (const j of JOBS) {
    check(j.id, j.kid);
    assert.ok(!/[一-鿿]/.test(j.kana));
  }
});
