import type { Score } from "../score.ts";

// Transcribed from the two-hand sheet of the chorus shared by Piano Sol,
// https://pianosol.vn/sheet-piano-dung-lam-trai-tim-anh-dau-son-tung-mtp/
// The tempo is that of the recording (the sheet says 100). The "8va" signs over
// the left hand are not followed: they would put both hands on the same keys.

const chorus = {
  right: `
    r:2 E5:.5 D5 C5 A4 |
    C5:1 D5 E5:.5 D5 C5 A4 |
    C5:2 C5:.5 D5 E5 G5 |
    A5:1 E5 D5:.5 G5:1 G5:.5 |
    ~:2 G5:.5 E5 D5 C5 |
    A4:1 C5 D5:.5 G5:1 E5:.5 |
    ~:2 C5:.5 D5 E5 G5 |
    A5:1 E5 D5:.5 G5:1 G5:.5 |
    ~:.5 D5:1 C#5:.5 ~:1.5 F4:.5 |
    A4:1 E5 D5:.5 C5:1 C5:.5 |
    ~:2 C5:.5 D5 E5 G5 |
  `,
  left: `
    r:4 |
    D3:.5 A3 D4:1 G2:.5 D3 G3:1 |
    C3:.5 G3 C4 G3 C3+G3+Bb3:1 C3+G3+Bb3 |
    F2:.5 C3 F3 C3 F3 C3 F3:1 |
    E2:.5 B2 E3 B2 E3 B2 E3:1 |
    D3:.5 A3 D4:1 G2:.5 D3 G3:1 |
    C3:.5 G3 C4 G3 C3+G3+Bb3:1 C3+G3+Bb3 |
    F2:.5 C3 F3 C3 F3 C3 F3:1 |
    E2:.5 B2 E3 B2 E2+A2+C#3:2 |
    D3:.5 A3 D4:1 G2:.5 D3 G3:1 |
    C3:.5 G3 C4 G3 C4:2 |
  `,
};

const chorusTwo = {
  right: `
    A5:1 E5 D5:.5 G5:1 G5:.5 |
    ~:2 G5:.5 E5 D5 C5 |
    A4:1 C5 D5:.5 G5:1 E5:.5 |
    ~:2 C5:.5 D5 E5 G5 |
    A5:1 E5 D5:.5 G5:1 G5:.5 |
    ~:.5 D5:1 C#5:.5 ~:1.5 F4:.5 |
    A4:1 E5 D5:.5 C5:1 C5:.5 |
    ~:3 r:.5 F4 |
    A4:1 E5 D5:.5 C5:1 C5:.5 |
    ~:1 r:3 |
  `,
  left: `
    F2:.5 C3 F3 G3 A3:1 F3 |
    E2:.5 B2 E3 F#3 G3:1 E3 |
    D3:.5 A3 D4 A3 G2 D3 G3 D3 |
    C3:.5 G3 C4 G3 C3+G3+Bb3:1 C3+G3+Bb3 |
    F2:.5 C3 F3 C3 F3 C3 F3:1 |
    E2:.5 B2 E3 B2 E2+A2+C#3:2 |
    D3:.5 A3 D4:1 G2:.5 D3 G3:1 |
    C3:.5 G3 C4 G3 C4:2 |
    D3:.5 A3 D4:1 G2:.5 D3 G3:1 |
    C2+C3:1 r:3 |
  `,
};

const parts = [chorus, chorusTwo];

export default {
  slug: "dung-lam-trai-tim-anh-dau",
  title: "Đừng Làm Trái Tim Anh Đau",
  artist: "Sơn Tùng M-TP",
  description: {
    vi: "Trích đoạn điệp khúc, ngắn và dễ nhớ. Tay phải mỗi lúc chỉ một nốt, hợp để tập ghép hai tay.",
    en: "The chorus only, short and easy to remember. The right hand plays one note at a time, good for putting two hands together.",
  },
  category: "pop",
  difficulty: "beginner",
  bpm: 125,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#2b1420", "#ffb0c4", "#b85c7e"],
  sections: [
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 1, toBar: 11 },
    { name: { vi: "Điệp khúc 2", en: "Chorus 2" }, fromBar: 12, toBar: 21 },
  ],
  voices: [
    { hand: "right", velocity: 0.74, score: parts.map((part) => part.right).join("") },
    { hand: "left", velocity: 0.46, score: parts.map((part) => part.left).join("") },
  ],
} satisfies Score;
