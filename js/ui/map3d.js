// 山の地図の3D。1本の道が 山の まわりを 回りながら 登っていく。
// 単元の マスは 道の上の 石、関門には「ぬし」が 立つ。名前と ボタンは HTML（指で おしやすく、文字も はっきり）。
// 読めない・使えない端末では null を返し、pick.js は 今までの 平らな地図を 出す。
import * as T from "../vendor/three-lite.js";
import { h } from "./dom.js";
import { makeTrail, TRAIL } from "../trail.js";
import {
  THEMES,
  V,
  clamp,
  smooth,
  random,
  loadActor,
  makeActor,
  makeNakama,
  joinLater,
  scrap,
  mat,
  holdCanvas,
  makeDraw,
  prepare,
  starGeo,
  makeSparks,
  getRenderer,
} from "./world3d.js";
import { makePace } from "./pace.js";
import { LOOKS, fuse, makeCrowd, roundBall } from "./crowd3d.js";

const TAU = Math.PI * 2;
const wrap = (a) => a - TAU * Math.round(a / TAU);
const mixN = (a, b, k) => a + (b - a) * k;
const clampN = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const ROCK = { 1: "#d3b48c", 2: "#d8a98e", 3: "#a898c8", 4: "#c48c62", 5: "#8aa4d6", 6: "#b49bdc" };
const STONE = {
  none: "#fff3d6",
  tried: "#ffe3b0",
  weak: "#ffd0bd",
  soon: "#c9c4b8",
  bronze: "#e2a56c",
  silver: "#dfe7f0",
  gold: "#ffd64f",
  mastered: "#8fe0a4",
};
// なかまの 見る 先（からだから 見た 左右・上下）：こちら・主人公・道の 先
const PAL_EYES = { main: [-0.42, -0.1], me: [-0.42, -0.1], hero: [0.9, -0.36] };
const HERO_EYES = { main: [-0.32, -0.04], me: [-0.32, -0.04], hero: [-0.95, 0.34] }; // 主人公が 見る 先（hero … なかま）
const STAR = { bronze: "#d2803c", silver: "#c3d2e4", gold: "#ffc21f", mastered: "#35b562" };

// ---- 山（学年の 区切りが 同じなら 使い回す） ----
const mountains = new Map();
const mountainKey = (key, grades) => `${key}:${grades.join("")}`;
function mountainFor(key, grades) {
  if (mountains.has(key)) return mountains.get(key);
  // 古いものは 片づける（2つまで 持つ）
  if (mountains.size >= 2) {
    const [old, m] = mountains.entries().next().value;
    mountains.delete(old);
    scrap(m.scene);
  }
  const made = buildMountain(grades);
  mountains.set(key, made);
  return made;
}

