import type { Score } from "../score.ts";

// The notes follow the timed letter notes at
// https://pianoletternotes.blogspot.com/2017/10/7-years-by-lukas-graham.html
// moved up from E minor to G minor, the key of the recording. The short notes
// before a beat are triplets there, so they are written as thirds of a beat.
// The first line of the first verse, a step off in the source, is taken from
// the same line in the second verse.

const intro = {
  right: `
    r:2 _Bb5:.5 _A5 _G5 _F5 |
    _D5:1 _F5 _D5 _F5 |
    _D5:1 _F5 _Bb5:.5 _A5 _G5 _F5 |
    _D5:1 _F5 _D5 _F5 |
    _D5:1 _F5 _Bb5:.5 _A5 _G5 _F5 |
    _D5:1 _F5 _D5 _F5 |
    _D5:1 _F5 _Bb5:.5 _A5 _G5 _F5 |
    _D5:1 _F5 _D5 _F5 |
    _D5:2 r |
  `,
  left: `
    r:4 |
    Bb3+D4+G4:4 |
    Bb3+D4+F4:4 |
    Bb3+Eb4+G4:4 |
    ~:4 |
    Bb3+D4+G4:4 |
    Bb3+D4+F4:4 |
    Bb3+Eb4+G4:4 |
    ~:4 |
  `,
};

const chorus = {
  right: `
    G5:1 F5:2/3 F5:1/3 D5:2/3 F5:1/3 C5:1 |
    Bb4:1 G4 D5:2/3 F5:1/3 C5:1 |
    Bb4:1 G4 D5:2/3 C5:1/3 C5:2/3 Bb4:1/3 |
    C5:2/3 C5:1/3 C5:2/3 Bb4:1/3 D5:1 C5:2/3 Bb4:1/3 |
    G5:1 F5:2/3 F5:1/3 D5:2/3 F5:1/3 C5:1 |
    Bb4:2 _Bb5:.5 _A5 _G5 _F5 |
    _D5:1 _F5 _D5 _F5 |
    _D5:1 _F5:2 r:1 |
  `,
  left: `
    D3+G3+Bb3:4 |
    F3+Bb3+D4:4 |
    Eb3+G3+Bb3:4 |
    ~:2 F3+A3+C4 |
    D3+G3+Bb3:4 |
    F3+Bb3+D4:4 |
    Eb3+G3+Bb3:4 |
    ~:4 |
  `,
};

const verseOne = {
  right: `
    r:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 D5:1 C5:2/3 Bb4:1/3 |
    ~:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 D5:2/3 F5:1/3 C5:2/3 Bb4:1/3 |
    ~:1 Bb4:1/3 Bb4 C5 D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 |
    D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 D5:2/3 F5:1/3 C5:2/3 Bb4:1/3 |
    ~:1 Bb4:2/3 C5:1/3 D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 |
    D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 D5:2/3 F5:1/3 C5:2/3 Bb4:1/3 |
    ~:1 Bb4:2/3 C5:1/3 D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 |
    D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 D5:2/3 F5:1/3 C5:2/3 Bb4:1/3 |
  `,
  left: `
    D3+G3+Bb3:3 F3+A3+C4:1 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:2 F3+A3+C4 |
    D3+G3+Bb3:2 D3+G3+Bb3:1 F3+A3+C4 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:2 F3+A3+C4 |
  `,
};

const chorusTwo = {
  right: `
    G5:2/3 F5:1/3 F5:2/3 F5:1/3 D5:2/3 F5:1/3 C5:1 |
    Bb4:1 G4 D5:2/3 F5:1/3 C5:1 |
    Bb4:1 G4 D5:2/3 C5:1/3 C5:2/3 Bb4:1/3 |
    C5:2/3 C5:1/3 C5:2/3 Bb4:1/3 D5:1 C5:2/3 Bb4:1/3 |
    G5:2/3 F5:1/3 F5:2/3 F5:1/3 D5:2/3 F5:1/3 C5:1 |
    Bb4:1 _D5 _Bb4 _D5 |
    _Bb4:1 _D5 _Bb4 _Eb5 |
    _Bb4:1 _F5 _Bb4 _G5 |
  `,
  left: `
    D3+G3+Bb3:2 D3+G3+Bb3:1 F3+A3+C4 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:2 F3+A3+C4 |
    D3+G3+Bb3:2 D3+G3+Bb3:1 F3+A3+C4 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:2 F3+A3+C4 |
  `,
};

