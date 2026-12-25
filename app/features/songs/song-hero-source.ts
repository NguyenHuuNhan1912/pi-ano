import type { StageSource } from "~/components/music/piano-roll/piano-stage";
import { KeyPlayer } from "~/features/piano/key-player";
import { KEY_PLAYING_LEFT, KEY_PLAYING_RIGHT, KEY_PRESSED, KeyStateStore } from "~/features/piano/key-state-store";
import { preview, usePreview } from "~/features/playback/preview";
import type { HandSelection } from "~/services/storage-schema";
import { busiestMoment } from "./note-density";
import type { PianoNote, PianoSong } from "./song-schema";

/** While nothing plays, the notes drift down at this share of the real speed. */
const DRIFT = 0.35;
const LEAD_IN = 3;

/**
 * Drives the piano on the song page. It drifts quietly until the song is
 * played, then follows the sound and lights the keys. `still` keeps the notes
 * in place for reduced motion; the keys light up all the same.
 */
export class SongHeroSource implements StageSource {
  readonly keys = new KeyStateStore();
  hands: HandSelection = "both";
  private readonly player = new KeyPlayer();
  private readonly rest: number;
  private drift = 0;
  private lastFrame = 0;

  constructor(readonly song: PianoSong, private readonly still: boolean) {
    this.rest = busiestMoment(song.notes, 3);
  }

  frame = (): number => {
    const now = performance.now() / 1000;
    const elapsed = Math.min(now - this.lastFrame, 0.1);
    this.lastFrame = now;
    const active = this.isActive();
    if (active) this.drift = preview.getPosition(this.song.slug);
    else if ((this.drift += elapsed * DRIFT) > this.song.duration) this.drift = -LEAD_IN;

    this.keys.begin();
    if (active) this.lightKeys(this.drift);
    for (const midi of this.player.heldKeys) this.keys.add(midi, KEY_PRESSED);
    this.keys.commit();
    return this.still ? this.rest : this.drift;
  };

  isPlaying = () => !this.still && this.isActive();
  noteStates = () => null;
  keyLabels = () => null;
  emphasizes = (note: PianoNote) => this.hands === "both" || note.hand === this.hands;
  press = (midi: number) => void this.player.press(midi);
  release = (midi: number) => this.player.release(midi);
  dispose = () => this.player.releaseAll();

  private isActive() {
    const { slug, status } = usePreview.getState();
    return slug === this.song.slug && (status === "playing" || status === "paused");
  }

  private lightKeys(position: number) {
    for (const note of this.song.notes) {
      if (note.startTime > position) break;
      if (note.startTime + note.duration - 0.04 > position) this.keys.add(note.midi, note.hand === "right" ? KEY_PLAYING_RIGHT : KEY_PLAYING_LEFT);
    }
  }
}
