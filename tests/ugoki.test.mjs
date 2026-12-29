// 主人公・てき・ぬしの 立体：モデルの 中身（軽さ・ほね）と、うごきの 計算（js/ui/hero3d.js・foe3d.js）
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FOES } from "../js/enemies.js";
import { MAX_COSTUMES } from "../js/level.js";
import { liveHero, tipOf } from "../js/ui/hero3d.js";
import { liveFoe, FOES_ALIVE } from "../js/ui/foe3d.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const heroes = ["p1", "p2"].flatMap((p) => Array.from({ length: MAX_COSTUMES + 1 }, (_, i) => `hero-${p}-${i + 1}`));
const foes = [...FOES_ALIVE];
const all = [...heroes, ...foes];
const make = (actor, seed) => (actor.name.startsWith("hero") ? liveHero : liveFoe)(actor, seeded(seed));
const ACTS = { hero: ["joy", "play", "cast", "smash", "hurt"], foe: ["joy", "play", "bash", "hurt", "fall"] };
const actsOf = (name) => ACTS[name.startsWith("hero") ? "hero" : "foe"];

const cache = new Map();
function read(name) {
  if (!cache.has(name)) {
    const b = readFileSync(join(root, `assets/models/${name}.glb`));
    cache.set(name, { size: b.length, j: JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString("utf8")) });
  }
  return cache.get(name);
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
  const up = new Map();
  for (const n of j.nodes) for (const c of n.children ?? []) up.set(j.nodes[c].name, n.name);
  const bones = new Map(j.skins[0].joints.map((i) => [j.nodes[i].name, { position: point(...(j.nodes[i].translation ?? [])), rotation: point(), scale: point(1, 1, 1) }]));
  for (const [n, b] of bones) b.parent = bones.get(up.get(n)) ?? null;
  return { name, bones, glow: 0, root: { rotation: point() } };
}
function seeded(s) {
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
const look = ({ bones }) => [...bones].map(([name, b]) => [name, ...[b.position, b.rotation, b.scale].flatMap((p) => [p.x, p.y, p.z])]);
function run(live, sec, opt = {}, each = () => {}, dt = 1 / 60) {
  for (let t = 0; t < sec; t += dt) {
    live.step(dt, opt);
    each();
  }
}

test("てき・ぬし・主人公の 服に、平らな 絵は もう ない（ぜんぶ 立体が ある）", () => {
  const source = readFileSync(join(root, "js/ui/world3d.js"), "utf8");
  const models = new Function(`return new Set(${source.match(/const MODELS = new Set\((\[[\s\S]*?\n\])\);/)[1]})`)();
  for (const name of [...FOES.map((f) => f.id), ...heroes]) {
    assert.ok(models.has(name), name);
    assert.ok(existsSync(join(root, `assets/models/${name}.glb`)), name);
  }
  for (const name of models) assert.ok(existsSync(join(root, `assets/models/${name}.glb`)), name);
  assert.deepEqual([...foes].sort(), FOES.map((f) => f.id).sort(), "ぜんぶの てき・ぬしに、しぐさが ある");
});

test("1体＝形1つ・絵1まい・ほね入り。スマホでも 軽い", () => {
  for (const name of all) {
    const { size, j } = read(name);
    const hero = name.startsWith("hero");
    assert.ok(size < (hero ? 640 : 500) * 1024, `${name} ${size}`);
    assert.equal(j.meshes.length, 1, name);
    assert.equal(j.meshes[0].primitives.length, 1, name);
    const { attributes, indices } = j.meshes[0].primitives[0];
    for (const k of ["POSITION", "NORMAL", "TEXCOORD_0", "JOINTS_0", "WEIGHTS_0"]) assert.ok(k in attributes, `${name} ${k}`);
    assert.ok(j.accessors[indices].count / 3 < 11000, `${name} ${j.accessors[indices].count / 3}`);
    assert.equal(j.images.length, 1, name);
    assert.equal(j.images[0].mimeType, "image/webp");
    const names = j.nodes.map((n) => n.name);
    assert.equal(new Set(names).size, names.length, `${name} 同じ 名前（読みこむと 名前が 変わって、動かせなく なる）`);
    for (const b of ["ne", "karada"]) assert.ok(names.includes(b), `${name} ${b}`);
    if (hero) assert.equal(j.asset.extras.takasa, 2, `${name} 服を かえても 背の 高さは 同じ`);
  }
});

test("動かしても こわれない：数は いつも ふつうの はんい、おわれば もとの 所へ もどる", () => {
  for (const name of all)
    for (const dt of [1 / 60, 1 / 30, 0.05]) {
      const actor = actorOf(name);
      const live = make(actor, 11);
      const foot = actor.bones.get("ne").position;
      const check = () => {
        // 3つずつ：場所・向き（車輪や 宝石は くるくる 回りつづける）・大きさ
        for (const [bone, ...v] of look(actor)) v.forEach((x, i) => assert.ok(Number.isFinite(x) && (i > 2 && i < 6 ? Math.abs(x) < 99 : Math.abs(x) < 9), `${name} ${bone} ${v}`));
        assert.ok(foot.y > -0.6 && foot.y < 3.6, `${name} 足もと ${foot.y}`);
      };
      run(live, 1.2, { calm: true }, check, dt);
      const home = foot.y;
      run(live, 2, { speed: 6 }, check, dt);
      for (const act of actsOf(name)) {
        live.act(act, act === "hurt" ? 1.7 : 1);
        run(live, 2.6, { lift: 0.4 }, check, dt);
      }
      live.act("cast"); // とちゅうで 次の 動きが 入っても
      run(live, 0.2, {}, check, dt);
      live.act("hurt");
      run(live, 0.1, {}, check, dt);
      live.joy();
      run(live, 2.6, {}, check, dt);
      run(live, 4, { cheer: true }, check, dt);
      run(live, 3, { calm: true }, check, dt);
      assert.ok(Math.abs(foot.y - home) < (home > 0.05 ? 0.13 : 0.06), `${name} ${foot.y} ${home}`);
    }
});

test("ほねは ぜんぶ どこかで 動く（名前の 書きまちがいが あると、動かない ほねが のこる）", () => {
  for (const name of all) {
    const actor = actorOf(name);
    const live = make(actor, 5);
    const still = new Map(look(actor).map(([bone, ...v]) => [bone, v.join()]));
    const moved = new Set();
    const mark = () => look(actor).forEach(([bone, ...v]) => v.join() !== still.get(bone) && moved.add(bone));
    run(live, 2, { speed: 5 }, mark);
    for (let i = 0; i < 4; i++)
      for (const act of actsOf(name)) {
        live.act(act);
        assert.equal(live.now, act, `${name} ${act}`);
        run(live, 2.6, {}, mark);
      }
    assert.deepEqual([...actor.bones.keys()].filter((b) => !moved.has(b)), [], name);
  }
});

test("たたかいの 合図に 間に 合う：こうげき・ダメージ・たおれるは、つぎの 問題までに おわる", () => {
  const limit = { cast: 1.6, smash: 2.4, hurt: 1.6, bash: 1.4, fall: 1.5 };
  for (const name of all)
    for (const act of actsOf(name)) {
      if (!limit[act]) continue;
      const live = make(actorOf(name), 7);
      run(live, 0.5);
      live.act(act);
      run(live, limit[act]);
      assert.notEqual(live.now, act, `${name} ${act}`);
    }
});

test("ぶつかられると 目を つぶる。主人公は 歩くと 足を はこび、つえを 上げて まほうを 出す", () => {
  for (const name of all) {
    const actor = actorOf(name);
    const eye = actor.bones.get("meR") ?? actor.bones.get("me");
    const live = make(actor, 3);
    run(live, 0.6);
    live.act("hurt", 1.7);
    let thin = 1;
    run(live, 0.7, {}, () => (thin = Math.min(thin, eye?.scale.y ?? 0)));
    assert.ok(thin < 0.2, `${name} 目 ${thin}`);
  }
  for (const name of heroes) {
    const actor = actorOf(name);
    const { bones } = actor;
    const live = make(actor, 3);
    let step = 0;
    run(live, 1, { speed: 5 }, () => (step = Math.max(step, Math.abs(bones.get("ashiR").rotation.x))));
    assert.ok(step > 0.35, `${name} 足 ${step}`);
    run(live, 1, { calm: true });
    const rest = bones.get("teL").rotation.x;
    live.act("cast");
    let arm = 0;
    run(live, 0.6, {}, () => (arm = Math.max(arm, Math.abs(bones.get("teL").rotation.x - rest), Math.abs(bones.get("teL").rotation.z))));
    assert.ok(arm > 0.5, `${name} うで ${arm}`);
    assert.ok(bones.has("tama") || Array.isArray(tipOf(name)), `${name} つえの 先`);
  }
});

test("動きを へらす 設定では とばない。ほねの ない ものは 何も しない", () => {
  for (const name of all) {
    const actor = actorOf(name);
    const live = make(actor, 9);
    const foot = actor.bones.get("ne").position;
    run(live, 0.5, { calm: true });
    const home = foot.y;
    let up = 0;
    live.joy();
    run(live, 8, { calm: true, cheer: true, speed: 5 }, () => (up = Math.max(up, Math.abs(foot.y - home))));
    assert.ok(up < (home > 0.05 ? 0.13 : 0.06), `${name} ${up}`); // うかんで いる ものは、ゆっくり ただようだけ
  }
  for (const f of [liveHero, liveFoe]) {
    assert.equal(f({ name: undefined, bones: null }), null);
    assert.equal(f({ name: "boss-g1", bones: null }), null);
    assert.equal(f({ name: "hero-p1-1", bones: null }), null);
  }
});
