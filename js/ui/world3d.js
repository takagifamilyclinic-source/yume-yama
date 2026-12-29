// 3Dの けしき（たたかい・山の地図）で 共通に使う 道具：キャラの読みこみ・材料・星の粒・描く道具。
import * as T from "../vendor/three-lite.js";
import { freshPace } from "./pace.js";
import { liven, nakamaSize } from "./nakama3d.js";
import { liveFoe } from "./foe3d.js";
import { liveHero } from "./hero3d.js";

// 立体のモデル（assets/models/<名前>.glb）が ある 絵。tools/nendo/ で 作り、ほねを hero3d.js・foe3d.js・nakama3d.js が 動かす。
// 読めなかった ときは、切り絵の 板を 立てる。
const MODELS = new Set([
  ...["p1", "p2"].flatMap((p) => [1, 2, 3, 4].map((n) => `hero-${p}-${n}`)),
  ...["g1", "g2", "g5", "g6"].flatMap((g) => [`enemy-${g}-kanji`, `enemy-${g}-math`]),
  ...["g3", "g4"].flatMap((g) => ["kanji", "math", "rika", "shakai"].map((x) => `enemy-${g}-${x}`)),
  ...[1, 2, 3, 4, 5, 6].map((g) => `boss-g${g}`),
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `nakama-${n}`),
]);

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

// ---- キャラの読みこみ（1度読んだら、しばらく使い回す） ----
const cache = new Map();
const gltf = new T.GLTFLoader();
const pictures = new T.TextureLoader();

// 使った ものを いちばん 新しい 所へ。多く なったら、古くて いま 立って いない ものから わすれる（スマホの メモリの ため）
const KEEP = 12;
function keep(name, src) {
  cache.delete(name);
  cache.set(name, src);
  for (const [old, x] of [...cache]) {
    if (cache.size <= KEEP) break;
    if (old === name || x.busy > 0) continue;
    cache.delete(old);
    const maps = x.tex ? [x.tex] : [];
    x.scene?.traverse((o) => {
      o.geometry?.dispose();
      if (o.material?.map) maps.push(o.material.map);
    });
    for (const tex of maps) tex.dispose();
    // 読んだ すぐ あとに 立つ ことも あるので、もとの 絵は すこし 待ってから 手ばなす
    setTimeout(() => x.busy > 0 || maps.forEach((tex) => tex.image?.close?.()), 8000);
  }
  return src;
}

async function read(name) {
  try {
    if (MODELS.has(name)) {
      const g = await gltf.loadAsync(`./assets/models/${name}.glb`);
      // tall … 体の 高さ（ぼうしや つえを 入れない）。書いて ない モデルは、はしから はしまでで 合わせる
      return keep(name, { solid: true, name, scene: g.scene, tall: g.asset.extras?.takasa, busy: 0 });
    }
  } catch {
    /* モデルが読めなければ、下の切り絵にする */
  }
  try {
    const tex = await pictures.loadAsync(`./assets/${name}.webp`);
    tex.colorSpace = T.SRGBColorSpace;
    return keep(name, { solid: false, tex, busy: 0 });
  } catch {
    return null; // つぎの候補へ
  }
}

const coming = new Map(); // いま 読んで いる もの（同じ ものを 2回 読まない）
export async function loadActor(names) {
  for (const name of names) {
    if (cache.has(name)) return keep(name, cache.get(name));
    if (!coming.has(name)) coming.set(name, read(name).finally(() => coming.delete(name)));
    const src = await coming.get(name);
    if (src) return src;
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
    if (o.userData.src) {
      o.userData.src.busy -= 1; // けしきから いなく なった
      o.userData.src = null;
    }
  });
}

// 足もとを原点に、高さ height・正面 +z でそろえる
export function makeActor(src, height, maxWidth = height * 1.35) {
  const root = new T.Group(); // 位置と向き
  root.userData.src = src;
  src.busy += 1;
  const body = new T.Group(); // のびちぢみ・かたむき
  root.add(body);
  const mats = [];
  let bones = null;
  let unit = 1; // モデルの 1が、けしきの いくつ分か
  if (src.solid) {
    const { made: inner, bones: own } = copyOf(src.scene);
    bones = own;
    inner.updateMatrixWorld(true);
    // ほねの ある モデルの 大きさは、点を 1つずつ 数えず、形の 箱から もとめる（スマホで 引っかからない ように）
    let skin = null;
    inner.traverse((o) => (skin ??= o.isSkinnedMesh ? o : null));
    const box = skin
      ? skin.geometry.boundingBox.clone().applyMatrix4(skin.skeleton.bones[0].matrixWorld.clone().multiply(skin.skeleton.boneInverses[0]))
      : new T.Box3().setFromObject(inner);
    const size = box.getSize(V(0, 0, 0));
    const mid = box.getCenter(V(0, 0, 0));
    unit = src.tall ? height / src.tall : Math.min(height / size.y, maxWidth / Math.max(size.x, size.z));
    inner.scale.multiplyScalar(unit);
    if (src.tall) inner.position.set(0, 0, 0); // 足もとの まん中に、体の じくが 来る
    else inner.position.set(-mid.x * unit, -box.min.y * unit, -mid.z * unit);
    inner.traverse((o) => {
      if (!o.isMesh) return;
      if (o.isSkinnedMesh) {
        o.boundingSphere = o.geometry.boundingSphere.clone();
        o.boundingSphere.center.copy(mid);
        o.boundingSphere.radius = size.length() * 0.85; // とんだり はねたり しても、画面の はしで 消えない ように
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
  const made = {
    root,
    body,
    mats,
    height,
    unit,
    solid: src.solid,
    name: src.name,
    bones,
    glow: mats[0]?.emissiveIntensity ?? 0,
  };
  // live … 動かす 道具（puppet3d.js）。平らな 絵（モデルが 読めなかった とき）は null
  made.live = liven(made) ?? liveFoe(made) ?? liveHero(made);
  return made;
}

// なかま：動物ごとの 大きさで 立たせる
export const makeNakama = (src, height) => makeActor(src, height * nakamaSize(src.name), src.solid ? height * 1.7 : undefined);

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
async function compile(gfx, what, cam, scene) {
  const made = gfx.r.compileAsync(what, cam, scene);
  for (const p of gfx.r.info.programs)
    if (!kept.has(p)) {
      kept.add(p);
      p.usedTimes += 1; // three.js は、使う 材料が 0に なった ものを 捨てる。1つ 多く 数えて おく
    }
  await Promise.race([made, new Promise((ok) => setTimeout(ok, 5000))]);
}
export async function prepare(gfx, scene, cam, lamp) {
  lamp.castShadow = gfx.shade;
  await compile(gfx, scene, cam);
}
// あとから けしきに 入る キャラ：したくが すむまで 見せない
export async function joinLater(gfx, scene, cam, root) {
  root.visible = false;
  await compile(gfx, root, cam, scene);
  root.visible = true;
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
