import type { PianoNote } from "~/features/songs/song-schema";

export const NOTE_IDLE = 0;
export const NOTE_PENDING = 1;
export const NOTE_HIT = 2;
export const NOTE_MISSED = 3;

export interface PracticeStats {
  correct: number;
  wrong: number;
  missed: number;
  total: number;
}

export const EMPTY_STATS: PracticeStats = { correct: 0, wrong: 0, missed: 0, total: 0 };

/** Notes this close together count as one chord. */
const CHORD_WINDOW = 0.03;

/** Share of right notes among everything that was judged. */
export function accuracyOf({ correct, wrong, missed }: PracticeStats): number {
  const judged = correct + wrong + missed;
  return judged === 0 ? 0 : correct / judged;
}

/**
 * Compares what the player presses with what the score asks for.
 *
 * A press only counts when an unplayed target of the same pitch lies within
 * `tolerance` seconds of the current song position. Each target can be hit once.
 */
export class NoteMatcher {
  /** Per-note state, indexed like the song's notes; read by the renderer. */
  readonly states: Uint8Array;
  private stats: PracticeStats = EMPTY_STATS;
  /** Every target before this index has been settled. */
  private cursor = 0;

  constructor(private readonly notes: readonly PianoNote[]) {
    this.states = new Uint8Array(notes.length);
  }

  /** Starts a new attempt covering the targets within [from, to). */
  reset(isTarget: (note: PianoNote) => boolean, from: number, to: number) {
    let total = 0;
    this.notes.forEach((note, index) => {
      const active = isTarget(note) && note.startTime >= from - 1e-4 && note.startTime < to - 1e-4;
      this.states[index] = active ? NOTE_PENDING : NOTE_IDLE;
      if (active) total++;
    });
    this.cursor = 0;
    this.stats = { ...EMPTY_STATS, total };
  }

  getStats(): PracticeStats {
    return this.stats;
  }

  press(midi: number, position: number, tolerance: number): "correct" | "wrong" {
    let best = -1;
    let bestDistance = tolerance;
    for (let i = this.cursor; i < this.notes.length; i++) {
      const note = this.notes[i];
      if (note.startTime > position + tolerance) break;
      if (note.midi !== midi || this.states[i] !== NOTE_PENDING) continue;
      const distance = Math.abs(note.startTime - position);
      if (distance <= bestDistance) {
        best = i;
        bestDistance = distance;
      }
    }
    if (best === -1) {
      this.stats = { ...this.stats, wrong: this.stats.wrong + 1 };
      return "wrong";
    }
    this.states[best] = NOTE_HIT;
    this.stats = { ...this.stats, correct: this.stats.correct + 1 };
    return "correct";
  }

  /** Whether `midi` belongs to the next chord, however far away it still is. */
  isNext(midi: number): boolean {
    let found = false;
    this.forEachNext((note) => {
      if (note.midi === midi) found = true;
    });
    return found;
  }

  /** Marks targets that can no longer be hit in time as missed. */
  sweep(position: number, tolerance: number): number {
    let missed = 0;
    while (this.cursor < this.notes.length && this.notes[this.cursor].startTime < position - tolerance) {
      if (this.states[this.cursor] === NOTE_PENDING) {
        this.states[this.cursor] = NOTE_MISSED;
        missed++;
      }
      this.cursor++;
    }
    if (missed) this.stats = { ...this.stats, missed: this.stats.missed + missed };
    return missed;
  }

  /** Index of the earliest target still to be played, or -1. */
  nextPending(): number {
    for (let i = this.cursor; i < this.states.length; i++) if (this.states[i] === NOTE_PENDING) return i;
    return -1;
  }

  /** Visits each unplayed target of the next chord. */
  forEachNext(visit: (note: PianoNote) => void) {
    const first = this.nextPending();
    if (first === -1) return;
    const chordEnd = this.notes[first].startTime + CHORD_WINDOW;
    for (let i = first; i < this.notes.length && this.notes[i].startTime <= chordEnd; i++) {
      if (this.states[i] === NOTE_PENDING) visit(this.notes[i]);
    }
  }
}
