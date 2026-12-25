import type { Score } from "../score.ts";

// The notes follow the keyboard sheet at
// https://playpianosheets.com/sheets/chung-ta-cua-hien-tai
// where every character or dash is a sixteenth note. A few dropped rests are put
// back so that every bar is full, and the song is moved up from C to D major, the
// key of the recording.

const intro = {
  right: `
    _A4:0.5 _B4:0.25 _D5:0.5 _F#5 _E5:2.25 |
    _A4:0.5 _B4:0.25 _D5:0.5 _F#5 _E5:1.25 _G5:0.25 _F#5 _E5 _F#5 |
    _A4:0.5 _B4:0.25 _D5:0.5 _F#5 _E5:1.75 _D5:0.25 _C#5 |
    _A4:0.5 _B4:0.25 _D5:0.5 _F#5 _E5:2.25 |
    _A5:0.5 _F#5:0.25 _A5:0.5 _F#5 _E5:1.25 _D5:0.5 _A4 |
    _A5:0.5 _F#5:0.25 _A5:0.5 _F#5 _E5:2 _A5:0.25 |
    _G5:0.5 _F#5:0.25 _D5:0.5 _B4 _D5:1.75 _A4:0.5 |
    _E5:2.5 r:1.5 |
  `,
  left: `
    D2+D3:3 C#3:1 |
    B2:3 D#2:1 |
    E2+E3:3 G2:1 |
    A2+E3:4 |
    D2+D3:3 C#3:1 |
    B2:3 D#2:1 |
    E2+E3:3 G2:1 |
    A2+E3:1.25 A2:2.75 |
  `,
};

const firstVerse = {
  right: `
    r:2 A4:0.5 B4 C#5 D5:0.25 C#5 |
    ~:0.25 A4:0.5 F#4:2.25 A4:0.75 G4:0.25 |
    F#4:0.25 G4:0.75 F#4:0.5 D4:1.75 A4:0.75 |
    G4:0.25 F#4 G4:1.25 F#4:0.5 E4:1.25 D5:0.25 C#5 |
    ~:0.25 A4 F#4:2 A4:0.25 A4:0.5 A4:0.25 A4:0.5 |
    B4:0.25 D5:0.5 C#5 E5 D5:1.5 B4:0.25 F#5:0.5 |
    ~:0.25 E5 D5:0.5 D5:0.25 B4:2.5 r:0.25 |
    D5:0.5 A#4 A#4 A4 G4:0.25 A4:1.75 |
  `,
  left: `
    D3:0.5 A3 D4 E4:1.5 C#3+C#4:1 |
    B2:0.5 F#3 B3 C#4 D4:1 D#3+D#4 |
    ~:0.25 E2:0.5 B2 D3:2 G2+G3:0.75 |
    ~:0.5 A2 E3 G3:0.75 A3+C#4:1.75 |
    ~:0.5 D3 A3 D4 E4:1.5 C#3+C#4:0.5 |
    ~:0.5 B2 F#3 B3 C#4 D4:1 D#3+D#4:0.5 |
    ~:0.5 E2 B2 E3 B2 G3:1 B2:0.5 |
    ~:0.5 G2+G3:1 G3 A2+A3:0.5 E3:0.25 A3 B3 C#4 |
  `,
};

const prechorus = {
  right: `
    F#4:0.5 E4:2.5 r:0.25 A4 F#5:0.5 |
    E5:0.25 D5 B4:0.5 A4:0.25 B4:0.5 D5 E5:1.75 |
    B4:0.5 A4:2.5 r:0.5 A4:0.25 B4 |
    ~:0.25 D5 E5:1.25 F#5:0.5 E5:0.25 D#5:1 A5:0.25 G5 |
    ~:0.25 F#5 G5:1.25 F#5:0.5 D5:0.25 D5:1.25 B4:0.25 |
    F#5:0.5 F#5 E5:0.25 E5:2.25 A4:0.25 B4 |
    ~:0.25 C#5 C#5:0.75 D5:0.25 F#4:2 A4:0.25 B4 |
    ~:0.25 C#5 C#5:1.25 E5:0.5 E5:1.25 A4:0.25 B4 |
  `,
  left: `
    ~:0.5 E2 B2 D3 B2 G3:1 B2:0.5 |
    ~:0.5 G2 D3 G3 D3 A2 E3 A3 |
    E3:0.5 F#2 C3 E3 C3 A3:1 E3:0.5 |
    ~:0.5 F#2 C#3 E3 C#3 B2 F#3 B3 |
    F#3:0.5 E2 B2 E3 B2 G2 D3 G3 |
    D3:0.5 A2 E3 A3 E3 C#4 E3 A3 |
    E3:0.5 D2 A2 D3 A2 F#3 A2 D3 |
    A2:0.5 E2 B2 D3 E3 A2 E3 A3 |
  `,
};

