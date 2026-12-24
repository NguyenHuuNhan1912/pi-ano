export interface MidiNote {
  midi: number;
  start: number;
  duration: number;
  velocity: number;
}

export interface MidiTrack {
  name: string;
  piano: boolean;
  averageMidi: number;
  notes: MidiNote[];
}

export interface ParsedMidi {
  tracks: MidiTrack[];
  bpm: number;
  timeSignature: [number, number];
  /** Bar lines and the metronome assume one tempo, so they drift if it changes. */
  tempoChanges: boolean;
}

export type ImportErrorCode = "tooLarge" | "notMidi" | "noNotes" | "tooLong" | "storageFull";

export class ImportError extends Error {
  constructor(readonly code: ImportErrorCode) {
    super(code);
    this.name = "ImportError";
  }
}

const MAX_BYTES = 2_000_000;
const LOWEST = 21;
const HIGHEST = 108;

/** Reads a Standard MIDI File into its playable (non-drum) tracks. */
export async function parseMidi(data: ArrayBuffer): Promise<ParsedMidi> {
  if (data.byteLength > MAX_BYTES) throw new ImportError("tooLarge");
  const library = await import("@tonejs/midi");
  // Bundlers see the ES build, Node sees CommonJS.
  const Midi = library.Midi ?? (library as unknown as { default: typeof library }).default.Midi;

  let file: InstanceType<typeof Midi>;
  try {
    file = new Midi(data);
  } catch {
    throw new ImportError("notMidi");
  }

  const tracks = file.tracks.flatMap((track): MidiTrack[] => {
    if (track.instrument.percussion) return [];
    const notes = track.notes
      .filter((note) => note.midi >= LOWEST && note.midi <= HIGHEST && note.velocity > 0)
      .map(({ midi, time, duration, velocity }) => ({ midi, start: time, duration, velocity }));
    if (!notes.length) return [];
    const averageMidi = notes.reduce((sum, note) => sum + note.midi, 0) / notes.length;
    return [{ name: track.name.trim(), piano: track.instrument.family === "piano", averageMidi, notes }];
  });
  if (!tracks.length) throw new ImportError("noNotes");

  const { tempos, timeSignatures } = file.header;
  const bpm = tempos[0]?.bpm ?? 120;
  const [beats, unit] = timeSignatures[0]?.timeSignature ?? [4, 4];
  return {
    tracks,
    bpm,
    timeSignature: beats > 0 && unit > 0 ? [beats, unit] : [4, 4],
    tempoChanges: tempos.some((tempo) => Math.abs(tempo.bpm - bpm) > 1),
  };
}
