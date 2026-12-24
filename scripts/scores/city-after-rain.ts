import { pattern, type Score } from "../score.ts";

const verse =
  "r:.5 E4 G4 G4 A4 G4:1.5 | r:.5 D4 G4 G4 A4 B4:1.5 | r:.5 C5 C5 B4 A4 E4:1.5 | r:.5 A4 A4 G4 A4 C5:1.5 |" +
  "r:.5 E5 E5 D5 C5 G4:1.5 | r:.5 D5 D5 C5 B4 G4:1.5 | C5:1 B4:.5 A4:1 G4:.5 E4:1 | F4:1 G4:.5 A4:1.5 r:1 |";
const chorus =
  "C5:1.5 C5:.5 A4 C5 D5:1 | D5:1.5 D5:.5 B4 D5 E5:1 | E5:1.5 C5:.5 C5 D5 E5:1 | G5:1.5 E5:.5 E5:2 |" +
  "F5:1.5 E5:.5 D5 C5 A4:1 | D5:1.5 C5:.5 B4 C5 D5:1 | C5:3 r:1 |";
const shapes = {
  C: "C3:1.5 G3:.5 C4:1 G3",
  G: "G2:1.5 D3:.5 G3:1 D3",
  Am: "A2:1.5 E3:.5 A3:1 E3",
  F: "F2:1.5 C3:.5 F3:1 C3",
  End: "C3+G3:4",
};

export default {
  slug: "city-after-rain",
  title: "City After Rain",
  artist: { vi: "Sáng tác của Pi-Ano", en: "Pi-Ano Original" },
  description: {
    vi: "Bản pop tự sáng tác trên bốn hợp âm quen thuộc của vô số bài hit. Tay phải vào lệch phách một chút, nên hãy đếm nhịp theo.",
    en: "An original pop tune on the four chords behind a thousand hits. The right hand sings just off the beat, so count along.",
  },
  category: "pop",
  difficulty: "intermediate",
  bpm: 96,
  timeSignature: [4, 4],
  featured: true,
  colors: ["#0d2830", "#8fe9f2", "#6d8df2"],
  sections: [
    { name: { vi: "Phiên khúc", en: "Verse" }, fromBar: 1, toBar: 8 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 9, toBar: 16 },
    { name: { vi: "Phiên khúc hai", en: "Second verse" }, fromBar: 17, toBar: 24 },
    { name: { vi: "Điệp khúc cuối", en: "Last chorus" }, fromBar: 25, toBar: 32 },
  ],
  voices: [
    {
      hand: "right",
      velocity: 0.68,
      score: verse + chorus + "r:2 E4:.5 G4 C5 D5 |" + verse + chorus + "E4+G4+C5:4 |",
    },
    { hand: "left", velocity: 0.48, score: pattern("C G Am F C G Am F  F G Am C F G C C  C G Am F C G Am F  F G Am C F G C End", shapes) },
  ],
} satisfies Score;
