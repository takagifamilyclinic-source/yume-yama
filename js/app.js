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
import * as parent from "./ui/parent.js";

const ROUTES = { profiles, home, pick, play, zukan, yama, isho, parent };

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
  clear(root);
  window.scrollTo(0, 0);
  shown = { home: target === home, day: ctx.today() };
  target.mount(root, ctx, params);
}

// ホームを開いたまま日付が変わったら、もどってきたときにその日のクエストへ作り直す
let shown = { home: false, day: null };
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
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
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
