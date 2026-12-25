import type { Score } from "../score.ts";

// The tune and the chords are from the sheet arranged by Our Garden Music Class,
// shared by Piano Sol: https://pianosol.vn/sheet-piano-chung-ta-cua-tuong-lai-free-download/
// The sheet has one staff only, so the left hand is arranged for this app from its
// chord names: Dm, Gm, C, F and A7/E. Repeats are written out.

const firstVerse = {
  right: `
    r:3.5 D4:.5 |
    F4:.5 G4 A4 G4 A4 C5 D5 C5 |
    ~:.5 F4 G4:1 ~:2 |
    ~:2 F4:.5 G4 A4 G4 |
    ~:4 |
    r:.5 G4 G4 F4 G4 A4 C5 A4 |
    ~:2 G4:.5 A4 C5 A4 |
    ~:1 G4:.5 F4 ~ D4 ~:1 |
    r:1 A4:.5 A4 A4 A4 A4 G4 |
    ~:.5 A4 ~ A4 A4 C5 D5 A4 |
    ~:.5 F4 G4:1 ~:2 |
    ~:2 F4:.5 G4 A4 G4 |
    ~:3 r:.5 D4 |
    F4:.5 G4 G4 F4 A4 _G4 F4 F4 |
    ~:4 |
    ~:4 |
    ~:4 |
  `,
  left: `
    D2:.5 A2 D3 A2 F3:1 D3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    F2:.5 C3 F3 C3 A3:1 F3 |
    E2:.5 A2 C#3 A2 G3:1 C#3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    F2:.5 C3 F3 C3 A3:1 F3 |
    E2:.5 A2 C#3 A2 G3:1 C#3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
  `,
};

const prechorus = {
  right: `
    A4:1 C5 D5 F5 |
    G5:1 F5:3 |
    ~:1 D5:.5 C5 D5:1 F5 |
    G5:1 F5 D5 C5 |
    A4:1 G4 F4 C5:.5 A4 |
    ~:4 |
    ~:2 C5:.5 D5 F5:1 |
    A5:4 |
    A4:1 C5 D5 F5 |
    G5:1 F5 ~:2 |
    ~:2 r:.5 F5 E5 C5 |
    ~:1 A4:.5 G4 ~:2 |
    r:.5 G4 G4 F4 A4:1 F4:.5 F4 |
    ~:4 |
  `,
  left: `
    D2:.5 A2 D3 A2 F3:1 D3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    F2:.5 C3 F3 C3 A3:1 F3 |
    E2:.5 A2 C#3 A2 G3:1 C#3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    F2:.5 C3 F3 C3 A3:1 F3 |
  `,
};

const chorus = {
  right: `
    r:1 F5:.5 G5 A5:1 G5 |
    F5:1 D5:3 |
    r:.5 D5 F5 G5 A5 G5 G5:1 |
    F5:1 D5:3 |
    r:.5 D5 F5 G5 A5 G5 F5 G5 |
    ~:1 F5:.5 G5 ~:1 F5:.5 G5 |
    ~:1 G5:.5 F5 G5 A5 C6 A5 |
    ~:1 G5:3 |
    A5:.5 G5 F5:1 G5 F5:.5 _G5 |
    F5:1 D5 ~:1.5 D5:.5 |
    A5:.5 G5 F5 G5 G5 F5 G5:1 |
    F5:1 D5:3 |
    r:.5 F5 F5 F5 F5 G5 A5 G5 |
    ~:1 F5:.5 G5 ~:1 F5:.5 G5 |
    ~:.5 C5 D5 F5 A5 _G5 F5 F5 |
    ~:1 _G5 A5:.5 G5 F5 F5 |
    ~:1 _G5 _A6:.5 _G6 _F6 _F6 |
    ~:1.5 _D6:.5 ~:2 |
    ~:4 |
  `,
  left: `
    F2:.5 C3 A3:1 E2:.5 A2 C#3:1 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    F2:.5 C3 F3 C3 A3:1 F3 |
    E2:.5 A2 C#3 A2 G3:1 C#3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    F2:.5 C3 F3 C3 A3:1 F3 |
    E2:.5 A2 C#3 A2 G3:1 C#3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
  `,
};

