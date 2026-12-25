import { instrumental, type Score } from "../score.ts";

// Transcribed from the first page of a piano sheet (arranged by Quoc Trieu Bui),
// 15 bars; the sheet goes on after that. The trill sign in bar 8 is left out.

const intro = instrumental(`
  r:3 E5:.5 F5:.25 G5 | ~:1 E5:.5 F5:.25 G5 ~:1 E5:.5 F5:.25 G5 |
  ~:.5 G5 E5 A5:.25 B4+G5 ~:.5 G5 E5:.25 D5 C5:.5 | D5:.75 A4:.25 E5 D5 C5:.5 D5 C5:.25 D5 ~ G5:.75 |
  G4+E5:3 E5:.5 F5:.25 C5+G5 | ~:1 E5:.5 F5:.25 B4+G5 ~:1 E5:.5 F5:.25 C5+G5 |
  ~:.5 C5+G5 E5 A5:.25 B4+G5 ~:.5 B4+G5 E5:.25 D5 C5:.5 | A4+D5:.75 A4:.25 E5 D5 C5:.5 D5 E5 D5 C5 |
  F4+C5:.5 C4:.25 F4 ~:.5 G4 E4:1
`);

const verse = `
  A4:.75 G4:.25 |
  A4:.5 C5 D5 E5 E5 D5 D5 G4+B4 | G4+B4 A4+C5 A4+C5:2 A4:.75 G4:.25 |
  A4:.5 C5 D5 E5 E5 D5 D5 G4+B4 | G4+B4 C4+G4:1 C4+G4:1.5 C5:.5 B4 |
  A4:2 D5:1.5 B4:.5 | B4 C5 D5 G4 ~:1 C5:.5 B4 |
`;

const F_TO_G = "F3:.5 C4 F4 C4 G3 D4 G4 D4 |";

export default {
  slug: "noi-nay-co-anh",
  title: "Nơi Này Có Anh",
  artist: "Sơn Tùng M-TP",
  description: {
    vi: "Phần mở đầu và những câu hát đầu, chép từ phổ nhạc. Tay trái rải đều từng nốt, hợp để tập phối hợp hai tay.",
    en: "The opening and the first lines, from the sheet. The left hand plays steady broken chords: good practice for using both hands together.",
  },
  category: "pop",
  difficulty: "intermediate",
  bpm: 92,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#2a1b22", "#ffc1cf", "#7a86c2"],
  sections: [
    { name: { vi: "Dạo đầu", en: "Intro" }, fromBar: 1, toBar: 9 },
    { name: { vi: "Lời một", en: "Verse" }, fromBar: 10, toBar: 15 },
  ],
  voices: [
    { hand: "right", velocity: 0.74, score: intro + verse },
    {
      hand: "left",
      velocity: 0.46,
      score: `
        r:4 | F3+C4:2 G3+D4 | A3+E4 E3+D4 | F3+C4 G3+D4 |
        C4:.75 D4 E4 G4 C4:1 | ${F_TO_G} A3:.5 E4 G4 E4 E3 B3 D4 B3 | ${F_TO_G}
        C3:1.75 C4:.25 C2+C3:2 | F3:.5 C4 F4 C4 G3 D4 G4 D4:.25 A4 | ~:.5 E4 G4:1.5 E4:.5 A4 E4 |
        ${F_TO_G} C3:.5 G3:2 G3:.5 C4:.75 F3:.25 | ~:.5 C4 F4 C4 G3+G4:1 E4 |
        E3:.5 B3 E4 B3 A2 E3 G3 E3 |
      `,
    },
    // Struck while the note tied over from the bar before still sounds.
    { hand: "left", velocity: 0.46, score: `${"r:4 |".repeat(10)} A3:.5 r:3.5 | r:4 | r | F4:.5 r:3.5 | r:4 |` },
  ],
} satisfies Score;
