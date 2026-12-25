/**
 * A tiny text notation for piano scores.
 *
 *   "C4:1 E4 G4:.5 | C4+E4+G4:2 r:2 |"
 *
 * - `pitch:beats`, where a beat is a quarter note; the length carries over to
 *   the following tokens until it changes. Triplets are fractions: `C4:1/3`.
 * - `+` stacks pitches into a chord, `r` is a rest.
 * - `~` ties: it holds the previous notes for longer, also across a bar line.
 * - `_` before a pitch: no syllable of its own (a slur, or not sung at all).
 * - `|` ends a bar. Every bar is checked against the time signature.
 */
import type { LocalizedText } from "../app/i18n/localized.ts";

export type Hand = "left" | "right";

export interface Voice {
  hand: Hand;
  score: string;
  velocity: number;
}

export interface Section {
  name: LocalizedText;
  /** 1-based, inclusive. */
  fromBar: number;
  toBar: number;
}

export interface Score {
  slug: string;
  title: string;
  artist: LocalizedText;
  description: LocalizedText;
  category: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  bpm: number;
  timeSignature: [number, number];
  featured?: boolean;
  popular?: boolean;
  colors: [background: string, right: string, left: string];
  sections: Section[];
  voices: Voice[];
}

export interface RawNote {
  midi: number;
  start: number;
  beats: number;
  velocity: number;
  hand: Hand;
  wordless?: true;
}

const STEP: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

export function toMidi(pitch: string): number {
  const match = /^([A-G])(#|b)?(\d)$/.exec(pitch);
  if (!match) throw new Error(`Invalid pitch "${pitch}"`);
  const accidental = match[2] === "#" ? 1 : match[2] === "b" ? -1 : 0;
  return STEP[match[1]] + accidental + (Number(match[3]) + 1) * 12;
}

export function toPitch(midi: number): string {
  return `${NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`;
}

export function barBeats([count, unit]: [number, number]): number {
  return (count * 4) / unit;
}

export function parseVoice(voice: Voice, beatsPerBar: number): { notes: RawNote[]; bars: number } {
  const notes: RawNote[] = [];
  const bars = voice.score.split("|").map((bar) => bar.trim()).filter(Boolean);
  let beats = 1;
  let held: RawNote[] = [];

  bars.forEach((bar, index) => {
    const barStart = index * beatsPerBar;
    let cursor = 0;
    for (const token of bar.split(/\s+/)) {
      const [pitches, length] = token.split(":");
      if (length) {
        const [count, parts = "1"] = length.split("/");
        beats = Number(count) / Number(parts);
      }
      if (!(beats > 0)) throw new Error(`Invalid length in "${token}"`);
      if (pitches === "~") {
        if (!held.length) throw new Error(`Nothing to tie in bar ${index + 1}`);
        for (const note of held) note.beats += beats;
      } else if (pitches === "r") {
        held = [];
      } else {
        // Shape the phrase: downbeats lean in a little, off-beats step back.
        const accent = cursor === 0 ? 0.06 : Number.isInteger(cursor) ? 0 : -0.05;
        held = pitches.split("+").map((pitch) => ({
          midi: toMidi(pitch.replace("_", "")),
          start: barStart + cursor,
          beats,
          velocity: voice.velocity + accent,
          hand: voice.hand,
          ...(pitch.startsWith("_") && { wordless: true }),
        }));
        notes.push(...held);
      }
      cursor += beats;
    }
    if (Math.abs(cursor - beatsPerBar) > 1e-6) {
      throw new Error(`${voice.hand} hand, bar ${index + 1} has ${cursor} beats, expected ${beatsPerBar}: "${bar}"`);
    }
  });

  return { notes, bars: bars.length };
}

/** Marks every note of a passage as having no words. */
export function instrumental(score: string): string {
  return score.replace(/[A-G](?=[#b]?\d)/g, "_$&");
}

/** Repeats a broken-chord figure, one bar per chord. */
export function pattern(chords: string, shapes: Record<string, string>): string {
  return chords
    .trim()
    .split(/\s+/)
    .map((chord) => {
      if (!shapes[chord]) throw new Error(`No shape for chord "${chord}"`);
      return `${shapes[chord]} |`;
    })
    .join(" ");
}
