// 漢字の 出題（純粋）。1字だけの 4択では なく、文の 中の ことばで きく。
//   read  … 文の 中の ことばを 読む（まちがい＝音と訓の 取りちがえ・のばす音・似た送りがなの ことば）
//   write … 文の 中の ひらがなを 漢字に する（まちがい＝形の 似た字・読みの 同じ字）
//   okuri … おくりがなの 正しいものを えらぶ（2年から）
//   yubi  … 文の 中の ひらがなを、書き順どおりに 自分で 書く（画面は js/ui/kaku.js。えらぶ 形にも なれる）
// 例文は data/kanji/bun-g*.js、形の 似た字は nite.js、読みの 表は yomi-more.js。
import { KANJI_BY_GRADE } from "./units.js";
import { BUN } from "../data/kanji/bun.js";
import { NITE } from "../data/kanji/nite.js";
import { MORE_YOMI, SPECIAL, ALSO_YOMI, STEMS } from "../data/kanji/yomi-more.js";
import { OKURI } from "../data/kanji/okuri.js";
import { SAME_USE, SAME_WORD, OKURI_ALSO } from "../data/kanji/onaji.js";
import { shuffle } from "./quiz-util.js";

const GRADES = [1, 2, 3, 4, 5, 6];
export const INFO = new Map(GRADES.flatMap((g) => KANJI_BY_GRADE[g].map((k) => [k.kanji, k])));
export const isKanji = (c) => /[\u4e00-\u9fff々]/.test(c);
const upTo = (g) => (c) => (INFO.get(c)?.grade ?? 9) <= g;

// ---- 例文 ----
const RE = /^([^[\]]*)\[([^[\]|]+)\|([^[\]|]+)\]([^[\]]*)$/;
export function parseBun(s) {
  const m = RE.exec(s);
  if (!m) throw new Error(`例文の 形が ちがう: ${s}`);
  return { a: m[1], w: m[2], y: m[3], b: m[4] };
}
// {漢字|かんじ} の ふりがなを はずす
export const plainText = (s) => s.replace(/\{([^{}|]+)\|[^{}|]+\}/g, "$1");
export const bunText = (b) => plainText(b.a + b.w + b.b);
const CACHE = new Map();
export function bunOf(kanji) {
  if (!CACHE.has(kanji)) CACHE.set(kanji, (BUN[kanji] ?? "").split("/").filter(Boolean).map(parseBun));
  return CACHE.get(kanji);
}

// ---- 読みを 1字ずつに 分ける ----
const DAKU = { か: "が", き: "ぎ", く: "ぐ", け: "げ", こ: "ご", さ: "ざ", し: "じ", す: "ず", せ: "ぜ", そ: "ぞ", た: "だ", ち: "ぢ", つ: "づ", て: "で", と: "ど", は: "ば", ひ: "び", ふ: "ぶ", へ: "べ", ほ: "ぼ" };
const HAN = { は: "ぱ", ひ: "ぴ", ふ: "ぷ", へ: "ぺ", ほ: "ぽ" };
// 熟語の 中での 音の かわり方（ほん→ぼん・がく→がっ）
function formsOf(r) {
  const out = [r];
  for (const m of [DAKU, HAN]) if (m[r[0]]) out.push(m[r[0]] + r.slice(1));
  for (const x of [...out]) if (/.[くつちき]$/.test(x)) out.push(x.slice(0, -1) + "っ");
  return out;
}
export const yomiOf = (c) => [...new Set([...(INFO.get(c)?.yomi ?? []), ...(MORE_YOMI[c] ?? [])])];

