// 曲（Web Audio で その場で 鳴らす。音のファイルは 持たない）。楽譜は js/tunes.js。
//   music("yama") … 曲を かえる ／ mood("think") … 考える あいだ（伴奏だけ・小さく）／ mood("full")
// 入り切りは 端末ごと。効果音を「なし」に すると、曲も 鳴らない。最初に 画面を さわるまで 鳴らない。
import { h } from "./dom.js";
import { audioMode, audioContext } from "./sfx.js";
import { TUNES, compile, hz } from "../tunes.js";

const KEY = "yume-yama-bgm";
const LOUD = { loud: 0.75, soft: 0.38, off: 0 };
const AHEAD = 0.35;

export function bgmOn() {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}
export function setBgm(on) {
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    /* 覚えられなくても 遊べる */
  }
  sync();
}

// ---- 音色 ----
function noiseOf(ac) {
  const b = ac.createBuffer(1, ac.sampleRate * 0.4, ac.sampleRate);
  const d = b.getChannelData(0);
  let s = 7;
  for (let i = 0; i < d.length; i++) {
    s = (s * 16807) % 2147483647;
    d[i] = (s / 2147483647) * 2 - 1;
  }
  return b;
}
// 1つの 曲を 鳴らす 道具 一式。out … 出口、layer … 楽器ごとの 大きさ
export function makeBand(ac, out) {
  const layer = {};
  const echo = ac.createDelay(1);
  echo.delayTime.value = 0.27;
  const back = ac.createGain();
  back.gain.value = 0.26;
  const wet = ac.createGain();
  wet.gain.value = 0.22;
  echo.connect(back).connect(echo);
  echo.connect(wet).connect(out);
  for (const k of ["lead", "arp", "bass", "drum"]) {
    layer[k] = ac.createGain();
    layer[k].connect(out);
    if (k === "lead" || k === "arp") layer[k].connect(echo);
  }
  const noise = noiseOf(ac);
  const env = (g, t, peak, a, len) => {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(a + 0.03, len));
  };
  function tone(type, f, t, len, peak, a, to, cut) {
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    env(g, t, peak, a, len);
    let node = o;
    if (cut) {
      const lp = ac.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = cut;
      node = o.connect(lp);
    }
    node.connect(g).connect(to);
    o.start(t);
    o.stop(t + len + 0.05);
    return o;
  }
  function hiss(t, len, peak, type, f, q = 0.8) {
    const s = ac.createBufferSource();
    const flt = ac.createBiquadFilter();
    const g = ac.createGain();
    s.buffer = noise;
    flt.type = type;
    flt.frequency.value = f;
    flt.Q.value = q;
    env(g, t, peak, 0.002, len);
    s.connect(flt).connect(g).connect(layer.drum);
    s.start(t);
    s.stop(t + len + 0.05);
  }
  // e … js/tunes.js の compile() の 1音、t … 鳴らす 時こく、beat … 1ぱくの 秒
  function play(e, t, beat, soft) {
    const len = e.len * beat;
    if (e.inst === "lead") {
      const f = hz(e.note);
      const o = tone("triangle", f, t, len * 0.96 + 0.08, 0.2, 0.025, layer.lead);
      // のばす音だけ、少し ゆらす
      if (len > 0.7) {
        const lfo = ac.createOscillator();
        const d = ac.createGain();
        lfo.frequency.value = 5.2;
        d.gain.setValueAtTime(0, t);
        d.gain.linearRampToValueAtTime(f * 0.006, t + len);
        lfo.connect(d).connect(o.frequency);
        lfo.start(t);
        lfo.stop(t + len + 0.1);
      }
      tone(soft ? "sine" : "square", f * (soft ? 2 : 1), t, len * 0.7, soft ? 0.035 : 0.022, 0.02, layer.lead, 2400);
    } else if (e.inst === "arp") tone("triangle", hz(e.note), t, 0.42, 0.075 * e.vol, 0.006, layer.arp, 3000);
    else if (e.inst === "bass") tone("triangle", hz(e.note), t, len * 0.95 + 0.05, 0.19, 0.012, layer.bass, 700);
    else if (e.inst === "kick") {
      const o = tone("sine", 130, t, 0.17, 0.3, 0.003, layer.drum);
      o.frequency.exponentialRampToValueAtTime(46, t + 0.1);
    } else if (e.inst === "snare") hiss(t, 0.13, 0.09, "bandpass", 1900, 0.7);
    else if (e.inst === "hat") hiss(t, 0.04, 0.035, "highpass", 7500);
    else if (e.inst === "shaker") hiss(t, 0.09, 0.03, "bandpass", 5200, 0.9);
  }
  return { layer, play };
}

