type Hand = "left" | "right";

interface FingeredNote {
  midi: number;
  start: number;
  hand: Hand;
}

/** Comfortable reach, in semitones above the thumb, for fingers 1-5. */
const REACH = [0, 2, 4, 5, 7];

function moveCost(interval: number, from: number, to: number): number {
  if (interval === 0) return from === to ? 0 : 3;
  const natural = REACH[to] - REACH[from];
  // Passing the thumb under (or a finger over it) is ordinary scale technique.
  const thumbPass = (to === 0 && from > 0 && from < 4 && interval > 0) || (from === 0 && to > 0 && to < 4 && interval < 0);
  if (thumbPass && Math.abs(interval) <= 4) return 2;
  const sameDirection = Math.sign(natural) === Math.sign(interval);
  return Math.abs(interval - natural) * (sameDirection ? 0.8 : 1.6) + (from === to ? 2 : 0);
}

function chordFingers(size: number): number[] {
  if (size === 2) return [0, 4];
  if (size === 3) return [0, 2, 4];
  if (size === 4) return [0, 1, 2, 4];
  return [0, 1, 2, 3, 4].slice(0, size);
}

/**
 * Suggests fingering for one hand by finding the cheapest path through the
 * finger choices (Viterbi). Chords use a fixed spread.
 */
export function suggestFingering<T extends FingeredNote>(notes: readonly T[], hand: Hand): Map<T, number> {
  const mirror = hand === "left" ? -1 : 1;
  const groups: T[][] = [];
  for (const note of notes.filter((n) => n.hand === hand).sort((a, b) => a.start - b.start || a.midi - b.midi)) {
    const last = groups.at(-1);
    if (last && Math.abs(last[0].start - note.start) < 1e-6) last.push(note);
    else groups.push([note]);
  }
  // Thumb-side note first, for either hand.
  for (const group of groups) group.sort((a, b) => (a.midi - b.midi) * mirror);

  const costs: number[][] = [];
  const back: number[][] = [];
  groups.forEach((group, i) => {
    costs[i] = [];
    back[i] = [];
    const pinned = group.length > 1;
    for (let finger = 0; finger < 5; finger++) {
      const black = [1, 3, 6, 8, 10].includes(group[0].midi % 12);
      const own = (pinned && finger !== 0 ? 1e6 : 0) + (black && finger === 0 && !pinned ? 2 : 0) + (finger === 3 ? 0.3 : 0);
      let best = i === 0 ? 0 : Infinity;
      let from = 0;
      if (i > 0) {
        const interval = (group[0].midi - groups[i - 1][0].midi) * mirror;
        for (let previous = 0; previous < 5; previous++) {
          const cost = costs[i - 1][previous] + moveCost(interval, previous, finger);
          if (cost < best) [best, from] = [cost, previous];
        }
      }
      costs[i][finger] = best + own;
      back[i][finger] = from;
    }
  });

  const result = new Map<T, number>();
  if (!groups.length) return result;
  let finger = costs.at(-1)!.indexOf(Math.min(...costs.at(-1)!));
  for (let i = groups.length - 1; i >= 0; i--) {
    const group = groups[i];
    if (group.length === 1) result.set(group[0], finger + 1);
    else chordFingers(group.length).forEach((f, k) => result.set(group[k], f + 1));
    finger = back[i][finger];
  }
  return result;
}
