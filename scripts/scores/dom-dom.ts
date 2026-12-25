import type { Score } from "../score.ts";

// The tune is from the lead sheet by Toàn Lê Music. The introduction and the left
// hand of the first verse and chorus are from the piano sheet by Việt Hùng (Hùng
// Music). Both are shared at https://vnguitar.net/threads/dom-dom-jack-j97.20358/
// The piano sheet ends after the first chorus lines, so from there on the left hand
// is arranged for this app from the chord names. It writes the song at 55 in values
// half as long; here everything is at 110. Repeats and the coda are written out.

const intro = {
  right: `
    r:2 _E4:.5 _F#4 _A4 _E5 |
    _B4:.5 _C#5 _F#4:1 ~:2 |
    _B4:.5 _C#5 _F#4:1 _E4:.5 _F#4 _A4 _E5 |
    _B4:.5 _C#5 _E4:1 _B4:.5 _C#5 _E4:1 |
    _B4:.5 _C#5 _E4:1 _B4:.5 _C#5 _B4 _F#4 |
    _A4:4 |
    ~:2 _A4 |
    _G#4:3 _E4:1 |
    _C#4+_A4:1 _G#4 _F#4 _E4 |
    _B4:1 _C#5 _A4 _F#4 |
    _B4:2 _G#4:1 _F#4:.5 _G#4 |
    _F#4:4 |
    ~:4 |
  `,
  left: `
    r:4 |
    D3:1 A3 C#4:2 |
    ~:4 |
    C#3:1 G#3 C#4:2 |
    ~:4 |
    D3:1 A3 D4 A3 |
    F#4:4 |
    C#3:1 G#3 C#4:2 |
    F#2:1 C#3 F#3:2 |
    B2:1 F#3 B3 F#3 |
    C#3:1 G#3 C#4 G#3 |
    F#2:1 C#3 F#3 B3 |
    A#3:4 |
  `,
};

const firstVerse = {
  right: `
    r:1 A4:.5 A4 A4 B4 B4:1 |
    ~:.5 E4 E4 E4 A4 B4 B4:1 |
    r:1 A4:.5 A4 A4 B4 B4:1 |
    ~:.5 E4 E4 E4 A4 B4 C#5:1 |
    F#4:.5 B4:1 A4:.5 ~:1 F#4:.5 E4 |
    F#4:.5 B4:1 A4:.5 ~:1.5 r:.5 |
    r:.5 E4 E4 E4 C#4 D4 E4:1 |
    ~:.5 E4 E4 E4 C#4 D4 E4:1 |
    ~:1 A4:.5 A4 A4 B4 B4:1 |
    ~:.5 E4 E4 E4 A4 B4 B4:1 |
    ~:1 A4:.5 A4 A4 B4 B4:1 |
    ~:.5 E4 E4 E4 A4 B4 B4 C#5 |
    F#4:.5 B4:1 A4:.5 ~:1 F#4:.5 E4 |
    E4:.5 B4:1 A4:.5 ~:1 F#4:.5 E4 |
    A4:3 _B4:.5 _C#5 |
    _D5:.5 _E5 _F#5 _A5 _F#5:1 _E5 |
  `,
  left: `
    A2:1 E3 C#4 E3 |
    C#3:1 G#3 C#4 G#3 |
    F#2:1 C#3 A3 C#3 |
    A3:1 C#3 A3 C#3 |
    D2:1 A2 F#3 A2 |
    F#3:1 A2 F#3 A2 |
    E2:1 B2 G#3 B2 |
    G#3:1 B2 G#3 B2 |
    A2:1 E3 C#4 E3 |
    C#3:1 G#3 C#4 G#3 |
    F#2:1 C#3 A3 C#3 |
    A3:1 C#3 A3 C#3 |
    D2:1 A2 F#3 A2 |
    E2:1 B2 G#3 B2 |
    A2:1 E3 C#4 E3 |
    C#4:1 E3 C#4 E3 |
  `,
};

