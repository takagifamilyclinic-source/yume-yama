// なかまの 立体：モデルの 中身（軽さ・ほね）と、うごきの 計算（js/ui/nakama3d.js）
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { COMPANION_COSTS } from "../js/daily.js";
import { liven, nakamaSize } from "../js/ui/nakama3d.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const all = COMPANION_COSTS.map((_, i) => `nakama-${i + 1}`);

function read(name) {
  const b = readFileSync(join(root, `assets/models/${name}.glb`));
  return { size: b.length, j: JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString("utf8")) };
}

// ほねの まね（three.js の Bone の、使う ところだけ）
const point = (x = 0, y = 0, z = 0) => ({
  x,
  y,
  z,
  set(a, b, c) {
    Object.assign(this, { x: a, y: b, z: c });
  },
});
function actorOf(name) {
  const { j } = read(name);
  const bones = new Map(j.skins[0].joints.map((i) => [j.nodes[i].name, { position: point(...(j.nodes[i].translation ?? [])), rotation: point(), scale: point(1, 1, 1) }]));
  return { name, bones, root: { rotation: point() } };
}
const seeded = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const look = ({ bones }) => [...bones].map(([name, b]) => [name, ...[b.position, b.rotation, b.scale].flatMap((p) => [p.x, p.y, p.z])]);
function run(live, sec, opt = {}, each = () => {}, dt = 1 / 60) {
  for (let t = 0; t < sec; t += dt) {
    live.step(dt, opt);
    each();
  }
}

test("8ぴき ぜんぶに 立体が ある。1体＝形1つ・ほね入りで、スマホでも 軽い", () => {
  assert.equal(all.length, 8);
  const source = readFileSync(join(root, "js/ui/world3d.js"), "utf8");
  assert.match(source, /\[1, 2, 3, 4, 5, 6, 7, 8\]\.map\(\(n\) => `nakama-\$\{n\}`\)/);
  for (const name of all) {
    const { size, j } = read(name);
    assert.ok(size < 360 * 1024, `${name} ${size}`);
    assert.equal(j.meshes.length, 1, name);
    assert.equal(j.meshes[0].primitives.length, 1, name);
    const { attributes, indices } = j.meshes[0].primitives[0];
    for (const k of ["POSITION", "NORMAL", "TEXCOORD_0", "JOINTS_0", "WEIGHTS_0"]) assert.ok(k in attributes, `${name} ${k}`);
    assert.ok(j.accessors[indices].count / 3 < 9000, `${name} ${j.accessors[indices].count / 3}`);
    assert.equal(j.images[0].mimeType, "image/webp");
    const names = j.nodes.map((n) => n.name);
    assert.equal(new Set(names).size, names.length, `${name} 同じ 名前（読みこむと 名前が 変わって、動かせなく なる）`);
    for (const b of ["ne", "karada", "atama", "meR", "meL"]) assert.ok(names.includes(b), `${name} ${b}`);
    assert.ok(nakamaSize(name) > 0.8 && nakamaSize(name) < 1.4);
  }
});

test("動かしても こわれない：数は いつも ふつうの はんい、おわれば 足もとへ もどる", () => {
  for (const name of all) {
    const bird = name === "nakama-4";
    for (const dt of [1 / 60, 1 / 30, 0.05]) {
      const actor = actorOf(name);
      const live = liven(actor, seeded(11));
      const foot = actor.bones.get("ne").position;
      const check = () => {
        for (const [bone, ...v] of look(actor)) for (const x of v) assert.ok(Number.isFinite(x) && Math.abs(x) < 9, `${name} ${bone} ${v}`);
        assert.ok(foot.y > -0.45 && foot.y < 3.6, `${name} 足もと ${foot.y}`);
      };
      run(live, 3, { speed: 6 }, check, dt);
      live.joy(1.4);
      run(live, 2, {}, check, dt);
      live.shock();
      run(live, 2, {}, check, dt);
      run(live, 6, { cheer: true }, check, dt);
      run(live, 3, { calm: true }, check, dt);
      assert.ok(bird ? foot.y > 0.4 && foot.y < 0.8 : Math.abs(foot.y) < 0.02, `${name} ${foot.y}`);
    }
  }
});

test("ほねは ぜんぶ どこかで 動く（名前の 書きまちがいが あると、動かない ほねが のこる）", () => {
  for (const name of all) {
    const actor = actorOf(name);
    const live = liven(actor, seeded(5));
    const still = new Map(look(actor).map(([bone, ...v]) => [bone, v.join()]));
    const moved = new Set();
    const mark = () => look(actor).forEach(([bone, ...v]) => v.join() !== still.get(bone) && moved.add(bone));
    run(live, 2, { speed: 5 }, mark);
    for (const act of ["joy", "play", "shock"]) {
      live[act]();
      assert.equal(live.now, act);
      run(live, 3, {}, mark);
    }
    assert.deepEqual([...actor.bones.keys()].filter((b) => !moved.has(b)), [], name);
  }
});

test("歩くと 足を はこび、よろこぶと とび、びっくりすると 目を つぶる", () => {
  for (const name of all) {
    const actor = actorOf(name);
    const { bones } = actor;
    const live = liven(actor, seeded(3));
    const leg = bones.get("ushiroR") ?? bones.get("ashiR");
    const top = (bone, k, axis, opt, sec) => {
      let m = 0;
      run(live, sec, opt, () => (m = Math.max(m, Math.abs(bone[k][axis]))));
      return m;
    };
    assert.ok(top(leg, "rotation", "x", { speed: 5 }, 1) > 0.4, `${name} 足`);
    run(live, 1, { calm: true });
    const before = bones.get("ne").position.y;
    live.joy();
    assert.ok(top(bones.get("ne"), "position", "y", {}, 1.2) - before > 0.25, `${name} とぶ`);
    live.shock();
    let thin = 1;
    run(live, 0.6, {}, () => (thin = Math.min(thin, bones.get("meR").scale.y)));
    assert.ok(thin < 0.15, `${name} 目 ${thin}`);
  }
});

test("動きを へらす 設定では、とばずに まばたきだけ。平らな 絵の ときは 何も しない", () => {
  const actor = actorOf("nakama-2");
  const live = liven(actor, seeded(9));
  let up = 0;
  let thin = 1;
  live.joy();
  run(live, 12, { calm: true, cheer: true, speed: 5 }, () => {
    up = Math.max(up, Math.abs(actor.bones.get("ne").position.y));
    thin = Math.min(thin, actor.bones.get("meL").scale.y);
  });
  assert.ok(up < 0.01, `${up}`);
  assert.ok(thin < 0.3, `${thin}`);
  assert.equal(liven({ name: undefined, bones: null }), null);
  assert.equal(liven({ name: "nakama-1", bones: null }), null);
  assert.equal(nakamaSize(undefined), 1);
});
