import { Mp3Encoder } from "@breezystack/lamejs";

export interface Mp3Request {
  left: Float32Array;
  right: Float32Array;
  sampleRate: number;
}

const KBPS = 192;
/** Samples in one MP3 frame. */
const FRAME = 1152;

function toPcm(samples: Float32Array): Int16Array {
  return Int16Array.from(samples, (sample) => Math.max(-1, Math.min(1, sample)) * 32767);
}

addEventListener("message", ({ data: { left, right, sampleRate } }: MessageEvent<Mp3Request>) => {
  const encoder = new Mp3Encoder(2, sampleRate, KBPS);
  const parts: BlobPart[] = [];
  for (let i = 0; i < left.length; i += FRAME) {
    parts.push(new Uint8Array(encoder.encodeBuffer(toPcm(left.subarray(i, i + FRAME)), toPcm(right.subarray(i, i + FRAME)))));
  }
  parts.push(new Uint8Array(encoder.flush()));
  postMessage(new Blob(parts, { type: "audio/mpeg" }));
});
