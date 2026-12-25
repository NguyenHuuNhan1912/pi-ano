import type { Score } from "../score.ts";

// The right hand is the 25-bar lead sheet, note for note. The sheet only names
// the chords, so the left hand is arranged for this app from those names.

/** A chord opening up from its bass, for the quiet parts. */
const open = (bass: string, fifth: string, upper: string, top: string) => `${bass}:.5 ${fifth} ${upper} ${top}:1 ${upper}:.5 ${fifth}:1 |`;
/** The same chord with a pulse on beats two and four, for the chorus. */
const pulse = (bass: string, fifth: string, chord: string) => `${bass}:.5 ${fifth} ${chord}:1 ${bass}:.5 ${fifth} ${chord}:1 |`;

const opened = [open("F2", "C3", "F3", "A3"), open("G2", "D3", "G3", "B3"), open("E2", "B2", "D3", "G3"), open("A2", "E3", "G3", "C4")].join(" ");
const pulsed = [pulse("F2", "C3", "F3+A3"), pulse("G2", "D3", "G3+B3"), pulse("E2", "B2", "D3+G3")].join(" ");

const verse = `
  r:1 G4:.5 G4:.25 G4 ~:.5 E4 D4 C4 | D4:.75 G4:.25 ~:.5 G4 ~:2 |
  r:1 G4:.5 G4:.25 A4 ~:.5 G4 E4 G4 |
`;
const answer = "G5:.75 E5:.25 E5:.75 D5:.25 E5:.5 G5";
const climb = "r:1 E5:.25 E5 E5 D5 E5:.5 G5 |";
const chorus = `
  A5:1 r:.5 E5:.25 D5 E5 D5 E5 D5 E5 G5 E5:.5 | D5:1 r r:.5 G4:.25 G4 G4 G4 A5:.5 |
  A5:.5 G5:.25 G5 ~ E5:.5 D5:.25 E5:.5 D5:.25 E5 ~ G5 D5:.5 |
`;

export default {
  slug: "luu-nien",
  title: "Lưu Niên",
  artist: "Jack - J97",
  description: {
    vi: "Bản ngắn 25 ô nhịp, giai điệu theo đúng phổ. Lời đầu thong thả, điệp khúc nhiều nốt nhanh nên hãy tập chậm trước.",
    en: "A short version, 25 bars, with the tune exactly as written. The verse is relaxed; the chorus has many quick notes, so start slowly.",
  },
  category: "pop",
  difficulty: "intermediate",
  bpm: 90,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#1d1a2b", "#ffd2a6", "#6b6fa8"],
  sections: [
    { name: { vi: "Dạo đầu", en: "Intro" }, fromBar: 1, toBar: 1 },
    { name: { vi: "Lời một", en: "Verse" }, fromBar: 2, toBar: 9 },
    { name: { vi: "Dẫn vào điệp khúc", en: "Pre-chorus" }, fromBar: 10, toBar: 17 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 18, toBar: 25 },
  ],
  voices: [
    {
      hand: "right",
      velocity: 0.74,
      score: `
        r:4 |
        ${verse} C4:1 r:3 |
        ${verse} C4:1 r:2 A4:.5 G4 |
        C5:1 A4:.5 G4 C5:1 A4:.5 G4 | D5 D5 E5 D5 r A4 A4 G4 |
        D5:.5 r A4 G4 D5:.75 r:.25 A4:1 | C5:.5 C5 D5 C5 r A4:.25 A4 A4 A4 G5:.5 |
        ${answer} A4:.75 G4:.25 | ~:2 r:.5 G4:.25 G4 A4:.5 G5 |
        ${answer} A4 C5 | ~:1 ${climb}
        ${chorus} C5:1 ${climb}
        ${chorus} A4:1 r:3 |
      `,
    },
    {
      hand: "left",
      velocity: 0.44,
      score: `
        ${open("A2", "E3", "A3", "C4")} ${opened} ${opened} ${opened} ${opened}
        ${pulsed} ${pulse("A2", "E3", "A3+C4")} ${pulsed} A2:.5 E3 A3 C4:2.5 |
      `,
    },
  ],
} satisfies Score;
