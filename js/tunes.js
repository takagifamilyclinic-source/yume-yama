// 曲の 楽譜（純粋）。この ゲームの ために 作った 3曲。音は js/ui/bgm.js が その場で 鳴らす。
//   melody … 1小節ごと。「E5」＝1ぱく、「E5/2」＝はんぱく、「E5*1.5」＝1ぱくはん、「r」＝休み
//   chords … 1小節に 1つ
const N = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export function midi(name) {
  const m = /^([A-G])([#b]?)(\d)$/.exec(name);
  if (!m) throw new Error(`音の 名前が ちがう: ${name}`);
  return 12 * (Number(m[3]) + 1) + N[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
}
export const hz = (n) => 440 * 2 ** ((n - 69) / 12);
// 「Am」→ [根音, 3度, 5度]（中央の ドの 下の オクターブ）
export function chordTones(c) {
  const m = /^([A-G][#b]?)(m?)$/.exec(c);
  if (!m) throw new Error(`和音が ちがう: ${c}`);
  const root = midi(`${m[1]}3`);
  return [root, root + (m[2] ? 3 : 4), root + 7];
}
export function parseBar(bar) {
  let at = 0;
  return bar
    .trim()
    .split(/\s+/)
    .map((x) => {
      const m = /^(r|[A-G][#b]?\d)(?:\/(\d)|\*([\d.]+))?$/.exec(x);
      if (!m) throw new Error(`音ぷが ちがう: ${x}`);
      const len = m[2] ? 1 / Number(m[2]) : m[3] ? Number(m[3]) : 1;
      const out = { at, len, note: m[1] === "r" ? null : midi(m[1]) };
      at += len;
      return out;
    });
}

export const TUNES = {
  // 山の 道（ホーム・地図・ずかん）
  yama: {
    bpm: 92,
    chords: ["C", "Am", "F", "G", "C", "Em", "F", "G", "F", "G", "Em", "Am", "Dm", "G", "C", "C"],
    melody: [
      "G4/2 C5/2 E5 D5/2 C5/2 G4",
      "A4/2 C5/2 E5 D5 C5",
      "A4/2 C5/2 F5 E5/2 D5/2 C5",
      "D5*1.5 E5/2 D5*2",
      "G4/2 C5/2 E5 G5 E5",
      "B4/2 E5/2 G5 F5/2 E5/2 B4",
      "A4/2 C5/2 F5 E5/2 D5/2 C5/2 A4/2",
      "B4 D5 G5*2",
      "A5 G5/2 F5/2 E5/2 F5/2 C5",
      "G5 F5/2 E5/2 D5 B4",
      "E5/2 G5/2 B5 A5/2 G5/2 E5",
      "A5*1.5 G5/2 E5 C5",
      "D5/2 F5/2 A5 G5/2 F5/2 D5",
      "G5/2 F5/2 E5/2 D5/2 B4 D5",
      "C5 E5/2 D5/2 C5*2",
      "r*2 G4/2 A4/2 G4",
    ],
    arp: [0, 2, 3, 2, 4, 3, 2, 1],
    bass: [[0, 0, 1.5], [2, 2, 1]],
    drums: { shaker: [1, 3], soft: true },
  },
  // たたかい。考えている あいだは 伴奏だけに なる
  tatakai: {
    bpm: 126,
    chords: ["Am", "Am", "F", "G", "Am", "Am", "F", "E", "Dm", "G", "C", "Am", "F", "G", "E", "E"],
    melody: [
      "A4/2 C5/2 E5 E5/2 D5/2 C5/2 D5/2",
      "E5*1.5 C5/2 A4*2",
      "F5/2 E5/2 D5/2 C5/2 A4 C5",
      "B4/2 C5/2 D5 G4 B4",
      "A4/2 C5/2 E5 E5/2 D5/2 C5/2 D5/2",
      "E5 A5 G5/2 E5/2 C5",
      "F5*1.5 E5/2 C5 A4",
      "B4*2 G#4 B4",
      "D5/2 E5/2 F5 F5/2 E5/2 D5",
      "G5*1.5 F5/2 D5 B4",
      "E5/2 F5/2 G5 G5/2 F5/2 E5",
      "A5*1.5 G5/2 E5*2",
      "F5/2 F5/2 A5 G5/2 F5/2 C5",
      "D5/2 E5/2 G5 F5/2 E5/2 D5",
      "E5*1.5 D5/2 B4 G#4",
      "B4/2 C5/2 D5/2 B4/2 G#4 E4",
    ],
    arp: [0, 3, 2, 3, 1, 3, 2, 3],
    bass: [[0, 0, 0.5], [1, 0, 0.5], [1.5, 0, 0.5], [2, 2, 0.5], [3, 0, 0.5], [3.5, 2, 0.5]],
    drums: { kick: [0, 2], snare: [1, 3], hat: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5] },
  },
  // ぬし（関門・金バッジ）
  nushi: {
    bpm: 112,
    chords: ["Cm", "Cm", "Ab", "Bb", "Cm", "Cm", "Ab", "G", "Fm", "Cm", "Ab", "Eb", "Fm", "G", "Cm", "G"],
    melody: [
      "C5*1.5 D5/2 Eb5*2",
      "G5*1.5 F5/2 Eb5 C5",
      "C5*1.5 Eb5/2 Ab5*2",
      "F5*1.5 D5/2 Bb4*2",
      "C5*1.5 D5/2 Eb5*2",
      "G5 C6 Bb5/2 G5/2 Eb5",
      "Ab5*1.5 G5/2 Eb5 C5",
      "D5*2 B4*2",
      "F5/2 G5/2 Ab5 Ab5/2 G5/2 F5",
      "Eb5*1.5 D5/2 C5*2",
      "Eb5/2 F5/2 Ab5 G5/2 F5/2 Eb5",
      "G5*2 Eb5*2",
      "Ab5*1.5 G5/2 F5 C5",
      "D5*1.5 Eb5/2 F5/2 Eb5/2 D5",
      "C5*3 r",
      "G4/2 Ab4/2 B4/2 D5/2 G5*2",
    ],
    arp: [0, 0, 3, 2, 0, 0, 3, 2],
    bass: [[0, 0, 0.9], [1, 0, 0.5], [2, 0, 0.9], [3, 2, 0.5], [3.5, 0, 0.5]],
    drums: { kick: [0, 1.5, 2], snare: [1, 3], hat: [0.5, 1.5, 2.5, 3.5] },
  },
};

// 曲 → 音の ならび [{t: ぱく, len, note(MIDI)|null, inst, vol}]（t の 順）
export function compile(tune) {
  const out = [];
  const put = (t, len, note, inst, vol = 1) => out.push({ t, len, note, inst, vol });
  tune.chords.forEach((c, i) => {
    const b = i * 4;
    const [r, m, f] = chordTones(c);
    const tones = [r, m, f, r + 12, m + 12];
    for (const [at, k, len] of tune.bass) put(b + at, len, tones[k] - 12, "bass");
    tune.arp.forEach((k, j) => put(b + j / 2, 0.5, tones[k] + 12, "arp", j % 2 ? 0.7 : 1));
    for (const q of parseBar(tune.melody[i])) if (q.note !== null) put(b + q.at, q.len, q.note, "lead");
    for (const [name, list] of Object.entries(tune.drums)) if (Array.isArray(list)) for (const at of list) put(b + at, 0.1, null, name);
  });
  return { bpm: tune.bpm, beats: tune.chords.length * 4, events: out.sort((a, b) => a.t - b.t) };
}