const chorus = {
  right: `
    C#5:.5 E5 C#5 B4 A4:1 F#4:.5 E4 |
    C#5:.5 E5 C#5:1 B4:2 |
    C#5:.5 E5 C#5 B4 A4:1 F#4:.5 E4 |
    C#5:.5 E5 C#5 B4 A4:2 |
    F#4:.75 F#4:.25 F#4:.5 F#4 F#4 C#5 B4:1 |
    E4:.75 E4:.25 E4:.5 E4 E4 C#5 B4 C#5 |
    C#5:.5 E5 C#5 B4 A4:1 F#4 |
    C#5:.5 E5 C#5 B4 A4:1 F#4:.5 E4 |
    C#5:.5 E5 C#5 B4 A4:1 F#4:.5 E4 |
    C#5:.5 E5 C#5 B4 B4:2 |
    C#5:.5 E5 C#5 B4 A4:1 F#4:.5 E4 |
    C#5:.5 E5 C#5 B4 A4:2 |
    F#4:.75 F#4:.25 F#4:.5 F#4 F#4 B4:.25 C#5 B4:1 |
    E4:.75 E4:.25 E4:.5 E4 E4 B4:.25 C#5 B4:1 |
    B4:.5 C#5 B4:1 A4 A4:.5 F#4 |
  `,
  left: `
    D3:1 A3 D4 A3 |
    E3:1 B3 E4 B3 |
    C#3:1 G#3 C#4 G#3 |
    F#3:1 C#4 F#4 C#4 |
    B2:1 F#3 B3 F#3 |
    E2:1 B2 E3 B2 |
    A2:1 E3 A3 E3 |
    G2:1 D3 G3 D3 |
    D3:1 A3 D4 A3 |
    D3:1 A3 E3 B3 |
    C#3:1 G#3 C#4 G#3 |
    F#3:1 C#4 F#4 C#4 |
    B2:1 F#3 B3 F#3 |
    E2:1 B2 E3 B2 |
    E2:1 B2 A2 E3 |
  `,
};

const interlude = {
  right: `
    A4:4 |
    ~:1 r:3 |
    r:2 E4:.5 F#4 A4 E5 |
    B4:.5 C#5 E4:1 B4:.5 C#5 E4:1 |
    A4:4 |
    ~:1 r:3 |
    r:2 E4:.5 F#4 A4 E5 |
    B4:.5 C#5 E4:1 B4:.5 C#5 E4:1 |
    B4:.5 C#5 E4:1 B4:.5 C#5 B4 F#4 |
    B4:1 A4:3 |
    ~:1 r:3 |
    r:4 |
    r:4 |
    B4:1 C#5 A4 F#4 |
    B4:2 G#4:1 F#4:.5 G#4 |
    F#4:4 |
    ~:1 r:3 |
  `,
  left: `
    A2:1 E3 A3 E3 |
    D3:1 A3 C#4:2 |
    ~:4 |
    A2:1 E3 A3 E3 |
    A2:1 E3 A3 E3 |
    D3:1 A3 C#4:2 |
    ~:4 |
    A2:1 E3 A3 E3 |
    A2:1 E3 A3 E3 |
    D3:1 A3 C#4:2 |
    ~:4 |
    F#2:1 C#3 A3:2 |
    ~:4 |
    B2:1 F#3 B3 F#3 |
    C#3:1 G#3 C#4 G#3 |
    F#2:1 C#3 F#3 B3 |
    A#3:4 |
  `,
};

const secondVerse = {
  right: `
    r:.5 E4 E4 E4 E4:1 E4:.25 D4 C#4:.5 |
    E4:.5 C#4:.25 E4 ~:.5 C#4:.25 C#4 E4:1 E4 |
    r:.5 E4 E4 E4 E4:1 E4:.25 C#4 C#4:.5 |
    E4:.5 C#4:.25 E4 ~:.5 C#4:.25 C#4 E4:1 E4:.25 E4 E4 E4 |
    C#5:.5 B4:.25 B4 ~ A4 A4:.5 A4 F#4 E4 E4:.25 E4 |
    C#5:.5 B4:.25 B4 ~ A4 A4:.5 A4 F#4 E4 E4 |
    ~:.5 E4 E4 E4 E4 E4:.25 C#5 B4:.5 B4 |
    ~:.5 E4 E4 C#4 E4 E4:.25 B4 A4:.5 A4 |
    ~:1 A4 E5 C#5 |
    B4:1.5 C#5:.5 C#5 E5 C#5:.25 B4 C#5:.5 |
    ~:1 A4 A4:.5 E5 C#5:1 |
    B4:1.5 C#5:.5 E5:1 C#5 |
    A4:1 A4:.5 A4:.25 E5 C#5:.5 B4 A4:1 |
    A4:1 A4:.5 A4:.25 E5 C#5:1 B4 |
    A4:4 |
    ~:1 r:3 |
  `,
  left: `
    A2:1 E3 A3 E3 |
    A2:1 E3 A3 E3 |
    F#2:1 C#3 F#3 C#3 |
    F#2:1 C#3 F#3 C#3 |
    B2:1 F#3 B3 F#3 |
    B2:1 F#3 B3 F#3 |
    E2:1 B2 E3 B2 |
    E2:1 B2 G#3 B2 |
    A2:1 E3 A3 E3 |
    A2:1 E3 A3 E3 |
    F#2:1 C#3 A3 C#3 |
    F#2:1 C#3 E2 B2 |
    D2:1 A2 F#3 A2 |
    E2:1 B2 G#3 B2 |
    A2:1 E3 A3 E3 |
    A2:1 E3 A3 E3 |
  `,
};

