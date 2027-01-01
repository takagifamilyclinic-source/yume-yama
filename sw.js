// キャッシュ優先の Service Worker。JS・データ・CSS を変えたら CACHE の版を上げる。
// ASSETS は tests/sw-assets.test.mjs が「全ファイルが載っているか」を確かめる。
const CACHE = "yume-yama-v1.5.0";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/book.css",
  "./css/kaku.css",
  "./css/parent.css",
  "./css/play.css",
  "./css/style.css",
  "./css/world.css",
  "./js/answer.js",
  "./js/app.js",
  "./js/badge.js",
  "./js/crane-link.js",
  "./js/daily.js",
  "./js/enemies.js",
  "./js/hissan.js",
  "./js/kaki.js",
  "./js/kanji-bun.js",
  "./js/kichi-link.js",
  "./js/level.js",
  "./js/map-nodes.js",
  "./js/math-bank.js",
  "./js/math-gen-upper.js",
  "./js/math-gen.js",
  "./js/measures.js",
  "./js/notebook.js",
  "./js/placement.js",
  "./js/quiz-util.js",
  "./js/session.js",
  "./js/state.js",
  "./js/strings.js",
  "./js/trail.js",
  "./js/tunes.js",
  "./js/units.js",
  "./js/week.js",
  "./js/yama.js",
  "./js/ui/art.js",
  "./js/ui/battle.js",
  "./js/ui/battle3d.js",
  "./js/ui/bgm.js",
  "./js/ui/bun-view.js",
  "./js/ui/common.js",
  "./js/ui/crowd3d.js",
  "./js/ui/dom.js",
  "./js/ui/field.js",
  "./js/ui/fig-base.js",
  "./js/ui/fig-chizu.js",
  "./js/ui/fig-rika.js",
  "./js/ui/fig-shakai.js",
  "./js/ui/fig.js",
  "./js/ui/flatmap.js",
  "./js/ui/foe3d.js",
  "./js/ui/gear.js",
  "./js/ui/hero.js",
  "./js/ui/hero3d.js",
  "./js/ui/home.js",
  "./js/ui/isho.js",
  "./js/ui/kaku.js",
  "./js/ui/kanji-tiles.js",
  "./js/ui/map3d.js",
  "./js/ui/memo.js",
  "./js/ui/nakama3d.js",
  "./js/ui/pace.js",
  "./js/ui/pads.js",
  "./js/ui/parent.js",
  "./js/ui/pic.js",
  "./js/ui/pick.js",
  "./js/ui/play.js",
  "./js/ui/profiles.js",
  "./js/ui/puppet3d.js",
  "./js/ui/renshu.js",
  "./js/ui/rich.js",
  "./js/ui/sfx.js",
  "./js/ui/stage3d.js",
  "./js/ui/stand.js",
  "./js/ui/week-view.js",
  "./js/ui/world3d.js",
  "./js/ui/yama.js",
  "./js/ui/yomiage.js",
  "./js/ui/zukan.js",
  "./js/math/blob.js",
  "./js/math/g1.js",
  "./js/math/g2.js",
  "./js/math/g3.js",
  "./js/math/g4.js",
  "./js/math/g56.js",
  "./js/math/util.js",
  "./js/vendor/three-lite.js",
  "./data/chizu.js",
  "./data/goals.js",
  "./data/ken.js",
  "./data/rika-g3.js",
  "./data/rika-g4.js",
  "./data/shakai-g3.js",
  "./data/shakai-g4.js",
  "./data/units-math.js",
  "./data/kanji/bun-g1.js",
  "./data/kanji/bun-g2.js",
  "./data/kanji/bun-g3.js",
  "./data/kanji/bun-g4.js",
  "./data/kanji/bun-g5.js",
  "./data/kanji/bun-g6.js",
  "./data/kanji/bun.js",
  "./data/kanji/g1.js",
  "./data/kanji/g2.js",
  "./data/kanji/g3.js",
  "./data/kanji/g4.js",
  "./data/kanji/g5.js",
  "./data/kanji/g6.js",
  "./data/kanji/kaki-g1.js",
  "./data/kanji/kaki-g2.js",
  "./data/kanji/kaki-g3.js",
  "./data/kanji/kaki-g4.js",
  "./data/kanji/kaki-g5.js",
  "./data/kanji/kaki-g6.js",
  "./data/kanji/nite.js",
  "./data/kanji/okuri.js",
  "./data/kanji/onaji.js",
  "./data/kanji/yomi-more.js",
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
  "./assets/enemy-g3-rika.webp",
  "./assets/enemy-g3-shakai.webp",
  "./assets/enemy-g4-kanji.webp",
  "./assets/enemy-g4-math.webp",
  "./assets/enemy-g4-rika.webp",
  "./assets/enemy-g4-shakai.webp",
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
  "./assets/models/boss-g1.glb",
  "./assets/models/boss-g2.glb",
  "./assets/models/boss-g3.glb",
  "./assets/models/boss-g4.glb",
  "./assets/models/boss-g5.glb",
  "./assets/models/boss-g6.glb",
  "./assets/models/enemy-g1-kanji.glb",
  "./assets/models/enemy-g1-math.glb",
  "./assets/models/enemy-g2-kanji.glb",
  "./assets/models/enemy-g2-math.glb",
  "./assets/models/enemy-g3-kanji.glb",
  "./assets/models/enemy-g3-math.glb",
  "./assets/models/enemy-g3-rika.glb",
  "./assets/models/enemy-g3-shakai.glb",
  "./assets/models/enemy-g4-kanji.glb",
  "./assets/models/enemy-g4-math.glb",
  "./assets/models/enemy-g4-rika.glb",
  "./assets/models/enemy-g4-shakai.glb",
  "./assets/models/enemy-g5-kanji.glb",
  "./assets/models/enemy-g5-math.glb",
  "./assets/models/enemy-g6-kanji.glb",
  "./assets/models/enemy-g6-math.glb",
  "./assets/models/hero-p1-1.glb",
  "./assets/models/hero-p1-2.glb",
  "./assets/models/hero-p1-3.glb",
  "./assets/models/hero-p1-4.glb",
  "./assets/models/hero-p2-1.glb",
  "./assets/models/hero-p2-2.glb",
  "./assets/models/hero-p2-3.glb",
  "./assets/models/hero-p2-4.glb",
  "./assets/models/nakama-1.glb",
  "./assets/models/nakama-2.glb",
  "./assets/models/nakama-3.glb",
  "./assets/models/nakama-4.glb",
  "./assets/models/nakama-5.glb",
  "./assets/models/nakama-6.glb",
  "./assets/models/nakama-7.glb",
  "./assets/models/nakama-8.glb",
  "./crane/app.js",
  "./crane/font-OFL.txt",
  "./crane/font.woff2",
  "./crane/index.html",
  "./crane/style.css",
  "./crane/img/e-animal.webp",
  "./crane/img/e-capsule.webp",
  "./crane/img/e-fruit.webp",
  "./crane/img/e-jinta.webp",
  "./crane/img/e-sea.webp",
  "./crane/img/e-sweets.webp",
  "./crane/img/e-tako.webp",
  "./crane/img/e-tohoku.webp",
  "./crane/img/e-town.webp",
  "./crane/rittai/animal.kumi",
  "./crane/rittai/fruit.kumi",
  "./crane/rittai/jinta.kumi",
  "./crane/rittai/sea.kumi",
  "./crane/rittai/sweets.kumi",
  "./crane/rittai/tako.kumi",
  "./crane/rittai/tohoku.kumi",
  "./crane/rittai/town.kumi",
];

