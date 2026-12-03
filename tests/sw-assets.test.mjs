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
