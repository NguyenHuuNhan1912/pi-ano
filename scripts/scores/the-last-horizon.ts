import { pattern, type Score } from "../score.ts";

const theme =
  "A4:1 D5:2 E5:1 | F5:3 E5:.5 D5 | C5:2 A4:1 C5 | G4:3 A4:1 |" +
  "Bb4:1 D5:2 G5:1 | F5:3 E5:.5 D5 | E5:2 C#5:1 E5 | D5:4 |";
const octaves =
  "A4+A5:1 D5+D6:2 E5+E6:1 | F5+F6:3 E5+E6:.5 D5+D6 | C5+C6:2 A4+A5:1 C5+C6 | G4+G5:3 A4+A5:1 |" +
  "Bb4+Bb5:1 D5+D6:2 G5+G6:1 | F5+F6:3 E5+E6:.5 D5+D6 | E5+E6:2 C#5+C#6:1 E5+E6 | D5+D6:4 |";
const bridge =
  "F5:1 G5 A5:2 | G5:1 E5 C5:2 | D5:1.5 E5:.5 F5:1 A5 | D5:3 r:1 |" +
  "F5:1 D5 Bb5:2 | G5:1 E5 C5:2 | E5:2 A5 | C#5:2 E5:1 A4 |";
const roll = (notes: string) => {
  const [r, five, eight, ten, twelve] = notes.split(" ");
  const half = `${r}:.25 ${five} ${eight} ${ten} ${twelve} ${ten} ${eight} ${five}`;
  return `${half} ${half}`;
};
const shapes = {
  Dm: roll("D2 A2 D3 F3 A3"),
  Bb: roll("Bb2 F2 Bb2 D3 F3"),
  F: roll("F2 C3 F3 A3 C4"),
  C: roll("C2 G2 C3 E3 G3"),
  Gm: roll("G2 D3 G3 Bb3 D4"),
  A: roll("A2 E2 A2 C#3 E3"),
  End: "D2+A2+D3:4",
};
const main = "Dm Bb F C Gm Dm A Dm ";

export default {
  slug: "the-last-horizon",
  title: "The Last Horizon",
  artist: { vi: "Sáng tác của Pi-Ano", en: "Pi-Ano Original" },
  description: {
    vi: "Bản nhạc phim tự sáng tác giọng Rê thứ. Chuỗi móc kép dâng dần dưới chủ đề chậm, cho đến khi chủ đề trở lại bằng quãng tám.",
    en: "An original film cue in D minor. Rolling sixteenths build under a slow theme until it returns in full octaves.",
  },
  category: "movie-soundtracks",
  difficulty: "advanced",
  bpm: 80,
  timeSignature: [4, 4],
  featured: true,
  colors: ["#141a33", "#ffc48a", "#5a78d1"],
  sections: [
    { name: { vi: "Dạo đầu", en: "Intro" }, fromBar: 1, toBar: 2 },
    { name: { vi: "Chủ đề", en: "Theme" }, fromBar: 3, toBar: 10 },
    { name: { vi: "Chủ đề quãng tám", en: "Theme in octaves" }, fromBar: 11, toBar: 18 },
    { name: { vi: "Đoạn chuyển", en: "Bridge" }, fromBar: 19, toBar: 26 },
    { name: { vi: "Cao trào", en: "Finale" }, fromBar: 27, toBar: 35 },
  ],
  voices: [
    { hand: "right", velocity: 0.72, score: "r:4 | r:4 |" + theme + octaves + bridge + octaves + "D5+F5+A5+D6:4 |" },
    { hand: "left", velocity: 0.46, score: pattern(`Dm Dm ${main}${main}Bb C Dm Dm Bb C A A ${main}End`, shapes) },
  ],
} satisfies Score;
