/** Salamander Grand Piano V3 by Alexander Holm, CC BY 3.0. MIDI root -> file. */
const FILES: Record<number, string> = {
  33: "A1", 36: "C2", 42: "Fs2", 48: "C3", 51: "Ds3", 54: "Fs3", 57: "A3", 60: "C4", 63: "Ds4",
  66: "Fs4", 69: "A4", 72: "C5", 75: "Ds5", 78: "Fs5", 81: "A5", 84: "C6", 90: "Fs6", 96: "C7",
};

export async function loadPianoSamples(
  context: AudioContext,
  onProgress: (fraction: number) => void,
): Promise<Map<number, AudioBuffer>> {
  const entries = Object.entries(FILES);
  let loaded = 0;
  const samples = await Promise.all(
    entries.map(async ([midi, file]) => {
      const response = await fetch(`${import.meta.env.BASE_URL}samples/piano/${file}.ogg`);
      if (!response.ok) throw new Error(`Sample ${file} failed to load (${response.status})`);
      const buffer = await context.decodeAudioData(await response.arrayBuffer());
      onProgress(++loaded / entries.length);
      return [Number(midi), buffer] as const;
    }),
  );
  return new Map(samples);
}