// [{c:"休", y:"きゅう", r:"きゅう"}, …]。y＝ことばの 中での 音、r＝もとの 読み。分けられない ことばは null
export function partsOf(w, y) {
  if (SPECIAL[w]) return null;
  const go = (i, rest) => {
    if (i === w.length) return rest === "" ? [] : null;
    const c = w[i];
    if (!isKanji(c)) {
      const next = rest[0] === c ? go(i + 1, rest.slice(1)) : null;
      return next && [{ c, y: c, r: c, kana: true }, ...next];
    }
    for (const r of yomiOf(c))
      for (const f of formsOf(r)) {
        const next = rest.startsWith(f) ? go(i + 1, rest.slice(f.length)) : null;
        if (next) return [{ c, y: f, r }, ...next];
      }
    return null;
  };
  return go(0, y);
}

// 漢字1字＋おくりがな（楽しい → {k:"楽", tail:"しい", stem:"たの"}）
export function okuriOf(b) {
  const m = /^([\u4e00-\u9fff])([ぁ-ん]+)$/.exec(b.w);
  return m && b.y.endsWith(m[2]) && b.y.length > m[2].length
    ? { k: m[1], tail: m[2], stem: b.y.slice(0, -m[2].length) }
    : null;
}

// 熟語の 中で つかえる 読み。おくりがなが ないと 切れてしまう 読み（急＝いそ・広＝ひろ）を のぞく
const NOUN = new Map();
export function nounYomi(c) {
  if (!NOUN.has(c)) {
    const stems = new Set([OKURI[c]?.split("-")[0], ...(STEMS[c] ?? []), ...bunOf(c).map((b) => okuriOf(b)).filter((o) => o?.k === c).map((o) => o.stem)]);
    const whole = new Set(bunOf(c).filter((b) => b.w === c).map((b) => b.y));
    NOUN.set(c, (INFO.get(c)?.yomi ?? []).filter((r) => !stems.has(r) || whole.has(r)));
  }
  return NOUN.get(c);
}

// ---- まちがいの 選択肢 ----
const rightYomi = (b) => new Set([b.y, ...(ALSO_YOMI[b.w] ?? [])]);

// ことばの なかま … v（歩く）・a（高い）・n（一つ・名まえ・帰り）
const kindOf = (o) =>
  /^[一二三四五六七八九十]$/.test(o.k) ? "num" : /[うくぐすつぬぶむる]$/.test(o.tail) ? "v" : /い$/.test(o.tail) ? "a" : "n";
// 学年までの、おくりがなの ある ことば
const TAILS = new Map();
function okuriWords(grade) {
  if (!TAILS.has(grade)) {
    const seen = new Map();
    for (const g of GRADES.filter((x) => x <= grade))
      for (const { kanji } of KANJI_BY_GRADE[g])
        for (const b of bunOf(kanji)) {
          const o = okuriOf(b);
          if (o) seen.set(b.w, { ...o, w: b.w, y: b.y, g, kind: kindOf(o) });
        }
    TAILS.set(grade, [...seen.values()]);
  }
  return TAILS.get(grade);
}

// のばす音・小さい字の まちがい（がっこう → がこう・がっこ）
export function soundSlips(y) {
  const out = [];
  const put = (i, n, s) => out.push(y.slice(0, i) + s + y.slice(i + n));
  for (let i = 0; i < y.length; i++) {
    const c = y[i];
    const p = y[i - 1] ?? "";
    if (c === "う" && /[おこそとのほもよろごぞどぼぽょゅ]/.test(p)) put(i, 1, "");
    if (c === "い" && /[けせてへめれげぜでべ]/.test(p)) put(i, 1, "");
    if (c === "っ") put(i, 1, ""), put(i, 1, "つ");
    if (/[ょゅ]/.test(c) && i < y.length - 1 && !/[うっん]/.test(y[i + 1])) put(i, 1, c + "う");
    if (/[ゃゅょ]/.test(c)) put(i, 1, { ゃ: "や", ゅ: "ゆ", ょ: "よ" }[c]);
    if (c === "お" && p === "お") put(i, 1, "う");
  }
  return [...new Set(out)].filter((s) => s !== y && s.length > 1);
}

