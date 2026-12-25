import { instrumental, type Score } from "../score.ts";

// The tune follows the timed letter notes at
// https://pianoletternotes.blogspot.com/2017/10/we-dont-talk-anymore-by-charlie-puth-ft.html
// Two bars missing there (first chorus, bridge) are filled in from their repeats,
// and half a bar too many after the intro is taken out, so that every part lasts
// eight bars. The left hand is arranged for this app from the four chords of the
// recording: A, B, C sharp minor, A to E.

const repeat = (text: string, times: number) => Array(times).fill(text).join(" ");

/** Every phrase starts half a bar early, so each part ends with the pickup of the next one. */
const title = (first: string, last: string) => `${first}:.25 G#4:.5 G#4 F#4:.25 E4 ${last}`;
const toVerse = "A4:.5 G#4 F#4 E4 |";
const toChorus = "r:.5 B3 C#4 D#4 |";
const toBridge = toVerse;

/** The title line, four times over eight bars. */
const hook = (first: string, climb: string, tops: [string, string], next: string) => {
  const half = (answer: string, top: string, end: string) => `
    ~:1 r ${title(first, "D#4")} | ${answer} ${title(first, "C#4")} |
    ${climb} E4:1 ${top} | G#4:.5 F#4:1.5 ${end}
  `;
  return half("~:1 r", tops[0], `${title(first, "C#4")} |`) + half("~:.5 F#4:1 G#4:.5", tops[1], next);
};
const LOW_TOP = "B4:.5 A4:.25 G#4";
const HIGH_TOP = "C#5:.5 B4:.25 G#4";
const STEADY = "~:.5 C#4:1 D#4:.5";
const PUSHED = "~:.5 C#4:.75 D#4";

const chorus = (opening: string, peak: string, end: string, first: string) => {
  const middle = `
    F#4:1.25 B3:.25 B3 F#4 ~ F#4 E4 D#4:.5 D#4:.25 C#4:.5 |
  `;
  const fall = "B3:.25 A4 ~ G#4:.5 E4 C#4 B3:.25 |";
  const answer = "~:.25 D#4:.5 C#4 B3:.25 B3:.5 |";
  return `
    ${opening} ${answer} ${middle} G#4:1.5 ${fall} ~:1 r ${toChorus}
    F#4:.5 E4:.75 C#4:.25 D#4 E4 ${answer} ${middle} ${peak}:1.5 ${fall} ${end} ${title(first, "C#4")} |
  `;
};

const verseOne = `
  F#4:.5 F#4:.25 F#4:.5 E4:.25 G#4:.5 F#4 E4:.25 C#4:1.25 |
  F#4:.5 F#4:.25 F#4:.5 G#4:.25 F#4:.5 G#4 F#4:1.25 C#4:.25 |
  G#4:.5 F#4:.25 F#4:.5 G#4 F#4:.25 ~ E4:.5 C#4:.25 E4 F#4:.75 |
  ~:.5 r:1.25 F#4:.25 A4:.5 G#4 F#4 E4 |
  F#4:.5 F#4:.25 F#4:.5 F#4:.25 G#4:.5 E4 C#4:1.5 |
  F#4:.75 F#4:.5 B4 G#4:.25 ~ F#4:1.75 |
  F#4:.5 F#4:.25 F#4:.5 G#4:.75 F#4:.5 E4 C#4:.25 E4 F#4:.5 |
  ~:1 r ${toChorus}
`;

const verseTwo = `
  F#4:.5 F#4:.25 F#4:.5 F#4:.25 G#4:.5 E4 C#4:.75 B3:.25 B3 B3 |
  F#4:.5 F#4:.25 F#4:.5 F#4:.25 E4:.5 G#4 F#4:1.5 |
  F#4:.5 F#4 F#4:.25 G#4:.5 F#4:.25 ~ E4:.75 C#4:.25 E4 F#4:.5 |
  F#4:1 r A4:.5 G#4 F#4 E4 |
  C#5:.5 C#5:.25 B4:.5 B4:.25 B4:.5 A4 A4:.25 G#4:.75 G#4:.5 |
  F#4:.5 E4:.25 F#4:.75 B4:.5 G#4 F#4:1.25 B3:.25 |
  F#4:.5 F#4 F#4:.25 G#4:.5 F#4:.25 ~ E4:.75 C#4:.25 E4 F#4:.5 |
  ~:1 r ${toChorus}
`;

