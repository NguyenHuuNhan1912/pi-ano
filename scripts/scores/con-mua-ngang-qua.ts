import type { Score } from "../score.ts";

// Transcribed from the two-hand piano sheet by ThePiano (thepiano.vn, 2014),
// 8 pages. The sheet changes tempo between 85, 115 and 105; this version keeps the
// 118 of the recording throughout. The small grace notes are left out.

const intro = {
  right: `
    _G#5:1 _B5 _C#6 _D#6:0.5 _G#5 |
    ~:0.5 _G#5 _B5:1 _C#6 _D#6 |
    _F#5:1 _B5 _C#6 _D#6:0.5 _F#5 |
    ~:0.5 _F#5 _A#5:1 _B5 _C#6 |
  `,
  left: `
    G#4+B4+D#5:4 |
    E4+G#4+B4:4 |
    B3+D#4+F#4:4 |
    F#3+A#3+C#4:4 |
  `,
};

const firstVerse = {
  right: `
    ~:2 ~:0.5 D#5+B5 D#5+B5 D#5+B5 |
    D#5+B5:2 ~:0.5 E5+B5:0.25 E5+B5 E5+B5:0.5 E5+B5 |
    C#6:1.5 B5:0.5 ~ F#5+B5 F#5+B5 C#6 |
    F#5+C#6:3 G#5:0.5 A#5 |
    D#5+B5:1 D#5+B5:0.5 D#5+B5:0.25 D#5+B5 ~:0.5 D#5+B5 A#5 E5+B5 |
    ~:3 ~:0.5 F#5:0.25 F#5 |
    B5:1 F#5+B5:0.5 F#5+B5 ~ C#6 B5 F#5+A#5 |
    ~:0.5 F#5+A#5 F#5+A#5 F#5+A#5:0.25 F#5+A#5 ~:0.5 G#5 G#5 A#5 |
    D#5+B5:1 D#5+B5:0.5 D#5+B5:0.25 D#5+B5 ~:0.5 D#5+B5 A#5 E5+B5 |
    ~:3 ~:0.5 F#5:0.25 F#5 |
    F#5+B5:1 F#5+B5 D#6:0.5 C#6 B5 F#5+C#6 |
    ~:0.5 F#5+C#6 F#5+C#6 B5 C#6 D#5 D#5 C#5 |
    D#5:1 D#5:0.75 C#5:0.25 D#5:0.5 F#5 D#5 C#5 |
    C#5:0.5 B4 B4 E4+B4 ~ G#4 B4 B4+F#5 |
    B4+F#5:1 B4+F#5:0.75 B4+D#5:0.25 B4+D#5:0.5 C#5 D#5 F#5 |
    D#5:0.75 C#5:0.25 C#5:0.5 B4 C#5:1 D#5:0.5 C#5 |
    D#5:0.75 D#4+B4 D#4+B4:0.5 ~ G#4 D#5 C#5 |
    D#5:0.5 F#5 D#5 C#5 C#5 B4 B4 B4+F#5 |
    B4+F#5:2 ~:0.5 D#5 F#5 D#5 |
    G#5:1.5 A#4+F#5:0.5 ~:1 D#5:0.5 F#5 |
  `,
  left: `
    G#3:0.5 D#4 G#4 B4 ~:1 D#4 |
    E3:0.5 B3 E4 G#4 ~:1 B4 |
    B3:0.5 F#4 B4:2 F#4:1 |
    F#3:0.5 C#4 F#4 A#4 ~:1 F#4 |
    G#3:0.5 D#4 G#4 B4 ~:1 D#4 |
    E3:0.5 B3 E4 G#4 ~ B4 E4:1 |
    B3:0.5 F#4 B4:2 F#4:1 |
    F#3:0.5 C#4 F#4 A#4 ~:1 C#5 |
    G#3:0.5 D#4 G#4 B4 ~:1 D#4 |
    E3:0.5 B3 E4 G#4 ~ B4 E4:1 |
    B3:0.5 F#4 B4 D#5 ~:1 F#4 |
    F#3:0.5 C#4 F#4 A#4 ~:1 C#4 |
    G#2:0.5 D#3 G#3 B3 ~ D#4 G#3:1 |
    E2:0.5 B2 E3 G#3 ~ B3 E3:1 |
    B2:0.5 F#3 B3 D#4 ~ F#4 B3:1 |
    F#2:0.5 C#3 F#3 A#3 ~ C#4 F#3:1 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#3+G#3 |
    E2:0.5 B2 E3 G#3 ~ B3 E3:1 |
    B2:0.5 F#3 B3 D#4 ~ F#4 B3:1 |
    F#2:0.5 C#3 F#3 A#3 ~ C#4 F#3:1 |
  `,
};

