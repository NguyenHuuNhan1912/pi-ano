import { bandSounds, fitToRange, recordingsFor, type BandSound, type RecordedId } from "./band";
import { createVoice, type VoiceFactory } from "./voices";

/** The steady part of a held note, in seconds. The recordings last three. */
const LOOP_START = 1;
const LOOP_END = 2.85;
/** Length of the part that repeats in a recording prepared to loop: a whole number of waves. */
const PREPARED_START = 1.22;
const PREPARED_END = PREPARED_START + 81584 / 44100;
const BLEND = 0.3;
const FADE = 0.6;

/** Fades the end of the steady part into what comes before its start, so repeating it leaves no click. */
function makeLoopable(buffer: AudioBuffer) {
  const at = (seconds: number) => Math.round(seconds * buffer.sampleRate);
  const length = at(BLEND);
  const back = at(LOOP_END) - at(LOOP_START);
  for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < length; i++) {
      const index = at(LOOP_END) - length + i;
      const angle = (i / length) * (Math.PI / 2);
      data[index] = data[index] * Math.cos(angle) + data[index - back] * Math.sin(angle);
    }
  }
}

/** A plucked string may still ring where its recording ends; this lets it die away. */
function fadeEnd(buffer: AudioBuffer) {
  const length = Math.round(FADE * buffer.sampleRate);
  for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < length; i++) data[data.length - 1 - i] *= i / length;
  }
}

export function createBandFactory(samples: Map<number, AudioBuffer>, sound: BandSound): VoiceFactory {
  const roots = [...samples.keys()];
  const { level, release, sustained, recorded, offset = 0 } = sound;
  return (context, output, { midi, velocity, time }) => {
    const pitch = fitToRange(midi, sound);
    const root = roots.reduce((best, r) => (Math.abs(r - pitch) < Math.abs(best - pitch) ? r : best));
    const gain = context.createGain();
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(velocity * level, time + (offset ? 0.02 : 0.003));
    const source = context.createBufferSource();
    source.buffer = samples.get(root)!;
    source.playbackRate.value = 2 ** ((pitch - root) / 12);
    if (sustained) {
      source.loop = true;
      source.loopStart = recorded ? PREPARED_START : LOOP_START;
      source.loopEnd = recorded ? PREPARED_END : LOOP_END;
    }
    source.connect(gain).connect(output);
    source.start(time, offset);
    return createVoice(context, gain, [source], time, release);
  };
}

async function load(context: BaseAudioContext, id: RecordedId): Promise<VoiceFactory> {
  const sound = bandSounds[id];
  const samples = await Promise.all(
    recordingsFor(id).map(async ({ midi, file }) => {
      const response = await fetch(`${import.meta.env.BASE_URL}samples/band/${id}/${file}`);
      if (!response.ok) throw new Error(`Sample ${id}/${file} failed to load (${response.status})`);
      const buffer = await context.decodeAudioData(await response.arrayBuffer());
      if (!sound.sustained) fadeEnd(buffer);
      else if (!sound.recorded) makeLoopable(buffer);
      return [midi, buffer] as const;
    }),
  );
  return createBandFactory(new Map(samples), sound);
}

const loaded = new Map<RecordedId, Promise<VoiceFactory>>();

/** Fetches an instrument the first time it is asked for. */
export function loadBandSound(context: BaseAudioContext, id: RecordedId): Promise<VoiceFactory> {
  const existing = loaded.get(id);
  if (existing) return existing;
  const sound = load(context, id);
  loaded.set(id, sound);
  sound.catch(() => loaded.delete(id));
  return sound;
}