// ---- 鳴らしつづける ----
const MOOD = {
  full: { lead: 1, arp: 0.85, bass: 1, drum: 1 },
  think: { lead: 0, arp: 0.62, bass: 0.55, drum: 0.2 },
  calm: { lead: 0.62, arp: 0.8, bass: 0.8, drum: 0.7 },
};
let want = null; // 鳴らしたい 曲の 名前
let feel = "calm";
let now = null; // {name, tune, band, gain, start, next, loop}
let timer = null;
let quietUntil = 0;

function level(ac, at = 0.4) {
  if (!now) return;
  const on = bgmOn() ? LOUD[audioMode()] : 0;
  now.gain.gain.setTargetAtTime(on * (performance.now() < quietUntil ? 0.25 : 1), ac.currentTime, at / 3);
  for (const [k, g] of Object.entries(now.band.layer)) g.gain.setTargetAtTime(MOOD[feel][k], ac.currentTime, at / 3);
}
function stopNow(ac, fade = 0.5) {
  const old = now;
  now = null;
  if (!old) return;
  old.gain.gain.setTargetAtTime(0, ac.currentTime, fade / 3);
  setTimeout(() => old.gain.disconnect(), fade * 1000 + 1200);
}
function tick() {
  const ac = audioContext();
  if (!ac || !now || ac.state !== "running") return;
  const { tune, band } = now;
  const beat = 60 / tune.bpm;
  // 長く とまっていた あとは、いまの 時こくから つづける
  if (now.start + (now.loop * tune.beats + (tune.events[now.next]?.t ?? 0)) * beat < ac.currentTime - 0.5)
    now.start = ac.currentTime + 0.08 - (now.loop * tune.beats + (tune.events[now.next]?.t ?? 0)) * beat;
  for (;;) {
    if (now.next >= tune.events.length) {
      now.next = 0;
      now.loop += 1;
    }
    const e = tune.events[now.next];
    const t = now.start + (now.loop * tune.beats + e.t) * beat;
    if (t > ac.currentTime + AHEAD) break;
    if (t >= ac.currentTime - 0.02) band.play(e, Math.max(ac.currentTime, t), beat, now.name === "yama");
    now.next += 1;
  }
}
function sync() {
  const live = want && bgmOn() && LOUD[audioMode()] > 0 && document.visibilityState === "visible";
  // 画面を さわる前は、音の 道具を まだ 作らない（作っても 鳴らせない）
  const ac = audioContext(live && touched);
  if (!ac) return;
  if (!live) {
    stopNow(ac, 0.3);
    clearInterval(timer);
    timer = null;
    return;
  }
  if (now?.name !== want) {
    stopNow(ac);
    const gain = ac.createGain();
    gain.gain.value = 0.0001;
    gain.connect(ac.destination);
    now = { name: want, tune: compile(TUNES[want]), band: makeBand(ac, gain), gain, start: ac.currentTime + 0.15, next: 0, loop: 0 };
  }
  level(ac);
  timer ??= setInterval(tick, 120);
  tick();
}

let touched = false;
if (typeof document !== "undefined") {
  const first = () => {
    touched = true;
    const ac = audioContext(true);
    if (ac?.state === "suspended") ac.resume().then(sync, () => {});
    sync();
  };
  // iPad は、指を はなした ときに はじめて 音を 出せる
  for (const k of ["pointerup", "touchend", "keydown"]) document.addEventListener(k, () => (!touched || audioContext()?.state === "suspended") && first(), { passive: true });
  document.addEventListener("visibilitychange", () => {
    const ac = audioContext();
    if (ac && document.visibilityState === "visible" && touched) ac.resume?.().then(sync, () => {});
    else sync();
  });
}

export function music(name, how = "calm") {
  want = name;
  feel = how;
  sync();
}
export function mood(how) {
  if (feel === how) return;
  feel = how;
  const ac = audioContext();
  if (ac) level(ac, how === "think" ? 0.9 : 0.25);
}
// 読み上げの あいだ、曲を 小さくする
export function duck(ms) {
  quietUntil = performance.now() + ms;
  const ac = audioContext();
  if (!ac) return;
  level(ac, 0.2);
  setTimeout(() => performance.now() >= quietUntil && level(ac, 0.8), ms + 30);
}

// いま 鳴っている 曲（試験用）
export const bgmNow = () => ({ name: now?.name ?? null, want, feel, gain: now ? now.gain.gain.value : 0 });

// 曲の 入り切りの ボタン
export function bgmButton() {
  const b = h("button", { class: "bgm-btn", type: "button" });
  const draw = () => {
    const on = bgmOn();
    b.className = "bgm-btn" + (on ? " is-on" : "");
    b.setAttribute("aria-pressed", String(on));
    b.setAttribute("aria-label", on ? "きょくを とめる" : "きょくを ながす");
    b.textContent = "♪";
  };
  b.addEventListener("click", (e) => {
    e.stopPropagation();
    setBgm(!bgmOn());
    draw();
  });
  draw();
  return b;
}
