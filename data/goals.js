// 目標の高さ（同じ学年の何人に1人か）と職業の表。
// 数字は 2026-12-03 に下の出典の原本PDFを開いて照合したものだけを載せる。
// 確かめられなかった種類（国公立大・旧帝大など）は載せていない。README の「未確認」を参照。

// 18歳人口 2025年推計（出生低位・死亡低位）
export const COHORT = {
  value: 1100314,
  source: {
    title: "文部科学省 進学率・進学者数推計結果（18歳人口）",
    year: "2025年推計",
    url: "https://www.mext.go.jp/content/20241112-mxt_koutou02-000038707_3.pdf",
  },
};

const MED_SOURCE = {
  title: "文部科学省 医学部を置く大学一覧（入学定員）",
  year: "令和7年度",
  url: "https://www.mext.go.jp/content/20251201-mxt_igaku-100001063_01.pdf",
};

// oneIn = 同じ学年の何人に1人か
export const UNI_CATEGORIES = [
  {
    id: "univ",
    name: "大学に進む",
    kana: "だいがくに すすむ",
    // 大学（学部）進学率 58.6%
    oneIn: 1 / 0.586,
    basis: "大学（学部）進学率 58.6%（過年度卒を含む）",
    source: {
      title: "文部科学省 学校基本調査（確定値）",
      year: "令和7年度",
      url: "https://www.mext.go.jp/content/20251226-mxt_chousa01-000044291_01.pdf",
    },
  },
  {
    id: "med",
    name: "医学部",
    kana: "いがくぶ",
    // 国公私立の入学定員の合計 9,393人（81大学）
    oneIn: COHORT.value / 9393,
    basis: "医学部の入学定員 9,393人 ÷ 18歳人口 1,100,314人",
    source: MED_SOURCE,
  },
  {
    id: "med-public",
    name: "国公立大の医学部",
    kana: "こっこうりつだいの いがくぶ",
    // 国立 4,839人（42大学）＋ 公立 843人（8大学）
    oneIn: COHORT.value / (4839 + 843),
    basis: "国立4,839人＋公立843人 ÷ 18歳人口 1,100,314人",
    source: MED_SOURCE,
  },
];

// 職業の案内。公的なページで確かめたものだけを載せる（第1段は医師のみ）。
// これ以外の職業は、親ページで名前を自由に入力する。
export const JOBS = [
  {
    id: "doctor",
    name: "医師",
    // こどもの画面に出す書き方（小3までの漢字）
    kid: "お医者さん",
    kana: "おいしゃさん",
    license: "大学の医学部（6年）を卒業し、医師国家試験に合格して免許を受ける",
    needs: "med",
    source: {
      title: "厚生労働省 医師国家試験の施行について",
      url: "https://www.mhlw.go.jp/kouseiroudoushou/shikaku_shiken/ishi/index.html",
    },
  },
];

export function uniCategoryById(id) {
  return UNI_CATEGORIES.find((c) => c.id === id);
}

export function jobById(id) {
  return JOBS.find((j) => j.id === id);
}
