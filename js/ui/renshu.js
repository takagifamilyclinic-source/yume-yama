// 漢字の 書く れんしゅう。お手本を 見ながら なぞる → 見ないで 書く。
// 見ないで 書けたら 花まる（かん字ずかんに のこる）。
//   params = { kanji, list: ならびの 字, title, back: { route, params } }
import { h } from "./dom.js";
import { t } from "../strings.js";
import { INFO, bunOf } from "../kanji-bun.js";
import { allowance } from "../kaki.js";
import { bunHTML, speakText } from "./bun-view.js";
import { strokesFor, writer, orderFig, hanamaru, mixText, mixHTML } from "./kaku.js";
import { speakButton, hush } from "./yomiage.js";
import { sfx } from "./sfx.js";
import { writeKanji, recordStudy } from "../state.js";

const MAX_SEC = 90; // 1字に 数える 時間の 上限（おきっぱなしを 数えない）

export function mount(el, ctx, params = {}) {
  const g = ctx.profile().grade;
  const list = params.list ?? [params.kanji];
  const wrote = (k) => ctx.profile().kaki?.[k] ?? 0;
  let at = Math.max(0, list.indexOf(params.kanji));
  let step = "trace";
  let turn = 0; // 書きなおすたびに ふえる。前の 字の 返事を すてる
  let since = performance.now();

  const count = h("span", { class: "pl-count" });
  const info = h("section", { class: "rs-info" });
  const steps = h("div", { class: "rs-steps", role: "tablist" });
  const board = h("div", { class: "kk-board" });
  const note = h("p", { class: "kk-note", role: "status" });
  const btns = h("div", { class: "rs-btns" });
  const tiles = h("nav", { class: "rs-list" });
  const root = h(
    "div",
    { class: "rs" },
    h(
      "header",
      { class: "rs-bar" },
      h("button", {
        class: "pl-quit",
        type: "button",
        html: t("renshu.back", g),
        onClick: () => {
          hush();
          ctx.go(params.back?.route ?? "zukan", params.back?.params ?? { tab: "kanji" });
        },
      }),
      params.title ? h("span", { class: "pl-unit", text: params.title }) : null,
      count,
    ),
    info,
    h("section", { class: "rs-paper" }, steps, board, note, btns),
    tiles,
  );

  // 書いて いた 時間を 記録に 足す
  function clock() {
    const sec = Math.min(MAX_SEC, (performance.now() - since) / 1000);
    since = performance.now();
    return Math.round(sec);
  }
  const btn = (key, onClick, primary = false, vars) => h("button", { class: "big-btn" + (primary ? " primary" : ""), type: "button", html: t(key, g, vars), onClick });
  const say = (key, cls = "", vars) => {
    note.className = "kk-note" + cls;
    note.innerHTML = key ? t(key, g, vars) : "";
  };

  // ---- 左：字の こと ----
  function drawInfo() {
    const k = list[at];
    const i = INFO.get(k);
    const hide = step === "test"; // 見ないで 書く ときは かくす
    info.classList.toggle("is-hidden", hide);
    info.replaceChildren(
      h(
        "div",
        { class: "rs-head" },
        h("b", { class: "rs-big", text: hide ? "？" : k }),
        h("div", {}, h("p", { class: "rs-yomi", text: i.yomi.join("・") }), h("p", { class: "rs-mean", text: i.meaning })),
      ),
      ...(hide ? [] : [orderFig(k)]),
      h(
        "ul",
        { class: "rs-bun" },
        bunOf(k)
          .slice(0, 3)
          .map((b) => h("li", {}, h("p", { html: bunHTML(b, hide ? "write" : "done") }), speakButton(speakText(b)))),
      ),
    );
  }

  // ---- 上の だんかい・下の 字の ならび ----
  function drawSteps() {
    steps.replaceChildren(
      ...["trace", "test"].map((x, i) =>
        h(
          "button",
          {
            class: "rs-step" + ((step === "good" ? "test" : step) === x ? " is-current" : ""),
            type: "button",
            role: "tab",
            "aria-selected": String((step === "good" ? "test" : step) === x),
            onClick: () => begin(x),
          },
          h("i", { text: String(i + 1) }),
          h("span", { html: t(`renshu.${x}`, g) }),
        ),
      ),
    );
    count.innerHTML = t("zukan.wrote", g, { n: list.filter(wrote).length, all: list.length });
    // 見ないで 書く ときは、いま 書く字の ふだも かくす
    tiles.replaceChildren(
      ...list.map((k, i) => {
        const now = i === at;
        const hide = now && step === "test";
        return h(
          "button",
          {
            class: "kj-tile" + (wrote(k) ? " is-wrote" : "") + (now ? " is-current" : ""),
            type: "button",
            "aria-label": hide ? t("renshu.now", g) : wrote(k) ? t("renshu.has", g, { k }) : k,
            "aria-current": now ? "true" : null,
            onClick: () => open(i),
          },
          h("b", { text: hide ? "？" : k }),
          wrote(k) ? hanamaru() : null,
        );
      }),
    );
    const cur = tiles.children[at];
    tiles.scrollTo?.({ left: cur.offsetLeft - tiles.clientWidth / 2 + cur.offsetWidth / 2, behavior: "smooth" });
  }

  function begin(next) {
    step = next;
    const mine = ++turn;
    const k = list[at];
    drawInfo();
    drawSteps();
    board.replaceChildren();
    btns.replaceChildren();
    say(step === "trace" ? "kaku.follow" : "kaku.start");
    strokesFor(k).then((strokes) => {
      if (mine !== turn || !root.isConnected) return;
      const w = writer(k, strokes, {
        trace: step === "trace",
        ease: INFO.get(k).grade <= 2 ? 1.25 : 1.15,
        say: (v, bad = false) => v !== "good" && say(v && `kaku.${v}`, bad ? " is-bad" : ""),
        onEnd: (r) => mine === turn && (step === "trace" ? traced(mine) : tested(r, strokes.length, w)),
      });
      board.replaceChildren(w.el);
      if (step === "test") btns.replaceChildren(h("button", { class: "kk-hint", type: "button", html: t("kaku.hint", g), onClick: () => w.help() }));
    }, () => {
      if (mine !== turn || !root.isConnected) return;
      say("renshu.fail", " is-bad");
      btns.replaceChildren(btn("renshu.again", () => begin(step), true));
    });
  }

  function traced(mine) {
    sfx("ok");
    say("renshu.traced", " is-good");
    setTimeout(() => mine === turn && root.isConnected && begin("test"), 1100);
  }

  function tested({ helped, mix }, n, w) {
    const k = list[at];
    const ok = !mix && helped.length <= allowance(n);
    let next = recordStudy(ctx.state, ctx.profileId, [], ctx.today(), { write: clock(), chars: ok ? 1 : 0 });
    if (ok) next = writeKanji(next, ctx.profileId, [k]);
    ctx.commit(next);
    if (!ok) {
      if (mix) {
        note.className = "kk-note is-bad";
        note.innerHTML = mixHTML(mixText(mix, g));
      } else {
        sfx("ok");
        say("renshu.near");
      }
      btns.replaceChildren(btn("renshu.again", () => begin("test"), true));
      return;
    }
    step = "good";
    drawInfo();
    drawSteps();
    const full = list.every(wrote);
    w.stamp();
    sfx(full ? "chest" : "win");
    say(full && list.length > 1 ? "renshu.all" : "renshu.good", " is-good", { n: list.length });
    const go = nextAt();
    btns.replaceChildren(
      ...[btn("renshu.again", () => begin("test")), go === null ? null : btn("renshu.next", () => open(go), true)].filter(Boolean),
    );
  }
  // 次の 字：まだ 書けて いない 字を 先に
  function nextAt() {
    if (list.length < 2) return null;
    const order = list.map((_, i) => (at + 1 + i) % list.length).filter((i) => i !== at);
    return order.find((i) => !wrote(list[i])) ?? order[0];
  }
  function open(i) {
    at = i;
    since = performance.now();
    hush();
    begin("trace");
  }

  el.append(root);
  document.documentElement.classList.add("no-scroll");
  open(at);
}
