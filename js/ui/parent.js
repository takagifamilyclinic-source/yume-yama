// 親ページ（大人向け。文は普通の日本語）
import { audioMode, setAudioMode, sfx } from "./sfx.js";
import { h } from "./dom.js";
import {
  setPin,
  updateProfile,
  gradeUp,
  gradeDown,
  keepGrade,
  gradeDue,
  noteGradeYear,
  setMastered,
  exportText,
  importText,
  MAX_GRADE,
} from "../state.js";
import {
  validateMeasure,
  addMeasure,
  removeMeasure,
  KENTEI,
} from "../measures.js";
import { resetPlacement } from "../placement.js";
import { UNITS, unitsOf, unitById, GRADES, SUBJECTS } from "../units.js";
import { badgeOf } from "../badge.js";
import { levelOf } from "../level.js";
import { UNI_CATEGORIES, JOBS, COHORT } from "../../data/goals.js";
import { weekSection } from "./week-view.js";

const SUBJECT_NAME = { math: "算数", kanji: "漢字", rika: "理科", shakai: "社会" };
const MAX_WRONG = 3;
const LOCK_MS = 30000;
let lockedUntil = 0;
let wrongCount = 0;

const IMPORT_REASON = {
  parse: "読み取れない文字列です。書き出した文字をそのまま貼り付けてください。",
  app: "このアプリの書き出しデータではありません。",
  newer:
    "新しい版のアプリで書き出されたデータです。先にアプリを更新してください。",
  shape: "データの形が違います。",
};

const field = (label, input, name) =>
  h(
    "label",
    { class: "field" },
    h("span", { class: "field-label", text: label }),
    input,
    h("span", { class: "field-error", "data-error": name, role: "alert" }),
  );

function showErrors(form, errors) {
  for (const el of form.querySelectorAll("[data-error]")) el.textContent = "";
  for (const e of errors) {
    const slot = form.querySelector(`[data-error="${e.field}"]`);
    if (slot) slot.textContent = e.message;
  }
}

const roundOneIn = (x) => (x < 10 ? x.toFixed(1) : String(Math.round(x)));

function pinGate(el, ctx, onOk) {
  const isNew = ctx.state.pin === null;
  const input = h("input", {
    type: "password",
    inputmode: "numeric",
    maxlength: "4",
    autocomplete: "off",
    class: "pin-input",
    "aria-label": "暗証番号（4桁）",
  });
  const msg = h("p", { class: "field-error", role: "alert" });
  const submit = () => {
    const v = input.value.trim();
    if (!/^\d{4}$/.test(v)) {
      msg.textContent = "4桁の数字で入れてください。";
      return;
    }
    if (isNew) {
      ctx.commit(setPin(ctx.state, v));
      onOk();
      return;
    }
    const now = Date.now();
    if (now < lockedUntil) {
      msg.textContent = `${Math.ceil((lockedUntil - now) / 1000)}秒待ってから入れ直してください。`;
      return;
    }
    if (v === ctx.state.pin) {
      wrongCount = 0;
      onOk();
      return;
    }
    wrongCount += 1;
    input.value = "";
    if (wrongCount >= MAX_WRONG) {
      wrongCount = 0;
      lockedUntil = now + LOCK_MS;
      msg.textContent = "3回違いました。30秒待ってから入れ直してください。";
    } else msg.textContent = "暗証番号が違います。";
  };
  el.append(
    h(
      "div",
      { class: "page page-parent" },
      h("h1", { class: "page-title", text: "おうちの人のページ" }),
      h("p", {
        class: "lead",
        text: isNew
          ? "はじめに、4桁の暗証番号を決めてください。こどもに知られない番号にしてください。"
          : "暗証番号を入れてください。",
      }),
      h(
        "form",
        {
          class: "pin-form",
          onSubmit: (ev) => {
            ev.preventDefault();
            submit();
          },
        },
        input,
        h("button", {
          class: "big-btn primary",
          type: "submit",
          text: isNew ? "決める" : "開く",
        }),
        msg,
      ),
      h("button", {
        class: "link-btn",
        type: "button",
        text: "もどる",
        onClick: () => ctx.go(ctx.profile() ? "home" : "profiles"),
      }),
    ),
  );
  input.focus();
}