function buildMountain(grades) {
  const trail = makeTrail(grades.length);
  const { LIP, INNER, SUMMIT } = TRAIL;
  const rnd = random(77 + grades.length);
  const scene = new T.Scene();
  const moving = [];
  const one = (a) => a[Math.floor(rnd() * a.length)];

  // 道の 角度 → 学年（区切りは マスと マスの あいだ）。ぼかして つなぐ
  const cuts = [];
  for (let i = 1; i < grades.length; i++)
    if (grades[i] !== grades[i - 1])
      cuts.push({ a: (trail.stops[i - 1] + trail.stops[i]) / 2, from: grades[i - 1], to: grades[i] });
  const zone = (a) => {
    let from = grades[0];
    for (const c of cuts) {
      const w = 0.9 / trail.radius(Math.min(a, trail.end));
      if (a < c.a - w) return { from, to: from, k: 0 };
      if (a < c.a + w) return { from: c.from, to: c.to, k: smooth((a - c.a + w) / (2 * w)) };
      from = c.to;
    }
    return { from, to: from, k: 0 };
  };
  const tmpA = new T.Color();
  const tmpB = new T.Color();
  const zoneColor = (a, get, out = new T.Color()) => {
    const z = zone(a);
    return out.copy(tmpA.set(get(z.from))).lerp(tmpB.set(get(z.to)), z.k);
  };

  // ---- 地形：道の「たな」と、つぎの 1周までの「かべ」を ひとつながりの 帯で 作る
  const { end } = trail;
  const total = end + TAU;
  const top = trail.top;
  const ext = (a) => clamp((a - end) / TAU);
  // 外の ふち・内の ふち（道の おわりからは、てっぺんの 広場へ しぼむ）
  const lipR = (a) =>
    a <= end ? trail.radius(a) + LIP : mixN(trail.radius(end) + LIP, SUMMIT, smooth(ext(a)));
  const innerR = (a) =>
    a <= end ? trail.radius(a) - INNER : mixN(trail.radius(end) - INNER, SUMMIT, smooth(ext(a)));
  const yAt = (a) => (a <= end ? trail.height(a) : mixN(trail.height(end), top, smooth(ext(a))));
  const noise = (a, v) =>
    0.42 * Math.sin(a * 9 + v * 4) + 0.3 * Math.sin(a * 17 - v * 9 + 1) + 0.16 * Math.sin(a * 31 + v * 13);

  const bumpAt = (a, v) => noise(a, v) * Math.sin(v * Math.PI) * 0.62;
  // 岩の しま。上へ いくほど 上の段の 岩の色・日かげで すこし くらく
  function wallColor(out, low, high, a, v, yy) {
    const band = 0.5 + 0.5 * Math.sin(yy * 4.4 + noise(a, 0.4) * 2.2);
    return out
      .copy(low)
      .lerp(high, smooth(v))
      .lerp(white, 0.2 * band)
      .multiplyScalar(1 - 0.24 * smooth(clamp((v - 0.6) / 0.4)));
  }
  const SAND = new T.Color("#f6dfa8");
  const SAND2 = new T.Color("#fff0c8");
  const cream = new T.Color("#fffbd0");
  const white = new T.Color("#ffffff");
  const WALL = [0.1, 0.24, 0.4, 0.56, 0.72, 0.86];
  const grass = new T.Color();
  const rock = new T.Color();
  const col = new T.Color();
  function section(a) {
    // [半径, 高さ, 色] を 外から 内へ
    const R = a <= end ? trail.radius(a) : (lipR(a) + innerR(a)) / 2;
    const y = yAt(a);
    zoneColor(Math.min(a, end), (g) => THEMES[g].grass, grass);
    zoneColor(Math.min(a, end), (g) => ROCK[g], rock);
    const stripe = 0.5 + 0.5 * Math.sin(a * trail.base * 1.1);
    const g1 = grass.clone().lerp(cream, 0.1 + 0.16 * stripe);
    const g2 = grass.clone().lerp(cream, 0.02 + 0.1 * stripe);
    const edge = grass.clone().multiplyScalar(0.8);
    const lip = lipR(a);
    const inn = innerR(a);
    const pts = [
      [lip - 0.18, y - 0.62, rock.clone().multiplyScalar(0.82)],
      [lip + 0.02, y - 0.3, edge],
      [lip, y - 0.08, g2],
      [lip - 0.18, y, g1],
    ];
    if (a <= end)
      pts.push(
        [R + 1, y + 0.01, g1],
        [R + 0.93, y + 0.012, SAND2],
        [R, y + 0.03, SAND],
        [R - 0.93, y + 0.012, SAND2],
        [R - 1, y + 0.01, g1],
      );
    else {
      const q = (k) => mixN(lip, inn, k);
      for (const k of [0.25, 0.35, 0.5, 0.65, 0.75]) pts.push([q(k), y + 0.01, g1]);
    }
    pts.push([mixN(R - 1, inn, 0.5), y + 0.03, g2], [inn, y + 0.14, g2]);
    // かべ：つぎの 1周の ふちの 下まで
    const up = a <= end ? a + TAU : null;
    const tr = up ? lipR(up) - 0.18 : SUMMIT;
    const ty = up ? yAt(up) - 0.62 : top;
    const upRock = up ? zoneColor(Math.min(up, end), (g) => ROCK[g]) : rock.clone();
    for (const v of WALL) {
      const r = mixN(inn, tr, v ** 0.75) + bumpAt(a, v);
      const yy = mixN(y + 0.14, ty, v);
      wallColor(col, rock, upRock, a, v, yy);
      if (v < 0.12) col.lerp(g2, 0.75);
      pts.push([r, yy, col.clone()]);
    }
    const lastC = upRock.clone().multiplyScalar(0.7);
    pts.push(up ? [tr, ty, lastC] : [tr, ty, g1]);
    if (!up) pts.push([0, top + 0.02, g1]);
    else pts.push([tr, ty, lastC]);
    return pts;
  }
  const DA = 0.045;
  const cols = Math.ceil(total / DA);
  const pos = [];
  const colr = [];
  const idx = [];
  let rows = 0;
  const pushCol = (a, pts) => {
    rows = pts.length;
    for (const [r, y, c] of pts) {
      pos.push(r * Math.sin(a), y, r * Math.cos(a));
      colr.push(c.r, c.g, c.b);
    }
  };
  for (let i = 0; i <= cols; i++) {
    const a = (i / cols) * total;
    pushCol(a, section(a));
  }
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows - 1; j++) {
      const p = i * rows + j;
      const q = p + rows;
      idx.push(p, q, p + 1, q, q + 1, p + 1);
    }
  // すその かべ（はじめの 1周の 下）
  const skirtFrom = pos.length / 3;
  const SK = [0, 0.1, 0.24, 0.4, 0.56, 0.72, 0.86, 1];
  const sc = Math.ceil(TAU / DA);
  for (let i = 0; i <= sc; i++) {
    const a = (i / sc) * TAU;
    const y = yAt(a) - 0.62;
    const r1 = lipR(a) - 0.18;
    const r0 = r1 + 0.25 + 1.4 * clamp(yAt(a) / (TRAIL.RISE * 0.92));
    zoneColor(a, (g) => ROCK[g], rock);
    const rock0 = new T.Color(ROCK[grades[0]]);
    const grass0 = new T.Color(THEMES[grades[0]].grass);
    for (const v of SK) {
      const yy = mixN(-0.1, Math.max(y, -0.1), v);
      const rr = mixN(r0, r1, v ** 0.75) + bumpAt(a, v) * clamp(y / 2);
      pos.push(rr * Math.sin(a), yy, rr * Math.cos(a));
      wallColor(col, rock0, rock, a, v, yy);
      if (v < 0.12) col.lerp(grass0, 0.75);
      colr.push(col.r, col.g, col.b);
    }
  }
  for (let i = 0; i < sc; i++)
    for (let j = 0; j < SK.length - 1; j++) {
      const p = skirtFrom + i * SK.length + j;
      const q = p + SK.length;
      idx.push(p, q, p + 1, q, q + 1, p + 1);
    }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.BufferAttribute(new Float32Array(pos), 3));
  geo.setAttribute("color", new T.BufferAttribute(new Float32Array(colr), 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const land = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.93, side: T.DoubleSide }),
  );
  land.receiveShadow = true;
  scene.add(land);

  // ---- かべの かざり：もり上がった 岩、ふちから たれる 草、つる
  const wallAt = (a, v) => {
    // a の かべの v（0 下〜1 上）の 点
    const up = a + TAU;
    const r = mixN(innerR(a), up <= total ? lipR(up) - 0.18 : SUMMIT, v ** 0.75) + bumpAt(a, v);
    const y = mixN(yAt(a) + 0.14, up <= total ? yAt(up) - 0.62 : top, v);
    return { r, y, x: r * Math.sin(a), z: r * Math.cos(a) };
  };
  const skirtAt = (a, v) => {
    const y1 = yAt(a) - 0.62;
    const r1 = lipR(a) - 0.18;
    const r = mixN(r1 + 1.65 * clamp(yAt(a) / (TRAIL.RISE * 0.92)), r1, v ** 0.75);
    return { r, y: mixN(0, y1, v), x: r * Math.sin(a), z: r * Math.cos(a) };
  };
  const boulders = [];
  const drips = [];
  const vines = [];
  const blooms = [];
  const rockAt = (q, a, v, lowG, highG, k) => {
    col.set(ROCK[lowG]).lerp(tmpA.set(ROCK[highG]), v).lerp(white, rnd() * 0.22).multiplyScalar(0.9 + rnd() * 0.16);
    boulders.push({
      x: q.x - Math.sin(a) * 0.28 * k,
      y: q.y,
      z: q.z - Math.cos(a) * 0.28 * k,
      ry: a,
      rz: (rnd() - 0.5) * 0.7,
      rx: (rnd() - 0.5) * 0.3,
      sx: k * (0.95 + rnd() * 0.5),
      sy: k * (0.62 + rnd() * 0.35),
      sz: k * 0.62,
      c: `#${col.getHexString()}`,
    });
  };
  const gradeAt = (a) => {
    const z = zone(Math.min(Math.max(0, a), end));
    return z.k < 0.5 ? z.from : z.to;
  };
  for (let a = 0.05; a < end; a += 1.5 / lipR(a)) {
    for (let j = 0; j < 2; j++) {
      const v = 0.12 + rnd() * 0.68;
      const b = a + (rnd() - 0.5) * 0.08;
      if (b + TAU <= total) rockAt(wallAt(b, v), b, v, gradeAt(b), gradeAt(b + TAU), 0.55 + rnd() * 0.75);
    }
    if (a < TAU && yAt(a) > 1.4) {
      const v = 0.1 + rnd() * 0.6;
      rockAt(skirtAt(a, v), a, v, grades[0], gradeAt(a), 0.5 + rnd() * Math.min(0.8, yAt(a) * 0.16));
    }
  }
  for (let a = 0.35; a < end + 2.2; a += 0.42 / lipR(a)) {
    // ふちの 草：三角の しずくのように たれる
    const r = lipR(a) - 0.02;
    const len = 0.26 + 0.3 * Math.abs(Math.sin(a * 41)) + rnd() * 0.2;
    zoneColor(Math.min(a, end), (g) => THEMES[g].grass, col).multiplyScalar(0.84 + rnd() * 0.12);
    drips.push({ x: r * Math.sin(a), y: yAt(a) - 0.3 - len * 0.42, z: r * Math.cos(a), rx: Math.PI, ry: a, sx: 0.24, sy: len, sz: 0.13, c: `#${col.getHexString()}` });
    // ところどころに つる（葉と 花）
    if (rnd() < 0.045 && a > 1) {
      const n = 3 + Math.floor(rnd() * 5);
      for (let i = 0; i < n; i++) {
        const b = a + Math.sin(i * 1.3 + a) * 0.012;
        const rr = r - 0.1 - i * 0.02;
        vines.push({ x: rr * Math.sin(b), y: yAt(a) - 0.7 - i * 0.26, z: rr * Math.cos(b), ry: b, sx: 0.17 - i * 0.01, sy: 0.17, sz: 0.09, c: one(["#74cf6c", "#8edb74", "#62c26a"]) });
        if (i % 2) blooms.push({ x: (rr + 0.12) * Math.sin(b + 0.006), y: yAt(a) - 0.66 - i * 0.26, z: (rr + 0.12) * Math.cos(b + 0.006), s: 0.07, c: one(["#ff9cc6", "#fff0a0", "#ffffff"]) });
      }
    }
  }

  // ---- 島と 海
  const coast = trail.base + 15;
  const ground = new T.CircleGeometry(coast, 90);
  const isle = new T.LatheGeometry(
    [
      new T.Vector2(0.01, -0.02),
      new T.Vector2(trail.base * 0.7, -0.02),
      new T.Vector2(trail.base + 5, 0),
      new T.Vector2(coast - 4.2, -0.05),
      new T.Vector2(coast - 4, -0.08),
      new T.Vector2(coast - 1.6, -0.35),
      new T.Vector2(coast + 1.5, -1.1),
    ],
    96,
  );
  ground.dispose();
  const ip = isle.attributes.position;
  const ic = new Float32Array(ip.count * 3);
  const g0 = new T.Color(THEMES[grades[0]].grass);
  for (let i = 0; i < ip.count; i++) {
    const x = ip.getX(i);
    const z = ip.getZ(i);
    const r = Math.hypot(x, z);
    // 海岸線を 少し うねらせる
    const a = Math.atan2(x, z);
    if (r > coast - 5) {
      const k = 1 + 0.045 * Math.sin(a * 5) + 0.03 * Math.sin(a * 9 + 1);
      ip.setX(i, x * k);
      ip.setZ(i, z * k);
    }
    col.copy(r > coast - 4.1 ? SAND2 : g0).lerp(cream, r > coast - 4.1 ? 0 : 0.12);
    ic.set([col.r, col.g, col.b], i * 3);
  }
  isle.setAttribute("color", new T.BufferAttribute(ic, 3));
  isle.computeVertexNormals();
  const isleMesh = new T.Mesh(
    isle,
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: T.DoubleSide }),
  );
  isleMesh.receiveShadow = true;
  scene.add(isleMesh);
  const sea = new T.Mesh(
    new T.CircleGeometry(230, 48),
    new T.MeshStandardMaterial({ color: "#4fc3ea", roughness: 0.35, metalness: 0 }),
  );
  sea.rotation.x = -Math.PI / 2;
  sea.position.y = -0.62;
  scene.add(sea);
  // 波打ちぎわの 白い輪（よせたり 引いたり）
  const foam = new T.Mesh(
    new T.RingGeometry(coast - 0.2, coast + 0.55, 96),
    new T.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.7, side: T.DoubleSide, depthWrite: false }),
  );
  foam.rotation.x = -Math.PI / 2;
  foam.position.y = -0.55;
  scene.add(foam);
  moving.push((t) => {
    foam.scale.setScalar(1 + 0.012 * Math.sin(t * 0.8));
    foam.material.opacity = 0.55 + 0.25 * Math.sin(t * 0.8 + 1.2);
  });

  // ---- 木・花・石・家（道に 沿って。学年ごとに 顔ぶれを かえる）
  const trunks = [];
  const puffs = [];
  const flowers = [];
  const hearts = [];
  const stones = [];
  const posts = [];
  const rails = [];
  const caps = [];
  const stems = [];
  const gems = [];
  const walls = [];
  const roofs = [];
  const doors = [];
  const lamps = [];
  const lampPosts = [];
  const tree = (x, y, z, k, leaf) => {
    trunks.push({ x, y: y + 0.55 * k, z, s: k });
    puffs.push(
      { x, y: y + 1.75 * k, z, s: 0.95 * k, c: leaf },
      { x: x - 0.5 * k, y: y + 1.4 * k, z: z + 0.2 * k, s: 0.62 * k, c: leaf },
      { x: x + 0.5 * k, y: y + 1.45 * k, z: z - 0.15 * k, s: 0.66 * k, c: leaf },
      { x, y: y + 2.35 * k, z, s: 0.6 * k, c: leaf },
    );
  };
  const house = (x, y, z, k, yaw, tint) => {
    walls.push({ x, y: y + 0.8 * k, z, s: k });
    roofs.push({ x, y: y + 2.25 * k, z, s: k, c: tint });
    doors.push({ x: x + Math.sin(yaw) * 0.98 * k, y: y + 0.5 * k, z: z + Math.cos(yaw) * 0.98 * k, s: k });
  };
  const flower = (x, y, z, k) => {
    const tint = one(["#ffffff", "#ff8fb8", "#ffd84f", "#b79cff", "#ff9b6a"]);
    hearts.push({ x, y: y + 0.17, z, s: k * 0.9 });
    flowers.push({ x, y: y + 0.15, z, s: k, c: tint });
  };
  // 立てふだの 前には 木を おかない
  const signs = [[Math.max(0.12, trail.stops[0] - 1.5 / trail.base), grades[0]], ...cuts.map((c) => [c.a, c.to])];
  const bySign = (a) => signs.some(([b]) => Math.abs(b - a) * trail.radius(Math.min(a, end)) < 1.5);
  for (let s = 0.4; s < trail.length - 0.5; s += 1.15) {
    const a = trail.angleAt(s);
    const g = zone(a).k < 0.5 ? zone(a).from : zone(a).to;
    const th = THEMES[g];
    const jitter = (rnd() - 0.5) * 0.5;
    const at = trail.point(a + jitter / trail.radius(a), -(2.15 + rnd() * 0.45));
    const roll = bySign(a) ? 1 : rnd();
    if (roll < 0.5) tree(at.x, at.y, at.z, 0.62 + rnd() * 0.32, one(th.leaf));
    else if (g === 1 && roll < 0.58 && s > 4) house(at.x, at.y, at.z, 0.62 + rnd() * 0.15, a, one(th.roof));
    else if ((g === 2 || g === 5) && roll < 0.74) {
      const k = 0.45 + rnd() * 0.5;
      stems.push({ x: at.x, y: at.y + 0.45 * k, z: at.z, s: k });
      caps.push({ x: at.x, y: at.y + 0.85 * k, z: at.z, s: k, c: one(["#ff6b6b", "#8f7cf0", "#ff9f43"]) });
    } else if (g >= 5 && roll < 0.86) {
      for (let i = 0; i < 3; i++)
        gems.push({
          x: at.x + (i - 1) * 0.28 * Math.cos(a),
          y: at.y + 0.3 + (i === 1 ? 0.16 : 0),
          z: at.z - (i - 1) * 0.28 * Math.sin(a),
          sx: 0.17,
          sy: i === 1 ? 0.62 : 0.4,
          sz: 0.17,
          rz: (i - 1) * -0.25,
          c: one(["#8fe6ff", "#c8a6ff", "#ffd0f0"]),
        });
    } else if (g === 4 && roll < 0.72) {
      lampPosts.push({ x: at.x, y: at.y + 0.55, z: at.z });
      lamps.push({ x: at.x, y: at.y + 1.22, z: at.z });
    }
    // 道の ふちの 石と 花
    if (rnd() < 0.8) {
      const side = rnd() < 0.5 ? 1.1 : -1.12;
      const q = trail.point(a + (rnd() - 0.5) * 0.04, side);
      stones.push({ x: q.x, y: q.y + 0.05, z: q.z, sx: 0.12 + rnd() * 0.1, sy: 0.09, sz: 0.12 + rnd() * 0.08, c: one(["#ffffff", "#e6e0ee", "#ffe9dc"]) });
    }
    for (let i = 0; i < 3; i++) {
      const q = trail.point(a + (rnd() - 0.5) * 0.08, -(1.35 + rnd() * 1.3));
      flower(q.x, q.y, q.z, 0.07 + rnd() * 0.04);
    }
    // 外の ふちの さく（1・2年の 道だけ）
    if (g <= 2 && a > 0.55) {
      const q = trail.point(a, LIP - 0.2);
      posts.push({ x: q.x, y: q.y + 0.22, z: q.z });
      const b = trail.angleAt(s + 0.575);
      const m = trail.point(b, LIP - 0.2);
      rails.push({ x: m.x, y: m.y + 0.3, z: m.z, ry: b, sx: 1.12 });
    }
  }
  // 島の 上の 森と 村
  for (let i = 0; i < 150; i++) {
    const a = rnd() * TAU;
    const r = trail.base + 7.5 + rnd() * 5.2;
    if (Math.abs(wrap(a - 0.1)) < 0.35) continue; // 道の はじまりの 前は あけておく
    tree(r * Math.sin(a), -0.05, r * Math.cos(a), 0.6 + rnd() * 0.45, one(THEMES[grades[0]].leaf));
  }
  for (let i = 0; i < 90; i++) {
    const a = rnd() * TAU;
    const r = trail.base + 3 + rnd() * 5;
    flower(r * Math.sin(a), 0, r * Math.cos(a), 0.09 + rnd() * 0.05);
  }
  [-0.75, -0.55, -0.95, 0.75, 0.95].forEach((a, i) => {
    const r = trail.base + 5.6 + (i % 2) * 1.6;
    house(r * Math.sin(a), 0, r * Math.cos(a), 0.95 + (i % 3) * 0.12, a, THEMES[grades[0]].roof[i % 2]);
  });

  // 飾りの「ます」：山の まわりを 10度ずつ・道の 1周を 上下 2つに。島の 上は 内がわと 外がわ
  const cellOf = (p) => {
    const turn = (((Math.atan2(p.x, p.z) / TAU) % 1) + 1) % 1;
    const far = Math.hypot(p.x, p.z) - trail.base;
    const level = p.y < 3.4 && far > LIP + 1.7 ? (far > 7.4 ? 30 : 29) : clampN(Math.floor((p.y / TRAIL.RISE - turn) * 2 + 0.1), -2, 28) + 2;
    return Math.floor(turn * 36) * 40 + level;
  };
  const crowd = makeCrowd(scene, cellOf, { hidden: trail.behind });
  crowd.add(roundBall(1), mat("#ffffff", { roughness: 0.95, flatShading: true }), boulders, true);
  crowd.add(new T.ConeGeometry(1, 1, 5), mat("#ffffff"), drips);
  if (vines.length) {
    crowd.add(LOOKS.pebble(), mat("#ffffff"), vines);
    crowd.add(LOOKS.pebble(), mat("#ffffff"), blooms);
  }
  crowd.add(new T.CylinderGeometry(0.13, 0.21, 1.2, 7), mat("#9a6a44"), trunks, false);
  crowd.add(LOOKS.puff(), mat("#ffffff"), puffs, true);
  crowd.add(LOOKS.petals(), mat("#ffffff"), flowers);
  crowd.add(LOOKS.heart(), mat("#ffc93c"), hearts);
  crowd.add(LOOKS.pebble(), mat("#ffffff"), stones);
  crowd.add(new T.CylinderGeometry(1, 1.06, 1.7, 16), mat("#fff3da"), walls, true);
  crowd.add(new T.ConeGeometry(1.45, 1.6, 18), mat("#ffffff"), roofs, true);
  crowd.add(new T.CapsuleGeometry(0.26, 0.42, 3, 8), mat("#8a5a36"), doors);
  if (posts.length) {
    crowd.add(new T.CylinderGeometry(0.07, 0.08, 0.5, 6), mat("#b9824f"), posts);
    crowd.add(new T.BoxGeometry(1, 0.07, 0.05), mat("#c9935e"), rails);
  }
  if (stems.length) {
    crowd.add(new T.CylinderGeometry(0.28, 0.36, 1, 10), mat("#fff3da"), stems);
    crowd.add(new T.SphereGeometry(0.85, 16, 8, 0, TAU, 0, Math.PI / 2), mat("#ffffff", { side: T.DoubleSide }), caps, true);
  }
  if (gems.length)
    crowd.add(roundBall(0), mat("#ffffff", { roughness: 0.15, emissive: "#6f8fe0", emissiveIntensity: 0.35, flatShading: true }), gems);
  if (lamps.length) {
    crowd.add(new T.CylinderGeometry(0.05, 0.06, 1.1, 6), mat("#7b4a2a"), lampPosts);
    crowd.add(new T.CylinderGeometry(0.2, 0.2, 0.36, 10), mat("#ff8a4a", { emissive: "#ff8a3a", emissiveIntensity: 0.9 }), lamps);
  }

  // ---- 船つき場から ふもとまでの 道と 小舟
  {
    const n = 26;
    const v = [];
    const vc = [];
    const f = [];
    for (let i = 0; i <= n; i++) {
      const k = i / n;
      const a = mixN(-0.36, 0.02, smooth(k));
      const r = mixN(coast - 1.2, trail.radius(0), k);
      const b = mixN(-0.36, 0.02, smooth(Math.min(1, k + 0.02)));
      const r2 = mixN(coast - 1.2, trail.radius(0), Math.min(1, k + 0.02));
      // 道の 向きに 直角な 方へ はばを とる
      const dx = r2 * Math.sin(b) - r * Math.sin(a);
      const dz = r2 * Math.cos(b) - r * Math.cos(a);
      const l = Math.hypot(dx, dz) || 1;
      const turn = smooth(clamp((k - 0.72) / 0.28)); // さいごは 山の道と 同じ 向き
      const nx = mixN(dz / l, Math.sin(a), turn);
      const nz = mixN(-dx / l, Math.cos(a), turn);
      const m = Math.hypot(nx, nz) || 1;
      for (const side of [-0.95, 0, 0.95]) {
        v.push(r * Math.sin(a) + (nx / m) * side, 0.02, r * Math.cos(a) + (nz / m) * side);
        const c = side ? SAND2 : SAND;
        vc.push(c.r, c.g, c.b);
      }
      if (i < n)
        for (const j of [0, 1]) {
          const p = i * 3 + j;
          f.push(p, p + 1, p + 3, p + 1, p + 4, p + 3);
        }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.BufferAttribute(new Float32Array(v), 3));
    g.setAttribute("color", new T.BufferAttribute(new Float32Array(vc), 3));
    g.setIndex(f);
    g.computeVertexNormals();
    const m = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: T.DoubleSide }));
    m.receiveShadow = true;
    scene.add(m);
    const boat = new T.Group();
    const hull = new T.Mesh(new T.SphereGeometry(1.15, 20, 10, 0, TAU, Math.PI / 2, Math.PI / 2), mat("#c9793e", { side: T.DoubleSide }));
    hull.scale.set(1.6, 0.8, 0.8);
    hull.position.y = 0.75;
    const seat = new T.Mesh(new T.BoxGeometry(0.4, 0.1, 1.5), mat("#8a5a36"));
    seat.position.y = 0.55;
    const mast = new T.Mesh(new T.CylinderGeometry(0.06, 0.07, 3, 8), mat("#8a5a36"));
    mast.position.y = 1.9;
    const sailShape = new T.Shape();
    sailShape.moveTo(0, 0);
    sailShape.lineTo(1.5, 0);
    sailShape.lineTo(0, 2.1);
    const sail = new T.Mesh(new T.ExtrudeGeometry(sailShape, { depth: 0.04, bevelEnabled: false }), mat("#fff8e4", { side: T.DoubleSide }));
    sail.position.set(0.08, 1.05, 0);
    boat.add(hull, seat, mast, sail);
    const ba = -0.44;
    boat.position.set((coast + 1.5) * Math.sin(ba), -0.7, (coast + 1.5) * Math.cos(ba));
    boat.rotation.y = ba + 0.5;
    scene.add(boat);
    moving.push((t) => {
      boat.position.y = -0.7 + Math.sin(t * 1.1) * 0.07;
      boat.rotation.z = Math.sin(t * 0.9) * 0.05;
    });
  }

  // ---- 学年の 立てふだ（学年の はじまり）
  const boards = [];
  const sign = (a, text, tint) => {
    const cv = document.createElement("canvas");
    cv.width = 256;
    cv.height = 160;
    const c = cv.getContext("2d");
    c.fillStyle = tint;
    c.fillRect(0, 0, 256, 160);
    c.lineWidth = 14;
    c.strokeStyle = "#6b3f17";
    c.strokeRect(7, 7, 242, 146);
    c.fillStyle = "#47270b";
    c.font = '900 84px "Hiragino Maru Gothic ProN", "BIZ UDPGothic", sans-serif';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(text, 128, 86);
    const tex = new T.CanvasTexture(cv);
    tex.colorSpace = T.SRGBColorSpace;
    const g = new T.Group();
    const face = new T.Mesh(new T.PlaneGeometry(1.6, 1), new T.MeshStandardMaterial({ map: tex, roughness: 0.9, side: T.DoubleSide }));
    face.position.set(0, 1.3, 0.14);
    const pole = new T.Mesh(new T.CylinderGeometry(0.08, 0.09, 1.1, 8), mat("#8a5a36"));
    pole.position.y = 0.5;
    const back = new T.Mesh(new T.BoxGeometry(1.7, 1.1, 0.1), mat("#6b3f17"));
    back.position.set(0, 1.3, 0.07);
    back.castShadow = true;
    g.add(back);
    g.add(face, pole);
    const q = trail.point(a, -1.75);
    g.position.set(q.x, q.y, q.z);
    g.rotation.y = a;
    scene.add(g);
    boards.push(g);
  };
  for (const [a, g] of signs) sign(a, `${g}年`, "#ffe9a8");

  // ---- 3年の あたりに 滝
  const at3 = grades.indexOf(3);
  if (at3 >= 0 && grades.includes(4)) {
    const a = (trail.stops[at3 + 2] + trail.stops[at3 + 3]) / 2;
    if (a + TAU <= end) {
      const y1 = yAt(a + TAU) - 0.4;
      const y0 = yAt(a) + 0.1;
      const cv = document.createElement("canvas");
      cv.width = 64;
      cv.height = 128;
      const c = cv.getContext("2d");
      c.fillStyle = "#7fd8f6";
      c.fillRect(0, 0, 64, 128);
      for (let i = 0; i < 22; i++) {
        c.fillStyle = i % 2 ? "rgba(255,255,255,.75)" : "rgba(196,240,255,.9)";
        c.fillRect(Math.floor(rnd() * 60), Math.floor(rnd() * 128), 3 + rnd() * 4, 26 + rnd() * 40);
      }
      const tex = new T.CanvasTexture(cv);
      tex.colorSpace = T.SRGBColorSpace;
      tex.wrapT = 1000; // くりかえし
      tex.wrapS = 1000;
      const fall = new T.PlaneGeometry(1.5, 1, 6, 12);
      const fp = fall.attributes.position;
      const r0 = innerR(a) + 0.55;
      const r1 = lipR(a + TAU) + 0.1;
      for (let i = 0; i < fp.count; i++) {
        const v = fp.getY(i) + 0.5;
        const b = a + fp.getX(i) / r0;
        const r = mixN(r0, r1, v ** 3) + 0.25 * Math.sin(v * Math.PI);
        fp.setXYZ(i, r * Math.sin(b), mixN(y0, y1, v), r * Math.cos(b));
      }
      fall.computeVertexNormals();
      const water = new T.Mesh(fall, new T.MeshStandardMaterial({ map: tex, roughness: 0.25, emissive: "#bfefff", emissiveIntensity: 0.25, side: T.DoubleSide }));
      scene.add(water);
      const pond = new T.Mesh(new T.CircleGeometry(1.05, 28), new T.MeshStandardMaterial({ color: "#7fd8f6", roughness: 0.15 }));
      pond.rotation.x = -Math.PI / 2;
      const q = trail.point(a, -2.05, 0.09);
      pond.position.set(q.x, q.y, q.z);
      scene.add(pond);
      moving.push((t) => (tex.offset.y = (t * 0.55) % 1));
    }
  }

  // ---- てっぺんの お城と 旗
  const castle = new T.Group();
  const stoneM = mat("#fff6e4");
  const roofM = mat("#ff6f7d");
  const goldM = mat("#ffc93c", { emissive: "#ffb300", emissiveIntensity: 0.35, roughness: 0.4 });
  const tower = (x, z, r, hh) => {
    const b = new T.Mesh(new T.CylinderGeometry(r, r * 1.08, hh, 18), stoneM);
    b.position.set(x, hh / 2, z);
    const c = new T.Mesh(new T.ConeGeometry(r * 1.4, r * 2.3, 18), roofM);
    c.position.set(x, hh + r * 1.15, z);
    const k = new T.Mesh(new T.SphereGeometry(r * 0.2, 10, 8), goldM);
    k.position.set(x, hh + r * 2.4, z);
    b.castShadow = c.castShadow = true;
    castle.add(b, c, k);
  };
  tower(0, -0.2, 0.75, 2.5);
  tower(-1.15, 0.3, 0.45, 1.6);
  tower(1.15, 0.3, 0.45, 1.6);
  const keep = new T.Mesh(new T.BoxGeometry(2.1, 1.1, 1), stoneM);
  keep.position.set(0, 0.55, 0.2);
  castle.add(keep);
  castle.position.y = top;
  scene.add(castle);
  const pole = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, 1.8, 8), mat("#fff6df"));
  pole.position.set(0, top + 5.1, -0.2);
  const cloth = new T.Mesh(new T.PlaneGeometry(1.25, 0.72), mat("#ff5a5f", { side: T.DoubleSide, emissive: "#ff5a5f", emissiveIntensity: 0.4 }));
  cloth.position.set(0.66, top + 5.6, -0.2);
  scene.add(pole, cloth);
  moving.push((t) => (cloth.rotation.y = Math.sin(t * 2.4) * 0.35));

  // ---- 雲・小さな島・気球（カメラの 前に 来たら 小さくなって 消える）
  const cloudMat = new T.MeshStandardMaterial({ color: "#ffffff", roughness: 1, emissive: "#ffffff", emissiveIntensity: 0.4 });
  const floaters = [];
  const cloudBall = roundBall(2);
  for (let i = 0; i < 26; i++) {
    const balls = [];
    for (let k = 0; k < 4; k++) {
      const z = rnd() * 0.8;
      balls.push({ x: (k - 1.5) * 1.5, y: Math.sin(k * 2.1) * 0.35, z, s: 1.1 + (k === 1 ? 0.7 : 0) + rnd() * 0.4 });
    }
    const g = new T.Mesh(fuse(cloudBall, balls), cloudMat);
    const low = i < 16; // 低い雲は「雲の海」：高く 登ると 下に 見える
    floaters.push({
      g,
      a: (i / 26) * TAU * 3.1,
      r: trail.base + (low ? 20 + rnd() * 26 : 34 + rnd() * 26),
      y: low ? 4.5 + rnd() * 3.5 : top + 1 + rnd() * 9,
      s: low ? 1.1 + rnd() * 0.8 : 0.9 + rnd() * 0.7,
      v: 0.006 + rnd() * 0.006,
    });
    scene.add(g);
  }
  [["#ff7f8e", 0.6], ["#ffd25a", 0.92], ["#8fd0ff", 0.75]].forEach(([tint, k], i) => {
    const g = new T.Group();
    const bag = new T.Mesh(new T.SphereGeometry(1.5, 20, 14), mat(tint));
    bag.scale.y = 1.15;
    const belt = new T.Mesh(new T.TorusGeometry(1.47, 0.16, 8, 26), mat("#ffffff"));
    belt.rotation.x = Math.PI / 2;
    const box = new T.Mesh(new T.CylinderGeometry(0.4, 0.32, 0.5, 10), mat("#b07a48"));
    box.position.y = -2.4;
    g.add(bag, belt, box);
    floaters.push({ g, a: 1.2 + i * 2.1, r: trail.base + 18, y: top * k, s: 0.9, v: 0.012, bob: 0.8 });
    scene.add(g);
  });
  for (let i = 0; i < 6; i++) {
    const g = new T.Group();
    const hill = new T.Mesh(new T.SphereGeometry(3 + rnd() * 3, 18, 10), mat(THEMES[3].far));
    hill.scale.y = 0.42;
    const sand = new T.Mesh(new T.CylinderGeometry(5.4, 6.2, 0.5, 26), mat("#ffefc8"));
    g.add(hill, sand);
    const a = i * 1.07 + rnd() * 0.4;
    const r = coast + 28 + rnd() * 26;
    g.position.set(r * Math.sin(a), -0.6, r * Math.cos(a));
    scene.add(g);
  }

  // ---- 空（登る ほど 色が かわる）
  const cv = document.createElement("canvas");
  cv.width = 4;
  cv.height = 128;
  const c2 = cv.getContext("2d");
  const skyTex = new T.CanvasTexture(cv);
  skyTex.colorSpace = T.SRGBColorSpace;
  const sky = new T.Mesh(
    new T.SphereGeometry(180, 24, 16),
    new T.MeshBasicMaterial({ map: skyTex, side: T.BackSide, fog: false, toneMapped: false, depthWrite: false }),
  );
  sky.renderOrder = -1;
  scene.add(sky);
  scene.fog = new T.Fog("#dff6ff", 34, 150);
  const s1 = new T.Color();
  const s2 = new T.Color();
  let painted = "";
  function paintSky(a) {
    zoneColor(a, (g) => THEMES[g].sky[0], s1);
    zoneColor(a, (g) => THEMES[g].sky[1], s2);
    const key = s1.getHexString() + s2.getHexString();
    if (key === painted) return;
    painted = key;
    const grad = c2.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, `#${s1.getHexString()}`);
    grad.addColorStop(0.5, `#${s2.getHexString()}`);
    grad.addColorStop(1, `#${s2.getHexString()}`);
    c2.fillStyle = grad;
    c2.fillRect(0, 0, 4, 128);
    skyTex.needsUpdate = true;
    scene.fog.color.copy(s2);
  }

  scene.add(new T.HemisphereLight("#ffffff", new T.Color(THEMES[grades[0]].grass).lerp(new T.Color("#ffe2c0"), 0.65), 1.5));
  const sun = new T.DirectionalLight("#fff1d6", 2.4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 60 });
  sun.shadow.normalBias = 0.05;
  sun.shadow.radius = 4;
  scene.add(sun, sun.target);

  return {
    scene,
    trail,
    zone,
    cellOf,
    // カメラの 向き phi に 合わせて、光と 雲を 動かす
    step(t, phi, focus) {
      for (const f of moving) f(t);
      for (const f of floaters) {
        const a = f.a + t * f.v;
        // カメラの 手前に 来る ものは、小さくして かくす
        const k = clamp((Math.abs(wrap(a - phi)) - 0.95) / 0.4);
        f.g.visible = k > 0.01;
        f.g.position.set(f.r * Math.sin(a), f.y + (f.bob ? Math.sin(t * 0.5 + f.a) * f.bob : 0), f.r * Math.cos(a));
        f.g.scale.setScalar(Math.max(0.001, f.s * smooth(k)));
      }
      sun.target.position.copy(focus);
      const b = phi - 0.75;
      sun.position.set(focus.x + Math.sin(b) * 17, focus.y + 19, focus.z + Math.cos(b) * 17);
      paintSky(trail.nearest(phi, focus.y));
      sky.position.set(0, focus.y, 0);
    },
    sun,
  };
}

