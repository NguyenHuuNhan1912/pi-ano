import type { Score } from "../score.ts";

// Transcribed from a two-hand piano sheet shared on hopamviet.vn, 6 pages. The
// tempo is that of the recording. The very short grace notes are left out.

const intro = {
  right: `
    _C#5:0.5 _E4 _A4 _C#5 ~ _B4+_B5:1 _B4+_F#5:0.5 |
    ~:2 _F#5+_F#6:0.5 _E5+_E6 _D#5+_D#6 _C#5+_C#6 |
    _B4+_B5:2 r:1 _F#5:0.5 _G#5 |
    _A5:0.75 _G#5:0.5 r:0.25 _E5:0.75 _B4:0.5 _B4:0.25 _C#5:1 |
    ~:1.5 _E5+_A5+_C#6:1 _B5 _F#5:0.5 |
    ~:2 _F#5:0.5 _E5+_E6 _D#5+_D#6 _C#5+_C#6 |
    _B4+_B5:2 r:1 _A5:0.5 _G#5 |
    E5:1 D#5:0.5 E5:1 E5:0.5 E5 D#5 |
    C#5:1.5 E4+A4+C#5:1 E5:0.5 E5 D#5 |
    B4:1.5 D#4+F#4+B4:1 D#5:0.5 D#5 C#5 |
    G#4+B4:1 B4:0.5 G#4 B4 D#5 D#5 C#5 |
    G#5:0.5 C#5 E5 G#5:0.25 G#5 G#5:0.5 C#5 E5 D#5 |
    C#5:1.5 E4+A4+C#5:1 E5:0.5 E5 D#5 |
    B4:1.5 D#4+F#4+B4:1 D#5:0.5 D#5 C#5 |
    G#4+B4:1 B4:0.5 G#4 B4 D#5 D#5 C#5 |
    G#5:1 F#5 E5:0.5 D#5 D#5 C#5 |
  `,
  left: `
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
  `,
};

const firstVerse = {
  right: `
    C#5:1 C#5:0.5 B4 C#5:1 C#5:0.5 B4 |
    D#5:0.5 D#5 C#5 D#5:1 D#5:0.5 D#5 C#5 |
    B4:0.5 G#4 G#4 F#4 F#4 B4 B4 G#4 |
    E5:0.5 C#5 C#5 E5:0.25 E5 E5:0.5 D#5 C#5 B4 |
    ~:1 C#5:0.5 B4 C#5 r C#5 B4 |
    D#5:0.5 D#5 C#5 D#5:1 D#5:0.5 D#5 D#5:0.25 E5 |
    F#5:1 D#5:0.5 G#4 B4 D#5 D#5 C#5 |
    G#5:1 F#5 F#5:0.5 E5 D#5 C#5 |
  `,
  left: `
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
  `,
};

const prechorus = {
  right: `
    G#5:1 F#5 E5:0.5 C#5 E5 F#5 |
    F#5:2 r:0.5 D#5:0.25 D#5 D#5:0.5 C#5 |
    D#5:0.5 C#5 D#5 C#5 D#5 D#5 D#5 E5 |
    E5:2 r:0.5 C#5 E5 F#5 |
    G#5:1 F#5 E5:0.5 C#5 E5 F#5 |
    F#5:2 r:0.5 D#5 D#5 C#5 |
    D#5:0.5 G#4 B4:1 D#5:0.5 G#4 B4 C#5 |
    C#5:1 r:0.5 E5:0.25 F#5 G#5:0.5 F#5 E5 C#5 |
  `,
  left: `
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
  `,
};

