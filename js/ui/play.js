// もんだいを解く画面（画面いっぱい）。途中でやめたら記録しない。
//   {unitId}                 … 単元の挑戦（10問・バッジが動く）
//   {unitId, quest, n}       … きょうのクエスト（n=5 の回はバッジを動かさない）
//   {gate:{grade,subject}}   … 関門（地図のしるしだけ）
//   {note:true}              … まちがいノート（きょう 出す分）
//   {placement:{grade,subject}} … はじめのチェック（バトルにしない）
//
// 画面の だんかい（.pl の data-mode）
//   ask … 問題の紙と 答える所が 出ている ／ cine … 紙が よけて たたかいが 画面いっぱい
//   told … せつめい ／ end … けっか
import { h } from "./dom.js";
import {
  t,
  unitLabel,
  dateLabel,
  escapeHtml as escapeText,
} from "../strings.js";
import { badgeChip } from "./common.js";
import {
  buildUnitSession,
  buildGateSession,
  buildNoteSession,
  retryQuestion,
} from "../session.js";
import { judge, answerText } from "../answer.js";
import { bunText } from "../kanji-bun.js";
import { dueNotes, NOTE_SIZE } from "../notebook.js";
import { battleStage } from "./battle.js";
import { chestPic, shardPic, nakamaPic, enemyPic } from "./pic.js";
import { sfx } from "./sfx.js";
import { music, mood, bgmButton } from "./bgm.js";
import { memoPad } from "./memo.js";
import { figHTML } from "./fig.js";
import { rich } from "./rich.js";
import { bunHTML, stepView, speakText } from "./bun-view.js";
import { speakButton, hush } from "./yomiage.js";
import { numberPad, choicePad } from "./pads.js";
import { kakuPad, orderFig, preload } from "./kaku.js";
import { companionView, pickMore, MORE_REWARDS } from "../daily.js";
import { buildPlacement, applyPlacement } from "../placement.js";
import {
  recordTry,
  recordStudy,
  completeQuest,
  completeMore,
  setGate,
  recordFreeStudy,
  freeStudyResult,
  beatFoe,
  writeKanji,
  WIN_RATE,
  GATE_RATE,
} from "../state.js";
import { coinsFor } from "../crane-link.js";
import { badgeOf, nextGoldDate, silverDates } from "../badge.js";
import { levelOf } from "../level.js";
import { unitById } from "../units.js";
import { enemyOf } from "../enemies.js";

const RANK = ["none", "tried", "weak", "bronze", "silver", "mastered", "gold"];
const MEDALS = new Set(["bronze", "silver", "gold", "mastered"]);
const MAX_THINK = 120; // 1問に 数える時間の 上限（秒）。おきっぱなしを 数えない

// 自分で 書く問題を、書いて 答えるか・えらんで 答えるか（さわれない 画面の パソコンだけ。端末ごとに おぼえる）
const WAY = "yume-yama-kaku";
const canTouch = () => window.matchMedia?.("(any-pointer: coarse)").matches ?? true;
function handWay(next) {
  try {
    if (next !== undefined) localStorage.setItem(WAY, next ? "write" : "pick");
    return localStorage.getItem(WAY) !== "pick";
  } catch {
    return true;
  }
}

// いまのバッジから、次に要ることを文にする（バッジずかんでも使う）
export function needText(rec, grade, todayStr) {
  const b = badgeOf(rec);
  if (b.badge === "gold") return t("need.done", grade);
  if (b.badge === "silver") {
    const d = nextGoldDate(rec);
    return d && d > todayStr
      ? t("need.goldWait", grade, { date: dateLabel(d, grade) })
      : t("need.goldNow", grade);
  }
  if (b.badge === "mastered") return t("need.masteredHint", grade);
  if (b.badge === "bronze")
    return silverDates(rec).length >= 1
      ? t("need.silver2", grade)
      : t("need.silver1", grade);
  return t("need.bronze", grade);
}

