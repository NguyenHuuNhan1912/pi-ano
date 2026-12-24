import type { StageSource } from "~/components/music/piano-roll/piano-stage";
import type { Trail } from "~/components/music/piano-roll/trail-renderer";
import type { audioEngine } from "~/features/audio/audio-engine";
import { createImportedSong, expandImportedSong, MAX_NOTES, MAX_SECONDS, type ImportedSong } from "~/features/import/build-song";
import { clampBase } from "~/features/piano/key-map";
import { KEY_VELOCITY, KeyPlayer } from "~/features/piano/key-player";
import { KEY_PLAYING_RIGHT, KEY_PRESSED, KeyStateStore } from "~/features/piano/key-state-store";
import { PlaybackEngine } from "~/features/playback/playback-engine";
import type { PianoSong } from "~/features/songs/song-schema";
import { initialFreePlay, useFreePlay } from "~/stores/free-play-store";
import { initialPlayerState, usePlayerStore } from "~/stores/player-store";
import { TakeRecorder } from "./take-recorder";

const TIME_SIGNATURE: [number, number] = [4, 4];
/** How long a trail stays on screen after its key is released. */
const TRAIL_SECONDS = 4;

const seconds = () => performance.now() / 1000;
const barLength = (bpm: number) => (60 / bpm) * TIME_SIGNATURE[0];

/** An open piano: no song and no score, but what is played can be recorded. */
export class FreePlayController implements StageSource {
  readonly song = null;
  readonly keys = new KeyStateStore();
  readonly trails: Trail[] = [];
  private readonly player = new KeyPlayer();
  private readonly sounding = new Map<number, Trail>();
  private clock = 0;
  private recorder: TakeRecorder | null = null;
  private take: ImportedSong | null = null;
  private replay: PlaybackEngine | null = null;
  private replaySong: PianoSong | null = null;
  private replayed = new Map<number, Trail>();
  private beat: PlaybackEngine | null = null;
  private request = 0;

  constructor(private readonly audio: typeof audioEngine) {
    usePlayerStore.setState(initialPlayerState, true);
    useFreePlay.setState(initialFreePlay, true);
  }

  // --- Playing

  press = (midi: number) => {
    if (!this.player.press(midi)) return;
    const now = seconds();
    if (!useFreePlay.getState().touched) useFreePlay.setState({ touched: true });
    this.sounding.set(midi, this.addTrail(midi, now));
    if (!this.recorder) return;
    const bar = barLength(useFreePlay.getState().bpm);
    const position = this.beat?.isPlaying ? Math.max(0, this.beat.getPosition()) : 0;
    this.recorder.press(midi, KEY_VELOCITY, now, position % bar, bar);
    if (!useFreePlay.getState().unsaved) useFreePlay.setState({ unsaved: true });
    if (this.recorder.notes.length >= MAX_NOTES) this.stop();
  };

  release = (midi: number) => {
    const now = seconds();
    this.player.release(midi);
    this.recorder?.release(midi, now);
    const trail = this.sounding.get(midi);
    if (trail) trail.end = now;
    this.sounding.delete(midi);
  };

  shiftOctave(direction: 1 | -1) {
    usePlayerStore.setState((state) => ({ baseMidi: clampBase(state.baseMidi + direction * 12) }));
  }

  // --- Recording

  /** Space: stops whatever is running, else replays the take or records one. */
  toggle() {
    const { status, hasTake } = useFreePlay.getState();
    if (status !== "idle") this.stop();
    else if (hasTake) void this.playTake();
    else this.record();
  }

  /** Replaces the current take. */
  record() {
    this.stop();
    this.take = null;
    this.recorder = new TakeRecorder();
    useFreePlay.setState({ status: "recording", hasTake: false, unsaved: false });
  }

  stop() {
    this.request++;
    this.replay?.dispose();
    this.replay = null;
    this.endReplayTrails();
    if (this.recorder) {
      const notes = this.recorder.finish(seconds());
      this.recorder = null;
      if (notes.length) {
        const { bpm } = useFreePlay.getState();
        const track = { name: "", piano: true, averageMidi: 0, notes };
        this.take = createImportedSong({ tracks: [track], bpm, timeSignature: TIME_SIGNATURE, tempoChanges: false }, ["split"], "-", "", true);
      }
    }
    useFreePlay.setState({ status: "idle", hasTake: this.take !== null });
    this.updateBeat();
  }

