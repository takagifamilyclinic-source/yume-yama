// テスト用の小さな道具
import { existsSync, readFileSync } from "node:fs";
export function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function fakeStorage(initial = {}) {
  const m = new Map(Object.entries(initial));
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => void m.set(k, String(v)),
    removeItem: (k) => void m.delete(k),
    _map: m,
  };
}

// 公開しては いけない 言葉（住んでいる所・名前）。一覧そのものも 公開しないので、手元だけの ファイルに 置く
export const himitsuWords = existsSync(new URL("./himitsu.local.json", import.meta.url))
  ? JSON.parse(readFileSync(new URL("./himitsu.local.json", import.meta.url), "utf8"))
  : null;
