import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { bestOctave, band, bandIdSchema, bandSounds, fitToRange, recordingsFor, type RecordedId } from "./band";

const ids = Object.keys(bandSounds) as RecordedId[];

it("lists every instrument once", () => {
  expect(band.map(({ id }) => id).sort()).toEqual([...bandIdSchema.options].sort());
});

it("moves a whole tune by an octave rather than breaking it up", () => {
  expect(bestOctave([60, 64, 67, 72], bandSounds["bamboo-flute"])).toBe(12);
  expect(bestOctave([72, 76, 79], bandSounds["bamboo-flute"])).toBe(0);
  expect(bestOctave([60, 64, 95], bandSounds.violin)).toBe(0);
});

describe.each(ids)("%s", (id) => {
  it("ships every recording it asks for", () => {
    expect(recordingsFor(id).filter(({ file }) => !existsSync(`public/samples/band/${id}/${file}`))).toEqual([]);
  });

  it("has a recording near every note it can be asked to play", () => {
    const roots = recordingsFor(id).map(({ midi }) => midi);
    for (let midi = 21; midi <= 108; midi++) {
      const played = fitToRange(midi, bandSounds[id]);
      expect((played - midi) % 12 === 0).toBe(true);
      expect(Math.min(...roots.map((root) => Math.abs(root - played)))).toBeLessThanOrEqual(5);
    }
  });
});
