// はじめの画面：だれが遊ぶかを選ぶ
import { h } from "./dom.js";
import { t } from "../strings.js";
import { heroEl } from "./hero.js";
import { levelOf } from "../level.js";
import { gearButton } from "./gear.js";

export function mount(el, ctx) {
  el.append(
    h(
      "div",
      { class: "page page-profiles" },
      h("h1", { class: "app-title", text: "ゆめやま" }),
      h("p", { class: "lead", html: t("profiles.who", 1) }),
      h(
        "div",
        { class: "profile-list" },
        ctx.state.profiles.map((p) =>
          h(
            "button",
            {
              class: "profile-card",
              type: "button",
              onClick: () => {
                ctx.setProfile(p.id);
                ctx.go("home");
              },
            },
            heroEl(p.id, p.costume, 130),
            h("span", { class: "profile-name", text: p.name }),
            h("span", {
              class: "profile-level",
              text: `Lv. ${levelOf(p.units, p.levelFloor).level}`,
            }),
          ),
        ),
      ),
      gearButton(ctx),
    ),
  );
}
