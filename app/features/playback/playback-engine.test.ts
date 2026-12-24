import { beforeEach, describe, expect, it, vi } from "vitest";
import type { PianoNote } from "~/features/songs/song-schema";
import { PlaybackEngine } from "./playback-engine";

const note = (midi: number, startTime: number, hand: "left" | "right" = "right"): PianoNote => ({
  id: `${midi}@${startTime}`, pitch: "C4", midi, startTime, duration: 0.5, velocity: 0.7, hand,
});
const song = {
  notes: [note(60, 0), note(64, 1), note(48, 1, "left"), note(67, 2), note(72, 3)],
  duration: 4, bpm: 60, timeSignature: [4, 4] as const,
};

function createAudio(latency = 0) {
  let now = 10;
  const listeners = new Set<() => void>();
  const played: { midi: number; time: number; cancelled: boolean }[] = [];
  const clicks: { time: number; accent: boolean }[] = [];
  return {
    played,
    clicks,
    listeners,
    sounding: () => played.filter((n) => !n.cancelled),
    currentTime: () => now,
    audibleTime: () => now - latency,
    onTick: (listener: () => void) => (listeners.add(listener), () => listeners.delete(listener)),
    play: ({ midi, time }: { midi: number; time: number }) => {
      const entry = { midi, time, cancelled: false };
      played.push(entry);
      // A cancelled note only counts as silent if it had not started yet.
      return { release: () => {}, cancel: () => void (entry.cancelled = time > now) };
    },
    click: (time: number, accent: boolean) => (clicks.push({ time, accent }), { release: () => {}, cancel: () => {} }),
    advance(seconds: number) {
      const end = now + seconds;
      while (now < end - 1e-9) {
        now = Math.min(end, now + 0.05);
        listeners.forEach((listener) => listener());
      }
    },
  };
}

describe("PlaybackEngine", () => {
  let audio: ReturnType<typeof createAudio>;
  let engine: PlaybackEngine;
  beforeEach(() => {
    audio = createAudio();
    engine = new PlaybackEngine(song, audio);
  });

  it("schedules every note at its exact time, once", () => {
    engine.play();
    const origin = audio.currentTime() + 0.06;
    audio.advance(4);
    expect(audio.played.map((n) => n.midi)).toEqual([60, 64, 48, 67, 72]);
    audio.played.forEach((n, i) => expect(n.time - origin).toBeCloseTo(song.notes[i].startTime, 6));
  });

  it("resumes exactly where it paused, without repeating or losing notes", () => {
    engine.play();
    audio.advance(1.5);
    engine.pause();
    const position = engine.getPosition();
    audio.advance(5);
    expect(engine.getPosition()).toBe(position);
    engine.play();
    audio.advance(3);
    expect(audio.sounding().map((n) => n.midi)).toEqual([60, 64, 48, 67, 72]);
  });

  it("cancels a look-ahead note on pause and plays it after resuming", () => {
    engine.play();
    audio.advance(0.95); // Note at 1s is committed but has not sounded.
    expect(audio.played.some((n) => n.midi === 64)).toBe(true);
    engine.pause();
    expect(audio.sounding().map((n) => n.midi)).toEqual([60]);
    engine.play();
    audio.advance(0.5);
    expect(audio.sounding().map((n) => n.midi)).toEqual([60, 64, 48]);
  });

  it("keeps position continuous and notes aligned when the speed changes", () => {
    engine.play();
    audio.advance(1.36);
    const before = engine.getPosition();
    engine.setRate(0.5);
    expect(engine.getPosition()).toBeCloseTo(before, 6);
    const changedAt = audio.currentTime();
    audio.advance(4);
    const third = audio.sounding().find((n) => n.midi === 67)!;
    expect(third.time - changedAt).toBeCloseTo((2 - before) / 0.5, 5);
    expect(audio.sounding().map((n) => n.midi)).toEqual([60, 64, 48, 67, 72]);
  });

  it("subtracts output latency from the visual position", () => {
    audio = createAudio(0.1);
    engine = new PlaybackEngine(song, audio);
    engine.play();
    audio.advance(1.16);
    expect(engine.getPosition()).toBeCloseTo(1.0, 6);
  });

  it("parks on a hold, silences what follows, and continues from there", () => {
    engine.play();
    engine.setHold(1);
    audio.advance(3);
    expect(engine.isWaiting).toBe(true);
    expect(engine.getPosition()).toBe(1);
    expect(audio.played.map((n) => n.midi)).toEqual([60]);
    engine.setHold(2);
    audio.advance(0.5);
    expect(engine.isWaiting).toBe(false);
    expect(engine.getPosition()).toBeCloseTo(1.5, 5);
    expect(audio.played.map((n) => n.midi)).toEqual([60, 64, 48]);
  });

  it("seeks forwards and backwards", () => {
    engine.play();
    engine.seek(2);
    audio.advance(0.5);
    engine.seek(1);
    audio.advance(0.5);
    expect(audio.sounding().map((n) => n.midi)).toEqual([67, 64, 48]);
  });

  it("ends once, then plays again from the start", () => {
    engine.onEnded = vi.fn();
    engine.play();
    audio.advance(6);
    expect(engine.onEnded).toHaveBeenCalledTimes(1);
    expect(engine.isPlaying).toBe(false);
    expect(audio.listeners.size).toBe(0);
    engine.play();
    expect(engine.getPosition()).toBe(0);
  });

  it("loops a section and plays only the notes inside it", () => {
    engine.loop = true;
    engine.setRange({ start: 1, end: 2 });
    engine.restart();
    engine.play();
    audio.advance(3.5);
    expect(audio.sounding().map((n) => n.midi)).toEqual([64, 48, 64, 48]);
  });

  it("skips muted notes", () => {
    engine.shouldSound = (n) => n.hand === "left";
    engine.play();
    audio.advance(4);
    expect(audio.played.map((n) => n.midi)).toEqual([48]);
  });

  it("accents the first beat of each bar", () => {
    engine.metronome = true;
    engine.play();
    audio.advance(4.5);
    expect(audio.clicks.map((c) => c.accent)).toEqual([true, false, false, false]);
  });
});
