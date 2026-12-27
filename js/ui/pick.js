// 山のぼりの地図（単元えらび）。はじめのチェックの入口もここ。
// ふもと（1年）から ちょう上（6年）へ続く1本の道。カギはかけない。
import { h } from "./dom.js";
import { t, unitLabel, softLabel, dateLabel } from "../strings.js";
import { page, badgeChip, navBar } from "./common.js";
import { needText } from "./play.js";
import { subjectsFor } from "../units.js";
import { placementTargets } from "../placement.js";
import { buildUnitSession } from "../session.js";
import { fieldFor } from "./field.js";
import { drawFlatMap } from "./flatmap.js";
import { enemyPic } from "./pic.js";
import { enemyOf } from "../enemies.js";
import { figHTML } from "./fig.js";
import { rich } from "./rich.js";
import { kanjiTiles } from "./kanji-tiles.js";

function placementView(ctx) {
  const p = ctx.profile();
  const g = p.grade;
  return [
    h("p", { class: "lead", html: t("placement.intro", g) }),
    h("p", { class: "coin-rule", html: t("coin.ruleCheck", g) }),
    h(
      "div",
      { class: "placement-list" },
      placementTargets(p).map(({ grade, subject }) =>
        h("button", {
          class: "big-btn",
          type: "button",
          html: t("placement.item", g, {
            g: grade,
            s: t(`subject.${subject}`, g),
          }),
          onClick: () => ctx.go("play", { placement: { grade, subject } }),
        }),
      ),
    ),
  ];
}

// どんな問題が 出るかの 見本
function preview(ctx, unit) {
  if (unit.subject === "kanji")
    return h(
      "div",
      { class: "peek-kanji" },
      kanjiTiles(ctx, unit, { route: "pick", params: { subject: "kanji", grade: unit.grade } }),
      h("p", { html: t("renshu.peek", ctx.profile().grade) }),
    );
  let q;
  try {
    [q] = buildUnitSession(unit.id, 1);
  } catch {
    return null;
  }
  return h(
    "div",
    { class: "peek" },
    h("p", { html: rich(q.text) }),
    q.fig ? h("div", { class: "peek-fig", html: figHTML(q.fig) }) : null,
    q.cfig ? h("div", { class: "peek-pics" }, q.cfig.map((f) => h("div", { html: figHTML(f) }))) : null,
  );
}

