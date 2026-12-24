import type { Score } from "../score.ts";

const A = "C4:1 C4 G4 G4 | A4 A4 G4:2 | F4:1 F4 E4 E4 | D4 D4 C4:2 |";
const B = "G4:1 G4 F4 F4 | E4 E4 D4:2 |";
const bassA = "C3:2 E3 | F3 E3 | D3 C3 | G2 C3 |";
const bassB = "E3:2 D3 | C3 G2 |";

export default {
  slug: "twinkle-twinkle",
  title: "Twinkle, Twinkle, Little Star",
  artist: { vi: "Dân gian", en: "Traditional" },
  description: {
    vi: "Sáu nốt, một thế tay và giai điệu bạn đã thuộc lòng. Không có bài đầu tiên nào hợp hơn.",
    en: "Six notes, one hand position and a tune you already know by heart. The best first piece there is.",
  },
  category: "beginner",
  difficulty: "beginner",
  bpm: 100,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#1b1a3a", "#c9b8ff", "#6f8cf0"],
  sections: [
    { name: { vi: "Mở đầu", en: "Opening" }, fromBar: 1, toBar: 4 },
    { name: { vi: "Đoạn giữa", en: "Middle" }, fromBar: 5, toBar: 8 },
    { name: { vi: "Trở lại", en: "Return" }, fromBar: 9, toBar: 12 },
  ],
  voices: [
    { hand: "right", velocity: 0.68, score: A + B + B + A },
    { hand: "left", velocity: 0.5, score: bassA + bassB + bassB + bassA },
  ],
} satisfies Score;
