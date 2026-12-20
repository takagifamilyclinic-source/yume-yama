// バトルの3Dの舞台。見せ方だけで、出題・採点・体力の数え方には関わらない。
// 読みこみに失敗したときや WebGL が使えない端末では null を返し、今までの平らな絵のまま遊べる。
import * as T from "../vendor/three-lite.js";

// 立体のモデル（assets/models/<名前>.glb）がある絵。無い絵は、切り絵の板を立てる。
const MODELS = new Set([
  "hero-p1-1",
  "hero-p2-1",
  "enemy-g1-kanji",
  "enemy-g1-math",
  "enemy-g3-kanji",
  "enemy-g3-math",
  "boss-g1",
  "boss-g3",
]);
// 立体化したままだと正面がばらばらなので、+z を向くように回す角度
const TURN = { "enemy-g1-math": -1.57, "enemy-g1-kanji": 0.8, "boss-g1": 3.14, "boss-g3": 0.2 };

const THEMES = {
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
const BOLT = { p1: "#4cc9ff", p2: "#ff7fc4" };

const HERO = new T.Vector3(-1.75, 0, 1.15);
const ENEMY = new T.Vector3(1.7, 0, -0.75);
const V = (x, y, z) => new T.Vector3(x, y, z);
const clamp = (x) => Math.min(1, Math.max(0, x));
const outBack = (k) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
const smooth = (k) => k * k * (3 - 2 * k);
const yawTo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);

