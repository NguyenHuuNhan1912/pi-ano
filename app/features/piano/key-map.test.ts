import { describe, expect, it } from "vitest";
import { songService } from "~/features/songs/song-service";
import { isBlackKey } from "~/utils/pitch";
import { baseFor, KEY_LAYOUTS, keyLabelFor } from "./key-map";

const { full, compact } = KEY_LAYOUTS;

describe("full key layout", () => {
  it("covers three octaves with one key each, black keys on the rows above", () => {
    const offsets = full.bindings.map((binding) => binding.offset).sort((a, b) => a - b);
    expect(offsets).toEqual(Array.from({ length: 37 }, (_, i) => i));
    expect(new Set(full.bindings.map((binding) => binding.code)).size).toBe(37);
    for (const { label, offset } of full.bindings) expect("SDGHJL;2346790-".includes(label)).toBe(isBlackKey(offset));
  });

  it("reaches five octaves with Shift", () => {
    for (let midi = 36; midi <= 96; midi++) expect(keyLabelFor(full, midi, 48), String(midi)).toBeDefined();
    expect(keyLabelFor(full, 36, 48)).toBe("⇧Z");
    expect(keyLabelFor(full, 48, 48)).toBe("Z");
    expect(keyLabelFor(full, 96, 48)).toBe("⇧]");
  });

  it("never has to move for any song in the library", async () => {
    for (const { slug } of songService.getBuiltInSongs()) {
      const { notes } = await songService.getSongBySlug(slug);
      for (const { midi } of notes) expect(baseFor(full, midi, 48)).toBe(48);
    }
  });

  it("moves for notes at the very ends of the piano, then comes back", () => {
    expect(keyLabelFor(full, 100, baseFor(full, 100, 48))).toBeDefined();
    expect(keyLabelFor(full, 24, baseFor(full, 24, 48))).toBeDefined();
    expect(baseFor(full, 60, 84)).toBe(48);
  });
});

it("compact layout follows the notes by octave", () => {
  expect(baseFor(compact, 76, 60)).toBe(60);
  expect(baseFor(compact, 77, 60)).toBe(72);
  expect(keyLabelFor(compact, 77, 60)).toBeUndefined();
});
