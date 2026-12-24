import type { MidiNote } from "~/features/import/midi-parser";

/** Notes this close before a bar line were meant to land on it. */
const EARLY = 0.15;

/** Writes down what is played. The clock starts at the first note, not before. */
export class TakeRecorder {
  readonly notes: MidiNote[] = [];
  private readonly held = new Map<number, MidiNote>();
  private origin: number | null = null;

  /** `intoBar` places the first note in its bar when a metronome is running. */
  press(midi: number, velocity: number, now: number, intoBar = 0, barLength = Infinity) {
    this.origin ??= now - (barLength - intoBar < EARLY ? 0 : intoBar);
    this.release(midi, now);
    const note = { midi, velocity, start: now - this.origin, duration: 0 };
    this.held.set(midi, note);
    this.notes.push(note);
  }

  release(midi: number, now: number) {
    const note = this.held.get(midi);
    if (!note) return;
    note.duration = this.elapsed(now) - note.start;
    this.held.delete(midi);
  }

  elapsed(now: number): number {
    return this.origin === null ? 0 : now - this.origin;
  }

  /** Ends any key still down and returns the notes, in order. */
  finish(now: number): MidiNote[] {
    for (const midi of [...this.held.keys()]) this.release(midi, now);
    return this.notes;
  }
}
