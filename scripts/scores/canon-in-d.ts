import { pattern, type Score } from "../score.ts";

const ground = pattern("DA BF GD GA", {
  DA: "D2:.5 A2 D3 F#3 A2 E3 A3 C#4",
  BF: "B2:.5 F#3 B3 D4 F#2 C#3 F#3 A3",
  GD: "G2:.5 D3 G3 B3 D2 A2 D3 F#3",
  GA: "G2:.5 D3 G3 B3 A2 E3 A3 C#4",
});
const variations = [
  "F#5:2 E5 | D5 C#5 | B4 A4 | B4 C#5 |",
  "D5+F#5:2 C#5+E5 | B4+D5 A4+C#5 | G4+B4 F#4+A4 | G4+B4 A4+C#5 |",
  "D5:1 F#5 A5 G5 | F#5 D5 F#5 E5 | D5 B4 D5 A5 | G5 B5 A5 G5 |",
  "D5:.5 C#5 D5 D4 C#4 A4 E4 F#4 | D4 D5 C#5 B4 C#5 F#5 A5 B5 | G5 F#5 E5 G5 F#5 E5 D5 C#5 | B4 A4 G4 F#4 E4 G4 F#4 E4 |",
  "D4:.5 E4 F#4 G4 A4 E4 A4 G4 | F#4 B4 A4 G4 A4 G4 F#4 E4 | D4 B3 B4 C#5 D5 C#5 B4 A4 | G4 F#4 E4 B4 A4 B4 A4 G4 |",
  "A5:.5 F#5:.25 G5 A5:.5 F#5:.25 G5 A5 A4 B4 C#5 D5 E5 F#5 G5 | F#5:.5 D5:.25 E5 F#5:.5 F#4:.25 G4 A4 B4 A4 G4 A4 F#4 G4 A4 |" +
    "G4:.5 B4:.25 A4 G4:.5 F#4:.25 E4 F#4 E4 D4 E4 F#4 G4 A4 B4 | G4:.5 B4:.25 A4 B4:.5 C#5:.25 D5 A4 B4 C#5 D5 E5 F#5 G5 A5 |",
  "D5+F#5:2 C#5+E5 | B4+D5 A4+C#5 | G4+B4 F#4+A4 | G4+B4 A4+C#5 |",
];

export default {
  slug: "canon-in-d",
  title: "Canon in D",
  artist: "Johann Pachelbel",
  description: {
    vi: "Tám nốt trầm lặp lại từ đầu đến cuối, còn giai điệu nhanh dần từ nốt trắng đến nốt móc kép. Hãy học từng biến tấu một.",
    en: "Eight bass notes repeat from start to finish while the melody grows from half notes to sixteenths. Learn it one variation at a time.",
  },
  category: "classical",
  difficulty: "advanced",
  bpm: 72,
  timeSignature: [4, 4],
  featured: true,
  popular: true,
  colors: ["#2a2210", "#f7e3a1", "#b89043"],
  sections: [
    { name: { vi: "Nốt trắng", en: "Half notes" }, fromBar: 1, toBar: 4 },
    { name: { vi: "Bè quãng ba", en: "In thirds" }, fromBar: 5, toBar: 8 },
    { name: { vi: "Nốt đen", en: "Quarter notes" }, fromBar: 9, toBar: 12 },
    { name: { vi: "Nốt móc đơn", en: "Eighth notes" }, fromBar: 13, toBar: 20 },
    { name: { vi: "Nốt móc kép", en: "Sixteenths" }, fromBar: 21, toBar: 24 },
    { name: { vi: "Kết", en: "Ending" }, fromBar: 25, toBar: 29 },
  ],
  voices: [
    { hand: "right", velocity: 0.66, score: variations.join("") + "F#4+A4+D5:4 |" },
    { hand: "left", velocity: 0.44, score: ground.concat(" ").repeat(variations.length) + "D2+A2+D3:4 |" },
  ],
} satisfies Score;
