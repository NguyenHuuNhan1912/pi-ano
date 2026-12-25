import { instrumental, type Score } from "../score.ts";

// Transcribed from a two-hand piano sheet, 118 bars after a one-beat pickup, so
// bar n of the sheet is bar n + 1 here. Four bass notes below C2 (sheet bars 82,
// 106, 114, 118) are an octave higher, where the computer keys reach them.
// The song is under copyright: get permission before publishing the app with it,
// or delete this file, app/data/songs/bac-phan.json and
// public/covers/bac-phan.webp, then rebuild.

const intro = {
  right: instrumental(`
    r:3 A4+G5:1 |
    A4+E5+A5:.5 C6 A4+A5 G5 E5:1.5 C5+G5:.5 | C5+A5 C6 C5+A5 G5 E5:1.5 C5+G5:.5 |
    A5:.75 C6:.25 A5:.5 G5 E5 G5 E5 D5 | A4+E5:4 |
    C4+E4+B4:.5 C5 A4 G4 E4:1.5 G4:.5 | A4 C5 A4 G4 E4:1.5 C4+G4:.5 |
    A4:.75 C5:.25 A4:.5 G4 E4 D4 C4 B3 | A3:1 B3:.5 C4:2 r:.5 |
  `),
  left: `
    r:4 | F3 | G3 | E3 | A2:.5 A3 D4 E4 G4 A3 D4:1 |
    F2:.5 F3 C4:1.5 F3:.5 C4:1 | G2:4 | E2 | E2:.5 E3:3 r:.5 |
  `,
};

// The sheet writes the G# of the E chord as an A flat.
const verse = {
  right: `
    A4:1 A4:.5 G4 E4:1 _E4+_C5 | G4 G4:.5 E4 D4:1 _D4+_G4 | C4:1.5 D4:.5 E4:1 F4 | E4:2 r:.5 _E4 _A4 _B4 |
    A4:1 A4:.5 G4 E4:1 _E4:.5 _C4 | G4:1 G4:.5 E4 D4:1 _D4:.5 _B3 | C4:1.5 D4:.5 E4:1 F4 | E4:2 r:.5 A4 A4 G4 |
    A4:1 E5 G5 A4 | G4:1.5 A4:.5 G4:1.5 G4:.5 | A4:1 G4:.5 A4:1 A4:.5 C5 A4:.25 G4 | E4:2 r:.5 A4 A4 G4 |
    A4:1 E5 G5 A4 | G4:1.5 A4:.5 G4:1.5 G4:.5 | A4:1 G4:.5 A4:1.5 C5:.5 D5 |
  `,
  left: `
    A2+E3+A3:4 | G2+D3+G3 | F2+C3+F3 | E2:.5 E3 A3 B3 Ab3:2 |
    A2+E3+A3 r:.5 E3 A3:1 | G2+D3+G3:2 r:.5 D3 G3 r | F2+C3+F3:4 | E2:.5 E3 A3 B3 Ab3:2 |
    A2:.5 E3 A3 E3 C4 E3 A3 E3 | G2 D3 B3 C4 B3 D3 G3 B3 | F2 F3 A3 E4:1 F3:.5 A3 F3 | E2 E3 A3 B3 Ab3:2 |
    A2:.5 E3 A3 E3 C4 E3 A3 E3 | G2 D3 B3 C4 B3 D3 G3 B3 | F2 F3 A3 E4:1 F3:.5 A3 F3 |
  `,
};

const F_E = "F2:.5 F3 A3 E4 F3 A3 E4 F3 |";
const F_D = "F2:.5 F3 A3 E4 F3 A3 D4 F3 |";
const G = "G2:.5 G3 B3 D4 G3 B3 D4 G3 |";
const G_B = "G2:.5 G3 B3 D4 G3 B3 D4 G3+B3 |";
const Em = "E2:.5 E3 G3 B3 D4 E3 G3 B3 |";
const Am_D = "A2:.5 A3 B3 C4:1 D4:.5 A3 B3 |";
const Am_E = "A2:.5 A3 B3 C4:1 E4:.5 A3 B3 |";

