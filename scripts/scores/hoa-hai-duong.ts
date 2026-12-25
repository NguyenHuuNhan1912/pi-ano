import type { Score } from "../score.ts";

// Transcribed from the two-hand piano sheet by Việt Hùng (Hùng Music),
// shared at https://vnguitar.net/threads/hoa-hai-duong-jack-j97.20283/ and
// https://sheetnhacvn.blogspot.com/2020/10/sheet-piano-hop-am-hoa-hai-uong-jack.html
// Repeats and the coda are written out. The tempo is that of the recording (the
// sheet says 90).

const intro = {
  right: `
    _D5:2.5 _D5:.25 _C5 _A4:.5 _C5 |
    _G4:1 _C5:.25 _D5 _C5 _F4 _G4:2 |
    _G4:2.5 _A4:.25 _G4 _F4:.5 _G4:.25 _F4 |
    _D4:4 |
    _D5:2.5 _D5:.25 _C5 _A4:.5 _C5 |
    _G4:1 _C5:.25 _D5 _C5 _F4 _G4:2 |
    _G4:2.5 _A4:.25 _G4 _F4:.5 _G4:.25 _F4 |
    _D4:4 |
  `,
  left: `
    D3:.5 A3 D4 E4 F4:2 |
    G2:.5 D3 G3 A3 Bb3:1 G3 |
    C3:.5 G3 C4 D4 E4:2 |
    D2:.5 A2 D3 E3 F3:2 |
    D3:.5 A3 D4 E4 F4:2 |
    G2:.5 D3 G3 A3 Bb3:1 G3 |
    C3:.5 G3 C4 D4 E4:2 |
    D2:.5 A2 D3 E3 F3:2 |
  `,
};

const firstVerse = {
  right: `
    A4:.5 G4:.25 A4 ~:.5 C5 D4 C4 D4 F4 |
    G4:4 |
    G4:.5 F4:.25 G4 ~:.5 A4 C4 A3 C4 F4 |
    F4:2 D4 |
    A4:.5 G4:.25 A4 ~:.5 C5 D4 C4 D4 F4 |
    G4:4 |
    G4:.5 F4:.25 G4 ~:.5 A4 C4 A3 C4 F4 |
    F4:3 r:.5 A4:.25 C5 |
  `,
  left: `
    D2:.5 A2 D3 E3 F3:2 |
    G2:.5 D3 G3 A3 Bb3:2 |
    C3:.5 G3 C4:1 A2:.5 E3 G3:1 |
    D2:.5 A2 D3 E3 F3:1 A3 |
    D2:.5 A2 D3 E3 F3:2 |
    G2:.5 D3 G3 A3 Bb3:2 |
    C3:.5 G3 C4:1 A2:.5 E3 G3:1 |
    D2:.5 A2 D3 E3 F3:1 A3 |
  `,
};

const prechorus = {
  right: `
    D4:.5 D4 A4 C5 ~ A4 ~ A4 |
    D4:.5 D4 G4 A4 G4:2 |
    G4:.5 F4:.25 G4 ~:.5 F4 G4 A4:.25 C5 ~:.5 D5:.25 C5 |
    A4:1 ~:.25 G4 F4 G4 A4:1 r:.5 A4:.25 C5 |
    D4:.5 G4 A4 C5 ~ A4 ~ A4 |
    D4:.5 F4 G4 A4 G4:2 |
    A4:.5 G4:.25 A4 ~:.75 G4:.25 A4:.5 C5:.25 D5 ~:.5 G5:.25 F5 |
  `,
  left: `
    D2:.5 A2 D3 F3 A3:1 F3 |
    G2:.5 D3 G3 Bb3 D4:1 Bb3 |
    C3:.5 G3 C4 G3 E4:2 |
    F2:.5 C3 F3 G3 A3:1 C3 |
    D2:.5 A2 D3 F3 A3:1 F3 |
    G2:.5 D3 G3 Bb3 D4:1 Bb3 |
    A2:.5 E3 G3 A3 C4:2 |
  `,
};

