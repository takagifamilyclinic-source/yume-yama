// 3Dの けしき（たたかい・山の地図）で 共通に使う 道具：キャラの読みこみ・材料・星の粒・描く道具。
import * as T from "../vendor/three-lite.js";
import { freshPace } from "./pace.js";
import { liven, nakamaSize } from "./nakama3d.js";

// 立体のモデル（assets/models/<名前>.glb）がある絵。無い絵は、切り絵の板を立てる。
const MODELS = new Set([
  "hero-p1-1",
  "hero-p2-1",
  "enemy-g1-kanji",
  "enemy-g1-math",
  "enemy-g3-kanji",
  "enemy-g3-math",
  "enemy-g3-rika",
  "enemy-g3-shakai",
  "boss-g1",
  "boss-g3",
  // なかま（tools/nakama/ で 作る。ほねが 入って いて、js/ui/nakama3d.js が 動かす）
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `nakama-${n}`),
]);
// 立体化したままだと正面がばらばらなので、+z を向くように回す角度
const TURN = {
  "enemy-g1-math": -1.57,
  "enemy-g1-kanji": 0.8,
  "enemy-g3-shakai": 1.1, // せなかの 町も 見えるように、すこし ななめ
  "boss-g1": 3.14,
  "boss-g3": 0.2,
};

export const THEMES = {
  1: {
    sky: ["#58b7f5", "#d9f3ff"],
    grass: "#8fd65a",
    far: "#6fc07a",
    leaf: ["#5fc06a", "#86d06a", "#ffb3cf"],
    roof: ["#ff7f8e", "#5aa9ea"],
  },
  2: {
    sky: ["#57a8f2", "#ffe9d6"],
    grass: "#9bd95f",
    far: "#7bc48f",
    leaf: ["#ffa6c6", "#ffc2d8", "#7fcf7a"],
    roof: ["#ff9b52", "#8c7cf0"],
  },
  3: {
    sky: ["#3fa4f0", "#dff6ff"],
    grass: "#7fd05c",
    far: "#5fb488",
    leaf: ["#48b66a", "#79cc5c", "#ffd25a"],
    roof: ["#ff6f61", "#3f9be0"],
  },
  4: {
    sky: ["#4c8fe8", "#ffe6c4"],
    grass: "#b5cf55",
    far: "#a3b05e",
    leaf: ["#ff9a4a", "#f2c53d", "#e8693f"],
    roof: ["#7a6cf0", "#e85d75"],
  },
  5: {
    sky: ["#6f7fe8", "#ffd9e6"],
    grass: "#7fcfa0",
    far: "#6a9fc0",
    leaf: ["#58b8a4", "#8fd0e0", "#b99cf0"],
    roof: ["#ffb545", "#6d8cf5"],
  },
  6: {
    sky: ["#4a5fd0", "#ffcfa8"],
    grass: "#9cc46a",
    far: "#8a86b8",
    leaf: ["#e8884a", "#d65f6a", "#f0c050"],
    roof: ["#f2b632", "#b05ae0"],
  },
};
export const BOLT = { p1: "#4cc9ff", p2: "#ff7fc4" };

export const V = (x, y, z) => new T.Vector3(x, y, z);
export const clamp = (x) => Math.min(1, Math.max(0, x));
export const outBack = (k) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
export const smooth = (k) => k * k * (3 - 2 * k);
export const yawTo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);

