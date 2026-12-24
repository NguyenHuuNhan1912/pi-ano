import type { PianoNote } from "~/features/songs/song-schema";

/** Index of the first note starting at or after `time` (notes are sorted). */
export function firstNoteFrom(notes: readonly PianoNote[], time: number): number {
  let low = 0;
  let high = notes.length;
  while (low < high) {
    const middle = (low + high) >> 1;
    if (notes[middle].startTime < time) low = middle + 1;
    else high = middle;
  }
  return low;
}

export function longestDuration(notes: readonly PianoNote[]): number {
  return notes.reduce((longest, note) => Math.max(longest, note.duration), 0);
}