const chorus = {
  right: `
    D5:2 r:.5 G4 A4 C5 |
    F5:.25 E5 D5:.5 F5:.25 E5 D5:.5 F5:.25 E5 D5 C5 A4:.5 C5 |
    A4:2.5 G4:.5 A4 C5 |
    D5:.25 C5 A4:.5 D5:.25 C5 A4:.5 D5:.25 C5 A4:.5 A4 D4 |
    F4:1.75 G4:.25 A4:.5 G4 A4 C5 |
    F5:.25 E5 D5:.5 F5:.25 E5 D5:.5 F5:.25 E5 D5 C5 A4:.5 C5 |
    A4:2.5 G4:.5 A4 C5 |
    D5:.25 C5 A4:.5 D5:.25 C5 A4:.5 D5:.25 C5 A4:.5 A4 C5 |
  `,
  left: `
    D3:.5 A3 D4 E4 F4:2 |
    D2:.5 D3 F3 A3 D4 A3 F3 D3 |
    A2:.5 E3 G3 A3 C4:2 |
    Bb2:.5 F3 Bb3 D4 ~:2 |
    F2:.5 C3 F3 A3 A2 E3 A3 C4 |
    D2:.5 D3 F3 A3 D4 A3 F3 D3 |
    A2:.5 E3 G3 A3 C4:2 |
    Bb2:.5 F3 Bb3 D4 ~:2 |
  `,
};

const secondVerse = {
  right: `
    D5:3 r:.5 A4:.25 A4 |
    A4:.5 A4:.25 A4 A4 G4 A4 G4 A4:.75 D4:.25 ~ A4 A4 A4 |
    A4:.5 A4:.25 A4 A4 G4 A4 G4 A4:.75 D4:.25 ~ A4 A4 A4 |
    G4:.5 G4:.25 G4 G4 G4 G4 A4 G4:.5 A4 D4:.25 D4 D4 F4 |
    D4:.5 D4:.25 D4 D4 D4 D4 F4 D4:1 A4:.5 A4 |
    D5:1 A4:.5 A4 D5:1 A4:.5 A4 |
    D5:.5 D5:.25 A4 ~ A4 A4:.5 D5 D5:.25 D5 D5 D5 A4:.5 |
    G4:.5 G4:.25 G4 G4 G4 G4 A4 G4:1 D4:.25 D4 D4 F4 |
    D4:.5 D4:.25 D4 D4 D4 D4 F4 D4:1 r:.5 A4:.25 C5 |
  `,
  left: `
    D3:.5 A3 D4 E4 F4:2 |
    D2:.5 A2 C3 D3 F3:2 |
    A2:.5 E3 G3 A3 C4:2 |
    G2:.5 D3 G3:3 |
    D2:.5 A2 C3 D3 F3:2 |
    D3:.5 A3 ~ A3 D3 A3 ~ A3 |
    A2:.5 E3 G3 A3 C4:2 |
    G2:.5 D3 G3:3 |
    D2:.5 A2 C3 D3 F3:2 |
  `,
};

const bridge = {
  right: `
    D4:.5 D4 A4 C5 ~ A4 ~ A4 |
    D4:.5 D4 G4 A4 G4:2 |
    G4:.5 F4:.25 G4 ~:.5 F4 G4 A4:.25 C5 ~:.5 D5:.25 C5 |
    A4:1 ~:.25 G4 F4 G4 A4:1 r:.5 A4:.25 C5 |
    D4:.5 G4 A4 C5 ~ A4 ~ A4 |
    D4:.5 F4 G4 A4 G4:2 |
    A4:.5 G4:.25 A4 ~:.75 G4:.25 A4:.5 C5:.25 D5 ~:.5 G5:.25 F5 |
  `,
  left: `
    D2:.5 A2 D3 F3 A3:1 F3 |
    G2:.5 D3 G3 Bb3 D4:1 Bb3 |
    C3:.5 G3 C4 G3 E4:2 |
    F2:.5 C3 F3 G3 A3:1 C3 |
    D2:.5 A2 D3 F3 A3:1 F3 |
    G2:.5 D3 G3 Bb3 D4:1 Bb3 |
    A2:.5 E3 G3 A3 C4:2 |
  `,
};

const chorusTwo = {
  right: `
    D5:2 r:.5 G4 A4 C5 |
    F5:.25 E5 D5:.5 F5:.25 E5 D5:.5 F5:.25 E5 D5 C5 A4:.5 C5 |
    A4:2.5 G4:.5 A4 C5 |
    D5:.25 C5 A4:.5 D5:.25 C5 A4:.5 D5:.25 C5 A4:.5 A4 D4 |
    F4:1.75 G4:.25 A4:.5 G4 A4 C5 |
    F5:.25 E5 D5:.5 F5:.25 E5 D5:.5 F5:.25 E5 D5 C5 A4:.5 C5 |
    A4:2.5 G4:.5 A4 C5 |
    D5:.25 C5 A4:.5 D5:.25 C5 A4:.5 D5:.25 C5 A4:.5 A4 C5 |
  `,
  left: `
    D3:.5 A3 D4 E4 F4:2 |
    D2:.5 D3 F3 A3 D4 A3 F3 D3 |
    A2:.5 E3 G3 A3 C4:2 |
    Bb2:.5 F3 Bb3 D4 ~:2 |
    F2:.5 C3 F3 A3 A2 E3 A3 C4 |
    D2:.5 D3 F3 A3 D4 A3 F3 D3 |
    A2:.5 E3 G3 A3 C4:2 |
    Bb2:.5 F3 Bb3 D4 ~:2 |
  `,
};

