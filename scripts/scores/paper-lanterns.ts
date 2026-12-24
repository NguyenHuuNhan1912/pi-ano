import { pattern, type Score } from "../score.ts";

const verse =
  "B4:1.5 A4:.5 G4:1 D5 | A4:1.5 G4:.5 F#4:1 A4 | F#4:1 B4 D5:1.5 B4:.5 | E5:2 D5:1 B4 |" +
  "E5:1.5 D5:.5 B4:1 G4 | A4:1.5 B4:.5 A4:1 F#4 | G4:3 D4:.5 G4 | B4:2 r:1 D5 |";
const chorus =
  "G5:1.5 F#5:.5 E5:1 D5 | F#5:1.5 E5:.5 D5:1 A4 | B4:1 D5 F#5:1.5 E5:.5 | G5:2 E5:1 B4 |" +
  "C5:1.5 B4:.5 A4:1 E5 | D5:1 C5 A4 F#4 | G4 B4 D5 G5 |";
const finale =
  "B4+G5:1.5 F#5:.5 G4+E5:1 D5 | A4+F#5:1.5 E5:.5 F#4+D5:1 A4 | F#4+B4:1 D5 B4+F#5:1.5 E5:.5 | B4+G5:2 G4+E5:1 B4 |" +
  "E4+C5:1.5 B4:.5 A4:1 A4+E5 | F#4+D5:1 C5 A4 F#4 | G4 B4 D5 G5 | B4+D5+G5:4 |";
const shapes = {
  C: "C3:.5 G3 C4 E4 G3 C4 E4 C4",
  D: "D3:.5 A3 D4 F#4 A3 D4 F#4 D4",
  Bm: "B2:.5 F#3 B3 D4 F#3 B3 D4 B3",
  Em: "E2:.5 B2 E3 G3 B2 E3 G3 E3",
  Am: "A2:.5 E3 A3 C4 E3 A3 C4 A3",
  G: "G2:.5 D3 G3 B3 D3 G3 B3 G3",
  End: "G2+D3+G3:4",
};
const bassVerse = "C D Bm Em C D G G ";
const bassChorus = "C D Bm Em Am D G G ";

export default {
  slug: "paper-lanterns",
  title: "Paper Lanterns",
  artist: { vi: "Sáng tác của Pi-Ano", en: "Pi-Ano Original" },
  description: {
    vi: "Bản ballad tự sáng tác theo tinh thần nhạc kết phim anime: phiên khúc man mác, rồi điệp khúc mở ra như bầu trời đêm.",
    en: "An original ballad in the spirit of an anime ending theme: a wistful verse, then a chorus that opens up like a night sky.",
  },
  category: "anime",
  difficulty: "intermediate",
  bpm: 84,
  timeSignature: [4, 4],
  featured: true,
  colors: ["#2c1530", "#ffb0a3", "#a970d6"],
  sections: [
    { name: { vi: "Phiên khúc", en: "Verse" }, fromBar: 1, toBar: 8 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 9, toBar: 16 },
    { name: { vi: "Phiên khúc, lặp lại", en: "Verse, repeat" }, fromBar: 17, toBar: 24 },
    { name: { vi: "Điệp khúc cuối", en: "Last chorus" }, fromBar: 25, toBar: 32 },
  ],
  voices: [
    { hand: "right", velocity: 0.68, score: verse + chorus + "G5:3 r:1 |" + verse + finale },
    { hand: "left", velocity: 0.44, score: pattern(`${bassVerse}${bassChorus}${bassVerse}C D Bm Em Am D G End`, shapes) },
  ],
} satisfies Score;
