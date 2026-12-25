import type { Voice, VoiceRequest } from "~/features/audio/voices";
import type { Hand, PianoNote } from "~/features/songs/song-schema";
import { firstNoteFrom } from "./note-index";

/** What playback needs from the audio engine; faked in tests. */
export interface AudioPort {
  currentTime: () => number;
  audibleTime: () => number;
  onTick: (listener: () => void) => () => void;
  play: (request: VoiceRequest & { hand: Hand }) => Voice | null;
  click: (time: number, accent: boolean) => Voice | null;
}

export interface PlayableSong {
  notes: readonly PianoNote[];
  duration: number;
  bpm: number;
  timeSignature: readonly [number, number];
}

export interface PlaybackRange {
  start: number;
  end: number;
}

interface Scheduled {
  voice: Voice;
  startsAt: number;
  endsAt: number;
  /** Position to go back to if this is cancelled before it sounds. */
  noteIndex: number | null;
  beatIndex: number | null;
}

/** How far ahead audio is committed. Must exceed the tick interval (50 ms). */
const LOOKAHEAD = 0.18;
const START_DELAY = 0.06;
/** Lets the last notes ring before the song counts as finished. */
const TAIL = 0.8;
const EPSILON = 1e-4;

/**
 * Plays a song against the audio clock.
 *
 * Position is never accumulated: it is always derived from the audio clock and
 * one anchor (`anchorPosition` was at the target line at `anchorTime`). The
 * piano roll, keyboard and progress bar all read `getPosition()`, so nothing
 * can drift apart.
 */
export class PlaybackEngine {
  private playing = false;
  private anchorPosition = 0;
  private anchorTime = 0;
  private rate = 1;
  private hold: number | null = null;
  private range: PlaybackRange;
  private nextNote = 0;
  private nextBeat = 0;
  private scheduled: Scheduled[] = [];
  private stopTicking: (() => void) | null = null;

  metronome = false;
  loop = false;
  /** Seconds of empty run-up before the range starts. */
  leadIn = 0;
  shouldSound: (note: PianoNote) => boolean = () => true;
  onEnded: () => void = () => {};
  onLoop: () => void = () => {};

  constructor(private readonly song: PlayableSong, private readonly audio: AudioPort) {
    this.range = { start: 0, end: song.duration };
  }

  get isPlaying(): boolean {
    return this.playing;
  }

  /** True while the clock is parked on a note the player still has to find. */
  get isWaiting(): boolean {
    return this.playing && this.hold !== null && this.positionAt(this.audio.audibleTime()) >= this.hold;
  }

  getRange(): PlaybackRange {
    return this.range;
  }

  /** Song position in seconds; negative during the run-up. */
  getPosition(): number {
    if (!this.playing) return this.anchorPosition;
    const position = Math.min(this.positionAt(this.audio.audibleTime()), this.range.end + TAIL * this.rate);
    return this.hold === null ? position : Math.min(position, this.hold);
  }

  play() {
    if (this.playing) return;
    if (this.anchorPosition >= this.range.end - EPSILON) this.moveTo(this.range.start - this.leadIn);
    this.playing = true;
    this.anchorTime = this.audio.currentTime() + START_DELAY;
    this.stopTicking = this.audio.onTick(() => this.pump());
    this.pump();
  }

  pause() {
    if (!this.playing) return;
    const position = Math.min(this.getPosition(), this.range.end);
    this.playing = false;
    this.stopTicking?.();
    this.stopTicking = null;
    this.moveTo(position);
  }

  seek(position: number) {
    this.moveTo(position);
    if (this.playing) this.pump();
  }

  restart() {
    this.seek(this.range.start - this.leadIn);
  }

  setRate(rate: number) {
    if (rate === this.rate) return;
    this.rebase(this.getPosition());
    this.rate = rate;
    this.pump();
  }

  setRange(range: PlaybackRange | null) {
    this.range = range ?? { start: 0, end: this.song.duration };
  }

  /** Stops the clock at `position` until the hold is moved or lifted. */
  setHold(position: number | null) {
    if (position === this.hold) return;
    if (this.isWaiting) {
      this.anchorPosition = this.hold!;
      this.anchorTime = this.audio.audibleTime();
    }
    this.hold = position;
    this.pump();
  }

