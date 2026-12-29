// いしょう：レベル15ごとの 服と、ひかりのかけらで 来る なかま。左の台に いまの すがたが 立つ
import { h } from "./dom.js";
import { t } from "../strings.js";
import { navBar } from "./common.js";
import { heroEl, heroTier } from "./hero.js";
import { stand } from "./stand.js";
import { sfx } from "./sfx.js";
import { levelOf, costumesUnlocked, COSTUME_EVERY, MAX_COSTUMES } from "../level.js";
import { updateProfile } from "../state.js";
import { companionView, COMPANION_COSTS } from "../daily.js";
import { nakamaPic } from "./pic.js";

export function mount(el, ctx) {
  const g = ctx.profile().grade;
  const st = stand({ grade: g });
  const panel = h("section", { class: "bk-panel" });
  const root = h("div", { class: "world is-book is-isho" }, h("div", { class: "world-slot" }, st.el), panel, navBar(ctx, "isho"));

  function place(instant) {
    const W = root.clientWidth;
    if (!W) return;
    const side = panel.offsetLeft > W * 0.3;
    st.frame({ x: 0, y: 0, w: side ? panel.offsetLeft : W, h: side ? root.clientHeight - 76 : Math.max(140, panel.offsetTop) }, instant);
  }
  function pose() {
    const p = ctx.profile();
    const n = p.companion ? Number(p.companion.slice(1)) : 0;
    st.show({
      cast: [
        { names: [`hero-${p.id}-${heroTier(p.costume)}`, `hero-${p.id}-1`], height: 1.95, maxWidth: 2.2, x: n ? -0.3 : 0 },
        ...(n ? [{ names: [`nakama-${n}`], nakama: true, height: 0.8, x: 0.82, z: 0.5 }] : []),
      ],
      grade: g,
      flat: () => [heroEl(p.id, p.costume, 210), n ? nakamaPic(n, 96) : null],
    });
  }
  st.on.tap = () => (st.hop(-2), sfx("ok"));

  function change(patch) {
    ctx.commit(updateProfile(ctx.state, ctx.profileId, patch));
    sfx("win");
    draw();
    pose();
  }
  const locked = (html) =>
    h(
      "div",
      { class: "isho-card is-locked" },
      h("div", { class: "isho-lock", "aria-hidden": "true" }, h("span", { text: "?" })),
      h("span", { class: "isho-name", html }),
    );

  function draw() {
    const p = ctx.profile();
    const owned = costumesUnlocked(levelOf(p.units, p.levelFloor).level);
    const cloth = (id, label) => {
      const on = (p.costume ?? null) === id;
      return h(
        "button",
        { class: "isho-card" + (on ? " is-wearing" : ""), type: "button", "aria-pressed": String(on), onClick: () => !on && change({ costume: id }) },
        heroEl(p.id, id, 92),
        h("span", { class: "isho-name", html: label }),
        h("span", { class: "isho-state", html: t(on ? "isho.wearing" : "isho.wear", g) }),
      );
    };
    const cv = companionView(p.shards);
    const friend = (n) => {
      const id = `n${n}`;
      if (n > cv.owned) return locked(n === cv.owned + 1 ? t("nakama.next", g, { n: cv.need - cv.have }) : t("nakama.later", g));
      const on = p.companion === id;
      return h(
        "button",
        { class: "isho-card nakama-card" + (on ? " is-wearing" : ""), type: "button", "aria-pressed": String(on), onClick: () => change({ companion: on ? null : id }) },
        nakamaPic(n, 84),
        h("span", { class: "isho-state", html: t(on ? "nakama.taking" : "nakama.take", g) }),
      );
    };
    panel.replaceChildren(
      h("h2", { html: t("isho.cloth", g) }),
      h(
        "div",
        { class: "isho-list" },
        cloth(null, t("isho.base", g)),
        owned.map((id, i) => cloth(id, t("isho.name", g, { n: i + 1 }))),
        Array.from({ length: MAX_COSTUMES - owned.length }, (_, i) => locked(t("isho.locked", g, { lv: (owned.length + i + 1) * COSTUME_EVERY }))),
      ),
      h("h2", { html: t("nakama.title", g) }),
      h("div", { class: "isho-list" }, COMPANION_COSTS.map((_, i) => friend(i + 1))),
    );
  }

  el.append(root);
  document.documentElement.classList.add("no-scroll");
  draw();
  pose();
  place(true);
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => place()) : null;
  ro?.observe(root);
}
