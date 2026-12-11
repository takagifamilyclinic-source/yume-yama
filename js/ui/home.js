// ホーム
import { h } from "./dom.js";
import { t, unitLabel } from "../strings.js";
import { heroEl } from "./hero.js";
import { page } from "./common.js";
import { gearButton } from "./gear.js";
import { levelOf, LEVEL_PER_GRADE } from "../level.js";
import { rollDaily, gradeDue } from "../state.js";
import {
  streakView,
  companionView,
  pickMore,
  MORE_REWARDS,
  MORE_SIZE,
} from "../daily.js";
import { nextGoldDate } from "../badge.js";
import { chestPic, shardPic, nakamaPic } from "./pic.js";
import { placementTargets } from "../placement.js";
import { unitById, unitsOf, GRADES, subjectsFor } from "../units.js";
import { coinsFor } from "../crane-link.js";

const SLOT_NO = { warm: "1", main: "2", extra: "3" };

// ごほうびのクレーンゲーム（crane/）。クエストを終えた分だけコインがたまる。数えるのは crane-link.js
function craneButton(ctx) {
  const p = ctx.profile();
  const g = p.grade;
  let coins = 0;
  try {
    coins = coinsFor(window.localStorage, p.id, ctx.today());
  } catch {
    coins = 0;
  }
  return h(
    "a",
    {
      class: `crane-btn${coins > 0 ? " has" : ""}`,
      href: `./crane/?p=${encodeURIComponent(p.id)}`,
    },
    h("span", { class: "crane-name", html: t("home.crane", g) }),
    h("span", { class: "crane-coins" }, h("i", { class: "crane-coin" }), h("span", { html: t("home.craneCoins", g, { n: coins }) })),
    coins > 0 ? null : h("span", { class: "crane-hint", html: t("home.craneHint", g) }),
  );
}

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

// 宝箱のあと：何回でもできる「つづき」
function moreCard(ctx) {
  const p = ctx.profile();
  const g = p.grade;
  const done = p.daily.more ?? 0;
  const unit = pickMore(p, ctx.today(), done);
  if (!unit) return null;
  const left = Math.max(0, MORE_REWARDS - done);
  return h(
    "button",
    {
      class: "quest-card quest-more",
      type: "button",
      onClick: () =>
        ctx.go("play", { unitId: unit.id, quest: "more", n: MORE_SIZE }),
    },
    h("span", { class: "quest-no", text: "+" }),
    h(
      "span",
      { class: "quest-body" },
      h("span", { class: "quest-kind", html: t("quest.more", g) }),
      h("span", { class: "quest-unit", text: unitLabel(unit, g) }),
      h("span", {
        class: "quest-note",
        html:
          left > 0
            ? t("quest.moreLeft", g, { n: left })
            : t("quest.moreFree", g),
      }),
    ),
    h("span", { class: "quest-n", html: t("quest.n", g, { n: MORE_SIZE }) }),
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
      ? h("p", {
          class: "grade-note",
          role: "status",
          html: t("home.gradeAsk", g),
        })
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
    p.daily.chest ? moreCard(ctx) : null,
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
  // 棒の満タンは「今の学年の次の学年まで」（理科・社会は 3年からの 学年の数で）
  const barMaxOf = (sub) =>
    GRADES.filter(
      (gr) => gr <= Math.min(6, g + 1) && unitsOf(gr, sub).some((u) => u.available),
    ).length * LEVEL_PER_GRADE;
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
          h("img", {
            class: "backdrop",
            alt: "",
            src: "./assets/bg-home.webp",
          }),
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
          subjectsFor(g).map((sub) => {
            const barMax = barMaxOf(sub) || 1;
            return h(
              "div",
              { class: "bar-row" },
              h("span", { class: "bar-label", html: t(`subject.${sub}`, g) }),
              h(
                "span",
                {
                  class: "bar",
                  role: "img",
                  "aria-label": `${lv.bySubject[sub] ?? 0} / ${barMax}`,
                },
                h("span", {
                  class: `bar-fill bar-${sub}`,
                  style: `width:${Math.min(100, ((lv.bySubject[sub] ?? 0) / barMax) * 100)}%`,
                }),
              ),
              h("span", { class: "bar-num", text: String(lv.bySubject[sub] ?? 0) }),
            );
          }),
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
      craneButton(ctx),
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