function measureLine(m) {
  if (m.kind === "moshi") {
    const parts = [];
    if (Number.isFinite(m.dev)) parts.push(`偏差値 ${m.dev}`);
    if (Number.isFinite(m.rank)) parts.push(`${m.rank}位 / ${m.n}人`);
    return `模試　${m.date}　${m.name}　${parts.join("・")}`;
  }
  if (m.kind === "kentei")
    return `検定　${m.date}　${KENTEI[m.type]?.name ?? m.type} ${m.kyu}級　${m.passed ? "合格" : "不合格"}`;
  const u = unitById(m.unitId);
  return `学校のテスト　${m.date}　${u ? `${u.grade}年 ${u.name}` : m.unitId}　${m.score} / ${m.max}`;
}

function childPanel(ctx, pid, redraw) {
  const p = ctx.state.profiles.find((x) => x.id === pid);
  const today = ctx.today();
  const lv = levelOf(p.units, p.levelFloor).level;

  // ---- 結果を入れる ----
  const kindSel = h(
    "select",
    { name: "kind" },
    h("option", {
      value: "moshi",
      text: "模試（全国の偏差値・順位が出るもの）",
    }),
    h("option", { value: "kentei", text: "検定（漢検・算数検定）" }),
    h("option", { value: "school", text: "学校のテスト" }),
  );
  const fieldsBox = h("div", { class: "fields" });
  const dateInput = () =>
    h("input", { type: "date", name: "date", value: today, max: today });
  const numInput = (name, extra = {}) =>
    h("input", { type: "number", name, inputmode: "decimal", ...extra });

  function drawFields() {
    const kind = kindSel.value;
    if (kind === "moshi")
      fieldsBox.replaceChildren(
        field("受けた日", dateInput(), "date"),
        field(
          "テストの名前",
          h("input", {
            type: "text",
            name: "name",
            maxlength: "30",
            placeholder: "例：全国統一小学生テスト",
          }),
          "name",
        ),
        field(
          "偏差値（分かる場合）",
          numInput("dev", { step: "0.1", min: "20", max: "80" }),
          "dev",
        ),
        field(
          "順位（分かる場合）",
          numInput("rank", { step: "1", min: "1" }),
          "rank",
        ),
        field(
          "受験者数（順位を入れた場合）",
          numInput("n", { step: "1", min: "1" }),
          "n",
        ),
        h("p", {
          class: "note",
          text: "偏差値か、順位と受験者数のどちらかを入れてください。両方入れた場合は偏差値を使います。",
        }),
      );
    else if (kind === "kentei")
      fieldsBox.replaceChildren(
        field("受けた日", dateInput(), "date"),
        field(
          "検定",
          h(
            "select",
            { name: "type" },
            Object.entries(KENTEI).map(([id, d]) =>
              h("option", { value: id, text: d.name }),
            ),
          ),
          "type",
        ),
        field("級", numInput("kyu", { step: "1", min: "1", max: "11" }), "kyu"),
        field(
          "結果",
          h(
            "select",
            { name: "passed" },
            h("option", { value: "true", text: "合格" }),
            h("option", { value: "false", text: "不合格" }),
          ),
          "passed",
        ),
        h("p", {
          class: "note",
          text: "合格すると「ゆめのやま」に旗が立ちます。単元バッジは付きません（解いていない単元の苦手が隠れないようにするため）。",
        }),
      );
    else
      fieldsBox.replaceChildren(
        field("受けた日", dateInput(), "date"),
        field(
          "単元",
          h(
            "select",
            { name: "unitId" },
            h("option", { value: "", text: "選んでください" }),
            UNITS.filter((u) => u.available).map((u) =>
              h("option", {
                value: u.id,
                text: `${u.grade}年 ${SUBJECT_NAME[u.subject]}　${u.name}`,
              }),
            ),
          ),
          "unitId",
        ),
        field("得点", numInput("score", { step: "1", min: "0" }), "score"),
        field(
          "満点",
          numInput("max", { step: "1", min: "1", value: "100" }),
          "max",
        ),
        h("p", {
          class: "note",
          text: "9割以上で銅バッジが付きます。6割未満は「にがて」の色になります。銀と金は、アプリの中で解いたときだけ付きます。",
        }),
      );
  }
  kindSel.addEventListener("change", drawFields);
  drawFields();

  const measureForm = h(
    "form",
    {
      class: "form",
      novalidate: true,
      onSubmit: (ev) => {
        ev.preventDefault();
        const fd = new FormData(measureForm);
        const input = Object.fromEntries(fd.entries());
        if (input.kind === "kentei") input.passed = input.passed === "true";
        const r = validateMeasure(input, ctx.today());
        if (!r.ok) {
          showErrors(measureForm, r.errors);
          return;
        }
        ctx.commit(addMeasure(ctx.state, pid, r.measure));
        redraw("結果を入れました。");
      },
    },
    field("結果の種類", kindSel, "kind"),
    fieldsBox,
    h("button", { class: "big-btn primary", type: "submit", text: "入れる" }),
  );

  const measureList = h(
    "ul",
    { class: "measure-list" },
    p.measures.length === 0
      ? h("li", { class: "note", text: "まだ入っていません。" })
      : [...p.measures]
          .sort((a, b) => (a.date < b.date ? 1 : -1))
          .map((m) =>
            h(
              "li",
              {},
              h("span", { text: measureLine(m) }),
              h("button", {
                class: "link-btn",
                type: "button",
                text: "消す",
                onClick: () => {
                  ctx.commit(removeMeasure(ctx.state, pid, m.id));
                  redraw("消しました。");
                },
              }),
            ),
          ),
  );

  // ---- 目標 ----
  const hs = h("input", {
    type: "text",
    name: "highSchool",
    maxlength: "30",
    value: p.goal.highSchool,
  });
  const uni = h(
    "select",
    { name: "uniCategory" },
    h("option", { value: "", text: "決めていない" }),
    UNI_CATEGORIES.map((c) =>
      h("option", {
        value: c.id,
        selected: p.goal.uniCategory === c.id,
        text: `${c.name}（同学年の約${roundOneIn(c.oneIn)}人に1人）`,
      }),
    ),
  );
  const job = h(
    "select",
    { name: "jobId" },
    h("option", { value: "", text: "下の欄に自由に書く" }),
    JOBS.map((j) =>
      h("option", {
        value: j.id,
        selected: p.goal.jobId === j.id,
        text: j.name,
      }),
    ),
  );
  const jobName = h("input", {
    type: "text",
    name: "jobName",
    maxlength: "20",
    value: p.goal.jobName,
    placeholder: "例：じゅういさん",
  });
  const jobInfo = h("p", { class: "note" });
  const drawJobInfo = () => {
    const j = JOBS.find((x) => x.id === job.value);
    jobInfo.replaceChildren();
    if (!j) return;
    const cat = UNI_CATEGORIES.find((c) => c.id === j.needs);
    jobInfo.append(
      `${j.name}になるには：${j.license}。必要な大学の種類：${cat?.name ?? ""}。出典：`,
      h("a", {
        href: j.source.url,
        target: "_blank",
        rel: "noopener",
        text: j.source.title,
      }),
    );
  };
  job.addEventListener("change", drawJobInfo);
  drawJobInfo();
  const goalForm = h(
    "form",
    {
      class: "form",
      novalidate: true,
      onSubmit: (ev) => {
        ev.preventDefault();
        ctx.commit(
          updateProfile(ctx.state, pid, {
            goal: {
              highSchool: hs.value,
              uniCategory: uni.value || null,
              jobId: job.value || null,
              jobName: jobName.value,
            },
          }),
        );
        redraw("目標を保存しました。");
      },
    },
    field(
      "めざす高校（自由に入力。この端末の中だけに保存されます）",
      hs,
      "highSchool",
    ),
    field("めざす大学の種類", uni, "uniCategory"),
    field("なりたい職業", job, "jobId"),
    field("職業の名前（こどもに見せる書き方で）", jobName, "jobName"),
    jobInfo,
    h("button", {
      class: "big-btn primary",
      type: "submit",
      text: "目標を保存する",
    }),
  );
  const sources = h(
    "ul",
    { class: "note-list" },
    UNI_CATEGORIES.map((c) =>
      h(
        "li",
        {},
        `${c.name}：${c.basis}（${c.source.year}）　`,
        h("a", {
          href: c.source.url,
          target: "_blank",
          rel: "noopener",
          text: c.source.title,
        }),
      ),
    ),
    h(
      "li",
      {},
      `18歳人口：${COHORT.value.toLocaleString("ja-JP")}人（${COHORT.source.year}）　`,
      h("a", {
        href: COHORT.source.url,
        target: "_blank",
        rel: "noopener",
        text: COHORT.source.title,
      }),
    ),
  );

  // ---- 下の学年を「しゅうとく ずみ」にする ----
  const masteredRows = [];
  for (const grade of GRADES)
    for (const subject of SUBJECTS) {
      const units = unitsOf(grade, subject).filter((u) => u.available);
      if (units.length === 0) continue;
      const done = units.filter((u) => p.units[u.id]?.mastered).length;
      const key = `${grade}-${subject}`;
      masteredRows.push(
        h(
          "li",
          {},
          h("span", {
            text: `${grade}年 ${SUBJECT_NAME[subject]}　${done} / ${units.length} 単元`,
          }),
          h("button", {
            class: "link-btn",
            type: "button",
            text: "全部「しゅうとく ずみ」にする",
            onClick: () => {
              ctx.commit(
                setMastered(
                  ctx.state,
                  pid,
                  units.map((u) => u.id),
                  true,
                ),
              );
              redraw(
                `${grade}年 ${SUBJECT_NAME[subject]}を「しゅうとく ずみ」にしました。`,
              );
            },
          }),
          done > 0
            ? h("button", {
                class: "link-btn",
                type: "button",
                text: "取り消す",
                onClick: () => {
                  ctx.commit(
                    setMastered(
                      ctx.state,
                      pid,
                      units.map((u) => u.id),
                      false,
                    ),
                  );
                  redraw("取り消しました。");
                },
              })
            : null,
          p.placementDone.includes(key)
            ? h("button", {
                class: "link-btn",
                type: "button",
                text: "はじめのチェックをやり直せるようにする",
                onClick: () => {
                  ctx.commit(resetPlacement(ctx.state, pid, grade, subject));
                  redraw("やり直せるようにしました。");
                },
              })
            : null,
        ),
      );
    }

  // ---- 呼び名・学年・表示 ----
  const nameInput = h("input", {
    type: "text",
    maxlength: "12",
    value: p.name,
    "aria-label": "呼び名",
  });
  let gradeArmed = false;
  const gradeBtn = h("button", {
    class: "big-btn",
    type: "button",
    disabled: p.grade >= MAX_GRADE,
    text: `学年を上げる（今は${p.grade}年生）`,
    onClick: () => {
      if (!gradeArmed) {
        gradeArmed = true;
        gradeBtn.textContent = `もう一度押すと${p.grade + 1}年生になります`;
        return;
      }
      ctx.commit(gradeUp(ctx.state, pid, today));
      redraw("学年を上げました。");
    },
  });
  let downArmed = false;
  const gradeDownBtn = h("button", {
    class: "big-btn btn-quiet",
    type: "button",
    disabled: p.grade <= 1,
    text: "学年を下げる（押しまちがいを戻す）",
    onClick: () => {
      if (!downArmed) {
        downArmed = true;
        gradeDownBtn.textContent = `もう一度押すと${p.grade - 1}年生に戻ります（記録は消えません）`;
        return;
      }
      ctx.commit(gradeDown(ctx.state, pid));
      redraw("学年を下げました。");
    },
  });

  const weakCount = UNITS.filter(
    (u) => badgeOf(p.units[u.id]).badge === "weak",
  ).length;

  return h(
    "div",
    { class: "parent-child" },
    h("p", {
      class: "lead",
      text: `${p.name}　${p.grade}年生　Lv.${lv}　にがて ${weakCount}単元`,
    }),
    weekSection(p, today),
    h("div", { class: "parent-cols" },
    h(
      "section",
      {},
      h("h2", { text: "外で受けた結果を入れる" }),
      measureForm,
      h("h3", { text: "入っている結果" }),
      measureList,
    ),
    h(
      "section",
      {},
      h("h2", { text: "目標" }),
      goalForm,
      h("h3", { text: "「何人に1人」の数字の出どころ" }),
      sources,
      h("p", {
        class: "note",
        text: "これは入学定員や進学率を同学年の人数で割った目安で、合否の予測ではありません。国公立大など、原本で確かめられなかった種類は載せていません。",
      }),
    ),
    h(
      "section",
      {},
      h("h2", { text: "ゆめのやま（目標までの距離）の表示" }),
      h(
        "label",
        { class: "check" },
        h("input", {
          type: "checkbox",
          checked: p.showYama,
          onChange: (ev) => {
            ctx.commit(
              updateProfile(ctx.state, pid, { showYama: ev.target.checked }),
            );
            redraw(
              ev.target.checked ? "見せるようにしました。" : "隠しました。",
            );
          },
        }),
        h("span", { text: "こどもの画面に「ゆめのやま」を出す" }),
      ),
      h("p", {
        class: "note",
        text: "模試の位置は「そのテストを受けた子の中での位置」です。同学年全体での位置とは一致しないため、幅のある帯で表示し、目標に届いたかどうかの判定は出しません。",
      }),
    ),
    h(
      "section",
      {},
      h("h2", { text: "すでに身についている学年" }),
      h("p", {
        class: "note",
        text: "下の学年を1単元ずつやり直させたくないときに使います。こどもが「はじめのチェック」を受けても同じことができます。",
      }),
      h("ul", { class: "measure-list" }, masteredRows),
    ),
    h(
      "section",
      {},
      h("h2", { text: "呼び名と学年" }),
      h(
        "div",
        { class: "inline-form" },
        nameInput,
        h("button", {
          class: "big-btn",
          type: "button",
          text: "呼び名を変える",
          onClick: () => {
            try {
              ctx.commit(
                updateProfile(ctx.state, pid, { name: nameInput.value }),
              );
              redraw("呼び名を変えました。");
            } catch {
              redraw("呼び名が空です。", true);
            }
          },
        }),
      ),
      h("p", {
        class: "note",
        text: "呼び名はこの端末の中だけに保存されます。",
      }),
      gradeBtn,
      gradeDownBtn,
      h("p", {
        class: "note",
        text: "学年は自動では上がりません。4月を過ぎると、このページの上でおたずねします。",
      }),
    ),
    ),
  );
}

