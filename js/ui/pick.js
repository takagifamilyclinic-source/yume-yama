// 山のぼり地図（単元えらび）。はじめのチェックの入口もここ。
// ふもと（1年）から ちょう上（6年）へ続く1本の道。カギはかけない。
import { h, s } from "./dom.js";
import { t, unitLabel, dateLabel } from "../strings.js";
import { page, badgeChip } from "./common.js";
import { needText } from "./play.js";
import { heroSrc } from "./hero.js";
import { unitsOf, GRADES, subjectsFor } from "../units.js";
import { badgeOf } from "../badge.js";
import { placementTargets } from "../placement.js";
import { bossName } from "./pic.js";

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

const W = 600;
const STEP = 92;
const PAD_TOP = 90;
const PAD_BOTTOM = 80;
const MEDAL = new Set(["bronze", "silver", "gold", "mastered"]);
const NODE_FILL = {
  none: "#fff6df",
  tried: "#fff6df",
  weak: "#ffd9c9",
  soon: "#d9d3c4",
  bronze: "#fff6df",
  silver: "#fff6df",
  gold: "#fff6df",
  mastered: "#fff6df",
};

// 道のマスを下（1年）から順に並べる
export function mapNodes(profile, subject) {
  const nodes = [];
  for (const grade of GRADES) {
    for (const u of unitsOf(grade, subject))
      nodes.push({
        kind: "unit",
        unit: u,
        grade,
        badge: u.available ? badgeOf(profile.units[u.id]).badge : "soon",
      });
    if (unitsOf(grade, subject).some((u) => u.available))
      nodes.push({
        kind: "gate",
        grade,
        key: `${subject}-${grade}`,
        date: profile.gates[`${subject}-${grade}`] ?? null,
      });
  }
  // 主人公が立つマス：自分の学年より上で、まだ銅になっていない最初の単元
  const open = (n) =>
    n.kind === "unit" && ["none", "tried", "weak"].includes(n.badge);
  let here = nodes.findIndex((n) => open(n) && n.grade >= profile.grade);
  if (here < 0) here = nodes.findIndex(open);
  if (here < 0) here = nodes.length - 1;
  return { nodes, here };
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
  const tabs = h("div", { class: "tabs", role: "tablist" });
  const body = h("div", { class: "map-wrap" });
  const sheet = h("div", { class: "map-sheet", hidden: true });

  function openSheet(node) {
    const kids = [];
    if (node.kind === "unit") {
      const rec = p.units[node.unit.id];
      kids.push(
        h("h2", { class: "sheet-title", text: unitLabel(node.unit, g) }),
        badgeChip(node.badge, g, true, 56),
        h("p", { class: "lead", html: needText(rec, g, ctx.today()) }),
        h("button", {
          class: "big-btn primary",
          type: "button",
          html: t("map.start", g),
          onClick: () => ctx.go("play", { unitId: node.unit.id }),
        }),
      );
    } else {
      kids.push(
        h("h2", { class: "sheet-title", html: t("map.gate", g, { g: node.grade }) }),
        h("p", {
          class: "lead",
          html: node.date
            ? t("map.gateDone", g, { date: dateLabel(node.date, g) })
            : t("battle.gateNeed", g),
        }),
        h("button", {
          class: "big-btn primary",
          type: "button",
          html: t("map.gateStart", g),
          onClick: () =>
            ctx.go("play", { gate: { grade: node.grade, subject } }),
        }),
      );
    }
    kids.push(
      h("p", { class: "coin-rule", html: t("coin.rule", g) }),
      h("button", {
        class: "link-btn",
        type: "button",
        html: t("zukan.close", g),
        onClick: () => (sheet.hidden = true),
      }),
    );
    sheet.replaceChildren(...kids);
    sheet.hidden = false;
    sheet.querySelector(".big-btn").focus();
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
            sheet.hidden = true;
            draw();
          },
        }),
      ),
    );

    const { nodes, here } = mapNodes(p, subject);
    const H = PAD_TOP + PAD_BOTTOM + (nodes.length - 1) * STEP;
    const pos = nodes.map((_, i) => ({
      x: W / 2 + Math.sin(i * 0.85) * 150,
      y: H - PAD_BOTTOM - i * STEP,
    }));
    const svg = s("svg", {
      viewBox: `0 0 ${W} ${H}`,
      class: "map-svg",
      role: "group",
      "aria-label": t("nav.map", g).replace(/<[^>]+>/g, ""),
    });
    const d = pos.map((q, i) => (i ? "L" : "M") + q.x.toFixed(1) + " " + q.y).join(" ");
    svg.append(
      s("path", { d, class: "map-road-edge" }),
      s("path", { d, class: "map-road" }),
      s("text", { x: W / 2, y: 34, class: "map-end", "text-anchor": "middle", text: t("map.top", g).replace(/<[^>]+>/g, "") }),
      s("text", { x: W / 2, y: H - 18, class: "map-end", "text-anchor": "middle", text: t("map.foot", g) }),
    );

    let hereEl = null;
    nodes.forEach((n, i) => {
      const { x, y } = pos[i];
      const left = x > W / 2; // ラベルは道の内がわに出す
      const off = n.kind === "gate" || n.badge === "soon" ? null : () => openSheet(n);
      const label =
        n.kind === "gate"
          ? t("map.gate", g, { g: n.grade }).replace(/<[^>]+>/g, "")
          : unitLabel(n.unit, g);
      const grp = s("g", {
        class: `map-node node-${n.kind}` + (n.kind === "unit" ? ` badge-${n.badge}` : n.date ? " is-flag" : ""),
        transform: `translate(${x.toFixed(1)} ${y})`,
        role: n.badge === "soon" ? null : "button",
        tabindex: n.badge === "soon" ? null : 0,
        "aria-label": label,
      });
      if (n.kind === "gate") {
        grp.append(
          s("rect", { x: -44, y: -44, width: 88, height: 88, rx: 20, class: "gate-box" }),
          s("text", { y: 14, "text-anchor": "middle", class: "gate-star", text: "★" }),
        );
        // ぬしの絵があれば星の上に重ねる。無ければ星のまま。
        const boss = s("image", { href: `./assets/${bossName(n.grade)}.webp`, x: -36, y: -40, width: 72, height: 72 });
        boss.addEventListener("error", () => boss.remove(), { once: true });
        boss.addEventListener("load", () => grp.querySelector(".gate-star")?.remove(), { once: true });
        grp.append(boss);
        if (n.date)
          grp.append(
            s("rect", { x: 30, y: -66, width: 5, height: 46, rx: 2, fill: "#fff3d6", stroke: "#47270b", "stroke-width": 2 }),
            s("path", { d: "M35 -64 L72 -53 L35 -40 Z", fill: "#e23a2e", stroke: "#7a140c", "stroke-width": 2, "stroke-linejoin": "round" }),
          );
      } else {
        grp.append(s("circle", { r: 32, fill: NODE_FILL[n.badge], class: "node-disc" }));
        if (MEDAL.has(n.badge))
          grp.append(s("image", { href: `./assets/medal-${n.badge}.webp`, x: -22, y: -31, width: 44, height: 62 }));
        else if (n.badge === "weak")
          grp.append(s("text", { y: 11, "text-anchor": "middle", class: "node-mark", text: "!" }));
      }
      const tw = Math.min(250, label.length * 19 + 24);
      const lx = left ? -(n.kind === "gate" ? 54 : 44) - tw : n.kind === "gate" ? 54 : 44;
      grp.append(
        s("rect", { x: lx, y: -17, width: tw, height: 34, rx: 10, class: "node-label-bg" }),
        s("text", { x: lx + tw / 2, y: 6.5, "text-anchor": "middle", class: "node-label", textLength: label.length * 19 + 24 > 250 ? tw - 20 : null, lengthAdjust: "spacingAndGlyphs", text: label }),
      );
      const act = n.kind === "gate" ? () => openSheet(n) : off;
      if (act) {
        grp.addEventListener("click", act);
        grp.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            act();
          }
        });
      }
      svg.append(grp);
      if (i === here) hereEl = grp;
    });

    // 主人公
    const hp = pos[here];
    const src = heroSrc(p.id, p.costume);
    if (src)
      svg.append(
        s("image", {
          href: src,
          x: hp.x - 42,
          y: hp.y - 96,
          width: 84,
          height: 100,
          class: "map-hero",
          preserveAspectRatio: "xMidYMax meet",
        }),
      );
    body.replaceChildren(svg);
    // 開いたとき、主人公のいるマスが見えるようにする
    requestAnimationFrame(() =>
      hereEl?.scrollIntoView({ block: "center", behavior: "auto" }),
    );
  }
  draw();

  const hasPlacement = placementTargets(p).length > 0;
  el.append(
    page(
      ctx,
      "pick",
      t("nav.map", g),
      hasPlacement
        ? h("button", {
            class: "banner",
            type: "button",
            html: t("home.placement", g),
            onClick: () => ctx.go("pick", { placement: true }),
          })
        : null,
      tabs,
      body,
      sheet,
    ),
  );
}