const prechorus = {
  right: `
    G#5:1 B4+F#5 B4+D#5 C#5 |
    D#5:0.5 C#5:0.25 D#5 ~:0.5 C#5 D#5:1 D#5:0.5 F#5 |
    G#5:1 B4+F#5 B4+D#5 C#5 |
    D#5:0.5 C#5:0.25 D#5 ~:0.5 F#5 D#5 C#5 D#5 C#5 |
    B4:1 D#4+B4:0.25 D#4+B4 D#4+B4:0.5 D#4+B4 C#5 D#5 C#5 |
    B4:1 E4+B4:0.25 E4+B4 E4+B4:0.5 E4+B4 C#5 D#5 F#5 |
    F#5:0.75 A#4 B4:0.5 ~ B4+F#5:1 B4+F#5:0.5 |
    B4+F#5:0.75 A#4 C#5:0.5 ~ B4:1 C#5+C#6:0.5 |
  `,
  left: `
    G#2:0.5 D#3 G#3 B3 D#4:1 G#3 |
    E2:0.5 B2 E3 G#3 ~ B3 E3:1 |
    B2:0.5 F#3 B3 D#4 ~:1 B3 |
    F#2:0.5 C#3 F#3 A#3 ~ C#4 F#3:1 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#3+G#3 |
    E2:0.5 B2 E3 G#3 B3:1 E3 |
    B2:0.5 F#3 B3 D#4 ~ F#4 B3:1 |
    F#2:0.5 C#3 F#3 A#3 ~:1 F#3+C#4 |
  `,
};

const chorus = {
  right: `
    D#5+D#6:1 D#5:0.5 C#5:0.25 D#5 ~:0.5 D#5:1 C#5+C#6:0.5 |
    D#5+D#6:1 D#5:0.5 C#5:0.25 D#5 ~:0.5 D#5:1 C#5+C#6:0.5 |
    D#5+D#6:1 D#5:0.5 C#5:0.25 D#5 ~ D#5:0.5 D#5:0.25 C#5:0.5 B4 |
    F#4+C#5:0.5 F#4+C#5 F#4+C#5 F#4+C#5:0.25 F#4+C#5 ~ F#4+C#5:0.75 ~:0.5 C#5+C#6 |
    D#5+D#6:1 D#5:0.5 C#5:0.25 D#5 ~:0.5 D#5:1 C#5+C#6:0.5 |
    D#5+D#6:1 D#5:0.5 C#5:0.25 D#5 ~:0.5 D#5:1 C#5+C#6:0.5 |
    D#5+D#6:1 D#5:0.5 C#5:0.25 D#5 ~ D#5:0.5 D#5:0.25 C#5:0.5 B4 |
    F#4+C#5:0.5 F#4+C#5 F#4+C#5 F#4+C#5:0.25 F#4+C#5 ~ F#4+C#5:0.5 F#4+C#5:0.25 F#4+B4:0.5 A#4 |
    A#4:1.5 B3+D#4+G#4:0.5 ~:2 |
  `,
  left: `
    G#2:0.5 D#3 G#3 B3 ~ D#4 G#3:1 |
    E2:0.5 B2 E3 G#3 ~ B3 E3:1 |
    B2:0.5 F#3 B3 D#4 ~ F#4 B3:1 |
    F#2:0.5 C#3 F#3 A#3 ~ C#4 F#3:1 |
    G#2:0.5 D#3 G#3 B3 ~ D#4 G#3:1 |
    E2:0.5 B2 E3 G#3 ~ B3 E3:1 |
    B2:0.5 F#3 B3 D#4 ~:0.25 F#4:0.5 ~:0.25 B3:1 |
    F#2:0.5 C#3 F#3 A#3 ~:0.25 C#4:0.5 ~:0.25 F#3:1 |
    G#2:0.5 D#3 G#3:3 |
  `,
};

