# 絵の作り方（Gemini 無料版で作成・2026-12-03）

1枚ごとに新しい会話で頼む（同じ会話で続けるとエラーになる）。できた画像は `.superpowers/art-raw/` に下の名前で置き、`python tools/make_art.py` で `assets/` に書き出す。書き出したら `sw.js` の `CACHE` の版を上げる。

## 主人公（緑の背景で作り、背景を抜く）

共通の書き出し：

> Generate an image: Full-body character illustration of an original cute chibi anime girl adventurer, about ◯ years old, for a children's fantasy RPG mobile game, polished console game character art, clean cel shading, bright colors. （見た目）, standing facing front in a simple pose. （衣装）. Whole body visible from head to feet, centered, with margin around. Flat solid chroma key green background #00FF00, thick white outline around the character. No text, no letters, no UI, no shadow on the ground.

| ファイル | 見た目 | 衣装 |
|---|---|---|
| hero-p1-1 | about 9 years old. Short brown bob hair with a small side ponytail tied with a red ribbon, big amber eyes, cheerful confident smile | level 1 (beginner): simple cream tunic with a green short cape, brown shorts, boots, small leather backpack, plain wooden walking staff |
| hero-p1-2 | 同上 | level 2 (apprentice adventurer): leather vest over a white shirt, long blue hooded travel cloak, brown shorts, boots, belt with pouches, wooden staff topped with a small blue crystal |
| hero-p1-3 | 同上 | level 3 (magic knight): shining silver light armor chest plate and shoulder guards over a blue tunic, flowing royal blue cape, white gloves, armored boots, ornate silver staff topped with a blue star crystal |
| hero-p1-4 | 同上 | level 4 (legendary hero): splendid golden and white armor decorated with red gems, long flowing crimson cape, small golden tiara, golden armored boots, magnificent golden staff topped with a large radiant star |
| hero-p2-1 | about 7 years old, small and young. Long black hair in two low twin tails tied with yellow hair ties, big dark brown eyes, gentle happy smile | level 1 (beginner): simple pink tunic dress with a short yellow cape, white leggings, small boots, small cloth shoulder bag, small plain wooden wand |
| hero-p2-2 | 同上 | level 2 (apprentice mage): purple short hooded robe with a yellow ribbon, small pointed purple mage hat, white leggings, boots, belt pouch, wooden wand topped with a small pink crystal |
| hero-p2-3 | 同上 | level 3 (holy mage): elegant white and pink magic robe with silver trim, flowing mint green cape, silver circlet, white boots, silver staff topped with a pink heart-shaped crystal |
| hero-p2-4 | 同上 | level 4 (legendary sage): splendid golden and white robe decorated with blue gems, long flowing sky-blue cape, small golden tiara, golden boots, magnificent golden staff topped with a large radiant star |

## 背景とメダル

- `bg-home`（16:9）：sunny flower meadow, winding dirt path, small cozy village on the left, one tall green and rocky mountain in the far distance. No snow, no characters, no text.
- `yama`（縦 3:4）：one single tall mountain exactly in the center, seen from the front, peak near the top center, a winding zigzag trail from the bottom to the peak, green slopes below and bare rock near the top. No snow, no characters, no flags, no text.
  - 絵を作り直したら、`js/ui/art.js` の `P_TOP`・`P_BASE`・`P_SHAPE`（てっぺん・ふもと・山の形の位置）を新しい絵に合わせる。
- `medals`（16:9）：exactly four round medals in one row, each hanging from a short ribbon: bronze with a mountain emblem, silver with a mountain and flag emblem, gold with a star emblem, emerald green with a white check mark. Green #00FF00 background, thick white outline. No text.

## 第2段の絵（敵・ぬし・なかま・宝箱）

4つ（または3つ）を横1列に並べた1枚を作り、`tools/make_art.py` が左から順に切り分ける。置く名前は下のとおり（`.superpowers/art-raw/名前.jpg`）。**緑色のキャラは作らない**（背景を抜くときに一緒に消えるため）。

