// おうちの人のページの いちばん上「1週間のまとめ」の 画面。計算は js/week.js。
import { h } from "./dom.js";
import { weekSummary, weekWords, stuckUnits, timeText, minuteTicks, pct, SUBJECT_NAME, writtenKanji } from "../week.js";

const DOW = ["日", "月", "火", "水", "木", "金", "土"];
const md = (d) => `${Number(d.slice(5, 7))}/${Number(d.slice(8, 10))}`;
const dow = (d) => DOW[new Date(`${d}T12:00:00Z`).getUTCDay()];
const rateText = (ok, n) => (n ? `${pct(ok, n)}%` : "—");

function tiles(w) {
  const b = w.before;
  const one = (label, value, prev) =>
    h(
      "div",
      { class: "wk-tile" },
      h("span", { class: "wk-label", text: label }),
      h("b", { class: "wk-value", text: value }),
      b ? h("span", { class: "wk-prev", text: `前の7日間は${prev(b)}` }) : null,
    );
  return h(
    "div",
    { class: "wk-tiles" },
    one("勉強した日", `${w.now.days}日`, (x) => `${x.days}日`),
    one("勉強した時間", timeText(w.now.sec), (x) => timeText(x.sec)),
    one("解いた問題", `${w.now.n}問`, (x) => `${x.n}問`),
    one("正解率", rateText(w.now.ok, w.now.n), (x) => rateText(x.ok, x.n)),
  );
}

// 日ごとの 時間（ぼう 7本）。ぼうに 触れる・指でおす・Tabで えらぶ と、その日の 中身が 出る
function dayChart(w) {
  const ticks = minuteTicks(Math.max(...w.days.map((d) => d.sec)) / 60);
  const top = ticks.at(-1) * 60;
  const most = Math.max(...w.days.map((d) => d.sec));
  const tip = h("div", { class: "wk-tip", role: "status" });
  tip.hidden = true;
  const words = (d) =>
    !d.known
      ? "まだ記録を始めていません"
      : d.days
        ? [d.n ? `${d.n}問のうち${d.ok}問正解` : "", d.write ? `漢字を書く練習${timeText(d.write)}` : ""].filter(Boolean).join("・")
        : "勉強した記録がありません";
  const plot = h("div", { class: "wk-plot" });
  let shown = null;
  const show = (el, d) => {
    shown = el;
    tip.replaceChildren(h("b", { text: d.days ? timeText(d.sec) : "なし" }), h("span", { text: `${md(d.d)}（${dow(d.d)}）` }), h("span", { text: words(d) }));
    tip.hidden = false;
    // ぼうの 上に 出し、はしの日は 外へ はみ出さない
    const x = el.offsetLeft + el.offsetWidth / 2;
    const half = tip.offsetWidth / 2;
    tip.style.left = `${Math.max(half, Math.min(plot.offsetWidth - half, x))}px`;
    tip.style.bottom = `${Math.min(78, (d.sec / top) * 100)}%`;
  };
  const hide = (el) => {
    if (shown !== el) return;
    shown = null;
    tip.hidden = true;
  };
  const cols = w.days.map((d) => {
    const el = h(
      "div",
      {
        class: "wk-day" + (d.known ? "" : " is-unknown"),
        tabindex: "0",
        role: "img",
        "aria-label": `${md(d.d)} ${dow(d.d)}曜日 ${d.days ? timeText(d.sec) : ""} ${words(d)}`,
        onPointerenter: () => show(el, d),
        onPointerdown: () => show(el, d),
        onPointerleave: (ev) => ev.pointerType === "mouse" && hide(el),
        onFocus: () => show(el, d),
        onBlur: () => hide(el),
      },
      d.known
        ? h(
            "span",
            { class: "wk-bar", style: `height:${(d.sec / top) * 100}%` },
            // 数字は、いちばん 長い日だけに 書く（ほかは 目もり・ふれる・表で 読む）
            d.sec === most && most > 0 && w.days.findIndex((x) => x.sec === most) === w.days.indexOf(d)
              ? h("b", { class: "wk-cap", text: timeText(d.sec) })
              : null,
          )
        : h("span", { class: "wk-none", text: "–" }),
    );
    return el;
  });
  plot.append(
    ...ticks.map((m) => h("i", { class: "wk-grid" + (m ? "" : " is-base"), style: `bottom:${(m / ticks.at(-1)) * 100}%` })),
    ...cols,
    tip,
  );
  return h(
    "figure",
    { class: "wk-fig" },
    h("figcaption", { text: "日ごとの勉強した時間（分）" }),
    h(
      "div",
      { class: "wk-chart" },
      h(
        "div",
        { class: "wk-axis", "aria-hidden": "true" },
        ticks.map((m) => h("span", { style: `bottom:${(m / ticks.at(-1)) * 100}%`, text: String(m) })),
      ),
      plot,
      h(
        "div",
        { class: "wk-days", "aria-hidden": "true" },
        w.days.map((d) => h("span", { class: d.d === w.to ? "is-today" : "" }, h("b", { text: d.d === w.to ? "今日" : dow(d.d) }), h("small", {}, h("i", { text: `${Number(d.d.slice(5, 7))}/` }), String(Number(d.d.slice(8, 10)))))),
      ),
    ),
    w.days.some((d) => !d.known) ? h("p", { class: "note", text: `記録は${md(w.since)}から始まっています。「–」は、始める前の日です。` }) : null,
  );
}