const interlude = {
  right: `
    D#4+G#4:1 G#4+B4 G#4+C#5 D#5:0.5 G#4 |
    ~:0.5 G#4 B4:1 C#5 D#5 |
    F#4:1 B4 C#5 D#5:0.5 F#4 |
    ~:0.5 F#4 A#4:1 B4 C#5 |
  `,
  left: `
    G#2:0.5 D#3 G#3 D#3 B3 D#3 G#3 D#3 |
    E2:0.5 B2 E3 B2 G#3 E3 B3 G#3 |
    B2:0.5 F#3 B3 F#3 D#4 F#3 B3 F#3 |
    F#2:0.5 C#3 F#3 C#3 A#3 C#3 F#3 C#3 |
  `,
};

const secondVerse = {
  right: `
    ~:0.5 G#4 G#4 G#4 G#4 G#4:0.25 G#4 G#4:0.5 G#4 |
    ~:0.5 G#4 G#4 G#4 G#4 G#4:0.25 G#4 F#4:0.5 F#4 |
    ~:0.5 F#4 F#4 F#4 F#4 F#4:0.25 F#4 F#4:0.5 F#4 |
    A#4:0.5 A#4 A#4 A#4:0.25 A#4 A#4:0.5 A#4 A#4 B4 |
    ~:0.5 G#4 G#4 G#4 G#4 G#4:0.25 G#4 G#4:1 |
    ~:0.5 G#4:0.25 G#4 G#4:0.5 G#4 G#4 G#4:0.25 G#4 B4:1 |
    ~:0.5 B4:0.25 B4 F#4:0.5 F#4 B4 B4:0.25 B4 F#4:0.5 F#4 |
    F#4+C#5:0.5 F#4+C#5:0.25 F#4+C#5 F#4+C#5:0.5 F#4+C#5 F#4+C#5 F#4+A#4 F#4+A#4 F#4+A#4 |
    D#4+B4:1 D#4+B4:0.5 D#4+B4 ~ D#4+B4 D#4+B4 F#4 |
    E4+B4:1 E4+B4:0.5 E4+B4 ~ E4+B4 E4+B4 C#5 |
    F#4+B4:1 F#4+B4:0.5 F#4+B4 ~ F#4+B4 F#4+B4 F#4+B4 |
    F#4+C#5:0.5 F#4+C#5:0.25 F#4+C#5 ~:0.5 F#4+D#5 ~ F#4+D#5 F#4+D#5:0.25 F#4+D#5 F#4+C#5:0.5 |
    D#5:1 G#4:0.25 G#4 G#4 G#4 ~:0.5 D#5 D#5:0.25 D#5 C#5:0.5 |
    D#5:1 F#4:0.25 F#4 F#4:0.5 F#4 F#4+D#5 F#4+D#5:0.25 F#4+D#5 F#4+C#5:0.5 |
    D#5:1 B4+D#5:0.75 B4+D#5:0.25 ~:0.5 B4+D#5:1 B4+D#5:0.5 |
    A#4+F#5:0.75 A#4+F#5:0.25 A#4+F#5:0.5 A#4+F#5 ~:1 D#5:0.5 F#5 |
  `,
  left: `
    G#2:0.5 D#3 G#3 D#3 B3 D#3 G#3 D#3 |
    E2:0.5 B2 E3 B2 G#3 E3 B3 G#3 |
    B2:0.5 F#3 B3 F#3 D#4 F#3 B3 F#3 |
    F#2:0.5 C#3 F#3 C#3 A#3 C#3 F#3 C#3 |
    G#2:0.5 D#3 G#3 D#3 B3 D#3 G#3 D#3 |
    E2:0.5 B2 E3 B2 G#3 E3 B3 G#3 |
    B2:0.5 F#3 B3 F#3 D#4 F#3 B3 F#3 |
    F#2:0.5 C#3 F#3 C#3 A#3 C#3 F#3 C#3 |
    G#2:1 G#3:0.5 G#2 ~:1 G#3:0.5 G#2 |
    E2+E3:1 B2:0.5 E3 ~:1 E2+E3 |
    B2+B3:1 F#3:0.5 B3 ~:1 B2+B3 |
    F#2+F#3:1 C#3:0.5 F#3 ~:1 F#2+F#3 |
    G#2+G#3:0.5 D#3 G#3:1.5 G#2:0.5 G#3:1 |
    E2+E3:0.5 B2 E3:2 E2+E3:1 |
    B2+B3:0.5 F#3 B3 D#4 ~ F#4 B3:1 |
    F#2+F#3:0.5 C#3 F#3 A#3 ~ C#3 F#2+F#3:1 |
  `,
};

