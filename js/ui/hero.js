// 主人公の絵（assets/hero-<プロフィール>-<段階>.webp）。
// 段階は 1（ふだん着）〜4。衣装 c15→2、c30→3、c45→4。
// 絵が読めないとき（知らないプロフィールなど）は SVG の絵に落とす。
import { h } from "./dom.js";
import { heroSvg } from "./art.js";
import { costumeLevel, COSTUME_EVERY, MAX_COSTUMES } from "../level.js";

const HAS_ART = new Set(["p1", "p2"]);

export function heroTier(costume) {
  if (!costume) return 1;
  const n = Math.floor(costumeLevel(costume) / COSTUME_EVERY);
  return Math.min(MAX_COSTUMES, Math.max(0, n)) + 1;
}

export function heroSrc(profileId, costume) {
  return HAS_ART.has(profileId)
    ? `./assets/hero-${profileId}-${heroTier(costume)}.webp`
    : null;
}

export function heroEl(profileId, costume, size = 120) {
  const wrap = h("div", { class: "hero" });
  const src = heroSrc(profileId, costume);
  if (!src) {
    wrap.append(heroSvg(profileId, costume, size));
    return wrap;
  }
  const img = h("img", { alt: "", height: Math.round(size * 1.3), src });
  img.addEventListener(
    "error",
    () => wrap.replaceChildren(heroSvg(profileId, costume, size)),
    { once: true },
  );
  wrap.append(img);
  return wrap;
}
