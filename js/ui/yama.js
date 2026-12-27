// ゆめのやま：目標の高さと、今いる高さ（幅のある帯）を山の絵で見せる。
// 届いた・届かないの判定は出さない。必ず「つぎの いっぽ」と但し書きを添える。
import { h } from "./dom.js";
import { mountainPhoto } from "./art.js";
import { heroSrc } from "./hero.js";
import { t, unitLabel } from "../strings.js";
import { navBar } from "./common.js";
import { yamaView } from "../yama.js";
import { unitById } from "../units.js";

// 何人に1人か → こども向けの言い方
export function oneInText(oneIn, grade) {
  if (oneIn < 2) return t("yama.tenOf", grade, { n: Math.round(10 / oneIn) });
  return t("yama.oneIn", grade, { n: Math.round(oneIn) });
}

export function bandText(lo, hi, grade) {
  const a = Math.max(1, Math.round(lo));
  const b = Math.max(a, Math.round(hi));
  if (b < 2) return t("yama.tenOf", grade, { n: Math.round(10 / lo) });
  if (a === b) return t("yama.oneIn", grade, { n: a });
  return t("yama.band", grade, { lo: a, hi: b });
}

export function mount(el, ctx) {
  const p = ctx.profile();
  const g = p.grade;
  const view = yamaView(p, ctx.today());
  if (!view.show) {
    ctx.go("home");
    return;
  }

  const stepBtn = (key, unitId) =>
    unitId
      ? h("button", {
          class: `next-card next-${key}`,
          type: "button",
          html: t(`home.${key}`, g, { unit: unitLabel(unitById(unitId), g) }),
          onClick: () => ctx.go("play", { unitId }),
        })
      : null;
  const steps = [
    stepBtn("nearGold", view.next.nearGold),
    stepBtn("weak", view.next.weak),
    !view.next.nearGold && !view.next.weak
      ? stepBtn("fresh", view.next.fresh)
      : null,
  ].filter(Boolean);

  const routeItem = (labelKey, valueNode) =>
    h(
      "li",
      {},
      h("span", { class: "route-label", html: t(labelKey, g) }),
      valueNode,
    );
  const unset = () =>
    h("span", { class: "route-unset", html: t("yama.unset", g) });

  const photo = mountainPhoto(
    view,
    {
      aria: "ゆめのやま",
      tick10: t("yama.oneIn", g, { n: 10 }).replace(/ /g, ""),
      tick100: t("yama.oneIn", g, { n: 100 }).replace(/ /g, ""),
    },
    heroSrc(p.id, p.costume),
  );
  const goal = h(
    "div",
    { class: "info-card info-goal" },
    h("h2", { html: "⚑ " + t("yama.goal", g) }),
    view.goal
      ? [
          h("p", { class: "info-name", text: g <= 2 ? view.goal.kana : view.goal.name }),
          h("p", { class: "info-num", html: `${t("yama.sameAge", g)} <span>${oneInText(view.goal.oneIn, g)}</span>` }),
        ]
      : h("p", { class: "lead", html: t("yama.noGoal", g) }),
  );
  const now = h(
    "div",
    { class: "info-card info-now" },
    h("h2", { html: "▮ " + t("yama.now", g) }),
    view.position
      ? [
          h("p", { class: "info-num", html: bandText(view.position.loOneIn, view.position.hiOneIn, g) }),
          h("p", { class: "info-note", html: t("yama.bandLabel", g) }),
          h("p", { class: "info-note", text: `（${view.position.testName}）` }),
        ]
      : [
          h("p", { class: "info-num", html: t("yama.notMeasured", g) }),
          h("p", { class: "info-note", html: t("yama.howMeasure", g) }),
        ],
    view.flags.map((f) =>
      h("p", {
        class: "info-flag",
        html: "⚐ " + t(`yama.flag.${f.flag}`, g, { name: t(`kentei.${f.type}`, g), kyu: f.kyu }),
      }),
    ),
  );
  const route = h(
    "section",
    { class: "route" },
    h("h2", { html: t("yama.route", g) }),
    h(
      "ol",
      { class: "route-list" },
      routeItem("yama.hs", view.waypoints.highSchool ? h("span", { text: view.waypoints.highSchool }) : unset()),
      routeItem("yama.uni", view.goal ? h("span", { text: g <= 2 ? view.goal.kana : view.goal.name }) : unset()),
      routeItem("yama.job", view.waypoints.job ? h("span", { text: g <= 2 ? view.waypoints.jobKana : view.waypoints.job }) : unset()),
    ),
  );
  el.append(
    h(
      "div",
      { class: "world is-book is-yama" },
      h("div", { class: "yama-photo" }, photo),
      h(
        "section",
        { class: "bk-panel" },
        h("h1", { class: "bk-title", html: t("nav.yama", g) }),
        h("div", { class: "yama-info" }, goal, now),
        h(
          "p",
          { class: "caveat" },
          h("span", { html: t("yama.caveat", g) }),
          view.goal && view.position ? h("span", { class: "caveat-sub", html: t("yama.ruler", g) }) : null,
        ),
        steps.length ? h("section", { class: "next" }, h("h2", { html: t("home.next", g) }), steps) : null,
        route,
      ),
      navBar(ctx, "yama"),
    ),
  );
  document.documentElement.classList.add("no-scroll");
}