const pickup = "r:2 D5:.5 E5 D5 C5 |";
const phrase = `
  A4:1 E5 G5 A4:.5 C5 | D5:2 D5:.5 E5 G5 E5 | E5:1 D5:.5 E5:1 G5:.5 A4:1 | C5:2 D5:.5 E5 D5 C5 |
  A4:1 A4 D5:.5 E5 D5 C5 | B4:1 B4 D5:.5 E5 D5 C5 | B4:1 B4:.5 G4 E4:.75 E4:.25 r:.5 G4 |
`;
const chorus = `${pickup} ${phrase} A4:.75 C5:.25 r:.5 A4 D5 E5 D5 C5 | ${phrase} A4:.75 C5:.25 r:.5 A4:2 r:.5 |`;

const interlude = {
  right: instrumental(`
    r:2 E4:.5 C5 B4 A4 |
    A4:1.5 C4+E4:1 E4+C5:.5 E4+C5:1 | D4+B4:1.5 D4+G4:.5 G3 B3 G3+B3+D4:1 | G3+B3+D4:1.5 G3+B3+D4 G3+B3+D4:1 | A3+C4+E4 r C4:.5 E4 C5 B4 |
    A4:1.5 C4+E4:1 E4+A4:.5 E4+C5:1 | D4+B4:1.5 D4+G4 D4:1 | G3+B3+D4:1.5 G3+B3+D4 G3+B3+D4:1 | A3+C4+E4 A3:.5 B3 C4:1 B3 |
  `),
  left: `
    A2:.5 E3 A3 B3 r:2 |
    F2:.5 C3 F3 A3:1 C3:.5 F3 F3 | G2 G3 B3:3 | E2:.5 B2 E3 r:1 B2:.5 r:1 | A2:.5 E3 A3 B3 r:2 |
    F2:.5 C3 F3 A3:1 C3:.5 F3 F3 | G2 G3 B3:1 G3:.5 B3 G3+B3:1 | E2:.5 B2 E3 r:1 B2:.5 r:1 | A2:.5 E3:2 E3:1.5 |
  `,
};

const bridge = {
  right: instrumental(`
    A4:1.5 A4:2 r:.5 | G4:1.5 G4:2 r:.5 | G4:1.5 A4:2 D4:.5 | E4:1.5 E4:.5 C4 E4 C5 B4 |
    A4:1.5 C5:2 E4:.5 | G4:1.5 G4:2 D4:.5 | G4:1.5 A4:2 D4:.5 | E4:1.5 E4:.5 C4 E4 C5 B4 |
    E4:3 D4:.5 C4 | B3:1.5 G4:2 r:.5 | r:4 | r:2 C4:.5 E4 C5 B4 |
    E4:3 D4:.5 C4 | B3:1.5 G4:2 r:.5 | r:4 | r:2 C4:.5 E4 G4:1 |
    A4:.5 C5 A4 G4 E4:1.5 G4:.5 | A4 C5 A4 G4 E4:1.5 G4:.5 | A4:.75 C5:.25 A4:.5 G4 E4 G4 A4 G4 | E4:.75 G4:.25 A4:.5 G4 E4:1 G4 |
    A4:.5 C5 A4 G4 E4:1.5 G4:.5 | A4 C5 A4 G4 E4:1.5 G4:.5 | A4:.75 C5:.25 A4:.5 G4 E4 G4 A4 G4 | E4:.75 G4:.25 A4:.5 G4 E4 A4:1 A4:.5 |
  `),
  left: `
    F2:.5 F3 A3 E4 F3 A3 D4 F3+D4 | ${G_B} ${Em} A2:.5 E3 A3 B3 r:2 |
    ${F_D} ${G_B} ${Em} A2:.5 E3 A3 B3 r:2 |
    F2:.5 F3 A3 E4 F3 A3 r F3 | G2 G3 B3 D4 G3 B3 C4 B3 | E2+E3 E3 G3 B3:1 E3:.5 D4 B3 | A2+A3 E3 A3 B3:2 r:.5 |
    F2 F3 A3 E4 F3 A3 r F3 | G2 G3 B3 D4 G3 B3 C4 B3 | E2+E3 E3 G3 B3:1 E3:.5 D4 B3 | A2+A3 E3 A3 B3:2.5 |
    ${F_D} ${G_B} ${Em} A2:.5 E3 A3 B3 C4 E3 D4 E3 |
    ${F_D} ${G_B} ${Em} A2:.5 E3 A3 B3 C4 E3 D4 E3 |
  `,
};

