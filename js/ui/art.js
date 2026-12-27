// 絵（すべて SVG をその場で組み立てる。画像ファイルは使わない）。
//   medal()      … バッジのメダル（色だけでなく形でも区別する）
//   navIcon()    … 下のナビの絵
//   heroSvg()    … 主人公（どうぶつの たんけん家）と衣装
//   mountainScene() … ゆめのやまの けしき
//   hillsBackdrop() … ホームの うしろの けしき
import { s } from "./dom.js";
import { costumeLevel } from "../level.js";

let uid = 0;
const nextId = (name) => `yy-${name}-${++uid}`;

// ---------------------------------------------------------------- メダル
const MEDAL = {
  bronze: {
    rim: "#8a4b1c",
    face: "#cd8346",
    light: "#e9b184",
    ribbon: "#3b6fb5",
  },
  silver: {
    rim: "#5d6b78",
    face: "#b9c4ce",
    light: "#eef2f5",
    ribbon: "#3b6fb5",
  },
  gold: {
    rim: "#a87400",
    face: "#f2c230",
    light: "#ffe98a",
    ribbon: "#c0392b",
  },
  mastered: {
    rim: "#1e5c3c",
    face: "#3f9a68",
    light: "#9fd9b8",
    ribbon: "#f2c230",
  },
};

const star = (cx, cy, r, fill) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 === 0 ? r : r * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(
      `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`,
    );
  }
  return s("polygon", { points: pts.join(" "), fill });
};

export function medal(badge, size = 40) {
  const svg = s("svg", {
    viewBox: "0 0 64 76",
    width: size,
    height: (size * 76) / 64,
    class: `medal medal-${badge}`,
    "aria-hidden": "true",
  });
  const m = MEDAL[badge];
  if (m) {
    svg.append(
      // リボン
      s("path", { d: "M14 2 L30 2 L36 26 L22 30 Z", fill: m.ribbon }),
      s("path", {
        d: "M50 2 L34 2 L28 26 L42 30 Z",
        fill: m.ribbon,
        opacity: 0.8,
      }),
      s("path", {
        d: "M22 2 L26 2 L32 27 L28 28 Z",
        fill: "#ffffff",
        opacity: 0.55,
      }),
      // メダル
      s("circle", { cx: 32, cy: 48, r: 25, fill: m.rim }),
      s("circle", { cx: 32, cy: 48, r: 21, fill: m.face }),
      s("path", {
        d: "M15 43 A18 18 0 0 1 43 32",
        fill: "none",
        stroke: m.light,
        "stroke-width": 4,
        "stroke-linecap": "round",
        opacity: 0.9,
      }),
    );
    if (badge === "bronze")
      svg.append(s("path", { d: "M19 58 L32 37 L45 58 Z", fill: m.rim }));
    else if (badge === "silver")
      svg.append(
        s("path", { d: "M18 59 L29 42 L35 50 L39 45 L46 59 Z", fill: m.rim }),
        s("path", {
          d: "M29 42 L29 33 L37 36 L29 39",
          fill: "#c0392b",
          stroke: m.rim,
          "stroke-width": 1.5,
        }),
      );
    else if (badge === "gold")
      svg.append(star(32, 48, 15, "#fff7d1"), star(32, 48, 10, m.rim));
    else
      svg.append(
        s("path", {
          d: "M21 49 L29 57 L44 40",
          fill: "none",
          stroke: "#ffffff",
          "stroke-width": 6,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        }),
      );
    return svg;
  }
  if (badge === "weak") {
    svg.append(
      s("path", {
        d: "M32 14 L58 62 L6 62 Z",
        fill: "#fbe3e0",
        stroke: "#a8281c",
        "stroke-width": 5,
        "stroke-linejoin": "round",
      }),
      s("rect", { x: 29, y: 30, width: 6, height: 17, rx: 3, fill: "#a8281c" }),
      s("circle", { cx: 32, cy: 54, r: 3.6, fill: "#a8281c" }),
    );
    return svg;
  }
  if (badge === "tried") {
    // あしあと（やってみた しるし）
    svg.append(
      s("circle", {
        cx: 32,
        cy: 44,
        r: 23,
        fill: "#eef3f0",
        stroke: "#7d8f88",
        "stroke-width": 4,
      }),
      s("ellipse", {
        cx: 26,
        cy: 47,
        rx: 5,
        ry: 8,
        fill: "#7d8f88",
        transform: "rotate(-12 26 47)",
      }),
      s("ellipse", {
        cx: 39,
        cy: 40,
        rx: 5,
        ry: 8,
        fill: "#7d8f88",
        transform: "rotate(12 39 40)",
      }),
    );
    return svg;
  }
  // まだ（none）・じゅんびちゅう（soon）
  svg.append(
    s("circle", {
      cx: 32,
      cy: 44,
      r: 22,
      fill: badge === "soon" ? "#e7ecea" : "#ffffff",
      stroke: "#a9b8b1",
      "stroke-width": 3,
      "stroke-dasharray": "6 6",
    }),
  );
  if (badge === "soon")
    for (const cx of [22, 32, 42])
      svg.append(s("circle", { cx, cy: 44, r: 3, fill: "#7d8f88" }));
  return svg;
}

