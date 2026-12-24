import { describe, expect, it } from "vitest";
import { NOTE_HIT, NOTE_PENDING } from "~/features/practice/note-matcher";
import type { PianoNote } from "~/features/songs/song-schema";
import { updateKeyLabels } from "./key-labels";
import { KEY_LAYOUTS } from "./key-map";

const notes = [60, 72, 48, 60, 61].map((midi) => ({ midi }) as PianoNote);
const pending = new Uint8Array(notes.length).fill(NOTE_PENDING);

describe("updateKeyLabels", () => {
  it("predicts the key for each note as the window follows the song", () => {
    const labels: string[] = [];
    updateKeyLabels(KEY_LAYOUTS.compact, labels, notes, pending, 60, true);
    // The low C moves the window down, so the next middle C is on K instead of A.
    expect(labels).toEqual(["A", "K", "A", "K", "O"]);
  });

  it("points to the octave keys when the window stays put", () => {
    const labels: string[] = [];
    updateKeyLabels(KEY_LAYOUTS.compact, labels, notes, pending, 60, false);
    expect(labels).toEqual(["A", "K", "←", "A", "W"]);
    updateKeyLabels(KEY_LAYOUTS.compact, labels, notes, pending, 36, false);
    expect(labels).toEqual(["→", "→", "K", "→", "→"]);
  });

  it("leaves notes that were already played alone", () => {
    const labels = ["A", "K", "A", "K", "O"];
    updateKeyLabels(KEY_LAYOUTS.compact, labels, notes, Uint8Array.from([NOTE_HIT, 1, 1, 1, 1]), 48, false);
    expect(labels[0]).toBe("A");
  });

  it("gives every pitch one lasting key in the full layout", () => {
    const labels: string[] = [];
    updateKeyLabels(KEY_LAYOUTS.full, labels, notes, pending, 48, true);
    expect(labels).toEqual([",", "T", "Z", ",", "L"]);
  });
});
