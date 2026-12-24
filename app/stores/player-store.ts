import { create } from "zustand";
import type { PlaybackRange } from "~/features/playback/playback-engine";
import { EMPTY_STATS, type PracticeStats } from "~/features/practice/note-matcher";

export type FeedbackKind = "correct" | "wrong" | "missed" | "early";

export interface PracticeResult extends PracticeStats {
  accuracy: number;
  durationSeconds: number;
  completed: boolean;
}

/**
 * Low-frequency player state for the UI. Anything that changes every frame
 * (position, key highlights) stays out of here on purpose.
 */
export interface PlayerState {
  status: "paused" | "loading" | "playing";
  waiting: boolean;
  stats: PracticeStats;
  result: PracticeResult | null;
  feedback: { kind: FeedbackKind; id: number } | null;
  /** The section being practiced, or null for the whole song. */
  range: PlaybackRange | null;
  metronome: boolean;
  accompaniment: boolean;
  /** Lowest note reachable from the computer keyboard; always a C. */
  baseMidi: number;
}

export const initialPlayerState: PlayerState = {
  status: "paused",
  waiting: false,
  stats: EMPTY_STATS,
  result: null,
  feedback: null,
  range: null,
  metronome: false,
  accompaniment: true,
  baseMidi: 60,
};

export const usePlayerStore = create<PlayerState>()(() => initialPlayerState);