const CREDITS = [
  ["漢字の書き順：", "KanjiVG（© Ulrich Apel ほか、CC BY-SA 3.0）。小学校の1,026字だけを選び、数字を丸めて使っています。加工したデータも同じ許可で公開しています。", [["KanjiVG", "https://kanjivg.tagaini.net/"], ["CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/deed.ja"]]],
  ["日本地図：", "国土地理院「地球地図日本」第2.1版の行政界を加工して作成。小さい島は省いています。奄美・沖縄は、左上のわくに動かしてあります。", [["国土地理院", "https://www.gsi.go.jp/kankyochiri/gm_jpn.html"]]],
  ["漢字の読み：", "常用漢字表の音訓と、KANJIDIC2（EDRDG、CC BY-SA 4.0）を突き合わせたもの。", [["EDRDG", "https://www.edrdg.org/"]]],
];

function wholePanel(ctx, redraw) {
  const pinInput = h("input", {
    type: "password",
    inputmode: "numeric",
    maxlength: "4",
    autocomplete: "off",
    "aria-label": "新しい暗証番号",
  });
  const exportArea = h("textarea", {
    class: "io-area",
    readonly: true,
    rows: "4",
    "aria-label": "書き出したデータ",
  });
  const importArea = h("textarea", {
    class: "io-area",
    rows: "4",
    placeholder: "書き出した文字をここに貼り付ける",
    "aria-label": "取り込むデータ",
  });
  const importMsg = h("p", { class: "field-error", role: "alert" });
  let pending = null;
  const confirmBtn = h("button", {
    class: "big-btn primary",
    type: "button",
    hidden: true,
    text: "今のデータを置きかえて取り込む",
    onClick: () => {
      if (!pending) return;
      ctx.commit(pending);
      pending = null;
      redraw("取り込みました。");
    },
  });
  return h(
    "div",
    {},
    h(
      "section",
      {},
      h("h2", { text: "全国での位置を測るには" }),
      h(
        "ul",
        { class: "note-list" },
        h(
          "li",
          {},
          h("a", {
            href: "https://www.toitsutest.com/",
            target: "_blank",
            rel: "noopener",
            text: "全国統一小学生テスト",
          }),
          "：全国での順位が出ます。近くに会場があるかは、申し込みの前に公式サイトの会場検索で確かめてください。",
        ),
        h(
          "li",
          {},
          h("a", {
            href: "https://www.kanken.or.jp/kanken/",
            target: "_blank",
            rel: "noopener",
            text: "漢検",
          }),
          "：級で「何年生相当か」が分かります。自宅で受ける方式があります。",
        ),
        h(
          "li",
          {},
          h("a", {
            href: "https://www.su-gaku.net/suken/",
            target: "_blank",
            rel: "noopener",
            text: "算数検定",
          }),
          "：級で「何年生相当か」が分かります。会場で受けます。",
        ),
      ),
      h("p", {
        class: "note",
        text: "日程と料金は変わるので、公式サイトで確かめてください。",
      }),
    ),
    h(
      "section",
      {},
      h("h2", { text: "データの書き出しと取り込み" }),
      h("p", {
        class: "note",
        text: "学習の記録はこの端末の中だけにあります。端末を替えるときや、消えたときの備えに、ときどき書き出して保管してください。暗証番号は書き出しに含まれません。",
      }),
      h("button", {
        class: "big-btn",
        type: "button",
        text: "書き出す",
        onClick: () => {
          exportArea.value = exportText(ctx.state);
          exportArea.focus();
          exportArea.select();
        },
      }),
      exportArea,
      h("button", {
        class: "big-btn",
        type: "button",
        text: "コピーする",
        onClick: async () => {
          try {
            await navigator.clipboard.writeText(exportArea.value);
            redraw("コピーしました。メモなどに貼り付けて保管してください。");
          } catch {
            exportArea.focus();
            exportArea.select();
          }
        },
      }),
      importArea,
      h("button", {
        class: "big-btn",
        type: "button",
        text: "取り込む内容を確かめる",
        onClick: () => {
          const r = importText(ctx.state, importArea.value.trim());
          if (!r.ok) {
            pending = null;
            confirmBtn.hidden = true;
            importMsg.textContent =
              IMPORT_REASON[r.reason] ?? "取り込めませんでした。";
            return;
          }
          pending = r.state;
          importMsg.textContent =
            "取り込めるデータです。" +
            r.state.profiles
              .map(
                (p) =>
                  `${p.name}（${p.grade}年生・Lv.${levelOf(p.units, p.levelFloor).level}）`,
              )
              .join("、") +
            "。今のデータは置きかわります。";
          confirmBtn.hidden = false;
        },
      }),
      importMsg,
      confirmBtn,
    ),
    h(
      "section",
      {},
      h("h2", { text: "音（この端末だけの設定）" }),
      h("p", { class: "note", text: "正解・まちがい・敵をたおした・宝箱の効果音と、曲の大きさです。「なし」にすると曲も止まります。曲だけ止めるときは、こどもの画面の ♪ を押します。" }),
      h(
        "div",
        { class: "inline-form" },
        [
          ["loud", "大きめ"],
          ["soft", "小さめ"],
          ["off", "なし"],
        ].map(([mode, label]) =>
          h("button", {
            class: "big-btn" + (audioMode() === mode ? " primary" : ""),
            type: "button",
            "aria-pressed": String(audioMode() === mode),
            text: label,
            onClick: () => {
              setAudioMode(mode);
              sfx("ok");
              redraw();
            },
          }),
        ),
      ),
    ),
    h(
      "section",
      {},
      h("h2", { text: "暗証番号を変える" }),
      h(
        "div",
        { class: "inline-form" },
        pinInput,
        h("button", {
          class: "big-btn",
          type: "button",
          text: "変える",
          onClick: () => {
            try {
              ctx.commit(setPin(ctx.state, pinInput.value.trim()));
              redraw("暗証番号を変えました。");
            } catch {
              redraw("4桁の数字で入れてください。", true);
            }
          },
        }),
      ),
    ),
    // 使っている 資料（利用の条件：名前と 許可の種類を 書く）
    h(
      "section",
      {},
      h("h2", { text: "使っている資料" }),
      h(
        "ul",
        { class: "note credits" },
        CREDITS.map(([what, text, links]) =>
          h("li", {}, h("b", { text: what }), text, ...links.flatMap(([name, href]) => [" ", h("a", { href, target: "_blank", rel: "noopener", text: name })])),
        ),
      ),
    ),
  );
}

