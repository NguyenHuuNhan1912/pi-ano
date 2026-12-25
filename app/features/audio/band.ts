import { z } from "zod";
import bandJson from "~/data/band.json";
import { localizedTextSchema } from "~/i18n/localized";

/** Instruments to listen to. Learning always uses the pianos of `InstrumentId`. */
export const bandIdSchema = z.enum(["piano", "guitar", "violin", "bamboo-flute", "zither", "saxophone", "cello", "electric-guitar", "trumpet", "harmonica", "harp", "accordion", "organ"]);
export type BandId = z.infer<typeof bandIdSchema>;
/** Everything but the piano, which has recordings of its own. */
export type RecordedId = Exclude<BandId, "piano">;

export const band = z.array(z.object({ id: bandIdSchema, name: localizedTextSchema })).parse(bandJson);

export interface BandSound {
  /** Lowest and highest MIDI note; anything outside moves by octaves. */
  range: [low: number, high: number];
  /** Evens out the loudness between the instruments. */
  level: number;
  /** Time constant in seconds of a released note's fade. */
  release: number;
  /** Bowed and blown notes last as long as they are held. */
  sustained?: boolean;
  /** Plays one line at a time, so a piano takes the left hand unless told otherwise. */
  solo?: boolean;
  /** Semitones the music is moved by, to suit a deeper instrument. */
  shift?: number;
  /** Skips the slow start of a bow stroke or breath, in seconds. */
  offset?: number;
  /** The MIDI notes there are recordings of, when not every four semitones. These files already repeat without a seam. */
  recorded?: number[];
}

export const bandSounds: Record<RecordedId, BandSound> = {
  guitar: { range: [40, 88], level: 3.8, release: 0.25 },
  violin: { range: [55, 96], level: 3.5, release: 0.1, sustained: true, solo: true, offset: 0.04 },
  "bamboo-flute": { range: [67, 93], level: 1.15, release: 0.08, sustained: true, solo: true, offset: 0.015, recorded: [72, 74, 77, 79, 82, 84, 87, 90] },
  zither: { range: [40, 96], level: 4.5, release: 0.4 },
  saxophone: { range: [49, 88], level: 2.7, release: 0.07, sustained: true, solo: true },
  cello: { range: [36, 84], level: 4.4, release: 0.12, sustained: true, solo: true, shift: -12, offset: 0.04 },
  "electric-guitar": { range: [40, 88], level: 3.6, release: 0.15 },
  trumpet: { range: [52, 91], level: 3.6, release: 0.07, sustained: true, solo: true },
  harmonica: { range: [55, 96], level: 3.5, release: 0.07, sustained: true, solo: true },
  harp: { range: [36, 96], level: 3.9, release: 0.6 },
  accordion: { range: [40, 96], level: 4.2, release: 0.07, sustained: true },
  organ: { range: [36, 96], level: 3, release: 0.14, sustained: true },
};

/** Whether a piano takes the left hand when the listener has not chosen. */
export const wantsBacking = (id: BandId): boolean => id !== "piano" && Boolean(bandSounds[id].solo);

const NAMES = ["c", "e", "ab"];
const LOWEST = 36;
const HIGHEST = 96;
const SPACING = 4;

/** The recordings an instrument needs: MIDI note and file name, one every four semitones. */
export function recordingsFor(id: RecordedId): { midi: number; file: string }[] {
  const { range: [low, high], recorded } = bandSounds[id];
  if (recorded) return recorded.map((midi) => ({ midi, file: `${midi}.mp3` }));
  const recordings = [];
  for (let midi = LOWEST; midi <= HIGHEST; midi += SPACING) {
    if (midi < low - SPACING / 2 || midi > high + SPACING / 2) continue;
    recordings.push({ midi, file: `${NAMES[(midi % 12) / SPACING]}${Math.floor(midi / 12) - 1}.mp3` });
  }
  return recordings;
}

/** The octave, in semitones, that keeps the most of a tune inside an instrument's range and so in one piece. */
export function bestOctave(tune: readonly number[], { range: [low, high], shift = 0 }: BandSound): number {
  const misfits = (octave: number) => tune.filter((midi) => midi + shift + octave < low || midi + shift + octave > high).length;
  return [0, 12, -12].reduce((best, octave) => (misfits(octave) < misfits(best) ? octave : best));
}

/** The note an instrument really plays for a written one. */
export function fitToRange(midi: number, { range: [low, high], shift = 0 }: BandSound): number {
  let fitted = midi + shift;
  while (fitted < low) fitted += 12;
  while (fitted > high) fitted -= 12;
  return fitted;
}
