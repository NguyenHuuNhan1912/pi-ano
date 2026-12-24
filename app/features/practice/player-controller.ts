import type { audioEngine } from "~/features/audio/audio-engine";
import { updateKeyLabels } from "~/features/piano/key-labels";
import { baseFor, clampBase, type KeyLayout } from "~/features/piano/key-map";
import { KeyPlayer } from "~/features/piano/key-player";
import {
  KEY_CORRECT,
  KEY_NEXT_LEFT,
  KEY_NEXT_RIGHT,
  KEY_PLAYING_LEFT,
  KEY_PLAYING_RIGHT,
  KEY_PRESSED,
  KEY_WRONG,
  KeyStateStore,
} from "~/features/piano/key-state-store";
import { firstNoteFrom, longestDuration } from "~/features/playback/note-index";
import { PlaybackEngine, type PlaybackRange } from "~/features/playback/playback-engine";
import type { PianoNote, PianoSong } from "~/features/songs/song-schema";
import type { HandSelection, PlaybackMode } from "~/services/storage-schema";
import { initialPlayerState, usePlayerStore, type FeedbackKind } from "~/stores/player-store";
import { accuracyOf, NoteMatcher } from "./note-matcher";
import { PracticeTimer } from "./practice-timer";
import { recordAttempt } from "./session-recorder";

/** Allowed timing error in real seconds, before and after the target. */
const TOLERANCE = 0.18;
const FLASH_MS = 260;
const LEAD_IN = 1.8;

export interface PlayerOptions {
  mode: PlaybackMode;
  hands: HandSelection;
  speed: number;
  autoPause: boolean;
  followOctave: boolean;
  layout: KeyLayout;
}

/**
 * Runs one song in the player: connects the clock, the note matcher, the
 * player's own key presses and the visual key states. React only calls its
 * methods and reads the stores it writes to.
 */
export class PlayerController {
  readonly keys = new KeyStateStore();
  readonly matcher: NoteMatcher;
  private readonly engine: PlaybackEngine;
  private readonly longest: number;
  private readonly timer = new PracticeTimer();
  private readonly player = new KeyPlayer();
  private readonly correctUntil = new Float64Array(128);
  private readonly wrongUntil = new Float64Array(128);
  private readonly labels: string[] = [];
  /** Window the labels were worked out for; null when they are out of date. */
  private labelsBase: number | null = null;
  private attemptFrom = 0;
  private playRequest = 0;
  private feedbackId = 0;

  constructor(
    readonly song: PianoSong,
    private readonly audio: typeof audioEngine,
    private options: PlayerOptions,
    startAt = 0,
  ) {
    usePlayerStore.setState(initialPlayerState, true);
    this.matcher = new NoteMatcher(song.notes);
    this.longest = longestDuration(song.notes);
    this.engine = new PlaybackEngine(song, audio);
    this.engine.leadIn = LEAD_IN;
    this.engine.onEnded = () => this.handleEnded();
    this.engine.onLoop = () => {
      this.saveAttempt(this.engine.getRange().end, true);
      this.beginAttempt(this.engine.getRange().start);
    };
    this.applyOptions(options);
    this.jumpTo(Math.min(startAt, song.duration - 1));
    this.followNext(true);
  }

  // --- Transport

  toggle() {
    if (usePlayerStore.getState().status === "paused") void this.play();
    else this.pause();
  }

  async play() {
    const request = ++this.playRequest;
    usePlayerStore.setState({ status: "loading", result: null });
    try {
      await this.audio.prepare();
    } catch (error) {
      console.error("Audio could not start", error);
      if (request === this.playRequest) usePlayerStore.setState({ status: "paused" });
      return;
    }
    // Paused, closed or restarted while the piano was still loading.
    if (request !== this.playRequest) return;
    if (this.engine.getPosition() >= this.engine.getRange().end - 0.01) this.jumpTo(this.engine.getRange().start);
    this.engine.play();
    this.timer.touch();
    this.updateHold();
    usePlayerStore.setState({ status: "playing" });
  }

  pause() {
    this.playRequest++;
    this.engine.pause();
    usePlayerStore.setState({ status: "paused", waiting: false });
  }

  restart() {
    this.saveAttempt(this.engine.getPosition(), false);
    this.jumpTo(this.engine.getRange().start);
    usePlayerStore.setState({ result: null });
  }

  seek(position: number) {
    const { start, end } = this.engine.getRange();
    this.saveAttempt(this.engine.getPosition(), false);
    this.jumpTo(Math.max(start, Math.min(position, end - 0.1)), false);
    usePlayerStore.setState({ result: null });
  }