export function random(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

// ---- キャラの読みこみ（1度読んだら使い回す） ----
const cache = new Map();
const gltf = new T.GLTFLoader();
const pictures = new T.TextureLoader();

// 面を へらした モデルは 絵の つぎ目で 法線が 切れ、顔が かくかくする。
// 同じ場所に ある 面の 向きを 平均して なめらかにする（70度より 折れている 所は 角のまま）
export function soften(geo) {
  const p = geo.attributes.position;
  const ix = geo.index;
  const n = ix ? ix.count : p.count;
  geo.computeBoundingBox();
  const { min, max } = geo.boundingBox;
  const unit = 4000 / Math.max(max.x - min.x, max.y - min.y, max.z - min.z);
  const pos = new Float64Array(p.count * 3);
  for (let v = 0; v < p.count; v++) {
    pos[v * 3] = p.getX(v);
    pos[v * 3 + 1] = p.getY(v);
    pos[v * 3 + 2] = p.getZ(v);
  }
  // 同じ 場所の 点に 同じ 番号を つける
  const low = [min.x, min.y, min.z].map((x) => Math.round(x * unit));
  const spot = new Int32Array(p.count);
  const numbers = new Map();
  for (let v = 0; v < p.count; v++) {
    let key = 0;
    for (let k = 0; k < 3; k++) key = key * 4099 + Math.round(pos[v * 3 + k] * unit) - low[k];
    let id = numbers.get(key);
    if (id === undefined) numbers.set(key, (id = numbers.size));
    spot[v] = id;
  }
  // 面の 向き（長さ＝面の 広さ）と、場所ごとの 面の ならび
  const faces = Math.floor(n / 3);
  const f = new Float64Array(faces * 3);
  const long = new Float64Array(faces);
  const own = new Float32Array(p.count * 3);
  const from = new Int32Array(numbers.size + 1);
  const at = (i) => (ix ? ix.getX(i) : i);
  for (let i = 0; i < faces; i++) {
    const [a, b, c] = [at(i * 3) * 3, at(i * 3 + 1) * 3, at(i * 3 + 2) * 3];
    const [ux, uy, uz] = [pos[b] - pos[a], pos[b + 1] - pos[a + 1], pos[b + 2] - pos[a + 2]];
    const [vx, vy, vz] = [pos[c] - pos[a], pos[c + 1] - pos[a + 1], pos[c + 2] - pos[a + 2]];
    f[i * 3] = uy * vz - uz * vy;
    f[i * 3 + 1] = uz * vx - ux * vz;
    f[i * 3 + 2] = ux * vy - uy * vx;
    long[i] = Math.hypot(f[i * 3], f[i * 3 + 1], f[i * 3 + 2]);
    if (!(long[i] > 0)) continue;
    for (const v of [a, b, c]) {
      for (let k = 0; k < 3; k++) own[v + k] += f[i * 3 + k];
      from[spot[v / 3] + 1] += 1;
    }
  }
  for (let s = 0; s < numbers.size; s++) from[s + 1] += from[s];
  const list = new Int32Array(from[numbers.size]);
  const put = from.slice();
  for (let i = 0; i < faces; i++) if (long[i] > 0) for (let k = 0; k < 3; k++) list[put[spot[at(i * 3 + k)]]++] = i;
  const out = new Float32Array(p.count * 3);
  for (let v = 0; v < p.count; v++) {
    const [x, y, z] = [own[v * 3], own[v * 3 + 1], own[v * 3 + 2]];
    const l = Math.hypot(x, y, z) || 1;
    let [bx, by, bz] = [0, 0, 0];
    for (let q = from[spot[v]]; q < from[spot[v] + 1]; q++) {
      const i = list[q];
      if ((f[i * 3] * x + f[i * 3 + 1] * y + f[i * 3 + 2] * z) / l <= 0.34 * long[i]) continue;
      bx += f[i * 3];
      by += f[i * 3 + 1];
      bz += f[i * 3 + 2];
    }
    const m = Math.hypot(bx, by, bz);
    out.set(m > 0 ? [bx / m, by / m, bz / m] : [0, 1, 0], v * 3);
  }
  geo.setAttribute("normal", new T.BufferAttribute(out, 3));
}

export async function loadActor(names) {
  for (const name of names) {
    if (cache.has(name)) return cache.get(name);
    try {
      if (MODELS.has(name)) {
        const g = await gltf.loadAsync(`./assets/models/${name}.glb`);
        const turned = new T.Group();
        g.scene.traverse((o) => {
          if (!o.isMesh) return;
          if (o.geometry.attributes.normal) return;
          soften(o.geometry);
          o.material.flatShading = false; // 法線の ない モデルは 読みこみで 面ごとの 影に されている
          o.material.needsUpdate = true;
        });
        g.scene.rotation.y = TURN[name] ?? 0;
        turned.add(g.scene);
        const made = { solid: true, name, scene: turned };
        cache.set(name, made);
        return made;
      }
    } catch {
      /* モデルが読めなければ、下の切り絵にする */
    }
    try {
      const tex = await pictures.loadAsync(`./assets/${name}.webp`);
      tex.colorSpace = T.SRGBColorSpace;
      const made = { solid: false, tex };
      cache.set(name, made);
      return made;
    } catch {
      /* つぎの候補へ */
    }
  }
  return null;
}

// モデルの 写し。ほねが ある ものは、ほねも 写して つなぎ直す（しないと、もとの ほねに つながった まま 動かない）
function copyOf(scene) {
  const made = scene.clone(true);
  const [from, to] = [[], []];
  scene.traverse((o) => from.push(o));
  made.traverse((o) => to.push(o));
  let bones = null;
  to.forEach((o, i) => {
    if (!o.isSkinnedMesh) return;
    const { skeleton, bindMatrix } = from[i];
    const own = skeleton.clone();
    own.bones = skeleton.bones.map((b) => to[from.indexOf(b)]);
    o.bind(own, bindMatrix);
    bones = new Map(own.bones.map((b) => [b.name, b]));
  });
  return { made, bones };
}

// けしきや キャラを 片づける（形・材料・ほねの 表）。読みこんだ もとの モデルと 絵は のこる
export function scrap(root) {
  root.traverse((o) => {
    o.geometry?.dispose();
    for (const m of [].concat(o.material ?? [])) m.dispose();
    o.skeleton?.dispose();
  });
}

// 足もとを原点に、高さ height・正面 +z でそろえる
export function makeActor(src, height, maxWidth = height * 1.35) {
  const root = new T.Group(); // 位置と向き
  const body = new T.Group(); // のびちぢみ・かたむき
  root.add(body);
  const mats = [];
  let bones = null;
  if (src.solid) {
    const { made: inner, bones: own } = copyOf(src.scene);
    bones = own;
    inner.updateMatrixWorld(true);
    const box = new T.Box3().setFromObject(inner);
    const size = box.getSize(V(0, 0, 0));
    const mid = box.getCenter(V(0, 0, 0));
    const k = Math.min(height / size.y, maxWidth / Math.max(size.x, size.z));
    inner.scale.multiplyScalar(k);
    inner.position.set(-mid.x * k, -box.min.y * k, -mid.z * k);
    inner.traverse((o) => {
      if (!o.isMesh) return;
      if (o.isSkinnedMesh) {
        o.computeBoundingSphere();
        o.boundingSphere.radius *= 1.7; // とんだり はねたり しても、画面の はしで 消えない ように
      }
      o.castShadow = true;
      o.material = o.material.clone();
      o.material.metalness = 0;
      o.material.roughness = 0.62;
      if (o.material.map) {
        o.material.emissive = new T.Color("#ffffff");
        o.material.emissiveMap = o.material.map;
        o.material.emissiveIntensity = 0.28;
      }
      mats.push(o.material);
    });
    body.add(inner);
  } else {
    const w = (height * src.tex.image.width) / src.tex.image.height;
    const mat = new T.MeshStandardMaterial({
      map: src.tex,
      alphaTest: 0.5,
      side: T.DoubleSide,
      roughness: 1,
      emissive: "#ffffff",
      emissiveMap: src.tex,
      emissiveIntensity: 0.45,
    });
    const plate = new T.Mesh(new T.PlaneGeometry(w, height), mat);
    plate.position.y = height / 2;
    plate.castShadow = true;
    mats.push(mat);
    body.add(plate);
  }
  return {
    root,
    body,
    mats,
    height,
    solid: src.solid,
    name: src.name,
    bones,
    glow: mats[0]?.emissiveIntensity ?? 0,
  };
}

// なかま：動物ごとの 大きさで 立たせる。live … 動かす 道具（平らな 絵しか 読めなかった ときは null）
export function makeNakama(src, height) {
  const a = makeActor(src, height * nakamaSize(src.name), src.solid ? height * 1.7 : undefined);
  a.live = liven(a);
  return a;
}

export function mat(color, extra = {}) {
  return new T.MeshStandardMaterial({
    color,
    roughness: 0.82,
    metalness: 0,
    ...extra,
  });
}

export function many(scene, geo, material, list, shadow = false) {
  const m = new T.InstancedMesh(geo, material, list.length);
  const o = new T.Object3D();
  const c = new T.Color();
  list.forEach((p, i) => {
    o.position.set(p.x, p.y, p.z);
    o.rotation.set(p.rx ?? 0, p.ry ?? 0, p.rz ?? 0);
    o.scale.set(p.sx ?? p.s ?? 1, p.sy ?? p.s ?? 1, p.sz ?? p.s ?? 1);
    o.updateMatrix();
    m.setMatrixAt(i, o.matrix);
    if (p.c) m.setColorAt(i, c.set(p.c));
  });
  m.castShadow = shadow;
  m.receiveShadow = shadow;
  scene.add(m);
  return m;
}

// ---- 星やひかりの粒 ----
function starShape(r = 1) {
  const s = new T.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
    const k = i % 2 ? r * 0.48 : r;
    if (i) s.lineTo(Math.cos(a) * k, Math.sin(a) * k);
    else s.moveTo(Math.cos(a) * k, Math.sin(a) * k);
  }
  s.closePath();
  return s;
}
export const starGeo = (r, depth) => {
  const g = new T.ExtrudeGeometry(starShape(r), {
    depth,
    bevelEnabled: true,
    bevelSize: r * 0.14,
    bevelThickness: r * 0.14,
    bevelSegments: 2,
  });
  g.translate(0, 0, -depth / 2);
  return g;
};

