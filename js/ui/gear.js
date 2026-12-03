// 親ページへの入口。長押し（0.8秒）で開く。こどもが間違って開かないため。
import { h } from "./dom.js";

export const HOLD_MS = 800;

export function gearButton(ctx) {
  let timer = null;
  const start = (ev) => {
    ev.preventDefault();
    btn.classList.add("is-holding");
    timer = setTimeout(() => {
      timer = null;
      ctx.go("parent");
    }, HOLD_MS);
  };
  const cancel = () => {
    btn.classList.remove("is-holding");
    if (timer) clearTimeout(timer);
    timer = null;
  };
  const btn = h(
    "button",
    {
      class: "gear",
      type: "button",
      "aria-label": "おうちの人のページ（長押し）",
      onPointerdown: start,
      onPointerup: cancel,
      onPointerleave: cancel,
      onPointercancel: cancel,
      onContextmenu: (ev) => ev.preventDefault(),
    },
    "⚙",
  );
  return btn;
}
