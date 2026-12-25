import type { InstrumentId } from "~/services/storage-schema";

/** How one kind of piano differs from the recorded grand. */
export interface PianoTone {
  /** Evens out the loudness between the pianos. */
  level: number;
  /** One string per entry, in cents away from the true pitch. */
  strings?: number[];
  filters?: { type: BiquadFilterType; frequency: number; gain?: number }[];
  /** Seconds to full loudness; softens the hammer. */
  attack?: number;
  /** Makes a held note die away sooner: time constant in seconds. */
  decay?: number;
  /** How much longer than normal a released note rings. */
  release?: number;
  /** An extra string an octave up, at this share of the loudness. */
  octave?: number;
  /** Slow drift in pitch, like a worn tape. */
  wobble?: { rate: number; cents: number };
}

export type SampledInstrument = Exclude<InstrumentId, "electric-piano" | "music-box">;

/** Every acoustic piano is played from the same recordings, shaped differently. */
export const pianoTones: Record<SampledInstrument, PianoTone> = {
  "grand-piano": { level: 1 },
  "bright-piano": {
    level: 1,
    filters: [{ type: "lowshelf", frequency: 260, gain: -5 }, { type: "highshelf", frequency: 1800, gain: 11 }],
  },
  "felt-piano": {
    level: 1,
    filters: [{ type: "lowpass", frequency: 850 }, { type: "lowshelf", frequency: 220, gain: 2 }],
    attack: 0.022,
    release: 1.6,
  },
  "upright-piano": {
    level: 0.8,
    strings: [-3, 4],
    filters: [{ type: "highpass", frequency: 170 }, { type: "peaking", frequency: 900, gain: 7 }, { type: "highshelf", frequency: 3500, gain: -5 }],
    decay: 1.6,
  },
  "honky-tonk": {
    level: 0.95,
    strings: [-14, 13],
    filters: [{ type: "highpass", frequency: 150 }, { type: "highshelf", frequency: 2000, gain: 6 }],
    decay: 1.8,
  },
  "lofi-piano": {
    level: 1.05,
    filters: [{ type: "highpass", frequency: 280 }, { type: "lowpass", frequency: 1700 }],
    attack: 0.008,
    wobble: { rate: 0.9, cents: 16 },
  },
  "dream-piano": {
    level: 0.9,
    strings: [-6, 6],
    filters: [{ type: "lowpass", frequency: 3200 }],
    attack: 0.03,
    release: 7,
    octave: 0.45,
  },
  "muted-piano": {
    level: 2,
    filters: [{ type: "lowpass", frequency: 1500 }],
    decay: 0.13,
  },
};

export const isSampled = (instrument: InstrumentId): instrument is SampledInstrument => instrument in pianoTones;
