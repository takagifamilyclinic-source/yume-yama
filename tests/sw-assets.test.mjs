import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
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

test("js/ data/ css/ assets/ crane/ の全ファイルが sw.js の ASSETS にある", () => {
  for (const dir of ["js", "data", "css", "assets", "crane"])
    for (const rel of walk(dir).filter((x) => !/^crane\/img\/(mon|evo|town)-/.test(x))) // 前の版の 絵（1.3 で 消す）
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
  for (const rel of [...walk("js/vendor"), "crane/app.js"]) for (const [re, why] of bad.slice(0, 2)) assert.doesNotMatch(readFileSync(join(root, rel), "utf8"), re, `${rel}：${why}`);
});

// クレーンは 「crane/?p=…」で 開く。ネットが 無い 時も 手元の 控えから 出す
test("フォルダで 開いた時は、中の index.html を 控えから 返す", async () => {
  const store = new Map();
  for (const m of sw.matchAll(/^ {2}"\.\/([^"]*)",$/gm)) store.set(`https://x.example/yume-yama/${m[1]}`, m[1] || "home");
  const on = {};
  const self = { location: { origin: "https://x.example" }, addEventListener: (k, f) => (on[k] = f) };
  const caches = { match: async (r) => store.get((typeof r === "string" ? r : r.url).split("?")[0]) };
  new Function("self", "caches", "fetch", "Response", sw)(self, caches, () => Promise.reject(new Error("ネットが 無い")), Response);
  const ask = async (u) => {
    let got;
    on.fetch({ request: { url: `https://x.example/yume-yama/${u}`, method: "GET", mode: "navigate" }, respondWith: (p) => (got = p) });
    return got;
  };
  assert.equal(await ask("crane/?p=u1"), "crane/index.html");
  assert.equal(await ask(""), "index.html");
  assert.equal(await ask("crane/app.js?v=1"), "crane/app.js");
  assert.equal(await ask("crane/rittai/animal.kumi?v=1"), "crane/rittai/animal.kumi");
});

// ---- 新しい版が 出た時：かわった ファイルだけを ネットから 取る ----
const names = [...sw.matchAll(/^ {2}"\.\/([^"]*)",$/gm)].map((m) => m[1]);
const bytes = (rel) => readFileSync(join(root, rel || "index.html"));
const sums = sw.slice(sw.indexOf("const SUMS = ["), sw.indexOf("].join")).match(/[0-9a-f]{12}/g);

test("SUMS が 今の ファイルの 中身と 合って いる（ちがう時は python3 tools/mk_sw.py を かける）", () => {
  assert.equal(sums.length, names.length);
  names.forEach((rel, i) => assert.equal(sums[i], createHash("sha256").update(bytes(rel)).digest("hex").slice(0, 12), `${rel} の しるしが 古い`));
});

// 控え（caches）と ネットの まねを して、install を 1回 うごかす
async function install(boxes, net, lose = null) {
  const asked = [];
  const on = {};
  const open = async (k) => {
    if (!boxes.has(k)) boxes.set(k, new Map());
    const box = boxes.get(k);
    return { match: async (u) => (box.has(u) ? new Response(box.get(u)) : undefined), put: async (u, res) => { const b = Buffer.from(await res.arrayBuffer()); if (u !== lose) box.set(u, b); }, keys: async () => [...box.keys()] };
  };
  let skipped = false;
  const self = { addEventListener: (k, f) => (on[k] = f), skipWaiting: async () => void (skipped = true) };
  const caches = { open, keys: async () => [...boxes.keys()], delete: async (k) => boxes.delete(k) };
  const fetch = async ({ url }) => (asked.push(url), net(url));
  class Request { constructor(url) { this.url = url; } }
  new Function("self", "caches", "fetch", "Request", "Response", sw)(self, caches, fetch, Request, Response);
  let wait;
  on.install({ waitUntil: (p) => (wait = p) });
  const ok = await wait.then(() => true, () => false);
  return { ok, asked, skipped };
}
const NEW = sw.match(/const CACHE = "([^"]+)"/)[1];
const real = (u) => new Response(bytes(u.slice(2)));
const old = () => new Map(names.map((rel) => [`./${rel}`, bytes(rel)]));

test("新しい版：かわった ファイルだけ 取りに 行き、のこりは 手元から うつす", async () => {
  const before = old();
  before.set("./js/app.js", Buffer.from("前の版の app.js"));
  before.delete("./js/ui/pace.js"); // 新しく ふえた ファイル
  const boxes = new Map([["yume-yama-v0.0.1", before], ["ほかの アプリの 控え", new Map([["./js/app.js", Buffer.from("x")]])]]);
  const got = await install(boxes, real);
  assert.deepEqual([got.ok, got.skipped], [true, true]);
  assert.deepEqual(got.asked.sort(), ["./js/app.js", "./js/ui/pace.js"]);
  assert.equal(boxes.get(NEW).size, names.length);
  for (const rel of names) assert.ok(boxes.get(NEW).get(`./${rel}`).equals(bytes(rel)), rel);
  assert.equal(before.get("./js/app.js").toString(), "前の版の app.js"); // 前の版の 控えは さわらない
});

test("新しい版：とちゅうで 切れたら 入れかえない。次は、のこりを 捨てて はじめから", async () => {
  const boxes = new Map([["yume-yama-v0.0.1", old()]]);
  boxes.get("yume-yama-v0.0.1").delete("./js/state.js");
  const first = await install(boxes, async () => { throw new Error("切れた"); });
  assert.deepEqual([first.ok, first.skipped], [false, false]);
  assert.equal(boxes.get("yume-yama-v0.0.1").size, names.length - 1); // 今の版は そのまま 使える
  boxes.get(NEW).set("./むかしの ファイル", Buffer.from("x"));
  const second = await install(boxes, real);
  assert.deepEqual([second.ok, second.asked], [true, ["./js/state.js"]]);
  assert.deepEqual([...boxes.get(NEW).keys()].sort(), names.map((rel) => `./${rel}`).sort());
});

test("新しい版：1つでも 入って いなければ 入れかえない", async () => {
  const got = await install(new Map(), real, "./js/app.js");
  assert.deepEqual([got.ok, got.skipped], [false, false]);
});

test("新しい版：古い 中身や 404 が 届いたら 入れかえない（新旧を まぜない）", async () => {
  for (const bad of [() => new Response("1つ前の 中身"), () => new Response("", { status: 404 })]) {
    const got = await install(new Map([["yume-yama-v0.0.1", new Map()]]), async (u) => (u === "./js/trail.js" ? bad() : real(u)));
    assert.deepEqual([got.ok, got.skipped], [false, false]);
  }
});
