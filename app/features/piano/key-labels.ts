import { NOTE_PENDING } from "~/features/practice/note-matcher";
import type { PianoNote } from "~/features/songs/song-schema";
import { baseFor, keyLabelFor, type KeyLayout } from "./key-map";

/**
 * Works out which computer key will play each note still to come.
 *
 * With `follow`, the base note moves as the song goes on, so the same
 * pitch can end up on different keys; this replays those moves in advance.
 * Without it, notes out of reach show the arrow key that leads to them.
 * Notes already played keep the label they had.
 */
export function updateKeyLabels(layout: KeyLayout, labels: string[], notes: readonly PianoNote[], states: Uint8Array, baseMidi: number, follow: boolean) {
  let base = baseMidi;
  for (let i = 0; i < notes.length; i++) {
    if (states[i] !== NOTE_PENDING) continue;
    const { midi } = notes[i];
    if (follow) base = baseFor(layout, midi, base);
    labels[i] = keyLabelFor(layout, midi, base) ?? (midi < base ? "←" : "→");
  }
}
