import { create } from "zustand";
import type { InstrumentId } from "~/services/storage-schema";
import { audioEngine } from "./audio-engine";
import type { Voice } from "./voices";

/** The instrument being tried out, if any. */
export const useAudition = create<{ instrument: InstrumentId | null }>()(() => ({ instrument: null }));

const PHRASE = [60, 64, 67, 72, 76];
const STEP = 0.17;
const RING = 1.1;

let voices: (Voice | null)[] = [];
let timer = 0;
let request = 0;

function stop() {
  request++;
  window.clearTimeout(timer);
  for (const voice of voices) voice?.cancel();
  voices = [];
  if (useAudition.getState().instrument) useAudition.setState({ instrument: null });
}

/** Plays a short phrase on an instrument without choosing it. */
async function toggle(instrument: InstrumentId) {
  const wasPlaying = useAudition.getState().instrument === instrument;
  stop();
  if (wasPlaying) return;
  const current = request;
  useAudition.setState({ instrument });
  try {
    await audioEngine.prepare(instrument);
  } catch (error) {
    console.error("Audition failed", error);
    if (current === request) stop();
    return;
  }
  if (current !== request) return;
  const start = audioEngine.currentTime() + 0.05;
  const end = PHRASE.length * STEP + RING;
  voices = PHRASE.map((midi, index) => audioEngine.play({ midi, velocity: 0.7, time: start + index * STEP }, instrument));
  for (const voice of voices) voice?.release(start + end - 0.4);
  timer = window.setTimeout(stop, end * 1000);
}

export const audition = { toggle, stop };