export function makeSparks(scene, max = 150) {
  const mesh = new T.InstancedMesh(
    starGeo(1, 0.3),
    new T.MeshBasicMaterial({ toneMapped: false, fog: false }),
    max,
  );
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.frustumCulled = false;
  const list = Array.from({ length: max }, () => ({ life: 0 }));
  const o = new T.Object3D();
  for (let i = 0; i < max; i++) mesh.setColorAt(i, (list[i].tint = new T.Color("#ffffff")));
  mesh.instanceColor.setUsage(T.DynamicDrawUsage);
  mesh.visible = false;
  scene.add(mesh);
  let next = 0;
  return {
    add(p, v, size, life, color, grav = 6) {
      const s = list[next];
      Object.assign(s, {
        x: p.x,
        y: p.y,
        z: p.z,
        vx: v.x,
        vy: v.y,
        vz: v.z,
        size,
        life,
        full: life,
        grav,
        spin: Math.random() * 6,
      });
      s.tint.set(color);
      next = (next + 1) % max;
    },
    burst(p, count, speed, colors, size = 0.13) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const u = Math.random() * 1.6 - 0.5;
        const k = speed * (0.5 + Math.random() * 0.7);
        this.add(
          p,
          V(Math.cos(a) * k, u * k, Math.sin(a) * k),
          size * (0.6 + Math.random()),
          0.55 + Math.random() * 0.5,
          colors[i % colors.length],
        );
      }
    },
    // 生きて いる 粒だけを 前に つめて 描く
    step(dt) {
      let n = 0;
      for (const s of list) {
        if (!(s.life > 0)) continue;
        s.life -= dt;
        if (s.life <= 0) continue;
        s.vy -= s.grav * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.z += s.vz * dt;
        if (s.y < 0.05 && s.vy < 0 && s.grav > 0) {
          s.y = 0.05;
          s.vy *= -0.45;
        }
        s.spin += dt * 7;
        o.position.set(s.x, s.y, s.z);
        o.rotation.set(0, s.spin, s.spin * 0.7);
        o.scale.setScalar(Math.max(0.0001, s.size * Math.min(1, (s.life / s.full) * 2.2)));
        o.updateMatrix();
        mesh.setMatrixAt(n, o.matrix);
        mesh.setColorAt(n, s.tint);
        n += 1;
      }
      mesh.count = n;
      mesh.visible = n > 0;
      if (n) mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true;
    },
  };
}

