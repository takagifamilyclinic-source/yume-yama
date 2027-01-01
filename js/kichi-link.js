// おうちの パソコンの 中の 基地の 枠の 中で 開いて いる ときだけ、きょう 勉強した 数を 知らせる。
//   送る のは「日づけ・記録の しるし（p1 など）・数」だけ。名前・学年・答えは 送らない。
//     n＝きょうの コインの 数（基地の どんぐりに なる）　q・t＝きょうの クエストの おわった数・ぜんぶの数（基地の あそびの かぎが あく）
//   あて先は、その パソコンの 中（http://127.0.0.1:番号）だけ。ふつうに 開いた ときは なにも しない。
//   数えかたは クレーンの コインと 同じ（crane-link.js の earnedToday）。
import { earnedToday } from "./crane-link.js";

// すぐ 外側が 基地なら その 住所。ちがう・わからない ときは null
export function kichiOrigin(win) {
  try {
    const a = win.location.ancestorOrigins;
    if (win.parent === win || !a || a.length !== 1) return null;
    return /^http:\/\/127\.0\.0\.1:\d{2,5}$/.test(a[0]) ? a[0] : null;
  } catch {
    return null;
  }
}

// ひらいた ときに 1回。「数を 知らせられる 版です」と だけ いう（基地は、この 返事が 来てから あそびの かぎを つかいはじめる。前の版の ままだと、といても 数が とどかない ため）
export function aisatsu(win) {
  const to = kichiOrigin(win);
  if (!to) return false;
  win.parent.postMessage({ kichi: "yume", kikeru: 1 }, to);
  return true;
}

export function tellKichi(win, profile, today) {
  const to = profile ? kichiOrigin(win) : null;
  if (!to) return false;
  const k = profile.daily;
  const quests = k?.date === today && Array.isArray(k.quests) ? k.quests : null;
  win.parent.postMessage(
    {
      kichi: "yume",
      d: today,
      id: profile.id,
      n: earnedToday(profile, today),
      ...(quests && {
        q: quests.filter((x) => x?.done === true).length,
        t: quests.length,
      }),
    },
    to,
  );
  return true;
}