const prechorusAgain = {
  right: `
    G#5:1 B4+F#5 B4+D#5 C#5 |
    D#5:0.5 C#5:0.25 D#5 ~:0.5 C#5 D#5:1 D#5:0.5 F#5 |
    G#5:1 B4+F#5 B4+D#5 C#5 |
    D#5:0.5 C#5:0.25 D#5 ~:0.5 F#5 D#5 C#5 D#5 C#5 |
    B4:1 D#4+B4:0.25 D#4+B4 D#4+B4:0.5 D#4+B4 C#5 D#5 C#5 |
    B4:1 E4+B4:0.25 E4+B4 E4+B4:0.5 E4+B4 C#5 D#5 F#5 |
    F#5:0.75 A#4 B4:0.5 ~ B4+F#5:1 B4+F#5:0.5 |
    B4+F#5:0.75 A#4 C#5:0.5 ~ B4:1 C#6:0.5 |
  `,
  left: `
    G#2:0.5 D#3 G#3 B3 ~ D#4 G#3:1 |
    E2:0.5 B2 E3 G#3 ~ B3 E3:1 |
    B2:0.5 F#3 B3 D#4 ~ F#4 B3:1 |
    F#2:0.5 C#3 F#3 A#3 ~ C#4 F#3:1 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#3+G#3 |
    E2:0.5 B2 E3 G#3 B3:1 G#3:0.5 E3 |
    B2:0.5 F#3 B3 D#4 ~:1 B3+D#4+F#4 |
    F#2:0.5 C#3 F#3 A#3 ~:1 C#4 |
  `,
};

const chorusTwo = {
  right: `
    D#6:1 D#5:0.5 C#5:0.25 D#5 ~ D#5:0.5 D#5:0.25 D#5:0.5 C#6 |
    D#6:1 D#5:0.5 C#5:0.25 D#5 ~ D#5:0.5 D#5:0.25 D#5:0.5 C#6 |
    D#6:1 D#5:0.5 C#5:0.25 D#5 ~ D#5:0.5 D#5:0.25 C#5:0.5 B4 |
    F#4+C#5:0.5 F#4+C#5 F#4+C#5 F#4+C#5:0.25 F#4+C#5 ~ F#4+C#5:0.75 ~:0.5 C#6 |
    D#6:1 D#5:0.5 C#5:0.25 D#5 ~ D#5:0.5 D#5:0.25 D#5:0.5 C#6 |
    D#6:1 D#5:0.5 C#5:0.25 D#5 ~ D#5:0.5 D#5:0.25 D#5:0.5 C#6 |
    D#6:1 D#5:0.5 C#5:0.25 D#5 ~ D#5:0.5 D#5:0.25 C#5:0.5 B4 |
    F#4+C#5:0.5 F#4+C#5 F#4+C#5 F#4+C#5:0.25 F#4+C#5 ~ F#4+C#5:0.5 F#4+C#5:0.25 F#4+B4:0.5 A#4 |
    A#4:1.5 B3+D#4+G#4:0.5 ~:1 G#5:0.5 A#5 |
  `,
  left: `
    G#2:0.5 D#3 G#3 B3 ~:0.25 D#4:0.5 ~:0.25 G#3:1 |
    E2:0.5 B2 E3 G#3 ~:0.25 B3:0.5 ~:0.25 E3:1 |
    B2:0.5 F#3 B3 D#4 ~:0.25 F#4:0.5 ~:0.25 B3:1 |
    F#2:0.5 C#3 F#3 A#3 ~ C#4 F#3:1 |
    G#2:0.5 D#3 G#3 B3 ~:0.25 D#4:0.5 ~:0.25 G#3:1 |
    E2:0.5 B2 E3 G#3 ~:0.25 B3:0.5 ~:0.25 E3:1 |
    B2:0.5 F#3 B3 D#4 ~:0.25 F#4:0.5 ~:0.25 B3:1 |
    F#2:0.5 C#3 F#3 A#3 ~:0.25 C#4:0.5 ~:0.25 F#3:1 |
    G#2:0.5 D#3 G#3:3 |
  `,
};

