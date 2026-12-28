// 山の けしき（ホームと 地図で 同じものを 使い回す）。
// 画面が かわっても 作り直さず、カメラだけが 動く。3Dが 使えない端末では、いつまでも null。
import { h } from "./dom.js";
import { unitLabel, softLabel, t } from "../strings.js";
import { heroTier } from "./hero.js";
import { enemyNames } from "./pic.js";
import { mapNodes } from "../map-nodes.js";

export const want3d = () => {
  try {
    return !new URLSearchParams(location.search).has("flat") && Boolean(window.WebGL2RenderingContext);
  } catch {
    return false;
  }
};

// はじめの 画面で 待って いる 間に、山を 先に 作って おく（名前を おしたら すぐ 出る）
export function warmField(ctx, subject) {
  if (!want3d()) return;
  const { nodes } = mapNodes(ctx.state.profiles[0], subject);
  import("./map3d.js")
    .then((m) => m.warmMountain(subject, nodes.map((n) => n.grade)))
    .catch(() => {}); // 作れなければ、開いた ときに もう一度 ためす
}

let now = null; // {key, el, nodes, here, view, ready}
const stood = new Map(); // 前に 主人公が いた マス（子・教科ごと）

// いまの 子・教科の けしき。el は 画面に 付けかえて 使う
export function fieldFor(ctx, subject) {
  const p = ctx.profile();
  const { nodes, here } = mapNodes(p, subject);
  const key = JSON.stringify([
    p.id,
    p.grade,
    subject,
    p.costume,
    p.companion,
    here,
    nodes.map((n) => (n.kind === "gate" ? (n.date ? 1 : 0) : n.badge)),
  ]);
  if (now && now.key === key && !now.view?.stopped) return now;
  now?.view?.stop();
  const el = h("div", { class: "view3d" });
  const f = { key, el, nodes, here, view: null, ready: null };
  now = f;
  f.ready = !want3d()
    ? Promise.resolve(null)
    : import("./map3d.js")
        .then((m) =>
          m.createMapView(el, {
            key: subject,
            here,
            names: {
              hero: [`hero-${p.id}-${heroTier(p.costume)}`],
              nakama: p.companion ? [`nakama-${p.companion.slice(1)}`] : null,
            },
            nodes: nodes.map((n) => ({
              kind: n.kind,
              grade: n.grade,
              badge: n.badge,
              date: n.date ?? null,
              label:
                n.kind === "gate"
                  ? t("map.gate", p.grade, { g: n.grade }).replace(/<rt>.*?<\/rt>|<[^>]+>/g, "")
                  : softLabel(unitLabel(n.unit, p.grade)),
              boss: n.kind === "gate" ? enemyNames(n.grade, subject, true) : null,
            })),
          }),
        )
        .then((v) => {
          f.view = v;
          if (!v) return v;
          el.classList.add("is-3d");
          // 前より 先へ 進んでいたら、前の マスから 歩いてくる
          const id = `${p.id}:${subject}`;
          const from = stood.get(id);
          stood.set(id, here);
          if (from !== undefined && from !== here) {
            v.standAt(from);
            setTimeout(() => v.walkTo(here), 900);
          }
          return v;
        })
        .catch((e) => {
          console.warn("山の3Dを出せないので、平らな絵で続けます", e);
          return null;
        });
  return f;
}
