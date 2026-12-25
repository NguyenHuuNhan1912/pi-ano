import { instrumental, type Score } from "../score.ts";

// Transcribed from a five-page piano sheet arranged by DAT, 171 bars. Three bass
// notes below C2 (bars 3, 5, 7) are an octave higher, where the computer keys
// reach them. Grace notes and mordents are left out. The sheet changes tempo
// between 190 and 250; the whole song runs at 190 here.
// The song is under copyright: get permission before publishing the app with it,
// or delete this file, app/data/songs/nguoi-dung.json and
// public/covers/nguoi-dung.webp, then rebuild.

const F = "F2:1 C3 F3 F2 | ~ C3 F3 F2 |";
const G = "G2:1 D3 G3 G2 | ~ D3 G3 G2 |";
const E = "E2:1 B2 E3 E2 | ~ B2 E3 E2 |";
/** Three hits in a bar: long, long, short. */
const hits = (chord: string) => `${chord}:1.5 ${chord} ${chord}:1 |`;
const Am = "A2+E3+A3";

const intro = {
  right: instrumental(`
    A3:4 | E4:2 A4:1 B4 | C5:4 | r:1 A4 E5:.5 D5 C5 E5 | D5:4 | ~:2 G4:1 A4 |
    C5:4 | r:1 G4 D5:.5 C5 B4 D5 | C5:4 | C6:1 B5 A5 G5 | E5:3 D5:.5 C5 | B4:1 A4 B4:.5 C5 D5 E5 |
    D5:4 | ~:1 G4 A4 C5 | E5 F5:.5 E5 D5:1 E5:.5 D5 | C5:1 D5:.5 C5 B4:1 C5:.5 B4 | A4:3 E4:.5 D4 | E4:1 G4 A4 C5 |
    A4:2 G5:1 G5 | G5 G5 C5:.5 D5 E5:1 | D5:2 G5:1 G5 | G5 G5 C6:.5 B5 G5 E5 | D5:1.5 E5:.5 G5:1 G5 |
    G5 G5 C5:.5 D5 E5 G5 | A5:1.5 A5 A5:1 | A5 A5 G5 E5 | C5:2 B4 |
  `),
  left: `
    r:4 | r | A2:1 E2 A2 B2 | C3:4 | B2:1 F2 B2 C3 | D3:4 |
    G2:1 D2 G2 B2 | D3:4 | C2:1 G2 D3 E3 | G3:4 | F2:1 C3 F3 G3 | A3:4 |
    G2:1 D3 G3 A3 | B3:4 | E2:1 B2 E3 G3 | B3:4 | A2:1 E3 B3 C4 | A3:4 |
    F2:1 C3 F3 F2 | ~ C3 F3 E2 | ${G} ${E}
    ${hits(Am)} A3 A3 G3 E3 | C3:2 B2 |
  `,
};

const verse = {
  right: `
    G4:.5 A4 G4:1 G4 E4 | D4:2 G4:1 E4 |
    D4 E4 G4:2 | r:3 G4:.5 E4 | D4:1 D4 D4 D4:.5 E4 | G4:2 A3:1 A3:.5 C4 | A3:4 | r:2.5 D4:.5 E4 G4 |
    A4:1 G4 G4 E4 | D4:2 E4:.5 G4 E4:1 | D4 E4 G4:2 | r:3 G4:.5 E4 | D4:1 D4 D4 D4:.5 E4 | G4:2 A3:1 A3:.5 C4 |
    A3:4 | r:1 E4:.5 D4 E4:1 E4:.5 G4 | A4:2 A4:1 G4 | A4 G4 A4 D5:.5 E5 | D5:4 | D5:1 E5 E5:.5 G5 E5:1 |
    G4:2 G4:1 E4 | G4 E4 G4 G4:.5 A4 | A4:1 C5:3 | r:1 E4:.5 D4 E4:1 E4:.5 G4 | A4:3 A4:.5 G4 | A4:1 G4 A4 E5 |
    E5 D5:.5 E5 D5:2 | D5:1 E5 E5:.5 G5 E5:1 | G4:2 G4:1 E4 | G4 E4 G4 G4:.5 A4 | A4:1 C5:3 |
  `,
  left: `
    A2:2 r | r:4 |
    G2+D3 | ~:2 G2+D3 | E2+B2:4 | ~:2 E2+B2 | ${hits("A2+E3")} ~:1 A2+E3 A2+E3:2 |
    A2+E3:3 A2+E3:1 | ~:2 A2+E3 | G2+D3:4 | ~:2 G2+D3 | E2+B2:4 | ~:2 E2+B2 |
    ${hits("A2+E3")} ~:1 A2+E3 A2+E3:2 | F2:1 C3 F3 A3 | ~:2 F3 | G2:1 D3 G3 B3 | ~:2 G3 |
    E2:1 B2 E3 G3 | ~:2 E3 | A2:1 E3 A3 C4 | ~:2 A3 | F2:1 C3 F3 A3 | ~:2 F3 |
    G2:1 D3 G3 B3 | ~:2 G3 | E2:1 B2 E3 G3 | ~:2 E3 | A2:1 E3 A3 C4 |
  `,
};