const bridge = {
  right: `
    E5+B5:1 E5+B5:0.5 E5+B5 ~ C#6:1 F#5+B5:0.5 |
    ~:3 ~:0.5 B5 |
    A#5:1 B5:0.5 A#5 ~ B5 A#5 A#5 |
    G#5:3 G#5:0.5 B5 |
    D#6:1 C#6:0.5 B5 ~:1.5 B5:0.5 |
    D#6:1 C#6:0.5 B5 ~ C#6:1 F#5+C#6:0.5 |
    ~:2 ~:0.5 B4 A#4 F#4 |
    G#4:1 A#4:0.5 D#4+B4 ~ D#4+B4 C#5 B4 |
    ~:0.5 A#4:1 B4:0.5 ~:1.5 F#4:0.5 |
    F#4:1 D#4+B4:0.5 D#4+B4 ~ F#4+B4 D#5 C#5 |
    ~:0.5 F#4+A#4:1 F#4+A#4:0.5 ~ B4 B4:0.25 B4 C#5:0.5 |
    D#5:0.75 G#4:0.25 G#4:0.5 G#4 ~ B4 B4:0.25 B4 F#5:0.5 |
    B4+D#5:0.75 G#4:0.25 G#4:0.5 G#4+B4 ~ B4 C#5 B4 |
    F#5:0.75 B4+F#5 B4+F#5:0.5 ~ B4+F#5:1 D#5:0.5 |
    F#5:0.5 F#5 F#5 G#5:0.25 F#5 ~:0.5 F#4+B4 F#4+B4 A#4 |
    D#4+G#4:0.75 D#4+G#4:0.25 D#4+G#4:0.5 D#4+G#4 ~ D#4+B4 D#4+B4 A#4 |
    E4+G#4:0.75 E4+G#4:0.25 E4+G#4:0.5 E4+G#4 ~ E4+B4 E4+B4 A#4 |
    D#4+F#4:0.75 D#4+F#4:0.25 D#4+F#4:0.5 D#4+F#4 ~ B4+F#5 B4+F#5 G#5 |
    A#4+F#5:0.75 A#4+F#5:0.25 A#4+F#5:0.5 A#4+F#5 ~ F#4+B4 F#4+B4 A#4 |
    D#4+G#4:0.75 D#4+G#4:0.25 D#4+G#4:0.5 D#4+G#4 ~ D#4+B4 D#4+B4 A#4 |
    E4+G#4:0.75 E4+G#4:0.25 E4+G#4:0.5 E4+G#4 ~ E4+B4 E4+B4 A#4 |
    D#4+F#4:0.75 D#4+F#4:0.25 D#4+F#4:0.5 D#4+F#4 ~ B4+F#5 B4+F#5 G#5 |
    A#4+F#5:0.75 A#4+F#5:0.25 A#4+F#5:0.5 A#4+F#5 ~:1.5 C#5+C#6:0.5 |
  `,
  left: `
    E3:0.5 B3 E4 G#4 ~:1 B4 |
    B2:0.5 F#3 B3 C#4 ~ D#4 B3:1 |
    F#3:0.5 C#4 F#4 A#4 ~:1 C#5 |
    G#3:0.5 D#4 G#4 B4 ~:1 G#4 |
    E3:0.5 B3 E4 G#4 ~ B4 E4:1 |
    B2:0.5 F#3 B3 D#4 ~:1 B3 |
    F#3:0.5 C#4 F#4 A#4 ~:2 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#3+G#3 |
    E2:0.5 B2 E3 G#3 ~ B3 E3:1 |
    B2:0.5 F#3 B3:2 F#3:1 |
    F#2:0.5 C#3 F#3 A#3 ~:1 F#3+C#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#3+G#3 |
    E2:0.5 B2 E3 G#3 ~:1 E3+B3 |
    B2:0.5 F#3 B3 D#4 ~:1 B3+F#4 |
    F#2:0.5 C#3 F#3 A#3 ~ C#4 F#3:1 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#3+G#3 |
    E2:0.5 B2 E3 G#3 ~:1 E3+B3 |
    B2:0.5 F#3 B3:2 B2+F#3:1 |
    F#2:0.5 C#3 F#3 A#3 ~:1 F#3+C#4 |
    G#2:0.5 D#3 G#3 B3 ~:1 D#3+G#3 |
    E2:0.5 B2 E3 G#3 ~:1 E3+B3 |
    B2:0.5 F#3 B3:2 B2+F#3:1 |
    F#2:0.5 C#3 F#3 A#3 ~ C#4 F#3:1 |
  `,
};

