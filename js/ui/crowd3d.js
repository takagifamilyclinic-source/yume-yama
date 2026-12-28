// 3Dの 飾り（花・木・岩・石…）を 軽く 描く 道具。
// 飾りは 何千こも ある。見えない 山の うら側や 紙の 下まで 毎コマ 描くと、iPhone では 重い。
// 場所ごとの「ます」に 分けて おき、うつる ますの 分だけを 前に つめて 描く（描く 命令の 数は ふえない）。
import * as T from "../vendor/three-lite.js";
import { many } from "./world3d.js";

const TAU = Math.PI * 2;

// ---- 形 ----
// 同じ 所の 点を 1つに まとめる（まるい 形は、面ごとに 点を 持つと 6倍 重い）。絵を はらない 形だけに 使う
export function weld(geo) {
  const p = geo.attributes.position;
  const n = geo.attributes.normal;
  const at = new Map();
  const index = [];
  const pos = [];
  const nor = [];
  for (let i = 0; i < p.count; i++) {
    const v = [p.getX(i), p.getY(i), p.getZ(i)];
    const key = v.map((x) => Math.round(x * 1e4)).join();
    if (!at.has(key)) {
      at.set(key, pos.length / 3);
      pos.push(...v);
      nor.push(n.getX(i), n.getY(i), n.getZ(i));
    }
    index.push(at.get(key));
  }
  geo.dispose();
  return shapeOf(pos, nor, index);
}
function shapeOf(pos, nor, index) {
  const out = new T.BufferGeometry();
  out.setAttribute("position", new T.BufferAttribute(new Float32Array(pos), 3));
  out.setAttribute("normal", new T.BufferAttribute(new Float32Array(nor), 3));
  out.setIndex(index);
  return out;
}
export const roundBall = (detail) => weld(new T.IcosahedronGeometry(1, detail));
// 上から 見る 小さな まる。見えない 底は 作らない。n … まわりの 角の 数
const dome = (n) => new T.SphereGeometry(1, n, 3, 0, TAU, 0, Math.PI * 0.75);
// まめつぶ：画面で 3ドットも ない 時の かわり（角が 少ない 分、すこし 太らせて 同じ 広さに 見せる）
const speck = () => new T.SphereGeometry(1.1, 5, 2);

// 同じ 形を いくつか ならべて、1つの 形に する。list … [{x, y, z, s | sx, sy, sz}]
export function fuse(geo, list) {
  const p = geo.attributes.position;
  const n = geo.attributes.normal;
  const pos = [];
  const nor = [];
  const index = [];
  list.forEach((q, k) => {
    const [a, b, c] = [q.sx ?? q.s ?? 1, q.sy ?? q.s ?? 1, q.sz ?? q.s ?? 1];
    for (let i = 0; i < p.count; i++) {
      pos.push(p.getX(i) * a + q.x, p.getY(i) * b + q.y, p.getZ(i) * c + q.z);
      const v = [n.getX(i) / a, n.getY(i) / b, n.getZ(i) / c];
      const l = Math.hypot(...v) || 1;
      nor.push(v[0] / l, v[1] / l, v[2] / l);
    }
    for (let i = 0; i < geo.index.count; i++) index.push(geo.index.getX(i) + k * p.count);
  });
  return shapeOf(pos, nor, index);
}
const five = Array.from({ length: 5 }, (_, i) => {
  const b = (i / 5) * TAU;
  return { x: Math.cos(b) * 1.2, y: 0, z: Math.sin(b) * 1.2, sx: 1, sy: 0.45, sz: 1 };
});

// 遠くて 小さい 時の あらい 形に かえる さかい目（1の 長さが 画面で 何ドットか）
const TINY = 26; // 花・石・葉：半径 0.1 が 2〜3ドット
export const LOOKS = {
  // 花びら 5まいで 1つの 形（1まいずつ ならべるより、ずっと 軽い）
  petals: (n = 8) => ({ geo: fuse(dome(n), five), rough: fuse(speck(), five), under: TINY }),
  heart: (n = 8) => ({ geo: dome(n), rough: speck(), under: TINY }),
  pebble: (n = 8) => ({ geo: new T.SphereGeometry(1, n, n - 2), rough: speck(), under: TINY }),
  // 木の 葉の まるい かたまり
  puff: () => ({ geo: roundBall(2), rough: roundBall(1), under: 10 }),
};

