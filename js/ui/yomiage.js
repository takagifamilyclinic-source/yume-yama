// 文の 読み上げ（端末に 入っている 声を 使う。ネットには つながない）
import { h } from "./dom.js";
import { duck } from "./bgm.js";

let voice = null;
const synth = () => (typeof window !== "undefined" ? window.speechSynthesis : null);
function pickVoice() {
  try {
    const ja = (synth()?.getVoices() ?? []).filter((v) => /^ja/i.test(v.lang) && v.localService !== false);
    voice = ja.find((v) => /O-?ren|Kyoko|Hattori/i.test(v.name)) ?? ja[0] ?? voice;
  } catch {
    voice = null;
  }
  // 声が ある端末だけ ボタンを 出す（声は あとから 読みこまれることが ある）
  if (typeof document !== "undefined") document.documentElement.classList.toggle("can-speak", Boolean(voice));
  return voice;
}
pickVoice();
synth()?.addEventListener?.("voiceschanged", pickVoice);

export function speak(text) {
  if (!(voice ?? pickVoice())) return false;
  const s = synth();
  s.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = "ja-JP";
  u.rate = 0.9;
  // 読んでいる あいだは、曲を 小さくする
  duck(9000);
  u.onend = u.onerror = () => duck(0);
  s.speak(u);
  return true;
}
export const hush = () => synth()?.cancel();

// 読み上げの ボタン（声が ある端末だけに 見える）
const SPEAKER =
  '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 9.2h3.6L12.6 5v14l-5-4.2H4z" fill="currentColor"/><path d="M15.6 8.6a4.8 4.8 0 0 1 0 6.8M18.2 6a8.4 8.4 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
export const speakButton = (text) =>
  h("button", {
    class: "pl-speak",
    type: "button",
    "aria-label": "よみあげる",
    html: SPEAKER,
    onClick: (e) => {
      e.stopPropagation();
      speak(text);
    },
  });