const chorus = {
  right: `
    E5:1 E5 E5 E5 | E5:2 A4 | G5 E5 | D5:4 | D5:1 D5 D5 D5:.5 E5 | G4:2 G4:1 D5 | D5:.5 E5 G5:1 D5:2 |
    C5:4 | E5:1 E5 E5 E5:.5 G5 | E5:2 A4 | C5:1 D5 D5:2 | D5:4 | D5:1 D5 D5 E5 |
    G4 D5 D5 C5 | C5 D5 C5:2 | C5:4 | ${instrumental("E4:1 G4 A4 A4:.5 C5 |")}
  `,
  left: `
    ~:4 | A2:1 E3 A3 A2 | ~ E3 A3 G2 | ~ D3 G3 G2 | ~ D3 G3 G2 | ${E}
    A2:1 E3 A3 A2 | ~ E3 A3 G2 | ${F} ${G} ${E} ${hits(Am)} ${Am}:2 r |
  `,
};

const solo = {
  right: instrumental(`
    A4:2 G5:1 G5 | G5 G5 C5:.5 D5 E5:1 | D5:2 G5:1 G5 | G5 G5 C6:.5 B5 G5 E5 | D5:1.5 E5:.5 G5:1 G5 |
    G5 G5 C5:.5 D5 E5 G5 | C5:1 A4:2 C5:1 | D5 E5 G5 A5 |
    ~ E5 D5:.5 C5 A4 G5 | ~ E5:1 E5:.5 D5 C5 A4 G4 | ~:1 E5 D5:.5 C5 A4 G5 | ~ E5:1 E5:.5 D5 C5 A4 G4 | ~:4 |
    G4:.5 A4 C5 D5 E5 G5 A5 C6 | A5:4 | r |
  `),
  left: `
    ${F} ${G} ${E} A2:1 E3 A3 A2 | ~ E3 A3 G2 |
    F2 C3 F3 C3 | A3:2 F3:1 C3 | G2 D3 G3 D3 | B3:2 G3:1 D3 | E2 B2 E3 B2 |
    G3:2 E3:1 B2 | ${hits(Am)} ${Am}:2 r |
  `,
};

const secondVerse = {
  right: `
    A5:1 G5:.5 G5 G5:1 E5:.5 D5 | E5:2 E5:.5 D5 E5 A5 | G5:1 E5:.5 E5 E5:1 E5:.5 D5 | E5:2 r:.5 A4 A4 A4 |
    A5:1 G5:.5 G5 G5:1 E5:.5 D5 | E5:2 D5:.5 D5 D5 D5 | E5:1 A4:.5 A4 A4 A4 A4 C5 | A4:2 r:.5 E5:.25 E5 E5:.5 E5 |
    G5 E5:.25 E5 E5:.5 E5 G5 E5 E5 D5 | E5:1.5 E5:.5 ~ E5:.25 E5 E5:.5 E5 |
    G5 E5:.25 D5 E5:.5 E5 G5 E5 E5 D5 | E5:1.5 E5:.5 ~ E5:.25 D5 E5:.5 E5 |
    G5 E5:.25 D5 E5:.5 E5 G5 E5 E5 D5 | E5:1.5 E5:.5 ~ E5:.25 E5 E5:.5 E5 |
    G5 E5:.25 D5 E5:.5 E5 G5 E5 E5 D5 | E5:1 E5:.5 D5 E5:1 G5 |
  `,
  left: `
    A3+E4:3 A3+E4:1 | A3+E4:4 | G3+D4:3 G3+D4:1 | G3+D4:4 | E3+B3:3 E3+B3:1 | E3+B3:4 | A3+E4:3 A3+E4:1 |
    C2+G2:.5 A3 E3 C3 A2:2 |
    F2+C3+F3 F2+C3+F3:1 F2+C3+F3 | F2+C3+F3:2 F2+C3+F3 | G2+D3+G3 G2+D3+G3:1 G2+D3+G3 | G2+D3+G3:2 G2+D3+G3 |
    E2+B2+E3 E2+B2+E3:1 E2+B2+E3 | E2+B2+E3:2 E2+B2+E3 | ${Am} ${Am}:1 ${Am} | ${Am}:2 ${Am} |
  `,
};

const interlude = {
  right: instrumental(`
    G5:.5 C6 B5:1 A5 G5 | E5:2 E5 | D5:1 E5 G5:2 | r:1 G5:.5 A5 G5:1 E5 | D5 D5:.5 E5 G5:2 | D5:1 D5:.5 E5 G5:1 E5:.5 D5 |
    C5:4 | r:1 E5:.5 D5 E5:1 G5 | C6 B5 A5 G5 | E5:2 G5:1 E5 | D5 E5 E5 G5 | r:3 D5:.5 E5 |
    D5:1 C5 B4:.5 D5 C5:1 | G4 A4 C5 D5:.5 C5 | G4:2 A4 |
  `),
  left: `
    F2:1 C3 F3 G3 | A3:4 | G2:1 D3 G3 A3 | B3:4 | E2:1 B2 E3 G3 | B3:4 |
    A2:1 E3 B3 C4 | E4:4 | F2:1 C3 F3 G3 | A3:4 | G2:1 D3 G3 A3 | B3:4 |
    E2:1 B2 E3 G3 | B3:4 | A2:1 E3 B3 C4 |
  `,
};

