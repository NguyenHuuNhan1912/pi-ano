import { suggestFingering } from "~/features/songs/fingering";
import { renderCover, type CoverColors } from "~/features/songs/cover";
import type { Difficulty, Hand, PianoNote, PianoSong, SongSection } from "~/features/songs/song-schema";
import { pitchLabel } from "~/utils/pitch";
import { splitHands, type TrackRole } from "./hand-split";
import { ImportError, type MidiNote, type ParsedMidi } from "./midi-parser";

export const MY_SONGS = "my-songs";

/** What is kept in storage; everything else is worked out from it. */
export interface ImportedSong {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  timeSignature: [number, number];
  /** [midi, start ms, length ms, velocity 1-100, 0 = left / 1 = right] */
  notes: [number, number, number, number, 0 | 1][];
  /** Played in Free play rather than imported from a file. */
  recorded?: boolean;
}

export const MAX_NOTES = 12_000;
export const MAX_SECONDS = 20 * 60;
const MIN_LENGTH = 0.05;
const BARS_PER_SECTION = 8;

type HandNote = MidiNote & { hand: Hand };

const barLength = (bpm: number, [beats, unit]: readonly [number, number]) => (60 / bpm) * (4 / unit) * beats;

function assignHands(parsed: ParsedMidi, roles: readonly TrackRole[]): HandNote[] {
  return parsed.tracks.flatMap(({ notes }, index): HandNote[] => {
    const role = roles[index];
    if (role === "off") return [];
    const hands = role === "split" ? splitHands(notes) : null;
    return notes.map((note, i) => ({ ...note, hand: hands ? hands[i] : (role as Hand) }));
  });
}

/** One key cannot sound twice at once: merge doubles, cut notes at a re-strike. */
function resolveOverlaps(notes: HandNote[]): HandNote[] {
  const lastByKey = new Map<number, HandNote>();
  return notes
    .sort((a, b) => a.start - b.start || a.midi - b.midi)
    .flatMap((source) => {
      const note = { ...source, duration: Math.max(MIN_LENGTH, source.duration) };
      const previous = lastByKey.get(note.midi);
      if (previous && note.start - previous.start < MIN_LENGTH) {
        previous.duration = Math.max(previous.duration, note.duration);
        return [];
      }
      if (previous) previous.duration = Math.min(previous.duration, note.start - previous.start);
      lastByKey.set(note.midi, note);
      return [note];
    });
}

export function createImportedSong(parsed: ParsedMidi, roles: readonly TrackRole[], title: string, artist: string, recorded = false): ImportedSong {
  const notes = resolveOverlaps(assignHands(parsed, roles));
  if (!notes.length) throw new ImportError("noNotes");
  // Drop whole empty bars at the front, so the bar lines still fit.
  const bar = barLength(parsed.bpm, parsed.timeSignature);
  const offset = Math.floor(notes[0].start / bar + 1e-6) * bar;
  const last = notes[notes.length - 1];
  if (notes.length > MAX_NOTES || last.start - offset > MAX_SECONDS) throw new ImportError("tooLong");

  return {
    id: `my-${Date.now().toString(36)}`,
    title,
    artist,
    bpm: Math.round(parsed.bpm * 100) / 100,
    timeSignature: parsed.timeSignature,
    notes: notes.map((note) => [
      note.midi,
      Math.max(0, Math.round((note.start - offset) * 1000)),
      Math.max(1, Math.round(note.duration * 1000)),
      Math.max(20, Math.round(note.velocity * 100)),
      note.hand === "right" ? 1 : 0,
    ]),
    ...(recorded && { recorded }),
  };
}

function difficultyOf(notes: readonly PianoNote[], duration: number): Difficulty {
  const density = notes.length / duration;
  return density < 2.5 ? "beginner" : density < 5 ? "intermediate" : "advanced";
}

function sectionsOf(duration: number, bar: number): SongSection[] {
  const bars = Math.max(1, Math.round(duration / bar));
  // Long songs get longer sections, so the list stays short.
  const size = BARS_PER_SECTION * Math.ceil(bars / (BARS_PER_SECTION * 16));
  return Array.from({ length: Math.ceil(bars / size) }, (_, index) => {
    const from = index * size;
    const to = Math.min(bars, from + size);
    const label = to === from + 1 ? `${to}` : `${from + 1}–${to}`;
    return { name: { vi: `Ô nhịp ${label}`, en: `Bars ${label}` }, startTime: from * bar, endTime: Math.min(duration, to * bar) };
  });
}

const COVERS: CoverColors[] = [
  ["#1d2a17", "#c5dba6", "#6f9a6a"],
  ["#2b2316", "#f2d9a0", "#a98a52"],
  ["#13282b", "#a6dcd9", "#4f8f96"],
  ["#2b1a1d", "#f0b8b0", "#a0636b"],
  ["#1c2033", "#b9c6f2", "#6a7bb8"],
];

/** Expands a stored song into the same shape as the songs that ship with the app. */
export function expandImportedSong(stored: ImportedSong): PianoSong {
  const raw = stored.notes.map(([midi, start, length, velocity, hand]) => ({
    midi,
    start: start / 1000,
    length: length / 1000,
    velocity: velocity / 100,
    hand: (hand ? "right" : "left") as Hand,
  }));
  const fingers = new Map([...suggestFingering(raw, "left"), ...suggestFingering(raw, "right")]);
  const notes = raw.map((note, index): PianoNote => ({
    id: `n${index + 1}`,
    pitch: pitchLabel(note.midi, "en").replace("♯", "#"),
    midi: note.midi,
    startTime: note.start,
    duration: note.length,
    velocity: Math.min(1, note.velocity),
    hand: note.hand,
    finger: fingers.get(note),
  }));

  const bar = barLength(stored.bpm, stored.timeSignature);
  const end = notes.reduce((latest, note) => Math.max(latest, note.startTime + note.duration), 0);
  const duration = Math.ceil(end / bar - 0.02) * bar || bar;
  const colors = COVERS[[...stored.id].reduce((sum, char) => sum + char.charCodeAt(0), 0) % COVERS.length];
  return {
    id: stored.id,
    slug: stored.id,
    title: stored.title,
    artist: stored.artist || (stored.recorded ? { vi: "Bạn tự chơi", en: "Played by you" } : { vi: "Bài bạn đã nhập", en: "Imported by you" }),
    description: stored.recorded
      ? { vi: "Bài bạn tự chơi và ghi lại, chỉ lưu trên trình duyệt này.", en: "Your own recording, kept in this browser only." }
      : { vi: "Bài bạn nhập từ file MIDI, chỉ lưu trên trình duyệt này.", en: "Imported from your MIDI file and kept in this browser only." },
    cover: `data:image/svg+xml,${encodeURIComponent(renderCover(colors, raw, bar * 4))}`,
    category: MY_SONGS,
    difficulty: difficultyOf(notes, duration),
    duration,
    bpm: stored.bpm,
    timeSignature: stored.timeSignature,
    featured: false,
    popular: false,
    totalNotes: notes.length,
    sections: sectionsOf(duration, bar),
    notes,
  };
}