const lastChorus = {
  right: `
    D5:2 r:.5 G4 A4 C5 |
    F5:.25 E5 D5:.5 F5:.25 E5 D5:.5 F5:.25 E5 D5 C5 A4:.5 C5 |
    A4:2.5 G4:.5 A4 C5 |
    D5:.25 C5 A4:.5 D5:.25 C5 A4:.5 D5:.25 C5 A4:.5 A4 D4 |
    F4:1.75 G4:.25 A4:.5 G4 A4 C5 |
    F5:.25 E5 D5:.5 F5:.25 E5 D5:.5 F5:.25 E5 D5 C5 A4:.5 C5 |
    A4:2.5 G4:.5 A4 C5 |
    D5:.25 C5 A4:.5 D5:.25 C5 A4:.5 D5:.25 C5 A4:.5 A4 C5 |
  `,
  left: `
    D3:.5 A3 D4 E4 F4:2 |
    D2:.5 D3 F3 A3 D4 A3 F3 D3 |
    A2:.5 E3 G3 A3 C4:2 |
    Bb2:.5 F3 Bb3 D4 ~:2 |
    F2:.5 C3 F3 A3 A2 E3 A3 C4 |
    D2:.5 D3 F3 A3 D4 A3 F3 D3 |
    A2:.5 E3 G3 A3 C4:2 |
    Bb2:.5 F3 Bb3 D4 ~:2 |
  `,
};

const ending = {
  right: `
    D5:2 r:.5 G4 A4 C5 |
    D5:.25 C5 A4:.5 D5:.25 C5 A4:.5 D5:.25 C5 A4:.5 A4 C5 |
    r:2 _A4:.5 _E5 _F5 _A5 |
    _D5+F5+A5+D6:4 |
  `,
  left: `
    D3:.5 A3 D4 E4 F4:2 |
    Bb2:.5 F3 Bb3 D4 ~:2 |
    D3:.5 A3 E4 F4 r:2 |
    D2+D3:4 |
  `,
};

const parts = [intro, firstVerse, prechorus, chorus, secondVerse, bridge, chorusTwo, lastChorus, ending];

export default {
  slug: "hoa-hai-duong",
  title: "Hoa Hải Đường",
  artist: "Jack - J97",
  description: {
    vi: "Bản piano hai tay đầy đủ. Tay trái rải hợp âm nhẹ nhàng, còn điệp khúc của tay phải có nhiều nốt nhanh nên hãy tập chậm trước.",
    en: "The full two-hand version. The left hand rolls its chords gently, while the chorus has many quick notes in the right hand, so take it slowly at first.",
  },
  category: "pop",
  difficulty: "intermediate",
  bpm: 92,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#0f1a2e", "#f3d9c4", "#a8483f"],
  sections: [
    { name: { vi: "Dạo đầu", en: "Intro" }, fromBar: 1, toBar: 8 },
    { name: { vi: "Lời một", en: "First verse" }, fromBar: 9, toBar: 16 },
    { name: { vi: "Dẫn vào điệp khúc", en: "Pre-chorus" }, fromBar: 17, toBar: 23 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 24, toBar: 31 },
    { name: { vi: "Lời hai", en: "Second verse" }, fromBar: 32, toBar: 40 },
    { name: { vi: "Đoạn chuyển", en: "Bridge" }, fromBar: 41, toBar: 47 },
    { name: { vi: "Điệp khúc 2", en: "Chorus 2" }, fromBar: 48, toBar: 55 },
    { name: { vi: "Điệp khúc cuối", en: "Last chorus" }, fromBar: 56, toBar: 63 },
    { name: { vi: "Đoạn kết", en: "Ending" }, fromBar: 64, toBar: 67 },
  ],
  voices: [
    { hand: "right", velocity: 0.74, score: parts.map((part) => part.right).join("") },
    { hand: "left", velocity: 0.46, score: parts.map((part) => part.left).join("") },
  ],
} satisfies Score;
