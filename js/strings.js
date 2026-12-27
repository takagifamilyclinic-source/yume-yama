// こども向けの画面の文。low = 1・2年生（ひらがな）、mid = 3年生以上（小3までの漢字。それ以外は ruby）。
// 親ページの文は大人向けなので、ここには置かない（js/ui/parent.js）。
// t() が返すのはHTML文字列。差し込む値はエスケープする。

const S = (low, mid = low) => ({ low, mid });

export const STRINGS = {
  "profiles.who": S("だれが あそぶ?"),

  "nav.home": S("ホーム"),
  "nav.play": S("もんだい", "問題"),
  "nav.zukan": S("ずかん"),
  "nav.yama": S("ゆめのやま", "ゆめの山"),
  "nav.isho": S("いしょう"),

  "subject.math": S("さんすう", "算数"),
  "subject.kanji": S("かんじ", "漢字"),
  "subject.rika": S("りか", "理科"),
  "subject.shakai": S("しゃかい", "社会"),

  "home.level": S("レベル"),
  "home.next": S("つぎの いっぽ", "次の 一歩"),
  "home.nearGold": S(
    "{unit} で きんバッジを めざそう",
    "{unit} で 金バッジを 目ざそう",
  ),
  "home.weak": S("{unit} を もう いちど", "{unit} を もう 一度"),
  "home.fresh": S("{unit} に ちょうせん"),
  "home.placement": S("はじめの チェックを しよう"),
  "home.switch": S("ひとを かえる", "人を かえる"),
  "home.crane": S("クレーンゲーム"),
  "home.craneCoins": S("コイン {n}まい"),
  "home.craneNone": S("クエストで コイン"),
  "home.craneHint": S(
    "クエストでも ちずでも、もんだいを とくと コインが もらえる",
    "クエストでも 地図でも、問題を とくと コインが もらえる",
  ),
  "coin.get": S("クレーンの コイン {n}まい ゲット!"),
  "coin.same": S(
    "ここの コインは きょう もう もらった。べつの ところに ちょうせん!",
    "ここの コインは 今日 もう もらった。べつの ところに ちょうせん!",
  ),
  "coin.low": S(
    "やっつけると コインが もらえる。もう いちど ちょうせん!",
    "やっつけると コインが もらえる。もう 一度 ちょうせん!",
  ),
  "coin.lowCheck": S("はんぶん せいかいすると、コインが もらえる", "半分 せいかいすると、コインが もらえる"),
  "coin.full": S("コインが いっぱい! クレーンで つかおう"),
  "coin.rule": S(
    "やっつけると クレーンの コイン 2まい（おなじ ところは 1にち 1かい）",
    "やっつけると クレーンの コイン 2まい（同じ ところは 1日 1回）",
  ),
  "coin.ruleCheck": S(
    "はんぶん せいかいで クレーンの コイン 2まい",
    "半分 せいかいで クレーンの コイン 2まい",
  ),

  "pick.title": S("どれを やる?"),
  "pick.grade": S("{g}ねんせい", "{g}年生"),
  "pick.soon": S("じゅんびちゅう"),

  "play.count": S("{i} / {n} もんめ", "{i} / {n} 問目"),
  "play.ok": S("せいかい!"),
  "play.ng": S("ざんねん"),
  "play.answer": S("こたえは {a}", "答えは {a}"),
  "play.enter": S("こたえる", "答える"),
  "play.erase": S("けす", "消す"),
  "memo.title": S(
    "けいさん メモ（ゆびで かけるよ）",
    "計算メモ（ゆびで 書けるよ）",
  ),
  "memo.hissan": S("ひっさんの かたちに する", "ひっ算の 形に する"),
  "memo.undo": S("ひとつ もどす", "1つ もどす"),
  "memo.clear": S("ぜんぶ けす", "ぜんぶ 消す"),
  "play.nextBox": S("つぎへ", "次へ"),
  "play.den": S("した", "分母"),
  "play.num": S("うえ", "分子"),
  "play.same": S(
    "おおきさは おなじ! べつの かきかたで こたえてみよう",
    "大きさは 同じ! べつの 書き方で 答えてみよう",
  ),
  "play.lookAgain": S("おしい! いっしょに たしかめよう"),
  "play.yourAns": S("きみの こたえ", "きみの 答え"),
  "play.rightAns": S("ただしい こたえ", "正しい 答え"),
  "play.hint": S("ヒント"),
  "play.memo": S("メモ"),
  // 自分で 書く問題（js/ui/kaku.js）
  "kaku.start": S("1かくめから じゅんに かこう", "1画目から じゅんに 書こう"),
  "kaku.hint": S("おてほん", "お手本"),
  "kaku.follow": S("ひかる せんを なぞろう", "光る 線を なぞろう"),
  "kaku.back": S("むきが はんたい", "向きが 反対"),
  "kaku.order": S("さきに かく せんが ある", "先に 書く 線が ある"),
  "kaku.cut": S("きらないで つづけて かく", "切らないで つづけて 書く"),
  "kaku.long": S("1かくずつ わけて かく", "1画ずつ 分けて 書く"),
  "kaku.bend": S("まがる ところが ある", "曲がる 所が ある"),
  "kaku.no": S("ばしょか かたちが ちがう", "場所か 形が ちがう"),
  "kaku.short": S("もうすこし ながく", "もう少し 長く"),
  "kaku.good": S("かけた!", "書けた!"),
  "kaku.mine": S("おてほんを みて かいた", "お手本を 見て 書いた"),
  // べつの字に なって いる とき（js/kaki.js の looks）
  "mix.": S("「{k}」に みえる。", "「{k}」に 見える。"),
  "mix.upper": S("「{k}」に みえる。うえの せんを ながく", "「{k}」に 見える。上の 線を 長く"),
  "mix.lower": S("「{k}」に みえる。したの せんを ながく", "「{k}」に 見える。下の 線を 長く"),
  "mix.out": S("「{k}」に みえる。うえに つきだす", "「{k}」に 見える。上に つき出す"),
  "mix.in": S("「{k}」に みえる。うえに つきださない", "「{k}」に 見える。上に つき出さない"),
  "mix.mid": S("「{k}」に みえる。みぎの せんは とちゅうから", "「{k}」に 見える。右の 線は とちゅうから"),
  "mix.over": S("「{k}」に みえる。みぎの せんを うえまで", "「{k}」に 見える。右の 線を 上まで"),
  "mix.join": S("「{k}」に みえる。2つの せんを つける", "「{k}」に 見える。2つの 線を つける"),
  "mix.apart": S("「{k}」に みえる。2つの せんを はなす", "「{k}」に 見える。2つの 線を はなす"),
  "mix.straight": S("「{k}」に みえる。たての せんを まっすぐ", "「{k}」に 見える。たての 線を まっすぐ"),
  // 書く れんしゅう（js/ui/renshu.js）と かん字ずかん
  "renshu.back": S("もどる"),
  "renshu.trace": S("なぞる"),
  "renshu.test": S("みないで かく", "見ないで 書く"),
  "renshu.traced": S("なぞれた! つぎは みないで", "なぞれた! 次は 見ないで"),
  "renshu.good": S("はなまる!", "花まる!"),
  "renshu.near": S("おてほんなしで もう いちど", "お手本なしで もう 一度"),
  "renshu.fail": S("おてほんが よみこめない", "お手本が 読みこめない"),
  "renshu.now": S("いま かく じ", "今 書く 字"),
  "renshu.has": S("{k}、かけた", "{k}、書けた"),
  "renshu.next": S("つぎの じ", "次の 字"),
  "renshu.again": S("もう いちど", "もう 一度"),
  "renshu.all": S("{n}じ ぜんぶ かけた!", "{n}字 ぜんぶ 書けた!"),
  "renshu.peek": S("じを おすと、かく れんしゅうが できる", "字を おすと、書く 練習が できる"),
  "zukan.kanji": S("かんじ", "漢字"),
  "zukan.wrote": S("かけた じ {n} / {all}", "書けた 字 {n} / {all}"),
  "zukan.num": S("{n} / {all}じ", "{n} / {all}字"),
  "zukan.how": S("おてほんを みないで かけると、はなまるが つく。", "お手本を 見ないで 書けると、花まるが つく。"),
  "kaku.write": S("かいて こたえる", "書いて 答える"),
  "kaku.pick": S("えらんで こたえる", "えらんで 答える"),
  "note.title": S("まちがい ノート"),
  "note.added": S(
    "まちがえた もんだいを ノートに いれた。あした もう いちど!",
    "まちがえた 問題を ノートに 入れた。明日 もう 一度!",
  ),
  "note.after": S(
    "できた もんだいは、3にちご、7にちごにも もう いちど でるよ。",
    "できた 問題は、3日後、7日後にも もう 一度 出るよ。",
  ),
  "note.grad": S("ノートから {n}もん そつぎょう!"),
  "note.more": S("のこり {n}もんも やる", "のこり {n}問も やる"),
  "note.due": S("きょう {n}もん", "今日 {n}問"),
  "note.wait": S("つぎは {n}にちご", "次は {n}日後"),
  "note.none": S("いまは からっぽ", "今は 空っぽ"),
  "note.what": S(
    "まちがえた もんだいが、あした・3にちご・7にちごに もう いちど でてくる",
    "まちがえた 問題が、明日・3日後・7日後に もう 一度 出てくる",
  ),
  "play.nextq": S("つぎへ", "次へ"),
  "play.finish": S("けっかを みる", "けっかを 見る"),
  "play.quit": S("やめる"),
  "play.quitConfirm": S(
    "いま やめると きろく されないよ。もう いちど おすと やめる。",
    "今 やめると きろく されないよ。もう 一度 おすと やめる。",
  ),

  "result.score": S(
    "{n}もん ちゅう {c}もん せいかい",
    "{n}問中 {c}問 せいかい",
  ),
  "result.badgeUp": S(
    "{badge}バッジを てに いれた!",
    "{badge}バッジを 手に 入れた!",
  ),
  "result.levelUp": S("レベルが {lv} に なった!"),
  "result.again": S("もう いちど", "もう 一度"),
  "result.back": S("もどる"),

  "badge.none": S("まだ"),
  "badge.tried": S("ちょうせん ずみ"),
  "badge.weak": S("にがて"),
  "badge.bronze": S("どう"),
  "badge.silver": S("ぎん", "銀"),
  "badge.gold": S("きん", "金"),
  "badge.mastered": S("しゅうとく ずみ"),
  "badge.soon": S("じゅんびちゅう"),

  "need.bronze": S(
    "10もん ちゅう 7もん せいかいで どうバッジ",
    "10問中 7問 せいかいで どうバッジ",
  ),
  "need.silver1": S(
    "9もん いじょうを べつの ひに 2かいで ぎんバッジ",
    "9問 いじょうを べつの 日に 2回で 銀バッジ",
  ),
  "need.silver2": S(
    "あと 1かい、べつの ひに 9もん いじょうで ぎんバッジ",
    "あと 1回、べつの 日に 9問 いじょうで 銀バッジ",
  ),
  "need.goldWait": S(
    "{date}から きんバッジに ちょうせん できる",
    "{date}から 金バッジに ちょうせん できる",
  ),
  "need.goldNow": S(
    "いま 9もん いじょうで きんバッジ!",
    "今 9問 いじょうで 金バッジ!",
  ),
  "need.done": S("かんぺき!"),
  "need.masteredHint": S(
    "もう できている。きんバッジにも ちょうせん できるよ",
    "もう できている。金バッジにも ちょうせん できるよ",
  ),

  "zukan.badge": S("バッジ"),
  "zukan.foe": S("てき"),
  "foe.count": S("{n} / {all} ひき"),
  "foe.where": S("{g}ねんせいの {s}の みちに いる", "{g}年生の {s}の 道に いる"),
  "foe.whereBoss": S("{g}ねんせいの かんもんを まもる ぬし", "{g}年生の かん門を 守る ぬし"),
  "foe.unknown": S("？？？"),
  "foe.hint": S("やっつけると、ここに のるよ。"),
  "foe.hintBoss": S(
    "かんもんか、きんバッジの ちょうせんで あえるよ。",
    "かん門か、金バッジの ちょうせんで 会えるよ。",
  ),
  "foe.times": S("やっつけた かず {n}かい", "やっつけた 数 {n}回"),
  "foe.go": S("あいに いく", "会いに 行く"),
  "foe.new": S("ずかんに 「{name}」が のった!"),
  "zukan.go": S("ちょうせん する"),
  "zukan.close": S("とじる"),

  "date.md": S("{m}がつ{d}にち", "{m}月{d}日"),

  "yama.goal": S("もくひょう", "<ruby>目標<rt>もくひょう</rt></ruby>"),
  "yama.noGoal": S(
    "おうちの ひとと もくひょうを きめよう",
    "おうちの 人と <ruby>目標<rt>もくひょう</rt></ruby>を 決めよう",
  ),
  "yama.now": S("いまの たかさ", "今の 高さ"),
  "yama.notMeasured": S("まだ はかっていない"),
  "yama.howMeasure": S(
    "おうちの ひとと テストを うけると、いまの たかさが わかるよ",
    "おうちの 人と テストを 受けると、今の 高さが わかるよ",
  ),
  "yama.bandLabel": S(
    "この テストを うけた こどもの なかで",
    "この テストを 受けた 子の 中で",
  ),
  "yama.oneIn": S("{n}にんに ひとり", "{n}人に 1人"),
  "yama.band": S("{lo}にん〜{hi}にんに ひとり", "{lo}人〜{hi}人に 1人"),
  "yama.tenOf": S("10にんの うち {n}にん", "10人の うち {n}人"),
  "yama.sameAge": S("おなじ がくねんの", "同じ 学年の"),
  "yama.ruler": S(
    "はたは「おなじ がくねん ぜんいん」、オレンジは「テストを うけた こども」で はかった たかさ。ものさしが ちがうよ。",
    "はたは「同じ 学年 全員」、オレンジは「テストを 受けた 子」で はかった 高さ。ものさしが ちがうよ。",
  ),
  "yama.caveat": S(
    "これは めやす。きまっては いない。",
    "これは 目やす。決まっては いない。",
  ),
  "yama.flag.saki": S(
    "{name} {kyu}きゅう ごうかく ― がくねんより さき",
    "{name} {kyu}級 ごうかく ― 学年より 先",
  ),
  "yama.flag.doori": S(
    "{name} {kyu}きゅう ごうかく ― がくねん どおり",
    "{name} {kyu}級 ごうかく ― 学年 どおり",
  ),
  "kentei.kanken": S("かんけん", "漢けん"),
  "kentei.suken": S("さんすうけんてい", "算数けん定"),
  "yama.route": S("みちじゅん", "道じゅん"),
  "yama.hs": S("こうこう", "高校"),
  "yama.uni": S("だいがく", "大学"),
  "yama.job": S("しごと", "仕事"),
  "yama.unset": S("まだ きめていない", "まだ 決めていない"),
  "yama.top": S("1000にんに ひとり", "1000人に 1人"),
  "yama.foot": S("ふもと"),

  "isho.cloth": S("ふく", "服"),
  "isho.base": S("いつもの ふく", "いつもの 服"),
  "isho.locked": S("レベル{lv}で もらえる"),
  "isho.wear": S("きる", "着る"),
  "isho.wearing": S("きている", "着ている"),
  "isho.name": S("いしょう {n}"),

  "placement.title": S("はじめの チェック"),
  "placement.intro": S(
    "まえの がくねんの ないようを まとめて たしかめるよ。",
    "前の 学年の ないようを まとめて たしかめるよ。",
  ),
  "placement.item": S("{g}ねんの {s}", "{g}年の {s}"),
  "placement.result": S(
    "{m}この たんげんが 「しゅうとく ずみ」に なった!",
    "{m}この たんげんが 「しゅうとく ずみ」に なった!",
  ),
  "placement.rest": S("のこりは ちずから ちょうせん しよう。", "のこりは 地図から ちょうせん しよう。"),

  "nav.map": S("ちず", "地図"),

  "quest.title": S("きょうの クエスト"),
  "battle.crit": S("かいしんの いちげき!"),
  "home.gradeAsk": S(
    "4がつに なったよ。おうちの ひとに がくねんを みて もらってね",
    "4月に なったよ。おうちの 人に 学年を 見て もらってね",
  ),
  "quest.warm": S("じゅんび"),
  "quest.main": S("ほんばん", "本番"),
  "quest.extra": S("おまけ"),
  "quest.rika": S("りか", "理科"),
  "quest.shakai": S("しゃかい", "社会"),
  "quest.plus": S("もう ひとつ"),
  "quest.n": S("{n}もん", "{n}問"),
  "quest.done": S("できた"),
  "quest.back": S("ここから かためよう"),
  "quest.boss": S("きんバッジに ちょうせん", "金バッジに ちょうせん"),
  "quest.streak": S("{n}にち れんぞく", "{n}日 れんぞく"),
  "quest.streak0": S("きょうから のぼろう"),
  "quest.tickets": S("おやすみけん {n}まい", "おやすみけん {n}まい"),
  "quest.chestLeft": S(
    "あと {n}つで たからばこが ひらく",
    "あと {n}つで たから箱が 開く",
  ),
  "quest.chestOpen": S(
    "きょうの たからばこを あけた!",
    "今日の たから箱を 開けた!",
  ),
  "quest.shards": S(
    "ひかりの かけら {have} / {need}",
    "光の かけら {have} / {need}",
  ),
  "quest.shardsAll": S(
    "なかまが ぜんいん そろった!",
    "なかまが 全員 そろった!",
  ),
  "quest.progress": S("クエスト {done} / {total}"),
  "quest.notYet": S(
    "やっつけると クリア! もう いちど ちょうせん",
    "やっつけると クリア! もう 一度 ちょうせん",
  ),
  "quest.notYetHalf": S(
    "おしい! やっつけるか、あと 1かい はんぶん せいかいで クリア",
    "おしい! やっつけるか、あと 1回 半分 せいかいで クリア",
  ),
  "quest.more": S("つづき"),
  "quest.moreLeft": S(
    "ひかりの かけら あと {n}かい もらえる",
    "光の かけら あと {n}回 もらえる",
  ),
  "quest.moreFree": S(
    "かけらは また あした。もっと つよく なろう",
    "かけらは また 明日。もっと 強く なろう",
  ),
  "quest.moreCount": S("きょうの つづき {n}かい", "今日の つづき {n}回"),
  "quest.moreNext": S("つづきを やる"),
  "quest.shardGet": S(
    "ひかりの かけらを 1こ てに いれた!",
    "光の かけらを 1こ 手に 入れた!",
  ),
  "quest.companionGet": S("あたらしい なかまが きた!", "新しい なかまが 来た!"),

  "battle.combo": S("{n}れんぞく!"),
  "battle.win": S("やっつけた!"),
  "battle.away": S("にげられた…"),
  "battle.chase": S("もう いちど おいかける", "もう 一度 おいかける"),
  "battle.gateWin": S("かんもんに はたを たてた!", "かん門に はたを 立てた!"),
  "battle.gateNeed": S(
    "10もん ちゅう 9もんで はたが たつ",
    "10問中 9問で はたが 立つ",
  ),
  "battle.fix": S("まちがい なおし", "まちがい 直し"),
  "battle.fixIntro": S(
    "まちがえた もんだいを もう いちど。てんすうには はいらないよ。",
    "まちがえた 問題を もう 一度。点数には 入らないよ。",
  ),
  "battle.fixed": S("{n}もん なおせた!", "{n}問 直せた!"),
  "battle.enemy": S("てき"),

  "map.gate": S("{g}ねんせいの かんもん", "{g}年生の かん門"),
  "map.start": S("はじめる（10もん）", "はじめる（10問）"),
  "map.gateStart": S(
    "ぬしに ちょうせん（10もん）",
    "ぬしに ちょうせん（10問）",
  ),
  "map.gateDone": S("{date}に はたを たてた", "{date}に はたを 立てた"),
  "map.toMe": S("じぶんの ところへ", "自分の ところへ"),
  "map.grade": S("{g}ねん", "{g}年"),
  "map.peek": S("こんな もんだい", "こんな 問題"),
  "map.peekKanji": S("この かんじが でる", "この 漢字が 出る"),
  "map.last": S("まえは {n}もんちゅう {c}もん（{date}）", "前は {n}問中 {c}問（{date}）"),
  "map.here": S("いま ここ", "今 ここ"),
  "map.top": S("ちょうじょう", "ちょう上"),
  "map.foot": S("ふもと"),

  "nakama.title": S("なかま"),
  "nakama.take": S("つれていく"),
  "nakama.taking": S("いっしょ"),
  "nakama.leave": S("おるすばん"),
  "nakama.next": S("かけら あと {n}こ"),
  "nakama.later": S("まだ"),

  "save.warn": S(
    "ほぞん できなかった。おうちの ひとに しらせてね。",
    "ほぞん できなかった。おうちの 人に 知らせてね。",
  ),
};