const secondVerse = {
  right: `
    A4:1 E5:.5 G5:1.5 A4:1 | G4:1.5 A4:.5 G4:1.5 G4:.5 | A4:1 G4:.5 A4:1 A4:.5 C5 A4:.25 G4 | E4:2 r:.5 A4 A4 G4 |
    A4:1 E5 G5 A4 | G4:1.5 A4:.5 G4:1.5 G4:.5 | A4:1 G4:.5 A4:1.5 D5:.5 E5 | r:4 |
  `,
  left: `
    A2:.5 E3 A3 E3 C4 E3 A3 E3 | G2 D3 B3 C4 B3 D3 G3 B3 | F2 F3 A3 E4:1 F3:.5 A3 F3 | E2 E3 A3 B3 Ab3:2 |
    A2:.5 E3 A3 E3 C4 E3 A3 E3 | G2 D3 B3 C4 B3 D3 G3 B3 | F2 F3 A3 E4:1 F3:.5 A3 F3 | E2 E3 A3 B3 E3 A3 B3 E4 |
  `,
};

const reprise = {
  right: instrumental(`
    C5+E5+A5:.5 C6 A5 G5 E5:1.5 C5+G5:.5 | C5+A5 C6 C5+A5 G5 E5:1.5 C5+G5:.5 |
    A5:.75 C6:.25 A5:.5 G5 E5 G5 E5 D5 | A4+E5:4 |
    C4+E4+A4:.5 C5 A4 G4 E4:1.5 G4:.5 | A4 C5 A4 G4 E4:1.5 C4+G4:.5 |
    A4:.75 C5:.25 A4:.5 G4 E4 D4 C4 B3 |
  `),
  left: `
    F3:4 | G3 | E3 | A2:.5 A3 D4 E4 G4 A3 D4:1 |
    F2:.5 F3 C4:1.5 F3:.5 C4:1 | G2:4 | E2 |
  `,
};

/** Up a semitone. */
const lastChorus = {
  right: `
    r:2 Eb5:.5 F5 Eb5 Db5 | Bb4:1 F5 Ab5 Bb4:.5 Db5 | Eb5:2 Eb5:.5 F5 Ab5 F5 | F5:1 Eb5:.5 F5:1 Ab5:.5 Bb4:1 |
    Db5:2 Eb5:.5 F5 Eb5 Db5 | Bb4:1 Bb4 Eb5:.5 F5 Eb5 Db5 | C5:1 C5 Eb5:.5 F5 Eb5 Db5 | C5:1 C5:.5 Ab4 F4:.75 F4:.25 r:.5 Ab4 |
    Bb4:.75 Db5:.25 r:.5 Bb4:2 r:.5 |
  `,
  left: `
    A2+A3:.5 E3 B3 C4:2 r:.5 | F#2 F#3 Bb3 F4 F#3 Bb3 Eb4 F#3 | Ab2 Ab3 C4 Eb4 Ab3 C4 Eb4 Ab3 | F2 F3 Ab3 C4 Eb4 F3 Ab3 C4 |
    Bb2 Bb3 C4 Db4:1 F4:.5 Bb3 C4 | F#2 F#3 Bb3 F4 F#3 Bb3 Eb4 F#3 | Ab2 Ab3 C4 Eb4 Ab3 C4 Eb4 Ab3 | F2 F3 Ab3 C4 Eb4 F3 Ab3 C4 |
    Bb2 Bb2 Eb3 F3 Ab3 Bb3 Eb4:1 |
  `,
};

