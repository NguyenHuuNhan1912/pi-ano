import { instrumental, pattern, type Score } from "../score.ts";

// Melody transcribed from a lead sheet. The song is under copyright: get
// permission before publishing the app with it, or delete this file,
// app/data/songs/song-gio.json and public/covers/song-gio.webp, then rebuild.
const intro = `${instrumental(`
  r:2 r:.5 D4 F4 G4 | A4 A4 A4 A4 A4 A4:.25 C5 D5:.5 A4 |
  G4:1 r:2 r:.5 C5:.125 D5 C5:.25 | G4:.5 G4 G4 G4 G4 D5:.25 C5 A4:.5 G4 |
  F4 F4 r D4 F4 G4 A4 C5 | A4 A4 A4 A4 A4 A4:.25 C5 D5:.5 A4 |
  G4:1 r r:.5 D4 F4 A4 | G4 G4 G4 G4 G4 D5:.25 C5 A4:.5 G4 |
  F4 F4 r D4 F4 G4 A4`)} C5+D4 |
`;
const verse = `
  D4:.5 G4 A4 C5 A4:1.5 C4:.25 _D4 | C4:.5 G4 G4 A4 G4:1 C4:.5 D4 |
  G4:.75 A4:.25 C4:.5 D4 G4 A4:.25 _C5 A4 G4 D4:.5 | F4 _D4 ~:1 r r:.5 D4 |
  D4 G4 A4 C5 A4:1.5 C4:.25 _D4 | C4:.5 G4 G4 A4 G4:1 C4:.5 D4 |
  G4:.75 A4:.25 C4:.5 D4 G4 A4:.25 _C5 A4 G4 D4:.5 | F4 _D4 ~:1 r:.5 A4 A4 G4 |
`;
const build = `
  A4:.5 C5 A4:1 A4:.5 C5 D5 A4 | G4:2 r:.5 A4 A4 G4 |
  A4 C5 A4:1 A4:.5 C5 D5 G4 | F4:2 F4:.5 G4 A4 C5 |
  D4:1 D4:.5 D4 D4 D4 ~ D4 | C4:1 G4:.5 G4 r A4 C5:1 |
  A4:4 | C4:.5 D4 F4 G4 A4 A4 A4 G4 |
  A4 C5 A4:1 A4:.5 C5 D5 A4 | G4:2 r:.5 A4 A4 G4 |
  A4 C5 A4:1 A4:.5 C5 D5 A4 | F4:2 F4:.5 G4 A4 C5 |
  D4:1 D4:.5 D4 D4 D4 ~ D4 | C4:1 G4:.5 G4 ~ A4 D4:1 |
  F4:4 |
`;
const chorus = `
  r:.5 A4 D5 E5 F5 E5 F5 E5 | A4:1 F5:.5 E5 A4:1 D5:.5 E5 |
  ~:2 r:.5 A4 C5 C5 | D5 C5 D5 C5 F4:1 G4:.5 A4 |
  ~:2 r:.5 A4 D5 E5 | F5 E5 F5 E5 A4:1 D5:.5 E5 |
  ~:2 r:.5 A4 C5 D5 | ~ D5 D5 G5 E5 _D5 C5:1 |
`;
const interlude = `
  D5:2 r:.5 F5 D5:1 | C5:.5 D5 ~ F5 D5:1 C5 |
  A4:4 | ~:2 r:.5 F5 D5:1 |
  C5:.5 D5 ~ F5 D5:1 C5 | A4:4 |
  r |
`;
const secondVerse = `
  r:2 r:.5 A4 A4 A4 | C5 D5:1 A4:.5 A4 A4 A4 A4:.25 A4 |
  C5:.5 D5:1 A4:.5 A4 A4 A4 A4:.25 A4 | C5:.5 D5 C5 D5 C5 D5 D5 D5:.25 C5 |
  A4:2 r:.5 A4 A4 A4 | C5 D5:1 A4:.5 A4 A4 A4 A4 |
  C5 D5:1 A4:.5 A4 A4 A4 A4 | C5 D5 C5 D5 C5 D5 D5 D5 |
  E5:4 |
`;
const bridge = `
  D5:2 r:.5 D5 D5 D5 | F5 E5:1 D5 F5:.5 A4 _G4 |
  A4:2 r:.5 D5 D5 D5 | F5 E5:1 D5 F5:.5 A4 _G4 |
  A4:2 r:.5 D5 D5 D5 | F5 E5:1 D5 F5:.5 A4 _G4 |
  A4:2 r:.5 A4 A4 C5 | D5:1.5 C5:.5 F5 F5 F5 G5 |
  A5:4 |
`;
const outro = `
  D5:2 r:1 D5:.25 D5 D5 D5 | F5:.5 D5:.25 D5 F5 D5 D5 D5 F5:.5 E5 D5 C5 |
  A4:2 r:1 D5:.25 D5 D5 D5 | F5:.5 D5:.25 D5 D5 D5 D5 D5 F5:.5 E5 D5 C5 |
  A4:2 r:1 D5:.25 D5 D5 D5 | F5:.5 D5:.25 D5 D5 D5 D5 D5 F5:.5 E5 D5 C5 |
  A4:2 r:1 D5:.25 D5 D5 D5 | F5:.5 D5:.25 D5 D5 D5 D5 D5 F5:.5 E5 A4 C5 |
  D5:4 |
`;