const lastChorus = {
  right: `
    D#5+D#6:1 D#5:0.5 C#5:0.25 D#5 ~ D#5:0.5 D#5:0.25 D#5:0.5 C#5+C#6 |
    D#5+D#6:1 D#5:0.5 C#5:0.25 D#5 ~ D#5:0.5 D#5:0.25 D#5:0.5 C#5+C#6 |
    D#5+D#6:1 D#5:0.5 C#5:0.25 D#5 ~ D#5:0.5 D#5:0.25 C#5:0.5 B4 |
    F#4+C#5:0.5 F#4+C#5 F#4+C#5 F#4+C#5:0.25 F#4+C#5 ~ F#4+C#5:0.75 ~:0.5 C#5+C#6 |
    D#5+D#6:1 D#5:0.5 C#5:0.25 D#5 ~ D#5:0.5 D#5:0.25 D#5:0.5 C#5+C#6 |
    D#5+D#6:1 D#5:0.5 C#5:0.25 D#5 ~ D#5:0.5 D#5:0.25 D#5:0.5 C#5+C#6 |
    D#5+D#6:1 D#5:0.5 C#5:0.25 D#5 ~ D#5:0.5 D#5:0.25 C#5:0.5 B4 |
    F#4+C#5:0.5 F#4+C#5 F#4+C#5 F#4+C#5:0.25 F#4+C#5 ~ F#4+C#5:0.5 F#4+C#5:0.25 F#4+B4:0.5 A#4 |
    B3+D#4+G#4:4 |
  `,
  left: `
    G#2:0.5 D#3 G#3 B3 ~:0.25 D#4:0.5 ~:0.25 G#3:1 |
    E2:0.5 B2 E3 G#3 ~:0.25 B3:0.5 ~:0.25 E3:1 |
    B2:0.5 F#3 B3 D#4 ~:0.25 F#4:0.5 ~:0.25 B3:1 |
    F#2:0.5 C#3 F#3 A#3 ~ C#4 F#3:1 |
    G#2:0.5 D#3 G#3 B3 ~:0.25 D#4:0.5 ~:0.25 G#3:1 |
    E2:0.5 B2 E3 G#3 ~:0.25 B3:0.5 ~:0.25 E3:1 |
    B2:0.5 F#3 B3 D#4 ~:0.25 F#4:0.5 ~:0.25 B3:1 |
    F#2:0.5 C#3 F#3 A#3 ~:0.25 C#4:0.5 ~:0.25 F#3:1 |
    G#2+G#3:4 |
  `,
};

const parts = [intro, firstVerse, prechorus, chorus, interlude, secondVerse, prechorusAgain, chorusTwo, bridge, lastChorus];

export default {
  slug: "con-mua-ngang-qua",
  title: "Cơn Mưa Ngang Qua",
  artist: "Sơn Tùng M-TP",
  description: {
    vi: "Bản piano hai tay đầy đủ, dài và nhiều nốt đôi. Tay trái rải hợp âm đều đặn, hãy tập đoạn điệp khúc trước.",
    en: "A full two-hand version, long and with many double notes. The left hand rolls its chords steadily; start with the chorus.",
  },
  category: "pop",
  difficulty: "advanced",
  bpm: 118,
  timeSignature: [4, 4],
  popular: true,
  colors: ["#16202e", "#b9d3f0", "#5a7fa8"],
  sections: [
    { name: { vi: "Dạo đầu", en: "Intro" }, fromBar: 1, toBar: 4 },
    { name: { vi: "Lời một", en: "First verse" }, fromBar: 5, toBar: 24 },
    { name: { vi: "Dẫn vào điệp khúc", en: "Pre-chorus" }, fromBar: 25, toBar: 32 },
    { name: { vi: "Điệp khúc", en: "Chorus" }, fromBar: 33, toBar: 41 },
    { name: { vi: "Gian tấu", en: "Interlude" }, fromBar: 42, toBar: 45 },
    { name: { vi: "Lời hai", en: "Second verse" }, fromBar: 46, toBar: 61 },
    { name: { vi: "Dẫn vào điệp khúc", en: "Pre-chorus" }, fromBar: 62, toBar: 69 },
    { name: { vi: "Điệp khúc 2", en: "Chorus 2" }, fromBar: 70, toBar: 78 },
    { name: { vi: "Đoạn chuyển", en: "Bridge" }, fromBar: 79, toBar: 101 },
    { name: { vi: "Điệp khúc cuối", en: "Last chorus" }, fromBar: 102, toBar: 110 },
  ],
  voices: [
    { hand: "right", velocity: 0.74, score: parts.map((part) => part.right).join("") },
    { hand: "left", velocity: 0.46, score: parts.map((part) => part.left).join("") },
  ],
} satisfies Score;
