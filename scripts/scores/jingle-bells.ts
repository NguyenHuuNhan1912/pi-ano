import { pattern, type Score } from "../score.ts";

const verse =
  "G3:1 E4 D4 C4 | G3:3 G3:.5 G3 | G3:1 E4 D4 C4 | A3:4 | A3:1 F4 E4 D4 | B3:4 | G4:1 G4 F4 D4 | E4:4 |" +
  "G3:1 E4 D4 C4 | G3:4 | G3:1 E4 D4 C4 | A3:3 A3:1 | A3 F4 E4 D4 | G4 G4 G4 G4 | A4 G4 F4 D4 | C4:2 G4 |";
const chorus =
  "E4:1 E4 E4:2 | E4:1 E4 E4:2 | E4:1 G4 C4:1.5 D4:.5 | E4:4 | F4:1 F4 F4:1.5 F4:.5 | F4:1 E4 E4 E4:.5 E4 | E4:1 D4 D4 E4 | D4:2 G4 |" +
  "E4:1 E4 E4:2 | E4:1 E4 E4:2 | E4:1 G4 C4:1.5 D4:.5 | E4:4 | F4:1 F4 F4:1.5 F4:.5 | F4:1 E4 E4 E4:.5 E4 | G4:1 G4 F4 D4 | C4:4 |";
const shapes = { C: "C3:2 G2", F: "F2:2 C3", G: "G2:2 D3" };

export default {
  slug: "jingle-bells",
  title: "Jingle Bells",
  artist: "James Lord Pierpont",
  description: {
    vi: "Ra đời năm 1857 mà đến giờ nghe vẫn khó ngồi yên. Phiên khúc và điệp khúc chỉ dựa trên ba thế bấm tay trái.",
    en: "Written in 1857 and still impossible to sit still through. Verse and chorus over three steady bass shapes.",
  },
  category: "beginner",
  difficulty: "beginner",
  bpm: 152,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#0f2b27", "#a5efd2", "#e88b7d"],
  sections: [
    { name: { vi: "Phiên khúc", en: "Verse" }, fromBar: 1, toBar: 16 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 17, toBar: 32 },
  ],
  voices: [
    { hand: "right", velocity: 0.7, score: verse + chorus },
    { hand: "left", velocity: 0.5, score: pattern("C C C F F G G C  C C C F F G G C  C C C C F C G G  C C C C F C G C", shapes) },
  ],
} satisfies Score;