// ---------------------------------------------------------------- ナビの絵
export function navIcon(name) {
  const svg = s("svg", {
    viewBox: "0 0 32 32",
    width: 30,
    height: 30,
    "aria-hidden": "true",
  });
  const c = "currentColor";
  if (name === "home")
    svg.append(
      s("path", {
        d: "M4 16 L16 5 L28 16 L25 16 L25 27 L7 27 L7 16 Z",
        fill: c,
      }),
      s("rect", {
        x: 13,
        y: 18,
        width: 6,
        height: 9,
        fill: "#ffffff",
        opacity: 0.85,
      }),
    );
  else if (name === "pick")
    // 折りたたみの 地図と 道
    svg.append(
      s("path", { d: "M3 8 L11 4 L21 8 L29 4 L29 24 L21 28 L11 24 L3 28 Z", fill: c }),
      s("path", {
        d: "M7 21 Q11 14 15 18 T25 11",
        fill: "none",
        stroke: "#ffffff",
        "stroke-width": 2.6,
        "stroke-linecap": "round",
        "stroke-dasharray": "0.5 4.4",
      }),
      s("path", { d: "M25 11 L25 5.5 L28 7 L25 8.5", fill: "#ffffff" }),
    );
  else if (name === "zukan")
    svg.append(
      s("path", {
        d: "M10 3 L15 3 L18 13 L13 14 Z M22 3 L17 3 L14 13 L19 14 Z",
        fill: c,
        opacity: 0.7,
      }),
      s("circle", { cx: 16, cy: 20, r: 9, fill: c }),
      star(16, 20, 5.5, "#ffffff"),
    );
  else if (name === "yama")
    svg.append(
      s("path", { d: "M2 27 L13 8 L19 18 L22 14 L30 27 Z", fill: c }),
      s("path", { d: "M13 8 L13 2 L19 4 L13 6", fill: c }),
    );
  else
    svg.append(
      s("path", {
        d: "M11 5 L5 9 L3 15 L8 16 L9 13 L9 27 L23 27 L23 13 L24 16 L29 15 L27 9 L21 5 Q16 9 11 5 Z",
        fill: c,
      }),
    );
  return svg;
}

// ---------------------------------------------------------------- 主人公
const ANIMAL = {
  // きつね
  p1: {
    kind: "fox",
    fur: "#f08a3c",
    dark: "#c4611d",
    pale: "#fff4e3",
    vest: "#2f6b55",
  },
  // くま
  p2: {
    kind: "bear",
    fur: "#b98556",
    dark: "#855430",
    pale: "#f5dfc4",
    vest: "#3b6fb5",
  },
};

