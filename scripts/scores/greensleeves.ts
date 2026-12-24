import { pattern, type Score } from "../score.ts";

const verse =
  "C5:1 D5:.5 E5:.75 F5:.25 E5:.5 | D5:1 B4:.5 G4:.75 A4:.25 B4:.5 | C5:1 A4:.5 A4:.75 G#4:.25 A4:.5 | B4:1 G#4:.5 E4:1 A4:.5 |" +
  "C5:1 D5:.5 E5:.75 F5:.25 E5:.5 | D5:1 B4:.5 G4:.75 A4:.25 B4:.5 | C5:.75 B4:.25 A4:.5 G#4:.75 F#4:.25 G#4:.5 | A4:3 |";
const chorus =
  "G5:1.5 G5:.75 F#5:.25 E5:.5 | D5:1 B4:.5 G4:.75 A4:.25 B4:.5 | C5:1 A4:.5 A4:.75 G#4:.25 A4:.5 | B4:1 G#4:.5 E4:1.5 |" +
  "G5:1.5 G5:.75 F#5:.25 E5:.5 | D5:1 B4:.5 G4:.75 A4:.25 B4:.5 | C5:.75 B4:.25 A4:.5 G#4:.75 F#4:.25 G#4:.5 |";
const shapes = {
  Am: "A2:.5 E3 A3 C4 A3 E3",
  G: "G2:.5 D3 G3 B3 G3 D3",
  E: "E2:.5 B2 E3 G#3 E3 B2",
  C: "C3:.5 G3 C4 E4 C4 G3",
  AmE: "A2:.5 E3 A3 E2 B2 E3",
  End: "A2:.5 E3 A3 C4:1.5",
};

export default {
  slug: "greensleeves",
  title: "Greensleeves",
  artist: { vi: "Dân ca Anh", en: "Traditional English" },
  description: {
    vi: "Bản ballad thế kỷ 16 đung đưa nhẹ theo nhịp 6/8. Tay trái cuộn như sóng, giai điệu lướt bên trên.",
    en: "A sixteenth-century ballad that rocks gently in six-eight. The left hand rolls like waves; the melody floats above it.",
  },
  category: "classical",
  difficulty: "intermediate",
  bpm: 92,
  timeSignature: [6, 8],
  colors: ["#13291a", "#c5efb0", "#5e9a6b"],
  sections: [
    { name: { vi: "Phiên khúc", en: "Verse" }, fromBar: 1, toBar: 9 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 10, toBar: 17 },
    { name: { vi: "Phiên khúc, lặp lại", en: "Verse, repeat" }, fromBar: 18, toBar: 25 },
    { name: { vi: "Điệp khúc cuối", en: "Last chorus" }, fromBar: 26, toBar: 33 },
  ],
  voices: [
    { hand: "right", velocity: 0.66, score: "r:2.5 A4:.5 |" + verse + chorus + "A4:2.5 A4:.5 |" + verse + chorus + "A4:3 |" },
    {
      hand: "left",
      velocity: 0.46,
      score:
        "r:3 | " +
        pattern("Am G Am E Am G AmE Am  C G Am E C G AmE Am  Am G Am E Am G AmE Am  C G Am E C G AmE End", shapes),
    },
  ],
} satisfies Score;
