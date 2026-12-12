// ゆめやま（学習ゲーム）との連動。絵にも画面にも頼らない。
//   同じ公開先に置くと、ゆめやまの記録（localStorage）をそのまま読める。書きかえはしない。
//   きょうのクエストを終えた分だけコインがたまり、コイン1まいでクレーン1回。
//   もとは クレーンの src/link.js（同じ中身）。直すときは両方。
export const YUME_KEY = "yume-yama-v1";
export const CRANE_KEY = "manmaru-crane-v1";

// コインの決まり（ここを変えれば配分が変わる）
export const COIN = {
  warm: 1, // じゅんび 5問
  main: 2, // ほんばん 10問
  extra: 1, // おまけ 5問
  rika: 1, // 理科 5問（3年から）
  shakai: 1, // 社会 5問（3年から）
  plus: 1, // もうひとつ 5問（1・2年）
  chest: 1, // 全部終えて宝箱を開けた
  more: 2, // つづき 10問（1回ごと）
  moreMax: 3, // つづきで数えるのは1日3回まで
  free: 2, // クエスト以外（地図・バッジずかん・関門・はじめのチェック）1回。数えるのは ゆめやまの state.js
  bank: 20, // ためておける上限
};

export function localDateStr(date = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

// ゆめやまの記録から、遊ぶ人の一覧を読む。無ければ null（連動なし）
export function readYume(storage) {
  try {
    const s = JSON.parse(storage.getItem(YUME_KEY));
    if (!s || !Array.isArray(s.profiles)) return null;
    const list = s.profiles
      .filter(
        (p) => p && typeof p.id === "string" && typeof p.name === "string",
      )
      .map((p) => ({ id: p.id, name: p.name, daily: p.daily }));
    return list.length ? list : null;
  } catch {
    return null;
  }
}

// きょう かせいだコインの数（きょうの記録でなければ 0）
export function earnedToday(profile, today) {
  const d = profile && profile.daily;
  if (!d || d.date !== today) return 0;
  let n = 0;
  for (const q of Array.isArray(d.quests) ? d.quests : [])
    if (q && q.done === true) n += slotCoin(q.slot);
  if (d.chest === true) {
    n += COIN.chest;
    const more = Number.isFinite(d.more) ? Math.max(0, Math.floor(d.more)) : 0;
    n += Math.min(more, COIN.moreMax) * COIN.more;
  }
  if (Array.isArray(d.free)) n += new Set(d.free).size * COIN.free;
  return n;
}
const QUEST_SLOTS = ["warm", "main", "extra", "rika", "shakai", "plus"];
const slotCoin = (slot) =>
  QUEST_SLOTS.includes(slot) ? COIN[slot] : 0;

// 帳面（coins＝いま持っている数、date と credited＝その日すでに足した数）に、きょうの分を足す。
// 同じ分を二度足さない。日が変わっても、のこったコインは持ちこす。
export function credit(ledger, earned, today) {
  const coins =
    ledger && Number.isFinite(ledger.coins)
      ? Math.max(0, Math.floor(ledger.coins))
      : 0;
  const same = ledger && ledger.date === today;
  const credited =
    same && Number.isFinite(ledger.credited) ? ledger.credited : 0;
  if (earned > credited)
    return {
      coins: Math.min(COIN.bank, coins + earned - credited),
      date: today,
      credited: earned,
      gained: earned - credited,
    };
  return { coins, date: today, credited, gained: 0 };
}

// ゆめやまのホームに出す数：いまクレーンで使えるコイン（読むだけ）
export function coinsFor(storage, profileId, today = localDateStr()) {
  const list = readYume(storage);
  const p = list && list.find((x) => x.id === profileId);
  if (!p) return 0;
  let ledger = null;
  try {
    const c = JSON.parse(storage.getItem(CRANE_KEY));
    ledger = c && c.linked && c.linked[profileId];
  } catch {
    ledger = null;
  }
  return credit(ledger, earnedToday(p, today), today).coins;
}