const chorus = {
  right: `
    G#5:0.5 C#5 E5:1 G#5:0.5 F#5 E5 F#5 |
    F#5:0.5 G#5 C#5 B4:1 r:1.5 |
    F#5:0.5 G#4 B4:1 F#5:0.5 E5 D#5 E5 |
    E5:0.5 E5 D#5 C#5:1 C#5:0.5 E5 B5 |
    G#5:0.5 F#5 G#5:1 G#5:0.5 F#5 G#5 F#5 |
    G#5:0.5 F#5 G#5 F#5:1 r:0.25 F#5:0.125 F#5 F#5:0.5 E5 |
    F#5:0.5 E5 F#5 E5 F#5 E5 F#5 E5 |
    E5:1 r:0.5 E5:0.25 F#5 G#5:0.5 F#5 E5 D#5 |
  `,
  left: `
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
  `,
};

const interlude = {
  right: `
    C#5:1.5 C#5+E5+A5:1 E5+A5+C#6 B4+D#5+F#5:0.5 |
    ~:1.5 E5:0.25 F#5 G#5:0.5 F#5 D#5 C#5 |
    B4:1.5 D#4+G#4+B4:1 B4+D#5+F#5 C#5+E5:0.5 |
    ~:1 r:0.5 E5:0.25 F#5 G#5:0.5 F#5 E5 D#5 |
    C#5:1.5 C#5+E5+A5:1 E5+A5+C#6 B4+D#5+F#5:0.5 |
    ~:1.5 E5:0.25 F#5 G#5:0.5 F#5 D#5 C#5 |
    B4:1.5 D#4+G#4+B4:1 r:0.5 F#5 G#5 |
    A5:0.75 G#5:0.5 r:0.25 E5:0.75 r:0.25 E5:0.5 E5 D#5 |
  `,
  left: `
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
  `,
};

const secondVerse = {
  right: `
    r:1 C#6:0.5 B5 C#6 r C#6 B5 |
    D#6:0.5 D#6 C#6 D#6:1 D#6:0.5 D#6 C#6 |
    B5:0.5 G#5 G#5 F#5 F#5 B5 B5 G#5 |
    E5:0.5 C#5 C#5 E5:0.25 E5 E5:0.5 D#5 C#5 B4 |
    ~:1 C#5:0.5 B4 C#5 r C#5 B4 |
    D#5:0.5 D#5 C#5 D#5:1 D#5:0.5 D#5 D#5:0.25 E5 |
    F#5:1 D#5:0.5 G#4 B4 D#5 D#5 C#5 |
    G#5:1 F#5 F#5:0.5 E5 D#5 C#5 |
  `,
  left: `
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
  `,
};

const prechorusAgain = {
  right: `
    G#5:1 F#5 E5:0.5 C#5 E5 F#5 |
    F#5:2 r:0.5 D#5:0.25 D#5 D#5:0.5 C#5 |
    D#5:0.5 C#5 D#5 C#5 D#5 D#5 D#5 E5 |
    E5:2 r:0.5 C#5 E5 F#5 |
    G#5:1 F#5 E5:0.5 C#5 E5 F#5 |
    F#5:2 r:0.5 D#5 D#5 C#5 |
    D#5:0.5 G#4 B4:1 D#5:0.5 G#4 B4 C#5 |
    C#5:1 r:0.5 E5:0.25 F#5 G#5:0.5 F#5 E5 C#5 |
  `,
  left: `
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
  `,
};