const chorus = {
  right: `
    D5:0.25 E5 E5:0.5 D5:0.25 D5:0.5 F#5:0.25 F#5 E5 F#5 E5 D5:0.5 A4:0.25 B4 |
    D5:0.25 E5 E5:0.5 D5:0.25 D5:0.5 F#5:0.25 F#5 E5 F#5 E5 D5:0.5 A4:0.25 B4 |
    D5:0.25 F#5 F#5:0.5 E5:0.25 E5:0.5 B4:0.25 D5 F#5 F#5:0.5 E5:0.25 E5 A5 G5 |
    F#5:0.25 G5 F#5:0.5 E5:0.25 E5:2.25 A4:0.25 B4 |
    D5:0.25 E5 E5:0.5 D5:0.25 D5:0.5 F#5:0.25 F#5 E5 F#5 E5 D5:0.5 A4:0.25 B4 |
    D5:0.25 E5 E5:0.5 D5:0.25 D5:0.5 F#5:0.25 F#5 E5 F#5 E5 D5:0.5 A4:0.25 B4 |
    D5:0.25 F#5 F#5:0.5 E5:0.25 E5:0.5 B4:0.25 D5 F#5 F#5:0.5 E5:0.25 E5 A5 G5 |
    F#5:0.25 G5 F#5:0.5 E5:0.25 E5:1 D5:0.25 C#5:0.5 D5:0.25 E5:0.75 |
  `,
  left: `
    ~:0.5 D3 A3 D4 A3 F#4 A3 C#3+C#4 |
    ~:0.5 B2 F#3 B3 F#3 D4 F#3 B2+D#3+B3 |
    ~:0.5 E2 B2 E3 B2 G3 B2 G2+G3 |
    ~:0.5 A2 E3 A3 E3 C#4:1 A2+A3:0.5 |
    ~:0.5 D3 A3 D4 A3 F#4 A3 C#3+C#4 |
    ~:0.5 B2 F#3 B3 F#3 D4 F#3 B2+D#3+B3 |
    ~:0.5 E2 B2 E3 B2 G3 B2 G2+G3 |
    ~:0.5 A2 E3 A3 E3 C#4:1 A2+A3:0.5 |
  `,
};

const ending = {
  right: `
    D5:0.5 D5+A5 F#5:0.25 A5:0.5 F#5 E5:1.25 D5:0.5 |
    A4:0.5 A5 F#5:0.25 A5:0.5 F#5 E5:1.75 |
    ~:0.25 A5 G5:0.5 F#5:0.25 D5:0.5 B4 D5:1.25 D5:0.5 |
    A4:0.5 E5:2.5 r:1 |
    r:0.5 F#3+A3+C#4+D4:2.5 r:1 |
  `,
  left: `
    ~:0.5 D2+D3:3 C#3:0.5 |
    ~:0.5 B2:3 D#2:0.5 |
    ~:0.5 E2+E3:3 G2:0.5 |
    ~:0.5 A2+E3:1.5 A2:2 |
    ~:0.5 D2:3.5 |
  `,
};

const parts = [intro, firstVerse, prechorus, chorus, ending];

export default {
  slug: "chung-ta-cua-hien-tai",
  title: "Chúng Ta Của Hiện Tại",
  artist: "Sơn Tùng M-TP",
  description: {
    vi: "Bài chậm, giai điệu có nhiều nốt đảo phách. Đoạn điệp khúc hai tay đan nhau liên tục, nên tập riêng từng tay trước.",
    en: "A slow song with many off-beat notes. In the chorus the hands weave together all the time, so practise them separately first.",
  },
  category: "pop",
  difficulty: "intermediate",
  bpm: 78,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#2a1a22", "#ffc3b0", "#a8687c"],
  sections: [
    { name: { vi: "Dạo đầu", en: "Intro" }, fromBar: 1, toBar: 8 },
    { name: { vi: "Lời một", en: "First verse" }, fromBar: 9, toBar: 16 },
    { name: { vi: "Dẫn vào điệp khúc", en: "Pre-chorus" }, fromBar: 17, toBar: 24 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 25, toBar: 32 },
    { name: { vi: "Đoạn kết", en: "Ending" }, fromBar: 33, toBar: 37 },
  ],
  voices: [
    { hand: "right", velocity: 0.74, score: parts.map((part) => part.right).join("") },
    { hand: "left", velocity: 0.46, score: parts.map((part) => part.left).join("") },
  ],
} satisfies Score;
