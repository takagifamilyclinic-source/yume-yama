import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sw = readFileSync(join(root, "sw.js"), "utf8");

function walk(dir) {
  const out = [];
  for (const name of readdirSync(join(root, dir))) {
    const rel = `${dir}/${name}`;
    if (statSync(join(root, rel)).isDirectory()) out.push(...walk(rel));
    else out.push(rel);
  }
  return out;
}

test("js/ data/ css/ assets/ の全ファイルが sw.js の ASSETS にある", () => {
  for (const dir of ["js", "data", "css", "assets"])
    for (const rel of walk(dir))
      assert.ok(
        sw.includes(`"./${rel}"`),
        `sw.js の ASSETS に ./${rel} が無い`,
      );
});

test("ASSETS に書いたファイルは実在する", () => {
  const listed = [...sw.matchAll(/"\.\/([^"]+)"/g)].map((m) => m[1]);
  assert.ok(listed.length > 20);
  for (const rel of listed)
    assert.ok(statSync(join(root, rel)).isFile(), `${rel} が無い`);
});

test("index.html と manifest.json も入っている", () => {
  assert.ok(sw.includes('"./index.html"'));
  assert.ok(sw.includes('"./manifest.json"'));
  assert.ok(sw.includes('"./"'));
});

test("CACHEの名前は yume-yama-v で始まる", () => {
  assert.match(sw, /const CACHE = "yume-yama-v\d+\.\d+\.\d+"/);
});

test("manifest は相対パスで、アイコンが実在する", () => {
  const m = JSON.parse(readFileSync(join(root, "manifest.json"), "utf8"));
  assert.equal(m.start_url, "./");
  assert.equal(m.display, "standalone");
  for (const icon of m.icons) {
    assert.ok(icon.src.startsWith("./"));
    assert.ok(statSync(join(root, icon.src)).isFile());
  }
});

// 1つでも 読めない 書き方が あると、古い iPad では アプリ全体が 真っ白に なる（iPadOS 15.4 から 動く ように する）
test("古い iPad で 読めない 書き方を、配る ファイルに 入れない", () => {
  const bad = [
    [/\(\?<[=!]/, "正規表現の 後ろ読み（iPadOS 16.4 から）"],
    [/\bstatic\s*\{/, "class の static ブロック（16.4 から）"],
    [/\bimport\s[^;]*\bwith\s*\{/, "import … with（17.2 から）"],
    [/\.(toSorted|toReversed|toSpliced|findLast|findLastIndex)\(|Object\.groupBy|Map\.groupBy|Promise\.withResolvers|structuredClone\(/, "新しい 命令"],
  ];
  for (const rel of [...walk("js"), ...walk("data"), "sw.js", "index.html"].filter((x) => /\.(js|html)$/.test(x) && !x.startsWith("js/vendor/"))) {
    const code = readFileSync(join(root, rel), "utf8");
    for (const [re, why] of bad) assert.doesNotMatch(code, re, `${rel}：${why}`);
  }
  for (const rel of walk("js/vendor")) for (const [re, why] of bad.slice(0, 2)) assert.doesNotMatch(readFileSync(join(root, rel), "utf8"), re, `${rel}：${why}`);
});