const verseTwo = {
  right: `
    ~:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 D5:1 C5:2/3 Bb4:1/3 |
    ~:2/3 Bb4:1/3 Bb4:2/3 Bb4:1/3 D5 D5 F5 C5:2/3 Bb4:1/3 |
    ~:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 |
    D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 D5:2/3 F5:1/3 C5:2/3 Bb4:1/3 |
    ~:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 D5:2/3 C5:1/3 C5:2/3 Bb4:1/3 |
    ~:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 D5:2/3 F5:1/3 C5:2/3 Bb4:1/3 |
    ~:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 |
    D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 D5:2/3 F5:1/3 C5:2/3 Bb4:1/3 |
  `,
  left: `
    D3+G3+Bb3:3 F3+A3+C4:1 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:2 F3+A3+C4 |
    D3+G3+Bb3:2 D3+G3+Bb3:1 F3+A3+C4 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:2 F3+A3+C4 |
  `,
};

const chorusThree = {
  right: `
    G5:1 F5:2/3 F5:1/3 D5:2/3 F5:1/3 C5:1 |
    Bb4:1 G4 D5:2/3 F5:1/3 C5:1 |
    Bb4:5/3 G4:1/3 D5:2/3 C5:1/3 C5:2/3 Bb4:1/3 |
    C5:2/3 C5:1/3 C5:2/3 Bb4:1/3 D5:1 C5:2/3 Bb4:1/3 |
    G5:1 F5:2/3 F5:1/3 D5:2/3 F5:1/3 C5:1 |
    Bb4:2 _Bb5:.5 _A5 _G5 _F5 |
    _D5:1 _F5 _D5 _F5 |
    _D5:1 _F5 _D5 _G5 |
  `,
  left: `
    D3+G3+Bb3:2 D3+G3+Bb3:1 F3+A3+C4 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:2 F3+A3+C4 |
    D3+G3+Bb3:2 D3+G3+Bb3:1 F3+A3+C4 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:2 F3+A3+C4 |
  `,
};

const verseThree = {
  right: `
    ~:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 D5:1 C5:2/3 Bb4:1/3 |
    ~:2/3 Bb4:1/3 Bb4:2/3 Bb4:1/3 D5:2/3 F5:1/3 C5:2/3 Bb4:1/3 |
    ~:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 |
    D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 D5:2/3 F5:1/3 C5:2/3 Bb4:1/3 |
    ~:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 D5:1 C5:2/3 C5:1/3 |
    ~:2/3 Bb4:1/3 Bb4:2/3 D5:1/3 F5:1 C5:2/3 Bb4:1/3 |
    Bb4:2/3 Bb4:1/3 Bb4 Bb4 C5 D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 |
    D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 D5:2/3 F5:1/3 C5:2/3 Bb4:1/3 |
  `,
  left: `
    D3+G3+Bb3:3 F3+A3+C4:1 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:2 F3+A3+C4 |
    D3+G3+Bb3:3 F3+A3+C4:1 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:2 F3+A3+C4 |
  `,
};

const chorusFour = {
  right: `
    G5:1 F5:2/3 F5:1/3 D5:2/3 F5:1/3 C5:1 |
    Bb4:1 G4 D5:2/3 F5:1/3 C5:1 |
    Bb4:1 G4:1/3 G4:2/3 D5:1/3 D5 C5 C5:2/3 Bb4:1/3 |
    C5:2/3 C5:1/3 C5:2/3 Bb4:1/3 D5:1 C5:2/3 Bb4:1/3 |
    G5:1 G5:2/3 A5:1/3 Bb5:2/3 A5:1/3 G5:1 |
    F5:2 _Bb5:.5 _A5 _G5 _F5 |
    _D5:1 _F5 _D5 _F5 |
    _D5:2 _D5 |
    G5:1 F5:2/3 F5:1/3 D5:2/3 F5:1/3 C5:1 |
    Bb4:1 G4:2/3 G4:1/3 D5:2/3 F5:1/3 C5:1 |
    Bb4:1 G4 D5:1/3 C5 C5 C5:2/3 Bb4:1/3 |
    C5:2/3 C5:1/3 C5:2/3 Bb4:1/3 D5:1 C5:2/3 Bb4:1/3 |
    G5:1 F5:2/3 F5:1/3 D5:2/3 F5:1/3 C5:1 |
    Bb4:2 _Bb5:.5 _A5 _G5 _F5 |
    _D5:1 _F5 _D5 _F5 |
    _D5:1 _F5 _D5:2 |
  `,
  left: `
    D3+G3+Bb3:2 D3+G3+Bb3:1 F3+A3+C4 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:2 F3+A3+C4 |
    D3+G3+Bb3:2 D3+G3+Bb3:1 F3+A3+C4 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:4 |
    D3+G3+Bb3:3 F3+A3+C4:1 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:2 F3+A3+C4 |
    D3+G3+Bb3:3 F3+A3+C4:1 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:4 |
    ~:4 |
  `,
};

