// 自分で 字を 書く。指・ペン・マウスの どれでも 書ける。
//   writer   … ます 1つ分。1画ずつ お手本と くらべ、よければ お手本の 線に そろう
//   kakuPad  … 問題の 答える所（pads.js と 同じ { el, onKey }）
//   orderFig … 書き順の 絵（せつめい・れんしゅう）
// 線の 判定は js/kaki.js、お手本は data/kanji/kaki-g*.js（KanjiVG）。
import { h, s } from "./dom.js";
import { t } from "../strings.js";
import { BOX, strokesOf, judgeStroke, openStrokes, allowance, resample, looks, mistaken } from "../kaki.js";
import { INFO, partsOf, isKanji } from "../kanji-bun.js";
import { sfx, strokeSound } from "./sfx.js";

const U = BOX * 10; // 絵の 目もり（お手本の データと 同じ）

// ---- お手本（学年ごと。はじめて 使う ときに 読む）----
const files = new Map();
let again = 0; // 読みこめなかった ファイルは、名前を かえないと 読みなおせない ブラウザが ある
function load(grade) {
  if (!files.has(grade)) {
    const p = import(`../../data/kanji/kaki-g${grade}.js${again ? `?${again}` : ""}`).then((m) => m[`KAKI_G${grade}`]);
    p.catch(() => {
      again += 1;
      files.delete(grade);
    });
    files.set(grade, p);
  }
  return files.get(grade);
}
export const strokesFor = async (kanji) => strokesOf((await load(INFO.get(kanji).grade))[kanji]);
// まちがえやすい字の お手本 [[字, ちがいの ことば, 画], …]。読めなければ くらべない だけ
const rivalsFor = (kanji) => Promise.all(looks(kanji).map(async ([k, how]) => [k, how, await strokesFor(k)])).catch(() => []);
export const preload = (kanji) => Promise.all([strokesFor(kanji).catch(() => {}), rivalsFor(kanji)]);
// べつの字に なって いる ときの ひとこと
export const mixText = (mix, g) => t(`mix.${mix.how}`, g, { k: mix.kanji });
// 「～に 見える。」の あとは、ひとまとまりで 次の 行へ
export const mixHTML = (text) => text.replace(/。(.+)$/s, '。<span class="kk-how">$1</span>');

const line = (pts) => "M" + pts.map((p) => `${Math.round(p[0] * 10)},${Math.round(p[1] * 10)}`).join("L");
const grid = () =>
  s(
    "g",
    { class: "kk-grid" },
    s("rect", { x: 0, y: 0, width: U, height: U }),
    s("path", { d: `M${U / 2},0V${U}M0,${U / 2}H${U}` }),
  );

