import { updateKeyLabels } from "~/features/piano/key-labels";
import type { KeyLayout } from "~/features/piano/key-map";
import { NOTE_PENDING } from "~/features/practice/note-matcher";
import type { Hand, PianoNote, PianoSong } from "~/features/songs/song-schema";
import type { LocalizedText } from "~/i18n/localized";

/** Notes struck together: one step on the sheet. */
export interface SheetStep {
  keys: string[];
  midis: number[];
  /** The syllable sung here, if any. */
  word?: string;
}

export interface SheetSection {
  name: LocalizedText | null;
  bars: { number: number; steps: SheetStep[] }[];
}

const CHORD_WINDOW = 0.03;

/** Where the computer keys start, and whether they move along with the song. */
interface KeyPosition {
  base: number;
  follow: boolean;
}

interface Group {
  time: number;
  notes: { note: PianoNote; key: string }[];
}

function groupNotes(song: PianoSong, hand: Hand, layout: KeyLayout, { base, follow }: KeyPosition): Group[] {
  const notes = song.notes.filter((note) => note.hand === hand);
  const labels: string[] = [];
  updateKeyLabels(layout, labels, notes, new Uint8Array(notes.length).fill(NOTE_PENDING), base, follow);
  const groups: Group[] = [];
  notes.forEach((note, index) => {
    const last = groups.at(-1);
    if (last && note.startTime - last.time < CHORD_WINDOW) last.notes.push({ note, key: labels[index] });
    else groups.push({ time: note.startTime, notes: [{ note, key: labels[index] }] });
  });
  return groups;
}

/** One entry per syllable; "-" holds the previous one. Skips headings such as [Chorus]. */
export function splitLyrics(lyrics: string): string[] {
  return lyrics
    .replace(/\[[^\]]*\]/g, " ")
    .split(/\s+/)
    .map((word) => (/^[-_]+$/.test(word) ? "-" : word.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "")))
    .filter(Boolean);
}

export interface LetterSheet {
  sections: SheetSection[];
  /** Steps of the melody that take a syllable. */
  singable: number;
  /** Syllables in the lyrics, holds included. */
  words: number;
}

/** Lays a song out as the computer keys to press, bar by bar, with its lyrics. */
export function createLetterSheet(song: PianoSong, hand: Hand, layout: KeyLayout, position: KeyPosition, lyrics = ""): LetterSheet {
  const words = splitLyrics(lyrics);
  const [beats, unit] = song.timeSignature;
  const barLength = (60 / song.bpm) * (4 / unit) * beats;
  const sections: SheetSection[] = [];
  let singable = 0;
  let current = -2;

  for (const { time, notes } of groupNotes(song, hand, layout, position)) {
    const sectionIndex = song.sections.filter((section) => section.startTime <= time + 0.01).length - 1;
    if (sectionIndex !== current) {
      current = sectionIndex;
      sections.push({ name: song.sections[sectionIndex]?.name ?? null, bars: [] });
    }
    const { bars } = sections.at(-1)!;
    const number = Math.floor(time / barLength + 0.01) + 1;
    if (bars.at(-1)?.number !== number) bars.push({ number, steps: [] });

    const step: SheetStep = { keys: notes.map(({ key }) => key), midis: notes.map(({ note }) => note.midi) };
    if (hand === "right" && notes.some(({ note }) => !note.wordless)) {
      const word = words[singable++];
      if (word && word !== "-") step.word = word;
    }
    bars.at(-1)!.steps.push(step);
  }
  return { sections, singable, words: words.length };
}