// ---- 描く道具は1つだけ作って使い回す（iPadは同時に持てる数が少ない） ----
let shared = null;
export function getRenderer() {
  if (shared) return shared;
  const canvas = document.createElement("canvas");
  canvas.className = "battle-3d";
  canvas.setAttribute("aria-hidden", "true");
  const r = new T.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  r.toneMapping = T.NeutralToneMapping;
  r.outputColorSpace = T.SRGBColorSpace;
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFSoftShadowMap;
  r.shadowMap.autoUpdate = false; // 影は makeDraw が 決めて 描く
  r.debug.checkShaderErrors = false; // 出来ばえを たずねる たびに 止まるので、たずねない
  shared = { r, canvas, ...freshPace(Math.min(1.5, window.devicePixelRatio || 1)) };
  for (const k of ["pointerdown", "keydown"])
    window.addEventListener(k, () => (shared.touched = performance.now()), { capture: true, passive: true });
  return shared;
}

// 絵の 板（canvas）は 1まいだけ。いま 画面に 出て いる けしきが 持つ。返り値 … この コマを 描いて よいか
// （画面を すばやく 行き来すると、もう 見えない けしきが 板を 持ったままに なる。見えて いる ほうが 取りもどす）
export function holdCanvas({ canvas }, el) {
  if (!el.isConnected) return false;
  if (canvas.parentNode !== el) {
    if (canvas.isConnected) return false;
    el.prepend(canvas);
  }
  return true;
}