// ---- ます ----
// trace … うすい 字を なぞる。ease … 判定の 甘さ
// say(しるし, まちがいか) … ひとこと。onStuck() … 同じ 画で 何回も 止まって いる
// onEnd({ helped: お手本を 見た 画, mix: べつの字に なって いる ときだけ { kanji, how, by } }) … ぜんぶ 書けた
let penAt = -Infinity; // さいごに ペンで 書いた とき
export function writer(kanji, strokes, { trace = false, ease = 1, say = () => {}, onEnd = () => {}, onStuck = () => {} } = {}) {
  const gTrace = s("g", { class: "kk-trace" }, trace ? strokes.map((x) => s("path", { d: x.d })) : []);
  const gNext = s("g", { class: "kk-next" });
  const gInk = s("g", { class: "kk-ink" });
  const svg = s("svg", { class: "kk-svg", viewBox: `0 0 ${U} ${U}`, role: "img", "aria-label": "かく ところ" }, grid(), gTrace, gNext, gInk);
  const done = strokes.map(() => false);
  const helped = new Set();
  const allow = allowance(strokes.length);
  const inks = []; // 画の 番号 → { path, pts: 書いた ままの 線 }
  let rivals = [];
  if (!trace) rivalsFor(kanji).then((x) => (rivals = x));
  let miss = 0;
  let shown = -1; // お手本を 出して いる 画
  let asIs = false; // 書いた ままの 線を 見せて いる

  const next = () => openStrokes(kanji, done)[0];
  // 次の 1画の お手本：うすい 線の 上を、光が 書く むきに 走る
  function guide(i) {
    shown = i;
    if (i === undefined) return gNext.replaceChildren();
    const { d, len, pts } = strokes[i];
    const run = s("path", { class: "kk-run", d, style: `--len:${Math.ceil(len * 10)}` });
    gNext.replaceChildren(s("path", { class: "kk-ghost", d }), run, s("circle", { class: "kk-start", cx: pts[0][0] * 10, cy: pts[0][1] * 10, r: 40 }));
  }
  function help() {
    const i = next();
    if (i === undefined || shown === i) return;
    helped.add(i);
    guide(i);
    say("follow");
  }

  // 書いた 線が、お手本の 場所へ すっと うごく
  function settle(path, pts, i) {
    const to = strokes[i].pts;
    const from = resample(pts);
    const t0 = performance.now();
    path.setAttribute("class", helped.has(i) ? "is-helped" : "");
    const step = (now) => {
      if (asIs) return;
      const k = Math.min(1, (now - t0) / 150);
      const e = 1 - (1 - k) ** 3;
      path.setAttribute("d", k < 1 ? line(from.map((p, j) => [p[0] + (to[j][0] - p[0]) * e, p[1] + (to[j][1] - p[1]) * e])) : strokes[i].d);
      if (k < 1) requestAnimationFrame(step);
    };
    step(t0);
  }

  // はなした 線を 見る。quiet … 手のひらかも しれない 線。合って いれば 使い、ちがえば だまって けす
  function finish({ pts, path }, quiet) {
    const r = judgeStroke(pts, strokes, kanji, done, ease);
    if (r.v === "ok") {
      for (const x of live.values()) rest(x); // 書いて いる 間 さわって いたのは 手のひら
      done[r.i] = true;
      inks[r.i] = { path, pts };
      miss = 0;
      const n = done.filter(Boolean).length;
      strokeSound(n - 1);
      if (n === strokes.length) {
        guide();
        const mix = trace ? null : mistaken(inks.map((x) => x.pts), strokes, rivals);
        if (mix) {
          // お手本に そろえずに、書いた ままの 字を 見せる
          asIs = true;
          inks.forEach((x, i) => {
            x.path.setAttribute("d", smooth(x.pts));
            x.path.setAttribute("class", mix.by.includes(i) ? "is-off" : "");
          });
          sfx("ng");
        } else {
          settle(path, pts, r.i);
          svg.classList.add("is-done");
          say("good");
        }
        onEnd({ helped: [...helped], mix });
        return;
      }
      settle(path, pts, r.i);
      say("");
      // なぞる ときは つづけて 出す。お手本を たくさん 見た ときも、のこりは 出した まま（見た 数には 入れない）
      if (trace) guide(next());
      else if (helped.size > allow) {
        guide(next());
        say("follow");
      } else guide();
      return;
    }
    if (quiet) return path.remove();
    path.setAttribute("class", "is-bad");
    setTimeout(() => path.remove(), 420);
    const s0 = strokes[next()];
    if (r.v === "short" || reach(pts) < Math.min(8, s0.len * 0.4)) {
      // 手が さわった だけの ことも あるので、点の 近くの ときだけ 言う
      const p = pts[0];
      if (s0.len < 24 && Math.hypot(p[0] - s0.pts[8][0], p[1] - s0.pts[8][1]) < 20) say("short", true);
      return;
    }
    miss += 1;
    sfx("ng");
    if (miss >= 2 && !trace && shown !== next()) help();
    else say(r.v, true);
    if (miss >= 4) onStuck();
  }

  // ---- 指・ペン ----
  // 書く 手の ひらが、先に ついたり、書いて いる 間に ついたり する。
  // さわって いる ものを ぜんぶ おぼえて おき、はなした ときに 1本ずつ 見る
  const live = new Map(); // pointerId → { pen, born, pts, path, k, box, other: いっしょに さわって いた ほかの 線の 大きさ, dead }
  let born = 0;
  const reach = (pts) => {
    const [xs, ys] = [pts.map((p) => p[0]), pts.map((p) => p[1])];
    return Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  };
  const smooth = (pts) => {
    if (pts.length < 3) return line(pts.length > 1 ? pts : [pts[0], [pts[0][0] + 0.1, pts[0][1]]]);
    let d = `M${pts[0].map((v) => (v * 10).toFixed(0))}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [a, b] = [pts[i], pts[i + 1]];
      d += `Q${a.map((v) => (v * 10).toFixed(0))},${((a[0] + b[0]) * 5).toFixed(0)},${((a[1] + b[1]) * 5).toFixed(0)}`;
    }
    return d + `L${pts.at(-1).map((v) => (v * 10).toFixed(0))}`;
  };
  // 書く 線では ない と 分かった（はなすまで 見ない）
  function rest(x) {
    x.dead = true;
    x.path.remove();
  }
  const push = (x, e) => x.pts.push([(e.clientX - x.box.x) * x.k, (e.clientY - x.box.y) * x.k]);
  svg.addEventListener("pointerdown", (e) => {
    if (e.button > 0 || done.every(Boolean)) return;
    e.preventDefault();
    const pen = e.pointerType === "pen";
    const b = svg.getBoundingClientRect();
    const side = Math.min(b.width, b.height);
    const x = { pen, born: (born += 1), pts: [], other: 0, dead: false, path: s("path", { class: "is-live" }), k: BOX / side, box: { x: b.left + (b.width - side) / 2, y: b.top + (b.height - side) / 2 } };
    push(x, e);
    gInk.append(x.path);
    if (pen) {
      penAt = performance.now();
      for (const y of live.values()) rest(y);
    } else if ([...live.values()].some((y) => y.pen)) rest(x);
    live.set(e.pointerId, x);
    try {
      svg.setPointerCapture(e.pointerId);
    } catch {
      /* つかまえられなくても 書ける */
    }
  });
  svg.addEventListener("pointermove", (e) => {
    const x = live.get(e.pointerId);
    if (!x || x.dead) return;
    e.preventDefault();
    const list = e.getCoalescedEvents?.() ?? [];
    for (const y of list.length ? list : [e]) push(x, y);
    x.path.setAttribute("d", smooth(x.pts));
    // いくつも さわって いる ときは、いちばん 大きく うごいた 線だけ 見せる
    if (live.size > 1) {
      const all = [...live.values()].filter((y) => !y.dead);
      const top = Math.max(...all.map((y) => reach(y.pts)));
      for (const y of all) y.path.classList.toggle("is-rest", reach(y.pts) < top);
    }
  });
  svg.addEventListener("pointerup", (e) => {
    const x = live.get(e.pointerId);
    live.delete(e.pointerId);
    if (!x || x.dead) return;
    const size = reach(x.pts);
    const others = [...live.values()].filter((y) => !y.dead);
    for (const y of others) {
      y.other = Math.max(y.other, size);
      x.other = Math.max(x.other, reach(y.pts));
    }
    // 手のひららしい：ペンを 使って いる ときの 指／ほかの 線と くらべて 大きくない／あとから 来た 指が まだ あって、画の 半分も 書いて いない
    const palm = performance.now() - penAt < 20000 || size < x.other * 2 || (others.some((y) => y.born > x.born) && size < strokes[next()].len * 0.5);
    finish(x, !x.pen && palm);
  });
  svg.addEventListener("pointercancel", (e) => {
    live.get(e.pointerId)?.path.remove();
    live.delete(e.pointerId);
  });

  // 右下に 花まる
  const stamp = () =>
    svg.append(s("g", { class: "kk-stamp", transform: "translate(596 596) scale(.52)" }, s("circle", { cx: 545, cy: 545, r: 400 }), s("path", { d: flower, pathLength: 100 })));

  if (trace) guide(next());
  return { el: svg, help, helped, stamp };
}

// ---- ことばの ます（学□）。上に 読み ----
function wordLine(b, target) {
  const slots = [];
  const cell = (c) => {
    const el = h("i", { class: "masu" + (c === target ? " is-blank" : ""), text: c === target ? "" : c });
    if (c === target) slots.push(el);
    return el;
  };
  const parts = partsOf(b.w, b.y);
  const el = h(
    "p",
    { class: "kk-word" + ([...b.w].length > 3 ? " is-many" : "") },
    parts
      ? parts.map((p) => h("span", { class: "kk-ch" }, h("small", { text: isKanji(p.c) ? p.y : "" }), cell(p.c)))
      : h("span", { class: "kk-ch" }, h("small", { text: b.y }), h("span", {}, [...b.w].map(cell))),
  );
  return {
    el,
    fill(kanji = target) {
      for (const x of slots) {
        x.textContent = kanji;
        x.classList.replace("is-blank", "is-new");
      }
    },
  };
}

// ---- 問題の 答える所 ----
// 書けたら onAnswer(答え, …)。お手本を 見すぎた とき・べつの字に なって いる ときは まちがいに して、書き順の せつめいへ
//   onFail … お手本が 読めない。onStuck … 何回 書いても 通らない
export function kakuPad(q, g, onAnswer, { onFail = () => {}, onStuck = () => {} } = {}) {
  const kanji = q.target;
  const word = wordLine(q.bun, kanji);
  const note = h("p", { class: "kk-note", role: "status", html: t("kaku.start", g) });
  const hint = h("button", { class: "kk-hint", type: "button", html: t("kaku.hint", g), onClick: () => w?.help() });
  const board = h("div", { class: "kk-board" });
  const el = h("div", { class: "kaku" }, word.el, board, note, hint);
  let w = null;
  strokesFor(kanji).then(
    (strokes) => {
      w = writer(kanji, strokes, {
        ease: INFO.get(kanji).grade <= 2 ? 1.25 : 1.15,
        say(v, bad = false) {
          note.innerHTML = v ? t(`kaku.${v}`, g) : "";
          note.className = "kk-note" + (bad ? " is-bad" : v === "good" ? " is-good" : "");
        },
        onStuck,
        onEnd({ helped, mix }) {
          const ok = !mix && helped.length <= allowance(strokes.length);
          q.missed = mix ? mix.by : helped;
          q.mixed = mix && mixText(mix, g);
          q.wrote = ok; // 自分の 手で 書けた（えらぶ形で 答えた ときは つかない）
          word.fill(mix?.kanji);
          hint.disabled = true;
          if (!ok) {
            note.innerHTML = mix ? mixHTML(q.mixed) : t("kaku.mine", g);
            note.className = "kk-note" + (mix ? " is-bad" : "");
          }
          onAnswer(ok ? q.answer : "", ok ? q.answer : (mix?.kanji ?? t("kaku.mine", g)), () =>
            el.classList.add("is-locked", ok ? "is-ok" : "is-ng"),
          );
        },
      });
      board.replaceChildren(w.el);
    },
    () => onFail(),
  );
  return { el, onKey: () => false };
}

// ---- はなまる ----
const flower = (() => {
  const C = 545;
  const pt = (r, a) => `${Math.round(C + r * Math.cos(a))},${Math.round(C + r * Math.sin(a))}`;
  const spiral = Array.from({ length: 67 }, (_, i) => pt(30 + i * 3.7, -Math.PI / 2 + (i / 66) * Math.PI * 5));
  const petals = Array.from({ length: 9 }, (_, i) => {
    const a = Math.PI / 2 + ((i + 1) / 9) * Math.PI * 2;
    return `A104,104 0 0 1 ${pt(300, a)}`;
  });
  return `M${spiral.join("L")}L${pt(300, Math.PI / 2)}${petals.join("")}`;
})();
export const hanamaru = () => s("svg", { class: "kk-hana", viewBox: "60 60 970 970", "aria-hidden": "true" }, s("path", { d: flower, pathLength: 100 }));

// ---- 書き順の 絵 ----
// 左に「書いて 見せる 絵」、右に 1画ずつ ふえる コマ。絵を さわると はじめから。
//   marked … 色を かえる 画（お手本を 見た 所）
const AGAIN =
  '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.2-5.1" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M19.6 3.4v4.4h-4.4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export function orderFig(kanji, marked = []) {
  const el = h("div", { class: "kk-fig" });
  strokesFor(kanji).then(
    (strokes) => {
      const mark = (i) => (marked.includes(i) ? "is-helped" : "");
      const inks = strokes.map((x, i) => s("path", { d: x.d, class: mark(i) }));
      const svg = s(
        "svg",
        { class: "kk-svg", viewBox: `0 0 ${U} ${U}` },
        grid(),
        s("g", { class: "kk-trace" }, strokes.map((x) => s("path", { d: x.d }))),
        s("g", { class: "kk-ink" }, inks),
      );
      const frames = strokes.map((_, i) =>
        h(
          "li",
          { class: "kk-frame " + mark(i) },
          s(
            "svg",
            { viewBox: "-190 -170 1300 1300", "aria-hidden": "true" }, // 左上は 番号の 場所
            s("g", { class: "kk-ink" }, strokes.slice(0, i + 1).map((x, j) => s("path", { d: x.d, class: j === i ? "is-new" : "is-old" }))),
          ),
          h("small", { text: String(i + 1) }),
        ),
      );
      const stage = h("button", { class: "kk-play", type: "button", "aria-label": "もう 一度 見る" }, svg, h("span", { class: "kk-again", html: AGAIN }));
      el.replaceChildren(stage, h("ol", { class: "kk-frames" }, frames));

      let timers = [];
      const all = strokes.reduce((a, x) => a + x.len, 0);
      const speed = Math.max(0.1, (all * 0.5 + strokes.length * 26) / 7000); // 1ミリ秒に すすむ 長さ。長い 字も 7秒くらいで
      const now = (k) => frames.forEach((f, i) => f.classList.toggle("is-now", i === k));
      function play() {
        timers.forEach(clearTimeout);
        timers = [];
        let at = 250;
        strokes.forEach((x, i) => {
          const len = Math.ceil(x.len * 10) + 4;
          const ms = Math.max(120, (x.len * 0.5) / speed);
          inks[i].style.strokeDasharray = `${len} ${len + 200}`;
          for (const a of inks[i].getAnimations?.() ?? []) a.cancel();
          inks[i].animate?.(
            [
              { strokeDashoffset: len, opacity: 0 },
              { strokeDashoffset: len * 0.98, opacity: 1, offset: 0.02 },
              { strokeDashoffset: 0, opacity: 1 },
            ],
            { duration: ms, delay: at, fill: "both" },
          );
          timers.push(setTimeout(now, at, i));
          at += ms + 26 / speed;
        });
        timers.push(setTimeout(now, at, -1));
        // しばらく 見せてから、もう 一度
        timers.push(setTimeout(() => el.isConnected && play(), at + 2600));
      }
      stage.addEventListener("click", (e) => {
        e.stopPropagation();
        play();
      });
      play();
    },
    () => el.remove(),
  );
  return el;
}
