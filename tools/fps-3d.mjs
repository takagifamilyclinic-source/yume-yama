// バトルの3Dの重さを測る（8818 で出してから）。 使い方: node tools/fps-3d.mjs [CPUを何倍おそくするか]
import { createRequire } from "node:module";
const { chromium } = createRequire("D:/Desktop-Archive/crane-game/")("playwright");
const slow = Number(process.argv[2] || 4);
const b = await chromium.launch({ channel: "chrome", args: ["--use-angle=d3d11"] });
const page = await (await b.newContext({ viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2 })).newPage();
const t0 = Date.now();
await page.goto("http://127.0.0.1:8818/");
await page.evaluate(async () => {
  const [{ mount }, st] = await Promise.all([import("./js/ui/play.js"), import("./js/state.js")]);
  const state = st.defaultState();
  const p = state.profiles[0];
  const root = document.getElementById("app");
  root.replaceChildren();
  mount(root, { state, profileId: p.id, profile: () => p, today: () => st.localDateStr(), commit() {}, go() {} }, { unitId: "kanji-g3-01", quest: "main", n: 5 });
});
await page.waitForSelector(".battle.is-3d", { timeout: 60000 });
console.log("3Dが出るまで", Date.now() - t0, "ms");
const cdp = await page.context().newCDPSession(page);
await cdp.send("Emulation.setCPUThrottlingRate", { rate: slow });
const measure = (ms) =>
  page.evaluate(
    (ms) =>
      new Promise((done) => {
        const gaps = [];
        let last = performance.now();
        const end = last + ms;
        const f = (t) => {
          gaps.push(t - last);
          last = t;
          t < end ? requestAnimationFrame(f) : (gaps.sort((a, b) => a - b), done({ まんなか: gaps[gaps.length >> 1].toFixed(1), おそい5パーセント: gaps[Math.floor(gaps.length * 0.95)].toFixed(1), コマ: gaps.length }));
        };
        requestAnimationFrame(f);
      }),
    ms,
  );
console.log(`CPU ${slow}倍おそい・待ち`, await measure(3000));
await page.locator(".choice").first().click();
console.log(`CPU ${slow}倍おそい・こうげき中`, await measure(2000));
console.log("キャンバス", await page.evaluate(() => { const c = document.querySelector(".battle-3d"); return c.width + "x" + c.height; }));
await b.close();
