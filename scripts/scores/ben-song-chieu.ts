import { pattern, type Score } from "../score.ts";

const opening =
  "D4:.5 E4 G4:1 A4:.5 G4 E4:1 | G4:1 A4:.5 B4 A4:2 | B4:.5 D5 B4:1 A4:.5 G4 A4:1 | E4:.5 G4 E4 D4 D4:2 |";
const answer =
  "D5:1.5 E5:.5 D5 B4 A4:1 | B4:.5 A4 G4:1 A4:2 | E4:.5 G4 A4:1 B4:.5 A4 G4 E4 | G4:4 |";
const rise =
  "E5:1 D5:.5 E5 G5:1 E5 | D5:.5 E5 D5 B4 D5:2 | B4:.5 A4 B4 D5 E5:1 D5 | B4:.5 A4 G4 E4 A4:2 |";
const shapes = {
  G: "G2:1 D3 G3 D3",
  D: "D2:1 A2 D3 A2",
  Em: "E2:1 B2 E3 B2",
  End: "G2+D3+G3:4",
};

export default {
  slug: "ben-song-chieu",
  title: "Bến Sông Chiều",
  artist: { vi: "Sáng tác của Pi-Ano", en: "Pi-Ano Original" },
  description: {
    vi: "Giai điệu tự sáng tác trên thang âm ngũ cung thường gặp trong dân ca Việt Nam. Thong thả như chuyến đò sang sông.",
    en: "“Riverbank at Dusk”, an original melody on the five-note scale heard in Vietnamese folk songs. Unhurried, like a ferry crossing.",
  },
  category: "vietnamese",
  difficulty: "beginner",
  bpm: 76,
  timeSignature: [4, 4],
  featured: true,
  popular: true,
  colors: ["#331a14", "#ffc9a1", "#5fb3ae"],
  sections: [
    { name: { vi: "Lời một", en: "First verse" }, fromBar: 1, toBar: 8 },
    { name: { vi: "Điệp khúc", en: "Refrain" }, fromBar: 9, toBar: 16 },
    { name: { vi: "Lời cuối", en: "Last verse" }, fromBar: 17, toBar: 24 },
  ],
  voices: [
    { hand: "right", velocity: 0.66, score: opening + answer + rise + answer + opening + answer },
    { hand: "left", velocity: 0.44, score: pattern("G D G D G D Em G  Em G Em D G D Em G  G D G D G D Em End", shapes) },
  ],
} satisfies Score;