// 描く 前の したく：光や 影の 計算の しかた（シェーダー）を、画面を 止めずに 先に 作って おく。
// いちど 作った ものは 捨てない。画面を 行き来する たびに 作り直すと、そのたびに 引っかかる。
const kept = new Set();
export async function prepare(gfx, scene, cam, lamp) {
  lamp.castShadow = gfx.shade;
  const made = gfx.r.compileAsync(scene, cam);
  for (const p of gfx.r.info.programs)
    if (!kept.has(p)) {
      kept.add(p);
      p.usedTimes += 1; // three.js は、使う 材料が 0に なった ものを 捨てる。1つ 多く 数えて おく
    }
  await Promise.race([made, new Promise((ok) => setTimeout(ok, 5000))]);
}

// 1コマ 描く。影は 1秒に 30回まで 描きなおす（見分けは つかない）
//   lamp … 影を つくる 光　　screen … {w, h, covers: 上に のって いる 紙の まど}（crowd3d.js が、見えない 飾りを はぶく）
export function makeDraw(gfx, cam) {
  let shadeAt = -99;
  let last = null;
  return (scene, lamp, screen) => {
    if (lamp.castShadow !== gfx.shade) lamp.castShadow = gfx.shade;
    cam.updateMatrixWorld();
    for (const c of scene.userData.crowds ?? []) c.look(cam, lamp, screen);
    const now = performance.now();
    if (scene !== last || now - shadeAt > 24) {
      gfx.r.shadowMap.needsUpdate = true;
      shadeAt = now;
      last = scene;
    }
    // いまの three.js（r170）は、影を 描かない コマでは、形が 消されて いても 送り直さない。コマの 数を 先に 1つ 進めて、
    // かならず たしかめさせる（しないと、ほかの 画面が 片づけた 形を 使う 主人公が、消えたままに なる）
    gfx.r.info.render.frame += 1;
    gfx.r.render(scene, cam);
  };
}
