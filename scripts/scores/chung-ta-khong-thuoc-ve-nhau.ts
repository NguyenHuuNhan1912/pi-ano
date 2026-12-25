import { instrumental, type Score } from "../score.ts";

// Transcribed from a two-hand piano sheet arranged by Võ Hoài Nam, repeats
// written out. The song is under copyright: get permission before publishing the
// app with it, or delete this file, app/data/songs/chung-ta-khong-thuoc-ve-nhau.json
// and public/covers/chung-ta-khong-thuoc-ve-nhau.webp, then rebuild.

const triplet = (a: string, b: string, c: string) => `${a}:.33333333 ${b} ${c}:.33333334`;

const intro = {
  right: `${instrumental(`
    A4:.75 C5:.25 ~:.5 D5 ~ D5 ~:1 | D5:.75 D5:.25 ~:.5 C5 ~ A4 ~ A4 | A4:.75 C5:.25 ~:.5 D5 ~ E5 ~ E5 |
    E5:.75 D5:.25 ~:.5 A4 G5:.25 E5:.5 D5:.25 C5:.5 A4 | A4+C5:.75 C5:.25 ~:.5 D5 ~ D5 ~:1 |
    D5:.75 D5:.25 ~:.5 C5 G5:.25 E5:.5 D5:.25 C5:.5 A4 | A4:.75 C5:.25 ~:.5 D5 ~ E5 ~ E5:.25 G5 |
    A5:.75 G5:.25 ~:.5 E5 r`)} G4 A4 B4 |
  `,
  left: "F3+A3+C4:4 | G3+B3+D4 | A3+C4+E4 | G3+B3+D4 | F3+A3+C4 | G3+B3+D4 | A3+C4+E4 | G3+B3+D4 |",
};

const verse = {
  right: `
    C5:1.5 A4:.25 B4 ${triplet("C5", "C5", "C5")} C5:.5 B4:.25 A4 | B4:2 r:.5 G4 A4 B4 |
    C5:1.5 C5:.25 C5 ${triplet("C5", "C5", "C5")} D5:.5 E5 |
  `,
  left: "F2:.5 C3 A3:1 r F3+A3+C4:.5 r | G2 D3 B3:1 r G3+B3+D4:.5 r | A2 E3 C4:1 r A3+C4+E4:.5 r |",
};
const verseEnds = {
  right: ["A4:1 G4 r:.5 G4 A4 B4 |", "A4:1 G4 r:.5 C5 C5 B4 |"],
  left: ["G2:.5 D3 B3:1 r G3+B3+D4:.5 r |", "G2:.5 D3 B3:1 G3+B3+D4:2 |"],
};

const rise = "A4:.5 C5 D5 E5 A4:.25 C5 ~ D5 ~ E5 A4:.5 |";
const F = "F2:.5 C3 F3:1 ~:.5 F2 F3:1 |";
const G = "G2:.5 D3 G3:1 ~:.5 G2 G3 G2 |";
const Am = "A2:.5 E3 A3:1 ~:.5 A2 A3:1 |";
const build = {
  right: `
    ${rise} ~:.5 G4 ~:1 r:.5 C5 C5 B4 | ${rise} ~:.5 G4 ~:1 D5:.25 D5 ~ D5 ~ C5 C5:.5 |
    C5:1 F4+A4+C5 ${triplet("E5", "E5", "E5")} ${triplet("E5", "F5", "E5")} | D5:1 G4+B4+D5 r:.75 E5:.25 D5 C5 A4:.5 |
    C5:.75 G5:.25 ~:1.5 G5:.5 _D5 D5 | _C5:2 G5:.25 E5:.5 D5:.25 C5:.5 A4 |
  `,
  left: `${F} ${G} ${Am} ${G} ${F} ${G} ${Am} G2+G3:.5 r G2+G3 r G2+G3:1 G2+G3:.5 G2+G3 |`,
};

const hook = "G5:.25 E5:.5 D5:.25 C5:.5 A4 |";
const chorus = {
  right: `C5:2 ${hook} D5:2 ${hook} C5:.75 D5:.25 ~:.5 E5 G5:.25 E5 ~ D5 C5:.5 A4 | D5:1 G4 ${hook}`,
  left: `
    F2:1 F3+A3+C4:.5 F2 ~ F2 F3+A3+C4:1 | G2:1 G3+B3+D4:.5 G2 ~ G2 G3+B3+D4 G2 |
    A2:1 A3+C4+E4:.5 A2 ~ A2 A3+C4+E4:1 | G2:1 G3+B3+D4:.5 G2 ~ G2 G3+B3+D4 G2 |
  `,
};

export default {
  slug: "chung-ta-khong-thuoc-ve-nhau",
  title: "Chúng Ta Không Thuộc Về Nhau",
  artist: "Sơn Tùng M-TP",
  description: {
    vi: "Bản piano hai tay theo phổ của Võ Hoài Nam. Tay phải nhiều nốt đảo phách, nên tập chậm trước.",
    en: "A two-hand piano version from Võ Hoài Nam's sheet. The right hand is full of off-beat notes, so start slowly.",
  },
  category: "pop",
  difficulty: "intermediate",
  bpm: 103,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#1c2033", "#b9c6f2", "#6a7bb8"],
  sections: [
    { name: { vi: "Dạo đầu", en: "Intro" }, fromBar: 1, toBar: 8 },
    { name: { vi: "Lời một", en: "Verse" }, fromBar: 9, toBar: 16 },
    { name: { vi: "Dẫn vào điệp khúc", en: "Pre-chorus" }, fromBar: 17, toBar: 24 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 25, toBar: 33 },
  ],
  voices: [
    {
      hand: "right",
      velocity: 0.72,
      score: intro.right + verse.right + verseEnds.right[0] + verse.right + verseEnds.right[1] + build.right + chorus.right + chorus.right + "F4+A4+C5:4 |",
    },
    {
      hand: "left",
      velocity: 0.46,
      score: intro.left + verse.left + verseEnds.left[0] + verse.left + verseEnds.left[1] + build.left + chorus.left + chorus.left + "F2+F3:4 |",
    },
  ],
} satisfies Score;
