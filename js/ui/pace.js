// 3Dの コマの 間かくを 見て、重い 端末では 自分で 軽くする（純粋：描く ことには ふれない）。
//
// 軽く する 手は 2つ（この 順）： 1 細かさを 1ばいに　 2 影を なくす
// どちらも「ためして、ほんとうに 速く なった 時だけ のこす」。速く ならなければ もとに もどす。
//
// 省電力の iPhone は、画面そのものが 1秒 30回に なる。この 時は、絵を 軽くしても ぼやける だけ。
// だから 軽く する 前に、数コマ 描くのを 休んで、画面そのものの 速さを たしかめる。
//   gfx … { full: ふだんの 細かさ, ratio: いまの 細かさ, shade: 影を 描くか, tired, trial, next, touched: 指で ふれた 時こく }
const LOOKS = 45; // 何コマごとに 見るか
const SLOW = 20.5; // 1コマの 平均が これより 長いと「1秒 60回に 追いついて いない」（ミリ秒）
const HEAVY = 30; // 影を なくすのは、これより おそい 時だけ
const HALF = 37; // 画面が 1秒 30回の 時は、これより おそい 時だけ
const REST = 12; // 切りかえた すぐ あとの コマは 数えない
const FIRST = 45; // 指で ふれた あと、絵を 休んで、ボタンの へんじを 先に 見せる 間（3コマまで）
const PEEK = 6; // 画面の 速さを たしかめる 間、描くのを 休む コマ

const STEPS = [
  { need: SLOW, can: (g) => g.ratio > 1, go: (g) => (g.ratio = 1), back: (g) => (g.ratio = g.full) },
  { need: HEAVY, can: (g) => g.shade, go: (g) => (g.shade = false), back: (g) => (g.shade = true) },
];

export function freshPace(full) {
  return { full, ratio: full, shade: true, tired: false, trial: 0, next: 0, touched: -1e9 };
}

export function makePace(gfx) {
  let sum = 0;
  let n = 0;
  let rest = 40; // 開いて すぐは、絵を 読みこんで いて おそい
  let slow = 0; // つづけて おそかった 回数
  let mean = 0;
  let peek = 0; // 休んで いる のこりの コマ
  let tick = 0;
  let quick = 0; // 休んで いる 間の、いちばん 短い 間かく
  let news = false; // 設定が かわった（つぎの drew で 知らせる）
  let cut = false; // わざと 休んだ。その すぐ あとの 1コマは、おそさに 数えない
  // ほかの 画面で ためして いた 途中なら、やりなおす（くらべる 相手が ちがう）
  if (gfx.trial) {
    STEPS[gfx.next].back(gfx);
    gfx.trial = 0;
  }

  function lighten() {
    slow = 0;
    rest = REST;
    const step = STEPS[gfx.next];
    if (quick > 28 && mean < HALF) return; // 画面が 1秒 30回。絵の せいでは ない
    gfx.trial = mean;
    step.go(gfx);
    news = true;
  }

  return {
    // この コマを とばすか（ms … いまの 時こく、gap … 前に 描いてから）。いつも 1秒 60回まで（120回の 画面でも）。
    // 追いつかない 端末は、だれも さわって いない 間 30回に そろえる（まばらより なめらかに 見える）
    skip(ms, gap, busy) {
      if (peek > 0) {
        if (tick) quick = Math.min(quick, ms - tick);
        tick = ms;
        peek -= 1;
        if (!peek) lighten();
        return true;
      }
      if (!busy && ms - gfx.touched < FIRST) return (cut = true);
      return gap < 14 || (!busy && gfx.tired && !gfx.trial && gap < 30);
    },
    // 描いた あとに よぶ（gap … 前の コマからの 時間）。設定が かわったら true
    drew(gap, busy) {
      if (news) {
        news = false;
        return true;
      }
      if (cut) return (cut = false);
      if (gap > 120) return false; // 画面の 切りかえなどで 止まった 分
      if (gfx.tired && !busy && !gfx.trial) return false; // 自分で 30回に して いる 間は、数えても 分からない
      if (rest > 0) {
        rest -= 1;
        return false;
      }
      sum += gap;
      n += 1;
      if (n < LOOKS) return false;
      mean = sum / n;
      sum = n = 0;
      gfx.tired = mean > SLOW;
      if (gfx.trial) {
        const faster = mean < gfx.trial * 0.92;
        gfx.trial = 0;
        if (!faster) STEPS[gfx.next].back(gfx);
        gfx.next += 1;
        slow = 0;
        rest = REST;
        return !faster;
      }
      while (gfx.next < STEPS.length && !STEPS[gfx.next].can(gfx)) gfx.next += 1;
      const step = STEPS[gfx.next];
      slow = step && mean > step.need ? slow + 1 : 0;
      if (slow < 2) return false; // 1回だけなら、たまたまかも
      peek = PEEK;
      tick = 0;
      quick = 1e9;
      return false;
    },
  };
}
