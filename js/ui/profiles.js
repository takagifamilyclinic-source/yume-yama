// はじめの画面：山の ふもとに 2人が 立っている。さわった子で はじまる
import { h } from "./dom.js";
import { t } from "../strings.js";
import { heroEl, heroTier } from "./hero.js";
import { stand } from "./stand.js";
import { levelOf } from "../level.js";
import { gearButton } from "./gear.js";
import { warmField } from "./field.js";
import { bgmButton } from "./bgm.js";

export function mount(el, ctx) {
  const people = ctx.state.profiles;
  const start = (p) => {
    ctx.setProfile(p.id);
    ctx.go("home");
  };
  const gap = 1.16;
  const st = stand({ grade: 1, base: false, need: people.length * 2.2 });
  const cards = h(
    "div",
    { class: "ti-cards" },
    people.map((p) =>
      h(
        "button",
        { class: "profile-card", type: "button", onClick: () => start(p) },
        h("span", { class: "profile-name", text: p.name }),
        h("span", { class: "profile-level", text: `Lv. ${levelOf(p.units, p.levelFloor).level}` }),
      ),
    ),
  );
  const head = h("header", { class: "ti-head" }, h("h1", { class: "app-title", text: "ゆめやま" }), h("p", { class: "lead", html: t("profiles.who", 1) }));
  const root = h("div", { class: "world is-title" }, h("div", { class: "world-slot" }, st.el), head, cards, h("div", { class: "ti-tools" }, bgmButton(), gearButton(ctx)));
  st.show({
    cast: people.map((p, i) => ({
      names: [`hero-${p.id}-${heroTier(p.costume)}`, `hero-${p.id}-1`],
      height: 1.8,
      x: (i - (people.length - 1) / 2) * gap * 2,
      yaw: i ? -0.16 : 0.16,
    })),
    grade: 1,
    flat: () => people.map((p) => heroEl(p.id, p.costume, 190)),
  });
  st.on.tap = (x) => {
    const p = people[Math.min(people.length - 1, Math.max(0, Math.floor(x * people.length)))];
    if (p) start(p);
  };
  el.append(root);
  document.documentElement.classList.add("no-scroll");
  // 2人の 足もとに、名前の ふだが ならぶ
  const place = (instant) => {
    if (!root.clientWidth) return;
    const top = head.offsetTop + head.offsetHeight - 26;
    const w = Math.min(root.clientWidth, cards.offsetWidth + 40);
    st.frame({ x: (root.clientWidth - w) / 2, y: top, w, h: Math.max(160, cards.offsetTop - top + 14) }, instant);
  };
  place(true);
  st.ready.then(() => setTimeout(() => root.isConnected && warmField(ctx, "math"), 700));
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => place()) : null;
  ro?.observe(root);
  // 2人が かわるがわる とびはねる
  let i = 0;
  const id = setInterval(() => {
    if (!root.isConnected) return clearInterval(id);
    if (document.visibilityState === "visible") st.hop(i++ % people.length);
  }, 3200);
}