// 衣装（レベル5ごと）。番号が上がるほど、ぼうけんの そうびが ふえる。
const COSTUMES = [
  {},
  { scarf: "#d8432f" },
  { hat: "explorer" },
  { hat: "explorer", scarf: "#d8432f" },
  { cape: "#3b6fb5" },
  { cape: "#3b6fb5", goggles: true },
  { hat: "helmet" },
  { hat: "helmet", star: true, scarf: "#f2c230" },
  { hat: "explorer", cape: "#6b4fa8", star: true },
  { goggles: true, scarf: "#f2c230", cape: "#2f6b55" },
  { hat: "crown" },
  { hat: "crown", cape: "#c0392b" },
  { hat: "crown", cape: "#c0392b", star: true, staff: true },
];

export function costumeParts(costume) {
  if (!costume) return COSTUMES[0];
  const n = Math.round(costumeLevel(costume) / 5);
  return COSTUMES[Math.min(COSTUMES.length - 1, Math.max(0, n))];
}

export function heroSvg(profileId, costume, size = 120) {
  const a = ANIMAL[profileId] ?? {
    ...ANIMAL.p2,
    kind: "bear",
    fur: "#8f9aa8",
    dark: "#5e6875",
    vest: "#c85a12",
  };
  const c = costumeParts(costume);
  const ink = "#2a2320";
  const svg = s("svg", {
    viewBox: "0 0 120 150",
    width: size,
    height: size * 1.25,
    class: "hero-svg",
    role: "img",
    "aria-label": "しゅじんこう",
  });
  const add = (...kids) => svg.append(...kids.filter(Boolean));

  // かげ
  add(
    s("ellipse", {
      cx: 60,
      cy: 142,
      rx: 34,
      ry: 6,
      fill: "#000000",
      opacity: 0.12,
    }),
  );
  // マント（からだの うしろ）
  if (c.cape)
    add(
      s("path", {
        d: "M38 74 Q20 110 26 136 Q60 126 94 136 Q100 110 82 74 Z",
        fill: c.cape,
      }),
      s("path", {
        d: "M38 74 Q20 110 26 136 Q34 132 42 130 Q36 104 46 78 Z",
        fill: "#000000",
        opacity: 0.15,
      }),
    );
  // しっぽ
  if (a.kind === "fox")
    add(
      s("path", {
        d: "M40 112 Q8 112 12 82 Q14 70 24 72 Q22 92 44 98 Z",
        fill: a.fur,
      }),
      s("path", {
        d: "M12 82 Q14 70 24 72 Q23 80 26 86 Q18 88 12 82 Z",
        fill: a.pale,
      }),
    );
  else add(s("circle", { cx: 36, cy: 112, r: 8, fill: a.dark }));
  // リュック
  add(
    s("rect", { x: 30, y: 76, width: 18, height: 32, rx: 8, fill: "#7a5a3a" }),
  );
  // あし と くつ
  add(
    s("rect", { x: 44, y: 112, width: 14, height: 22, rx: 6, fill: a.fur }),
    s("rect", { x: 63, y: 112, width: 14, height: 22, rx: 6, fill: a.fur }),
    s("path", {
      d: "M40 132 Q40 126 50 126 L58 126 L60 140 L40 140 Z",
      fill: "#4a3423",
    }),
    s("path", {
      d: "M61 126 L71 126 Q81 126 81 132 L81 140 L61 140 Z",
      fill: "#4a3423",
    }),
  );
  // からだ と ベスト
  add(
    s("rect", { x: 38, y: 70, width: 45, height: 50, rx: 19, fill: a.fur }),
    s("path", { d: "M52 72 Q60 80 69 72 L72 118 L49 118 Z", fill: a.pale }),
    s("path", {
      d: "M38 90 Q38 71 52 71 L55 118 L44 118 Q38 114 38 104 Z",
      fill: a.vest,
    }),
    s("path", {
      d: "M83 90 Q83 71 69 71 L66 118 L77 118 Q83 114 83 104 Z",
      fill: a.vest,
    }),
    s("circle", { cx: 60.5, cy: 96, r: 2.2, fill: a.vest }),
    s("circle", { cx: 60.5, cy: 106, r: 2.2, fill: a.vest }),
  );
  if (c.star) add(star(74, 86, 6.5, "#f2c230"));
  // うで
  add(
    s("rect", {
      x: 28,
      y: 78,
      width: 13,
      height: 30,
      rx: 6.5,
      fill: a.fur,
      transform: "rotate(14 34 80)",
    }),
    s("rect", {
      x: 80,
      y: 78,
      width: 13,
      height: 30,
      rx: 6.5,
      fill: a.fur,
      transform: "rotate(-24 86 80)",
    }),
  );
  // つえ（星の つえ／ふつうの つえ）
  add(
    s("rect", {
      x: 96,
      y: c.staff ? 44 : 62,
      width: 4.5,
      height: c.staff ? 96 : 78,
      rx: 2,
      fill: "#8a6238",
    }),
  );
  if (c.staff) add(star(98, 40, 11, "#f2c230"), star(98, 40, 5, "#fff7d1"));
  // マフラー
  if (c.scarf)
    add(
      s("rect", { x: 40, y: 64, width: 41, height: 12, rx: 6, fill: c.scarf }),
      s("path", { d: "M70 72 L82 74 L80 96 L70 92 Z", fill: c.scarf }),
      s("path", {
        d: "M72 84 L81 86",
        stroke: "#ffffff",
        "stroke-width": 2,
        opacity: 0.6,
      }),
    );
  // みみ
  if (a.kind === "fox")
    add(
      s("path", { d: "M34 30 L30 2 L54 18 Z", fill: a.fur }),
      s("path", { d: "M86 30 L90 2 L66 18 Z", fill: a.fur }),
      s("path", { d: "M36 24 L34 9 L47 18 Z", fill: ink, opacity: 0.75 }),
      s("path", { d: "M84 24 L86 9 L73 18 Z", fill: ink, opacity: 0.75 }),
    );
  else
    add(
      s("circle", { cx: 37, cy: 18, r: 11, fill: a.fur }),
      s("circle", { cx: 83, cy: 18, r: 11, fill: a.fur }),
      s("circle", { cx: 37, cy: 18, r: 5.5, fill: a.pale }),
      s("circle", { cx: 83, cy: 18, r: 5.5, fill: a.pale }),
    );
  // かお
  add(s("ellipse", { cx: 60, cy: 42, rx: 30, ry: 27, fill: a.fur }));
  if (a.kind === "fox")
    add(
      s("path", {
        d: "M31 44 Q44 46 60 56 Q76 46 89 44 Q86 66 60 69 Q34 66 31 44 Z",
        fill: a.pale,
      }),
    );
  else add(s("ellipse", { cx: 60, cy: 53, rx: 15, ry: 12, fill: a.pale }));
  add(
    s("ellipse", { cx: 48, cy: 40, rx: 4.6, ry: 5.6, fill: ink }),
    s("ellipse", { cx: 72, cy: 40, rx: 4.6, ry: 5.6, fill: ink }),
    s("circle", { cx: 49.6, cy: 37.6, r: 1.8, fill: "#ffffff" }),
    s("circle", { cx: 73.6, cy: 37.6, r: 1.8, fill: "#ffffff" }),
    s("ellipse", { cx: 60, cy: 50, rx: 4.4, ry: 3.2, fill: ink }),
    s("path", {
      d: "M53 56 Q60 62 67 56",
      fill: "none",
      stroke: ink,
      "stroke-width": 2.4,
      "stroke-linecap": "round",
    }),
    s("ellipse", {
      cx: 39,
      cy: 51,
      rx: 5,
      ry: 3.2,
      fill: "#f2a09a",
      opacity: 0.75,
    }),
    s("ellipse", {
      cx: 81,
      cy: 51,
      rx: 5,
      ry: 3.2,
      fill: "#f2a09a",
      opacity: 0.75,
    }),
  );
  // ゴーグル
  if (c.goggles)
    add(
      s("rect", {
        x: 31,
        y: 22,
        width: 58,
        height: 5,
        rx: 2.5,
        fill: "#3a3a3a",
      }),
      s("circle", {
        cx: 48,
        cy: 24,
        r: 8,
        fill: "#9fd3ea",
        stroke: "#3a3a3a",
        "stroke-width": 3,
      }),
      s("circle", {
        cx: 72,
        cy: 24,
        r: 8,
        fill: "#9fd3ea",
        stroke: "#3a3a3a",
        "stroke-width": 3,
      }),
    );
  // ぼうし
  if (c.hat === "explorer")
    add(
      s("path", { d: "M36 24 Q60 -8 84 24 Z", fill: "#c9a15c" }),
      s("rect", { x: 24, y: 21, width: 72, height: 8, rx: 4, fill: "#a67c3d" }),
      s("rect", { x: 37, y: 16, width: 46, height: 5, fill: "#7a4f2a" }),
    );
  else if (c.hat === "helmet")
    add(
      s("path", { d: "M32 27 Q32 -2 60 -2 Q88 -2 88 27 Z", fill: "#f2c230" }),
      s("rect", {
        x: 28,
        y: 23,
        width: 64,
        height: 7,
        rx: 3.5,
        fill: "#c99a12",
      }),
      s("circle", {
        cx: 60,
        cy: 12,
        r: 7,
        fill: "#fffbe0",
        stroke: "#7a5a12",
        "stroke-width": 2.5,
      }),
    );
  else if (c.hat === "crown")
    add(
      s("path", {
        d: "M36 26 L32 0 L47 12 L60 -4 L73 12 L88 0 L84 26 Z",
        fill: "#f2c230",
        stroke: "#a87400",
        "stroke-width": 2,
      }),
      s("circle", { cx: 60, cy: 14, r: 4, fill: "#c0392b" }),
      s("circle", { cx: 44, cy: 18, r: 2.8, fill: "#3b6fb5" }),
      s("circle", { cx: 76, cy: 18, r: 2.8, fill: "#3b6fb5" }),
    );
  return svg;
}

