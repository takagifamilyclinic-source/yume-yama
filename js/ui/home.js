// ホーム。うしろは 山の けしき（主人公が いまいる マス）、その上に きょうの クエスト。
import { h } from "./dom.js";
import { t, unitLabel, softLabel } from "../strings.js";
import { heroEl } from "./hero.js";
import { navBar } from "./common.js";
import { gearButton } from "./gear.js";
import { bgmButton } from "./bgm.js";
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
import { dueNotes, nextNoteIn, NOTE_SIZE } from "../notebook.js";
import { chestPic, shardPic, nakamaPic, enemyPic } from "./pic.js";
import { placementTargets } from "../placement.js";
import { unitById, unitsOf, GRADES, subjectsFor } from "../units.js";
import { coinsFor } from "../crane-link.js";
import { fieldFor } from "./field.js";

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
      class: `hm-btn hm-crane${coins > 0 ? " has" : ""}`,
      href: `./crane/?p=${encodeURIComponent(p.id)}`,
    },
    h("i", { class: "crane-coin" }),
    h(
      "span",
      { class: "hm-btn-body" },
      h("b", { html: t("home.crane", g) }),
      h("small", { html: coins > 0 ? t("home.craneCoins", g, { n: coins }) : t("home.craneNone", g) }),
    ),
  );
}

// まちがいノート：きょう 出す分が あれば 目立たせる
function noteButton(ctx) {
  const p = ctx.profile();
  const g = p.grade;
  const due = dueNotes(p.notes, ctx.today()).length;
  const wait = nextNoteIn(p.notes, ctx.today());
  const n = Math.min(due, NOTE_SIZE);
  return h(
    "button",
    {
      class: "hm-btn hm-note" + (due ? " has" : ""),
      type: "button",
      disabled: !due,
      onClick: () => ctx.go("play", { note: true }),
    },
    h("i", { class: "note-mark", "aria-hidden": "true" }),
    h(
      "span",
      { class: "hm-btn-body" },
      h("b", { html: t("note.title", g) }),
      h("small", {
        html: due ? t("note.due", g, { n }) : wait ? t("note.wait", g, { n: wait }) : t("note.none", g),
      }),
    ),
  );
}