  getPosition(): number {
    return this.engine.getPosition();
  }

  isPlaying = (): boolean => this.engine.isPlaying;
  isWatching = (): boolean => this.options.mode === "watch";
  noteStates = (): Uint8Array => this.matcher.states;
  keyLabels = (): readonly string[] | null => (this.options.mode === "watch" ? null : this.labels);
  emphasizes = (note: PianoNote): boolean => this.options.mode === "watch" || this.isTarget(note);

  // --- Options

  setOptions(options: PlayerOptions) {
    const previous = this.options;
    const newAttempt = options.mode !== previous.mode || options.hands !== previous.hands;
    if (newAttempt) this.saveAttempt(this.engine.getPosition(), false);
    this.applyOptions(options);
    if (newAttempt) {
      this.pause();
      this.jumpTo(this.engine.getRange().start);
      usePlayerStore.setState({ result: null });
    }
    if (options.layout !== previous.layout) this.followNext(true);
    this.updateHold();
  }

  setRange(range: PlaybackRange | null) {
    this.saveAttempt(this.engine.getPosition(), false);
    this.engine.setRange(range);
    usePlayerStore.setState({ range, result: null });
    this.applyOptions(this.options);
    this.jumpTo(this.engine.getRange().start);
  }

  setMetronome(metronome: boolean) {
    usePlayerStore.setState({ metronome });
    this.engine.metronome = metronome;
    this.engine.refresh();
  }

  setAccompaniment(accompaniment: boolean) {
    usePlayerStore.setState({ accompaniment });
    this.engine.refresh();
  }

  shiftOctave(direction: 1 | -1) {
    usePlayerStore.setState((state) => ({ baseMidi: clampBase(state.baseMidi + direction * 12) }));
  }

  /** Whether the player, rather than the app, is meant to play this note. */
  isTarget(note: PianoNote): boolean {
    const { mode, hands } = this.options;
    return mode !== "watch" && (hands === "both" || hands === note.hand);
  }

  // --- The player's own keys

  press = (midi: number) => {
    if (!this.player.press(midi)) return;
    this.timer.touch();
    this.judge(midi);
  };

  release = (midi: number) => this.player.release(midi);

  releaseAll() {
    this.player.releaseAll();
  }

  private judge(midi: number) {
    if (this.options.mode === "watch" || !this.engine.isPlaying) return;
    const position = this.engine.getPosition();
    const tolerance = TOLERANCE * this.options.speed;
    if (position < this.attemptFrom - tolerance) return;

    // While learning, the lit key pressed ahead of time is a rhythm slip, not a wrong note.
    const next = this.matcher.nextPending();
    if (this.options.mode === "learn" && next !== -1 && this.song.notes[next].startTime > position + tolerance && this.matcher.isNext(midi)) {
      this.publishStats("early");
      return;
    }

    const verdict = this.matcher.press(midi, position, tolerance);
    (verdict === "correct" ? this.correctUntil : this.wrongUntil)[midi] = performance.now() + FLASH_MS;
    this.publishStats(verdict);
    this.updateHold();
  }

  // --- Frame loop

  /** Advances everything visual by one frame and returns the song position. */
  frame(): number {
    const position = this.engine.getPosition();
    const waiting = this.engine.isWaiting;
    const playing = this.engine.isPlaying;
    this.timer.frame(playing, waiting);

    if (playing) {
      if (this.options.mode !== "watch" && !this.waitsForPlayer()) this.sweep(position);
      if (waiting !== usePlayerStore.getState().waiting) usePlayerStore.setState({ waiting });
      this.followNext();
    }
    this.updateKeys(position, playing);
    this.refreshLabels();
    return position;
  }

  dispose() {
    this.saveAttempt(this.engine.getPosition(), false);
    this.playRequest++;
    this.engine.dispose();
    this.releaseAll();
  }

  /** Saves what has been played so far, e.g. before the page goes away. */
  save() {
    if (this.saveAttempt(this.engine.getPosition(), false)) this.beginAttempt(this.engine.getPosition());
  }

  // --- Internals

  private refreshLabels() {
    const { baseMidi } = usePlayerStore.getState();
    if (baseMidi === this.labelsBase) return;
    this.labelsBase = baseMidi;
    updateKeyLabels(this.options.layout, this.labels, this.song.notes, this.matcher.states, baseMidi, this.follows());
  }

  /** A layout with a home never moves, short of notes it cannot reach. */
  private follows(): boolean {
    return this.options.followOctave || this.options.layout.home !== null;
  }