// 山だけ 先に 作って おく（はじめの 画面で 待って いる 間に よぶ）
export async function warmMountain(key, grades) {
  const { scene, sun } = mountainFor(mountainKey(key, grades), grades);
  await prepare(getRenderer(), scene, new T.PerspectiveCamera(), sun);
}

// ---- 画面 ----
// nodes … [{kind:"unit"|"gate", grade, badge, label, date, boss:[絵の候補]}]、here … 主人公の マス
export async function createMapView(el, { key, names, nodes, here }) {
  const on = { pick: null, zone: null }; // 画面ごとに 付けかえる
  // ぬしは 6体いる。主人公が 出る のを 待たせない ように、読めた ものから あとで 立たせる
  const gates = nodes.filter((n) => n.kind === "gate").map((n) => loadActor(n.boss));
  const came = []; // もう 読めた ぬし
  gates.forEach((g, i) => g.then((src) => (came[i] = src)));
  const [heroSrc, nakamaSrc] = await Promise.all([loadActor(names.hero), names.nakama ? loadActor(names.nakama) : null]);
  if (!heroSrc) return null;
  await Promise.race([Promise.all(gates), new Promise((ok) => setTimeout(ok, 300))]);
  const gfx = getRenderer();
  const { r, canvas } = gfx;
  const grades = nodes.map((n) => n.grade);
  const world = mountainFor(mountainKey(key, grades), grades);
  const { scene, trail } = world;
  const mine = new T.Group(); // この画面だけの もの（マス・主人公・ぬし）
  scene.add(mine);

  // ---- マスの 石
  const discs = nodes.map((n, i) => {
    const q = trail.point(trail.stops[i]);
    const big = n.kind === "gate";
    return { x: q.x, y: q.y + (big ? 0.16 : 0.12), z: q.z, sx: big ? 1.5 : 1, sy: big ? 1.35 : 1, sz: big ? 1.5 : 1, c: big ? (n.date ? "#ffd64f" : "#f1b7ff") : STONE[n.badge] };
  });
  const crowd = makeCrowd(scene, world.cellOf, { hidden: trail.behind, parent: mine });
  crowd.add(new T.CylinderGeometry(0.62, 0.7, 0.24, 26), mat("#ffffff", { roughness: 0.5 }), discs, true);
  crowd.add(
    { geo: new T.TorusGeometry(0.64, 0.075, 8, 30), rough: new T.TorusGeometry(0.64, 0.075, 6, 20), under: 60 },
    mat("#8a5a2c", { roughness: 0.6 }),
    discs.map((d) => ({ ...d, y: d.y + 0.05 * d.sy, rx: Math.PI / 2, c: null, sy: d.sx, sz: 1 })),
  );
  // メダルの 星（くるくる 回る）
  const starred = nodes.map((n, i) => ({ n, i })).filter(({ n }) => n.kind === "unit" && STAR[n.badge]);
  const o = new T.Object3D();
  let stars = null;
  if (starred.length) {
    stars = new T.InstancedMesh(starGeo(0.34, 0.14), mat("#ffffff", { roughness: 0.3, emissive: "#ffffff", emissiveIntensity: 0.12 }), starred.length);
    for (const s of starred) s.tint = new T.Color(STAR[s.n.badge]);
    starred.forEach((s, k) => stars.setColorAt(k, s.tint));
    stars.frustumCulled = false;
    mine.add(stars);
  }
  // 関門の ぬし。勝ったら 旗を 立てて、道の 内がわで 見おくる
  const bosses = [];
  nodes.forEach((n, i) => {
    if (n.kind !== "gate") return;
    const a = trail.stops[i];
    const rec = { a, i, y: trail.height(a), beaten: !!n.date, waved: false, actor: null };
    const stand = (src, late) => {
      if (!src || (late && stopped)) return;
      const b = makeActor(src, 1.7, 2);
      const q = n.date ? trail.point(a + 0.4 / trail.radius(a), -2.1) : trail.point(a, 0, 0.32);
      b.root.position.set(q.x, q.y, q.z);
      b.root.rotation.y = a;
      if (n.date) b.root.scale.setScalar(0.72);
      mine.add(b.root);
      rec.actor = b;
      if (late) joinLater(gfx, scene, cam, b.root);
    };
    const g = bosses.length;
    bosses.push(rec);
    if (g in came) stand(came[g]);
    else gates[g].then((src) => stand(src, true));
    if (n.date) {
      const q = trail.point(a, -0.1, 0.3);
      const g = new T.Group();
      const p = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, 2, 8), mat("#fff6df"));
      p.position.y = 1;
      const f = new T.Mesh(new T.PlaneGeometry(0.95, 0.6), mat("#ff5a5f", { side: T.DoubleSide, emissive: "#ff5a5f", emissiveIntensity: 0.35 }));
      f.position.set(0.5, 1.66, 0);
      g.add(p, f);
      g.position.set(q.x, q.y, q.z);
      g.rotation.y = a;
      mine.add(g);
    }
  });

  // ---- 主人公と なかま
  const hero = makeActor(heroSrc, 1.62);
  mine.add(hero.root);
  const me = hero.live; // ほねの ある キャラは 自分で 動く（puppet3d.js）
  const nakama = nakamaSrc ? makeNakama(nakamaSrc, 0.72) : null;
  const pal = nakama?.live;
  if (nakama) mine.add(nakama.root);
  let heroA = trail.stops[here]; // 主人公の いる 角度
  let heroWas = heroA; // 1つ 前の コマの 角度
  let walk = null; // {from,to,t,len}
  let hopT = 0;
  const ring = new T.Mesh(
    new T.RingGeometry(0.8, 0.98, 40),
    new T.MeshBasicMaterial({ color: "#ffb42e", transparent: true, opacity: 0.9, side: T.DoubleSide, depthWrite: false, toneMapped: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  const halo = new T.Group(); // 道の かたむきに 合わせて ねかせる
  halo.rotation.order = "YXZ";
  halo.add(ring);
  mine.add(halo);
  const sparks = makeSparks(mine, 60);

  // ---- カメラ：山の まわりの 向き phi と 高さ y。道に 沿って 動かすと 登っていく
  const cam = new T.PerspectiveCamera(34, 1, 0.5, 420);
  const slope = TRAIL.RISE / TAU;
  let phi = heroA;
  let y = trail.height(heroA);
  let aim = { phi, y };
  let zoom = 1; // 1 … 地図、1より小さい … 主人公に 寄る（ホーム）
  let zoomTo = 1;
  const yMin = 0;
  const yMax = trail.height(trail.end) + 1.2;
  const clampY = (v) => Math.min(yMax, Math.max(yMin, v));

  // ---- 名前の ふだ（HTML）
  const tags = nodes.map((n, i) => {
    const b = h(
      "button",
      {
        class: `m3-tag is-${n.kind}` + (n.kind === "unit" ? ` b-${n.badge}` : n.date ? " is-flag" : "") + (i === here ? " is-here" : ""),
        type: "button",
        "aria-label": n.label,
        onClick: () => {
          if (!moved) on.pick?.(i);
        },
      },
      h("span", { class: "m3-hit" }),
      h("span", { class: "m3-name", text: n.label }),
    );
    b.style.visibility = "hidden";
    return b;
  });
  const layer = h("div", { class: "m3-tags" }, tags);
  const names3 = tags.map((b) => b.querySelector(".m3-name"));
  let half = []; // ふだの 幅の 半分（画面の 大きさが かわったら はかり直す）
  let tall = []; // ふだの 高さ（同じ）
  const under = []; // かさなって、名前を かくして いる ふだ

  // ---- 指で 動かす（よこ＝道に 沿って 進む、たて＝上の段・下の段へ）
  let drag = null;
  let moved = false;
  let coast = { phi: 0, y: 0 };
  let live = true; // false … 地図を 動かせない（ホーム）
  const unitPx = () => (reg ? reg.h : 600) / (2 * dist() * Math.tan(((cam.fov / 2) * Math.PI) / 180));
  const dist = () => {
    const a = reg ? reg.w / Math.max(1, reg.h) : 1.4;
    return (a > 1 ? 17.5 : 17.5 + (1 - a) * 9) * zoom;
  };
  function down(e) {
    if (!live) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), sum: 0 };
    moved = false;
    coast = { phi: 0, y: 0 };
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    drag.sum += Math.hypot(dx, dy);
    if (drag.sum > 8 && !moved) {
      moved = true;
      try {
        layer.setPointerCapture(drag.id);
      } catch {
        /* なくても 動く */
      }
    }
    if (!moved) return;
    const now = performance.now();
    const px = unitPx();
    const dPhi = -dx / px / trail.radius(trail.nearest(aim.phi, aim.y));
    const dY = dy / px;
    push(dPhi, dY);
    const dt = Math.max(8, now - drag.t) / 1000;
    coast = { phi: mixN(coast.phi, dPhi / dt, 0.4), y: mixN(coast.y, dY / dt, 0.4) };
    Object.assign(drag, { x: e.clientX, y: e.clientY, t: now });
  }
  function up(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (performance.now() - drag.t > 90) coast = { phi: 0, y: 0 };
    drag = null;
    // 指を はなした あとの click を 1回だけ 無視する
    if (moved) setTimeout(() => (moved = false), 60);
  }
  function push(dPhi, dY) {
    // よこへ 進むと 道と いっしょに 高さも かわる
    const y2 = clampY(aim.y + dPhi * slope + dY);
    aim = { phi: aim.phi + dPhi, y: y2 };
  }
  layer.addEventListener("pointerdown", down);
  layer.addEventListener("pointermove", move);
  layer.addEventListener("pointerup", up);
  layer.addEventListener("pointercancel", up);
  layer.addEventListener(
    "wheel",
    (e) => {
      if (!live) return;
      e.preventDefault();
      const px = unitPx();
      push(e.deltaX / px / trail.base, -e.deltaY / px);
    },
    { passive: false },
  );

  // ---- 毎コマ
  let want = null;
  let reg = null;
  let covers = null; // 上に のって いる 紙の まど（下に なる 飾りは 描かない）
  let w = 0;
  let ht = 0;
  let now = 0;
  let last = 0;
  let away = 0;
  let stopped = false;
  let zoneNow = 0;
  const draw = makeDraw(gfx, cam);
  const pace = makePace(gfx);
  const focus = V(0, 0, 0);
  const P = V(0, 0, 0);
  function fit() {
    const nw = el.clientWidth;
    const nh = el.clientHeight;
    if (!nw || !nh || (nw === w && nh === ht)) return;
    w = nw;
    ht = nh;
    half = [];
    tall = [];
    r.setPixelRatio(gfx.ratio);
    r.setSize(w, ht, false);
  }
  function place(a, base, t, beat, extra = 0) {
    const sq = Math.sin(t * beat) * 0.028;
    a.root.position.set(base.x, base.y + extra, base.z);
    a.body.scale.set(1 - sq * 0.55, 1 + sq, 1 - sq * 0.55);
  }
  function update(dt) {
    now += dt;
    // 主人公が 道を 歩く
    let step = 0;
    if (walk) {
      walk.t = Math.min(walk.len, walk.t + dt);
      const k = smooth(walk.t / walk.len);
      heroA = mixN(walk.from, walk.to, k);
      step = Math.abs(Math.sin(now * 11)) * 0.16;
      if (walk.t >= walk.len) walk = null;
    }
    if (hopT > 0) {
      hopT = Math.max(0, hopT - dt);
      step = Math.abs(Math.sin((hopT / 0.7) * Math.PI * 2)) * 0.55;
    }
    const hq = trail.point(heroA, 0.1, 0.25);
    const going = (Math.abs(heroA - heroWas) * trail.radius(heroA)) / dt; // 進む 早さ
    if (me) {
      hero.root.position.set(hq.x, hq.y, hq.z);
      me.step(dt, { speed: going, eyes: HERO_EYES });
    } else place(hero, hq, now, 2.6, step);
    // ふだんは こちらを 向き、歩くときは 進む方を 向く
    const face = heroA + (walk ? (walk.to > walk.from ? 1.35 : -1.35) : 0.35);
    hero.root.rotation.y += wrap(face - hero.root.rotation.y) * (1 - Math.exp(-10 * dt));
    if (nakama) {
      const na = heroA - 1.15 / trail.radius(heroA);
      const nq = trail.point(na, 0.45, 0.05);
      if (pal) {
        // 主人公の うしろを ついて 歩く。マスの 石の 上は、石の 高さだけ 上がる
        const near = Math.min(...trail.stops.map((s) => Math.abs(s - na))) * trail.radius(heroA);
        nakama.root.position.set(nq.x, nq.y + 0.2 * smooth(clamp((0.95 - near) / 0.3)), nq.z);
        const to = heroA + (walk ? (walk.to > walk.from ? 1.35 : -1.35) : 0.45);
        nakama.root.rotation.y += wrap(to - nakama.root.rotation.y) * (1 - Math.exp(-9 * dt));
        pal.step(dt, { speed: going, eyes: PAL_EYES });
      } else {
        place(nakama, nq, now, 4, Math.abs(Math.sin(now * 3)) * 0.14 + step);
        nakama.root.rotation.y = heroA + 0.4;
      }
    }
    heroWas = heroA;
    const rq = trail.point(heroA, 0.05, 0.08);
    halo.position.set(rq.x, rq.y, rq.z);
    halo.rotation.y = heroA;
    halo.rotation.z = Math.atan(slope / trail.radius(heroA));
    ring.scale.setScalar(1 + 0.16 * Math.sin(now * 3.4));
    ring.material.opacity = 0.55 + 0.35 * Math.sin(now * 3.4);
    for (const b of bosses) {
      if (!b.actor) continue;
      if (!b.actor.live) {
        const sq = Math.sin(now * 2.4 + b.i) * 0.03;
        b.actor.body.scale.set(1 - sq * 0.55, 1 + sq, 1 - sq * 0.55);
        continue;
      }
      const off = wrap(phi - b.a);
      if (Math.abs(off) > 1.5 || Math.abs(b.y - y) > 9) continue; // 見えない 所の ぬしは 動かさない
      // なかよく なった ぬしは、主人公が 前を 通ると よろこぶ
      const near = Math.abs(heroA - b.a) * trail.radius(b.a) < 1.6;
      if (near && !b.waved && b.beaten && walk) b.actor.live.joy();
      b.waved = near;
      b.actor.live.step(dt, { eyes: { main: [off, -0.05], me: [off, -0.05], hero: [wrap(Math.atan2(hero.root.position.x - b.actor.root.position.x, hero.root.position.z - b.actor.root.position.z) - b.a), 0.12] } });
    }
    if (stars) {
      // 山の こちらがわの 分だけ
      let k = 0;
      for (const { i, tint } of starred) {
        if (Math.abs(wrap(trail.stops[i] - phi)) > 1.9) continue;
        const q = trail.point(trail.stops[i], 0, 0.95 + Math.sin(now * 2 + i) * 0.08);
        o.position.set(q.x, q.y, q.z);
        o.rotation.set(0, now * 1.5 + i, 0);
        o.scale.setScalar(1);
        o.updateMatrix();
        stars.setMatrixAt(k, o.matrix);
        stars.setColorAt(k, tint);
        k += 1;
      }
      stars.count = k;
      stars.visible = k > 0;
      stars.instanceMatrix.needsUpdate = stars.instanceColor.needsUpdate = true;
    }
    if (Math.random() < 0.09) {
      const q = trail.point(heroA, (Math.random() - 0.5) * 1.6, 0.3);
      sparks.add(V(q.x, q.y, q.z), V(0, 0.8, 0), 0.06, 1.1, "#ffe27a", 0);
    }
    sparks.step(dt);

    // 指を はなした あとの すべり
    if (!drag && (Math.abs(coast.phi) > 0.002 || Math.abs(coast.y) > 0.02)) {
      push(coast.phi * dt, coast.y * dt);
      const f = Math.exp(-4.2 * dt);
      coast.phi *= f;
      coast.y *= f;
    }
    const e = 1 - Math.exp(-(drag ? 22 : 7) * dt);
    phi += (aim.phi - phi) * e;
    y += (aim.y - y) * e;
    zoom += (zoomTo - zoom) * (1 - Math.exp(-5 * dt));

    // まど（ホームでは 左がわ・上がわ）に 合わせる
    const to = want ?? { x: 0, y: 0, w, h: ht };
    const re = reg ? 1 - Math.exp(-8 * dt) : 1;
    reg ??= { ...to };
    for (const k of ["x", "y", "w", "h"]) reg[k] += (to[k] - reg[k]) * re;

    const R = trail.radius(Math.min(trail.end, trail.nearest(phi, y)));
    const D = dist();
    const sway = Math.sin(now * 0.35) * 0.012;
    const lift = mixN(1.05, 2.3, clamp((zoom - 0.45) / 0.55));
    focus.set(R * Math.sin(phi), y + lift, R * Math.cos(phi));
    const cr = R + D * 0.965;
    const cy = y + lift + D * mixN(0.12, 0.25, clamp((zoom - 0.45) / 0.55));
    cam.position.set(cr * Math.sin(phi + sway), cy, cr * Math.cos(phi + sway));
    cam.aspect = Math.max(0.3, reg.w / Math.max(1, reg.h));
    cam.setViewOffset(reg.w, reg.h, -reg.x, -reg.y, w, ht);
    cam.lookAt(focus);
    cam.updateMatrixWorld();
    world.step(now, phi, focus);

    const z = world.zone(trail.nearest(phi, y));
    const zn = z.k < 0.5 ? z.from : z.to;
    if (zn !== zoneNow) {
      zoneNow = zn;
      on.zone?.(zn);
    }
    if (live) placeTags();
  }
  function placeTags() {
    // まどの 右はし。学年ボタンや 紙の 下に ふだが もぐらないように、手前で とめる
    const edge = reg.x + reg.w - 4;
    const list = [];
    nodes.forEach((n, i) => {
      const a = trail.stops[i];
      const off = Math.abs(wrap(a - phi));
      const q = trail.point(a, 0.2, 0.1);
      const dy = q.y - y;
      let show = off < 0.98 && dy > -8 && dy < 9.5;
      if (show) {
        P.set(q.x, q.y, q.z).project(cam);
        const sx = ((P.x + 1) / 2) * w;
        const sy = ((1 - P.y) / 2) * ht;
        show = sx > -60 && sx < reg.x + reg.w + 10 && sy > -40 && sy < ht + 60 && P.z < 1;
        if (show) {
          // 横の ほう・遠い 段は 小さく うすく
          const k = clamp((0.98 - off) / 0.28);
          const s = mixN(0.72, 1, clamp(1 - Math.abs(dy) / 9)) * mixN(0.8, 1, k);
          half[i] ||= names3[i].offsetWidth / 2;
          tall[i] ||= names3[i].offsetHeight;
          const over = Math.max(0, sx + half[i] * s - edge);
          tags[i].style.setProperty("--dx", `${(-over / s).toFixed(1)}px`);
          tags[i].style.transform = `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) scale(${s.toFixed(3)})`;
          tags[i].style.opacity = (k * clamp(1 - (sx - edge) / 24)).toFixed(2);
          tags[i].style.zIndex = String(100 - Math.round(Math.abs(dy) * 6) + (i === here ? 40 : 0));
          list.push({ i, rank: off * 10 + Math.abs(dy) * 0.7 - (i === here ? 1.2 : 0), l: sx - over - half[i] * s, r: sx - over + half[i] * s, t: sy + 22 * s, b: sy + (22 + tall[i]) * s });
        }
      }
      const v = show ? "visible" : "hidden";
      if (tags[i].style.visibility !== v) tags[i].style.visibility = v;
    });
    thin(list);
  }
  // 名前が かさなる ときは、まん中に 近い ほうだけ 出す（マスは おせる まま）。
  // 出たり 消えたり しない ように、かくす ときと 出す ときの さかい目を ずらす
  function thin(list) {
    const kept = [];
    for (const a of list.sort((x, y) => x.rank - y.rank)) {
      const [dx, dy] = under[a.i] ? [-4, -2] : [8, 5];
      const hit = kept.some((b) => Math.min(a.r, b.r) - Math.max(a.l, b.l) > dx && Math.min(a.b, b.b) - Math.max(a.t, b.t) > dy);
      if (!hit) kept.push(a);
      if (Boolean(under[a.i]) !== hit) {
        under[a.i] = hit;
        tags[a.i].classList.toggle("is-under", hit);
      }
    }
  }
  function stop() {
    if (stopped) return;
    stopped = true;
    scene.userData.crowds = scene.userData.crowds.filter((c) => c !== crowd);
    scene.remove(mine);
    scrap(mine);
  }
  function frame(ms) {
    if (stopped) return;
    requestAnimationFrame(frame);
    const had = canvas.parentNode === el;
    if (!holdCanvas(gfx, el)) {
      away = away || ms;
      if (ms - away > 600) stop();
      return;
    }
    if (!had) w = 0; // ほかの 画面の 大きさに なって いる
    away = 0;
    const gap = ms - last;
    const busy = drag || walk || Math.abs(aim.phi - phi) > 0.002 || Math.abs(aim.y - y) > 0.01 || Math.abs(zoomTo - zoom) > 0.004;
    if (pace.skip(ms, gap, busy)) return;
    last = ms;
    fit();
    update(Math.min(0.05, gap / 1000));
    draw(scene, world.sun, { w, h: ht, covers });
    if (pace.drew(gap, busy)) w = 0; // 細かさが かわった
  }

  await prepare(gfx, scene, cam, world.sun);
  el.append(layer);
  // 用意して いる 間に ほかの 画面へ 行って いたら、板は 取らない（つぎに 開いた ときに 描く）
  if (el.isConnected) {
    el.prepend(canvas);
    fit();
    update(0.016);
    draw(scene, world.sun, { w, h: ht, covers });
  }
  requestAnimationFrame(frame);

  // いちばん近い 回り方で、その マスの 前へ
  function goTo(a, instant = false) {
    const d = a - aim.phi;
    // 高さの ちがう 段へは、道を ぐるぐる 回らず、近い 向きへ 回りながら 上がる
    const turn = Math.abs(d) > Math.PI * 1.2 ? wrap(d) : d;
    aim = { phi: aim.phi + turn, y: clampY(trail.height(a)) };
    coast = { phi: 0, y: 0 };
    if (instant) {
      phi = aim.phi;
      y = aim.y;
    }
  }
  return {
    on,
    get zone() {
      return zoneNow;
    },
    get stopped() {
      return stopped;
    },
    frame(rect, instant = false) {
      want = rect ? { ...rect } : null;
      if (instant && rect) reg = { ...rect };
    },
    // ホームの 紙と 下の ボタンの ばしょ [{x, y, w, h}]
    cover(list) {
      covers = list;
    },
    // 地図（動かせる）か、ホーム（主人公に 寄る）か
    mode(m, instant = false) {
      live = m === "map";
      if (live) covers = null;
      zoomTo = live ? 1 : 0.46;
      if (instant) zoom = zoomTo;
      layer.classList.toggle("is-off", !live);
    },
    goTo: (i, instant) => goTo(trail.stops[i], instant),
    goGrade(g) {
      const i = nodes.findIndex((n) => n.grade === g);
      if (i >= 0) goTo(trail.stops[Math.min(nodes.length - 1, i + 1)]);
    },
    standAt(i) {
      heroA = trail.stops[i];
      walk = null;
    },
    // さわると とびはねる
    hop() {
      if (hopT > 0) return;
      hopT = 0.7;
      me?.joy();
      pal?.joy();
      const q = trail.point(heroA, 0.1, 1.2);
      sparks.burst(V(q.x, q.y, q.z), 12, 1.8, ["#ffd84f", "#ff9bc4", "#8fd8ff"], 0.07);
    },
    // 主人公を その マスまで 歩かせる（長い 道は 早足）
    walkTo(i) {
      const to = trail.stops[i];
      if (Math.abs(to - heroA) < 0.01) return;
      const far = Math.abs(to - heroA) * trail.radius(heroA);
      // 遠すぎるときは、手前まで とんでから 歩く
      const from = far > 14 ? to - Math.sign(to - heroA) * (8 / trail.radius(to)) : heroA;
      walk = { from, to, t: 0, len: Math.min(1.1, 0.35 + Math.min(far, 14) * 0.07) };
      heroA = from;
    },
    stop,
  };
}
