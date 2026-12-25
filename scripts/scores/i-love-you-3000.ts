import { instrumental, type Score } from "../score.ts";

// Transcribed from a three-page piano sheet, 56 bars. Notes outside the reach of
// the computer keys are moved by an octave: the low A and B under the choruses,
// the lowest notes of the last bar, and the top D of bar 4. The two grace notes
// (bars 47 and 56), the rolled chords and the slowing down at the end are left out.
// The song is under copyright: get permission before publishing the app with it,
// or delete this file, app/data/songs/i-love-you-3000.json and
// public/covers/i-love-you-3000.webp, then rebuild.

/** A bass note, then a chord rocking against the note below it. */
const rock = (bass: string, low: string, chord: string) => `${bass}:.5 ${low} ${chord} ${low} ${chord} ${low} ${chord} ${low} |`;
const Am = rock("A2", "E3", "A3+C4");
const D = rock("D2", "A3", "D4+F#4");
const Bm = rock("B2", "F#3", "B3+D4");
const Em = rock("E2", "B3", "E4+G4");
/** The same D and E minor, closer to the bass. */
const lowD = rock("D2", "D3", "F#3+A3");
const lowEm = rock("E2", "E3", "G3+B3");
const EmHeld = "E2:.5 B3 E4+G4 B3 E4+G4:2 |";
/** A bass note, then a chord held for the rest of the bar. */
const held = (bass: string, chord: string) => `${bass}:1.5 ${chord}:.5 ~:2 |`;

const run = "E5:.5 F#5 G5 A5 B5:1 E5:.5 D5 |";
const runDown = "D5:.5 E5 F#5 G5 A5:1 E5:.5 D5 |";
const fall = "D6:.5 C6:1 B5:.5 A5 B5:1.5 |";
const chorusTune = `
  ${run} E5:.5 F#5 G5 A5 B5 A5:1 E5:.5 | ${runDown} ${fall}
  ${run} E5:.5 F#5 G5 A5 B5 A5:1.5 | A5:.5 A5 A5 G5 A5 G5 B5 E5 |
`;
const fill = "r:.5 B5 A5:.25 G5 E5 D5 |";
const tiedFill = "r:.5 B5:.25 A5 ~ G5 E5 D5 |";
const octaveFill = "r:.5 B4+B5:.25 A4+A5 ~ G4+G5 E4+E5 D4+D5 |";
const octaveTurn = "r:.5 B4+B5:.25 A4+A5 ~ B4+B5 A4+A5 B4+B5 |";

const intro = {
  right: instrumental("C6+E6+G6+B6:4 | C6+F#6+A6 | B5+D6+F#6+A6 | D6+E6+G6+B6:2 D6+F#6+A6:1 G4 |"),
  left: "C5+G5:4 | C5+G5 | B4+F#5 | C5+G5:2 B4+F#5 |",
};

const firstChorus = {
  right: `${chorusTune} ~:.5 G5 E5:3 |`,
  left: `
    A3+C4+E4:4 | A3+D4+F#4 | B3+D4+F#4 | G#3+B3+D4+F4 |
    A3+C4+E4 | A3+D4+F#4 | B3+D4+F#4 | G#3+B3+D4+F4 |
  `,
};

const verse = {
  right: `
    B4:.25 B4 B4 B4 A4:2 ~:.5 B4:.25 A4 | B4 B4 B4 D5 A4:2 ~:.75 D5:.25 |
    E5 D5:.5 C5:.25 B4:2 ~:.75 D5:.25 | E5 D5:.5 B4:.25 ~:2 r:.5 B4:.25 A4 |
    B4 B4 B4 D5 A4:1 r r:.5 B4:.25 A4 | B4 B4:.5 D5:.25 A4:1 r r:.5 D5:.25 D5 |
    E5:.5 D5:.25 B4 ~ A4 B4:.5 ~:1.5 D5:.5 | E5 D5:.25 B4 ~ D5 B4:.5 ~:1.5 D5:.5 |
  `,
  left: `
    ${held("A2", "A3+C4")} ${held("D2", "D3+F#3")} ${held("B2", "B3+D4")} ${held("E2", "E3+G3")}
    ${held("A2", "A3+C4")} ${held("D2", "D3+F#3")} ${held("B2", "B3+D4")} ${held("E2", "E3+G3")}
  `,
};