  /** Applies changes to `shouldSound` or `metronome` straight away. */
  refresh() {
    if (this.playing) this.rebase(this.getPosition());
    this.pump();
  }

  dispose() {
    this.pause();
    this.cancelAll();
    this.onEnded = this.onLoop = () => {};
  }

  private positionAt(time: number): number {
    return this.anchorPosition + Math.max(0, time - this.anchorTime) * this.rate;
  }

  private timeAt(position: number): number {
    return this.anchorTime + (position - this.anchorPosition) / this.rate;
  }

  private beatLength(): number {
    return (60 / this.song.bpm) * (4 / this.song.timeSignature[1]);
  }

  private moveTo(position: number) {
    this.cancelAll();
    this.hold = null;
    this.anchorPosition = position;
    this.anchorTime = this.audio.currentTime() + START_DELAY;
    this.nextNote = firstNoteFrom(this.song.notes, Math.max(position, this.range.start) - EPSILON);
    this.nextBeat = Math.ceil(position / this.beatLength() - EPSILON);
  }

  /** Re-anchors at the current position, keeping notes that already sound. */
  private rebase(position: number) {
    const now = this.audio.currentTime();
    if (this.playing && this.anchorTime > now) return this.moveKeepingHold(position);
    this.scheduled = this.scheduled.filter((item) => {
      if (item.startsAt <= now) return true;
      item.voice.cancel();
      if (item.noteIndex !== null) this.nextNote = Math.min(this.nextNote, item.noteIndex);
      if (item.beatIndex !== null) this.nextBeat = Math.min(this.nextBeat, item.beatIndex);
      return false;
    });
    this.anchorPosition = position;
    this.anchorTime = this.audio.audibleTime();
  }

  private moveKeepingHold(position: number) {
    const hold = this.hold;
    this.moveTo(position);
    this.hold = hold;
  }

  private cancelAll() {
    const now = this.audio.currentTime();
    for (const { voice, endsAt } of this.scheduled) if (endsAt > now) voice.cancel();
    this.scheduled = [];
  }

  /** Commits everything that starts within the look-ahead window. */
  private pump() {
    if (!this.playing) return;
    const now = this.audio.currentTime();
    const limit = Math.min(this.positionAt(now + LOOKAHEAD), this.hold ?? Infinity, this.range.end) - EPSILON;
    this.scheduled = this.scheduled.filter((item) => item.endsAt > now);

    const { notes } = this.song;
    while (this.nextNote < notes.length && notes[this.nextNote].startTime < limit) {
      const note = notes[this.nextNote];
      if (this.shouldSound(note)) this.scheduleNote(note, this.nextNote);
      this.nextNote++;
    }
    this.scheduleBeats(limit);

    if (this.getPosition() >= this.range.end + TAIL * this.rate - EPSILON) this.finish();
  }

  private scheduleNote(note: PianoNote, noteIndex: number) {
    const startsAt = this.timeAt(note.startTime);
    const endsAt = startsAt + note.duration / this.rate;
    const voice = this.audio.play({ midi: note.midi, velocity: note.velocity, hand: note.hand, time: startsAt });
    if (!voice) return;
    voice.release(endsAt);
    this.scheduled.push({ voice, startsAt, endsAt, noteIndex, beatIndex: null });
  }

  private scheduleBeats(limit: number) {
    const length = this.beatLength();
    while (this.nextBeat * length < limit) {
      if (this.metronome) {
        const startsAt = this.timeAt(this.nextBeat * length);
        const voice = this.audio.click(startsAt, this.nextBeat % this.song.timeSignature[0] === 0);
        if (voice) this.scheduled.push({ voice, startsAt, endsAt: startsAt + 0.06, noteIndex: null, beatIndex: this.nextBeat });
      }
      this.nextBeat++;
    }
  }

  private finish() {
    if (this.loop) {
      this.restart();
      this.onLoop();
      return;
    }
    this.pause();
    this.onEnded();
  }
}
