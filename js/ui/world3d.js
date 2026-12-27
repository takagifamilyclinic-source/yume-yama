// 3Dの けしき（たたかい・山の地図）で 共通に使う 道具：キャラの読みこみ・材料・星の粒・描く道具。
import * as T from "../vendor/three-lite.js";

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
function soften(geo) {
  const p = geo.attributes.position;
  const ix = geo.index;
  const n = ix ? ix.count : p.count;
  const at = (i) => (ix ? ix.getX(i) : i);
  geo.computeBoundingBox();
  const s = geo.boundingBox.getSize(V(0, 0, 0));
  const unit = 4000 / Math.max(s.x, s.y, s.z);
  const spot = new Map();
  const keyOf = (i) =>
    `${Math.round(p.getX(i) * unit)},${Math.round(p.getY(i) * unit)},${Math.round(p.getZ(i) * unit)}`;
  const own = new Float32Array(p.count * 3);
  const a = V(0, 0, 0);
  const b = V(0, 0, 0);
  const c = V(0, 0, 0);
  for (let i = 0; i < n; i += 3) {
    const t = [at(i), at(i + 1), at(i + 2)];
    a.fromBufferAttribute(p, t[0]);
    b.fromBufferAttribute(p, t[1]).sub(a);
    c.fromBufferAttribute(p, t[2]).sub(a);
    const f = b.clone().cross(c); // 長さ＝面の 広さ
    if (!(f.lengthSq() > 0)) continue;
    for (const v of t) {
      own[v * 3] += f.x;
      own[v * 3 + 1] += f.y;
      own[v * 3 + 2] += f.z;
      const k = keyOf(v);
      if (!spot.has(k)) spot.set(k, []);
      spot.get(k).push(f);
    }
  }
  const out = new Float32Array(p.count * 3);
  for (let v = 0; v < p.count; v++) {
    a.set(own[v * 3], own[v * 3 + 1], own[v * 3 + 2]).normalize();
    b.set(0, 0, 0);
    for (const f of spot.get(keyOf(v)) ?? []) if (f.dot(a) > 0.34 * f.length()) b.add(f);
    (b.lengthSq() > 0 ? b : b.set(0, 1, 0)).normalize();
    out.set([b.x, b.y, b.z], v * 3);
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
          soften(o.geometry);
          o.material.flatShading = false; // 法線の ない モデルは 読みこみで 面ごとの 影に されている
          o.material.needsUpdate = true;
        });
        g.scene.rotation.y = TURN[name] ?? 0;
        turned.add(g.scene);
        const made = { solid: true, scene: turned };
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

// 足もとを原点に、高さ height・正面 +z でそろえる
export function makeActor(src, height, maxWidth = height * 1.35) {
  const root = new T.Group(); // 位置と向き
  const body = new T.Group(); // のびちぢみ・かたむき
  root.add(body);
  const mats = [];
  if (src.solid) {
    const inner = src.scene.clone(true);
    inner.updateMatrixWorld(true);
    const box = new T.Box3().setFromObject(inner);
    const size = box.getSize(V(0, 0, 0));
    const mid = box.getCenter(V(0, 0, 0));
    const k = Math.min(height / size.y, maxWidth / Math.max(size.x, size.z));
    inner.scale.multiplyScalar(k);
    inner.position.set(-mid.x * k, -box.min.y * k, -mid.z * k);
    inner.traverse((o) => {
      if (!o.isMesh) return;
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
    glow: mats[0]?.emissiveIntensity ?? 0,
  };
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
  const c = new T.Color();
  for (let i = 0; i < max; i++) mesh.setColorAt(i, c.set("#ffffff"));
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
      mesh.setColorAt(next, c.set(color));
      mesh.instanceColor.needsUpdate = true;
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
    step(dt) {
      for (let i = 0; i < max; i++) {
        const s = list[i];
        if (s.life > 0) {
          s.life -= dt;
          s.vy -= s.grav * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.z += s.vz * dt;
          if (s.y < 0.05 && s.vy < 0 && s.grav > 0) {
            s.y = 0.05;
            s.vy *= -0.45;
          }
          s.spin += dt * 7;
        }
        const k =
          s.life > 0 ? s.size * Math.min(1, (s.life / s.full) * 2.2) : 0;
        o.position.set(s.x ?? 0, s.y ?? -9, s.z ?? 0);
        o.rotation.set(0, s.spin ?? 0, (s.spin ?? 0) * 0.7);
        o.scale.setScalar(Math.max(0.0001, k));
        o.updateMatrix();
        mesh.setMatrixAt(i, o.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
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
  shared = { r, canvas, ratio: Math.min(1.5, window.devicePixelRatio || 1) };
  return shared;
}
