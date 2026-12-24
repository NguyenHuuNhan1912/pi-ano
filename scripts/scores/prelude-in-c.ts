import type { Score } from "../score.ts";

/** Bars 1-32 all break a five-note chord the same way, twice per bar. */
const chords = `
  C4 E4 G4 C5 E5 / C4 D4 A4 D5 F5 / B3 D4 G4 D5 F5 / C4 E4 G4 C5 E5
  C4 E4 A4 E5 A5 / C4 D4 F#4 A4 D5 / B3 D4 G4 D5 G5 / B3 C4 E4 G4 C5
  A3 C4 E4 G4 C5 / D3 A3 D4 F#4 C5 / G3 B3 D4 G4 B4 / G3 Bb3 E4 G4 C#5
  F3 A3 D4 A4 D5 / F3 Ab3 D4 F4 B4 / E3 G3 C4 G4 C5 / E3 F3 A3 C4 F4
  D3 F3 A3 C4 F4 / G2 D3 G3 B3 F4 / C3 E3 G3 C4 E4 / C3 G3 Bb3 C4 E4
  F2 F3 A3 C4 E4 / F#2 C3 A3 C4 Eb4 / Ab2 F3 B3 C4 D4 / G2 F3 G3 B3 D4
  G2 E3 G3 C4 E4 / G2 D3 G3 C4 F4 / G2 D3 G3 B3 F4 / G2 Eb3 A3 C4 F#4
  G2 E3 G3 C4 G4 / G2 D3 G3 C4 F4 / G2 D3 G3 B3 F4 / C2 C3 G3 Bb3 E4`
  .trim()
  .split(/\s*[/\n]\s*/)
  .map((chord) => chord.split(" "));

const twice = (half: string) => `${half} ${half} |`;
const right = chords.map(([, , a, b, c]) => twice(`r:.5 ${a}:.25 ${b} ${c} ${a} ${b} ${c}`)).join("");
const bass = chords.map(([low]) => twice(`${low}:2`)).join("");
const tenor = chords.map(([, second]) => twice(`r:.25 ${second}:1.75`)).join("");

export default {
  slug: "prelude-in-c",
  title: "Prelude in C Major, BWV 846",
  artist: "Johann Sebastian Bach",
  description: {
    vi: "Một mẫu hình, ba mươi lăm ô nhịp và đủ mọi sắc thái của hòa âm. Hãy giữ nhịp thật đều và để các hợp âm tự lên tiếng.",
    en: "One figure, thirty-five bars, and every colour harmony has to offer. Keep it even and let the chords do the talking.",
  },
  category: "classical",
  difficulty: "advanced",
  bpm: 69,
  timeSignature: [4, 4],
  featured: true,
  colors: ["#10253a", "#a9dcff", "#4f86c6"],
  sections: [
    { name: { vi: "Mở đầu", en: "Opening" }, fromBar: 1, toBar: 11 },
    { name: { vi: "Đi xuống", en: "Descent" }, fromBar: 12, toBar: 19 },
    { name: { vi: "Căng dần", en: "Tension" }, fromBar: 20, toBar: 31 },
    { name: { vi: "Giải quyết", en: "Resolution" }, fromBar: 32, toBar: 35 },
  ],
  voices: [
    {
      hand: "right",
      velocity: 0.56,
      score:
        right +
        "r:.5 F3:.25 A3 C4 F4 C4 A3 C4 A3 F3 A3 F3 D3 F3 D3 |" +
        "r:.5 G3:.25 B3 D4 F4 D4 B3 D4 B3 G3 B3 D3 F3 E3 D3 |" +
        "E4+G4+C5:4 |",
    },
    { hand: "left", velocity: 0.54, score: bass + "C2:4 | C2:4 | C2:4 |" },
    { hand: "left", velocity: 0.48, score: tenor + "r:.25 C3:3.75 | r:.25 B2:3.75 | C3:4 |" },
  ],
} satisfies Score;