const preChorus = {
  right: `
    E5:1 F#5 G5 A5:.5 B5 | ~ D6 B5 A5 ~:1.5 D5:.5 | D5:1 E5 F#5 G5:.5 A5 | ~:1 B5:.5 B5 ~:1.5 E5:.25 D5 |
    E5:1 F#5 G5 A5:.5 B5 | ~ D6 B5 A5 ~:1.5 D5:.5 | D5:1 E5 F#5:.5 G5 A5 A5:.25 G5 | E5:1.5 D5:.25 E5 G5 E5:.75 ~:1 |
  `,
  left: `
    A2:.5 E3 A3 C4 E4:1 r | D3:.5 A3 D4 F#4 ~:1 r | B2:.5 F#3 B3 D4 F#4:1 r | G#2:.5 D3 G#3 B3 ~:1 r |
    A2:.5 E3 A3 C4 E4:1 E3 | D3:.5 A3 D4 F#4 ~:1 A3 | B2:.5 F#3 B3 D4 F#4:1 F#3 | E2:.5 B2 E3 G3 G#3+B3:1 E3 |
  `,
};

const secondChorus = {
  right: `
    ${chorusTune} ~:.5 G5 E5:1 ${tiedFill}
    E5:2 ${fill} D5:2 ${tiedFill} E5:2 ${fill} E5:2 r |
  `,
  left: `${Am} ${D} ${Bm} ${Em} ${Am} ${D} ${Bm} ${EmHeld} ${Am} ${D} ${Bm} ${EmHeld}`,
};

const lastChorus = {
  right: `
    ${run} D6:.5 C6 B5 A5 A5 B5 r G5 | A5 A5 A5 G5 A5:1 D5:.5 D5 | E6:.75 D6:.25 ~:.5 B5 B5 D6 r:1 |
    B5:.5 A5 G5 B5 B5:1 E5:.5 D5 | E5 F#5 G5 A5 B5 A5 ~:1 | E6:.5 D6 B5 A5 A5 G5 E5 G5 | ~ E5 ~:1 ${octaveFill}
  `,
  left: `
    ${held("A3", "A4+C5")} ${held("D3", "D4+F#4")} ${held("B3", "B4+D5")} E2+E3:1.5 E4+G4:.5 ~:1 E2+E3 |
    ${Am} ${D} ${Bm} ${EmHeld}
  `,
};

const ending = {
  right: `
    E4+E5:2 ${fill} D5:2 ${octaveTurn} A4+A5:2 ${fill} E5:.25 G5 E5:.5 ~:1 ${octaveFill}
    E4+E5:2 r:.5 B5 D6 B5 | r A5:1.5 ${octaveTurn} A4+A5:2 r:1 D5:.5 D5 |
    E5+G5+B5+D6:.75 C6:.25 ~:.5 B5 D5+F#5+A5 B5 r:1 |
  `,
  left: `${Am} ${lowD} ${Bm} ${lowEm} ${Am} ${lowD} ${Bm} E2+E3:4 |`,
};

const parts = [intro, firstChorus, verse, preChorus, secondChorus, lastChorus, ending];

export default {
  slug: "i-love-you-3000",
  title: "I Love You 3000",
  artist: "Stephanie Poetri",
  description: {
    vi: "Bản piano hai tay chép từ phổ nhạc, nhịp vừa phải. Tay trái lặp lại vài mẫu đệm, nên học tay trái trước sẽ nhanh thuộc.",
    en: "A two-hand piano version from the sheet, at an easy pace. The left hand repeats a few patterns, so learning it first pays off.",
  },
  category: "pop",
  difficulty: "intermediate",
  bpm: 85,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#2c1216", "#ffd07a", "#a34e4a"],
  sections: [
    { name: { vi: "Dạo đầu", en: "Intro" }, fromBar: 1, toBar: 4 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 5, toBar: 12 },
    { name: { vi: "Lời một", en: "Verse" }, fromBar: 13, toBar: 20 },
    { name: { vi: "Dẫn vào điệp khúc", en: "Pre-chorus" }, fromBar: 21, toBar: 28 },
    { name: { vi: "Điệp khúc 2", en: "Chorus 2" }, fromBar: 29, toBar: 40 },
    { name: { vi: "Điệp khúc cuối", en: "Last chorus" }, fromBar: 41, toBar: 48 },
    { name: { vi: "Đoạn kết", en: "Ending" }, fromBar: 49, toBar: 56 },
  ],
  voices: [
    { hand: "right", velocity: 0.72, score: parts.map((part) => part.right).join("") },
    { hand: "left", velocity: 0.46, score: parts.map((part) => part.left).join("") },
  ],
} satisfies Score;