// ---------------------------------------------------------------- けしき
const cloud = (x, y, k = 1) =>
  s(
    "g",
    { fill: "#ffffff", opacity: 0.92 },
    s("ellipse", { cx: x, cy: y, rx: 22 * k, ry: 10 * k }),
    s("ellipse", { cx: x - 12 * k, cy: y - 6 * k, rx: 12 * k, ry: 9 * k }),
    s("ellipse", { cx: x + 8 * k, cy: y - 9 * k, rx: 14 * k, ry: 11 * k }),
  );

const tree = (x, y, k = 1) =>
  s(
    "g",
    {},
    s("rect", {
      x: x - 2 * k,
      y: y - 6 * k,
      width: 4 * k,
      height: 8 * k,
      fill: "#6b4a2b",
    }),
    s("path", {
      d: `M${x - 10 * k} ${y - 5 * k} L${x} ${y - 26 * k} L${x + 10 * k} ${y - 5 * k} Z`,
      fill: "#2f6b55",
    }),
    s("path", {
      d: `M${x - 8 * k} ${y - 14 * k} L${x} ${y - 32 * k} L${x + 8 * k} ${y - 14 * k} Z`,
      fill: "#3d8468",
    }),
  );

function sky(svg, w, hgt) {
  const id = nextId("sky");
  svg.append(
    s(
      "defs",
      {},
      s(
        "linearGradient",
        { id, x1: 0, y1: 0, x2: 0, y2: 1 },
        s("stop", { offset: "0", "stop-color": "#8fd0f2" }),
        s("stop", { offset: "1", "stop-color": "#e6f6ff" }),
      ),
    ),
    s("rect", { x: 0, y: 0, width: w, height: hgt, fill: `url(#${id})` }),
  );
}