const verseFour = {
  right: `
    r:2/3 Bb4:1/3 Bb4:1 D5:1/3 D5:2/3 C5 Bb4:1/3 |
    ~:2/3 Bb4:1/3 Bb4 Bb4 C5 D5:2/3 F5:1/3 C5:2/3 Bb4:1/3 |
    ~:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 |
    D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 D5:2/3 F5:1/3 C5:2/3 Bb4:1/3 |
    ~:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 |
    Bb4:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 D5:2/3 F5:1/3 C5:2/3 Bb4:1/3 |
    ~:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 |
    D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 D5:2/3 F5:1/3 C5:2/3 Bb4:1/3 |
    G5:1 F5:2/3 F5:1/3 D5:2/3 F5:1/3 C5:1 |
    Bb4:1 G4 D5:1/3 D5 F5 C5:2/3 C5:1/3 |
    C5:2/3 C5:1/3 C5:2/3 Bb4:1/3 C5:2/3 C5:1/3 C5:2/3 D5:1/3 |
    C5:2/3 C5:1/3 C5:2/3 Bb4:1/3 D5:2/3 C5:1/3 Bb4:1 |
    ~:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 D5:2/3 C5:1/3 Bb4:2/3 C5:1/3 |
    Bb4:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 D5:2/3 C5:1/3 Bb4:1 |
    ~:2/3 F5:1/3 F5:2/3 F5:1/3 F5:2/3 D5:1/3 D5:2/3 D5:1/3 |
    D5:2/3 D5:1/3 D5:2/3 D5:1/3 C5:2/3 Bb4:1/3 Bb4:1 |
  `,
  left: `
    D3+G3+Bb3:4 |
    F3+Bb3+D4:4 |
    Eb3+G3+Bb3:4 |
    ~:2 F3+A3+C4 |
    D3+G3+Bb3:4 |
    F3+Bb3+D4:4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:2 D3+F3+A3 |
    D3+G3+Bb3:2 D3+G3+Bb3:1 F3+A3+C4 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    F3+A3+C4:2 F3+A3+C4 |
    D3+F3+A3:2 D3+F3+A3 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    F3+A3+C4:2 G3+Bb3+D4 |
    D3+F#3+A3:2 D3+F#3+A3 |
    D3+F#3+A3:2 D3+F#3+A3 |
  `,
};

const chorusFive = {
  right: `
    G5:1 F5:2/3 F5:1/3 D5:2/3 F5:1/3 C5:1 |
    Bb4:1 G4:1/3 G4:2/3 D5 F5:1/3 C5:2/3 C5:1/3 |
    Bb4:1 G4:1/3 G4:2/3 D5 F5:1/3 C5:2/3 C5:1/3 |
    C5:2/3 C5:1/3 C5:2/3 Bb4:1/3 D5:1 C5:2/3 Bb4:1/3 |
    G5:1 G5:2/3 A5:1/3 Bb5:2/3 A5:1/3 G5:1 |
    F5:2 _G4:.5 _A4 _Bb4 _C5 |
    _D5:1 _F5 _D5 _F5 |
    _D5:1 _F5 _D5 _F5 |
    G5:1 G5:2/3 A5:1/3 Bb5:2/3 Bb5:1/3 Bb5:1 |
    Bb5:1 G5:1/3 G5:2/3 Bb5 Bb5:1/3 Bb5:2/3 Bb5:1/3 |
    Bb5:1/3 G5:2/3 G5:1/3 G5:2/3 Bb5 Bb5:1/3 Bb5:2/3 Bb5:1/3 |
    A5:2/3 A5:1/3 A5:2/3 G5:1/3 A5:1 Bb5 |
    G5:1 G5:2/3 A5:1/3 Bb5:2/3 A5:1/3 G5:1 |
    F5:2 _D5:1 _F5 |
    _D5:1 _F5 _D5 _F5 |
    _D5:2 _Bb5:.5 _A5 _G5 _F5 |
  `,
  left: `
    D3+G3+Bb3:2 D3+G3+Bb3:1 F3+A3+C4 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:2 F3+A3+C4 |
    D3+G3+Bb3:2 D3+G3+Bb3:1 F3+A3+C4 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:2 F3+A3+C4 |
    D3+G3+Bb3:2 D3+G3+Bb3:1 F3+A3+C4 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:2 F3+A3+C4 |
    D3+G3+Bb3:2 D3+G3+Bb3:1 F3+A3+C4 |
    F3+Bb3+D4:2 F3+Bb3+D4 |
    Eb3+G3+Bb3:2 Eb3+G3+Bb3 |
    Eb3+G3+Bb3:4 |
  `,
};

