import { describe, expect, it } from "vitest";
import { KEY_LAYOUTS } from "~/features/piano/key-map";
import { songService } from "~/features/songs/song-service";
import { createLetterSheet, splitLyrics } from "./letter-sheet";

const { full, compact } = KEY_LAYOUTS;
const HOME = { base: 48, follow: true };

describe("letter sheet", () => {
  it("lists the keys of the melody bar by bar", async () => {
    const song = await songService.getSongBySlug("twinkle-twinkle");
    const { sections } = createLetterSheet(song, "right", full, HOME);
    expect(sections[0].bars[0].steps.map((step) => step.keys.join("+"))).toEqual([",", ",", "W", "W"]);
    expect(sections.flatMap((section) => section.bars.flatMap((bar) => bar.steps.flatMap((step) => step.midis)))).toEqual(
      song.notes.filter((note) => note.hand === "right").map((note) => note.midi),
    );
  });

  it("points towards keys that are out of reach when the window stays put", async () => {
    const song = await songService.getSongBySlug("twinkle-twinkle");
    const first = (base: number) => createLetterSheet(song, "right", compact, { base, follow: false }).sections[0].bars[0].steps[0].keys;
    expect(first(60)).toEqual(["A"]);
    expect(first(72)).toEqual(["←"]);
  });

  it("puts one syllable under each note, with - to hold", async () => {
    const song = await songService.getSongBySlug("twinkle-twinkle");
    const sheet = createLetterSheet(song, "right", full, HOME, "[Verse]\nTwin kle, - twin");
    expect(sheet.sections[0].bars[0].steps.map((step) => step.word)).toEqual(["Twin", "kle", undefined, "twin"]);
    expect(sheet.words).toBe(4);
    expect(splitLyrics("“Đời, … em!”")).toEqual(["Đời", "em"]);
  });

  it("skips the intro and slurred notes of a song that marks them", async () => {
    const song = await songService.getSongBySlug("song-gio");
    const sheet = createLetterSheet(song, "right", full, HOME, "một hai ba bốn năm sáu bảy");
    const steps = (bar: number) => sheet.sections.flatMap((section) => section.bars).find((b) => b.number === bar)!.steps.map((step) => step.word);
    expect(steps(8).every((word) => word === undefined)).toBe(true);
    expect(steps(9).at(-1)).toBe("một");
    // The second of the two slurred notes at the end has no syllable of its own.
    expect(steps(10)).toEqual(["hai", "ba", "bốn", "năm", "sáu", "bảy", undefined]);
  });
});