export function hillsBackdrop() {
  const svg = s("svg", {
    viewBox: "0 0 400 160",
    preserveAspectRatio: "xMidYMax slice",
    class: "backdrop",
    "aria-hidden": "true",
  });
  sky(svg, 400, 160);
  svg.append(
    s("circle", { cx: 344, cy: 34, r: 20, fill: "#ffe27a" }),
    cloud(90, 36, 1),
    cloud(250, 52, 0.7),
    s("path", {
      d: "M0 160 L0 112 L70 62 L120 100 L170 48 L240 112 L290 80 L400 130 L400 160 Z",
      fill: "#a9d3bd",
    }),
    s("path", { d: "M170 48 L188 78 L170 72 L158 80 Z", fill: "#8fb7a3" }),
    s("path", {
      d: "M0 160 L0 130 Q100 96 200 128 Q300 152 400 116 L400 160 Z",
      fill: "#6fb08c",
    }),
    tree(330, 138, 0.8),
    tree(352, 146, 1),
    tree(30, 142, 0.9),
  );
  return svg;
}

// 山の かたち（左の ふもと → てっぺん → 右の ふもと）
const W = 360;
const H = 320;
const BASE = 282;
const TOP = 46;
const OUTLINE = [
  [18, BASE],
  [78, 214],
  [112, 160],
  [150, 104],
  [180, TOP],
  [212, 100],
  [246, 152],
  [290, 216],
  [342, BASE],
];
export const yOf = (height) => BASE - height * (BASE - TOP);

