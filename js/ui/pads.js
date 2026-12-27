// 答える所：数字のキー（数が2つ以上・分数にも）と、選ぶボタン（文・絵）。
//   どちらも { el, onKey(e) } を返す。答えたら onAnswer(value, mine, paint) を よぶ。
//   返事が "same" のとき（約分していない分数など）は、まちがいに しないで 直してもらう。
import { h } from "./dom.js";
import { t } from "../strings.js";
import { rich } from "./rich.js";
import { figHTML } from "./fig.js";

const MAX_DIGITS = 12;

export function numberPad(q, g, onAnswer) {
  const parts = q.parts ?? [{ u: q.unit }];
  const layout = q.layout ?? "row";
  const max = parts.length > 1 || layout !== "row" ? 6 : MAX_DIGITS;
  const vals = Array(layout === "mixed" ? 3 : parts.length).fill("");
  let cur = 0;
  let locked = false;

  const slots = vals.map((_, i) =>
    h("button", {
      class: "slot",
      type: "button",
      onClick: () => {
        if (locked) return;
        cur = i;
        show();
      },
    }),
  );
  const den = h("small", { class: "slot-tag", html: t("play.den", g) });
  const nume = h("small", { class: "slot-tag", html: t("play.num", g) });
  const stack = (n, d) =>
    h("span", { class: "slot-frac" }, h("span", {}, slots[n], nume), h("i"), h("span", {}, slots[d], den));
  const view = h(
    "div",
    { class: `pad-view is-${layout}`, "aria-live": "polite" },
    layout === "frac"
      ? stack(1, 0)
      : layout === "mixed"
        ? [slots[0], stack(2, 1)]
        : parts.map((p, i) =>
            h(
              "span",
              { class: "slot-row" },
              p.pre ? h("span", { class: "slot-pre", html: rich(p.pre) }) : null,
              slots[i],
              p.u ? h("span", { class: "slot-unit", html: rich(p.u) }) : null,
            ),
          ),
  );
  const note = h("p", { class: "pad-note", role: "status" });

  const enter = h("button", { class: "pad-key pad-enter", type: "button", onClick: submit });
  function show() {
    slots.forEach((s, i) => {
      s.textContent = vals[i] === "" ? "　" : vals[i];
      s.classList.toggle("is-now", !locked && i === cur);
    });
    const rest = vals.findIndex((v, i) => v === "" && i !== cur);
    const go = vals[cur] !== "" && rest >= 0;
    enter.innerHTML = t(go ? "play.nextBox" : "play.enter", g);
    enter.classList.toggle("is-next", go);
    enter.disabled = locked || vals[cur] === "";
  }
  function submit() {
    if (locked || vals[cur] === "") return;
    // まだ 空いている わくが あれば、そちらへ
    const rest = vals.findIndex((v) => v === "");
    if (rest >= 0) {
      cur = rest;
      show();
      return;
    }
    const value = vals.map((v) => String(Number(v))).join(",");
    const mine =
      layout === "frac"
        ? `${vals[1]}/${vals[0]}`
        : layout === "mixed"
          ? `${vals[0]} ${vals[2]}/${vals[1]}`
          : parts.map((p, i) => `${p.pre ? p.pre + " " : ""}${vals[i]}${p.u ?? ""}`).join(" ");
    const r = onAnswer(value, mine, (ok) => {
      locked = true;
      el.classList.add("is-locked", ok ? "is-ok" : "is-ng");
      for (const b of el.querySelectorAll("button")) b.disabled = true;
      show();
    });
    if (r === "same") {
      note.innerHTML = t("play.same", g);
      view.classList.remove("is-nudge");
      void view.offsetWidth;
      view.classList.add("is-nudge");
    }
  }
  function press(d) {
    if (locked) return;
    note.textContent = "";
    const v = vals[cur];
    if (v.length >= max) return;
    if (d === ".") {
      if (!q.decimal || v.includes(".")) return;
      vals[cur] = v === "" ? "0." : v + ".";
    } else vals[cur] = v === "0" ? d : v + d;
    show();
  }
  function erase() {
    if (locked) return;
    note.textContent = "";
    // 空の わくで「けす」を おすと、前の わくへ もどる
    if (vals[cur] === "" && cur > 0) cur -= 1;
    else vals[cur] = vals[cur].slice(0, -1);
    show();
  }
  const key = (d, cls = "") =>
    h("button", { class: `pad-key pad-${d === "." ? "dot" : d}${cls}`, type: "button", text: d, onClick: () => press(d) });
  const el = h(
    "div",
    { class: "pad" },
    view,
    note,
    h(
      "div",
      { class: "pad-keys" + (q.decimal ? " has-dot" : "") },
      ["7", "8", "9", "4", "5", "6", "1", "2", "3", "0"].map((d) => key(d)),
      q.decimal ? key(".") : null,
      h("button", { class: "pad-key pad-erase", type: "button", html: t("play.erase", g), onClick: erase }),
      enter,
    ),
  );
  show();
  return {
    el,
    onKey(e) {
      if (/^[0-9.]$/.test(e.key)) return press(e.key), true;
      if (e.key === "Backspace") return erase(), true;
      if (e.key === "Enter") return submit(), true;
      if (e.key === "Tab" && vals.length > 1) {
        cur = (cur + 1) % vals.length;
        return show(), true;
      }
      return false;
    },
  };
}

export function choicePad(q, g, onAnswer) {
  const pics = q.cfig ?? null;
  // 理科・社会の長い答えは 1れつで
  const longest = Math.max(...q.choices.map((c) => String(c).length));
  const masu = q.bun && q.form !== "read"; // 漢字ノートの マスに 入れて 見せる
  // 漢字の問題は 字を 大きく（is-moji）。長さで 大きさを かえる
  const moji = q.bun ? ` is-moji is-${q.form === "read" ? "yomi" : "kaki"} n${Math.min(longest, 8)}` : "";
  const el = h("div", {
    class: "picks" + (moji || (pics ? " is-pics" : longest > 9 ? " is-wide" : longest > 5 ? " is-mid" : "")),
  });
  let locked = false;
  const btns = q.choices.map((c, i) =>
    h(
      "button",
      { class: "pick", type: "button", onClick: () => choose(i) },
      pics ? h("span", { class: "pick-fig", html: figHTML(pics[i]) }) : null,
      h("span", { class: "pick-text", html: masu ? [...c].map((x) => `<i class="masu">${x}</i>`).join("") : rich(c, { ruby: !q.bun }) }),
    ),
  );
  function choose(i) {
    if (locked) return;
    const c = q.choices[i];
    onAnswer(c, String(c), () => {
      locked = true;
      btns.forEach((b, j) => {
        b.disabled = true;
        if (String(q.choices[j]) === String(q.answer)) b.classList.add("is-answer");
      });
      if (String(c) !== String(q.answer)) btns[i].classList.add("is-wrong");
    });
  }
  el.append(...btns);
  return {
    el,
    onKey(e) {
      const i = Number(e.key) - 1;
      if (!Number.isInteger(i) || !btns[i]) return false;
      choose(i);
      return true;
    },
  };
}
