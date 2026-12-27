// 画面の切り替え。計算は各モジュールに任せ、ここでは状態の持ち回りだけを行う。
import {
  load,
  save,
  localDateStr,
  defaultState,
  STORAGE_KEY,
  BROKEN_KEY,
} from "./state.js";
import { t } from "./strings.js";
import { h, clear } from "./ui/dom.js";
import * as profiles from "./ui/profiles.js";
import * as home from "./ui/home.js";
import * as pick from "./ui/pick.js";
import * as play from "./ui/play.js";
import * as zukan from "./ui/zukan.js";
import * as yama from "./ui/yama.js";
import * as isho from "./ui/isho.js";
import * as renshu from "./ui/renshu.js";
import * as parent from "./ui/parent.js";
import { music } from "./ui/bgm.js";

const ROUTES = { profiles, home, pick, play, zukan, yama, isho, renshu, parent };

function safeStorage() {
  try {
    return window.localStorage;
  } catch {
    // 使えない環境でも落ちないよう、何も保存しない入れ物を返す
    return {
      getItem: () => null,
      setItem() {
        throw new Error("no storage");
      },
    };
  }
}

const storage = safeStorage();
const root = document.getElementById("app");
let state = load(storage);
let profileId = null;
let saveFailed = false;

const ctx = {
  get state() {
    return state;
  },
  get profileId() {
    return profileId;
  },
  profile() {
    return state.profiles.find((p) => p.id === profileId);
  },
  setProfile(id) {
    profileId = id;
  },
  today() {
    return localDateStr();
  },
  commit(next) {
    state = next;
    saveFailed = !save(storage, state);
    if (saveFailed) showSaveWarning();
  },
  go(route, params = {}) {
    render(route, params);
  },
};

function showSaveWarning() {
  if (document.querySelector(".save-warn")) return;
  const grade = ctx.profile()?.grade ?? 1;
  document.body.append(
    h("div", {
      class: "save-warn",
      role: "alert",
      html: t("save.warn", grade),
    }),
  );
}

function render(route, params) {
  const mod = ROUTES[route] ?? profiles;
  // プロフィールを選ぶ前は、選ぶ画面と親ページだけ
  const target =
    !ctx.profile() && mod !== parent && mod !== profiles ? profiles : mod;
  if (fresh && target === profiles) return location.reload();
  clear(root);
  document.documentElement.classList.remove("no-scroll"); // 画面いっぱいの 画面が 自分で つける
  window.scrollTo(0, 0);
  shown = {
    home: target === home,
    title: target === profiles,
    busy: target === play || target === parent || target === renshu,
    day: ctx.today(),
  };
  // 曲：おうちの人のページでは 鳴らさない。問題を とく画面は、画面の ほうで えらぶ
  if (target !== play) music(target === parent ? null : "yama");
  target.mount(root, ctx, params);
}

// ホームを開いたまま日付が変わったら、もどってきたときにその日のクエストへ作り直す
let shown = { home: false, title: false, busy: false, day: null };
// 新しい版が 届いたか。問題を といて いる とちゅうでは 入れかえない
let fresh = false;
let checkedAt = Date.now();
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  if (fresh && !shown.busy) return location.reload();
  if (Date.now() - checkedAt > 3600e3) {
    checkedAt = Date.now();
    navigator.serviceWorker?.getRegistration().then((r) => r?.update()).catch(() => {});
  }
  if (shown.home && shown.day !== ctx.today()) render("home", {});
});

try {
  render("profiles", {});
} catch (e) {
  // 保存されていた中身が原因で画面を作れないとき：中身を退避して、初めの状態で起動する
  try {
    const text = storage.getItem(STORAGE_KEY);
    if (text) storage.setItem(BROKEN_KEY, text);
  } catch {
    /* 退避できなくても起動は続ける */
  }
  state = defaultState();
  profileId = null;
  render("profiles", {});
}

if ("serviceWorker" in navigator && location.protocol === "https:") {
  // はじめて 開いたとき（まだ 何も たくわえて いない）は、入れかえに 数えない
  const had = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!had) return;
    fresh = true;
    if (shown.title) location.reload();
  });
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
