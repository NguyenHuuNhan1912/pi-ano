import type { Hand } from "~/features/songs/song-schema";
import type { MidiNote, MidiTrack } from "./midi-parser";

export type TrackRole = "right" | "left" | "split" | "off";

/** Best first guess at what each track is for; the user can change it. */
export function suggestRoles(tracks: readonly MidiTrack[]): TrackRole[] {
  const pianos = tracks.filter((track) => track.piano);
  const candidates = pianos.length ? pianos : [...tracks];
  if (candidates.length === 1) return tracks.map((track) => (track === candidates[0] ? "split" : "off"));

  // A piano part usually has two busy tracks; the higher one is the right hand.
  const [first, second] = [...candidates].sort((a, b) => b.notes.length - a.notes.length);
  const [right, left] = first.averageMidi >= second.averageMidi ? [first, second] : [second, first];
  return tracks.map((track) => (track === right ? "right" : track === left ? "left" : "off"));
}

const CHORD_WINDOW = 0.04;
const COMFORTABLE_SPAN = 12;

/**
 * Divides one track between the hands. Each hand has a position that drifts
 * with what it plays; every chord is cut where the two hands travel least and
 * neither has to stretch.
 */
export function splitHands(notes: readonly MidiNote[]): Hand[] {
  const order = notes.map((_, index) => index).sort((a, b) => notes[a].start - notes[b].start || notes[a].midi - notes[b].midi);
  const hands = new Array<Hand>(notes.length);
  let left = 48;
  let right = 69;

  for (let from = 0; from < order.length; ) {
    let to = from + 1;
    while (to < order.length && notes[order[to]].start - notes[order[from]].start < CHORD_WINDOW) to++;
    const chord = order.slice(from, to).sort((a, b) => notes[a].midi - notes[b].midi);
    const pitches = chord.map((index) => notes[index].midi);

    let best = 0;
    let bestCost = Infinity;
    for (let cut = 0; cut <= pitches.length; cut++) {
      const cost = travel(pitches.slice(0, cut), left) + travel(pitches.slice(cut), right);
      if (cost < bestCost) [best, bestCost] = [cut, cost];
    }
    chord.forEach((index, i) => (hands[index] = i < best ? "left" : "right"));
    left = drift(left, pitches.slice(0, best), 36, 60);
    right = drift(right, pitches.slice(best), 60, 88);
    from = to;
  }
  return hands;
}

function travel(pitches: number[], position: number): number {
  if (!pitches.length) return 0;
  const stretch = Math.max(0, pitches[pitches.length - 1] - pitches[0] - COMFORTABLE_SPAN);
  return pitches.reduce((sum, pitch) => sum + Math.abs(pitch - position), 0) + stretch * 6;
}

function drift(position: number, pitches: number[], low: number, high: number): number {
  if (!pitches.length) return position;
  const center = pitches.reduce((sum, pitch) => sum + pitch, 0) / pitches.length;
  return Math.min(high, Math.max(low, position * 0.75 + center * 0.25));
}
