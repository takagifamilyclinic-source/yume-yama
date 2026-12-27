// バトルの舞台。出題・採点はしない。見せ方だけ。
// 主人公に体力は無く、負けて終わることは無い。
// 舞台は 画面いっぱいに 広がり、2人は「まど」（あいている所）に 立つ。まどの場所は frame() で わたす。
import { h, s } from "./dom.js";
import { t } from "../strings.js";
import { heroEl, heroTier } from "./hero.js";
import { enemyPic, enemyNames, nakamaPic } from "./pic.js";
import { enemyOf } from "../enemies.js";
import { sfx } from "./sfx.js";

function replay(el, cls) {
  el.classList.remove("is-attack", "is-hit", "is-shake", "is-pop");
  void el.offsetWidth; // 同じ動きをもう一度はじめる
  el.classList.add(cls);
}

const STAR = "50,2 61,36 97,36 68,57 79,92 50,71 21,92 32,57 3,36 39,36";
const BURST = "50,0 60,30 88,12 72,40 100,50 72,60 88,88 60,70 50,100 40,70 12,88 28,60 0,50 28,40 12,12 40,30";
const shape = (points, fill, size) =>
  s(
    "svg",
    { viewBox: "0 0 100 100", width: size, height: size, "aria-hidden": "true" },
    s("polygon", { points, fill, stroke: "#ffffff", "stroke-width": 6, "stroke-linejoin": "round" }),
  );
const BOLT_COLOR = { p1: "#5cc8ff", p2: "#ff8fc7" };
// 3Dの舞台は、あとから読みこむ。読めない・使えない端末では、平らな絵のまま。
// 住所の後ろに ?flat を付けると、はじめから平らな絵で出す（見くらべ用）。
const want3d = () => {
  try {
    return !new URLSearchParams(location.search).has("flat") && Boolean(window.WebGL2RenderingContext);
  } catch {
    return false;
  }
};