export function mount(el, ctx, params = {}) {
  const p = ctx.profile();
  const g = p.grade;

  if (params.placement && placementTargets(p).length > 0) {
    el.append(page(ctx, "pick", t("placement.title", g), placementView(ctx)));
    return;
  }

  const SUBJECTS = subjectsFor(g);
  let subject = SUBJECTS.includes(params.subject) ? params.subject : SUBJECTS[0];
  let field = null;
  let view = null;

  const slot = h("div", { class: "world-slot" });
  const tabs = h("div", { class: "world-tabs", role: "tablist" });
  const rail = h("div", { class: "world-rail" });
  const sheet = h("section", { class: "world-sheet", hidden: true });
  const hereBtn = h("button", {
    class: "world-here",
    type: "button",
    html: t("map.toMe", g),
    onClick: () => {
      closeSheet();
      view?.goTo(field.here);
    },
  });
  const root = h(
    "div",
    { class: "world is-map" },
    slot,
    tabs,
    placementTargets(p).length > 0
      ? h("button", {
          class: "world-check",
          type: "button",
          html: t("home.placement", g),
          onClick: () => ctx.go("pick", { placement: true }),
        })
      : null,
    rail,
    hereBtn,
    sheet,
    navBar(ctx, "pick"),
  );

  function closeSheet() {
    sheet.hidden = true;
    root.classList.remove("has-sheet");
    view?.frame(open3());
  }
  // 右の 学年ボタンの 分は あけておく
  const open3 = () => ({ x: 0, y: 0, w: root.clientWidth - 78, h: root.clientHeight - 40 });
  // 紙の となりの あいている所に、えらんだ マスが 来るように する
  function besideSheet() {
    const W = root.clientWidth;
    const H = root.clientHeight;
    const x = sheet.offsetLeft;
    const y = sheet.offsetTop;
    view?.frame(x > W * 0.3 ? { x: 0, y: 0, w: x, h: H } : { x: 0, y: 0, w: W, h: Math.max(160, y) });
  }

  function openSheet(node, i) {
    const isUnit = node.kind === "unit";
    const rec = isUnit ? p.units[node.unit.id] : null;
    const last = rec?.tries?.at(-1);
    const boss = !isUnit;
    const who = enemyOf(node.grade, subject, boss);
    sheet.replaceChildren(
      ...[
        h("button", {
          class: "sheet-close",
          type: "button",
          "aria-label": t("zukan.close", g).replace(/<[^>]+>/g, ""),
          text: "×",
          onClick: closeSheet,
        }),
        h("h2", {
          class: "sheet-title",
          html: isUnit ? null : t("map.gate", g, { g: node.grade }),
          text: isUnit ? softLabel(unitLabel(node.unit, g)) : null,
        }),
        h(
          "div",
          { class: "sheet-row" },
          h("div", { class: "sheet-enemy" }, enemyPic(node.grade, subject, boss, boss ? 104 : 84), h("span", { text: who.name })),
          h(
            "div",
            { class: "sheet-info" },
            isUnit && node.badge !== "none" && node.badge !== "weak" ? badgeChip(node.badge, g, true, 44) : null,
            h("p", {
              html: isUnit
                ? needText(rec, g, ctx.today())
                : node.date
                  ? t("map.gateDone", g, { date: dateLabel(node.date, g) })
                  : t("battle.gateNeed", g),
            }),
            last
              ? h("p", {
                  class: "sheet-last",
                  html: t("map.last", g, { c: last.c, n: last.n, date: dateLabel(last.d, g) }),
                })
              : null,
          ),
        ),
        isUnit ? h("p", { class: "peek-head", html: t(subject === "kanji" ? "map.peekKanji" : "map.peek", g) }) : null,
        isUnit ? preview(ctx, node.unit) : null,
        h("button", {
          class: "big-btn primary",
          type: "button",
          html: t(isUnit ? "map.start" : "map.gateStart", g),
          onClick: () =>
            ctx.go("play", isUnit ? { unitId: node.unit.id } : { gate: { grade: node.grade, subject } }),
        }),
        h("p", { class: "sheet-coin", html: t("coin.rule", g) }),
      ].filter(Boolean),
    );
    sheet.hidden = false;
    sheet.scrollTop = 0;
    root.classList.add("has-sheet");
    if (view && i !== undefined) {
      view.goTo(i);
      view.walkTo(i);
      besideSheet();
    }
    sheet.querySelector(".big-btn.primary").focus({ preventScroll: true });
  }

  function markGrade(z) {
    for (const b of rail.children) b.classList.toggle("is-now", Number(b.dataset.g) === z);
  }

  function open(sub) {
    subject = sub;
    sheet.hidden = true;
    root.classList.remove("has-sheet");
    tabs.replaceChildren(
      ...SUBJECTS.map((x) =>
        h("button", {
          class: "world-tab" + (x === sub ? " is-current" : ""),
          type: "button",
          role: "tab",
          "aria-selected": String(x === sub),
          html: t(`subject.${x}`, g),
          onClick: () => x !== subject && open(x),
        }),
      ),
    );
    field = fieldFor(ctx, sub);
    view = null;
    const f = field;
    const grades = [...new Set(f.nodes.map((n) => n.grade))].reverse();
    rail.replaceChildren(
      ...grades.map((x) =>
        h("button", {
          class: "rail-btn",
          type: "button",
          "data-g": String(x),
          html: t("map.grade", g, { g: x }),
          onClick: () => {
            closeSheet();
            view?.goGrade(x);
          },
        }),
      ),
    );
    slot.replaceChildren(f.el);
    const seen = f.view; // ホームから 来たときは、もう できている
    f.ready.then((v) => {
      if (f !== field || !root.isConnected) return;
      if (!v) {
        // 平らな地図
        root.classList.add("is-flat");
        const body = h("div", { class: "map-wrap" });
        f.el.replaceChildren(body);
        drawFlatMap(body, p, f, (n) => openSheet(n));
        return;
      }
      view = v;
      v.on.pick = (i) => openSheet(f.nodes[i], i);
      v.on.zone = markGrade;
      v.frame(open3(), !seen);
      v.mode("map", !seen);
      v.goTo(f.here, !seen);
      markGrade(v.zone || f.nodes[f.here].grade);
      // ずかんの「会いに 行く」から 来たときは、その学年へ
      if (params.grade && params.grade !== f.nodes[f.here].grade) {
        const to = params.grade;
        params.grade = null;
        setTimeout(() => f === field && root.isConnected && sheet.hidden && v.goGrade(to), 500);
      }
    });
  }

  el.append(root);
  document.documentElement.classList.add("no-scroll");
  open(subject);
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => (sheet.hidden ? closeSheet() : besideSheet())) : null;
  ro?.observe(root);
}
