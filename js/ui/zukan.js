// ずかん。「てき」＝やっつけた てきが ならぶ（左の台に 立つ）／「漢字」＝見ないで 書けた 字に 花まる／「バッジ」＝全単元の うまり具合
import { h } from "./dom.js";
import { t, unitLabel, softLabel } from "../strings.js";
import { badgeChip, navBar } from "./common.js";
import { needText } from "./play.js";
import { pic } from "./pic.js";
import { stand } from "./stand.js";
import { sfx } from "./sfx.js";
import { unitsOf, GRADES, subjectsFor, UNITS } from "../units.js";
import { badgeOf } from "../badge.js";
import { FOES } from "../enemies.js";
import { kanjiTiles } from "./kanji-tiles.js";

const LEGEND = ["gold", "silver", "bronze", "mastered", "weak", "tried"];

export function mount(el, ctx, params = {}) {
  const p = ctx.profile();
  const g = p.grade;
  const SUBJECTS = subjectsFor(g);
  // 理科・社会の てきは、その教科を 習う 学年に なってから 出す
  const foes = FOES.filter((f) => f.boss || SUBJECTS.includes(f.subject));
  const beaten = (f) => p.foes?.[f.id] ?? 0;
  let tab = params.tab ?? "foe";
  let subject = SUBJECTS.includes(params.subject) ? params.subject : SUBJECTS[0];
  let kgrade = params.kgrade ?? g;
  let foe = foes.find((f) => beaten(f)) ?? foes.find((f) => f.grade === g) ?? foes[0];

  const st = stand({ grade: foe.grade });
  const plate = h("section", { class: "bk-plate", role: "status" });
  const panel = h("section", { class: "bk-panel" });
  const sheet = h("section", { class: "world-sheet", hidden: true });
  const root = h("div", { class: "world is-book" }, h("div", { class: "world-slot" }, st.el), plate, panel, sheet, navBar(ctx, "zukan"));

  // 台は、紙に かくれない所の まん中に
  function place(instant) {
    const W = root.clientWidth;
    const H = root.clientHeight;
    if (!W || tab !== "foe") return;
    const side = panel.offsetLeft > W * 0.3;
    const right = side ? panel.offsetLeft : W;
    const y = side ? 0 : 6;
    st.frame({ x: 0, y, w: right, h: Math.max(140, plate.offsetTop - y + 6) }, instant);
  }

  // ---- てき ----
  function showFoe(f, first = false) {
    foe = f;
    const n = beaten(f);
    const known = n > 0;
    plate.replaceChildren(
      ...[
        h("h2", { class: "bk-name", text: known ? f.name : t("foe.unknown", g) }),
        h("p", {
          class: "bk-where",
          html: f.boss ? t("foe.whereBoss", g, { g: f.grade }) : t("foe.where", g, { g: f.grade, s: t(`subject.${f.subject}`, g) }),
        }),
        known
          ? h("p", { class: "bk-text", text: g <= 2 ? f.text.low : f.text.mid })
          : h("p", { class: "bk-text", html: t(f.boss ? "foe.hintBoss" : "foe.hint", g) }),
        h(
          "div",
          { class: "bk-foot" },
          known ? h("span", { class: "bk-times", html: t("foe.times", g, { n }) }) : h("span"),
          h("button", {
            class: "big-btn primary",
            type: "button",
            html: t("foe.go", g),
            onClick: () => ctx.go("pick", { subject: f.subject ?? SUBJECTS[0], grade: f.grade }),
          }),
        ),
      ].filter(Boolean),
    );
    st.show({
      cast: [{ names: [f.id], height: f.boss ? 2.3 : 1.85, maxWidth: f.boss ? 2.9 : 2.4, known }],
      grade: f.grade,
      flat: () => h("div", { class: known ? "" : "is-shadow" }, pic([f.id], 240)),
    });
    for (const b of panel.querySelectorAll(".foe-tile")) b.classList.toggle("is-current", b.dataset.id === f.id);
    if (!first) sfx(known ? "ok" : "ng");
    place(first);
  }
  st.on.tap = () => beaten(foe) && (st.hop(), sfx("ok"));

  function foeList() {
    return GRADES.map((grade) =>
      h(
        "section",
        { class: "foe-row" },
        h("h3", { html: t("map.grade", g, { g: grade }) }),
        h(
          "div",
          { class: "foe-tiles", style: `--cols:${SUBJECTS.length + 1}` },
          foes
            .filter((f) => f.grade === grade)
            .map((f) => {
              const n = beaten(f);
              return h(
                "button",
                {
                  class: "foe-tile" + (n ? "" : " is-shadow") + (f.boss ? " is-boss" : "") + (f === foe ? " is-current" : ""),
                  type: "button",
                  "data-id": f.id,
                  "aria-label": n ? f.name : t("foe.unknown", g),
                  onClick: () => showFoe(f),
                },
                pic([f.id], 62),
                n ? null : h("b", { text: "？" }),
              );
            }),
        ),
      ),
    );
  }

  // ---- バッジ ----
  function closeSheet() {
    sheet.hidden = true;
  }
  function openUnit(u) {
    const rec = p.units[u.id];
    sheet.replaceChildren(
      h("button", { class: "sheet-close", type: "button", "aria-label": t("zukan.close", g), text: "×", onClick: closeSheet }),
      h("h2", { class: "sheet-title", text: softLabel(unitLabel(u, g)) }),
      badgeChip(badgeOf(rec).badge, g, true, 64),
      h("p", { class: "lead", html: needText(rec, g, ctx.today()) }),
      h("button", {
        class: "big-btn primary",
        type: "button",
        html: t("zukan.go", g),
        onClick: () => ctx.go("play", { unitId: u.id }),
      }),
    );
    sheet.hidden = false;
  }
  function badgeList() {
    const soon = UNITS.some((u) => !u.available);
    return [
      h(
        "div",
        { class: "bk-subjects", role: "tablist" },
        SUBJECTS.map((sub) =>
          h("button", {
            class: "tab" + (sub === subject ? " is-current" : ""),
            type: "button",
            role: "tab",
            "aria-selected": String(sub === subject),
            html: t(`subject.${sub}`, g),
            onClick: () => {
              subject = sub;
              draw();
            },
          }),
        ),
        h("div", { class: "legend" }, [...LEGEND, ...(soon ? ["soon"] : [])].map((b) => badgeChip(b, g, true))),
      ),
      GRADES.filter((grade) => unitsOf(grade, subject).length).map((grade) =>
        h(
          "section",
          { class: "zukan-row" },
          h("h2", { html: t("pick.grade", g, { g: grade }) }),
          h(
            "div",
            { class: "zukan-cells" },
            unitsOf(grade, subject).map((u) => {
              const badge = u.available ? badgeOf(p.units[u.id]).badge : "soon";
              return h(
                "button",
                { class: `zukan-cell cell-${badge}`, type: "button", disabled: !u.available, onClick: () => openUnit(u) },
                badgeChip(badge, g),
                h("span", { class: "zukan-name", text: softLabel(unitLabel(u, g)) }),
              );
            }),
          ),
        ),
      ),
    ];
  }

  // ---- 漢字 ----
  function kanjiList() {
    const wrote = (k) => p.kaki?.[k];
    const units = unitsOf(kgrade, "kanji");
    const all = units.flatMap((u) => [...u.kanji]);
    const n = all.filter(wrote).length;
    return [
      h(
        "div",
        { class: "bk-subjects", role: "tablist" },
        GRADES.map((x) =>
          h("button", {
            class: "tab is-grade" + (x === kgrade ? " is-current" : ""),
            type: "button",
            role: "tab",
            "aria-selected": String(x === kgrade),
            html: t("map.grade", g, { g: x }),
            onClick: () => {
              kgrade = x;
              draw();
            },
          }),
        ),
        h("p", { class: "kj-how", html: t("zukan.how", g) }),
      ),
      h("div", { class: "kj-bar", role: "img", "aria-label": `${n} / ${all.length}` }, h("i", { style: `width:${(100 * n) / all.length}%` })),
      h(
        "div",
        { class: "kj-rows" },
        units.map((u) =>
          h(
            "section",
            { class: "kj-row" },
            h("h3", { text: softLabel(unitLabel(u, g)) }),
            kanjiTiles(ctx, u, { route: "zukan", params: { tab: "kanji", kgrade } }),
          ),
        ),
      ),
    ];
  }

  function draw() {
    const have = foes.filter(beaten).length;
    const inGrade = unitsOf(kgrade, "kanji").flatMap((u) => [...u.kanji]);
    closeSheet();
    root.classList.toggle("is-wide", tab !== "foe");
    panel.replaceChildren(
      ...[
        h(
          "div",
          { class: "bk-head" },
          h(
            "div",
            { class: "tabs", role: "tablist" },
            ["foe", "kanji", "badge"].map((x) =>
              h("button", {
                class: "tab" + (x === tab ? " is-current" : ""),
                type: "button",
                role: "tab",
                "aria-selected": String(x === tab),
                html: t(`zukan.${x}`, g),
                onClick: () => {
                  if (x === tab) return;
                  tab = x;
                  draw();
                  place();
                },
              }),
            ),
          ),
          tab === "foe"
            ? h("b", { class: "bk-count", html: t("foe.count", g, { n: have, all: foes.length }) })
            : tab === "kanji"
              ? h("b", { class: "bk-count", html: t("zukan.num", g, { n: inGrade.filter((k) => p.kaki?.[k]).length, all: inGrade.length }) })
              : null,
        ),
        ...(tab === "foe" ? foeList() : tab === "kanji" ? kanjiList() : badgeList()),
      ]
        .flat(Infinity)
        .filter(Boolean),
    );
    panel.scrollTop = 0;
  }

  el.append(root);
  document.documentElement.classList.add("no-scroll");
  draw();
  showFoe(foe, true);
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => place()) : null;
  ro?.observe(root);
  ro?.observe(plate);
}
