// 3Dの「おたちだい」：はじめの画面・ずかん・いしょうで、キャラを 立たせて 見せる。
// 指で 回せる。けしきは たたかいの 舞台と 同じもの（学年ごとの 色）。
import * as T from "../vendor/three-lite.js";
import { THEMES, V, clamp, outBack, smooth, loadActor, makeActor, makeNakama, scrap, mat, starGeo, makeSparks, holdCanvas, makeDraw, prepare, getRenderer } from "./world3d.js";
import { makePace } from "./pace.js";
import { buildWorld } from "./battle3d.js";

const STEP = 0.34; // 台の 高さ
const PAL = -0.3; // なかまの 向き（主人公の 右に 立って、すこし 内がわを 向く）
const PAL_EYES = { main: [0.18, -0.15], me: [0.18, -0.15], hero: [-0.95, -0.36] };
// ひとりで 立つ ときは、こちらを 見る。turn … いまの 体の 向き
const eyesFrom = (turn) => {
  const me = [Math.atan2(Math.sin(-turn), Math.cos(turn)), -0.04];
  return { main: me, me, hero: [0.75, 0.3] };
};

// 2だんの 台。金の わと 星の かざり
function podium(scene, th) {
  const g = new T.Group();
  const disc = (r, y, h, color) => {
    const m = new T.Mesh(new T.CylinderGeometry(r, r * 1.03, h, 48), mat(color, { roughness: 0.6 }));
    m.position.y = y + h / 2;
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
  };
  disc(1.62, 0, 0.17, "#fff3da");
  disc(1.3, 0.17, 0.17, th.roof[0]);
  const gold = mat("#ffcf4a", { roughness: 0.35, emissive: "#ff9d00", emissiveIntensity: 0.25 });
  for (const [r, y] of [
    [1.62, 0.17],
    [1.3, 0.34],
  ]) {
    const ring = new T.Mesh(new T.TorusGeometry(r, 0.045, 10, 64), gold);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    g.add(ring);
  }
  const star = starGeo(0.075, 0.03);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const m = new T.Mesh(star, gold);
    m.position.set(Math.sin(a) * 1.65, 0.09, Math.cos(a) * 1.65);
    m.rotation.y = a;
    g.add(m);
  }
  scene.add(g);
}

// まだ 会っていない 相手は、かげだけに する。平らな絵は、形だけを ぬりつぶした絵に かえる（中の線を 見せない）
const INK = "#2a2050";
const inks = new Map();
function inkOf(map) {
  if (!inks.has(map)) {
    const im = map.image;
    const k = Math.min(1, 512 / Math.max(im.width, im.height));
    const c = document.createElement("canvas");
    c.width = Math.round(im.width * k);
    c.height = Math.round(im.height * k);
    const g = c.getContext("2d");
    g.drawImage(im, 0, 0, c.width, c.height);
    g.globalCompositeOperation = "source-in";
    g.fillStyle = INK;
    g.fillRect(0, 0, c.width, c.height);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.flipY = map.flipY;
    inks.set(map, t);
  }
  return inks.get(map);
}
function toShadow(actor) {
  actor.root.traverse((o) => {
    if (!o.isMesh) return;
    const map = actor.solid || !o.material.map ? null : inkOf(o.material.map);
    o.material = new T.MeshBasicMaterial({ color: map ? "#ffffff" : INK, map, alphaTest: map ? 0.5 : 0, side: map ? T.DoubleSide : 0, fog: false, toneMapped: false });
  });
  actor.mats = [];
}

