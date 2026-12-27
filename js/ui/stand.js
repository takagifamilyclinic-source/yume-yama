// 「おたちだい」を 画面に 置く。3Dは あとから 読みこみ、使えない 端末では 絵を 立てる。
import { h } from "./dom.js";
import { want3d } from "./field.js";

// show({ cast:[…], grade, flat:()=>要素 }) … cast は js/ui/stage3d.js の show() に わたす
export function stand(options = {}) {
  const flat = h("div", { class: "stand-flat" });
  const el = h("div", { class: "view3d stand" }, flat);
  let view = null;
  let spec = null;
  let rect = null;
  const on = { tap: null };
  const ready = !want3d()
    ? Promise.resolve(null)
    : import("./stage3d.js")
        .then((m) => (el.isConnected ? m.createStageView(el, options) : null))
        .then(async (v) => {
          if (!v) return null;
          view = v;
          v.on.tap = (x) => on.tap?.(x);
          if (rect) v.frame(rect, true);
          if (spec) await v.show(spec.cast, spec.grade);
          el.classList.add("is-3d");
          return v;
        })
        .catch((e) => {
          console.warn("3Dの台を出せないので、絵で続けます", e);
          return null;
        });
  el.addEventListener("click", () => !view && on.tap?.(0.5));
  return {
    el,
    on,
    ready,
    show(next) {
      spec = next;
      flat.replaceChildren(...[next.flat?.()].flat().filter(Boolean));
      return view?.show(next.cast, next.grade);
    },
    hop: (i) => view?.hop(i),
    frame(next, instant) {
      rect = next;
      Object.assign(flat.style, { left: `${next.x}px`, top: `${next.y}px`, width: `${next.w}px`, height: `${next.h}px` });
      view?.frame(next, instant);
    },
  };
}