const lastChorus = {
  right: `
    G5:1 F5:2/3 F5:1/3 D5:2/3 F5:1/3 C5:1 |
    Bb4:1 G4 D5:2/3 F5:1/3 C5:1 |
    Bb4:1 G4 D5:2/3 C5:1/3 C5:2/3 Bb4:1/3 |
    C5:2/3 C5:1/3 C5:2/3 Bb4:1/3 D5:1 C5:2/3 Bb4:1/3 |
    G5:1 F5:2/3 F5:1/3 D5:2/3 F5:1/3 C5:1 |
    Bb4:2 _Bb5:.5 _A5 _G5 _F5 |
    _D5:1 _F5 _D5 _F5 |
    _D5:1 _F5 _Bb5:.5 _A5 _G5 _F5 |
    G5:1 F5:2/3 F5:1/3 D5:2/3 F5:1/3 C5:1 |
    Bb4:2 r |
  `,
  left: `
    D3+G3+Bb3:4 |
    F3+Bb3+D4:4 |
    Eb3+G3+Bb3:4 |
    ~:2 F3+A3+C4 |
    D3+G3+Bb3:3 F3+A3+C4:1 |
    F3+Bb3+D4:4 |
    Eb3+G3+Bb3:4 |
    ~:4 |
    D3+G3+Bb3:3 C3+F3+A3:1 |
    Bb2+F3+Bb3:4 |
  `,
};

const parts = [
  intro,
  chorus,
  verseOne,
  chorusTwo,
  verseTwo,
  chorusThree,
  verseThree,
  chorusFour,
  verseFour,
  chorusFive,
  lastChorus,
];

export default {
  slug: "7-years",
  title: "7 Years",
  artist: "Lukas Graham",
  description: {
    vi: "Tay trái chỉ có bốn hợp âm lặp lại suốt bài. Tay phải nhiều nốt ngắn lấy đà trước phách, nghe đung đưa, nên tập chậm từng câu trước.",
    en: "The left hand is just four chords, over and over. The right hand has many short notes that swing into the beat, so practise it slowly, line by line.",
  },
  category: "pop",
  difficulty: "intermediate",
  bpm: 120,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#141c30", "#f2c14e", "#5b7fc7"],
  sections: [
    { name: { vi: "Dạo đầu", en: "Intro" }, fromBar: 1, toBar: 9 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 10, toBar: 17 },
    { name: { vi: "Lời một", en: "Verse 1" }, fromBar: 18, toBar: 25 },
    { name: { vi: "Điệp khúc 2", en: "Chorus 2" }, fromBar: 26, toBar: 33 },
    { name: { vi: "Lời hai", en: "Verse 2" }, fromBar: 34, toBar: 41 },
    { name: { vi: "Điệp khúc 3", en: "Chorus 3" }, fromBar: 42, toBar: 49 },
    { name: { vi: "Lời ba", en: "Verse 3" }, fromBar: 50, toBar: 57 },
    { name: { vi: "Điệp khúc 4", en: "Chorus 4" }, fromBar: 58, toBar: 73 },
    { name: { vi: "Lời bốn", en: "Verse 4" }, fromBar: 74, toBar: 89 },
    { name: { vi: "Điệp khúc 5", en: "Chorus 5" }, fromBar: 90, toBar: 105 },
    { name: { vi: "Điệp khúc cuối", en: "Last chorus" }, fromBar: 106, toBar: 115 },
  ],
  voices: [
    { hand: "right", velocity: 0.74, score: parts.map((part) => part.right).join("") },
    { hand: "left", velocity: 0.46, score: parts.map((part) => part.left).join("") },
  ],
} satisfies Score;
