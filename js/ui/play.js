// もんだいを解く画面。途中でやめたら記録しない。
//   {unitId}                 … 単元の挑戦（10問・バッジが動く）
//   {unitId, quest, n}       … きょうのクエスト（n=5 の回はバッジを動かさない）
//   {gate:{grade,subject}}   … 関門（地図のしるしだけ）
//   {placement:{grade,subject}} … はじめのチェック（バトルにしない）
import { h, clear } from "./dom.js";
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
  retryQuestion,
} from "../session.js";
import { battleStage } from "./battle.js";
import { chestPic, shardPic, nakamaPic } from "./pic.js";
import { sfx } from "./sfx.js";
import { memoPad } from "./memo.js";
import { companionView, pickMore, MORE_REWARDS } from "../daily.js";
import { buildPlacement, applyPlacement } from "../placement.js";
import {
  recordTry,
  completeQuest,
  completeMore,
  setGate,
  recordFreeStudy,
  freeStudyResult,
  WIN_RATE,
  GATE_RATE,
} from "../state.js";
import { coinsFor } from "../crane-link.js";
import { badgeOf, nextGoldDate, silverDates } from "../badge.js";
import { levelOf } from "../level.js";
import { unitById } from "../units.js";

const RANK = ["none", "tried", "weak", "bronze", "silver", "mastered", "gold"];
const MAX_DIGITS = 12;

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
function coinLine(ctx, before, why, isCheck = false) {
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
  if (why === "low") return line(isCheck ? "coin.lowCheck" : "coin.low");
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

  const gate = params.gate ?? null;
  const questSlot = params.quest ?? null;
  // 宝箱のあとの「つづき」（10問・バッジも動く）
  const isMore = questSlot === "more";
  // 算数の問題には 計算メモ（ます目の 紙）を 出す
  const isMath =
    (params.placement?.subject ??
      params.gate?.subject ??
      unitById(params.unitId)?.subject) === "math";
  const size = questSlot && params.n === 5 ? 5 : 10;
  let questions;
  try {
    questions = isPlacement
      ? buildPlacement(params.placement.grade, params.placement.subject)
      : gate
        ? buildGateSession(gate.grade, gate.subject)
        : buildUnitSession(params.unitId, size);
  } catch {
    ctx.go("pick");
    return;
  }
  const unit = isPlacement || gate ? null : unitById(params.unitId);
  const results = []; // {unitId, ok}（まちがい直しは入れない）
  const wrongs = [];
  const mainTotal = questions.length;
  let retryAdded = false;
  let fixed = 0;
  let index = 0;

  // 金バッジに挑戦できる回と関門は「ぬし」
  const goldDay = unit ? nextGoldDate(p.units[unit.id]) : null;
  const isBoss =
    Boolean(gate) || (size === 10 && !!goldDay && goldDay <= ctx.today());
  const stage = isPlacement
    ? null
    : battleStage(p, {
        grade: gate ? gate.grade : unit.grade,
        subject: gate ? gate.subject : unit.subject,
        boss: isBoss,
        total: mainTotal,
      });
  const backTo = questSlot ? "home" : "pick";
  const backParams = gate
    ? { subject: gate.subject }
    : unit
      ? { subject: unit.subject }
      : {};

  const wrap = h("div", { class: "page page-play" });
  el.append(wrap);
  // null を文字として足してしまわないよう、空の要素を除いてから足す
  const put = (...kids) => wrap.append(...kids.flat(Infinity).filter(Boolean));

  const title = isPlacement
    ? t("placement.item", g, {
        g: params.placement.grade,
        s: t(`subject.${params.placement.subject}`, g),
      })
    : gate
      ? t("map.gate", g, { g: gate.grade })
      : null;

  function header() {
    let armed = false;
    const note = h("p", { class: "quit-note", role: "status" });
    const quit = h("button", {
      class: "link-btn",
      type: "button",
      html: t("play.quit", g),
      onClick: () => {
        if (!armed) {
          armed = true;
          note.innerHTML = t("play.quitConfirm", g);
          return;
        }
        ctx.go(isPlacement ? "home" : backTo, backParams);
      },
    });
    return h(
      "header",
      { class: "play-head" },
      h(
        "div",
        { class: "play-head-row" },
        title
          ? h("span", { class: "play-unit", html: title })
          : h("span", { class: "play-unit", text: unitLabel(unit, g) }),
        questions[index].retry
          ? h("span", { class: "play-count is-fix", html: t("battle.fix", g) })
          : h("span", {
              class: "play-count",
              html: t("play.count", g, { i: index + 1, n: mainTotal }),
            }),
        quit,
      ),
      h(
        "div",
        { class: "progress", "aria-hidden": "true" },
        h("span", {
          class: "progress-fill",
          style: `width:${(Math.min(index, mainTotal) / mainTotal) * 100}%`,
        }),
      ),
      note,
    );
  }

  function feedback(q, ok) {
    // 本番の最後でまちがいが残っていれば、このあと「まちがい直し」が続く
    const willRetry = !isPlacement && !retryAdded && wrongs.length > 0;
    const isLast = index === questions.length - 1 && !willRetry;
    const next = h("button", {
      class: "big-btn primary",
      type: "button",
      html: t(isLast ? "play.finish" : "play.nextq", g),
      onClick: () => {
        index += 1;
        if (index >= questions.length && willRetry) {
          retryAdded = true;
          questions.push(...wrongs.map((w) => retryQuestion(w)));
        }
        if (index >= questions.length) finish();
        else drawQuestion();
      },
    });
    const box = h(
      "div",
      { class: "feedback " + (ok ? "is-ok" : "is-ng"), role: "status" },
      h("p", {
        class: "feedback-head",
        html: (ok ? "○ " : "✕ ") + t(ok ? "play.ok" : "play.ng", g),
      }),
      ok
        ? null
        : h("p", {
            class: "feedback-answer",
            html: t("play.answer", g, { a: q.answer }),
          }),
      h("p", { class: "feedback-exp", text: q.explanation }),
      next,
    );
    // 数字のキーは役目を終えたので、たたんで結果を画面の中に出す
    wrap.querySelector(".pad-keys")?.remove();
    put(box);
    next.focus();
  }

  function answer(q, value, lock) {
    const ok = String(value) === String(q.answer);
    if (q.retry) {
      if (ok) fixed += 1;
    } else {
      results.push({ unitId: q.unitId, ok });
      if (!ok) wrongs.push(q);
    }
    if (stage) ok ? stage.hit(!q.retry) : stage.miss(!q.retry);
    lock();
    feedback(q, ok);
  }

  function numberPad(q) {
    let text = "";
    let locked = false;
    const display = h("output", {
      class: "pad-display",
      "aria-live": "polite",
    });
    const show = () => (display.textContent = text === "" ? "　" : text);
    const enter = h("button", {
      class: "pad-key pad-enter",
      type: "button",
      disabled: true,
      html: t("play.enter", g),
      onClick: () => {
        if (locked || text === "") return;
        answer(q, Number(text), () => {
          locked = true;
          pad.classList.add("is-locked");
          for (const b of pad.querySelectorAll("button")) b.disabled = true;
        });
      },
    });
    const press = (d) => {
      if (locked) return;
      if (text.length >= MAX_DIGITS) return;
      if (d === ".") {
        if (text.includes(".")) return;
        text = text === "" ? "0." : text + ".";
      } else text = text === "0" ? d : text + d;
      enter.disabled = false;
      show();
    };
    const erase = () => {
      if (locked) return;
      text = text.slice(0, -1);
      enter.disabled = text === "";
      show();
    };
    const key = (d) =>
      h("button", {
        class: "pad-key",
        type: "button",
        text: d,
        onClick: () => press(d),
      });
    const pad = h(
      "div",
      { class: "pad" },
      display,
      h(
        "div",
        { class: "pad-keys" + (q.decimal ? " has-dot" : "") },
        ["7", "8", "9", "4", "5", "6", "1", "2", "3"].map(key),
        q.decimal ? [key("."), key("0")] : null,
        h("button", {
          class: "pad-key pad-erase",
          type: "button",
          html: t("play.erase", g),
          onClick: erase,
        }),
        q.decimal ? null : key("0"),
        enter,
      ),
    );
    show();
    return pad;
  }

  function choicePad(q) {
    let locked = false;
    // 理科・社会の長い答えは 1れつで、文字を 小さめに
    const longest = Math.max(...q.choices.map((c) => String(c).length));
    const box = h("div", {
      class:
        "choices" + (longest > 12 ? " is-wide" : longest > 5 ? " is-mid" : ""),
    });
    for (const c of q.choices) {
      const b = h("button", {
        class: "choice",
        type: "button",
        text: c,
        onClick: () => {
          if (locked) return;
          answer(q, c, () => {
            locked = true;
            for (const x of box.querySelectorAll("button")) {
              x.disabled = true;
              if (x.textContent === String(q.answer))
                x.classList.add("is-answer");
            }
            if (c !== q.answer) b.classList.add("is-wrong");
          });
        },
      });
      box.append(b);
    }
    return box;
  }

  function drawQuestion() {
    const q = questions[index];
    wrap.classList.toggle("is-asking", q.kind === "number");
    wrap.classList.toggle("is-math", isMath);
    clear(wrap);
    window.scrollTo(0, 0);
    stage?.ready();
    put(
      header(),
      stage?.el,
      q.retry && index === mainTotal
        ? h("p", { class: "fix-intro", html: t("battle.fixIntro", g) })
        : null,
      h("p", {
        class:
          "question" +
          (q.kind === "choice" && q.form ? " is-kanji" : "") +
          (q.text.length > 22 ? " is-long" : ""),
        text: q.text,
      }),
      isMath
        ? h(
            "div",
            { class: "ask-row" },
            q.kind === "number" ? numberPad(q) : choicePad(q),
            memoPad(q, g),
          )
        : q.kind === "number"
          ? numberPad(q)
          : choicePad(q),
    );
  }

  function finish() {
    wrap.classList.remove("is-asking");
    clear(wrap);
    window.scrollTo(0, 0);
    const correct = results.filter((r) => r.ok).length;
    const total = results.length;
    // クエスト以外の勉強と、コインの回数をこえた つづき も、コインになる
    const coinsBefore = coinsNow(ctx);
    const freeKey = isPlacement
      ? `check:${params.placement.subject}-${params.placement.grade}`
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
      ctx.commit(withFree(r.state));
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
      return;
    }

    const rate = correct / total;
    const defeated = gate
      ? rate >= GATE_RATE
      : size === 5
        ? correct >= 4
        : rate >= WIN_RATE;
    const shardsBefore = p.shards;
    const chestBefore = p.daily.chest;
    const before = unit ? badgeOf(p.units[unit.id]).badge : "none";
    const lvBefore = levelOf(p.units, p.levelFloor).level;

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
    next = withFree(next);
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
    // まだ数えていない（にげられた）ときに出す1行
    const counted = isMore
      ? (after.daily.more ?? 0) > (p.daily.more ?? 0)
      : after.daily.quests.find((q) => q.slot === questSlot)?.done;
    const notYet = t(score.half ? "quest.notYetHalf" : "quest.notYet", g);
    const moreShard = isMore && after.shards > shardsBefore;

    stage.end(defeated);
    if (chestNow) setTimeout(() => sfx("chest"), 700);
    // つづきの「もういちど」は、そのとき出す次の単元へ
    const again = () => {
      if (!isMore) return ctx.go("play", params);
      const nu = pickMore(after, ctx.today(), after.daily.more ?? 0);
      ctx.go("play", nu ? { ...params, unitId: nu.id } : params);
    };
    put(
      h("h1", {
        class: "page-title",
        html: gate
          ? t("map.gate", g, { g: gate.grade })
          : escapeText(unitLabel(unit, g)),
      }),
      stage.el,
      h("p", {
        class: "result-battle " + (defeated ? "is-win" : "is-away"),
        html:
          gate && defeated
            ? t("battle.gateWin", g)
            : t(defeated ? "battle.win" : "battle.away", g),
      }),
      scoreLine,
      coinLine(ctx, coinsBefore, why),
      fixed > 0
        ? h("p", {
            class: "result-fixed",
            html: t("battle.fixed", g, { n: fixed }),
          })
        : null,
      unit && size === 10
        ? h("div", { class: "result-badge" }, badgeChip(badge, g, true, 96))
        : null,
      up && ["bronze", "silver", "gold"].includes(badge)
        ? h("p", {
            class: "result-up",
            html: t("result.badgeUp", g, { badge: t(`badge.${badge}`, g) }),
          })
        : null,
      lvAfter > lvBefore
        ? h("p", {
            class: "result-up",
            html: t("result.levelUp", g, { lv: lvAfter }),
          })
        : null,
      unit && size === 10
        ? h("p", { class: "lead", html: needText(rec, g, ctx.today()) })
        : null,
      gate && !defeated
        ? h("p", { class: "lead", html: t("battle.gateNeed", g) })
        : null,
      isMore
        ? h(
            "div",
            { class: "result-quest" },
            h("p", {
              class: "result-quest-line",
              html: !counted
                ? notYet
                : moreShard
                ? t("quest.shardGet", g)
                : t("quest.moreCount", g, { n: after.daily.more ?? 0 }),
            }),
            moreShard ? shardPic(44) : null,
            newCompanion
              ? h(
                  "div",
                  { class: "result-nakama" },
                  nakamaPic(companionView(after.shards).owned, 96),
                  h("p", {
                    class: "result-up",
                    html: t("quest.companionGet", g),
                  }),
                )
              : null,
          )
        : questSlot
          ? h(
              "div",
              { class: "result-quest" + (chestNow ? " is-chest" : "") },
              chestNow ? chestPic(true, 96) : null,
              h("p", {
                class: "result-quest-line",
                html: !counted
                  ? notYet
                  : chestNow
                  ? t("quest.shardGet", g)
                  : t("quest.progress", g, {
                      done: questDone,
                      total: after.daily.quests.length,
                    }),
              }),
              chestNow ? shardPic(44) : null,
              newCompanion
                ? h(
                    "div",
                    { class: "result-nakama" },
                    nakamaPic(companionView(after.shards).owned, 96),
                    h("p", {
                      class: "result-up",
                      html: t("quest.companionGet", g),
                    }),
                  )
                : null,
            )
          : null,
      h(
        "div",
        { class: "btn-row" },
        h("button", {
          class: "big-btn" + (defeated ? "" : " primary"),
          type: "button",
          html: isMore && counted
            ? t("quest.moreNext", g)
            : t(defeated ? "result.again" : "battle.chase", g),
          onClick: again,
        }),
        h("button", {
          class: "big-btn" + (defeated ? " primary" : ""),
          type: "button",
          html: t("result.back", g),
          onClick: () => ctx.go(backTo, backParams),
        }),
      ),
    );
  }

  drawQuestion();
}
