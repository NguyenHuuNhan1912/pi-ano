import type { Score } from "../score.ts";

const A1 = "E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | E4:1.5 D4:.5 D4:2 |";
const A2 = "E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:.5 C4:2 |";
const B = "D4:1 D4 E4 C4 | D4 E4:.5 F4 E4:1 C4 | D4 E4:.5 F4 E4:1 D4 | C4 D4 G3:2 |";
const bassA1 = "C3+G3:4 | G2+D3 | C3+G3 | C3+G3:2 G2+D3 |";
const bassA2 = "C3+G3:4 | G2+D3 | C3+G3 | G2+D3:2 C3+G3 |";
const bassB = "G2+D3:2 C3+G3 | G2+D3 C3+G3 | G2+D3 E2+B2 | A2+E3:1 D2+A2 G2+D3:2 |";

export default {
  slug: "ode-to-joy",
  title: "Ode to Joy",
  artist: "Ludwig van Beethoven",
  description: {
    vi: "Chủ đề trong Giao hưởng số 9. Giai điệu gần như chỉ đi từng bước liền kề, nên các ngón tay hiếm khi phải di chuyển xa.",
    en: "The theme from the Ninth Symphony. The melody moves almost entirely by step, so your fingers rarely leave home.",
  },
  category: "classical",
  difficulty: "beginner",
  bpm: 108,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#33200f", "#ffcf87", "#d97845"],
  sections: [
    { name: { vi: "Chủ đề", en: "Theme" }, fromBar: 1, toBar: 8 },
    { name: { vi: "Đoạn chuyển", en: "Bridge" }, fromBar: 9, toBar: 12 },
    { name: { vi: "Chủ đề trở lại", en: "Theme returns" }, fromBar: 13, toBar: 16 },
  ],
  voices: [
    { hand: "right", velocity: 0.7, score: A1 + A2 + B + A2 },
    { hand: "left", velocity: 0.48, score: bassA1 + bassA2 + bassB + bassA2 },
  ],
} satisfies Score;