function edgeX(y, side) {
  const pts = side === "left" ? OUTLINE.slice(0, 5) : OUTLINE.slice(4);
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const lo = Math.min(y1, y2);
    const hi = Math.max(y1, y2);
    if (y >= lo && y <= hi) return x1 + ((x2 - x1) * (y - y1)) / (y2 - y1 || 1);
  }
  return side === "left" ? pts[0][0] : pts.at(-1)[0];
}

// view: js/yama.js の yamaView()。labels: {tick10, tick100, aria}
export function mountainScene(view, labels, hero) {
  const svg = s("svg", {
    viewBox: `0 0 ${W} ${H}`,
    class: "yama-svg",
    role: "img",
    "aria-label": labels.aria,
  });
  sky(svg, W, H);
  const outline = "M" + OUTLINE.map((p) => p.join(" ")).join(" L") + " Z";
  const clipId = nextId("mt");
  svg.append(
    s("defs", {}, s("clipPath", { id: clipId }, s("path", { d: outline }))),
    s("circle", { cx: 306, cy: 44, r: 22, fill: "#ffe27a" }),
    cloud(70, 58, 1.1),
    cloud(268, 96, 0.7),
    // とおくの 山
    s("path", {
      d: `M0 ${BASE} L0 210 L52 150 L96 204 L128 176 L170 ${BASE} Z`,
      fill: "#b9dccb",
    }),
    s("path", {
      d: `M210 ${BASE} L262 178 L300 222 L330 190 L360 232 L360 ${BASE} Z`,
      fill: "#b9dccb",
    }),
    // 山
    s("path", { d: outline, fill: "#6fae8d" }),
    // 右がわの かげ
    s("path", {
      d: `M180 ${TOP} L212 100 L246 152 L290 216 L342 ${BASE} L196 ${BASE} L206 214 L186 150 L192 100 Z`,
      fill: "#4f8f70",
    }),
    // 上のほうは 岩（雪は かかない）
    s("rect", {
      x: 0,
      y: 0,
      width: W,
      height: yOf(0.8),
      fill: "#8a8f86",
      opacity: 0.85,
      "clip-path": `url(#${clipId})`,
    }),
    s("path", {
      d: `M150 104 L168 96 L176 110 L190 98 L212 100 L180 ${TOP} Z`,
      fill: "#a3a79e",
      "clip-path": `url(#${clipId})`,
    }),
    // 道
    s("path", {
      d: `M96 ${BASE} C150 272 214 264 200 242 S118 228 138 206 S230 190 214 168 S146 150 160 130 S204 112 192 92 S172 72 180 ${TOP + 8}`,
      "clip-path": `url(#${clipId})`,
      fill: "none",
      stroke: "#f6ecd2",
      "stroke-width": 5,
      "stroke-linecap": "round",
      "stroke-dasharray": "2 9",
    }),
    // ふもと
    s("rect", { x: 0, y: BASE, width: W, height: H - BASE, fill: "#5f9e7d" }),
    s("path", {
      d: `M0 ${BASE} Q90 ${BASE - 10} 180 ${BASE} T360 ${BASE} L360 ${BASE + 6} L0 ${BASE + 6} Z`,
      fill: "#5f9e7d",
    }),
    tree(34, BASE + 8, 1),
    tree(56, BASE + 16, 1.2),
    tree(318, BASE + 10, 1),
    tree(338, BASE + 20, 1.2),
    tree(292, BASE + 20, 0.9),
  );

  // 高さの 目じるし（かんばん）
  for (const [oneIn, text] of [
    [10, labels.tick10],
    [100, labels.tick100],
  ]) {
    const y = yOf(Math.log10(oneIn) / 3);
    const x = edgeX(y, "right");
    const wLabel = text.length * 10.5 + 14;
    svg.append(
      s("line", {
        x1: edgeX(y, "left"),
        x2: x,
        y1: y,
        y2: y,
        stroke: "#ffffff",
        "stroke-width": 1.5,
        "stroke-dasharray": "5 5",
        opacity: 0.8,
      }),
      s("rect", {
        x: Math.min(x + 4, W - wLabel - 4),
        y: y - 11,
        width: wLabel,
        height: 22,
        rx: 6,
        fill: "#fff8e6",
        stroke: "#8a6238",
        "stroke-width": 1.5,
      }),
      s("text", {
        x: Math.min(x + 4, W - wLabel - 4) + wLabel / 2,
        y: y + 4.5,
        "text-anchor": "middle",
        "font-size": 11.5,
        "font-weight": 700,
        fill: "#4a3423",
        text,
      }),
    );
  }

  // 今の 高さ（はばのある おび）と、そこに いる 主人公
  if (view.position) {
    const y1 = yOf(view.position.hiHeight);
    const y2 = yOf(view.position.loHeight);
    const hh = Math.max(10, y2 - y1);
    const top = y2 - hh;
    svg.append(
      s("rect", {
        x: 0,
        y: top,
        width: W,
        height: hh,
        fill: "#ff9a3c",
        opacity: 0.5,
        "clip-path": `url(#${clipId})`,
      }),
      s("line", {
        x1: edgeX(top, "left"),
        x2: edgeX(top, "right"),
        y1: top,
        y2: top,
        stroke: "#c85a12",
        "stroke-width": 2,
      }),
      s("line", {
        x1: edgeX(y2, "left"),
        x2: edgeX(y2, "right"),
        y1: y2,
        y2: y2,
        stroke: "#c85a12",
        "stroke-width": 2,
      }),
    );
    if (hero) {
      const mid = top + hh / 2;
      const size = 46;
      const fig = heroSvg(hero.profileId, hero.costume, size);
      fig.setAttribute("x", Math.max(edgeX(mid, "left") + 6, 92));
      fig.setAttribute("y", mid - size * 1.25 + 8);
      svg.append(fig);
    }
  }

  // 目標の はた
  if (view.goal) {
    const y = yOf(view.goal.height);
    const x = 196;
    svg.append(
      s("rect", {
        x: x - 2,
        y: y - 44,
        width: 4,
        height: 46,
        rx: 2,
        fill: "#4a3423",
      }),
      s("path", {
        d: `M${x + 2} ${y - 44} L${x + 40} ${y - 33} L${x + 2} ${y - 20} Z`,
        fill: "#d8432f",
        stroke: "#8f2417",
        "stroke-width": 1.5,
        "stroke-linejoin": "round",
      }),
      star(x + 14, y - 32.5, 6, "#ffe27a"),
      s("ellipse", {
        cx: x,
        cy: y + 2,
        rx: 9,
        ry: 3,
        fill: "#000000",
        opacity: 0.2,
      }),
    );
  }
  return svg;
}