const secondVerse = {
  right: `
    r:1 A4:1/3 A4 G4 A4 A4 G4 A4:1 |
    ~:1 A4:1/3 A4 G4 A4 A4 G4 A4:1 |
    r:1 A4:1/3 A4 G4 A4 A4 G4 A4:1 |
    A4:1/3 A4 G4 A4 A4 G4 A4 A4 G4 A4:1 |
    r:1 G4:1/3 G4 F4 G4 G4 F4 G4:.75 G4:.25 |
    G4:1 G4:1/3 G4 F4 G4 G4 F4 G4:.75 G4:.25 |
    G4:1 G4:1/3 G4 F4 G4 G4 F4 G4:1 |
    G4:1/3 G4 F4 G4 G4 F4 G4 G4 F4 G4:.5 F4 |
    r:1 A4:.5 G4 ~ G4:.25 F4 G4:.5 D4 |
    r:1 A4:.5 G4 ~ G4:.25 F4 G4:.5 D4 |
    r:1 A4:.5 G4 ~ G4:.25 F4 G4:.5 D4 |
    r:.5 D4 A4:1/3 G4 G4 G4 G4 F4 G4:.5 G4 |
    r:1 G4:.75 F4:.25 G4:.75 F4:.25 G4:.5 G4 |
    r:.5 C4 G4:.75 F4:.25 G4:.75 F4:.25 A4:.5 F4 |
    ~:2 G4:.75 F4:.25 A4:.5 F4 |
    r:.5 F4 F4:.75 G4:.25 G4:.75 F4:.25 A4:.5 F4 |
    ~:4 |
  `,
  left: `
    D2:.5 A2 D3 A2 F3:1 D3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    F2:.5 C3 F3 C3 A3:1 F3 |
    E2:.5 A2 C#3 A2 G3:1 C#3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    F2:.5 C3 F3 C3 A3:1 F3 |
    E2:.5 A2 C#3 A2 G3:1 C#3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
  `,
};

const prechorusAgain = {
  right: `
    A4:1 C5 D5 F5 |
    G5:1 F5:3 |
    ~:1 D5:.5 C5 D5:1 F5 |
    G5:1 F5 D5 C5 |
    A4:1 G4 F4 C5:.5 A4 |
    ~:4 |
    ~:2 C5:.5 D5 F5:1 |
    A5:4 |
    A4:1 C5 D5 F5 |
    G5:1 F5 ~:2 |
    ~:2 r:.5 F5 E5 C5 |
    ~:1 A4:.5 G4 ~:2 |
    r:.5 G4 G4 F4 A4:1 F4:.5 F4 |
    ~:4 |
  `,
  left: `
    D2:.5 A2 D3 A2 F3:1 D3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    F2:.5 C3 F3 C3 A3:1 F3 |
    E2:.5 A2 C#3 A2 G3:1 C#3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    F2:.5 C3 F3 C3 A3:1 F3 |
  `,
};

const chorusTwo = {
  right: `
    r:1 F5:.5 G5 A5:1 G5 |
    F5:1 D5:3 |
    r:.5 D5 F5 G5 A5 G5 G5:1 |
    F5:1 D5:3 |
    r:.5 D5 F5 G5 A5 G5 F5 G5 |
    ~:1 F5:.5 G5 ~:1 F5:.5 G5 |
    ~:1 G5:.5 F5 G5 A5 C6 A5 |
    ~:1 G5:3 |
    A5:.5 G5 F5:1 G5 F5:.5 _G5 |
    F5:1 D5 ~:1.5 D5:.5 |
    A5:.5 G5 F5 G5 G5 F5 G5:1 |
    F5:1 D5:3 |
    r:.5 F5 F5 F5 F5 G5 A5 G5 |
    ~:1 F5:.5 G5 ~:1 F5:.5 G5 |
    ~:.5 C5 D5 F5 A5 _G5 F5 F5 |
    ~:1 _G5 A5:.5 G5 F5 F5 |
    ~:1 _G5 _A6:.5 _G6 _F6 _F6 |
    ~:1.5 _D6:.5 ~:2 |
    ~:4 |
  `,
  left: `
    F2:.5 C3 A3:1 E2:.5 A2 C#3:1 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    F2:.5 C3 F3 C3 A3:1 F3 |
    E2:.5 A2 C#3 A2 G3:1 C#3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    F2:.5 C3 F3 C3 A3:1 F3 |
    E2:.5 A2 C#3 A2 G3:1 C#3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
  `,
};

