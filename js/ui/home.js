// ホーム
import { h } from "./dom.js";
import { t, unitLabel } from "../strings.js";
import { heroEl } from "./hero.js";
import { page } from "./common.js";
import { gearButton } from "./gear.js";
import { levelOf, LEVEL_PER_GRADE } from "../level.js";
import { rollDaily, gradeDue } from "../state.js";
import { streakView, companionView } from "../daily.js";
import { nextGoldDate } from "../badge.js";
import { chestPic, shardPic, nakamaPic } from "./pic.js";
import { placementTargets } from "../placement.js";
import { unitById, SUBJECTS } from "../units.js";

const SLOT_NO = { warm: "1", main: "2", extra: "3" };

function questCard(ctx, q) {
  const p = ctx.profile();
  const g = p.grade;
  const unit = unitById(q.unitId);
  const gold = q.slot === "main" ? nextGoldDate(p.units[q.unitId]) : null;
  const note =
    q.slot === "main" && gold && gold <= ctx.today()
      ? t("quest.boss", g)
      : q.slot === "main" && p.daily.back
        ? t("quest.back", g)
        : null;
  return h(
    "button",
    {
      class: `quest-card quest-${q.slot}` + (q.done ? " is-done" : ""),
      type: "button",
      onClick: () =>
        ctx.go("play", { unitId: q.unitId, quest: q.slot, n: q.n }),
    },
    h("span", { class: "quest-no", text: q.done ? "✔" : SLOT_NO[q.slot] }),
    h(
      "span",
      { class: "quest-body" },
      h("span", { class: "quest-kind", html: t(`quest.${q.slot}`, g) }),
      h("span", { class: "quest-unit", text: unitLabel(unit, g) }),
      note ? h("span", { class: "quest-note", html: note }) : null,
    ),
    h("span", {
      class: "quest-n",
      html: q.done ? t("quest.done", g) : t("quest.n", g, { n: q.n }),
    }),
  );
}

function questSection(ctx) {
  const p = ctx.profile();
  const g = p.grade;
  const st = streakView(p.streak, ctx.today());
  const left = p.daily.quests.filter((q) => !q.done).length;
  const cv = companionView(p.shards);
  return h(
    "section",
    { class: "quests" },
    gradeDue(p, ctx.today())
      ? h("p", { class: "grade-note", role: "status", html: t("home.gradeAsk", g) })
      : null,
    h(
      "div",
      { class: "quests-head" },
      h("h2", { html: t("quest.title", g) }),
      h("span", {
        class: "streak" + (st.count > 0 ? " is-on" : ""),
        html:
          st.count > 0
            ? t("quest.streak", g, { n: st.count })
            : t("quest.streak0", g),
      }),
      st.tickets > 0
        ? h("span", {
            class: "tickets",
            html: t("quest.tickets", g, { n: st.tickets }),
          })
        : null,
    ),
    p.daily.quests.map((q) => questCard(ctx, q)),
    h(
      "div",
      { class: "chest-row" + (p.daily.chest ? " is-open" : "") },
      chestPic(p.daily.chest, 72),
      h(
        "div",
        { class: "chest-text" },
        h("p", {
          class: "chest-line",
          html: p.daily.chest
            ? t("quest.chestOpen", g)
            : t("quest.chestLeft", g, { n: left }),
        }),
        h(
          "p",
          { class: "shard-line" },
          shardPic(26),
          h("span", {
            html:
              cv.need > 0
                ? t("quest.shards", g, { have: cv.have, need: cv.need })
                : t("quest.shardsAll", g),
          }),
        ),
        cv.need > 0
          ? h(
              "span",
              { class: "bar shard-bar", "aria-hidden": "true" },
              h("span", {
                class: "bar-fill bar-shard",
                style: `width:${(cv.have / cv.need) * 100}%`,
              }),
            )
          : null,
      ),
    ),
  );
}

export function mount(el, ctx) {
  // その日の最初に開いたとき、クエストを決めて保存する
  const rolled = rollDaily(ctx.state, ctx.profileId, ctx.today());
  if (rolled !== ctx.state) ctx.commit(rolled);
  const p = ctx.profile();
  const g = p.grade;
  const lv = levelOf(p.units, p.levelFloor);
  // 棒の満タンは「今の学年の次の学年まで」
  const barMax = Math.min(6, g + 1) * LEVEL_PER_GRADE;
  const hasPlacement = placementTargets(p).length > 0;

  el.append(
    page(
      ctx,
      "home",
      null,
      h(
        "section",
        { class: "home-top" },
        h(
          "div",
          { class: "home-stage" },
          h("img", { class: "backdrop", alt: "", src: "./assets/bg-home.webp" }),
          heroEl(p.id, p.costume, 132),
          p.companion
            ? h(
                "div",
                { class: "home-nakama" },
                nakamaPic(Number(p.companion.slice(1)), 64),
              )
            : null,
        ),
        h(
          "div",
          { class: "home-status" },
          h("div", { class: "home-name", text: p.name }),
          h(
            "div",
            { class: "level" },
            h("span", { class: "level-label", html: t("home.level", g) }),
            h("span", { class: "level-num", text: String(lv.level) }),
          ),
          SUBJECTS.map((sub) =>
            h(
              "div",
              { class: "bar-row" },
              h("span", { class: "bar-label", html: t(`subject.${sub}`, g) }),
              h(
                "span",
                {
                  class: "bar",
                  role: "img",
                  "aria-label": `${lv.bySubject[sub]} / ${barMax}`,
                },
                h("span", {
                  class: `bar-fill bar-${sub}`,
                  style: `width:${Math.min(100, (lv.bySubject[sub] / barMax) * 100)}%`,
                }),
              ),
              h("span", { class: "bar-num", text: String(lv.bySubject[sub]) }),
            ),
          ),
        ),
      ),
      hasPlacement
        ? h("button", {
            class: "banner",
            type: "button",
            html: t("home.placement", g),
            onClick: () => ctx.go("pick", { placement: true }),
          })
        : null,
      questSection(ctx),
      h(
        "div",
        { class: "home-foot" },
        h("button", {
          class: "link-btn",
          type: "button",
          html: t("home.switch", g),
          onClick: () => {
            ctx.setProfile(null);
            ctx.go("profiles");
          },
        }),
        gearButton(ctx),
      ),
    ),
  );
}