  async playTake() {
    if (!this.take) return;
    this.stop();
    const request = this.request;
    const song = expandImportedSong(this.take);
    await this.audio.prepare();
    if (request !== this.request) return;
    this.replay = new PlaybackEngine(song, this.audio);
    this.replay.metronome = useFreePlay.getState().metronome;
    this.replay.onEnded = () => this.stop();
    this.replaySong = song;
    this.beat?.pause();
    this.replay.play();
    useFreePlay.setState({ status: "playing" });
  }

  /** The take, named and ready to be stored. */
  named(title: string): ImportedSong | null {
    return this.take && { ...this.take, title };
  }

  /** Seconds recorded or replayed so far. */
  getElapsed(): number {
    if (this.recorder) return this.recorder.elapsed(seconds());
    return Math.max(0, this.replay?.getPosition() ?? 0);
  }

  // --- Metronome

  setMetronome(metronome: boolean) {
    useFreePlay.setState({ metronome });
    if (this.replay) {
      this.replay.metronome = metronome;
      this.replay.refresh();
    } else {
      this.updateBeat();
    }
  }

  setBpm(bpm: number) {
    useFreePlay.setState({ bpm });
    this.beat?.dispose();
    this.beat = null;
    if (!this.replay) this.updateBeat();
  }

  private updateBeat() {
    const { metronome, bpm } = useFreePlay.getState();
    if (!metronome) {
      this.beat?.dispose();
      this.beat = null;
      return;
    }
    if (this.beat?.isPlaying) return;
    // A song without notes or end: only its beats are heard.
    const beat = (this.beat ??= new PlaybackEngine({ notes: [], duration: Infinity, bpm, timeSignature: TIME_SIGNATURE }, this.audio));
    beat.metronome = true;
    this.audio.unlock().then(() => {
      if (this.beat === beat && !this.replay) beat.play();
    }, () => {});
  }

  // --- Frame loop

  frame = (): number => {
    const now = seconds();
    if (this.recorder && this.recorder.elapsed(now) >= MAX_SECONDS) this.stop();
    this.followReplay(now);
    // The clock rests while nothing is on screen, so nothing is redrawn.
    if (this.trails.length) this.clock = now;
    while (this.trails.length && now - (this.trails[0].end ?? now) > TRAIL_SECONDS) this.trails.shift();

    this.keys.begin();
    for (const midi of this.replayed.keys()) this.keys.add(midi, KEY_PLAYING_RIGHT);
    for (const midi of this.player.heldKeys) this.keys.add(midi, KEY_PRESSED | KEY_PLAYING_RIGHT);
    this.keys.commit();
    return this.clock;
  };

  isPlaying = () => this.trails.length > 0;
  noteStates = () => null;
  keyLabels = () => null;
  emphasizes = () => true;

  dispose() {
    this.request++;
    this.recorder = null;
    this.replay?.dispose();
    this.beat?.dispose();
    this.beat = null;
    this.player.releaseAll();
    useFreePlay.setState(initialFreePlay, true);
  }

  private addTrail(midi: number, start: number): Trail {
    const trail: Trail = { midi, start, end: null };
    this.trails.push(trail);
    return trail;
  }

  private followReplay(now: number) {
    if (!this.replay?.isPlaying || !this.replaySong) return;
    const position = this.replay.getPosition();
    const active = new Set<number>();
    for (const note of this.replaySong.notes) {
      if (note.startTime > position) break;
      // A short gap makes repeated notes visibly re-strike.
      if (note.startTime + note.duration - 0.03 > position) active.add(note.midi);
    }
    for (const [midi, trail] of this.replayed) {
      if (active.has(midi)) continue;
      trail.end = now;
      this.replayed.delete(midi);
    }
    for (const midi of active) if (!this.replayed.has(midi)) this.replayed.set(midi, this.addTrail(midi, now));
  }

  private endReplayTrails() {
    const now = seconds();
    for (const trail of this.replayed.values()) trail.end = now;
    this.replayed.clear();
  }
}