const lastChorus = {
  right: `
    r:1 F5:.5 G5 A5:1 G5 |
    F5:1 D5:3 |
    r:.5 D5 F5 G5 A5 G5 G5:1 |
    F5:1 D5:3 |
    r:.5 D5 F5 G5 A5 G5 F5 G5 |
    ~:1 F5:.5 G5 ~:1 F5:.5 G5 |
    ~:1 G5:.5 F5 G5 A5 C6 A5 |
    ~:1 G5:3 |
    A5:.5 G5 F5:1 G5 F5:.5 _G5 |
    F5:1 D5 ~:1.5 D5:.5 |
    A5:.5 G5 F5 G5 G5 F5 G5:1 |
    F5:1 D5:3 |
    r:.5 F5 F5 F5 F5 G5 A5 G5 |
    ~:1 F5:.5 G5 ~:1 F5:.5 G5 |
    ~:.5 C5 D5 F5 A5 _G5 F5 F5 |
    ~:1 _G5 A5:.5 G5 F5 F5 |
    ~:1 _G5 _A6:.5 _G6 _F6 _F6 |
    ~:1.5 _D6:.5 ~:2 |
    ~:4 |
  `,
  left: `
    D2:.5 A2 F3:1 E2:.5 A2 C#3:1 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    F2:.5 C3 F3 C3 A3:1 F3 |
    E2:.5 A2 C#3 A2 G3:1 C#3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    G2:.5 D3 G3 D3 Bb3:1 G3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    C2:.5 G2 C3 G2 E3:1 C3 |
    F2:.5 C3 F3 C3 A3:1 F3 |
    E2:.5 A2 C#3 A2 G3:1 C#3 |
    D2:.5 A2 D3 A2 F3:1 D3 |
    D2+A2+D3:4 |
  `,
};

const parts = [firstVerse, prechorus, chorus, secondVerse, prechorusAgain, chorusTwo, lastChorus];

export default {
  slug: "chung-ta-cua-tuong-lai",
  title: "Chúng Ta Của Tương Lai",
  artist: "Sơn Tùng M-TP",
  description: {
    vi: "Cả bài đi trên năm hợp âm. Tay phải chỉ một nốt mỗi lúc, chú ý đoạn đọc nhanh có chùm ba.",
    en: "The whole song moves through five chords. The right hand plays one note at a time; watch the triplets in the fast spoken part.",
  },
  category: "pop",
  difficulty: "intermediate",
  bpm: 146,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#101f2c", "#9fe0e8", "#4c8fa6"],
  sections: [
    { name: { vi: "Lời một", en: "First verse" }, fromBar: 1, toBar: 17 },
    { name: { vi: "Dẫn vào điệp khúc", en: "Pre-chorus" }, fromBar: 18, toBar: 31 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 32, toBar: 50 },
    { name: { vi: "Lời hai", en: "Second verse" }, fromBar: 51, toBar: 67 },
    { name: { vi: "Dẫn vào điệp khúc", en: "Pre-chorus" }, fromBar: 68, toBar: 81 },
    { name: { vi: "Điệp khúc 2", en: "Chorus 2" }, fromBar: 82, toBar: 100 },
    { name: { vi: "Điệp khúc cuối", en: "Last chorus" }, fromBar: 101, toBar: 119 },
  ],
  voices: [
    { hand: "right", velocity: 0.74, score: parts.map((part) => part.right).join("") },
    { hand: "left", velocity: 0.46, score: parts.map((part) => part.left).join("") },
  ],
} satisfies Score;
