// 画面で共通に使う部品
import { h } from "./dom.js";
import { t } from "../strings.js";
import { medal, navIcon } from "./art.js";

const MEDAL_ART = new Set(["bronze", "silver", "gold", "mastered"]);

export const BADGE_MARK = {
  none: "",
  tried: "△",
  weak: "!",
  bronze: "●",
  silver: "◆",
  gold: "★",
  mastered: "✓",
  soon: "…",
};

// バッジの丸い印（色と形の両方で区別する）
export function badgeChip(badge, grade, withLabel = false, size = 36) {
  const el = h(
    "span",
    { class: `badge badge-${badge}` },
    h(
      "span",
      { class: "badge-mark" },
      MEDAL_ART.has(badge)
        ? h("img", {
            class: "medal",
            alt: "",
            width: size,
            src: `./assets/medal-${badge}.webp`,
          })
        : medal(badge, size),
    ),
  );
  if (withLabel)
    el.append(
      h("span", { class: "badge-label", html: t(`badge.${badge}`, grade) }),
    );
  return el;
}

// 下のナビ
export function navBar(ctx, current) {
  const p = ctx.profile();
  const items = [
    ["home", "nav.home"],
    ["pick", "nav.map"],
    ["zukan", "nav.zukan"],
    ...(p.showYama ? [["yama", "nav.yama"]] : []),
    ["isho", "nav.isho"],
  ];
  return h(
    "nav",
    { class: "nav" },
    items.map(([route, key]) =>
      h(
        "button",
        {
          class: "nav-item" + (route === current ? " is-current" : ""),
          type: "button",
          "aria-current": route === current ? "page" : null,
          onClick: () => ctx.go(route),
        },
        h("span", { class: "nav-icon" }, navIcon(route)),
        h("span", { class: "nav-label", html: t(key, p.grade) }),
      ),
    ),
  );
}

export function page(ctx, current, titleHtml, ...kids) {
  return h(
    "div",
    { class: "page" },
    titleHtml ? h("h1", { class: "page-title", html: titleHtml }) : null,
    h("main", { class: "page-body" }, kids),
    navBar(ctx, current),
  );
}