export function mount(el, ctx, params = {}) {
  if (!params.unlocked) {
    pinGate(el, ctx, () => ctx.go("parent", { unlocked: true }));
    return;
  }
  // 年度の印がまだ無い人には、今の年度を入れておく
  const today = ctx.today();
  let stamped = ctx.state;
  for (const p of ctx.state.profiles) stamped = noteGradeYear(stamped, p.id, today);
  if (stamped !== ctx.state) ctx.commit(stamped);
  const tab = params.tab ?? ctx.state.profiles[0].id;
  const redraw = (message, isError = false) =>
    ctx.go("parent", { unlocked: true, tab, message, isError });

  el.append(
    h(
      "div",
      { class: "page page-parent" },
      h(
        "header",
        { class: "parent-head" },
        h("h1", { class: "page-title", text: "おうちの人のページ" }),
        h("button", {
          class: "big-btn",
          type: "button",
          text: "閉じる",
          onClick: () => ctx.go(ctx.profile() ? "home" : "profiles"),
        }),
      ),
      params.message
        ? h("p", {
            class: params.isError ? "toast is-error" : "toast",
            role: "status",
            text: params.message,
          })
        : null,
      ctx.state.profiles
        .filter((p) => gradeDue(p, today))
        .map((p) =>
          h(
            "section",
            { class: "grade-ask", role: "status" },
            h("p", {
              class: "lead",
              text: `4月になりました。${p.name}は今「${p.grade}年生」です。${p.grade + 1}年生に上げますか。`,
            }),
            h(
              "div",
              { class: "grade-ask-btns" },
              h("button", {
                class: "big-btn",
                type: "button",
                text: `${p.grade + 1}年生に上げる`,
                onClick: () => {
                  ctx.commit(gradeUp(ctx.state, p.id, today));
                  redraw(`${p.name}を${p.grade + 1}年生にしました。`);
                },
              }),
              h("button", {
                class: "big-btn btn-quiet",
                type: "button",
                text: `今のまま（${p.grade}年生）`,
                onClick: () => {
                  ctx.commit(keepGrade(ctx.state, p.id, today));
                  redraw(`${p.name}は${p.grade}年生のままにしました。`);
                },
              }),
            ),
          ),
        ),
      h(
        "div",
        { class: "tabs", role: "tablist" },
        [
          ...ctx.state.profiles.map((p) => [p.id, p.name]),
          ["all", "全体の設定"],
        ].map(([id, name]) =>
          h("button", {
            class: "tab" + (id === tab ? " is-current" : ""),
            type: "button",
            role: "tab",
            "aria-selected": String(id === tab),
            text: name,
            onClick: () => ctx.go("parent", { unlocked: true, tab: id }),
          }),
        ),
      ),
      tab === "all" ? wholePanel(ctx, redraw) : childPanel(ctx, tab, redraw),
    ),
  );
}