// 音読みらしい 形（みじかく、う・い・く・き・つ・ち・ん で おわる）
const onLike = (r) => /^[か-ん](ゃ|ゅ|ょ)?[ういくきつちん]?$|^[あいうえお][ういくきつちん]?$/.test(r);

const isKen = (w) => /^(..県|...県|京都府|大阪府)$/.test(w);
function readDummies(info, b, rng) {
  const right = rightYomi(b);
  const { grade } = info;
  const out = [];
  const add = (list, n) => {
    const pool = [...new Set(list)].filter((x) => x && !right.has(x) && !out.includes(x));
    out.push(...shuffle(rng, pool).slice(0, Math.max(0, Math.min(n, 3 - out.length))));
  };
  const chars = [...b.w].filter(isKanji);
  const o = okuriOf(b);

  if (o) {
    // おくりがなの 同じ ことば（たのしい … くるしい・かなしい）。その学年 → 下の学年 の順
    const words = okuriWords(grade).filter((x) => x.w !== b.w);
    const same = words.filter((x) => x.tail === o.tail);
    add(same.filter((x) => x.g === grade).map((x) => x.y), 3);
    add(same.map((x) => x.y), 3);
    // その字の べつの 読み＋おくりがな
    add(yomiOf(o.k).filter((r) => !onLike(r)).map((r) => r + o.tail), 1);
    const last = o.tail.at(-1);
    const kind = kindOf(o);
    const kin = words.filter((x) => x.kind === kind);
    add(kin.filter((x) => x.tail.at(-1) === last && Math.abs(x.y.length - b.y.length) <= 1).map((x) => x.y), 3);
    add(kin.map((x) => x.y), 3);
    add(words.filter((x) => x.kind !== "num").map((x) => x.y), 3);
    return out;
  }

  if (chars.length === 1) {
    // その字の べつの 読み（1つまで）と、似た字・同じ学年の 字の 読み
    const c = chars[0];
    const [pre, post] = b.w.split(c);
    const mid = b.y.slice(pre.length, b.y.length - post.length);
    const on = onLike(mid);
    const wrap = (r) => pre + r + post;
    const like = (k) => nounYomi(k).filter((r) => onLike(r) === on);
    if (grade > 1 || rng() < 0.5) add(nounYomi(c).map(wrap), 1);
    const near = [...(NITE[c] ?? "")].filter(upTo(grade));
    add(near.slice(0, 5).flatMap((k) => like(k).slice(0, 1)).filter((r) => Math.abs(r.length - mid.length) <= 1).map(wrap), 1);
    const mates = KANJI_BY_GRADE[grade].filter((k) => k.kanji !== c).flatMap((k) => like(k.kanji).slice(0, 1));
    add(mates.filter((r) => r.length === mid.length).map(wrap), 3);
    add(mates.map(wrap), 3);
    return out;
  }

  // 県の 名前は、ほかの 県の 名前と くらべる
  if (isKen(b.w)) {
    const names = KANJI_BY_GRADE[grade].flatMap((k) => bunOf(k.kanji)).filter((x) => isKen(x.w) && x.w !== b.w);
    add(soundSlips(b.y), 1);
    add(names.filter((x) => x.w.length === b.w.length).map((x) => x.y), 3);
    add(names.map((x) => x.y), 3);
    return out;
  }

  // 熟語：1字だけ べつの 読みに した ことば → のばす音 → 形の 似た字の 読み → 2字とも
  const parts = partsOf(b.w, b.y);
  const cell = parts ?? [...b.w].map((c) => ({ c, y: null, r: null, kana: !isKanji(c) }));
  const change = (list) =>
    (parts ?? []).flatMap((p, i) => (p.kana ? [] : list(p).map((r) => parts.map((q, j) => (i === j ? r : q.y)).join(""))));
  const one = change((p) => nounYomi(p.c).filter((r) => r !== p.r));
  const near = change((p) =>
    [...(NITE[p.c] ?? "")].filter(upTo(grade)).slice(0, 5)
      .flatMap((k) => nounYomi(k).filter((r) => onLike(r) === onLike(p.r) && r !== p.r).slice(-1)),
  );
  add(one, 2);
  add(soundSlips(b.y), 1);
  // 音が かわる ことばを、もとの 読みの まま 読む（がくこう・さんほん）
  if (parts?.some((p) => !p.kana && p.y !== p.r && (p.y.endsWith("っ") || /^[ぱぴぷぺぽ]/.test(p.y))))
    add([parts.map((p) => p.r).join("")], 1);
  add(one, 3);
  add(near, 3);
  let all = [""];
  for (const p of cell) {
    const rs = p.kana ? [p.c] : nounYomi(p.c);
    all = all.flatMap((s) => rs.map((r) => s + r)).slice(0, 60);
  }
  add(all, 3);
  add(soundSlips(b.y), 3);
  // まだ 足りなければ、同じ学年の 同じ長さの ことば
  add(
    KANJI_BY_GRADE[grade].flatMap((k) => bunOf(k.kanji)).filter((x) => x.w.length === b.w.length && !okuriOf(x)).map((x) => x.y),
    3,
  );
  return out;
}