const chorusTwo = {
  right: `
    C#5:.5 E5 C#5 B4 A4:1 F#4:.5 E4 |
    C#5:.5 E5 C#5:1 B4:2 |
    C#5:.5 E5 C#5 B4 A4:1 F#4:.5 E4 |
    C#5:.5 E5 C#5 B4 A4:2 |
    F#4:.75 F#4:.25 F#4:.5 F#4 F#4 C#5 B4:1 |
    E4:.75 E4:.25 E4:.5 E4 E4 C#5 B4 C#5 |
    C#5:.5 E5 C#5 B4 A4:1 F#4 |
    C#5:.5 E5 C#5 B4 A4:1 F#4:.5 E4 |
    C#5:.5 E5 C#5 B4 A4:1 F#4:.5 E4 |
    C#5:.5 E5 C#5 B4 B4:2 |
    C#5:.5 E5 C#5 B4 A4:1 F#4:.5 E4 |
    C#5:.5 E5 C#5 B4 A4:2 |
    F#4:.75 F#4:.25 F#4:.5 F#4 F#4 B4:.25 C#5 B4:1 |
    E4:.75 E4:.25 E4:.5 E4 E4 B4:.25 C#5 B4:1 |
    B4:.5 C#5 B4:1 A4 A4:.5 F#4 |
  `,
  left: `
    D3:1 A3 D4 A3 |
    E3:1 B3 E4 B3 |
    C#3:1 G#3 C#4 G#3 |
    F#3:1 C#4 F#4 C#4 |
    B2:1 F#3 B3 F#3 |
    E2:1 B2 E3 B2 |
    A2:1 E3 A3 E3 |
    G2:1 D3 G3 D3 |
    D3:1 A3 D4 A3 |
    D3:1 A3 E3 B3 |
    C#3:1 G#3 C#4 G#3 |
    F#3:1 C#4 F#4 C#4 |
    B2:1 F#3 B3 F#3 |
    E2:1 B2 E3 B2 |
    E2:1 B2 A2 E3 |
  `,
};

const bridge = {
  right: `
    A4:1.5 r:.5 A4:1 F#4 |
    E4:2 E4:.5 E4 C#5:1 |
    B4:2 A4:1 F#4 |
    E4:2 C#4:.5 C#4 A4 B4 |
    A4:1 F#4 A4 C#5 |
    F#5:.5 E5 E5 E5 E5 A4 A4 B4 |
    ~:.5 E5 E5 E5 E5 A4 A4 A4 |
    B4:.5 E5 C#5 B4:1 B4:.5 ~ E5 |
    C#5:2 E4:1 F#4 |
    A4:1 A4 C#5:.5 E5:1 C#5:.5 |
    ~:.5 B4:1.5 E4:1 E4:.5 F#4 |
    B4:1 B4 E5:.5 B4:1.5 |
    A4:4 |
    C#5:1 B4:.5 A4:1 F#4 C#5:.5 |
    ~:.5 B4:1 A4 F#4 A4:.25 B4 |
    ~:4 |
    C#5:4 |
  `,
  left: `
    F#2:1 C#3 F#3 C#3 |
    D2:1 A2 F#3 A2 |
    E2:1 B2 G#3 B2 |
    C#3:1 G#3 B3 G#3 |
    F#2:1 C#3 A3 C#3 |
    D3:1 A3 D4 A3 |
    D3:1 A3 D4 A3 |
    C#3:1 G#3 C#4 G#3 |
    F#2:1 C#3 A3 C#3 |
    D3:1 A3 D4 A3 |
    E2:1 B2 G#3 B2 |
    C#3:1 G#3 C#4 G#3 |
    F#2:1 C#3 A3 C#3 |
    B2:1 F#3 A3 F#3 |
    B2:1 D#3 A3 D#3 |
    E2:1 B2 G#3 B2 |
    F#2:1 C#3 A3 C#3 |
  `,
};

