// 見た目の 決まり：同じ名前（class）の もとの規則を、2つの CSS に 書かない。
// （3Dの 画面の .field が、おうちの人のページの 入力欄 .field を こわしたことが ある）
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const dir = new URL("../css/", import.meta.url);
test("1つの class の もとの規則は、1つの CSS だけに ある", () => {
  const where = new Map();
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".css"))) {
    const css = fs.readFileSync(new URL(f, dir), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    for (const m of css.matchAll(/(^|[},])\s*\.([\w-]+)(?=\s*[,{])/gm)) {
      if (!where.has(m[2])) where.set(m[2], new Set());
      where.get(m[2]).add(f);
    }
  }
  assert.ok(where.size > 100, "CSS が 読めていない");
  const twice = [...where].filter(([, v]) => v.size > 1).map(([k, v]) => `.${k}: ${[...v].join(" と ")}`);
  assert.deepEqual(twice, []);
});

test("画面いっぱいの 箱は 巻けない（こたえの あとに Tab を おすと、右へ 引っこむ 数字の ボタンへ うつり、画面が 横に 600ピクセル ずれた）", () => {
  for (const [f, name] of [["play.css", ".pl"], ["world.css", ".world"]]) {
    const css = fs.readFileSync(new URL(f, dir), "utf8");
    const body = css.match(new RegExp("(?:^|\\n)\\" + name + " \\{([^}]*)\\}"))?.[1] ?? "";
    // 古い Safari は clip を 知らないので、hidden を 先に 書いておく
    assert.match(body, /overflow: hidden;\s*overflow: clip;/, name);
  }
});