const bridge = (next: string) => `
  C#4:1 B3 ${toBridge} C#4:1 B3 ${toBridge} C#4:1 B3:.5 E4 C#4:1 B3 | ~:1 r ${next}
`;

const right = [
  instrumental(`r:2 ${title("G#4", "C#4")} |`),
  hook("G#4", STEADY, [LOW_TOP, LOW_TOP], toVerse),
  verseOne,
  chorus("E4:1 C#4:.25 C#4 D#4 E4", "G#4", "~:.5 C#4:.25 B3:1.25", "G#4"),
  hook("G#4", PUSHED, [LOW_TOP, LOW_TOP], toVerse),
  verseTwo,
  chorus("E4:1.25 C#4:.25 D#4 E4", "A4", "~:1 r", "F#4"),
  hook("F#4", PUSHED, [LOW_TOP, HIGH_TOP], toBridge),
  bridge(toBridge),
  bridge(toChorus),
  chorus("E4:1.25 C#4:.25 D#4 E4", "G#4", "~:.5 A4:.25 G#4:1.25", "F#4"),
  hook("F#4", PUSHED, [HIGH_TOP, HIGH_TOP], `${title("F#4", "C#4")} |`),
  "~:4 |",
];

/** The four chords, one bar each, played in three ways. */
const HELD = "A2+C#3+E3:4 | B2+D#3+F#3 | C#3+E3+G#3 | A2+C#3+E3:2 G#2+B2+E3 |";
const HALVES = "A2+C#3+E3:2 A2+C#3+E3 | B2+D#3+F#3 B2+D#3+F#3 | C#3+E3+G#3 C#3+E3+G#3 | A2+C#3+E3 G#2+B2+E3 |";
const GROOVE = `
  A2:1.5 C#3+E3:.5 ~:1 A2 | B2:1.5 D#3+F#3:.5 ~:1 B2:.5 A2 |
  C#3:1.5 E3+G#3:.5 ~:1 C#3 | A2:1.5 C#3+E3:.5 ~:1 G#2:.5 E2 |
`;

const left = [
  "r:4 |",
  repeat(HALVES, 4), // intro, first verse
  repeat(GROOVE, 4), // chorus
  repeat(HALVES, 2), // second verse
  repeat(GROOVE, 4), // chorus
  repeat(HELD, 2), // bridge
  repeat(GROOVE, 4), // last chorus
  "A2+E3:4 |",
];

export default {
  slug: "we-dont-talk-anymore",
  title: "We Don't Talk Anymore",
  artist: "Charlie Puth, Selena Gomez",
  description: {
    vi: "Bốn hợp âm lặp lại suốt bài nên tay trái rất dễ nhớ. Tay phải nhiều nốt đảo phách, hãy tập chậm câu điệp khúc trước.",
    en: "Four chords repeat all the way through, so the left hand is easy to remember. The right hand is full of off-beat notes: practise the chorus slowly first.",
  },
  category: "pop",
  difficulty: "intermediate",
  bpm: 100,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#14202b", "#ffc48a", "#3f7f8f"],
  sections: [
    { name: { vi: "Dạo đầu", en: "Intro" }, fromBar: 1, toBar: 9 },
    { name: { vi: "Lời một", en: "First verse" }, fromBar: 10, toBar: 17 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 18, toBar: 33 },
    { name: { vi: "Lời hai", en: "Second verse" }, fromBar: 34, toBar: 41 },
    { name: { vi: "Điệp khúc 2", en: "Chorus 2" }, fromBar: 42, toBar: 57 },
    { name: { vi: "Đoạn chuyển", en: "Bridge" }, fromBar: 58, toBar: 65 },
    { name: { vi: "Điệp khúc cuối", en: "Last chorus" }, fromBar: 66, toBar: 82 },
  ],
  voices: [
    { hand: "right", velocity: 0.74, score: right.join("") },
    { hand: "left", velocity: 0.46, score: left.join("") },
  ],
} satisfies Score;
