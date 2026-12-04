// バトルの舞台。出題・採点はしない。見せ方だけ。
// 主人公に体力は無く、負けて終わることは無い。
import { h } from "./dom.js";
import { t } from "../strings.js";
import { heroEl } from "./hero.js";
import { enemyPic, nakamaPic } from "./pic.js";
import { sfx } from "./sfx.js";

function replay(el, cls) {
  el.classList.remove("is-attack", "is-hit");
  void el.offsetWidth; // 同じ動きをもう一度はじめる
  el.classList.add(cls);
}

export function battleStage(profile, { grade, subject, boss, total }) {
  const g = profile.grade;
  const hero = h(
    "div",
    { class: "battle-hero" },
    heroEl(profile.id, profile.costume, 84),
    // つれているなかまも、いっしょに立つ
    profile.companion
      ? h("div", { class: "battle-nakama" }, nakamaPic(Number(profile.companion.slice(1)), 44))
      : null,
  );
  const enemy = h("div", { class: "battle-enemy" + (boss ? " is-boss" : "") }, enemyPic(grade, subject, boss, boss ? 128 : 104));
  const pips = Array.from({ length: total }, () => h("span", { class: "hp-pip" }));
  const hp = h("div", { class: "hp", role: "img", "aria-label": `${t("battle.enemy", g)} ${total}` }, pips);
  const combo = h("div", { class: "combo", role: "status" });
  const el = h("div", { class: "battle" }, hero, combo, h("div", { class: "battle-side" }, hp, enemy));
  let left = total;
  let run = 0;

  return {
    el,
    // counts=false は、まちがい直し（体力は動かさない）
    hit(counts = true) {
      sfx("ok");
      replay(hero, "is-attack");
      replay(enemy, "is-hit");
      if (!counts) return;
      run += 1;
      if (left > 0) pips[--left].classList.add("is-gone");
      hp.setAttribute("aria-label", `${t("battle.enemy", g)} ${left}`);
      combo.innerHTML = run >= 2 ? t("battle.combo", g, { n: run }) : "";
      combo.className = "combo" + (run >= 2 ? " is-on" : "");
      if (run >= 2) replay(combo, "is-pop");
    },
    miss(counts = true) {
      sfx("ng");
      replay(enemy, "is-attack");
      replay(hero, "is-hit");
      if (!counts) return;
      run = 0;
      combo.innerHTML = "";
      combo.className = "combo";
    },
    end(defeated) {
      sfx(defeated ? "win" : "away");
      enemy.classList.remove("is-attack", "is-hit");
      enemy.classList.add(defeated ? "is-down" : "is-away");
      combo.innerHTML = "";
    },
  };
}