// b.w の 中の 字 c を d に かえた ことば
const swap = (b, c, d) => b.w.replace(c, d);
// c を d に かえても 正しい ことばに なるか
const alsoRight = (b, c, d) =>
  SAME_USE.some((s) => s.includes(c) && s.includes(d)) || (SAME_WORD[b.w] ?? []).includes(swap(b, c, d));

// 読みの 同じ字（使い方が 重なる 組は のぞく）
export function sameSound(info, b) {
  const p = partsOf(b.w, b.y)?.find((x) => x.c === info.kanji);
  if (!p) return [];
  return GRADES.filter((g) => g <= info.grade)
    .flatMap((g) => KANJI_BY_GRADE[g])
    .filter((k) => k.kanji !== info.kanji && !b.w.includes(k.kanji) && k.yomi.includes(p.r) && !alsoRight(b, info.kanji, k.kanji))
    .map((k) => k.kanji);
}
export const lookAlike = (info, b) =>
  [...(NITE[info.kanji] ?? "")].filter((c) => !b.w.includes(c) && !alsoRight(b, info.kanji, c) && upTo(info.grade)(c));

function writeDummies(info, b, rng) {
  const near = lookAlike(info, b);
  const sound = shuffle(rng, sameSound(info, b));
  const picks = [];
  const push = (list, n) => list.filter((c) => !picks.includes(c)).slice(0, n).forEach((c) => picks.push(c));
  const o = okuriOf(b);
  if (o) {
    // おくりがなの ある ことば：おなじ おくりがなに なる字（待つ → 持つ・打つ）。似た字が いちばん 先
    const tail = okuriWords(info.grade)
      .filter((x) => x.tail === o.tail && x.k !== info.kanji && !b.w.includes(x.k) && !alsoRight(b, info.kanji, x.k))
      .map((x) => x.k);
    push(near.filter((c) => tail.includes(c)), 1);
    push(shuffle(rng, sound.filter((c) => tail.includes(c))), 1);
    push(shuffle(rng, near.slice(0, 4)), 2 - Math.min(1, picks.length));
    push(shuffle(rng, tail), 1);
  } else {
    // いちばん 似た字を かならず 1つ、読みの 同じ字を 1つか 2つ、のこりは 似た字
    push(shuffle(rng, near.slice(0, 3)), 1);
    push(sound, rng() < 0.5 ? 2 : 1);
  }
  push(shuffle(rng, near.slice(0, 6)), 3);
  push(near, 9);
  return picks.slice(0, 3).map((c) => swap(b, info.kanji, c));
}

