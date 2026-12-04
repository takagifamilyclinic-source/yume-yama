// バッジずかん：全単元の埋まり具合を一覧で見る
import { h } from "./dom.js";
import { t, unitLabel } from "../strings.js";
import { page, badgeChip } from "./common.js";
import { needText } from "./play.js";
import { unitsOf, GRADES, subjectsFor } from "../units.js";
import { badgeOf } from "../badge.js";

const LEGEND = [
  "gold",
  "silver",
  "bronze",
  "mastered",
  "weak",
  "tried",
  "soon",
];

export function mount(el, ctx, params = {}) {
  const p = ctx.profile();
  const g = p.grade;
  const SUBJECTS = subjectsFor(g);
  let subject = SUBJECTS.includes(params.subject) ? params.subject : SUBJECTS[0];
  let selected = null;

  const tabs = h("div", { class: "tabs", role: "tablist" });
  const grid = h("div", {});
  const detail = h("div", { class: "detail-slot" });

  function drawDetail() {
    detail.replaceChildren();
    if (!selected) return;
    const u = selected;
    const rec = p.units[u.id];
    const badge = u.available ? badgeOf(rec).badge : "soon";
    detail.append(
      h(
        "div",
        { class: "detail", role: "dialog", "aria-label": unitLabel(u, g) },
        h("h2", { text: unitLabel(u, g) }),
        badgeChip(badge, g, true, 64),
        u.available
          ? h("p", { class: "lead", html: needText(rec, g, ctx.today()) })
          : null,
        h(
          "div",
          { class: "btn-row" },
          h("button", {
            class: "big-btn",
            type: "button",
            html: t("zukan.close", g),
            onClick: () => {
              selected = null;
              drawDetail();
            },
          }),
          u.available
            ? h("button", {
                class: "big-btn primary",
                type: "button",
                html: t("zukan.go", g),
                onClick: () => ctx.go("play", { unitId: u.id }),
              })
            : null,
        ),
      ),
    );
    detail.firstChild.scrollIntoView({ block: "nearest" });
  }

  function draw() {
    tabs.replaceChildren(
      ...SUBJECTS.map((sub) =>
        h("button", {
          class: "tab" + (sub === subject ? " is-current" : ""),
          type: "button",
          role: "tab",
          "aria-selected": String(sub === subject),
          html: t(`subject.${sub}`, g),
          onClick: () => {
            subject = sub;
            selected = null;
            draw();
            drawDetail();
          },
        }),
      ),
    );
    grid.replaceChildren(
      ...GRADES.map((grade) => {
        const units = unitsOf(grade, subject);
        return h(
          "section",
          { class: "zukan-row" },
          h("h2", { html: t("pick.grade", g, { g: grade }) }),
          h(
            "div",
            { class: "zukan-cells" },
            units.map((u) => {
              const badge = u.available ? badgeOf(p.units[u.id]).badge : "soon";
              return h(
                "button",
                {
                  class: `zukan-cell cell-${badge}`,
                  type: "button",
                  onClick: () => {
                    selected = u;
                    drawDetail();
                  },
                },
                badgeChip(badge, g),
                h("span", { class: "zukan-name", text: unitLabel(u, g) }),
              );
            }),
          ),
        );
      }),
    );
  }
  draw();

  el.append(
    page(
      ctx,
      "zukan",
      t("nav.zukan", g),
      tabs,
      h(
        "div",
        { class: "legend" },
        LEGEND.map((b) => badgeChip(b, g, true)),
      ),
      detail,
      grid,
    ),
  );
}
