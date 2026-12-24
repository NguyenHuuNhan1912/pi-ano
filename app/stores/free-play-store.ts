import { create } from "zustand";

export interface FreePlayState {
  status: "idle" | "recording" | "playing";
  /** Hides the welcome hint once something has been played. */
  touched: boolean;
  hasTake: boolean;
  /** There is a recording that would be lost by leaving or starting over. */
  unsaved: boolean;
  metronome: boolean;
  bpm: number;
}

export const initialFreePlay: FreePlayState = { status: "idle", touched: false, hasTake: false, unsaved: false, metronome: false, bpm: 90 };

export const useFreePlay = create<FreePlayState>()(() => initialFreePlay);
