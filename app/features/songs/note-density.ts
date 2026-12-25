import type { PianoNote } from "./song-schema";

/** How busy each equal slice of the song is, from 0 (silent) to 1 (the busiest slice). */
export function noteDensity(notes: readonly PianoNote[], duration: number, slices: number): number[] {
  const counts = new Array<number>(slices).fill(0);
  for (const note of notes) counts[Math.min(slices - 1, Math.floor((note.startTime / duration) * slices))]++;
  // Average with the neighbours, so the strip reads as a contour and not as noise.
  const smooth = counts.map((count, i) => (2 * count + (counts[i - 1] ?? count) + (counts[i + 1] ?? count)) / 4);
  const busiest = Math.max(...smooth);
  return busiest ? smooth.map((value) => value / busiest) : smooth;
}

/** Start of the `span` seconds with the most notes. */
export function busiestMoment(notes: readonly PianoNote[], span: number): number {
  let best = 0;
  let most = 0;
  let end = 0;
  notes.forEach((note, start) => {
    while (end < notes.length && notes[end].startTime < note.startTime + span) end++;
    if (end - start > most) {
      most = end - start;
      best = note.startTime;
    }
  });
  return best;
}