共通の書き出し（敵）：

> Generate an image: Character sheet for a children's fantasy RPG mobile game, polished console game monster art, clean cel shading, bright colors. Exactly four different cute original small monsters in one horizontal row, evenly spaced, similar size, not touching each other, each one a full body, round friendly shapes, big eyes, mischievous but not scary: （1〜4）. No green color on the monsters. Flat solid chroma key green background #00FF00, thick white outline around each monster. Wide 16:9 image. No text, no letters, no numbers, no shadows on the background.

| ファイル | 左から順に | 書き出される名前 |
|---|---|---|
| enemies-a | orange jelly blob wearing a tiny acorn cap / purple ink-drop creature holding a small paintbrush / round blue bird creature wearing a necklace of wooden abacus beads / pink paper-lantern ghost creature with a little tassel | enemy-g1-math, enemy-g1-kanji, enemy-g2-math, enemy-g2-kanji |
| enemies-b | red crab creature with a square shell / walking old brown book creature with little legs and big eyes / yellow clockwork ball robot with small gears / navy blue owl creature wearing a scholar cap and holding a rolled scroll | enemy-g3-math, enemy-g3-kanji, enemy-g4-math, enemy-g4-kanji |
| enemies-c | light blue crystal golem pup made of geometric shapes / white fox spirit with red markings and an ink brush tail / small purple dragon hatchling with star patterns / little armored tanuki holding a big writing brush like a spear | enemy-g5-math, enemy-g5-kanji, enemy-g6-math, enemy-g6-kanji |
| enemies-d（2026-12-26・理科と社会） | a small firefly whose belly is a glowing light bulb / a water-drop creature with an ice crown and a puff of steam / a peach-pink snail carrying a tiny town on its shell / a round taiko drum creature with drumsticks | enemy-g3-rika, enemy-g4-rika, enemy-g3-shakai, enemy-g4-shakai |
| bosses-a（3体・"larger boss monsters, each wearing a small golden crown"） | king orange jelly blob / big round blue rock golem with crystals / giant red mushroom king with a cape | boss-g1, boss-g2, boss-g3 |
| bosses-b（3体・同上） | big brown bear forest guardian in wooden armor / grey-purple storm cloud giant with lightning horns / majestic golden-white mountain dragon in cute chibi proportions | boss-g4, boss-g5, boss-g6 |
| nakama-a（"small cute animal companions", 右向き） | yellow chick with a tiny backpack / white rabbit with a blue scarf / orange squirrel holding an acorn / small blue bird with goggles | nakama-1〜4 |
| nakama-b（同上） | baby fox with a red bandana / white baby mountain goat with a bell / small owl carrying a lantern / baby golden dragon with tiny wings | nakama-5〜8 |
| items（3つ・"game item icons"） | closed wooden treasure chest with gold trim / the same chest open with golden light inside / glowing light-blue crystal shard | chest-closed, chest-open, shard |

絵がまだ無いものは、アプリの中では丸い顔の簡単な絵で出る。絵を置いたら `python tools/make_art.py` → `python tools/mk_sw.py 新しい版`。

## 立体の もとに する 人形の絵（2026-12-26）

1体ずつ、白い背景で作る。`tools/model-pipeline.py`（Hugging Face の無料デモ）で立体にする。元絵は `.superpowers/art-raw/toy-*.jpg`。

> Create an image. A cute soft vinyl toy figurine of （見た目）. Chunky rounded solid shapes, three-quarter front view, single object centered, plain white background, soft studio lighting, no text. Square 1:1.

- `toy-g3-rika`：a round firefly whose belly is a glowing yellow light bulb, golden-brown striped body, two short thick cream wings, two antennae with small round tips, big friendly eyes
- `toy-g3-shakai`：a peach-colored snail whose shell is a tiny toy town with small houses, red and blue roofs and one tower, short thick eye stalks with small round tips, big friendly smile