  private waitsForPlayer(): boolean {
    return this.options.mode === "learn" && this.options.autoPause;
  }

  private applyOptions(options: PlayerOptions) {
    this.options = options;
    this.labelsBase = null;
    this.engine.setRate(options.speed);
    this.engine.shouldSound = (note) =>
      !this.isTarget(note) && (options.mode === "watch" || usePlayerStore.getState().accompaniment);
    // Practice mode plays a section once and then shows the result.
    this.engine.loop = usePlayerStore.getState().range !== null && options.mode !== "practice";
  }

  private jumpTo(position: number, leadIn = true) {
    this.engine.seek(leadIn ? position - LEAD_IN * this.options.speed : position);
    this.beginAttempt(position);
  }

  private beginAttempt(from: number) {
    this.attemptFrom = Math.max(0, from);
    this.matcher.reset((note) => this.isTarget(note), from, this.engine.getRange().end);
    this.timer.reset();
    usePlayerStore.setState({ stats: this.matcher.getStats(), feedback: null, waiting: false });
    this.updateHold();
    this.labelsBase = null;
    this.followNext();
  }

  private saveAttempt(to: number, finished: boolean): boolean {
    const { mode, hands, speed } = this.options;
    const stats = this.matcher.getStats();
    return recordAttempt({ song: this.song, mode, hands, speed, stats, seconds: this.timer.seconds, from: this.attemptFrom, to, finished });
  }

  private handleEnded() {
    usePlayerStore.setState({ status: "paused", waiting: false });
    if (this.options.mode === "watch") return;
    this.sweep(Infinity);
    const { end } = this.engine.getRange();
    const stats = this.matcher.getStats();
    this.saveAttempt(end, true);
    usePlayerStore.setState({
      result: {
        ...stats,
        accuracy: accuracyOf(stats),
        durationSeconds: this.timer.seconds,
        completed: usePlayerStore.getState().range === null && this.attemptFrom === 0,
      },
    });
  }

  private sweep(position: number) {
    if (this.matcher.sweep(position, TOLERANCE * this.options.speed)) this.publishStats("missed");
  }

  private publishStats(kind: FeedbackKind) {
    usePlayerStore.setState({ stats: this.matcher.getStats(), feedback: { kind, id: ++this.feedbackId } });
  }

  private updateHold() {
    const next = this.waitsForPlayer() ? this.matcher.nextPending() : -1;
    this.engine.setHold(next === -1 ? null : this.song.notes[next].startTime);
  }

  /** Keeps the computer-keyboard window over the notes that come next. */
  private followNext(force = false) {
    if (!force && !this.follows()) return;
    let next = this.matcher.nextPending();
    if (this.options.mode === "watch") {
      const { notes } = this.song;
      next = firstNoteFrom(notes, this.engine.getPosition());
      while (next < notes.length && notes[next].hand === "left") next++;
      if (next === notes.length) next = -1;
    }
    if (next === -1) return;
    const { baseMidi } = usePlayerStore.getState();
    const target = baseFor(this.options.layout, this.song.notes[next].midi, baseMidi);
    if (target !== baseMidi) usePlayerStore.setState({ baseMidi: target });
  }

  private updateKeys(position: number, playing: boolean) {
    const { keys, song } = this;
    keys.begin();
    if (playing) {
      const { notes } = song;
      for (let i = firstNoteFrom(notes, position - this.longest); i < notes.length && notes[i].startTime <= position; i++) {
        const note = notes[i];
        // Leave a short gap so repeated notes visibly re-strike.
        if (note.startTime + note.duration - 0.04 <= position || this.isTarget(note)) continue;
        keys.add(note.midi, note.hand === "right" ? KEY_PLAYING_RIGHT : KEY_PLAYING_LEFT);
      }
    }
    if (this.options.mode === "learn") this.matcher.forEachNext(this.addNextKey);
    for (const midi of this.player.heldKeys) keys.add(midi, KEY_PRESSED);
    const now = performance.now();
    for (let midi = 21; midi <= 108; midi++) {
      if (this.correctUntil[midi] > now) keys.add(midi, KEY_CORRECT);
      if (this.wrongUntil[midi] > now) keys.add(midi, KEY_WRONG);
    }
    keys.commit();
  }

  private addNextKey = (note: PianoNote) => {
    this.keys.add(note.midi, note.hand === "right" ? KEY_NEXT_RIGHT : KEY_NEXT_LEFT, note.finger);
  };
}
