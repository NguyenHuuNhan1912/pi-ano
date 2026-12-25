import type { InstrumentId } from "~/services/storage-schema";
import { midiToFrequency } from "~/utils/pitch";
import type { PianoTone, SampledInstrument } from "./piano-tones";

/** One sounding (or scheduled) note. Times are AudioContext seconds. */
export interface Voice {
  /** Lets the note ring out naturally from `time`. */
  release: (time: number) => void;
  /** Silences it right away, or prevents it from ever starting. */
  cancel: () => void;
}

export interface VoiceRequest {
  midi: number;
  velocity: number;
  time: number;
}

export type VoiceFactory = (context: AudioContext, output: AudioNode, request: VoiceRequest) => Voice;

const CANCEL_FADE = 0.02;

/** Shared envelope ending: an exponential fade, then stop the sources. */
export function createVoice(context: AudioContext, gain: GainNode, sources: AudioScheduledSourceNode[], start: number, fade: number): Voice {
  const end = (time: number, constant: number) => {
    const at = Math.max(time, context.currentTime);
    gain.gain.cancelScheduledValues(at);
    gain.gain.setTargetAtTime(0, at, constant);
    for (const source of sources) source.stop(at + constant * 7);
  };
  return {
    release: (time) => end(Math.max(time, start + 0.03), fade),
    cancel: () => {
      if (start > context.currentTime) {
        gain.disconnect();
        for (const source of sources) source.stop();
      } else {
        end(context.currentTime, CANCEL_FADE);
      }
    },
  };
}

export function createSamplerFactory(samples: Map<number, AudioBuffer>, tone: PianoTone): VoiceFactory {
  const roots = [...samples.keys()].sort((a, b) => a - b);
  const { strings = [0], filters = [], attack, decay, release = 1, octave, wobble } = tone;
  return (context, output, { midi, velocity, time }) => {
    const gain = context.createGain();
    const level = velocity ** 1.5 * 1.5 * tone.level;
    if (attack) {
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(level, time + attack);
    } else {
      gain.gain.setValueAtTime(level, time);
    }
    if (decay) gain.gain.setTargetAtTime(0, time + (attack ?? 0), decay);

    const body = filters.reduceRight<AudioNode>((next, { type, frequency, gain: boost = 0 }) => {
      const filter = context.createBiquadFilter();
      filter.type = type;
      filter.frequency.value = frequency;
      filter.gain.value = boost;
      filter.connect(next);
      return filter;
    }, gain);
    gain.connect(output);

    const sources: AudioScheduledSourceNode[] = [];
    const addString = (pitch: number, share: number) => {
      const root = roots.reduce((best, r) => (Math.abs(r - pitch) < Math.abs(best - pitch) ? r : best));
      const source = context.createBufferSource();
      const rate = 2 ** ((pitch - root) / 12);
      source.buffer = samples.get(root)!;
      source.playbackRate.value = rate;
      if (wobble) {
        const drift = context.createOscillator();
        const depth = context.createGain();
        drift.frequency.value = wobble.rate;
        depth.gain.value = rate * (2 ** (wobble.cents / 1200) - 1);
        drift.connect(depth).connect(source.playbackRate);
        drift.start(time);
        sources.push(drift);
        source.onended = () => drift.stop();
      }
      const mix = context.createGain();
      mix.gain.value = share;
      source.connect(mix).connect(body);
      source.start(time);
      sources.push(source);
    };
    for (const cents of strings) addString(midi + cents / 100, 1 / Math.sqrt(strings.length));
    if (octave) addString(midi + 12, octave);
    // Low strings are damped more slowly than high ones.
    return createVoice(context, gain, sources, time, (midi < 55 ? 0.16 : 0.11) * release);
  };
}

interface Partial {
  ratio: number;
  level: number;
  decay: number;
}

/** Additive tone made of decaying sine partials. */
function createStruckFactory(partials: Partial[], level: number, attack: number, fade: number): VoiceFactory {
  return (context, output, { midi, velocity, time }) => {
    const frequency = midiToFrequency(midi);
    const master = context.createGain();
    master.gain.value = velocity * level;
    master.connect(output);
    const pitchScale = 2 ** ((60 - midi) / 36);
    const sources = partials.map((partial) => {
      const oscillator = context.createOscillator();
      oscillator.frequency.value = frequency * partial.ratio;
      const envelope = context.createGain();
      envelope.gain.setValueAtTime(0, time);
      envelope.gain.linearRampToValueAtTime(partial.level, time + attack);
      envelope.gain.setTargetAtTime(0, time + attack, partial.decay * pitchScale);
      oscillator.connect(envelope).connect(master);
      oscillator.start(time);
      oscillator.stop(time + partial.decay * pitchScale * 8);
      return oscillator;
    });
    return createVoice(context, master, sources, time, fade);
  };
}

/** Stands in for the recorded pianos until their samples have loaded. */
export const fallbackPiano = createStruckFactory(
  [
    { ratio: 1, level: 0.7, decay: 0.9 },
    { ratio: 2, level: 0.28, decay: 0.55 },
    { ratio: 3, level: 0.12, decay: 0.32 },
    { ratio: 4.01, level: 0.06, decay: 0.2 },
  ],
  0.5, 0.004, 0.1,
);

export const synthFactories: Record<Exclude<InstrumentId, SampledInstrument>, VoiceFactory> = {
  "electric-piano": createStruckFactory(
    [
      { ratio: 1, level: 0.8, decay: 1.3 },
      { ratio: 2, level: 0.16, decay: 0.8 },
      { ratio: 7, level: 0.09, decay: 0.09 },
      { ratio: 14, level: 0.03, decay: 0.05 },
    ],
    0.25, 0.005, 0.12,
  ),
  "music-box": createStruckFactory(
    [
      { ratio: 2, level: 0.7, decay: 0.45 },
      { ratio: 4, level: 0.22, decay: 0.25 },
      { ratio: 8.1, level: 0.1, decay: 0.1 },
    ],
    0.28, 0.002, 0.25,
  ),
};