function random(seed) {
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

async function loadActor(names) {
  for (const name of names) {
    if (cache.has(name)) return cache.get(name);
    try {
      if (MODELS.has(name)) {
        const g = await gltf.loadAsync(`./assets/models/${name}.glb`);
        const turned = new T.Group();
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
function makeActor(src, height, maxWidth = height * 1.35) {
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

// ---- けしき ----
const hillAt = (x, z) => {
  const r = Math.hypot(x, z * 0.9);
  const out = smooth(clamp((r - 6.5) / 14));
  return (
    out *
    (1.1 +
      0.9 * Math.sin(x * 0.23 + 1.3) * Math.cos(z * 0.19) +
      0.5 * Math.sin(x * 0.11 - z * 0.13))
  );
};

function mat(color, extra = {}) {
  return new T.MeshStandardMaterial({
    color,
    roughness: 0.82,
    metalness: 0,
    ...extra,
  });
}

function many(scene, geo, material, list, shadow = false) {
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

function buildWorld(scene, th, seed) {
  const rnd = random(seed);
  const moving = [];
  const pick = (a) => a[Math.floor(rnd() * a.length)];

  // 空
  const cv = document.createElement("canvas");
  cv.width = 4;
  cv.height = 256;
  const g2 = cv.getContext("2d");
  const grad = g2.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, th.sky[0]);
  grad.addColorStop(0.52, th.sky[1]);
  grad.addColorStop(1, th.sky[1]);
  g2.fillStyle = grad;
  g2.fillRect(0, 0, 4, 256);
  const skyTex = new T.CanvasTexture(cv);
  skyTex.colorSpace = T.SRGBColorSpace;
  const sky = new T.Mesh(
    new T.SphereGeometry(90, 24, 16),
    new T.MeshBasicMaterial({
      map: skyTex,
      side: T.BackSide,
      fog: false,
      toneMapped: false,
    }),
  );
  scene.add(sky);
  scene.fog = new T.Fog(th.sky[1], 24, 88);

  // 地面：しまもようの草はら（奥行きが分かりやすい）
  const geo = new T.PlaneGeometry(130, 110, 130, 110);
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, 0, -28);
  const pos = geo.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const near = new T.Color(th.grass);
  const lite = near.clone().lerp(new T.Color("#fffbd0"), 0.2);
  const far = new T.Color(th.far);
  const c = new T.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    pos.setY(i, hillAt(x, z));
    c.copy(near)
      .lerp(lite, 0.5 + 0.5 * Math.sin((z + x * 0.35) * 1.5))
      .lerp(far, smooth(clamp((-z - 8) / 40)));
    col.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute("color", new T.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  const ground = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }),
  );
  ground.receiveShadow = true;
  scene.add(ground);

  // 道：手前から、ゆめのやまへ
  const way = new T.CatmullRomCurve3([
    V(-4.5, 0, 9),
    V(-1.2, 0, 3.4),
    V(0.4, 0, -0.4),
    V(-1.6, 0, -6),
    V(2.6, 0, -13),
    V(0.5, 0, -22),
    V(6, 0, -33),
  ]);
  const n = 90;
  const verts = [];
  const faces = [];
  for (let i = 0; i <= n; i++) {
    const p = way.getPointAt(i / n);
    const d = way.getTangentAt(i / n);
    const w = 1.15 + 0.12 * Math.sin(i * 1.7);
    for (const side of [-1, 1]) {
      const x = p.x - d.z * w * side;
      const z = p.z + d.x * w * side;
      verts.push(x, hillAt(x, z) + 0.035, z);
    }
    if (i < n)
      faces.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  const road = new T.BufferGeometry();
  road.setAttribute(
    "position",
    new T.BufferAttribute(new Float32Array(verts), 3),
  );
  road.setIndex(faces);
  road.computeVertexNormals();
  const roadMesh = new T.Mesh(road, mat("#f4dca4", { side: T.DoubleSide }));
  roadMesh.receiveShadow = true;
  scene.add(roadMesh);
  const wayPoints = Array.from({ length: 60 }, (_, i) =>
    way.getPointAt(i / 59),
  );
  const onWay = (x, z, d) =>
    wayPoints.some((p) => Math.hypot(p.x - x, p.z - z) < d);

  // ゆめのやま
  const peak = new T.ConeGeometry(13, 17, 40, 22);
  const pp = peak.attributes.position;
  const pc = new Float32Array(pp.count * 3);
  for (let i = 0; i < pp.count; i++) {
    const y = pp.getY(i);
    const a = Math.atan2(pp.getZ(i), pp.getX(i));
    const k =
      1 + 0.13 * Math.sin(a * 5 + y * 0.35) + 0.07 * Math.sin(a * 11 - y * 0.8);
    const h = (y + 8.5) / 17;
    const r = (1 - h) * 13 * k * (1 - 0.32 * Math.sin(h * Math.PI));
    pp.setX(i, Math.cos(a) * r);
    pp.setZ(i, Math.sin(a) * r);
    const snow = h > 0.7 + 0.05 * Math.sin(a * 6);
    c.set(
      snow ? "#ffffff" : h > 0.36 + 0.06 * Math.sin(a * 4) ? "#a99bc4" : th.far,
    );
    pc.set([c.r, c.g, c.b], i * 3);
  }
  peak.setAttribute("color", new T.BufferAttribute(pc, 3));
  peak.computeVertexNormals();
  const yama = new T.Mesh(
    peak,
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }),
  );
  yama.position.set(7, 7.6, -46);
  scene.add(yama);
  const pole = new T.Mesh(
    new T.CylinderGeometry(0.1, 0.1, 2.4),
    mat("#fff6df"),
  );
  pole.position.set(7, 17, -46);
  const flag = new T.Mesh(
    new T.PlaneGeometry(1.8, 1.05),
    mat("#ff5a5f", {
      side: T.DoubleSide,
      emissive: "#ff5a5f",
      emissiveIntensity: 0.4,
    }),
  );
  flag.position.set(7.95, 17.6, -46);
  scene.add(pole, flag);
  moving.push((t) => (flag.rotation.y = Math.sin(t * 2.4) * 0.35));

  // 木（まるい葉を3つ重ねる）
  const trunks = [];
  const puffs = [];
  const tree = (x, z, s) => {
    const y = hillAt(x, z);
    const leaf = pick(th.leaf);
    trunks.push({ x, y: y + 0.55 * s, z, s });
    puffs.push({ x, y: y + 1.75 * s, z, s: 0.95 * s, c: leaf });
    puffs.push({
      x: x - 0.55 * s,
      y: y + 1.4 * s,
      z: z + 0.15 * s,
      s: 0.62 * s,
      c: leaf,
    });
    puffs.push({
      x: x + 0.55 * s,
      y: y + 1.45 * s,
      z: z + 0.1 * s,
      s: 0.66 * s,
      c: leaf,
    });
    puffs.push({ x: x + 0.1 * s, y: y + 2.35 * s, z, s: 0.6 * s, c: leaf });
  };
  [
    [-6.2, -2.6, 1.15],
    [-4.4, -6.2, 1],
    [5.6, -4.6, 1.1],
    [7.6, -1.2, 1.2],
    [-9.5, -0.6, 1.4],
    [4.6, -9.5, 1.2],
  ].forEach((a) => tree(...a));
  for (let i = 0; i < 70; i++) {
    const x = (rnd() - 0.5) * 70;
    const z = -8 - rnd() * 34;
    if (
      onWay(x, z, 2.4) ||
      Math.hypot(x - 7, z + 46) < 13 ||
      Math.hypot(x + 9, z + 19) < 6
    )
      continue;
    tree(x, z, 0.9 + rnd() * 0.9);
  }
  many(
    scene,
    new T.CylinderGeometry(0.13, 0.21, 1.2, 8),
    mat("#9a6a44"),
    trunks,
    true,
  );
  many(scene, new T.IcosahedronGeometry(1, 3), mat("#ffffff"), puffs, true);

  // 村の家
  const walls = [];
  const roofs = [];
  const doors = [];
  [
    [-9.5, -18, 1.5],
    [-6.6, -20.5, 1.2],
    [-12.6, -20, 1.3],
    [-9, -23, 1.9],
    [12, -20, 1.2],
  ].forEach(([x, z, s], i) => {
    const y = hillAt(x, z);
    walls.push({ x, y: y + 0.8 * s, z, s });
    roofs.push({ x, y: y + 2.25 * s, z, s, c: th.roof[i % 2] });
    doors.push({ x, y: y + 0.5 * s, z: z + 0.98 * s, s });
  });
  many(scene, new T.CylinderGeometry(1, 1.06, 1.7, 20), mat("#fff3da"), walls);
  many(scene, new T.ConeGeometry(1.45, 1.6, 24), mat("#ffffff"), roofs);
  many(scene, new T.CapsuleGeometry(0.26, 0.42, 4, 12), mat("#8a5a36"), doors);

  // 花・草・きのこ・石・さく
  const petals = [];
  const hearts = [];
  const blades = [];
  const stones = [];
  for (let i = 0; i < 900 && petals.length < 5 * 80; i++) {
    const x = (rnd() - 0.5) * 22;
    const z = 5 - rnd() * 17;
    if (
      onWay(x, z, 1.5) ||
      Math.hypot(x - ENEMY.x, z - ENEMY.z) < 1.3 ||
      Math.hypot(x - HERO.x, z - HERO.z) < 1.1
    )
      continue;
    const y = hillAt(x, z) + 0.16;
    const s = 0.075 + rnd() * 0.04;
    const tint = pick(["#ffffff", "#ff8fb8", "#ffd84f", "#b79cff", "#ff9b6a"]);
    hearts.push({ x, y: y + 0.02, z, s: s * 0.85, c: "#ffc93c" });
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;
      petals.push({
        x: x + Math.cos(a) * s * 1.2,
        y,
        z: z + Math.sin(a) * s * 1.2,
        sx: s,
        sy: s * 0.45,
        sz: s,
        c: tint,
      });
    }
  }
  for (let i = 0; i < 420; i++) {
    const x = (rnd() - 0.5) * 26;
    const z = 5.5 - rnd() * 20;
    if (onWay(x, z, 1.35)) continue;
    blades.push({
      x,
      y: hillAt(x, z) + 0.1,
      z,
      rz: (rnd() - 0.5) * 0.7,
      rx: (rnd() - 0.5) * 0.5,
      sx: 1,
      sy: 0.7 + rnd() * 0.8,
      sz: 1,
    });
  }
  for (let i = 0; i < 46; i++) {
    const p = wayPoints[Math.floor(rnd() * 34)];
    const side = rnd() < 0.5 ? -1 : 1;
    const x = p.x + side * (1.25 + rnd() * 0.2);
    stones.push({
      x,
      y: hillAt(x, p.z) + 0.05,
      z: p.z,
      sx: 0.12 + rnd() * 0.12,
      sy: 0.09,
      sz: 0.12 + rnd() * 0.08,
      c: pick(["#ffffff", "#dcd6e6", "#ffe3ea"]),
    });
  }
  const ball = new T.SphereGeometry(1, 10, 8);
  many(scene, ball, mat("#ffffff"), petals);
  many(scene, ball, mat("#ffffff"), hearts);
  many(
    scene,
    new T.ConeGeometry(0.045, 0.3, 5),
    mat(new T.Color(th.grass).lerp(new T.Color("#2f8f4a"), 0.4)),
    blades,
  );
  many(scene, ball, mat("#ffffff"), stones);

  const caps = [];
  const stems = [];
  [
    [-4.1, -1.4, 0.5],
    [-4.65, -1, 0.32],
    [4.5, 0.5, 0.45],
    [4.95, 0.9, 0.3],
    [3.9, -3.6, 0.6],
  ].forEach(([x, z, s]) => {
    stems.push({ x, y: 0.45 * s, z, s });
    caps.push({
      x,
      y: 0.85 * s,
      z,
      s,
      c: pick(["#ff6b6b", "#8f7cf0", "#ff9f43"]),
    });
  });
  many(
    scene,
    new T.CylinderGeometry(0.28, 0.36, 1, 14),
    mat("#fff3da"),
    stems,
    true,
  );
  many(
    scene,
    new T.SphereGeometry(0.85, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    mat("#ffffff", { side: T.DoubleSide }),
    caps,
    true,
  );

  // 雲・気球
  const cloudMat = new T.MeshStandardMaterial({
    color: "#ffffff",
    roughness: 1,
    emissive: "#ffffff",
    emissiveIntensity: 0.35,
    fog: false,
  });
  for (let i = 0; i < 8; i++) {
    const g = new T.Group();
    for (let k = 0; k < 5; k++) {
      const b = new T.Mesh(ball, cloudMat);
      b.position.set((k - 2) * 1.5, Math.sin(k * 2.1) * 0.35, rnd());
      b.scale.setScalar(1.15 + (k === 2 ? 0.7 : 0) + rnd() * 0.4);
      g.add(b);
    }
    const x0 = -42 + i * 12;
    g.position.set(x0, 10 + rnd() * 9, -42 - rnd() * 14);
    g.scale.setScalar(0.8 + rnd() * 0.7);
    scene.add(g);
    moving.push((t) => (g.position.x = ((x0 + 45 + t * 0.35) % 92) - 45));
  }
  [
    [-13, 10, -30, "#ff7f8e"],
    [17, 12, -36, "#ffd25a"],
  ].forEach(([x, y, z, color], i) => {
    const g = new T.Group();
    const bag = new T.Mesh(new T.SphereGeometry(1.5, 24, 18), mat(color));
    bag.scale.y = 1.15;
    const belt = new T.Mesh(
      new T.TorusGeometry(1.47, 0.16, 8, 30),
      mat("#ffffff"),
    );
    belt.rotation.x = Math.PI / 2;
    const box = new T.Mesh(
      new T.CylinderGeometry(0.4, 0.32, 0.5, 12),
      mat("#b07a48"),
    );
    box.position.y = -2.4;
    g.add(bag, belt, box);
    g.position.set(x, y, z);
    scene.add(g);
    moving.push((t) => (g.position.y = y + Math.sin(t * 0.5 + i * 2) * 0.7));
  });
  return moving;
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
const starGeo = (r, depth) => {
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

function makeSparks(scene, max = 150) {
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
function getRenderer() {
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
  shared = { r, canvas, ratio: Math.min(2, window.devicePixelRatio || 1) };
  return shared;
}

// names … { hero:[候補], enemy:[候補], nakama:[候補]|null }
export async function createBattleView(
  el,
  { names, profileId, grade, boss, calm },
) {
  const [heroSrc, enemySrc, nakamaSrc] = await Promise.all([
    loadActor(names.hero),
    loadActor(names.enemy),
    names.nakama ? loadActor(names.nakama) : null,
  ]);
  if (!heroSrc || !enemySrc) return null;
  const gfx = getRenderer();
  const { r, canvas } = gfx;
  const scene = new T.Scene();
  const th = THEMES[grade] ?? THEMES[1];
  const moving = buildWorld(scene, th, 100 + grade * 37);

  scene.add(new T.HemisphereLight("#ffffff", new T.Color(th.grass), 1.5));
  const sun = new T.DirectionalLight("#fff1d6", 2.5);
  sun.position.set(-5, 9, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -8,
    right: 8,
    top: 8,
    bottom: -8,
    near: 1,
    far: 30,
  });
  sun.shadow.normalBias = 0.04;
  sun.shadow.radius = 5;
  scene.add(sun);
  const rim = new T.DirectionalLight("#bfe6ff", 1.1);
  rim.position.set(6, 5, -8);
  scene.add(rim);

  const hero = makeActor(heroSrc, 1.75);
  const enemy = makeActor(enemySrc, boss ? 2.45 : 1.65, boss ? 2.9 : 2.1);
  const nakama = nakamaSrc ? makeActor(nakamaSrc, 0.72) : null;
  scene.add(hero.root, enemy.root);
  if (nakama) scene.add(nakama.root);
  // 切り絵は、横を向くと細く見えるのでカメラの方へ向けておく
  const heroYaw = hero.solid ? yawTo(HERO, ENEMY) - 0.28 : 0.12;
  const enemyYaw = enemy.solid ? yawTo(ENEMY, V(-1.1, 0, 5)) : -0.2;
  const NAKAMA = V(HERO.x - 1.1, 0, HERO.z - 0.55);

  const color = BOLT[profileId] ?? "#ffd76a";
  const sparks = makeSparks(scene);
  const bolts = Array.from({ length: 3 }, () => {
    const m = new T.Mesh(
      starGeo(0.26, 0.12),
      new T.MeshBasicMaterial({ color, toneMapped: false, fog: false }),
    );
    m.visible = false;
    scene.add(m);
    return m;
  });
  const giant = new T.Mesh(
    starGeo(0.95, 0.4),
    new T.MeshStandardMaterial({
      color: "#ffd23c",
      emissive: "#ffb300",
      emissiveIntensity: 0.7,
      roughness: 0.4,
    }),
  );
  giant.visible = false;
  giant.castShadow = true;
  scene.add(giant);
  const rings = Array.from({ length: 3 }, () => {
    const m = new T.Mesh(
      new T.RingGeometry(0.78, 1, 48),
      new T.MeshBasicMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: 0,
        side: T.DoubleSide,
        depthWrite: false,
        toneMapped: false,
        fog: false,
      }),
    );
    m.visible = false;
    scene.add(m);
    return m;
  });

  // ---- カメラ ----
  const cam = new T.PerspectiveCamera(30, 3, 0.1, 140);
  const look = V(0, 0.9, 0);
  const home = { pos: V(-1.15, 1.75, 7.1), look: V(0.05, 0.92, 0), fov: 30 };
  let shot = home;
  let speed = 4;
  let shake = 0;
  cam.position.copy(home.pos).add(V(-2.6, 1.6, 2));
  const setShot = (s, k = 4) => {
    if (calm) return; // 動きをへらす設定の端末では、カメラを動かさない
    shot = s;
    speed = k;
  };

  // ---- うごき：{t0, len, fn(0→1)} を並べて、毎コマ進める ----
  let now = 0;
  let slow = 1;
  let jobs = [];
  let mode = "idle"; // idle / down / away
  const at = (delay, len, fn) =>
    jobs.push({ t0: now + delay, len, fn, done: false });
  const call = (delay, fn) => at(delay, 0, fn);
  const pose = { hero: {}, enemy: {} };
  const reset = () => {
    jobs = [];
    slow = 1;
    pose.hero = { x: 0, y: 0, z: 0, sq: 0, tilt: 0, spin: 0 };
    pose.enemy = {
      x: 0,
      y: 0,
      z: 0,
      sq: 0,
      tilt: 0,
      spin: 0,
      scale: 1,
      flash: 0,
    };
    for (const b of bolts) b.visible = false;
    giant.visible = false;
    shot = home;
    speed = 3;
  };
  reset();

  const chest = (a, p, k = 0.55) => V(p.x, a.height * k, p.z);
  const enemyMid = () => chest(enemy, ENEMY);
  function ring(p, flat, size, tint, delay = 0) {
    const m = rings.find((q) => !q.visible) ?? rings[0];
    call(delay, () => {
      m.visible = true;
      m.material.color.set(tint);
      m.position.copy(p);
      if (flat) m.rotation.set(-Math.PI / 2, 0, 0);
      else m.quaternion.copy(cam.quaternion);
    });
    at(delay, 0.5, (k) => {
      m.scale.setScalar(0.2 + size * (1 - (1 - k) ** 3));
      m.material.opacity = 0.95 * (1 - k);
      if (k >= 1) m.visible = false;
    });
  }

  function heroCast() {
    at(0, 0.16, (k) => (pose.hero.sq = -0.22 * smooth(k)));
    at(0.16, 0.5, (k) => {
      pose.hero.y = Math.sin(k * Math.PI) * 0.75;
      pose.hero.spin = smooth(k) * Math.PI * 2;
      pose.hero.sq = 0.16 * Math.sin(k * Math.PI);
    });
    at(0.66, 0.22, (k) => (pose.hero.sq = -0.16 * Math.sin(k * Math.PI)));
  }
  function knock(delay, power) {
    call(delay, () => (pose.enemy.flash = 1));
    at(delay, 0.4, (k) => (pose.enemy.flash = 1 - k));
    at(delay, 0.75, (k) => {
      const back = Math.sin(Math.min(1, k * 1.15) * Math.PI) * power;
      pose.enemy.x = back * 0.75;
      pose.enemy.z = -back * 0.8;
      pose.enemy.y =
        Math.abs(Math.sin(k * Math.PI * 2)) * 0.34 * power * (1 - k);
      pose.enemy.tilt = -0.42 * power * Math.sin(k * Math.PI);
      pose.enemy.sq = Math.sin(k * Math.PI * 5) * 0.24 * (1 - k);
    });
  }
  function fly(bolt, delay, len, from, to, arc) {
    call(delay, () => (bolt.visible = true));
    at(delay, len, (k) => {
      bolt.position.lerpVectors(from, to, k);
      bolt.position.y += Math.sin(k * Math.PI) * arc;
      bolt.rotation.set(0, now * 9, now * 12);
      if (!calm || Math.random() < 0.4)
        sparks.add(
          bolt.position,
          V(
            (Math.random() - 0.5) * 0.7,
            Math.random() * 0.7,
            (Math.random() - 0.5) * 0.7,
          ),
          0.1,
          0.45,
          Math.random() < 0.5 ? color : "#fff4b8",
          1,
        );
      if (k >= 1) bolt.visible = false;
    });
  }

  function hit(big) {
    if (mode !== "idle") return;
    reset();
    heroCast();
    const from = chest(hero, HERO, 0.8).add(V(0.3, 0.6, -0.1));
    const to = enemyMid();
    const colors = [color, "#ffd84f", "#ffffff", "#ff9b6a"];
    if (!big) {
      setShot({ pos: V(-3.3, 1.5, 4.3), look: V(0.7, 1, -0.4), fov: 34 }, 7);
      fly(bolts[0], 0.36, 0.3, from, to, 0.5);
      call(0.62, () =>
        setShot(
          { pos: V(0.2, 1.25, 3.6), look: V(1.75, 0.85, -0.8), fov: 34 },
          11,
        ),
      );
      call(0.66, () => {
        sparks.burst(to, 26, 3.4, colors);
        shake = calm ? 0 : 0.09;
      });
      ring(to, false, 1.5, "#ffffff", 0.66);
      knock(0.66, 1);
      call(1.45, () => setShot(home, 3));
      return;
    }
    // かいしんの いちげき：星を3つ集め、空から大きな星を落とす
    setShot({ pos: V(-3, 0.75, 3.7), look: V(-0.9, 1.6, 0.6), fov: 40 }, 8);
    const up = V(ENEMY.x, 4.3, ENEMY.z);
    bolts.forEach((b, i) => fly(b, 0.3 + i * 0.08, 0.34, from, up, 0.8));
    call(0.6, () =>
      setShot({ pos: V(0.1, 0.5, 4.1), look: V(1.55, 2.4, -0.7), fov: 46 }, 12),
    );
    at(0.72, 0.3, (k) => {
      giant.visible = true;
      giant.position.copy(up);
      giant.scale.setScalar(Math.max(0.01, outBack(k)));
      giant.rotation.set(0, k * 5, 0);
    });
    at(1.06, 0.2, (k) => {
      giant.position.y = 4.3 + (enemy.height * 0.75 - 4.3) * k * k;
      giant.rotation.y = 5 + k * 5;
      if (k >= 1) giant.visible = false;
    });
    call(1.2, () =>
      setShot({ pos: V(0, 1.2, 3.9), look: V(1.7, 0.85, -0.8), fov: 38 }, 16),
    );
    call(1.26, () => {
      sparks.burst(to, 70, 5.6, colors, 0.18);
      shake = calm ? 0 : 0.26;
      slow = calm ? 1 : 0.28;
    });
    call(1.36, () => (slow = 1));
    ring(to, false, 2.6, "#ffffff", 1.26);
    ring(V(ENEMY.x, 0.08, ENEMY.z), true, 3.8, "#ffd84f", 1.26);
    ring(V(ENEMY.x, 0.1, ENEMY.z), true, 2.5, color, 1.36);
    knock(1.26, 1.7);
    call(2.15, () => setShot(home, 3));
  }

  function miss() {
    if (mode !== "idle") return;
    reset();
    setShot({ pos: V(2.5, 1.7, 4.6), look: V(-0.5, 0.85, 0.4), fov: 35 }, 6);
    const dx = HERO.x - ENEMY.x + 0.85;
    const dz = HERO.z - ENEMY.z - 0.5;
    at(0, 0.25, (k) => (pose.enemy.sq = -0.25 * smooth(k)));
    at(0.25, 0.32, (k) => {
      pose.enemy.x = dx * k;
      pose.enemy.z = dz * k;
      pose.enemy.y = Math.sin(k * Math.PI) * 0.95;
      pose.enemy.sq = 0.16 * Math.sin(k * Math.PI);
    });
    call(0.55, () => {
      sparks.burst(chest(hero, HERO, 0.6), 12, 2, ["#ffffff", "#cfc8e6"], 0.1);
      shake = calm ? 0 : 0.07;
    });
    at(0.55, 0.6, (k) => {
      pose.hero.x = -0.55 * Math.sin(k * Math.PI);
      pose.hero.tilt = -0.4 * Math.sin(k * Math.PI);
      pose.hero.sq = Math.sin(k * Math.PI * 4) * 0.18 * (1 - k);
    });
    at(0.68, 0.45, (k) => {
      pose.enemy.x = dx * (1 - k);
      pose.enemy.z = dz * (1 - k);
      pose.enemy.y = Math.sin(k * Math.PI) * 0.55;
      pose.enemy.sq = 0;
    });
    call(1.25, () => setShot(home, 3));
  }

  function end(defeated) {
    reset();
    mode = defeated ? "down" : "away";
    if (defeated) {
      const p = enemyMid();
      setShot({ pos: V(-0.9, 1, 5.2), look: V(1.9, 2.4, -2), fov: 42 }, 7);
      call(0.05, () => {
        sparks.burst(p, 50, 4.6, [color, "#ffd84f", "#ffffff"], 0.16);
        shake = calm ? 0 : 0.12;
      });
      ring(p, false, 2.2, "#ffffff", 0.05);
      at(0.05, 0.95, (k) => {
        pose.enemy.x = 5 * k;
        pose.enemy.y = 9 * k - 1.5 * k * k;
        pose.enemy.z = -15 * k;
        pose.enemy.spin = k * 15;
        pose.enemy.tilt = k * 7;
        pose.enemy.scale = 1 - 0.75 * k;
      });
      call(1, () => {
        pose.enemy.scale = 0;
        const twinkle = V(ENEMY.x + 5, 8.3, ENEMY.z - 15);
        sparks.burst(twinkle, 16, 2.6, ["#ffffff", "#fff0a0"], 0.4);
      });
      call(1.25, () =>
        setShot(
          { pos: V(-0.75, 1.2, 4.9), look: V(-1.45, 1, 0.9), fov: 34 },
          4,
        ),
      );
      for (let i = 0; i < 5; i++)
        call(1.5 + i * 0.4, () => {
          for (let n = 0; n < 14; n++)
            sparks.add(
              V(
                HERO.x - 2.4 + Math.random() * 5,
                3.2,
                HERO.z - 1 + Math.random() * 2,
              ),
              V((Math.random() - 0.5) * 1.2, -0.4, (Math.random() - 0.5) * 0.6),
              0.07 + Math.random() * 0.05,
              1.7,
              ["#ff7fc4", "#ffd84f", "#4cc9ff", "#8fd65a"][n % 4],
              1.2,
            );
        });
      return;
    }
    setShot({ pos: V(-1.5, 1.6, 6), look: V(1.5, 1.1, -3.2), fov: 34 }, 4);
    at(0, 0.3, (k) => {
      pose.enemy.spin = Math.PI * 0.9 * smooth(k);
      pose.enemy.y = 0.35 * Math.sin(k * Math.PI);
    });
    at(0.3, 1.5, (k) => {
      pose.enemy.x = 2.6 * k;
      pose.enemy.z = -15 * k * k;
      pose.enemy.y = Math.abs(Math.sin(k * Math.PI * 5)) * 0.55;
      if (Math.random() < 0.4)
        sparks.add(
          V(ENEMY.x + pose.enemy.x, 0.15, ENEMY.z + pose.enemy.z),
          V(0, 0.8, 0.8),
          0.11,
          0.5,
          "#fff6df",
          1,
        );
      if (k >= 1) pose.enemy.scale = 0;
    });
    call(2, () => setShot(home, 2));
  }

  // ---- 毎コマ ----
  function place(a, base, yaw, p, t, beat) {
    const breathe = calm ? 0 : Math.sin(t * beat) * 0.028;
    const sq = (p.sq ?? 0) + breathe;
    a.root.position.set(base.x + (p.x ?? 0), p.y ?? 0, base.z + (p.z ?? 0));
    a.root.rotation.y = yaw + (p.spin ?? 0);
    a.body.rotation.x = p.tilt ?? 0;
    a.body.scale.set(1 - sq * 0.55, 1 + sq, 1 - sq * 0.55);
    const s = p.scale ?? 1;
    a.root.visible = s > 0.001;
    a.root.scale.setScalar(Math.max(0.001, s));
  }
  let winTurn = 0;
  function update(dt) {
    now += dt * slow;
    for (const j of jobs) {
      if (j.done || now < j.t0) continue;
      const k = j.len ? clamp((now - j.t0) / j.len) : 1;
      j.fn(k);
      if (k >= 1) j.done = true;
    }
    if (jobs.length > 60) jobs = jobs.filter((j) => !j.done);
    for (const f of moving) f(now);
    let hp = pose.hero;
    if (mode === "down" && now > 0) {
      // やっつけたら、こちらを向いてとびはねる
      winTurn = Math.min(1, winTurn + dt * 1.1);
      hp = {
        ...hp,
        y: Math.abs(Math.sin(now * 5)) * 0.42 * winTurn,
        sq: Math.sin(now * 10) * 0.06 * winTurn,
      };
    }
    const face = hero.solid ? 0.18 : 0.05;
    place(
      hero,
      HERO,
      heroYaw + (face - heroYaw) * smooth(winTurn),
      hp,
      now,
      2.6,
    );
    place(
      enemy,
      ENEMY,
      enemyYaw + (calm ? 0 : Math.sin(now * 1.1) * 0.1),
      pose.enemy,
      now + 0.7,
      3.1,
    );
    if (mode === "idle" && !calm && !jobs.some((j) => !j.done))
      enemy.root.position.y = Math.max(0, Math.sin(now * 3.1)) * 0.07;
    enemy.mats.forEach(
      (m) => (m.emissiveIntensity = enemy.glow + (pose.enemy.flash ?? 0) * 1.6),
    );
    if (nakama)
      place(
        nakama,
        NAKAMA,
        0.5,
        {
          y: calm
            ? 0
            : Math.abs(Math.sin(now * (mode === "down" ? 6 : 3))) *
              (mode === "down" ? 0.4 : 0.13),
        },
        now,
        4,
      );
    sparks.step(dt * slow);

    const e = 1 - Math.exp(-speed * dt);
    const sway =
      shot === home && !calm
        ? V(Math.sin(now * 0.45) * 0.32, Math.sin(now * 0.6) * 0.07, 0)
        : V(0, 0, 0);
    cam.position.lerp(sway.add(shot.pos), e);
    look.lerp(shot.look, e);
    cam.fov += (shot.fov - cam.fov) * e;
    // 横に細い画面でも、2人とも入るように少し引く
    const wide = clamp((2.6 - cam.aspect) / 1.6);
    cam.zoom = 1 - wide * 0.22;
    cam.updateProjectionMatrix();
    cam.lookAt(look);
    if (shake > 0.002) {
      cam.position.x += (Math.random() - 0.5) * shake;
      cam.position.y += (Math.random() - 0.5) * shake;
      shake *= Math.exp(-7 * dt);
    }
  }

  let w = 0;
  let ht = 0;
  function fit() {
    const nw = el.clientWidth;
    const nh = el.clientHeight;
    if (!nw || !nh || (nw === w && nh === ht)) return;
    w = nw;
    ht = nh;
    r.setPixelRatio(gfx.ratio);
    r.setSize(w, ht, false);
    cam.aspect = w / ht;
  }

  let last = 0;
  let away = 0;
  let stopped = false;
  let costs = [];
  function stop() {
    if (stopped) return;
    stopped = true;
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      for (const m of [].concat(o.material ?? [])) m.dispose();
    });
  }
  function frame(ms) {
    if (stopped) return;
    requestAnimationFrame(frame);
    if (!el.isConnected || canvas.parentNode !== el) {
      // 問題が変わるあいだ一瞬はずれる。はずれたままなら片づける
      away = away || ms;
      if (ms - away > 1500) stop();
      return;
    }
    away = 0;
    const gap = ms - last;
    if (gap < 14) return; // 120Hzの端末でも60回まで
    const quiet = mode === "idle" && !jobs.some((j) => !j.done);
    if (quiet && gap < 30) return; // 待っているあいだは30回にして、電池をもたせる
    last = ms;
    fit();
    update(Math.min(0.05, gap / 1000));
    r.render(scene, cam);
    // 重い端末では、細かさ→影の順に軽くする
    if (!quiet) costs.push(gap);
    if (costs.length >= 40) {
      costs.sort((a, b) => a - b);
      const mid = costs[20];
      costs = [];
      if (mid > 26 && gfx.ratio > 1) {
        gfx.ratio = Math.max(1, gfx.ratio - 0.5);
        w = 0;
      } else if (mid > 30 && sun.castShadow) sun.castShadow = false;
    }
  }

  el.prepend(canvas);
  fit();
  update(0.016);
  r.render(scene, cam);
  requestAnimationFrame(frame);

  return {
    hit,
    miss,
    end,
    // ダメージの数字を出す場所（舞台の左上から）
    enemyPoint() {
      const p = V(ENEMY.x, enemy.height, ENEMY.z).project(cam);
      return { x: ((p.x + 1) / 2) * w, y: ((1 - p.y) / 2) * ht };
    },
  };
}
