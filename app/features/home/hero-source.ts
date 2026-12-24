import type { StageSource } from "~/components/music/piano-roll/piano-stage";
import { KeyPlayer } from "~/features/piano/key-player";
import { KEY_PLAYING_LEFT, KEY_PLAYING_RIGHT, KEY_PRESSED, KeyStateStore } from "~/features/piano/key-state-store";
import type { PianoSong } from "~/features/songs/song-schema";

const LEAD_IN = 1.5;

/**
 * Drives the home page piano: the song scrolls past in silence, while the keys
 * are real and can be played. `still` freezes it for reduced motion.
 */
export class HeroSource implements StageSource {
  readonly keys = new KeyStateStore();
  private readonly player = new KeyPlayer();
  private elapsed = 0;
  private lastFrame = 0;

  constructor(readonly song: PianoSong, private readonly still: boolean) {}

  frame = (): number => {
    const now = performance.now() / 1000;
    if (!this.still) this.elapsed += Math.min(now - this.lastFrame, 0.1);
    this.lastFrame = now;
    const position = this.still ? 0.01 : (this.elapsed % (this.song.duration + LEAD_IN)) - LEAD_IN;

    this.keys.begin();
    for (const note of this.song.notes) {
      if (note.startTime > position) break;
      if (note.startTime + note.duration - 0.04 > position) this.keys.add(note.midi, note.hand === "right" ? KEY_PLAYING_RIGHT : KEY_PLAYING_LEFT);
    }
    for (const midi of this.player.heldKeys) this.keys.add(midi, KEY_PRESSED);
    this.keys.commit();
    return position;
  };

  isPlaying = () => !this.still;
  noteStates = () => null;
  keyLabels = () => null;
  emphasizes = () => true;
  press = (midi: number) => void this.player.press(midi);
  release = (midi: number) => this.player.release(midi);
  dispose = () => this.player.releaseAll();
}