export function escapeHtml(v) {
  return String(v)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const variantOf = (grade) => (grade <= 2 ? "low" : "mid");

// HTML文字列を返す。{name} の形の差し込みは vars から（エスケープして入れる）。
export function t(key, grade, vars = {}) {
  const entry = STRINGS[key];
  if (!entry) throw new Error(`unknown string: ${key}`);
  return softStop(
    entry[variantOf(grade)].replace(/\{(\w+)\}/g, (_, k) =>
      k in vars ? escapeHtml(vars[k]) : `{${k}}`,
    ),
  );
}
// 「、」「。」の あとでは 折り返して よい（Safari は、空白が ないと 折り返して くれない）
export const softStop = (html) => html.replace(/([、。])(?=[^\s<、。」』）])/g, "$1\u200b");

// 単元の表示名（低学年はひらがな版）
export function unitLabel(unit, grade) {
  return grade <= 2 ? unit.kana : unit.name;
}
// 折り返してよい所に 見えない 切れ目を 入れる（「くり上がりの|たし算」）。せまい ふだに 書くとき用
export const softLabel = (text) =>
  text
    .replace(/(の|と|が|を|×)(?=たし算|ひき算|かけ算|わり算|わり合|反ひれい|[^ぁ-んー、・） ])/g, "$1\u200b")
    .replace(/(ある|わる|なる|った|した|とれた)(?=わり算|図)/g, "$1\u200b")
    .replace(/(?=（)/g, "\u200b");

// "YYYY-MM-DD" → 「12月9日」
export function dateLabel(dateStr, grade) {
  const [, m, d] = dateStr.split("-").map(Number);
  return t("date.md", grade, { m, d });
}
