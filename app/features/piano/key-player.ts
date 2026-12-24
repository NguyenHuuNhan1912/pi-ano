import { audioEngine } from "~/features/audio/audio-engine";
import type { Voice } from "~/features/audio/voices";

export const KEY_VELOCITY = 0.75;

/** Sounds the keys the user holds down; any number at once. */
export class KeyPlayer {
  private readonly held = new Map<number, Voice | null>();

  get heldKeys(): Iterable<number> {
    return this.held.keys();
  }

  /** False if the key is already down. */
  press(midi: number): boolean {
    if (this.held.has(midi)) return false;
    this.held.set(midi, null);
    const start = () => {
      const voice = audioEngine.play({ midi, velocity: KEY_VELOCITY, time: audioEngine.currentTime() });
      this.held.set(midi, voice);
    };
    if (audioEngine.isRunning) {
      start();
    } else {
      // First touch of the session: sound the key as soon as audio is allowed.
      const startIfStillHeld = () => {
        if (this.held.get(midi) === null) start();
      };
      audioEngine.unlock().then(startIfStillHeld, () => {});
    }
    audioEngine.prepare().catch(() => {});
    return true;
  }

  release(midi: number) {
    this.held.get(midi)?.release(audioEngine.currentTime());
    this.held.delete(midi);
  }

  releaseAll() {
    for (const midi of [...this.held.keys()]) this.release(midi);
  }
}