// The sheet has no left hand; this plain root-and-fifth part was written for the app.
const shapes = {
  Dm: "D3:2 A3",
  C: "C3:2 G3",
  F: "F3:2 C3",
  Bb: "Bb2:2 F3",
  Am: "A2:2 E3",
  Gm: "G2:2 D3",
  End: "D3:4",
};
const chorusChords = "Dm Am C F F Dm C Gm";
const chords = `
  Dm Dm C C Dm Dm C C Dm
  Dm C C Dm Dm C C Dm
  F C F Dm Bb C Am F F C F Dm Bb C F
  ${chorusChords}
  Dm Bb F Dm Bb F Dm
  Dm Dm Dm Gm F Dm Dm Gm Am
  ${chorusChords}
  Dm Bb F Bb F Bb F Bb F
  ${chorusChords}
  Dm Bb F Bb F Bb F Am End
`;

export default {
  slug: "song-gio",
  title: "Sóng Gió",
  artist: "Jack, K-ICM",
  description: {
    vi: "Giai điệu chép từ bản phổ, kèm phần đệm tay trái đơn giản do Pi-Ano soạn.",
    en: "The melody follows the lead sheet, with a simple left hand arranged for Pi-Ano.",
  },
  category: "pop",
  difficulty: "intermediate",
  bpm: 90,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#13282b", "#a6dcd9", "#4f8f96"],
  sections: [
    { name: { vi: "Dạo đầu", en: "Intro" }, fromBar: 1, toBar: 9 },
    { name: { vi: "Lời một", en: "First verse" }, fromBar: 10, toBar: 17 },
    { name: { vi: "Dẫn vào điệp khúc", en: "Pre-chorus" }, fromBar: 18, toBar: 32 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 33, toBar: 40 },
    { name: { vi: "Giang tấu", en: "Interlude" }, fromBar: 41, toBar: 47 },
    { name: { vi: "Lời hai", en: "Second verse" }, fromBar: 48, toBar: 56 },
    { name: { vi: "Điệp khúc 2", en: "Chorus 2" }, fromBar: 57, toBar: 64 },
    { name: { vi: "Chuyển đoạn", en: "Bridge" }, fromBar: 65, toBar: 73 },
    { name: { vi: "Điệp khúc 3", en: "Chorus 3" }, fromBar: 74, toBar: 81 },
    { name: { vi: "Đoạn kết", en: "Outro" }, fromBar: 82, toBar: 90 },
  ],
  voices: [
    { hand: "right", velocity: 0.72, score: intro + verse + build + chorus + interlude + secondVerse + chorus + bridge + chorus + outro },
    { hand: "left", velocity: 0.44, score: pattern(chords, shapes) },
  ],
} satisfies Score;