function questCard(ctx, q) {
  const p = ctx.profile();
  const g = p.grade;
  const unit = unitById(q.unitId);
  const gold = q.slot === "main" ? nextGoldDate(p.units[q.unitId]) : null;
  const boss = Boolean(q.slot === "main" && gold && gold <= ctx.today());
  const note = boss
    ? t("quest.boss", g)
    : q.slot === "main" && p.daily.back
      ? t("quest.back", g)
      : null;
  return h(
    "button",
    {
      class: `quest-card quest-${q.slot}` + (q.done ? " is-done" : "") + (boss ? " is-boss" : ""),
      type: "button",
      onClick: () =>
        ctx.go("play", { unitId: q.unitId, quest: q.slot, n: q.n }),
    },
    h("span", { class: "quest-pic" }, enemyPic(unit.grade, unit.subject, boss, 62)),
    h(
      "span",
      { class: "quest-body" },
      h("span", { class: "quest-kind", html: t(`quest.${q.slot}`, g) }),
      h("span", { class: "quest-unit", text: softLabel(unitLabel(unit, g)) }),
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
    h("span", { class: "quest-pic" }, enemyPic(unit.grade, unit.subject, false, 62)),
    h(
      "span",
      { class: "quest-body" },
      h("span", { class: "quest-kind", html: t("quest.more", g) }),
      h("span", { class: "quest-unit", text: softLabel(unitLabel(unit, g)) }),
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
    { class: "hm-panel" },
    gradeDue(p, ctx.today())
      ? h("p", {
          class: "grade-note",
          role: "status",
          html: t("home.gradeAsk", g),
        })
      : null,
    placementTargets(p).length > 0
      ? h("button", {
          class: "hm-check",
          type: "button",
          html: t("home.placement", g),
          onClick: () => ctx.go("pick", { placement: true }),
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

function meCard(ctx) {
  const p = ctx.profile();
  const g = p.grade;
  const lv = levelOf(p.units, p.levelFloor);
  // 棒の満タンは「今の学年の次の学年まで」（理科・社会は 3年からの 学年の数で）
  const barMaxOf = (sub) =>
    GRADES.filter(
      (gr) => gr <= Math.min(6, g + 1) && unitsOf(gr, sub).some((u) => u.available),
    ).length * LEVEL_PER_GRADE;
  return h(
    "section",
    { class: "hm-me" },
    h(
      "div",
      { class: "hm-me-top" },
      h("span", { class: "hm-lv" }, h("small", { html: t("home.level", g) }), h("b", { text: String(lv.level) })),
      h("span", { class: "hm-name", text: p.name }),
    ),
    h(
      "div",
      { class: "hm-bars" },
      subjectsFor(g).map((sub) => {
        const max = barMaxOf(sub) || 1;
        const v = lv.bySubject[sub] ?? 0;
        return h(
          "div",
          { class: "bar-row" },
          h("span", { class: "bar-label", html: t(`subject.${sub}`, g) }),
          h(
            "span",
            { class: "bar", role: "img", "aria-label": `${v} / ${max}` },
            h("span", { class: `bar-fill bar-${sub}`, style: `width:${Math.min(100, (v / max) * 100)}%` }),
          ),
          h("span", { class: "bar-num", text: String(v) }),
        );
      }),
    ),
    h(
      "div",
      { class: "hm-me-foot" },
      h("button", {
        class: "hm-switch",
        type: "button",
        html: t("home.switch", g),
        onClick: () => {
          ctx.setProfile(null);
          ctx.go("profiles");
        },
      }),
      bgmButton(),
      gearButton(ctx),
    ),
  );
}

export function mount(el, ctx) {
  // その日の最初に開いたとき、クエストを決めて保存する
  const rolled = rollDaily(ctx.state, ctx.profileId, ctx.today());
  if (rolled !== ctx.state) ctx.commit(rolled);
  const p = ctx.profile();
  const f = fieldFor(ctx, "math");
  const slot = h("div", { class: "world-slot" }, f.el);
  const panel = questSection(ctx);
  const me = meCard(ctx);
  const side = h("div", { class: "hm-side" }, noteButton(ctx), craneButton(ctx));
  const nav = navBar(ctx, "home");
  const root = h("div", { class: "world is-home" }, slot, me, side, panel, nav);
  el.append(root);
  document.documentElement.classList.add("no-scroll");

  // 主人公は、紙に かくれない所（左・上）に 立つ
  const rect = () => {
    const W = root.clientWidth;
    const H = root.clientHeight;
    const x = panel.offsetLeft;
    if (x > W * 0.3) return { x: 0, y: 40, w: x, h: H - 110 };
    const l = me.offsetLeft + me.offsetWidth;
    const r = side.offsetLeft;
    const bottom = panel.offsetTop;
    if (r - l > 190) return { x: l, y: 10, w: r - l, h: Math.max(120, bottom - 10) };
    const [low, right] = [me, side].map((q) => q.offsetTop + q.offsetHeight);
    // スマホ：自分の ふだの 下（右の ふだの 下より 広い）に 立つ。足もとと なかまが 紙の すぐ 上に くる 大きさで
    const free = bottom - low;
    if (low < right && free > 40) {
      const tall = Math.min(84, Math.max(44, free - 16)); // 主人公の 背たけ
      const h = tall / 0.36;
      return { x: me.offsetLeft + me.offsetWidth * 0.76 - W / 2, y: bottom - 8 - h * 0.69, w: W, h };
    }
    const top = Math.max(low, right) - 24;
    return { x: 0, y: top, w: W, h: Math.max(110, bottom - top) };
  };
  // 紙と 下の ボタンに かくれる 所（そこの 花や 木は 描かない。かどの まるみの 分だけ 内がわ）
  const papers = () =>
    [panel, nav].map((q) => {
      const b = q.getBoundingClientRect();
      return { x: b.x + 8, y: b.y + 8, w: b.width - 16, h: b.height - 16 };
    });
  const seen = f.view;
  f.ready.then((v) => {
    if (!root.isConnected) return;
    if (!v) {
      // 3Dが 使えない端末：絵の けしきと 主人公
      root.classList.add("is-flat");
      f.el.replaceChildren(
        h(
          "div",
          { class: "hm-flat" },
          heroEl(p.id, p.costume, 190),
          p.companion ? nakamaPic(Number(p.companion.slice(1)), 84) : null,
        ),
      );
      return;
    }
    v.on.pick = null;
    v.on.zone = null;
    v.frame(rect(), !seen);
    v.mode("home", !seen);
    v.cover(papers());
    v.goTo(f.here, !seen);
    slot.addEventListener("click", () => v.hop());
  });
  const again = () => {
    f.view?.frame(rect());
    f.view?.cover(papers());
  };
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(again) : null;
  ro?.observe(root);
  ro?.observe(panel);
}
