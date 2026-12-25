import type { Mp3Request } from "./mp3-worker";

const SAMPLE_RATE = 44100;

/** Turns what the browser recorded (WebM or MP4) into an MP3, which plays everywhere. */
export async function toMp3(recording: Blob): Promise<Blob> {
  const audio = await new OfflineAudioContext(2, 1, SAMPLE_RATE).decodeAudioData(await recording.arrayBuffer());
  const left = audio.getChannelData(0);
  const right = audio.getChannelData(audio.numberOfChannels > 1 ? 1 : 0);
  // Off the main thread: a long recording takes seconds to encode.
  const worker = new Worker(new URL("./mp3-worker.ts", import.meta.url), { type: "module" });
  try {
    return await new Promise<Blob>((resolve, reject) => {
      worker.onmessage = ({ data }: MessageEvent<Blob>) => resolve(data);
      worker.onerror = (event) => reject(new Error(event.message || "The MP3 encoder failed"));
      worker.postMessage({ left, right, sampleRate: SAMPLE_RATE } satisfies Mp3Request);
    });
  } finally {
    worker.terminate();
  }
}