const lastChorus = {
  right: `
    E5:1 E5 E5 E5 | E5:2 A4 | G5 E5 | D5:4 | D5:1 D5 D5 D5:.5 E5 | G4:2 G4:1 D5 | D5:.5 E5 G5:1 D5:2 |
    C5:4 | E5:1 E5 E5 E5:.5 G5 | E5:2 A4 | C5:1 D5 D5:2 | D5:4 | D5:1 D5 D5 E5 | G4 D5 D5 C5 | C5 D5 C5:2 | C5:4 |
    E5:1 E5 E5 E5 | E5:2 A4 | G5 E5 | D5:4 | D5:1 D5 D5 D5:.5 C5 | D5:2 E5 | G5:1 A5 D5 E5 | E5:4 |
    G5:1 E5 E5 E5:.5 G5 | E5:2 A4 | A4:1 C5 D5:2 | D5:4 | D5:1 B4 G4 A4 | B4:2 B4:1 C5 | D5 C5 B4:2 | G4:1.5 A4:.5 ~:2 |
  `,
  left: `
    A3:4 | ${hits("A3+E4")} A3+E4:2 A3+E4 | ${hits("G3+D4")} G3+D4:2 G3+D4 | ${hits("E3+B3")} E3+B3:2 E3+B3 |
    ${hits("A3+E4")} A3+E4:2 A3+E4:1 A3+E4 | ${hits("A3+C4+E4")} A3+C4+E4:2 A3+C4+E4:1 A3+C4+E4 |
    ${hits("G3+B3+D4")} G3+B3+D4:2 G3+B3+D4:1 G3+B3+D4 | ${hits("E3+G3+B3")} E3+G3+B3:2 E3+G3+B3:1 E3+G3+B3 |
    ${hits("A3+C4+E4")}
    r:4 | A2:1 E3 A3 A2 | ~ E3 A3 A2 | ${G} ${E} A2:1 E3 A3 A2 | ~ E3 A3 G2 |
    G2 C3 F3 F2 | ~ C3 F3 F2 | ${G} ${E} ${hits(Am)}
  `,
};

const outro = {
  right: `
    E5:1 E5 E5 E5 | A5 A5:.5 C6 A5:2 | E5:1 E5 D5 D5:.5 E5 | G5:1 G5:.5 A5 G5:2 | D5:1 D5 D5 D5:.5 E5 | G5:1 G5:.5 A5 G5:2 |
    E5:1 E5:.5 D5 E5:1 D5:.5 E5 | A4:1 C5 D5 E5 | E5 E5 E5 E5:.5 G5 | A5:1 A5:.5 C6 A5:2 | E5:1 E5:.5 G5 D5:1 D5:.5 E5 |
    G5:1 G5:.5 A5 G5:2 | D5:1 D5 D5 D5:.5 E5 | G5:1 G5:.5 A5 G5:2 | G5:1 A5 D6 C6 | ~ D6:.5 C6 A5:2 | r:4 |
  `,
  left: `
    ${Am}:2 r | ${F} ${G} ${E} A2:1 E3 A3 A2 | ~ E3 A3 G2 | ${F} ${G} ${E} ${hits(Am)} ${Am}:4 |
  `,
};

const parts = [intro, verse, chorus, solo, secondVerse, interlude, lastChorus, outro];

export default {
  slug: "nguoi-dung",
  title: "Người Dưng",
  artist: "Jack - J97",
  description: {
    vi: "Bản piano hai tay theo phổ của DAT, dài và nhanh. Tập từng đoạn ở tốc độ chậm trước.",
    en: "A two-hand piano version from DAT's sheet, long and fast. Learn it one section at a time, slowly.",
  },
  category: "pop",
  difficulty: "advanced",
  bpm: 190,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#13282b", "#ffd9a0", "#4f8a8b"],
  sections: [
    { name: { vi: "Dạo đầu", en: "Intro" }, fromBar: 1, toBar: 27 },
    { name: { vi: "Lời một", en: "Verse 1" }, fromBar: 28, toBar: 58 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 59, toBar: 75 },
    { name: { vi: "Nhạc giữa bài", en: "Solo" }, fromBar: 76, toBar: 91 },
    { name: { vi: "Lời hai", en: "Verse 2" }, fromBar: 92, toBar: 107 },
    { name: { vi: "Nhạc chuyển", en: "Interlude" }, fromBar: 108, toBar: 122 },
    { name: { vi: "Điệp khúc cuối", en: "Last chorus" }, fromBar: 123, toBar: 154 },
    { name: { vi: "Đoạn kết", en: "Outro" }, fromBar: 155, toBar: 171 },
  ],
  voices: [
    { hand: "right", velocity: 0.72, score: parts.map((part) => part.right).join("") },
    { hand: "left", velocity: 0.48, score: parts.map((part) => part.left).join("") },
  ],
} satisfies Score;