export function battleStage(profile, { grade, subject, boss, total }) {
  const g = profile.grade;
  const who = enemyOf(grade, subject, boss);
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
  const flat = h("div", { class: "battle-flat" }, hero, enemy);
  const hud = h(
    "div",
    { class: "battle-hud" + (boss ? " is-boss" : "") },
    h("span", { class: "battle-name", text: who.name }),
    hp,
  );
  const el = h("div", { class: `battle battle-g${grade}` }, flat, hud, combo);
  let left = total;
  let run = 0;
  let view = null;
  let ended = null;
  let rect = null;
  if (want3d())
    import("./battle3d.js")
      .then((m) =>
        m.createBattleView(el, {
          names: {
            hero: [`hero-${profile.id}-${heroTier(profile.costume)}`],
            enemy: enemyNames(grade, subject, boss),
            nakama: profile.companion ? [`nakama-${profile.companion.slice(1)}`] : null,
          },
          profileId: profile.id,
          grade,
          boss,
        }),
      )
      .then((v) => {
        if (!v) return;
        view = v;
        el.classList.add("is-3d");
        if (rect) view.frame(rect, true);
        if (ended !== null) view.end(ended);
      })
      .catch((e) => console.warn("3Dの舞台を出せないので、平らな絵で続けます", e));

  // こうげきの見た目（星がとぶ・はじける・数字がとぶ）。終わったら消す。
  const mid = (node) => {
    const a = node.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 };
  };
  function fx(cls, at, kid, delay = 0, extra = "") {
    const node = h(
      "span",
      { class: "fx " + cls, style: `left:${at.x}px;top:${at.y}px;animation-delay:${delay}ms;${extra}` },
      kid,
    );
    el.append(node);
    node.addEventListener("animationend", () => node.remove());
    setTimeout(() => node.remove(), delay + 1200);
    return node;
  }
  // 場面を とばしたとき、前の 数字や「かいしんの いちげき」が あとから 出て 重ならないように 片づける
  let late = [];
  function sweep() {
    late.forEach(clearTimeout);
    late = [];
    for (const n of [...el.children]) if (n.classList.contains("fx")) n.remove();
  }
  function attackFx(big) {
    if (view) {
      view.hit(big);
      const wait = big ? 1260 : 660;
      // カメラが寄ってから数字を出す
      const id = setTimeout(() => {
        const p = view.enemyPoint();
        const dmg = String(big ? 30 + run * 5 : 10 + run * 2);
        fx("fx-dmg" + (big ? " is-big" : ""), { x: p.x, y: Math.max(70, p.y) }, dmg);
        if (big) fx("fx-crit", { x: el.clientWidth / 2, y: Math.max(96, el.clientHeight * 0.16) }, h("span", { html: t("battle.crit", g) }));
      }, wait);
      late.push(id);
      return;
    }
    const from = mid(hero);
    const to = mid(enemy);
    const color = BOLT_COLOR[profile.id] ?? "#ffd76a";
    fx("fx-bolt", from, shape(STAR, color, big ? 44 : 30), 0, `--dx:${to.x - from.x}px;--dy:${to.y - from.y}px`);
    fx("fx-burst", to, shape(BURST, big ? "#ff7a3c" : "#ffd76a", big ? 130 : 96), 220);
    fx("fx-dmg" + (big ? " is-big" : ""), { x: to.x, y: to.y - 40 }, String(big ? 30 + run * 5 : 10 + run * 2), 240);
    if (big) {
      fx("fx-crit", { x: (from.x + to.x) / 2, y: from.y + 14 }, h("span", { html: t("battle.crit", g) }), 200);
      replay(el, "is-shake");
    }
  }
  function ouchFx() {
    if (view) return view.miss();
    fx("fx-burst is-ouch", mid(hero), shape(BURST, "#c9c2d6", 64), 150);
  }
  function winFx() {
    if (view) return;
    const to = mid(enemy);
    [[-44, -30, 0], [40, -44, 120], [-10, 26, 240], [50, 20, 360]].forEach(([dx, dy, d]) =>
      fx("fx-burst", { x: to.x + dx, y: to.y + dy }, shape(STAR, "#ffd76a", 54), d),
    );
  }

  return {
    el,
    // 2人が立つ「まど」の場所（舞台の左上から）。instant … すぐに そこへ
    frame(r, instant = false) {
      rect = r;
      el.style.setProperty("--wx", `${r.x}px`);
      el.style.setProperty("--wy", `${r.y}px`);
      el.style.setProperty("--ww", `${r.w}px`);
      el.style.setProperty("--wh", `${r.h}px`);
      view?.frame(r, instant);
    },
    // counts=false は、まちがい直し（体力は動かさない）。どちらも、場面の長さ（ミリ秒）を返す
    hit(counts = true) {
      sweep();
      sfx("ok");
      replay(hero, "is-attack");
      replay(enemy, "is-hit");
      if (counts) run += 1;
      // 3問つづけて正解すると、大きな一げき
      const big = counts && run >= 3;
      attackFx(big);
      const ms = !view ? 700 : big ? 2050 : 1350;
      if (!counts) return ms;
      if (left > 0) {
        const pip = pips[--left];
        setTimeout(() => pip.classList.add("is-gone"), view ? (big ? 1260 : 660) : 220);
      }
      hp.setAttribute("aria-label", `${t("battle.enemy", g)} ${left}`);
      combo.innerHTML = run >= 2 ? t("battle.combo", g, { n: run }) : "";
      combo.className = "combo" + (run >= 2 ? " is-on" : "");
      if (run >= 2) replay(combo, "is-pop");
      return ms;
    },
    miss(counts = true) {
      sweep();
      sfx("ng");
      replay(enemy, "is-attack");
      replay(hero, "is-hit");
      ouchFx();
      const ms = view ? 1250 : 650;
      if (!counts) return ms;
      run = 0;
      combo.innerHTML = "";
      combo.className = "combo";
      return ms;
    },
    end(defeated) {
      sweep();
      ended = defeated;
      el.classList.add("is-ended");
      view?.end(defeated);
      sfx(defeated ? "win" : "away");
      if (defeated) winFx();
      enemy.classList.remove("is-attack", "is-hit");
      enemy.classList.add(defeated ? "is-down" : "is-away");
      combo.innerHTML = "";
    },
  };
}