const chorusTwo = {
  right: `
    G#5:0.5 C#5 E5:1 G#5:0.5 F#5 E5 F#5 |
    F#5:0.5 G#5 C#5 B4:1 r:1.5 |
    F#5:0.5 G#4 B4:1 F#5:0.5 E5 D#5 E5 |
    E5:0.5 E5 D#5 C#5:1 C#5:0.5 E5 B5 |
    G#5:0.5 F#5 G#5:1 G#5:0.5 F#5 G#5 F#5 |
    G#5:0.5 F#5 G#5 F#5:1 r:0.25 F#5:0.125 F#5 F#5:0.5 E5 |
    F#5:0.5 E5 F#5 E5 F#5 E5 F#5 E5 |
    E5:1 r:0.5 E5:0.25 F#5 G#5:0.5 F#5 E5 D#5 |
    G#5:0.5 C#5 E5:1 G#5:0.5 F#5 E5 F#5 |
    F#5:0.5 G#5 C#5 B4:1 r:1.5 |
    F#5:0.5 G#4 B4:1 F#5:0.5 E5 D#5 E5 |
    C#5:1 r:0.5 E5:0.25 F#5 G#5:0.5 F#5 E5 C#5 |
    C#5:1.5 C#5+E5+A5:1 E5+A5+C#6 B4+D#5+F#5:0.5 |
    ~:1.5 E5:0.25 F#5 G#5:0.5 F#5 D#5 C#5 |
    F#5:0.5 E5 F#5 E5 F#5 E5 F#5 E5 |
    E5:1 r:0.5 E5:0.25 F#5 G#5:0.5 F#5 E5 D#5 |
  `,
  left: `
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
  `,
};

const ending = {
  right: `
    C#5:2 r:0.5 E5 E5 D#5 |
    B4:1.5 D#4+F#4+B4:1 D#5:0.5 D#5 C#5 |
    G#4+B4:1 B4:0.5 G#4 B4 D#5 D#5 C#5 |
    G#5:0.5 C#5 E5 G#5:0.25 G#5 G#5:0.5 C#5 E5 D#5 |
    C#5:1.5 E4+A4+C#5:1 E5:0.5 E5 D#5 |
    B4:1.5 D#4+F#4+B4:1 D#5:0.5 D#5 C#5 |
    G#4+B4:1 B4:0.5 G#4 B4 D#5 D#5 C#5 |
    G#5:1 F#5 E5:0.5 D#5 D#5 C#5 |
    C#5:4 |
  `,
  left: `
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
    A2:0.5 E3 A3 C#4 ~:2 |
    B2:0.5 F#3 B3 D#4 ~:1 F#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#4 |
    C#3:0.5 G#3 C#4:1 B2:0.5 F#3 B3:1 |
    A2:0.5 E3 A3 C#4 ~:2 |
  `,
};

const parts = [intro, firstVerse, prechorus, chorus, interlude, secondVerse, prechorusAgain, chorusTwo, ending];

export default {
  slug: "nang-am-xa-dan",
  title: "Nắng Ấm Xa Dần",
  artist: "Sơn Tùng M-TP",
  description: {
    vi: "Tay trái rải bốn hợp âm lặp lại từ đầu đến cuối. Thuộc bốn ô nhịp đầu của tay trái là gần như thuộc cả bài.",
    en: "The left hand rolls the same four chords from start to finish. Learn its first four bars and you nearly have the whole song.",
  },
  category: "pop",
  difficulty: "intermediate",
  bpm: 113,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#2e2110", "#ffd58a", "#b98545"],
  sections: [
    { name: { vi: "Dạo đầu", en: "Intro" }, fromBar: 1, toBar: 16 },
    { name: { vi: "Lời một", en: "First verse" }, fromBar: 17, toBar: 24 },
    { name: { vi: "Dẫn vào điệp khúc", en: "Pre-chorus" }, fromBar: 25, toBar: 32 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 33, toBar: 40 },
    { name: { vi: "Gian tấu", en: "Interlude" }, fromBar: 41, toBar: 48 },
    { name: { vi: "Lời hai", en: "Second verse" }, fromBar: 49, toBar: 56 },
    { name: { vi: "Dẫn vào điệp khúc", en: "Pre-chorus" }, fromBar: 57, toBar: 64 },
    { name: { vi: "Điệp khúc 2", en: "Chorus 2" }, fromBar: 65, toBar: 80 },
    { name: { vi: "Đoạn kết", en: "Ending" }, fromBar: 81, toBar: 89 },
  ],
  voices: [
    { hand: "right", velocity: 0.74, score: parts.map((part) => part.right).join("") },
    { hand: "left", velocity: 0.46, score: parts.map((part) => part.left).join("") },
  ],
} satisfies Score;