function subjectRates(w) {
  return h(
    "figure",
    { class: "wk-fig" },
    h("figcaption", { text: "教科ごとの正解率" }),
    h(
      "ul",
      { class: "wk-rates" },
      w.subjects.map((k) => {
        const [n, ok] = w.now.s[k] ?? [0, 0];
        return h(
          "li",
          {},
          h("span", { class: "wk-name" }, h("b", { text: SUBJECT_NAME[k] }), h("small", { text: n ? `${n}問` : "0問" })),
          h("span", { class: "wk-track", "aria-hidden": "true" }, n ? h("i", { style: `width:${pct(ok, n)}%` }) : null),
          h("b", { class: "wk-pct", text: rateText(ok, n) }),
        );
      }),
    ),
  );
}

// グラフと 同じ中身の 表
function table(w) {
  const b = w.before;
  const cell = (tag, text) => h(tag, { text });
  const line = (head, cells) => h("tr", {}, h("th", { scope: "row", text: head }), cells.map((c) => cell("td", c)));
  const head = (...names) => h("thead", {}, h("tr", {}, names.map((n) => h("th", { scope: "col", text: n }))));
  return h(
    "details",
    { class: "wk-table" },
    h("summary", { text: "数字を表で見る" }),
    h(
      "div",
      { class: "wk-tables" },
      h(
        "table",
        {},
        head("日", "時間", ...(w.now.write ? ["書く練習"] : []), "問題", "正解", "正解率"),
        h(
          "tbody",
          {},
          w.days.map((d) =>
            line(
              `${md(d.d)}（${dow(d.d)}）`,
              !d.known || !d.days
                ? [d.known ? "なし" : "記録前", ...(w.now.write ? [""] : []), "", "", ""]
                : [timeText(d.sec), ...(w.now.write ? [d.write ? timeText(d.write) : ""] : []), `${d.n}問`, `${d.ok}問`, rateText(d.ok, d.n)],
            ),
          ),
        ),
      ),
      h(
        "table",
        {},
        head("教科", "この7日間", "前の7日間"),
        h(
          "tbody",
          {},
          w.subjects.map((k) => {
            const t = (x) => (x?.s[k] ? `${rateText(x.s[k][1], x.s[k][0])}（${x.s[k][0]}問）` : "なし");
            return line(SUBJECT_NAME[k], [t(w.now), b ? t(b) : "まだ比べられません"]);
          }),
        ),
      ),
    ),
  );
}

function stuck(profile, today) {
  const s = stuckUnits(profile, today);
  const foot = s.graduated ? `できるようになってノートから消えた問題は、これまでに${s.graduated}問です。` : "";
  if (!s.all) return h("div", { class: "wk-stuck" }, h("h3", { text: "まだできていない問題" }), h("p", { class: "note", text: `今はありません。${foot}` }));
  return h(
    "div",
    { class: "wk-stuck" },
    h("h3", { text: `まだできていない問題（${s.all}問）` }),
    h(
      "ul",
      {},
      s.rows.map(({ unit, n, what, math }) =>
        h(
          "li",
          {},
          h("span", { class: "wk-where", text: unit.subject === "kanji" ? `${unit.grade}年` : `${unit.grade}年 ${SUBJECT_NAME[unit.subject]}` }),
          h("b", { text: unit.name.replace(/^\d年の漢字 /, "漢字 ") }),
          h("span", { class: "wk-n", text: `${n}問` }),
          what.length
            ? h("span", { class: "wk-what" }, unit.subject === "kanji" ? what.slice(0, 8).map((x) => h("span", { text: x })) : `${math ? "例：" : ""}${what[0]}`)
            : null,
        ),
      ),
    ),
    h("p", {
      class: "note",
      text: `まちがえた問題は「まちがいノート」に入り、次の日・3日後・7日後にもう一度出ます。3回できると消えます。今日出る分は${s.due}問です。${foot}`,
    }),
  );
}

export function weekSection(profile, today) {
  const w = weekSummary(profile, today);
  const has = w.since !== null;
  const kaki = writtenKanji(profile);
  return h(
    "section",
    { class: "wk" },
    h("div", { class: "wk-head" }, h("h2", { text: "1週間のまとめ" }), h("span", { class: "note", text: `${md(w.from)}（${dow(w.from)}）〜${md(w.to)}（${dow(w.to)}）` })),
    // 1文ずつ ひとまとまりで 折りかえす
    h("p", { class: "wk-words" }, weekWords(w).split(/(?:。)/).filter(Boolean).map((x) => h("span", { text: `${x}。` }))),
    has ? tiles(w) : null,
    has && w.now.days ? h("div", { class: "wk-figs" }, dayChart(w), subjectRates(w)) : null,
    has && w.now.days ? table(w) : null,
    has && !w.before ? h("p", { class: "note", text: `前の7日間との比較は、記録がそろう${md(w.beforeFrom)}から出ます。` }) : null,
    has || (profile.notes ?? []).length ? stuck(profile, today) : null,
    kaki.length
      ? [
          h("h3", { text: "手で書けた漢字" }),
          h("p", { class: "wk-kaki" }, kaki.map((r) => h("span", {}, `${r.grade}年 `, h("b", { text: `${r.n}字` }), ` / ${r.all}字`))),
          h("p", { class: "note", text: "画面に手で書いて、形と書き順が合った漢字です。6画以上の字は、お手本を1〜3画だけ見た場合も数えます。どの字が書けたかは、こどもの画面の「ずかん」→「漢字」で見えます。" }),
        ]
      : null,
    has
      ? h("p", { class: "note", text: "正解率は、1回目の答えで数えています（やり直しは入れません）。時間は、問題が出てから答えるまで（1問につき2分まで）と、漢字を書く練習（1字につき90秒まで）の合計です。途中でやめた回は入りません。" })
      : null,
  );
}