export async function createStageView(el, { grade = 1, base = true, need = 3.5 } = {}) {
  const gfx = getRenderer();
  const { r, canvas } = gfx;
  const cam = new T.PerspectiveCamera(30, 1, 0.1, 140);
  const home = { pos: V(0, 1.72, 6.5), look: V(0, 1.18, 0) };
  const look = home.look.clone();
  cam.position.copy(home.pos).add(V(-1.6, 1.9, 2.6));

  // ---- けしき（学年が かわったら 作り直す）----
  let set = null;
  function build(g) {
    const th = THEMES[g] ?? THEMES[1];
    const scene = new T.Scene();
    const moving = buildWorld(scene, th, 100 + g * 37);
    scene.add(new T.HemisphereLight("#ffffff", new T.Color(th.grass).lerp(new T.Color("#ffe2c0"), 0.65), 1.6));
    const sun = new T.DirectionalLight("#fff1d6", 2.5);
    sun.position.set(-4, 9, 7);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 30 });
    sun.shadow.normalBias = 0.04;
    sun.shadow.radius = 5;
    const rim = new T.DirectionalLight("#bfe6ff", 1.1);
    rim.position.set(6, 5, -8);
    scene.add(sun, rim);
    if (base) podium(scene, th);
    return { g, scene, moving, sun, sparks: makeSparks(scene) };
  }
  set = build(grade);

  // ---- 立っている キャラ ----
  let cast = []; // {a, x, z, yaw, at, delay}
  let order = 0;
  let now = 0;
  let yaw = 0;
  let turn = 0; // 指を はなした あとの いきおい
  let hopAt = -9;
  let hopWho = -1;
  // list … [{names, height, maxWidth, x, z, yaw, known, nakama}]
  async function show(list, g = set.g) {
    const mine = ++order;
    const srcs = await Promise.all(list.map((q) => loadActor(q.names)));
    if (mine !== order || stopped) return false;
    for (const c of cast) {
      c.a.root.removeFromParent();
      scrap(c.a.root);
    }
    if (g !== set.g) {
      const old = set;
      set = build(g);
      scrap(old.scene);
    }
    yaw = 0;
    turn = 0;
    cast = list
      .map((q, i) => ({ q, src: srcs[i] }))
      .filter((c) => c.src)
      .map(({ q, src }, i) => {
        const a = q.nakama ? makeNakama(src, q.height) : makeActor(src, q.height, q.maxWidth);
        if (q.known === false) toShadow(a);
        set.scene.add(a.root);
        return { a, nakama: q.nakama, x: q.x ?? 0, z: q.z ?? 0, yaw: q.yaw ?? 0, at: now + i * 0.12, known: q.known !== false };
      });
    const y = base ? STEP : 0;
    if (cast.some((c) => c.known))
      set.sparks.burst(V(cast[0].x, y + 0.5, cast[0].z + 0.4), 22, 2.6, ["#ffd84f", "#ffffff", "#ff9fc8", "#8fd8ff"], 0.09);
    return true;
  }

  const on = { tap: null };
  function hop(i = 0) {
    hopAt = now;
    hopWho = i;
    cast.forEach((c, k) => (k === i || i === -2) && c.known && c.a.live?.joy());
    const c = cast[i];
    if (c?.known) set.sparks.burst(V(c.x, (base ? STEP : 0) + c.a.height * 0.7, c.z + 0.3), 16, 2.4, ["#ffd84f", "#ffffff", "#ff9fc8"], 0.09);
  }

  // 指で 回す。うごかさずに はなしたら タップ
  let drag = null;
  el.addEventListener("pointerdown", (e) => {
    drag = { x: e.clientX, far: 0, t: performance.now(), v: 0 };
    el.setPointerCapture?.(e.pointerId);
  });
  el.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    drag.x = e.clientX;
    drag.far += Math.abs(dx);
    if (base) yaw += dx * 0.012;
    drag.v = drag.v * 0.6 + dx * 0.4;
  });
  const up = (e) => {
    if (!drag) return;
    turn = base ? drag.v * 0.4 : 0;
    if (drag.far < 8 && e.type === "pointerup") {
      const b = el.getBoundingClientRect();
      on.tap?.((e.clientX - b.left - (reg?.x ?? 0)) / Math.max(1, reg?.w ?? b.width));
    }
    drag = null;
  };
  el.addEventListener("pointerup", up);
  el.addEventListener("pointercancel", up);

  function update(dt) {
    now += dt;
    for (const f of set.moving) f(now);
    if (!drag) {
      yaw += turn * dt;
      turn *= Math.exp(-2.2 * dt);
    }
    cast.forEach((c, i) => {
      const { a } = c;
      const k = clamp((now - c.at) / 0.42);
      const s = k <= 0 ? 0.001 : Math.max(0.001, outBack(k));
      if (a.live) {
        a.root.position.set(c.x, base ? STEP : 0, c.z);
        a.root.rotation.y = c.nakama ? PAL : c.yaw + (base ? 0.34 * Math.sin(now * 0.42) : 0) + (i === 0 ? yaw : 0);
        a.root.scale.setScalar(s);
        a.live.step(dt, { eyes: c.nakama ? PAL_EYES : eyesFrom(a.root.rotation.y) });
        return;
      }
      const j = hopWho === i || hopWho === -2 ? clamp((now - hopAt) / 0.62) : 1;
      const jump = Math.sin(j * Math.PI) * 0.42;
      const sq = Math.sin(now * 2.6 + i * 1.7) * 0.022 + (j < 1 ? Math.sin(j * Math.PI * 3) * 0.1 * (1 - j) : 0);
      a.root.position.set(c.x, (base ? STEP : 0) + jump, c.z);
      // 立体は ゆっくり 回り、切り絵は 左右に ゆれる
      const idle = !base ? 0 : a.solid ? (i === 0 ? Math.sin(now * 0.5) * 0.5 : 0) : Math.sin(now * 0.9) * 0.16;
      const free = a.solid ? yaw : Math.sin(yaw) * 0.6;
      a.root.rotation.y = c.yaw + idle + (i === 0 ? free : 0) + smooth(j) * (j < 1 && a.solid ? Math.PI * 2 : 0);
      a.root.scale.setScalar(s);
      a.body.scale.set(1 - sq * 0.55, 1 + sq, 1 - sq * 0.55);
    });
    set.sparks.step(dt);
    const e = 1 - Math.exp(-2.4 * dt);
    cam.position.lerp(V(home.pos.x + Math.sin(now * 0.33) * 0.22, home.pos.y + Math.sin(now * 0.47) * 0.05, home.pos.z), e);
    look.lerp(home.look, e);
    aim(dt);
    cam.lookAt(look);
  }

  // 絵は 画面いっぱい。台が「まど」（あいている 所）の まん中に 来るように する
  let want = null;
  let reg = null;
  function aim(dt) {
    const to = want ?? { x: 0, y: 0, w, h: ht };
    const e = reg ? 1 - Math.exp(-7 * dt) : 1;
    reg ??= { ...to };
    for (const k of ["x", "y", "w", "h"]) reg[k] += (to[k] - reg[k]) * e;
    cam.aspect = Math.max(0.2, reg.w / Math.max(1, reg.h));
    cam.zoom = Math.min(1, (3.45 * cam.aspect) / need);
    cam.setViewOffset(reg.w, reg.h, -reg.x, -reg.y, w, ht);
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
  }

  let last = 0;
  let away = 0;
  let stopped = false;
  const draw = makeDraw(gfx, cam);
  const pace = makePace(gfx);
  function stop() {
    if (stopped) return;
    stopped = true;
    scrap(set.scene);
  }
  function frame(ms) {
    if (stopped) return;
    requestAnimationFrame(frame);
    const had = canvas.parentNode === el;
    if (!holdCanvas(gfx, el)) {
      away = away || ms;
      if (ms - away > 1500) stop();
      return;
    }
    if (!had) w = 0; // ほかの 画面の 大きさに なって いる
    away = 0;
    const gap = ms - last;
    const busy = drag || Math.abs(turn) > 0.05 || now - hopAt < 1 || cast.some((c) => now - c.at < 1) || now < 2;
    if (pace.skip(ms, gap, busy)) return;
    last = ms;
    fit();
    update(Math.min(0.05, gap / 1000));
    draw(set.scene, set.sun, { w, h: ht });
    if (pace.drew(gap, busy)) w = 0; // 細かさが かわった
  }
  await prepare(gfx, set.scene, cam, set.sun);
  if (!el.isConnected) {
    stop();
    return null;
  }
  el.prepend(canvas);
  fit();
  update(0.016);
  draw(set.scene, set.sun, { w, h: ht });
  requestAnimationFrame(frame);

  return {
    on,
    show,
    hop,
    stop,
    get stopped() {
      return stopped;
    },
    frame(rect, instant = false) {
      want = { ...rect };
      if (instant) reg = { ...rect };
    },
  };
}
