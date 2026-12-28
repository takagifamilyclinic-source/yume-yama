import { test } from "node:test";
import assert from "node:assert/strict";
import { STORAGE_KEY, defaultState, keeper, load, recordTry, updateProfile } from "../js/state.js";
import { unitsOf } from "../js/units.js";
import { fakeStorage } from "./helpers.mjs";

// 2つの 画面（もう1つの タブ・「もどる」で 生きかえった 前の ページ）で 開いた とき
const DAY = "2026-12-28";
const U = unitsOf(3, "math")[0].id;
const p1 = (s) => s.profiles.find((p) => p.id === "p1");

test("古い画面で なにか しても、あとから した 勉強は 消えない", () => {
  const st = fakeStorage();
  const old = keeper(st);
  const now = keeper(st);
  old.set(updateProfile(old.get(), "p1", { name: "あ" }));
  now.set(recordTry(now.get(), "p1", U, 9, 10, DAY));
  old.set(updateProfile(old.get(), "p1", { showYama: false })); // 古い画面で 設定を かえる
  const p = p1(load(st));
  assert.equal(p.units[U].tries.length, 1);
  assert.equal(p.name, "あ");
  assert.equal(p.showYama, false);
  // 古い画面でも、いまの 記録が 見える
  assert.equal(p1(old.get()).units[U].tries.length, 1);
  assert.equal(p1(now.get()).showYama, false);
});

test("ほかの画面が 書いて いなければ、同じ 記録を そのまま かえす", () => {
  const k = keeper(fakeStorage());
  const a = k.get();
  assert.equal(k.get(), a);
  const b = updateProfile(a, "p1", { name: "い" });
  assert.equal(k.set(b), true);
  assert.equal(k.get(), b);
});

test("こわれた 中身・からに なったときは、いま 持っている 記録を まもる", () => {
  for (const v of ["{", "5", '{"schema":99,"profiles":[]}', null]) {
    const st = fakeStorage();
    const k = keeper(st);
    k.set(recordTry(k.get(), "p1", U, 8, 10, DAY));
    if (v === null) st.removeItem?.(STORAGE_KEY);
    else st.setItem(STORAGE_KEY, v);
    assert.equal(p1(k.get()).units[U].tries.length, 1, String(v));
    k.set(updateProfile(k.get(), "p1", { name: "う" }));
    assert.equal(p1(load(st)).units[U].tries.length, 1, String(v));
  }
});

test("保存できない 端末でも、その 画面の 中では つづく", () => {
  const st = { getItem: () => null, setItem() { throw new Error("だめ"); } };
  const k = keeper(st);
  assert.equal(k.set(recordTry(k.get(), "p1", U, 8, 10, DAY)), false);
  assert.equal(p1(k.get()).units[U].tries.length, 1);
});

test("restart は 保存しないで 入れかえる", () => {
  const st = fakeStorage();
  const k = keeper(st);
  k.set(recordTry(k.get(), "p1", U, 8, 10, DAY));
  k.restart(defaultState());
  assert.equal(p1(k.get()).units[U], undefined);
  assert.equal(p1(load(st)).units[U].tries.length, 1);
});