// おくりがなの まちがい（歩く → 歩るく、楽しい → 楽い・楽のしい）
export function okuriSlips(b) {
  const o = okuriOf(b);
  if (!o || OKURI_ALSO.includes(b.w)) return [];
  const out = [];
  if (o.stem.length >= 2) out.push(o.k + o.stem.slice(-1) + o.tail);
  if (o.stem.length >= 3) out.push(o.k + o.stem.slice(-2) + o.tail);
  // 1字 へらす。「集まる→集る」の ように 見かける 書き方が ある 形（あ段＋る など）は 出さない
  const loose = /^([かがさざただなはばまやらわあ]る|[ぁ-ん]す)$/.test(o.tail);
  if (o.tail.length >= 2 && !loose) out.push(o.k + o.tail.slice(1));
  return out.filter((x) => !/[ぁ-ん][ゃゅょっ]?$/.test(x.slice(0, 1)) && !/^.[ゃゅょっ]/.test(x));
}

// ---- せつめい ----
const has = (g, kana, kanji, from) => (g >= from ? kanji : kana);
const YOMU = (g) => has(g, "よむ", "読む", 2);
const KAKU = (g) => has(g, "かく", "書く", 2);
const JI = (g) => has(g, "かん字", "漢字", 3);
const KATA = (g) => has(g, "つかいかた", "つかい方", 2);
const yomiList = (c) => (INFO.get(c)?.yomi ?? []).join("・");

// 「歩かない・歩きます・歩く」。1字の おくりがなで、読みが 2字より 長い ことばは ぜんぶ 五段
const GODAN = { く: "かき", ぐ: "がぎ", す: "さし", つ: "たち", ぬ: "なに", ぶ: "ばび", む: "まみ", る: "らり", う: "わい" };
function okuriRule(o, g) {
  const oku = has(g, "おくる", "送る", 3);
  const tokoro = has(g, "かわる ところ", "変わる ところ", 4);
  if (o.tail.endsWith("しい")) return `「しい」で おわる ことばは、「し」から ${oku}。`;
  if (o.tail === "い") return `${o.k}くない・${o.k}かった・${o.k}い。${tokoro}から ${oku}。`;
  const u = GODAN[o.tail];
  if (u && o.stem.length >= 2) return `${o.k}${u[0]}ない・${o.k}${u[1]}ます・${o.k}${o.tail}。${tokoro}から ${oku}。`;
  if (/^[えけせてねへめれげぜでべいきしちにひみりぎじび]る$/.test(o.tail)) return `${o.k}${o.tail[0]}ない・${o.k}${o.tail[0]}ます・${o.k}${o.tail}。「${o.tail[0]}」から ${oku}。`;
  return `おくりがなは 「${o.tail}」。このまま おぼえよう。`;
}

function makeSteps(info, b, form, g) {
  const other = bunOf(info.kanji).filter((x) => x.w !== b.w && x.y !== b.y);
  const steps = [];
  if (form === "read") {
    const parts = partsOf(b.w, b.y);
    const split = parts && parts.filter((p) => !p.kana).length > 1;
    steps.push({ text: `「${b.w}」は 「${b.y}」と ${YOMU(g)}。`, parts: split ? parts.map((p) => [p.c, p.kana ? "" : p.y]) : null });
  } else if (form === "write") {
    steps.push({ text: `「${b.y}」は 「${b.w}」と ${KAKU(g)}。` });
  } else {
    const o = okuriOf(b);
    steps.push({ text: `「${b.y}」は 「${b.w}」と ${KAKU(g)}。`, parts: [[o.k, o.stem], [o.tail, ""]] });
    steps.push({ text: okuriRule(o, g) });
  }
  if (other.length) steps.push({ text: `「${info.kanji}」の ほかの ${KATA(g)}。`, bun: other });
  return steps.map((s) => ({ ...s, kanji: true }));
}

// 学年までの 例文に 出てくる ことば（書き方 → その 例文）
const REAL = new Map();
function realWords(grade) {
  if (!REAL.has(grade)) {
    const m = new Map();
    for (const g of GRADES.filter((x) => x <= grade))
      for (const { kanji } of KANJI_BY_GRADE[g]) for (const x of bunOf(kanji)) if (!m.has(x.w)) m.set(x.w, x);
    REAL.set(grade, m);
  }
  return REAL.get(grade);
}

