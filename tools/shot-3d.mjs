// バトルの3Dを、問題を解きながら撮る（8818 で出してから）。BOSS=1 で ぬし戦にする。
// 使い方: node tools/shot-3d.mjs 出力フォルダ [幅x高さ] [単元id] [p1|p2]
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const { chromium } = createRequire("D:/Desktop-Archive/crane-game/")("playwright");
const [out, size = "1180x820", unitId = "", who = "p1"] = process.argv.slice(2);
const [width, height] = size.split("x").map(Number);
const b = await chromium.launch({ channel: "chrome", args: ["--use-angle=d3d11"] });
const page = await (await b.newContext({ viewport: { width, height }, hasTouch: true, deviceScaleFactor: process.env.VIDEO ? 1 : 1.5, ...(process.env.VIDEO ? { recordVideo: { dir: out, size: { width, height } } } : {}) })).newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => ["error", "warning"].includes(m.type()) && errors.push(m.text()));
// こたえを知るために、いまの問題を外から見えるようにする（試験のときだけ）
await page.route("**/js/ui/play.js", async (r) => {
  const t = readFileSync(new URL("../js/ui/play.js", import.meta.url), "utf8");
  await r.fulfill({ contentType: "text/javascript", body: t.replace("const q = questions[index];", "const q = (window.__q = questions[index]);").replace("Boolean(gate) ||", process.env.BOSS ? "true ||" : "Boolean(gate) ||") });
});
await page.goto((process.env.LIVE || "http://127.0.0.1:8818/") + (process.env.FLAT ? "?flat" : ""));
await page.evaluate(
  async ([unitId, who]) => {
    const [{ mount }, st] = await Promise.all([import("./js/ui/play.js"), import("./js/state.js")]);
    const state = st.defaultState();
    const p = state.profiles.find((x) => x.id === who);
    p.companion = "n1";
    const root = document.getElementById("app");
    root.replaceChildren();
    mount(root, { state, profileId: who, profile: () => p, today: () => st.localDateStr(), commit() {}, go() {} }, { unitId, quest: "main", n: 5 });
  },
  [unitId, who],
);
const tag = `${width}-${unitId}`;
const shot = (n) => page.screenshot({ path: `${out}/${tag}-${n}.png` });
const fits = () =>
  page.evaluate(() => {
    const bt = document.querySelector(".big-btn.primary")?.getBoundingClientRect();
    const st = document.querySelector(".battle").getBoundingClientRect();
    return `舞台 ${Math.round(st.width)}x${Math.round(st.height)} 全体 ${document.documentElement.scrollHeight}/${innerHeight}` + (bt ? ` つぎへの下端 ${Math.round(bt.bottom)}` : "");
  });
await page.waitForSelector(process.env.FLAT ? ".battle" : ".battle.is-3d", { timeout: 60000 });
await page.waitForTimeout(2500);
await shot("0-まち");
console.log("出題", await fits());
async function solve(ok) {
  const q = await page.evaluate(() => ({ kind: __q.kind, answer: String(__q.answer), choices: __q.choices?.map(String) }));
  if (q.kind === "number") {
    for (const c of ok ? q.answer : "1" + q.answer) await page.locator(".pad-key").getByText(c, { exact: true }).click();
    await page.locator(".pad-enter").click();
  } else await page.locator(".choice").getByText(ok ? q.answer : q.choices.find((c) => c !== q.answer), { exact: true }).first().click();
}
const next = () => page.locator(".feedback .big-btn").click();
const series = async (name, times) => {
  const t0 = Date.now();
  for (const t of times) {
    await page.waitForTimeout(Math.max(0, t - (Date.now() - t0)));
    await shot(`${name}-${t}`);
  }
};
await solve(true);
console.log("正解のあと", await fits());
await series("1-せいかい", [150, 650, 1000]);
await next();
await solve(false);
await series("2-まちがい", [150, 550]);
await page.waitForTimeout(900);
await next();
for (let i = 0; i < 2; i++) { await solve(true); await page.waitForTimeout(1500); await next(); }
await solve(true);
await series("3-かいしん", [350, 900, 1250, 1600]);
await page.waitForTimeout(800);
await next();
await solve(true);
await page.waitForTimeout(1200);
await next();
await series("4-けっか", [300, 900, 2300]);
console.log(errors.length ? "エラー\n" + errors.join("\n") : "エラー 0件");
await page.close();
if (process.env.VIDEO) console.log("動画", await page.video().path());
await b.close();