const lastChorus = {
  right: `
    D#5:.5 F#5 D#5 C#5 B4:1 G#4:.5 F#4 |
    D#5:.5 F#5 D#5:1 C#5:2 |
    D#5:.5 F#5 D#5 C#5 B4:1 G#4:.5 F#4 |
    D#5:.5 F#5 D#5 C#5 B4:2 |
    G#4:.75 G#4:.25 G#4:.5 G#4 G#4 D#5 C#5:1 |
    F#4:.75 F#4:.25 F#4:.5 F#4 F#4 D#5 C#5 D#5 |
    D#5:.5 F#5 D#5 C#5 B4:1 G#4 |
    D#5:.5 F#5 D#5 C#5 B4:1 G#4:.5 F#4 |
    D#5:.5 F#5 D#5 C#5 B4:1 G#4:.5 F#4 |
    D#5:.5 F#5 D#5 C#5 C#5:2 |
    D#5:.5 F#5 D#5 C#5 B4:1 G#4:.5 F#4 |
    D#5:.5 F#5 D#5 C#5 B4:2 |
    G#4:.75 G#4:.25 G#4:.5 G#4 G#4 C#5:.25 D#5 C#5:1 |
    F#4:.75 F#4:.25 F#4:.5 F#4 F#4 C#5:.25 D#5 C#5:1 |
    C#5:.5 D#5 C#5 B4 G#4:2 |
    B4:4 |
    ~:1 r:3 |
  `,
  left: `
    E3:1 B3 E4 B3 |
    F#3:1 C#4 F#4 C#4 |
    D#3:1 A#3 D#4 A#3 |
    G#3:1 D#4 G#4 D#4 |
    C#3:1 G#3 C#4 G#3 |
    F#2:1 C#3 F#3 C#3 |
    B2:1 F#3 B3 F#3 |
    C#3:1 G#3 B2 F#3 |
    E3:1 B3 E4 B3 |
    E3:1 B3 E4 B3 |
    D#3:1 A#3 D#4 A#3 |
    G#3:1 D#4 G#4 D#4 |
    C#3:1 G#3 C#4 G#3 |
    F#2:1 C#3 F#3 C#3 |
    E3:1 B3 B2 F#3 |
    C#3:1 G#3 C#4 G#3 |
    F#2+C#3+F#3:4 |
  `,
};

const parts = [intro, firstVerse, chorus, interlude, secondVerse, chorusTwo, bridge, lastChorus];

export default {
  slug: "dom-dom",
  title: "Đom Đóm",
  artist: "Jack - J97",
  description: {
    vi: "Tay trái rải hợp âm đều từng phách nên dễ theo. Điệp khúc cuối nâng tông, nhiều phím đen hơn, hãy tập riêng đoạn đó.",
    en: "The left hand rolls its chords one note per beat, so it is easy to follow. The last chorus moves up to a new key with more black keys; practise that part on its own.",
  },
  category: "pop",
  difficulty: "intermediate",
  bpm: 110,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#0f2418", "#f4dc8a", "#5f9a62"],
  sections: [
    { name: { vi: "Dạo đầu", en: "Intro" }, fromBar: 1, toBar: 13 },
    { name: { vi: "Lời một", en: "First verse" }, fromBar: 14, toBar: 29 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 30, toBar: 44 },
    { name: { vi: "Gian tấu", en: "Interlude" }, fromBar: 45, toBar: 61 },
    { name: { vi: "Lời hai", en: "Second verse" }, fromBar: 62, toBar: 77 },
    { name: { vi: "Điệp khúc 2", en: "Chorus 2" }, fromBar: 78, toBar: 92 },
    { name: { vi: "Đoạn chuyển", en: "Bridge" }, fromBar: 93, toBar: 109 },
    { name: { vi: "Điệp khúc cuối", en: "Last chorus" }, fromBar: 110, toBar: 126 },
  ],
  voices: [
    { hand: "right", velocity: 0.74, score: parts.map((part) => part.right).join("") },
    { hand: "left", velocity: 0.46, score: parts.map((part) => part.left).join("") },
  ],
} satisfies Score;
