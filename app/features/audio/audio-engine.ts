import type { InstrumentId } from "~/services/storage-schema";
import { useAudioStatus } from "./audio-store";
import { loadPianoSamples } from "./piano-samples";
import { isSampled, pianoTones } from "./piano-tones";
import { createSamplerFactory, fallbackPiano, synthFactories, type Voice, type VoiceFactory, type VoiceRequest } from "./voices";

type ToneModule = typeof import("tone");

interface Graph {
  tone: ToneModule;
  context: AudioContext;
  /** Notes go here; feeds the dry path and the reverb. */
  input: GainNode;
  clicks: GainNode;
  /** Everything heard, before the volume control. */
  mix: InstanceType<ToneModule["Gain"]>;
  master: InstanceType<ToneModule["Gain"]>;
}

/**
 * Owns the app's only AudioContext. Tone.js supplies the context, the effects
 * chain and a worker-driven tick; notes are plain Web Audio nodes so they can
 * be scheduled and cancelled sample-accurately.
 *
 * Tone is imported on the first user gesture: browsers refuse to start audio
 * before one, and it keeps the library out of the initial bundle.
 */
class AudioEngine {
  private graph: Graph | null = null;
  private starting: Promise<Graph> | null = null;
  private samples: Promise<void> | null = null;
  private samplers: Map<InstrumentId, VoiceFactory> | null = null;
  private instrument: InstrumentId = "grand-piano";
  private volume = 0.8;
  private tickListeners = new Set<() => void>();
  private recordingOutput: MediaStreamAudioDestinationNode | null = null;
  private clockOffset: number | null = null;

  /** Call from a user gesture. Safe to call repeatedly. */
  async unlock(): Promise<AudioContext> {
    const { tone, context } = await this.start();
    if (tone.getContext().state !== "running") await tone.start();
    return context;
  }

  /** Resolves once the chosen instrument can play with its real sound. */
  async prepare(instrument = this.instrument): Promise<void> {
    await this.unlock();
    if (isSampled(instrument)) await this.loadSamples();
  }

  get isRunning(): boolean {
    return this.graph?.context.state === "running";
  }

  /** The time to schedule against. */
  currentTime(): number {
    return this.graph?.context.currentTime ?? 0;
  }

  /**
   * The moment the listener is hearing right now, for driving visuals.
   *
   * `currentTime` advances in uneven steps on some systems, so this follows
   * the smoother performance clock, continuously corrected towards the audio
   * clock and shifted by the output latency.
   */
  audibleTime(): number {
    if (!this.graph) return 0;
    const { context } = this.graph;
    const wall = performance.now() / 1000;
    const measured = context.currentTime - wall;
    if (this.clockOffset === null || Math.abs(measured - this.clockOffset) > 0.05) this.clockOffset = measured;
    else this.clockOffset += (measured - this.clockOffset) * 0.05;
    return wall + this.clockOffset - (context.outputLatency || context.baseLatency || 0);
  }

  onTick(listener: () => void): () => void {
    this.tickListeners.add(listener);
    return () => this.tickListeners.delete(listener);
  }

  /** Starts a note; null while audio is still locked. */
  play(request: VoiceRequest, instrument = this.instrument): Voice | null {
    return this.sound(isSampled(instrument) ? (this.samplers?.get(instrument) ?? fallbackPiano) : synthFactories[instrument], request);
  }

  /** Starts a note on any sound, through the same volume and room as the pianos. */
  sound(factory: VoiceFactory, request: VoiceRequest): Voice | null {
    if (!this.graph) return null;
    const { context, input } = this.graph;
    return factory(context, input, { ...request, time: Math.max(request.time, context.currentTime) });
  }

  click(time: number, accent: boolean): Voice | null {
    if (!this.graph) return null;
    const { context, clicks } = this.graph;
    const at = Math.max(time, context.currentTime);
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = accent ? 1760 : 1175;
    gain.gain.setValueAtTime(accent ? 0.5 : 0.28, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + 0.05);
    oscillator.connect(gain).connect(clicks);
    oscillator.start(at);
    oscillator.stop(at + 0.06);
    const cancel = () => gain.disconnect();
    return { release: cancel, cancel };
  }

  /** What is played, as a stream to record. The volume control doesn't affect it. */
  async recordingStream(): Promise<MediaStream> {
    await this.unlock();
    const { tone, context, mix } = this.graph!;
    if (!this.recordingOutput) {
      this.recordingOutput = context.createMediaStreamDestination();
      tone.connect(mix.connect(new tone.Limiter(-1)), this.recordingOutput);
    }
    return this.recordingOutput.stream;
  }

  setVolume(volume: number) {
    this.volume = volume;
    // Squared, so the slider follows perceived loudness.
    this.graph?.master.gain.rampTo(volume ** 2, 0.05);
  }

  setInstrument(instrument: InstrumentId) {
    this.instrument = instrument;
    if (isSampled(instrument) && this.graph) void this.loadSamples();
  }

  private start(): Promise<Graph> {
    this.starting ??= this.build().catch((error) => {
      this.starting = null;
      throw error;
    });
    return this.starting;
  }

  private async build(): Promise<Graph> {
    const tone = await import("tone");
    const context = tone.getContext().rawContext as unknown as AudioContext;
    const input = context.createGain();
    const clicks = context.createGain();

    const limiter = new tone.Limiter(-1).toDestination();
    const master = new tone.Gain(this.volume ** 2).connect(limiter);
    const mix = new tone.Gain(1).connect(master);
    const reverb = new tone.Reverb({ decay: 2.4, preDelay: 0.02, wet: 1 });
    const send = new tone.Gain(0.16).connect(reverb);
    reverb.connect(mix);
    tone.connect(input, mix);
    tone.connect(input, send);
    tone.connect(clicks, mix);

    tone.getContext().on("tick", () => {
      for (const listener of this.tickListeners) listener();
    });
    this.graph = { tone, context, input, clicks, mix, master };
    return this.graph;
  }

  private loadSamples(): Promise<void> {
    if (!this.graph) return Promise.resolve();
    this.samples ??= this.fetchSamples(this.graph.context);
    return this.samples;
  }

  private async fetchSamples(context: AudioContext) {
    useAudioStatus.setState({ status: "loading", progress: 0 });
    try {
      const samples = await loadPianoSamples(context, (progress) => useAudioStatus.setState({ progress }));
      this.samplers = new Map(Object.entries(pianoTones).map(([id, tone]) => [id as InstrumentId, createSamplerFactory(samples, tone)]));
      useAudioStatus.setState({ status: "ready" });
    } catch (error) {
      console.warn("Piano samples unavailable, using the built-in synth.", error);
      this.samples = null;
      useAudioStatus.setState({ status: "fallback" });
    }
  }
}

export const audioEngine = new AudioEngine();