// ファイルの 中身の しるし（SHA-256 の はじめの 12文字。ASSETS と 同じ 順）
const SUMS = [
  "c84eb1874d51 c84eb1874d51 35060b751bb3 67c836c7750f 8639048d580f 77e29a2a189a 9b59d60237c9 e2804d6bd131",
  "8008c8ac242a 5edb16b0e4c3 223b8e0b4d7d 8bbd8cac23db 07249fe4deef 9503261a9160 96e67b38155d fdd4ba358b85",
  "2755e924d322 2e743cba0615 5fe26bb72121 f9df901806e8 ad59621efb41 58eef1108fe3 4329473f511c 94133a579eb6",
  "67194e242e18 7008996b22d3 3e86e2c93f05 1db19c240d52 0b31451c42be 578a84fdb7a1 e8b93370bf1b 3fbc29a9f5d1",
  "0c0d15f3fe70 7342e8adf928 340f5a9222bc 2ff8ce25557d 609fdf280e5e 0640ecffcfbd 07198e8d16cc e2360f4e2d89",
  "ebb4a53895a9 769821e3ab13 9953160ab1c7 036cd2935af9 dd5649b6c618 176647892a18 a909b657e040 0c0b8ea7eb9e",
  "8ea5fcae820a 01ef8f7c92c5 4b0c92b92bbc c5d2b42a70d2 d9fa25310696 02e37a1774dd 2941d04b8111 5a3462493adc",
  "cdb25f5c92e0 e0ee9ef88409 7cc6041212db d557ceac956e 0334aa712800 50f631fafa1f d105a9e720f0 aa4f62410909",
  "bffcac3b01a5 e83a001ac676 18b31e18815c 47bfa24fbaea bbd64d1f1d9a 82d2a925c27f ab59060e06fc a311f8230b59",
  "e1211aed99ce 059b7b41464e df4a5e47301a 0a1bab795df8 b5b773220bad 0ab3a785bc9a 5c0c60b99eb1 b08eb9e5e85d",
  "f0b0ad0ca30e 23d15381aaed 8a8bd9fcff7f 56920cd59ede ce29b1851cbc ba36a526c25a f20bdefa4bb8 880a8ae6eecd",
  "88194d83267e 2c8619eb9b26 34a9a51b823f 96182f964110 8f54f224844d 05dbeaaa09c7 f9e852484d8c 049354e3dd62",
  "e324db34b076 52dd0a2ae6e3 d3b8e8137a1c 95b1fc317b56 7ce9f956c2f0 a2e9abf2959b 98ef070d5ffb 37357de180ae",
  "8e7e69653be4 af1146dc2fb7 c4945ccf4e46 b5ca6668102f 0af3e002ac49 7c89471e2ee1 1270d77d7a61 4a8386dbf52c",
  "8eaf4d0aec68 04265b9d0f90 09b8b82a8142 a6620f5fbb0d 1e553596bbf3 d19784de441f ad6662c574ce 29f1b9daa782",
  "e849c7771589 ef7a7a9a65ee 5283a7c54ce6 40e219f3e677 0b189ce6dd3e 0a85b52f6e70 46f1e3aa5804 2af57af6087d",
  "8796bd9b90a2 a672adb47bca a76c5d91d313 47fc32d2d41e f7e1cd96681f 5e66b35a0898 86a9cd829a6f 89a73b809555",
  "a12e20dbe432 343069259ae8 48aa28b2a8a9 c0e60c1f691e b4c2c6f868ff 25b9d77cdc6b fa06a09a2ca8 f63fc70ff2c1",
  "f47b295a5813 6de1026a2367 6a7f2c35c232 3b5d357ee853 36a704eefaa8 1e3d08d54339 933ac7f44b53 6558e20aa5ee",
  "779a55ec7c1a b84548504726 a6c67feaae2d 4dbf727b1632 02be34fb3ff5 390f7349e80b 3064f4cd2ed1 bea573a7efe6",
  "ba8af0b2fe75 9faaf879c9cc bf93110177e8 6aa57fcd5d19 3c0fb50778cb 3519fced9af6 7b480c1822d4 d96a4acd44ac",
  "f079785ba487 f99375b45fb9 c38726e36f54 10498877d0c4 37d440355185 eb253dcc3508 63ee51d6d232 e5a40eeefb35",
  "a1b6a3de80d2 431968af4b76 4e764d08cf89 1cf7e0e340c8 a0ebfb14fbd5 6afc4fe50c6b 68d76192c83a 107961b32a07",
  "a1c7dbfb3d34 75a705d082eb 7348911c3d7e b959c4524d13 48cf14166597 92586f7559de 28f446a7fd7e 5921d81f05a9",
  "d5f15e766fdb b28f85d971db c406e3276bc3 884b9c969c5f 5e52561e5848 9b7bad4f2959 a243c670c627 7705734c960a",
  "c754d4da0142 76886217a0c9 6814d9397fb3 9c13e1b3a2ea d0e7387e3686 48d483f3d2dd 9ab55a6fe8eb 2a20cf7ce190",
  "231957dfb355 29f2d0aa81b2 a9c6a3be2212 d29c6ed2c149 7bb3d7c10ac2 e7cdd6d7037b 159c9699eb3e 1b996b972d80",
  "2ad6c60df8f8 ae05cb3616ac e79a6e5b0b94 1262817afcca c21cc3217395 844fb8781126 0ca5138ac253 5eb7e72826ab",
  "52ec3236da3f 71dc8b44f037 de7cce9e2a95 c83dc7b48bc2",
].join(" ").split(" ");