// 読みを まちがえた わけ
function whyRead(info, b, c, g) {
  const mo = `とも ${YOMU(g)}。でも`;
  if (okuriOf(b)) {
    const w = okuriWords(info.grade).find((x) => x.y === c && x.w !== b.w);
    return w ? `「${c}」は 「${w.w}」と ${KAKU(g)}。` : null;
  }
  const parts = partsOf(b.w, b.y);
  if (!parts) return null;
  const put = (i, r) => parts.map((q, j) => (i === j ? r : q.y)).join("");
  const kan = parts.map((p, i) => [p, i]).filter(([p]) => !p.kana);
  for (const [p, i] of kan)
    for (const r of INFO.get(p.c)?.yomi ?? [])
      if (r !== p.y && put(i, r) === c)
        return r === p.r
          ? `「${b.w}」では、音が かわって 「${b.y}」に なる。`
          : `「${p.c}」は 「${r}」${mo} ${kan.length > 1 ? `「${b.w}」では` : "この 文では"} 「${p.y}」。`;
  if (parts.map((p) => p.r).join("") === c) return `「${b.w}」では、音が かわって 「${b.y}」に なる。`;
  if (soundSlips(b.y).includes(c)) return "のばす 音や 小さい 字に 気を つけよう。";
  for (const [p, i] of kan)
    for (const k of (NITE[p.c] ?? "") + KANJI_BY_GRADE[info.grade].map((x) => x.kanji).join(""))
      if (k !== p.c && nounYomi(k).some((r) => put(i, r) === c)) {
        const r = nounYomi(k).find((x) => put(i, x) === c);
        return `「${r}」と ${YOMU(g)}のは 「${k}」。`;
      }
  return null;
}

// えらんだ まちがいに 合わせた、ひとこと（choice → せつめいの 1つ）
function makeWhy(info, b, form, choices, answer, g) {
  const why = {};
  const mine = partsOf(b.w, b.y)?.find((p) => p.c === info.kanji)?.r;
  for (const c of choices) {
    if (c === answer) continue;
    if (form === "write" || (form === "okuri" && !c.includes(info.kanji))) {
      const d = [...c].find((x) => isKanji(x) && !b.w.includes(x));
      const e = INFO.get(d);
      if (!e) continue;
      const same = mine && e.yomi.includes(mine);
      const pair = [info, e].map((k) => ({ k: k.kanji, y: yomiList(k.kanji), m: k.meaning }));
      // えらんだ ものが ほんとうに ある ことばなら、その 読みや つかい方を 見せる
      const real = realWords(info.grade).get(c);
      if (real && real.y === b.y)
        why[c] = { text: `「${c}」も 「${b.y}」と ${YOMU(g)}。でも ${KATA(g)}が ちがう。`, bun: [real], pair };
      else if (real && c.length > 1) why[c] = { text: `「${c}」は 「${real.y}」と ${YOMU(g)}。`, pair };
      else
        why[c] = {
          text: same ? `「${d}」も 「${mine}」と ${YOMU(g)}。でも いみが ちがう。` : `えらんだ ${JI(g)}は 「${d}」。${has(g, "かたち", "形", 2)}を くらべて みよう。`,
          pair,
        };
    } else if (form === "read") {
      const text = whyRead(info, b, c, g);
      if (text) why[c] = { text };
    }
  }
  return why;
}