// ---------------------------------------------------------------- 山の絵（画像）に重ねる
// 絵は assets/bg-yama.webp（448×600 として扱う）。てっぺんと ふもとの 位置は絵に合わせた数字。
const PW = 448;
const PH = 600;
const P_TOP = 100;
const P_BASE = 556;
const P_SHAPE = [
  [228, 92],
  [300, 232],
  [356, 300],
  [414, 356],
  [448, 372],
  [448, 600],
  [0, 600],
  [0, 366],
  [44, 344],
  [118, 268],
  [168, 196],
];
const pY = (height) => P_BASE - height * (P_BASE - P_TOP);

function pEdge(y, side) {
  const pts = side === "right" ? P_SHAPE.slice(0, 5) : [P_SHAPE[0], ...P_SHAPE.slice(7).reverse()];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    if (y >= Math.min(y1, y2) && y <= Math.max(y1, y2))
      return x1 + ((x2 - x1) * (y - y1)) / (y2 - y1 || 1);
  }
  return side === "right" ? PW : 0;
}

export function mountainPhoto(view, labels, heroSrc) {
  const svg = s("svg", {
    viewBox: `0 0 ${PW} ${PH}`,
    class: "yama-svg",
    role: "img",
    "aria-label": labels.aria,
  });
  const clipId = nextId("pm");
  svg.append(
    s(
      "defs",
      {},
      s("clipPath", { id: clipId }, s("path", { d: "M" + P_SHAPE.map((p) => p.join(" ")).join(" L") + " Z" })),
    ),
    s("image", { href: "./assets/bg-yama.webp", x: 0, y: 0, width: PW, height: PH, preserveAspectRatio: "xMidYMid slice" }),
  );

  // 今の 高さ（はばのある 光の おび）
  if (view.position) {
    const y1 = pY(view.position.hiHeight);
    const y2 = pY(view.position.loHeight);
    const hh = Math.max(14, y2 - y1);
    const top = y2 - hh;
    svg.append(
      s("rect", { x: 0, y: top, width: PW, height: hh, fill: "#ffb020", opacity: 0.55, "clip-path": `url(#${clipId})` }),
      s("rect", { x: 0, y: top - 1.5, width: PW, height: 3, fill: "#fff3c4", "clip-path": `url(#${clipId})` }),
      s("rect", { x: 0, y: y2 - 1.5, width: PW, height: 3, fill: "#fff3c4", "clip-path": `url(#${clipId})` }),
    );
  }

  // 高さの 目じるし（木の かんばん）
  for (const [oneIn, text] of [
    [10, labels.tick10],
    [100, labels.tick100],
  ]) {
    const y = pY(Math.log10(oneIn) / 3);
    const w = text.length * 14 + 20;
    const x = Math.min(pEdge(y, "right") + 6, PW - w - 6);
    svg.append(
      s("line", { x1: pEdge(y, "left"), x2: x, y1: y, y2: y, stroke: "#ffffff", "stroke-width": 2, "stroke-dasharray": "7 6", opacity: 0.9 }),
      s("rect", { x, y: y - 15, width: w, height: 30, rx: 8, fill: "#fff3d6", stroke: "#6b3f17", "stroke-width": 2.5 }),
      s("text", { x: x + w / 2, y: y + 5.5, "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: "#4a2a0c", text }),
    );
  }

  // 目標の はた
  if (view.goal) {
    const y = pY(view.goal.height);
    const x = 236;
    svg.append(
      s("ellipse", { cx: x, cy: y + 3, rx: 13, ry: 4.5, fill: "#000000", opacity: 0.3 }),
      s("rect", { x: x - 3, y: y - 62, width: 6, height: 65, rx: 3, fill: "#fff3d6", stroke: "#4a2a0c", "stroke-width": 2 }),
      s("path", { d: `M${x + 3} ${y - 60} L${x + 58} ${y - 44} L${x + 3} ${y - 26} Z`, fill: "#e23a2e", stroke: "#7a140c", "stroke-width": 2.5, "stroke-linejoin": "round" }),
      star(x + 20, y - 43.5, 9, "#ffe27a"),
    );
  }

  // 主人公（今の 高さに 立つ）
  if (view.position && heroSrc) {
    const y1 = pY(view.position.hiHeight);
    const y2 = pY(view.position.loHeight);
    const mid = (y1 + y2) / 2;
    const size = 96;
    svg.append(
      s("image", {
        href: heroSrc,
        x: Math.max(pEdge(mid, "left") + 4, 60),
        y: mid - size + 14,
        width: size,
        height: size,
        preserveAspectRatio: "xMidYMax meet",
      }),
    );
  }
  return svg;
}
