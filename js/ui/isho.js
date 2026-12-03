// いしょう：レベル5ごとに手に入る衣装を着せ替える（第1段は色ちがいの仮の絵）
import { h } from "./dom.js";
import { t } from "../strings.js";
import { page } from "./common.js";
import { heroEl } from "./hero.js";
import {
  levelOf,
  costumesUnlocked,
  COSTUME_EVERY,
  MAX_COSTUMES,
} from "../level.js";
import { updateProfile } from "../state.js";
import { companionView, COMPANION_COSTS } from "../daily.js";
import { nakamaPic } from "./pic.js";

const SHOW_AHEAD = 3; // まだの衣装を、いくつ先まで見せるか

export function mount(el, ctx) {
  const p = ctx.profile();
  const g = p.grade;
  const level = levelOf(p.units, p.levelFloor).level;
  const owned = costumesUnlocked(level);
  const ahead = Math.min(SHOW_AHEAD, MAX_COSTUMES - owned.length);
  const locked = Array.from({ length: ahead }, (_, i) => {
    const lv = (owned.length + i + 1) * COSTUME_EVERY;
    return { id: `c${String(lv).padStart(2, "0")}`, lv };
  });

  const card = (id, labelHtml) => {
    const wearing = (p.costume ?? null) === id;
    return h(
      "div",
      { class: "isho-card" + (wearing ? " is-wearing" : "") },
      heroEl(p.id, id, 104),
      h("span", { class: "isho-name", html: labelHtml }),
      h("button", {
        class: "big-btn" + (wearing ? "" : " primary"),
        type: "button",
        disabled: wearing,
        html: t(wearing ? "isho.wearing" : "isho.wear", g),
        onClick: () => {
          ctx.commit(updateProfile(ctx.state, p.id, { costume: id }));
          ctx.go("isho");
        },
      }),
    );
  };

  const cv = companionView(p.shards);
  const nakama = COMPANION_COSTS.map((_, i) => {
    const n = i + 1;
    const id = `n${n}`;
    if (n > cv.owned)
      return h(
        "div",
        { class: "isho-card is-locked" },
        h("div", { class: "isho-lock", "aria-hidden": "true" }, h("span", { text: "?" })),
        h("span", {
          class: "isho-name",
          html:
            n === cv.owned + 1
              ? t("nakama.next", g, { n: cv.need - cv.have })
              : t("nakama.later", g),
        }),
      );
    const taking = p.companion === id;
    return h(
      "div",
      { class: "isho-card nakama-card" + (taking ? " is-wearing" : "") },
      nakamaPic(n, 96),
      h("button", {
        class: "big-btn" + (taking ? "" : " primary"),
        type: "button",
        html: t(taking ? "nakama.leave" : "nakama.take", g),
        onClick: () => {
          ctx.commit(
            updateProfile(ctx.state, p.id, { companion: taking ? null : id }),
          );
          ctx.go("isho");
        },
      }),
      taking ? h("span", { class: "isho-name", html: t("nakama.taking", g) }) : null,
    );
  });

  el.append(
    page(
      ctx,
      "isho",
      t("nav.isho", g),
      h(
        "div",
        { class: "isho-list" },
        card(null, t("isho.base", g)),
        owned.map((id, i) => card(id, t("isho.name", g, { n: i + 1 }))),
        locked.map(({ id, lv }) =>
          h(
            "div",
            { class: "isho-card is-locked" },
            h("div", { class: "isho-lock", "aria-hidden": "true" }, h("span", { text: "?" })),
            h("span", {
              class: "isho-name",
              html: t("isho.locked", g, { lv }),
            }),
          ),
        ),
      ),
      h("h2", { html: t("nakama.title", g) }),
      h("div", { class: "isho-list" }, nakama),
    ),
  );
}