// ---- 1問 ----
const ASK = {
  read: { 1: "せんの ところは なんと よむ?", 2: "線の ところは 何と 読む?", 4: "線の ところは 何と 読む?" },
  write: { 1: "わくの ことばを かん字に すると?", 2: "わくの ことばを かん字に すると?", 4: "わくの ことばを 漢字に すると?" },
  okuri: { 1: "おくりがなが 正しいのは どれ?", 2: "おくりがなが 正しいのは どれ?", 4: "送りがなが 正しいのは どれ?" },
  yubi: { 1: "わくの ことばを かん字で かこう", 2: "わくの ことばを かん字で 書こう", 4: "わくの ことばを 漢字で 書こう" },
};
const askText = (form, g) => ASK[form][g >= 4 ? 4 : g >= 2 ? 2 : 1];

// kind: "read" | "write" | "yubi"。write は、おくりがなの ことばなら okuri の 形に なることが ある（okuri: false で 止める）
//   yubi は、えらぶ問題（write）に 書く しるしを つけたもの。text＝書く ときの 文、pickText＝えらぶ ときの 文
export function makeKanjiQuestion(kanji, kind, rng = Math.random, { okuri = true } = {}) {
  const info = INFO.get(kanji);
  if (!info) throw new Error(`unknown kanji: ${kanji}`);
  if (kind === "yubi") {
    const q = makeKanjiQuestion(kanji, "write", rng, { okuri: false });
    const g = info.grade;
    const kaku = `「${kanji}」は ${info.strokes}${has(g, "かく", "画", 2)}`;
    const how = { text: info.strokes > 1 ? `${kaku}。この じゅんに ${KAKU(g)}。` : `${kaku}で ${KAKU(g)}。`, kaki: kanji, kanji: true };
    return { ...q, yubi: true, text: askText("yubi", g), pickText: q.text, steps: [how, ...q.steps.slice(1)] };
  }
  if (kind !== "read" && kind !== "write") throw new Error(`unknown kind: ${kind}`);
  const list = bunOf(kanji);
  if (!list.length) throw new Error(`例文が 無い: ${kanji}`);
  const b = list[Math.floor(rng() * list.length)];
  const g = info.grade;
  const slips = kind === "write" && okuri && g >= 2 ? okuriSlips(b) : [];
  const form = slips.length >= 2 && rng() < 0.6 ? "okuri" : kind;
  const answer = form === "read" ? b.y : b.w;
  let dummies;
  if (form === "read") dummies = readDummies(info, b, rng);
  else if (form === "write") dummies = writeDummies(info, b, rng);
  else dummies = [...slips, ...writeDummies(info, b, rng)].slice(0, 3);
  const choices = shuffle(rng, [answer, ...dummies]);
  return {
    kind: "choice",
    form,
    target: kanji,
    text: askText(form, g),
    bun: { a: b.a, w: b.w, y: b.y, b: b.b },
    choices,
    answer,
    line: form === "read" ? `${b.w} ＝ ${b.y}` : `${b.y} ＝ ${b.w}`,
    steps: makeSteps(info, b, form, g),
    why: Object.fromEntries(Object.entries(makeWhy(info, b, form, choices, answer, g)).map(([c, s]) => [c, { ...s, kanji: true }])),
  };
}

// 1回分の きき方。10問なら 読む4・えらぶ3・自分で 書く3、5問なら 読む2・のこりを 分ける。
// yubi: false … はじめのチェック（短い時間で たしかめるので、書く問題は 出さない）
export function kanjiKinds(count, rng = Math.random, { yubi = true } = {}) {
  const read = yubi ? Math.round(count * 0.4) : Math.floor(count / 2 + rng());
  const rest = count - read;
  const hand = yubi ? Math.floor(rest / 2 + rng()) : 0;
  return shuffle(rng, Array.from({ length: count }, (_, i) => (i < read ? "read" : i < read + hand ? "yubi" : "write")));
}

// 単元の 1回分。字を ぜんぶ 1回ずつ 使う
export function kanjiPlan(kanjis, count, rng = Math.random, options) {
  const order = [];
  while (order.length < count) order.push(...shuffle(rng, kanjis));
  const kinds = kanjiKinds(count, rng, options);
  return order.slice(0, count).map((kanji, i) => ({ kanji, kind: kinds[i] }));
}