// 新しい版が 出ても、中身が かわった ファイルだけを ネットから 取る。同じ ものは 手元の 控えから うつす
// （ぜんぶ 取り直すと 16MB。更新の すぐ あと、iPhone で 重く なっていた）
const sumOf = async (res) => {
  const d = await crypto.subtle.digest("SHA-256", await res.arrayBuffer());
  return [...new Uint8Array(d).slice(0, 6)].map((x) => x.toString(16).padStart(2, "0")).join("");
};
async function fill() {
  // 前に とちゅうで 切れた のこりは 捨てて、はじめから（Safari では、つづきから 入れると 前の 分が 消える）
  await caches.delete(CACHE);
  const places = [];
  for (const k of await caches.keys()) if (k.startsWith("yume-yama-")) places.push(await caches.open(k));
  const next = await caches.open(CACHE);
  const rest = ASSETS.map((u, i) => [u, SUMS[i]]);
  const have = async (u, sum) => {
    for (const c of places) {
      const hit = await c.match(u);
      if (!hit || (await sumOf(hit.clone())) !== sum) continue;
      await next.put(u, hit);
      return true;
    }
    return false;
  };
  const work = async () => {
    for (let q = rest.shift(); q; q = rest.shift()) {
      if (await have(...q)) continue;
      const res = await fetch(new Request(q[0], { cache: "reload" }));
      // 中身が ちがう（配る側の 控えが まだ 古い）時は、入れずに 止める。新旧が まざると 開けなく なる。今の版の まま、次に 開いた時に やり直す
      if (!res.ok || (await sumOf(res.clone())) !== q[1]) throw new Error(`${q[0]} ${res.status}`);
      await next.put(q[0], res);
    }
  };
  // 4本ずつ。いちどに 取りに 行くと、その間 ゲームが 重く なる
  await Promise.all([work(), work(), work(), work()]);
  // ぜんぶ そろったのを 数えてから、新しい版に 入れかえる
  if ((await next.keys()).length !== ASSETS.length) throw new Error("そろって いない");
}

self.addEventListener("install", (event) => {
  event.waitUntil(fill().then(() => self.skipWaiting()));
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
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // 「crane/」のように フォルダで 開いた時は、その中の index.html を返す（ネットが無くても クレーンを開ける）
  const key = url.pathname.endsWith("/") ? new URL("index.html", url).href : req;
  event.respondWith(
    caches.match(key, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).catch(() => {
        // オフラインで、キャッシュに無いもの。画面の移動なら入口を返す。
        if (req.mode === "navigate") return caches.match("./index.html");
        return new Response("", { status: 404 });
      });
    }),
  );
});
