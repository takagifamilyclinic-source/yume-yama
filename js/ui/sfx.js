// 効果音（Web Audio でその場で作る。音のファイルは持たない）。
// 設定は端末ごと：loud / soft / off。最初に画面をさわるまで鳴らない。
const KEY = "yume-yama-audio";
const MODES = ["loud", "soft", "off"];
const VOLUME = { loud: 0.22, soft: 0.09, off: 0 };
let ac = null;

// 音の 道具は 1つだけ（曲 js/ui/bgm.js と いっしょに 使う）。make … まだ 無ければ 作る
export function audioContext(make = false) {
  if (!ac && make) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ac = new AC();
    } catch {
      /* 音が 出せない 端末でも 遊べる */
    }
  }
  return ac;
}

export function audioMode() {
  try {
    const v = localStorage.getItem(KEY);
    return MODES.includes(v) ? v : "soft";
  } catch {
    return "soft";
  }
}

export function setAudioMode(mode) {
  if (!MODES.includes(mode)) return;
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    /* 覚えられなくても遊べる */
  }
}

const TUNES = {
  ok: [[660, 0, 0.09], [990, 0.08, 0.14]],
  ng: [[196, 0, 0.2]],
  win: [[523, 0, 0.12], [659, 0.11, 0.12], [784, 0.22, 0.12], [1047, 0.33, 0.3]],
  away: [[392, 0, 0.14], [330, 0.13, 0.22]],
  chest: [[784, 0, 0.1], [988, 0.09, 0.1], [1175, 0.18, 0.1], [1568, 0.27, 0.4]],
};

// 字を 書く ときの 音：1画ごとに 音が のぼる（ドレミソラ）
const SCALE = [523, 587, 659, 784, 880];
export const strokeSound = (i) => ring([[SCALE[i % 5] * (1 + (Math.floor(i / 5) % 2)), 0, 0.13]], "sine", 0.7);

export function sfx(name) {
  if (TUNES[name]) ring(TUNES[name], name === "ng" ? "sine" : "triangle");
}

function ring(tune, type, share = 1) {
  const vol = VOLUME[audioMode()] * share;
  if (!vol) return;
  try {
    if (!audioContext(true)) return;
    if (ac.state === "suspended") ac.resume();
    const t0 = ac.currentTime + 0.01;
    for (const [freq, at, len] of tune) {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(0, t0 + at);
      g.gain.linearRampToValueAtTime(vol, t0 + at + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + len);
      o.connect(g).connect(ac.destination);
      o.start(t0 + at);
      o.stop(t0 + at + len + 0.02);
    }
  } catch {
    /* 音が出せない端末でも遊べる */
  }
}