// ---- うつる 分だけ ----
const TALL = 3; // いちばん 高い 木。これだけの 影が、画面の 外からも うつりこむ
const SLACK = 0.12; // カメラが これより 少し しか 動いて いない 時は、数えなおさない
//   cellOf(飾り) … ますの 番号
//   hidden(目, 玉) … 何かの かげに かくれて、ぜったいに 見えないか（玉 … {x, y, z, r}）
//   parent … 入れる 所（ふだんは scene）
export function makeCrowd(scene, cellOf, { hidden = () => false, parent = scene } = {}) {
  const sets = [];
  const cells = new Map(); // 番号 → {box, x, y, z, r, px}。px … 1の 長さが 画面で 何ドットか（0 は 見えない）
  const sides = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
  const before = { eye: null, view: null, covers: null };
  const tip = { x: 0, y: 0, z: 0, r: 0 }; // 影の 先
  let m4 = null;

  function moved(cam, covers) {
    const { elements: v } = m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    const far = before.view && v.some((x, i) => Math.abs(x - before.view[i]) > (i > 11 ? 0.2 : 0.004));
    if (before.view && !far && covers === before.covers && cam.position.distanceTo(before.eye) < SLACK) return false;
    before.view = v.slice();
    before.eye = cam.position.clone();
    before.covers = covers;
    return true;
  }
  // 玉 c が、紙の まど どれかの 中に すっぽり 入るか
  function under(c, { w, h, covers }, focal, eye) {
    const e = before.view;
    const z = e[3] * c.x + e[7] * c.y + e[11] * c.z + e[15]; // カメラからの 奥行き
    if (z < c.r + 0.5) return false;
    const x = ((e[0] * c.x + e[4] * c.y + e[8] * c.z + e[12]) / z + 1) * 0.5 * w;
    const y = (1 - (e[1] * c.x + e[5] * c.y + e[9] * c.z + e[13]) / z) * 0.5 * h;
    // はしの ほうほど 大きく うつる
    const r = ((c.r * focal) / (z - c.r)) * (Math.hypot(c.x - eye.x, c.y - eye.y, c.z - eye.z) / z);
    return covers.some((q) => x - r > q.x && x + r < q.x + q.w && y - r > q.y && y + r < q.y + q.h);
  }

  const crowd = {
    all: false, // true … ぜんぶ 細かく 描く（見くらべる 試験用）
    cells,
    sets,
    // look … 形（geo）か、LOOKS の {geo, rough, under}
    add(look, material, list, shadow = false) {
      const { geo, rough = null, under: limit = 0 } = look.attributes ? { geo: look } : look;
      geo.computeBoundingSphere();
      const reach = geo.boundingSphere.center.length() + geo.boundingSphere.radius;
      const groups = new Map();
      for (const p of list) {
        const k = cellOf(p);
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k).push(p);
        if (!cells.has(k)) cells.set(k, { box: [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], px: 1e9 });
        const c = cells.get(k);
        const r = reach * Math.max(p.sx ?? p.s ?? 1, p.sy ?? p.s ?? 1, p.sz ?? p.s ?? 1);
        [p.x, p.y, p.z].forEach((v, i) => {
          c.box[i] = Math.min(c.box[i], v - r);
          c.box[i + 3] = Math.max(c.box[i + 3], v + r);
        });
        const [x0, y0, z0, x1, y1, z1] = c.box;
        Object.assign(c, { x: (x0 + x1) / 2, y: (y0 + y1) / 2, z: (z0 + z1) / 2, r: Math.hypot(x1 - x0, y1 - y0, z1 - z0) / 2 });
      }
      const spans = [];
      const sorted = [];
      for (const [k, g] of groups) {
        spans.push({ c: cells.get(k), from: sorted.length, to: sorted.length + g.length, kind: -1 });
        sorted.push(...g);
      }
      // 0 … 細かい 形、1 … あらい 形
      const meshes = [geo, rough].filter(Boolean).map((g) => {
        const mesh = many(parent, g, material, sorted, shadow);
        mesh.frustumCulled = false; // うつるか どうかは 自分で 決める
        for (const a of [mesh.instanceMatrix, mesh.instanceColor]) a?.setUsage(T.DynamicDrawUsage);
        return mesh;
      });
      const full = [meshes[0].instanceMatrix, meshes[0].instanceColor].map((a) => a?.array.slice());
      sets.push({ meshes, spans, full, limit });
      return meshes[0];
    },
    // 毎コマ よぶ。カメラが 動いた 時だけ 数えなおし、かわった ますの ある 飾りだけ つめなおす
    look(cam, lamp, screen) {
      m4 ??= cam.projectionMatrix.clone();
      if (!moved(cam, screen.covers) && !this.all) return;
      const e = before.view;
      const eye = cam.position;
      [[0, 1], [0, -1], [1, 1], [1, -1]].forEach(([i, s], k) => {
        const p = sides[k];
        for (let j = 0; j < 4; j++) p[j] = e[j * 4 + 3] + s * e[j * 4 + i];
        const l = Math.hypot(p[0], p[1], p[2]);
        for (let j = 0; j < 4; j++) p[j] /= l;
      });
      const focal = (cam.projectionMatrix.elements[5] * screen.h) / 2;
      // 影の のびる 向き（高さ TALL の 分）
      const s = lamp.position;
      const g = lamp.target.position;
      const k = TALL / Math.max(0.2, s.y - g.y);
      const sh = [(g.x - s.x) * k, -TALL, (g.z - s.z) * k];
      for (const c of cells.values()) {
        Object.assign(tip, { x: c.x + sh[0], y: c.y + sh[1], z: c.z + sh[2], r: c.r });
        const inside = sides.every((p) => {
          const d = p[0] * c.x + p[1] * c.y + p[2] * c.z + p[3];
          return Math.max(d, d + p[0] * sh[0] + p[1] * sh[1] + p[2] * sh[2]) > -(c.r + SLACK * 2);
        });
        const seen =
          this.all ||
          (inside && !hidden(eye, c) && !(screen.covers?.length && under(c, screen, focal, eye) && under(tip, screen, focal, eye)));
        c.px = seen ? focal / Math.max(0.5, Math.hypot(c.x - eye.x, c.y - eye.y, c.z - eye.z) - c.r) : 0;
      }
      for (const set of sets) {
        let changed = false;
        for (const q of set.spans) {
          // さかい目で ちらちら しない ように、もどる 時は すこし 近づいてから
          const kind = !q.c.px ? -1 : set.meshes[1] && !this.all && q.c.px < set.limit * (q.kind === 1 ? 1.15 : 1) ? 1 : 0;
          if (kind !== q.kind) changed = true;
          q.kind = kind;
        }
        if (changed) pack(set);
      }
    },
  };
  function pack({ meshes, spans, full }) {
    const n = [0, 0];
    for (const { from, to, kind } of spans) {
      if (kind < 0) continue;
      const m = meshes[kind];
      m.instanceMatrix.array.set(full[0].subarray(from * 16, to * 16), n[kind] * 16);
      if (full[1]) m.instanceColor.array.set(full[1].subarray(from * 3, to * 3), n[kind] * 3);
      n[kind] += to - from;
    }
    meshes.forEach((m, i) => {
      m.count = n[i];
      m.visible = n[i] > 0;
      if (!n[i]) return;
      for (const [a, size] of [[m.instanceMatrix, 16], [m.instanceColor, 3]]) {
        if (!a) continue;
        a.clearUpdateRanges();
        a.addUpdateRange(0, n[i] * size);
        a.needsUpdate = true;
      }
    });
  }
  (scene.userData.crowds ??= []).push(crowd);
  return crowd;
}
