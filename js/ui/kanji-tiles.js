// 漢字の ふだ：1つの 単元の 字を ならべる。書けた 字には 花まる。おすと 書く れんしゅうへ
import { h } from "./dom.js";
import { t, unitLabel } from "../strings.js";
import { hanamaru } from "./kaku.js";

export function kanjiTiles(ctx, unit, back) {
  const p = ctx.profile();
  const list = [...unit.kanji];
  return h(
    "div",
    { class: "kj-tiles" },
    list.map((k) =>
      h(
        "button",
        {
          class: "kj-tile" + (p.kaki?.[k] ? " is-wrote" : ""),
          type: "button",
          "aria-label": p.kaki?.[k] ? t("renshu.has", p.grade, { k }) : k,
          onClick: () => ctx.go("renshu", { kanji: k, list, title: unitLabel(unit, p.grade), back }),
        },
        h("b", { text: k }),
        p.kaki?.[k] ? hanamaru() : null,
      ),
    ),
  );
}
