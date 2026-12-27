// 漢字の 例文（学年ごとの ファイルを まとめる）
import { BUN_G1 } from "./bun-g1.js";
import { BUN_G2 } from "./bun-g2.js";
import { BUN_G3 } from "./bun-g3.js";
import { BUN_G4 } from "./bun-g4.js";
import { BUN_G5 } from "./bun-g5.js";
import { BUN_G6 } from "./bun-g6.js";

export const BUN = { ...BUN_G1, ...BUN_G2, ...BUN_G3, ...BUN_G4, ...BUN_G5, ...BUN_G6 };
