import type { Score } from "../score.ts";

const pickup = "r:1 E5:.25 D#5 |";
const theme =
  "E5:.25 D#5 E5 B4 D5 C5 | A4:.5 r:.25 C4 E4 A4 | B4:.5 r:.25 E4 G#4 B4 | C5:.5 r:.25 E4 E5 D#5 |" +
  "E5 D#5 E5 B4 D5 C5 | A4:.5 r:.25 C4 E4 A4 | B4:.5 r:.25 E4 C5 B4 |";
const again = "A4:1 E5:.25 D#5 |";
const onward = "A4:.5 r:.25 B4 C5 D5 |";
const middle =
  "E5:.75 G4:.25 F5 E5 | D5:.75 F4:.25 E5 D5 | C5:.75 E4:.25 D5 C5 | B4:.5 r:.25 E4 E5 r |" +
  "r E5 E6 r r D#5 | E5 r r D#5 E5 D#5 |";

const bassTheme =
  "r:1.5 | A2:.25 E3 A3 r:.75 | E2:.25 E3 G#3 r:.75 | A2:.25 E3 A3 r:.75 |" +
  "r:1.5 | A2:.25 E3 A3 r:.75 | E2:.25 E3 G#3 r:.75 |";
const bassEnd = "A2:.25 E3 A3 r:.75 |";
const bassMiddle =
  "C3:.25 G3 C4 r:.75 | G2:.25 G3 B3 r:.75 | A2:.25 E3 A3 r:.75 | E2:.25 E3 r:1 | r:1.5 | r |";

export default {
  slug: "fur-elise",
  title: "Für Elise",
  artist: "Ludwig van Beethoven",
  description: {
    vi: "Chủ đề mở đầu và đoạn chen thứ nhất của bản Bagatelle giọng La thứ. Hai tay chuyền nhau một dòng nhạc nên ít khi cùng bận.",
    en: "The opening theme and first episode of the Bagatelle in A minor. The hands pass one line back and forth, so they are rarely busy at the same time.",
  },
  category: "classical",
  difficulty: "intermediate",
  bpm: 72,
  timeSignature: [3, 8],
  featured: true,
  popular: true,
  colors: ["#2b1420", "#ffb3cb", "#a55f8f"],
  sections: [
    { name: { vi: "Chủ đề", en: "Theme" }, fromBar: 1, toBar: 17 },
    { name: { vi: "Đoạn chen", en: "Episode" }, fromBar: 18, toBar: 23 },
    { name: { vi: "Chủ đề trở lại", en: "Theme returns" }, fromBar: 24, toBar: 31 },
    { name: { vi: "Đoạn chen, lặp lại", en: "Episode, repeat" }, fromBar: 32, toBar: 37 },
    { name: { vi: "Chủ đề lần cuối", en: "Last theme" }, fromBar: 38, toBar: 45 },
  ],
  voices: [
    {
      hand: "right",
      velocity: 0.62,
      score: pickup + theme + again + theme + onward + middle + theme + onward + middle + theme + "A4:1.5 |",
    },
    {
      hand: "left",
      velocity: 0.48,
      score:
        "r:1.5 |" + bassTheme + bassEnd + bassTheme + bassEnd + bassMiddle + bassTheme + bassEnd + bassMiddle + bassTheme + "A2:1.5 |",
    },
  ],
} satisfies Score;
