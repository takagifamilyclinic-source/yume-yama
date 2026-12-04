// キャッシュ優先の Service Worker。JS・データ・CSS を変えたら CACHE の版を上げる。
// ASSETS は tests/sw-assets.test.mjs が「全ファイルが載っているか」を確かめる。
const CACHE = "yume-yama-v0.6.1";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./js/app.js",
  "./js/badge.js",
  "./js/daily.js",
  "./js/hissan.js",
  "./js/kanji-quiz.js",
  "./js/level.js",
  "./js/math-gen-upper.js",
  "./js/math-gen.js",
  "./js/measures.js",
  "./js/placement.js",
  "./js/quiz-util.js",
  "./js/session.js",
  "./js/state.js",
  "./js/strings.js",
  "./js/units.js",
  "./js/yama.js",
  "./js/ui/art.js",
  "./js/ui/battle.js",
  "./js/ui/common.js",
  "./js/ui/dom.js",
  "./js/ui/gear.js",
  "./js/ui/hero.js",
  "./js/ui/home.js",
  "./js/ui/isho.js",
  "./js/ui/memo.js",
  "./js/ui/parent.js",
  "./js/ui/pic.js",
  "./js/ui/pick.js",
  "./js/ui/play.js",
  "./js/ui/profiles.js",
  "./js/ui/sfx.js",
  "./js/ui/yama.js",
  "./js/ui/zukan.js",
  "./data/goals.js",
  "./data/rika-g3.js",
  "./data/rika-g4.js",
  "./data/shakai-g3.js",
  "./data/shakai-g4.js",
  "./data/units-math.js",
  "./data/kanji/g1.js",
  "./data/kanji/g2.js",
  "./data/kanji/g3.js",
  "./data/kanji/g4.js",
  "./data/kanji/g5.js",
  "./data/kanji/g6.js",
  "./assets/bg-home.webp",
  "./assets/bg-yama.webp",
  "./assets/boss-g1.webp",
  "./assets/boss-g2.webp",
  "./assets/boss-g3.webp",
  "./assets/boss-g4.webp",
  "./assets/boss-g5.webp",
  "./assets/boss-g6.webp",
  "./assets/chest-closed.webp",
  "./assets/chest-open.webp",
  "./assets/enemy-g1-kanji.webp",
  "./assets/enemy-g1-math.webp",
  "./assets/enemy-g2-kanji.webp",
  "./assets/enemy-g2-math.webp",
  "./assets/enemy-g3-kanji.webp",
  "./assets/enemy-g3-math.webp",
  "./assets/enemy-g4-kanji.webp",
  "./assets/enemy-g4-math.webp",
  "./assets/enemy-g5-kanji.webp",
  "./assets/enemy-g5-math.webp",
  "./assets/enemy-g6-kanji.webp",
  "./assets/enemy-g6-math.webp",
  "./assets/hero-p1-1.webp",
  "./assets/hero-p1-2.webp",
  "./assets/hero-p1-3.webp",
  "./assets/hero-p1-4.webp",
  "./assets/hero-p2-1.webp",
  "./assets/hero-p2-2.webp",
  "./assets/hero-p2-3.webp",
  "./assets/hero-p2-4.webp",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/medal-bronze.webp",
  "./assets/medal-gold.webp",
  "./assets/medal-mastered.webp",
  "./assets/medal-silver.webp",
  "./assets/nakama-1.webp",
  "./assets/nakama-2.webp",
  "./assets/nakama-3.webp",
  "./assets/nakama-4.webp",
  "./assets/nakama-5.webp",
  "./assets/nakama-6.webp",
  "./assets/nakama-7.webp",
  "./assets/nakama-8.webp",
  "./assets/shard.webp",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ASSETS.map((u) => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("yume-yama-") && k !== CACHE)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).catch(() => {
        // オフラインで、キャッシュに無いもの。画面の移動なら入口を返す。
        if (req.mode === "navigate") return caches.match("./index.html");
        return new Response("", { status: 404 });
      });
    }),
  );
});
