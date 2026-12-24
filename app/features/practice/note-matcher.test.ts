import { beforeEach, describe, expect, it } from "vitest";
import type { PianoNote } from "~/features/songs/song-schema";
import { accuracyOf, NOTE_HIT, NOTE_MISSED, NoteMatcher } from "./note-matcher";

const note = (midi: number, startTime: number, hand: "left" | "right" = "right"): PianoNote => ({
  id: `${midi}@${startTime}`, pitch: "C4", midi, startTime, duration: 0.5, velocity: 0.7, hand,
});
const notes = [note(60, 0), note(48, 0, "left"), note(60, 1), note(64, 1), note(67, 2)];
const TOLERANCE = 0.18;

describe("NoteMatcher", () => {
  let matcher: NoteMatcher;
  beforeEach(() => {
    matcher = new NoteMatcher(notes);
    matcher.reset((n) => n.hand === "right", 0, 3);
  });

  it("accepts the right pitch within the tolerance, early or late", () => {
    expect(matcher.press(60, 0.15, TOLERANCE)).toBe("correct");
    expect(matcher.press(60, 0.85, TOLERANCE)).toBe("correct");
    expect(matcher.getStats()).toMatchObject({ correct: 2, wrong: 0, total: 4 });
  });

  it("rejects the right pitch at the wrong time", () => {
    expect(matcher.press(67, 1, TOLERANCE)).toBe("wrong");
  });

  it("rejects the wrong pitch at the right time, and the other hand's notes", () => {
    expect(matcher.press(61, 0, TOLERANCE)).toBe("wrong");
    expect(matcher.press(48, 0, TOLERANCE)).toBe("wrong");
  });

  it("counts each target once", () => {
    expect(matcher.press(60, 0, TOLERANCE)).toBe("correct");
    expect(matcher.press(60, 0.05, TOLERANCE)).toBe("wrong");
  });

  it("asks for the rest of a chord until it is complete", () => {
    matcher.press(60, 0, TOLERANCE);
    matcher.press(64, 1, TOLERANCE);
    const next: number[] = [];
    matcher.forEachNext((n) => next.push(n.midi));
    expect(next).toEqual([60]);
  });

  it("knows the next chord regardless of timing", () => {
    matcher.press(60, 0, TOLERANCE);
    expect([60, 64, 67].map((midi) => matcher.isNext(midi))).toEqual([true, true, false]);
  });

  it("marks targets as missed once their window has passed", () => {
    matcher.press(60, 0, TOLERANCE);
    expect(matcher.sweep(1.1, TOLERANCE)).toBe(0);
    expect(matcher.sweep(1.5, TOLERANCE)).toBe(2);
    expect([...matcher.states]).toEqual([NOTE_HIT, 0, NOTE_MISSED, NOTE_MISSED, 1]);
    expect(accuracyOf(matcher.getStats())).toBeCloseTo(1 / 3);
  });

  it("limits an attempt to the chosen section", () => {
    matcher.reset(() => true, 1, 2);
    expect(matcher.getStats().total).toBe(2);
  });
});
