import { create } from "zustand";
import { audioEngine } from "~/features/audio/audio-engine";
import { listening, useListeningStatus } from "~/features/playback/listening";
import { toMp3 } from "./to-mp3";

export interface FinishedRecording {
  url: string;
  fileName: string;
  /** Seconds. */
  length: number;
}

interface RecordingState {
  phase: "idle" | "recording" | "preparing" | "ready";
  finished: FinishedRecording | null;
  failed: boolean;
}

const IDLE: RecordingState = { phase: "idle", finished: null, failed: false };

export const useRecording = create<RecordingState>()(() => IDLE);

/** Lets the last notes and the room die away before the recording ends. */
const TAIL_MS = 1200;
/** Longer ones could run out of memory while they are being prepared. */
const MAX_SECONDS = 20 * 60;

let recorder: MediaRecorder | null = null;
let name = "";
/** Seconds recorded before the current stretch, and when that began (ms). */
let recorded = 0;
let since: number | null = null;
let session = 0;

const getLength = () => recorded + (since === null ? 0 : (performance.now() - since) / 1000);

function setRunning(running: boolean) {
  if (!recorder || running === (since !== null)) return;
  if (running) {
    if (recorder.state === "paused") recorder.resume();
    since = performance.now();
  } else {
    recorded = getLength();
    since = null;
    recorder.pause();
  }
}

/** Skips the silence while the music is paused or a song is loading. */
function followMusic() {
  if (useRecording.getState().phase !== "recording") return;
  const { status, failed } = useListeningStatus.getState();
  if (status === "playing" && listening.isReady()) setRunning(true);
  // A song that just ended goes idle; its last notes still belong to the recording.
  else if (status !== "idle" || failed) setRunning(false);
}
useListeningStatus.subscribe(followMusic);

function stopRecorder(target: MediaRecorder): Promise<void> {
  if (target.state === "inactive") return Promise.resolve();
  return new Promise((resolve) => {
    target.addEventListener("stop", () => resolve(), { once: true });
    target.stop();
  });
}

function reset() {
  session++;
  const { finished } = useRecording.getState();
  if (finished) URL.revokeObjectURL(finished.url);
  if (recorder && recorder.state !== "inactive") recorder.stop();
  recorder = null;
  recorded = 0;
  since = null;
  useRecording.setState(IDLE);
}

let chunks: Blob[] = [];

async function start(slug: string) {
  reset();
  const current = session;
  try {
    const stream = await audioEngine.recordingStream();
    if (current !== session) return;
    const own: Blob[] = [];
    chunks = own;
    name = slug;
    recorder = new MediaRecorder(stream, { audioBitsPerSecond: 256_000 });
    recorder.addEventListener("dataavailable", ({ data }) => {
      own.push(data);
      if (current === session && getLength() > MAX_SECONDS) void finish();
    });
    recorder.start(1000);
    recorder.pause();
    useRecording.setState({ phase: "recording" });
    followMusic();
  } catch (error) {
    console.error("Recording failed", error);
    reset();
    useRecording.setState({ failed: true });
  }
}

/** Ends the recording, stops the music and makes a file of it. */
async function finish() {
  if (!recorder || useRecording.getState().phase !== "recording") return;
  const current = session;
  const target = recorder;
  const sounding = since !== null;
  if (!sounding && recorded === 0) return reset();
  useRecording.setState({ phase: "preparing" });
  listening.pause();
  if (sounding) await new Promise((resolve) => setTimeout(resolve, TAIL_MS));
  if (current !== session) return;
  const length = getLength();
  await stopRecorder(target);
  if (current !== session) return;
  const raw = new Blob(chunks, { type: target.mimeType });
  let file = raw;
  let extension = target.mimeType.includes("mp4") ? "m4a" : "webm";
  try {
    file = await toMp3(raw);
    extension = "mp3";
  } catch (error) {
    // Still a good recording, only in the browser's own format.
    console.warn("Could not make an MP3, keeping the original recording.", error);
  }
  if (current !== session) return;
  useRecording.setState({ phase: "ready", finished: { url: URL.createObjectURL(file), fileName: `${name}-pi-ano.${extension}`, length } });
}

/** Records what the listening page plays, instrument changes included. */
export const recording = {
  isSupported: (): boolean => typeof MediaRecorder !== "undefined",
  isActive: (): boolean => useRecording.getState().phase === "recording",
  start,
  finish,
  /** Throws the recording away, finished or not. */
  discard: reset,
  getLength,
};
