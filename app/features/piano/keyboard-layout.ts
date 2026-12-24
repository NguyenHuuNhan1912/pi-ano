import { isBlackKey } from "~/utils/pitch";

export interface KeyGeometry {
  midi: number;
  black: boolean;
  /** In units of one white key. */
  x: number;
  width: number;
}

export interface KeyboardLayout {
  low: number;
  high: number;
  whiteCount: number;
  keys: KeyGeometry[];
  /** Lookup by MIDI number; undefined outside the range. */
  byMidi: (KeyGeometry | undefined)[];
}

const BLACK_WIDTH = 0.58;
/** Real pianos nudge the black keys apart within their groups. */
const BLACK_NUDGE: Record<number, number> = { 1: -0.06, 3: 0.06, 6: -0.08, 8: 0, 10: 0.08 };

export const MIN_OCTAVES = 2;
export const MAX_OCTAVES = 7;
export const LOWEST_C = 24;
/** The piano's top C. */
const HIGHEST = 108;

/** All 88 keys, from the lowest A. */
export const WHOLE_PIANO = { low: 21, octaves: 8 };

/** `low` is a C, or the piano's lowest A. Stops at the piano's top C. */
export function createKeyboardLayout(low: number, octaves: number): KeyboardLayout {
  const high = Math.min(low + octaves * 12, HIGHEST);
  const keys: KeyGeometry[] = [];
  const byMidi: (KeyGeometry | undefined)[] = [];
  let whites = 0;
  for (let midi = low; midi <= high; midi++) {
    const black = isBlackKey(midi);
    const key: KeyGeometry = black
      ? { midi, black, x: whites - BLACK_WIDTH / 2 + BLACK_NUDGE[midi % 12], width: BLACK_WIDTH }
      : { midi, black, x: whites++, width: 1 };
    keys.push(key);
    byMidi[midi] = key;
  }
  return { low, high, whiteCount: whites, keys, byMidi };
}

/** The smallest whole-octave range that shows every given note. */
export function fitRange(midis: number[]): { low: number; octaves: number } {
  let low = Math.floor(Math.min(...midis) / 12) * 12;
  let octaves = Math.max(MIN_OCTAVES, Math.ceil((Math.max(...midis) - low) / 12));
  if (octaves > MAX_OCTAVES) octaves = MAX_OCTAVES;
  if (octaves === MIN_OCTAVES) {
    octaves = 3;
    if (low >= 60) low -= 12;
  }
  return { low: Math.max(low, LOWEST_C), octaves };
}

export function rangeAround(baseMidi: number, octaves: number): { low: number; octaves: number } {
  const below = Math.floor((octaves - 1) / 2) * 12;
  const highestLow = HIGHEST - octaves * 12;
  return { low: Math.max(LOWEST_C, Math.min(baseMidi - below, highestLow)), octaves };
}
