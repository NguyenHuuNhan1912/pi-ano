import { describe, expect, it } from "vitest";
import { createImportedSong, expandImportedSong } from "~/features/import/build-song";
import { songSchema } from "~/features/songs/song-schema";
import { importedSongSchema } from "~/services/storage-schema";
import { TakeRecorder } from "./take-recorder";

describe("TakeRecorder", () => {
  it("starts the clock at the first note and closes held keys", () => {
    const recorder = new TakeRecorder();
    expect(recorder.elapsed(50)).toBe(0);
    recorder.press(60, 0.7, 100);
    recorder.press(64, 0.7, 101);
    recorder.release(60, 101.5);
    expect(recorder.finish(103).map((n) => [n.midi, n.start, n.duration])).toEqual([[60, 0, 1.5], [64, 1, 2]]);
  });

  it("keeps the first note's place in the bar, and forgives playing a touch early", () => {
    const late = new TakeRecorder();
    late.press(60, 0.7, 10, 0.5, 2);
    expect(late.notes[0].start).toBe(0.5);
    const early = new TakeRecorder();
    early.press(60, 0.7, 10, 1.95, 2);
    expect(early.notes[0].start).toBe(0);
  });

  it("becomes a valid song that survives storage", () => {
    const recorder = new TakeRecorder();
    recorder.press(48, 0.75, 1);
    recorder.press(72, 0.75, 1.01);
    recorder.release(72, 1.4);
    const track = { name: "", piano: true, averageMidi: 60, notes: recorder.finish(2) };
    const stored = createImportedSong({ tracks: [track], bpm: 90, timeSignature: [4, 4], tempoChanges: false }, ["split"], "Mine", "", true);
    const song = songSchema.parse(expandImportedSong(importedSongSchema.parse(JSON.parse(JSON.stringify(stored)))));
    expect(song.notes.map((n) => [n.midi, n.hand])).toEqual([[48, "left"], [72, "right"]]);
    expect(song.artist).toEqual({ vi: "Bạn tự chơi", en: "Played by you" });
  });
});