// けっかに出す、クレーンのコインの1行。before＝解く前の数
function coinLine(ctx, before, why, half = false) {
  const g = ctx.profile().grade;
  const got = coinsNow(ctx) - before;
  const line = (key, vars) =>
    h(
      "p",
      { class: "result-coin" + (got > 0 ? " is-get" : "") },
      h("i", { class: "crane-coin" }),
      h("span", { html: t(key, g, vars) }),
    );
  if (got > 0) return line("coin.get", { n: got });
  if (why === "same") return line("coin.same");
  if (why === "low") return line(half ? "coin.lowCheck" : "coin.low");
  return why === "ok" ? line("coin.full") : null;
}
function coinsNow(ctx) {
  try {
    return coinsFor(window.localStorage, ctx.profileId, ctx.today());
  } catch {
    return 0;
  }
}

export function mount(el, ctx, params = {}) {
  const p = ctx.profile();
  const g = p.grade;
  const isPlacement = Boolean(params.placement);
  const isNote = Boolean(params.note);
  const gate = params.gate ?? null;
  const questSlot = params.quest ?? null;
  // 宝箱のあとの「つづき」（10問・バッジも動く）
  const isMore = questSlot === "more";
  const size = questSlot && params.n === 5 ? 5 : 10;
  const today = ctx.today();
  let questions;
  try {
    questions = isPlacement
      ? buildPlacement(params.placement.grade, params.placement.subject)
      : isNote
        ? buildNoteSession(dueNotes(p.notes, today).slice(0, NOTE_SIZE))
        : gate
          ? buildGateSession(gate.grade, gate.subject)
          : buildUnitSession(params.unitId, size);
    if (!questions.length) throw new Error("問題が無い");
  } catch {
    ctx.go(isNote ? "home" : "pick");
    return;
  }
  // 書く問題の お手本を 先に 読んで おく
  for (const q of questions) if (q.yubi) preload(q.target);
  const unit = isPlacement || gate || isNote ? null : unitById(params.unitId);
  const results = []; // {unitId, k, ok}（まちがい直しは入れない）
  const wrongs = [];
  const mainTotal = questions.length;
  let retryAdded = false;
  let fixed = 0;
  let index = 0;
  let spent = 0; // 考えていた時間（秒）
  let shownAt = 0;

  // 金バッジに挑戦できる回と関門は「ぬし」
  const goldDay = unit ? nextGoldDate(p.units[unit.id]) : null;
  const isBoss =
    Boolean(gate) || (size === 10 && !!goldDay && goldDay <= today);
  const first = unitById(questions[0].unitId);
  const foe = isPlacement
    ? null
    : { grade: gate ? gate.grade : first.grade, subject: gate ? gate.subject : first.subject, boss: isBoss };
  const stage = foe ? battleStage(p, { ...foe, total: mainTotal }) : null;
  const backTo = questSlot || isNote ? "home" : "pick";
  const backParams = gate
    ? { subject: gate.subject }
    : unit
      ? { subject: unit.subject }
      : {};

  // ---- 画面の 骨組み（1回だけ 作り、問題ごとに 中身だけ 入れかえる）----
  const titleHtml = isPlacement
    ? t("placement.item", g, {
        g: params.placement.grade,
        s: t(`subject.${params.placement.subject}`, g),
      })
    : gate
      ? t("map.gate", g, { g: gate.grade })
      : isNote
        ? t("note.title", g)
        : escapeText(unitLabel(unit, g));
  const count = h("span", { class: "pl-count" });
  const quitNote = h("p", { class: "pl-quit-note", role: "status" });
  let armed = false;
  const quit = h("button", {
    class: "pl-quit",
    type: "button",
    html: t("play.quit", g),
    onClick: () => {
      if (!armed) {
        armed = true;
        quit.classList.add("is-armed");
        quitNote.innerHTML = t("play.quitConfirm", g);
        return;
      }
      ctx.go(isPlacement ? "home" : backTo, backParams);
    },
  });
  const memoBtn = h("button", {
    class: "pl-memo-btn",
    type: "button",
    html: t("play.memo", g),
    onClick: () => root.classList.toggle("is-memo"),
  });
  const bar = h(
    "header",
    { class: "pl-bar" },
    quit,
    h("span", { class: "pl-unit", html: titleHtml }),
    count,
    memoBtn,
    bgmButton(),
  );
  const win = h("div", { class: "pl-win", "aria-hidden": "true" });
  const paper = h("section", { class: "pl-q" });
  const right = h("section", { class: "pl-right" });
  const tell = h("section", { class: "pl-tell", role: "status" });
  const root = h(
    "div",
    { class: "pl" + (stage ? "" : " is-quiet") },
    stage?.el,
    win,
    paper,
    right,
    tell,
    bar,
    quitNote,
  );
  el.append(root);
  // うしろの ページは 動かさない
  document.documentElement.classList.add("no-scroll");

  // 2人が立つ「まど」の場所を 舞台に 伝える。
  // 紙が 右がわに あれば その左、下に あれば その上が「まど」
  let card = null; // けっかの紙
  function frame(instant = false) {
    if (!stage || !root.isConnected) return;
    const a = root.getBoundingClientRect();
    if (!a.width) return;
    const top = bar.isConnected ? 56 : 0;
    const m = root.dataset.mode;
    const sheet = m === "told" ? tell : m === "end" ? card : null;
    let r;
    if (m === "cine") r = { x: 0, y: 0, w: a.width, h: a.height };
    else if (sheet) {
      // transform（すべりこみ）の 影響を うけない 場所で はかる
      const x = sheet.offsetLeft;
      const y = sheet.offsetTop;
      r =
        x > a.width * 0.3
          ? { x: 0, y: top, w: x, h: a.height - top }
          : { x: 0, y: top, w: a.width, h: y - top };
    } else {
      const b = win.getBoundingClientRect();
      r = { x: b.left - a.left, y: b.top - a.top, w: b.width, h: b.height };
    }
    // まどが 低い ときは、敵の 名前を けす（上の ボタンと 重なる）。せつめいの 紙が 画面を おおう ときは、うごかしも しない
    const low = r.h <= 96;
    root.classList.toggle("is-cover", low);
    if (!(low && m === "told") && r.w > 60 && r.h > 40) stage.frame(r, instant);
  }
  // 説明の 絵が 1まいなら、紙の 高さに 合わせる。地図は あいて いる 高さまで 大きく（県の 名前を 読める ように）、
  // ほかの 絵は、あふれる ときだけ 小さく する
  function fitFig() {
    const figs = tell.querySelectorAll(".step-fig > .fig-svg");
    if (figs.length !== 1) return;
    const fig = figs[0];
    const list = tell.querySelector(".steps");
    const box = getComputedStyle(list).overflowY === "auto" ? list : tell;
    fig.style.removeProperty("--figh");
    if (fig.classList.contains("is-map")) fig.style.setProperty("--figh", "440px");
    const over = box.scrollHeight - box.clientHeight;
    if (over > 0) fig.style.setProperty("--figh", `${Math.max(150, Math.floor(fig.getBoundingClientRect().height - over))}px`);
  }
  const ro =
    typeof ResizeObserver === "function"
      ? new ResizeObserver(() => {
          fitFig();
          frame();
        })
      : null;
  ro?.observe(root);
  ro?.observe(win);
  function mode(m) {
    root.dataset.mode = m;
    // 考える あいだは 伴奏だけ。たたかいの 場面で、うたと たいこが 入る
    if (stage && m !== "end") mood(m === "cine" ? "full" : "think");
    frame();
  }

  // ---- 時間さで 動かすもの。画面を さわると とばせる ----
  let skip = null;
  function wait(ms, fn) {
    const id = setTimeout(run, ms);
    function run() {
      clearTimeout(id);
      if (skip === run) skip = null;
      if (root.isConnected) fn();
    }
    skip = run;
  }
  root.addEventListener("pointerdown", (e) => {
    if (root.dataset.mode === "cine" && !e.target.closest("button")) skip?.();
  });

  // ---- キーボード（Macで あそぶとき）----
  let keys = null; // いまの 画面が うける キー
  function onKey(e) {
    if (!root.isConnected) {
      document.removeEventListener("keydown", onKey);
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
    if (keys?.(e)) e.preventDefault();
  }
  document.addEventListener("keydown", onKey);

  // ---- せつめい ----
  const stepsOf = (q) =>
    q.steps ?? (q.explanation ? [q.explanation] : []);
  const stepEl = (st, i, many, q) =>
    h(
      "li",
      { class: "step" },
      many ? h("span", { class: "step-no", text: String(i + 1) }) : null,
      h(
        "div",
        { class: "step-body" },
        h("p", { html: rich(typeof st === "string" ? st : st.text, { ruby: !st.kanji }) }),
        typeof st === "object" && st.fig
          ? h("div", { class: "step-fig", html: figHTML(st.fig) })
          : null,
        typeof st === "object" && st.kaki ? h("div", { class: "step-fig is-kaki" }, orderFig(st.kaki, q.missed)) : null,
        typeof st === "object" && (st.parts || st.pair || st.bun)
          ? h("div", { class: "step-bun", html: stepView(st) })
          : null,
      ),
    );

  function advance() {
    // 本番の最後で まちがいが 残っていれば、「まちがい直し」が 続く
    index += 1;
    if (index >= questions.length && !isPlacement && !retryAdded && wrongs.length) {
      retryAdded = true;
      questions.push(...wrongs.map((w) => retryQuestion(w)));
    }
    if (index >= questions.length) finish();
    else drawQuestion();
  }

  // 漢字の 問題は、ふりがなを 自動で つけない（答えが 見えて しまう）
  const word = (q, s) => rich(s, { ruby: !q.bun });
  const speaker = (q) => (q.bun ? speakButton(speakText(q.bun)) : null);

  function tellAnswer(q, ok, mine, value) {
    const more = !isPlacement && !retryAdded && wrongs.length > 0;
    const isLast = index === questions.length - 1 && !more;
    const steps = stepsOf(q).slice();
    // えらんだ まちがいに 合わせた ひとことは、2ばん目に
    const why = q.why?.[value];
    if (!ok && why) steps.splice(1, 0, why);
    if (!ok && q.mixed) steps.unshift({ text: q.mixed, kanji: true });
    const next = h("button", {
      class: "big-btn primary tell-next",
      type: "button",
      html: t(isLast ? "play.finish" : "play.nextq", g),
      onClick: (e) => {
        e.stopPropagation();
        go();
      },
    });
    let ready = ok;
    const go = () => {
      if (!ready) return;
      ready = false;
      tell.onclick = null;
      keys = null;
      advance();
    };
    tell.className = "pl-tell " + (ok ? "is-ok" : "is-ng");
    if (ok) {
      // せいかい：さいごの 1行だけ 見せて、どこを さわっても 次へ
      tell.replaceChildren(
        h("p", { class: "tell-head", html: `<b>○</b> ${t("play.ok", g)}` }),
        q.bun
          ? h("div", { class: "tell-bun" }, h("p", { class: "pl-bun", html: bunHTML(q.bun, "done") }), speaker(q))
          : steps.length
            ? h("p", { class: "tell-line", html: rich(lastLine(steps)) })
            : "",
        next,
      );
      tell.onclick = go;
    } else {
      // ざんねん：手順を 1つずつ 出す。全部 出てから 次へ
      const items = steps.map((st, i) => stepEl(st, i, steps.length > 1, q));
      const list = h("ol", { class: "steps" }, items);
      next.disabled = true;
      tell.replaceChildren(
        h("p", { class: "tell-head", html: t("play.lookAgain", g) }),
        h(
          "div",
          { class: "tell-ask" },
          q.bun
            ? h("div", { class: "tell-bun" }, h("p", { class: "pl-bun", html: bunHTML(q.bun, "done") }), speaker(q))
            : h("p", { class: "tell-q", html: rich(q.text) }),
          h(
            "p",
            { class: "tell-ans" },
            h("span", { class: "tell-mine" }, h("small", { html: t("play.yourAns", g) }), h("b", { html: word(q, mine) })),
            h("span", { class: "tell-right" }, h("small", { html: t("play.rightAns", g) }), h("b", { html: word(q, answerText(q)) })),
          ),
        ),
        list,
        next,
      );
      let n = 0;
      // 出た 手順が 見える所まで、紙の 中だけを うごかす（scrollIntoView は 画面ぜんたいも ずらす）
      const follow = (it) => {
        const box = getComputedStyle(list).overflowY === "auto" ? list : tell;
        const foot = box === tell ? next.offsetHeight + 34 : 6;
        const over = it.getBoundingClientRect().bottom - (box.getBoundingClientRect().bottom - foot);
        if (over > 0) box.scrollBy({ top: over, behavior: "smooth" });
      };
      const show = () => {
        if (!list.isConnected) return;
        if (n < items.length) {
          const it = items[n++];
          it.classList.add("is-on");
          follow(it);
        }
        if (n >= items.length) {
          setTimeout(() => {
            ready = true;
            next.disabled = false;
            next.focus({ preventScroll: true });
          }, 500);
        } else timer = setTimeout(show, 1300);
      };
      let timer = setTimeout(show, 450);
      // 紙を さわると、次の手順が すぐ 出る
      list.onclick = () => {
        if (n >= items.length) return;
        clearTimeout(timer);
        show();
      };
    }
    keys = (e) => (e.key === "Enter" || e.key === " ") && (go(), true);
    tell.scrollTop = 0;
    fitFig();
    mode("told");
    if (ok) next.focus({ preventScroll: true });
  }
  const lastLine = (steps) => {
    const s = steps[steps.length - 1];
    return typeof s === "string" ? s : s.text;
  };

  // ---- 答え ----
  let locked = false;
  // value … こたえ、mine … 画面に出す「きみの こたえ」、paint(ok) … 答える所に まる・ばつを つける
  function answer(q, value, mine, paint) {
    if (locked) return "locked";
    const v = judge(q, value);
    if (v === "same") return v;
    locked = true;
    keys = null;
    const ok = v === "ok";
    spent += Math.min(MAX_THINK, (performance.now() - shownAt) / 1000);
    if (q.retry) {
      if (ok) fixed += 1;
    } else {
      results.push({ unitId: q.unitId, k: q.k, ok, wrote: ok && q.wrote ? q.target : null });
      if (!ok) wrongs.push(q);
    }
    paint(ok);
    if (!stage) {
      sfx(ok ? "ok" : "ng");
      wait(450, () => tellAnswer(q, ok, mine, value));
      return v;
    }
    // まるが 見えてから 紙が よけて、たたかいの場面へ
    wait(ok ? 380 : 620, () => {
      mode("cine");
      const ms = ok ? stage.hit(!q.retry) : stage.miss(!q.retry);
      wait(ms, () => tellAnswer(q, ok, mine, value));
    });
    return v;
  }

  function drawQuestion() {
    const q = questions[index];
    const subject = unitById(q.unitId).subject;
    const isMath = subject === "math";
    locked = false;
    armed = false;
    hush();
    quit.classList.remove("is-armed");
    quitNote.innerHTML = "";
    root.classList.remove("is-memo");
    count.className = "pl-count" + (q.retry ? " is-fix" : "");
    count.innerHTML = q.retry
      ? t("battle.fix", g)
      : t("play.count", g, { i: index + 1, n: mainTotal });
    // 計算メモは、算数で 絵を 選ぶ問題 いがい
    const memo = isMath && !q.cfig ? memoPad(q, g) : null;
    memoBtn.hidden = !memo;
    const askline = h("p", { class: "pl-askline" });
    let hand = q.yubi && (canTouch() || handWay());
    // えらぶ 形への 切りかえ：タッチの 無い パソコンでは いつも 出す。iPad では、何回 書いても 通らない ときだけ 出す
    //（書けない 人が 止まらない ように、読み上げの 機能には はじめから 見える）
    const way = q.yubi
      ? h("button", { class: "pl-way" + (canTouch() ? " is-late" : ""), type: "button", onClick: () => setPad(canTouch() ? !hand : handWay(!hand)) })
      : null;
    function setPad(byHand) {
      hand = byHand;
      q.missed = [];
      q.mixed = null;
      q.wrote = false;
      const pad = (q.kind === "number" ? numberPad : hand ? kakuPad : choicePad)(
        q,
        g,
        (value, mine, paint) => answer(q, value, mine, paint),
        {
          onFail: () => root.isConnected && questions[index] === q && setPad(false), // お手本が 読めない ときは、えらぶ形に
          onStuck: () => way?.classList.remove("is-late"),
        },
      );
      keys = pad.onKey;
      right.className = "pl-right" + (memo ? " has-memo" : "") + (q.cfig ? " has-pics" : "");
      root.classList.toggle("is-yubi", Boolean(hand));
      right.replaceChildren(...[memo, pad.el].filter(Boolean));
      askline.innerHTML = rich(q.yubi && !hand ? q.pickText : q.text);
      if (way) way.innerHTML = t(hand ? "kaku.pick" : "kaku.write", g);
    }
    setPad(hand);
    paper.className =
      "pl-q" +
      (q.fig ? " has-fig" : "") +
      (q.bun ? " is-bun" + (bunText(q.bun).length > 18 ? " is-longbun" : "") : "") +
      (q.text.length > 34 ? " is-long" : q.text.length > 18 ? " is-mid" : "");
    paper.replaceChildren(
      ...[
        q.retry && index === mainTotal
          ? h("p", { class: "fix-intro", html: t("battle.fixIntro", g) })
          : null,
        // 書く問題は、文を 聞いてから 考えられる（読む問題で 聞くと 答えが 分かって しまう）
        q.bun
          ? h("div", { class: "pl-ask" }, askline, q.form === "read" ? null : speaker(q), way)
          : h("p", { class: "pl-text", html: rich(q.text) }),
        q.bun ? h("p", { class: "pl-bun", html: bunHTML(q.bun, q.form) }) : null,
        // まちがい直しでは、はじめの一歩を 見せておく（漢字は 答えが 見えて しまうので 出さない）
        q.retry && !q.bun && q.steps?.length > 1
          ? h("p", { class: "pl-hint" }, h("small", { html: t("play.hint", g) }), h("span", { html: rich(typeof q.steps[0] === "string" ? q.steps[0] : q.steps[0].text) }))
          : null,
        // 地図の ア〜エは、地図を おしても 答えられる
        q.fig
          ? h("div", {
              class: "pl-fig",
              html: figHTML(q.fig),
              onClick: (e) => right.querySelectorAll(".pick")[q.choices?.indexOf(e.target.closest("[data-pick]")?.dataset.pick)]?.click(),
            })
          : null,
      ].filter(Boolean),
    );
    paper.scrollTop = 0;
    right.scrollTop = 0;
    mode("ask");
    shownAt = performance.now();
  }

  // ---- けっか ----
  function finish() {
    document.removeEventListener("keydown", onKey);
    const correct = results.filter((r) => r.ok).length;
    const total = results.length;
    // クエスト以外の勉強と、コインの回数をこえた つづき も、コインになる
    const coinsBefore = coinsNow(ctx);
    const freeKey = isPlacement
      ? `check:${params.placement.subject}-${params.placement.grade}`
      : isNote
        ? "note"
        : gate
          ? `gate:${gate.subject}-${gate.grade}`
          : !questSlot || (isMore && (p.daily.more ?? 0) >= MORE_REWARDS)
            ? unit.id
            : null;
    const why = freeKey
      ? freeStudyResult(p, freeKey, correct, total, ctx.today())
      : null;
    const withFree = (s) =>
      freeKey
        ? recordFreeStudy(s, p.id, freeKey, correct, total, ctx.today())
        : s;
    const study = (s) =>
      recordStudy(s, p.id, results, ctx.today(), { sec: spent, isNote });
    card = h("div", { class: "pl-end" });
    const put = (...kids) => card.append(...kids.flat(Infinity).filter(Boolean));
    const show = () => {
      // 問題の ときの しるし（ゆびで 書く・メモ）は ここで はずす。のこすと、けっかの 紙が 書く ときの せまい 行に 入って しまう
      root.className = "pl is-end" + (stage ? "" : " is-quiet");
      for (const x of [paper, right, tell, quitNote, bar]) x.remove();
      root.append(card);
      mode("end");
    };
    const scoreLine = h("p", {
      class: "result-score",
      html: t("result.score", g, { n: total, c: correct }),
    });

    if (isPlacement) {
      const r = applyPlacement(
        ctx.state,
        p.id,
        params.placement.grade,
        params.placement.subject,
        results,
      );
      ctx.commit(study(withFree(r.state)));
      put(
        h("h1", { class: "page-title", html: t("placement.title", g) }),
        scoreLine,
        h("p", {
          class: "lead",
          html: t("placement.result", g, { m: r.mastered }),
        }),
        coinLine(ctx, coinsBefore, why, true),
        r.mastered < new Set(results.map((x) => x.unitId)).size
          ? h("p", { class: "lead", html: t("placement.rest", g) })
          : null,
        h("button", {
          class: "big-btn primary",
          type: "button",
          html: t("result.back", g),
          onClick: () => ctx.go("home"),
        }),
      );
      show();
      return;
    }

    const rate = correct / total;
    const defeated = isNote
      ? rate >= 0.5
      : gate
        ? rate >= GATE_RATE
        : size === 5
          ? correct >= 4
          : rate >= WIN_RATE;
    const shardsBefore = p.shards;
    const chestBefore = p.daily.chest;
    const before = unit ? badgeOf(p.units[unit.id]).badge : "none";
    const lvBefore = levelOf(p.units, p.levelFloor).level;
    const gradBefore = p.graduated ?? 0;

    let next = ctx.state;
    // 10問の単元の回だけが、バッジの記録になる
    if (unit && size === 10)
      next = recordTry(next, p.id, unit.id, correct, total, ctx.today());
    const score = { won: defeated, half: rate >= 0.5 };
    if (isMore) next = completeMore(next, p.id, ctx.today(), score);
    else if (questSlot)
      next = completeQuest(next, p.id, questSlot, ctx.today(), score);
    if (gate && defeated)
      next = setGate(next, p.id, `${gate.subject}-${gate.grade}`, ctx.today());
    const who = enemyOf(foe.grade, foe.subject, foe.boss);
    const isNewFoe = defeated && !p.foes?.[who.id];
    if (defeated) next = beatFoe(next, p.id, who.id);
    const wrote = results.filter((r) => r.wrote).map((r) => r.wrote);
    if (wrote.length) next = writeKanji(next, p.id, wrote);
    next = study(withFree(next));
    if (next !== ctx.state) ctx.commit(next);

    const after = ctx.profile();
    const rec = unit ? after.units[unit.id] : null;
    const badge = unit ? badgeOf(rec).badge : "none";
    const lvAfter = levelOf(after.units, after.levelFloor).level;
    const up = RANK.indexOf(badge) > RANK.indexOf(before);
    const chestNow = !chestBefore && after.daily.chest;
    const newCompanion =
      companionView(after.shards).owned > companionView(shardsBefore).owned;
    const questDone = after.daily.quests.filter((q) => q.done).length;
    const grads = (after.graduated ?? 0) - gradBefore;
    const newNotes = isNote ? 0 : new Set(results.filter((r) => !r.ok).map((r) => r.unitId + r.k)).size;
    // まだ数えていない（にげられた）ときに出す1行
    const counted = isMore
      ? (after.daily.more ?? 0) > (p.daily.more ?? 0)
      : after.daily.quests.find((q) => q.slot === questSlot)?.done;
    const notYet = t(score.half ? "quest.notYetHalf" : "quest.notYet", g);
    const moreShard = isMore && after.shards > shardsBefore;

    stage.end(defeated);
    music(null);
    setTimeout(() => root.isConnected && music("yama"), 2600);
    if (chestNow) setTimeout(() => sfx("chest"), 700);
    // つづきの「もういちど」は、そのとき出す次の単元へ
    const again = () => {
      if (!isMore) return ctx.go("play", params);
      const nu = pickMore(after, ctx.today(), after.daily.more ?? 0);
      ctx.go("play", nu ? { ...params, unitId: nu.id } : params);
    };
    const nakama = newCompanion
      ? h(
          "div",
          { class: "result-nakama" },
          nakamaPic(companionView(after.shards).owned, 96),
          h("p", { class: "result-up", html: t("quest.companionGet", g) }),
        )
      : null;
    const noteLeft = isNote ? dueNotes(after.notes, ctx.today()).length : 0;
    put(
      h("p", { class: "end-title", html: titleHtml }),
      h("p", {
        class: "result-battle " + (defeated ? "is-win" : "is-away"),
        html:
          gate && defeated
            ? t("battle.gateWin", g)
            : t(defeated ? "battle.win" : "battle.away", g),
      }),
      isNewFoe
        ? h(
            "div",
            { class: "result-foe" },
            enemyPic(foe.grade, foe.subject, foe.boss, 74),
            h("p", { html: t("foe.new", g, { name: who.name }) }),
          )
        : null,
      scoreLine,
      coinLine(ctx, coinsBefore, why, isNote),
      fixed > 0
        ? h("p", { class: "result-fixed", html: t("battle.fixed", g, { n: fixed }) })
        : null,
      grads > 0
        ? h("p", { class: "result-up", html: t("note.grad", g, { n: grads }) })
        : null,
      isNote ? h("p", { class: "lead", html: t("note.after", g) }) : null,
      newNotes > 0
        ? h("p", { class: "result-note", html: t("note.added", g) })
        : null,
      // メダルは、もらえた分だけ 大きく見せる（「にがて」は ここでは 出さない）
      unit && size === 10 && MEDALS.has(badge)
        ? h("div", { class: "result-badge" }, badgeChip(badge, g, true, 96))
        : null,
      up && MEDALS.has(badge)
        ? h("p", {
            class: "result-up",
            html: t("result.badgeUp", g, { badge: t(`badge.${badge}`, g) }),
          })
        : null,
      lvAfter > lvBefore
        ? h("p", { class: "result-up", html: t("result.levelUp", g, { lv: lvAfter }) })
        : null,
      unit && size === 10
        ? h("p", { class: "lead", html: needText(rec, g, ctx.today()) })
        : null,
      gate && !defeated
        ? h("p", { class: "lead", html: t("battle.gateNeed", g) })
        : null,
      questSlot
        ? h(
            "div",
            { class: "result-quest" + (chestNow ? " is-chest" : "") },
            chestNow ? chestPic(true, 96) : null,
            h("p", {
              class: "result-quest-line",
              html: !counted
                ? notYet
                : isMore
                  ? moreShard
                    ? t("quest.shardGet", g)
                    : t("quest.moreCount", g, { n: after.daily.more ?? 0 })
                  : chestNow
                    ? t("quest.shardGet", g)
                    : t("quest.progress", g, {
                        done: questDone,
                        total: after.daily.quests.length,
                      }),
            }),
            chestNow || moreShard ? shardPic(44) : null,
            nakama,
          )
        : null,
      h(
        "div",
        { class: "btn-row" },
        !isNote || noteLeft > 0
          ? h("button", {
              class: "big-btn" + (defeated && !isNote ? "" : " primary"),
              type: "button",
              html: isNote
                ? t("note.more", g, { n: noteLeft })
                : isMore && counted
                  ? t("quest.moreNext", g)
                  : t(defeated ? "result.again" : "battle.chase", g),
              onClick: again,
            })
          : null,
        h("button", {
          class: "big-btn" + (defeated || (isNote && !noteLeft) ? " primary" : ""),
          type: "button",
          html: t("result.back", g),
          onClick: () => ctx.go(backTo, backParams),
        }),
      ),
    );
    show();
  }

  music(stage ? (isBoss ? "nushi" : "tatakai") : "yama", "think");
  drawQuestion();
  frame(true);
}
