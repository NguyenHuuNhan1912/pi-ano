import { instrumental, pattern, type Score } from "../score.ts";

// Transcribed from a two-page piano sheet, 32 bars, no repeats. The song is
// under copyright: get permission before publishing the app with it, or delete
// this file, app/data/songs/buong-doi-tay-nhau-ra.json and
// public/covers/buong-doi-tay-nhau-ra.webp, then rebuild.

const intro = instrumental(`
  r:1 G5:.5 D5:1 G5:.5 B4 C5 | ~:1.5 G5:.5 A5 G5 B4 A4 | G4:1 G5:.5 D5:1 G5:.5 B4 C5 | ~:1.5 A4:.25 B4 C5:.5 B4 A4 G4 |
  r:1 G5:.5 D5:1 G5:.5 B4 C5 | ~:1.5 G5:.5 D6:1 B4:.5 A4 | G4:1 G5:.5 D5:1 G5:.5 B4 C5 | ~:1.5 A4:.5 B4:1 C5 |
`);

const verse = `
  E5:.5 D5 C5 A4 C5:1.5 C5:.5 | C5 D5 D5 E5 D5 C5 B4 A4 | D5 G4 G4 E4 G4:1.5 G4:.5 | G4 G4 G4 A4 C5:1 D5:.5 D5:.25 D5 |
  E5:.5 D5 C5 A4 C5:1.5 C5:.5 | C5 D5 D5 G5 G5 E5 D5 C5 | D5 E5 E5 A4 G4:2 | r:1 A4:.5 G4 A4 E5 E5 D5 |
`;

const build = `
  E5:1 A4:.5 G4 A4:2 | D5:.5 D5 D5 E5 D5 D5 D5 C5 | D5:1 G4:.5 E4 G4:2 | C5:.5 C5 C5 D5 C5:1 C5:.5 D5 |
  E5 D5 C5 A4 C5:1 C5:.5 D5 | D5 D5 D5 E5 C5:1 A4:.5 G4 | C5:1 A4:.5 G4 C5 D5 E5 C5 | D5:.75 D5 D5:.5 E5:2 |
`;

const falling = "A5:.75 G5 E5:.5 D5:1";
const chorus = `
  ${falling} C5:.5 A4 | D5:4 | ${falling} C5:.5 D5 | C5:4 |
  ${falling} C5:.5 A4 | D5:4 | ${falling} C5:.5 D5 | C5:4 |
`;

// The second right-hand line: chords under the tune and answers between phrases.
const answer = "r:.5 E4:.25 E4 E4 E4 D4:1 E4:.25 E4 E4 E4 D4:.5 |";
const harmony = instrumental(`
  ${"r:4 |".repeat(8)}
  F4+A4:3 F4+A4:1 | D4+G4:4 | E4+G4:3 E4:1 | r:4 | F4+A4 | D4+G4 | E4+G4:3 E4:1 | r:4 |
  F4+A4:3 E4:1 | D4+G4:4 | E4+G4:3 E4:1 | E4+G4:4 | F4+A4 | E4+G4 | E4+G4 | G4:.75 G4 G4:.5 A4:2 |
  r:4 | ${answer} r:4 | ${answer}
  r:4 | r:1 G5:.25 A5:.5 B5:.25 ~:.5 D6 B5 A5 | G5:4 | r:4 |
`);

// The left hand is written on two staves: chords above, bass below.
const VERSE_CHORD = "r:1 X:.5 r:.25 X ~:1 X";
const BUILD_CHORD = "r:1 X:.5 r:1 X:.5 r X";
const CHORUS_CHORD = "r:1.5 X:1 r:.5 X:1";
const shapes = (figure: string) => ({
  F: figure.replaceAll("X", "A3+C4"),
  G: figure.replaceAll("X", "B3+D4"),
  G6: figure.replaceAll("X", "G3+B3"),
  Em: figure.replaceAll("X", "G3+B3"),
  Em7: figure.replaceAll("X", "E3+G3"),
  Am: figure.replaceAll("X", "A3+C4"),
});
const chords = `
  ${"C3+F3+A3:4 | D3+G3+B3 | B2+E3+G3 | E3+A3+C4 |".repeat(2)}
  ${pattern("F G Em Am F G Em Am", shapes(VERSE_CHORD))}
  ${pattern("F G6 Em7 Am F G6 Em7 Am", shapes(BUILD_CHORD))}
  ${pattern("F G Em Am F G Em Am", shapes(CHORUS_CHORD))}
`;

const bass = `
  ${"F2:4 | G2 | E2 | A2 |".repeat(2)}
  ${pattern("Dm G Em Am Dm G Em Am", {
    Dm: "D2:1.5 D3:.25 r:.75 A2:1 r:.5",
    G: "G2:1.5 G3:.25 r:.75 D3:1 r:.5",
    Em: "E2:1.5 E3:.25 r:.75 B2:1 r:.5",
    Am: "A2:1.5 A3:.25 r:.75 E3:1 r:.5",
  })}
  ${pattern("Dm G Em Am Dm G Em Am", {
    Dm: "D2:.75 D3:3.25",
    G: "G2:.75 G3:3.25",
    Em: "E2:.75 E3:3.25",
    Am: "A2:.75 A3:3.25",
  })}
  ${"F2+F3:4 | G2+G3 | E2+E3 | A2+A3 |".repeat(2)}
`;

// Bass notes struck again while the long ones above keep sounding.
const pulse = `
  ${"r:4 |".repeat(16)}
  ${pattern("A2 D3 B2 E3 A2 D3 B2 E3", {
    A2: "r:1.5 A2:.5 r:1 A2:.5 r",
    D3: "r:1.5 D3:.5 r:1 D3:.5 r",
    B2: "r:1.5 B2:.5 r:1 B2:.5 r",
    E3: "r:1.5 E3:.5 r:1 E3:.5 r",
  })}
  ${pattern("F3 G3 E3 A3 F3 G3 E3 A3", {
    F3: "r:2.5 F3:.5 r F3",
    G3: "r:2.5 G3:.5 r G3",
    E3: "r:2.5 E3:.5 r E3",
    A3: "r:2.5 A3:.5 r A3",
  })}
`;

export default {
  slug: "buong-doi-tay-nhau-ra",
  title: "Buông Đôi Tay Nhau Ra",
  artist: "Sơn Tùng M-TP",
  description: {
    vi: "Bản piano hai tay chép từ phổ nhạc. Tay phải có thêm hợp âm dưới giai điệu, nên tập giai điệu trước.",
    en: "A two-hand piano version from sheet music. The right hand adds chords under the tune, so learn the tune first.",
  },
  category: "pop",
  difficulty: "intermediate",
  bpm: 102,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#2b1a2e", "#f3b6d8", "#8a5c86"],
  sections: [
    { name: { vi: "Dạo đầu", en: "Intro" }, fromBar: 1, toBar: 8 },
    { name: { vi: "Lời một", en: "Verse" }, fromBar: 9, toBar: 16 },
    { name: { vi: "Dẫn vào điệp khúc", en: "Pre-chorus" }, fromBar: 17, toBar: 24 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 25, toBar: 32 },
  ],
  voices: [
    { hand: "right", velocity: 0.74, score: intro + verse + build + chorus },
    { hand: "right", velocity: 0.5, score: harmony },
    { hand: "left", velocity: 0.42, score: chords },
    { hand: "left", velocity: 0.5, score: bass },
    { hand: "left", velocity: 0.44, score: pulse },
  ],
} satisfies Score;