const ending = {
  right: instrumental(`
    Db4+F4+Bb4:.5 Db5 Bb4 Ab4 F4:1.5 Ab4:.5 | Bb4 Db5 Bb4 Ab4 F4:1.5 C4+Ab4:.5 |
    Bb4:.75 Db5:.25 Bb4:.5 Ab4 F4 Eb4 Db4 C4 | r:1 C4:.5 Db4:2 r:.5 |
  `),
  left: "F#2:.5 F#3 Db4:1.5 F#3:.5 Db4 r | Ab2:4 | F2 | Bb2+Bb3:.5 F3:3 r:.5 |",
};

export default {
  slug: "bac-phan",
  title: "Bạc Phận",
  artist: "Jack, K-ICM",
  description: {
    vi: "Bản piano hai tay chép từ phổ nhạc: tay phải giữ giai điệu, tay trái rải hợp âm. Đoạn điệp khúc cuối lên nửa cung.",
    en: "A two-hand piano version from the sheet: melody on the right, broken chords on the left. The last chorus moves up a semitone.",
  },
  category: "pop",
  difficulty: "intermediate",
  bpm: 98,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#2b1a1d", "#f0b8b0", "#a0636b"],
  sections: [
    { name: { vi: "Dạo đầu", en: "Intro" }, fromBar: 1, toBar: 9 },
    { name: { vi: "Lời một", en: "First verse" }, fromBar: 10, toBar: 24 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 25, toBar: 41 },
    { name: { vi: "Giang tấu", en: "Interlude" }, fromBar: 42, toBar: 50 },
    { name: { vi: "Chuyển đoạn", en: "Bridge" }, fromBar: 51, toBar: 74 },
    { name: { vi: "Lời hai", en: "Second verse" }, fromBar: 75, toBar: 82 },
    { name: { vi: "Điệp khúc 2", en: "Chorus 2" }, fromBar: 83, toBar: 99 },
    { name: { vi: "Nhắc lại đoạn dạo", en: "Intro again" }, fromBar: 100, toBar: 106 },
    { name: { vi: "Điệp khúc cuối", en: "Last chorus" }, fromBar: 107, toBar: 115 },
    { name: { vi: "Đoạn kết", en: "Ending" }, fromBar: 116, toBar: 119 },
  ],
  voices: [
    {
      hand: "right",
      velocity: 0.72,
      score: intro.right + verse.right + chorus + interlude.right + bridge.right + secondVerse.right + chorus + reprise.right + lastChorus.right + ending.right,
    },
    {
      hand: "left",
      velocity: 0.46,
      score:
        intro.left + verse.left +
        `G2:.5 G3 B3 C4 B3 A3 G3 D3 | ${F_E} ${G} ${Em} ${Am_D} ${F_D} ${G} ${Em} ${Am_E}` +
        `${F_E} ${G} ${Em} ${Am_D} ${F_D} ${G} ${Em} A2:.5 E3 A3 E4:1 E3:.5 B3 C4 |` +
        interlude.left + bridge.left + secondVerse.left +
        `E2+Ab3:4 | ${F_D} ${G} ${Em} ${Am_E} ${F_D} ${G} ${Em} ${Am_E}` +
        `${F_D} ${G} ${Em} ${Am_E} ${F_D} ${G} ${Em} A2:.5 E3 A3 E4:2 r:.5 |` +
        reprise.left + lastChorus.left + ending.left,
    },
  ],
} satisfies Score;
