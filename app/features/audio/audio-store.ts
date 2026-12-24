import { create } from "zustand";

interface AudioState {
  /** `fallback`: the recordings could not be loaded, a synth plays instead. */
  status: "idle" | "loading" | "ready" | "fallback";
  progress: number;
}

export const useAudioStatus = create<AudioState>()(() => ({ status: "idle", progress: 0 }));
