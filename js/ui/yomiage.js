// 文の 読み上げ（端末に 入っている 声を 使う。ネットには つながない）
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
