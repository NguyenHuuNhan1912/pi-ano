import { describe, expect, it } from "vitest";
import { busiestMoment, noteDensity } from "./note-density";
import type { PianoNote } from "./song-schema";

const at = (startTime: number): PianoNote => ({ id: String(startTime), pitch: "C4", midi: 60, startTime, duration: 0.1, velocity: 0.5, hand: "right" });

describe("noteDensity", () => {
  it("scales the busiest slice to 1 and leaves silence at 0", () => {
    const density = noteDensity([at(0), at(0.2), at(0.4), at(9.9)], 10, 10);
    expect(density).toHaveLength(10);
    expect(density[0]).toBe(1);
    expect(density[5]).toBe(0);
    expect(density[9]).toBeGreaterThan(0);
  });

  it("does not divide by zero without notes", () => {
    expect(noteDensity([], 10, 3)).toEqual([0, 0, 0]);
  });
});

describe("busiestMoment", () => {
  it("finds where the notes crowd together", () => {
    expect(busiestMoment([at(0), at(4), at(5), at(5.5), at(9)], 2)).toBe(4);
  });
});
