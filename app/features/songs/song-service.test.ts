import { describe, expect, it } from "vitest";
import { InvalidSongError, parseSong, SongNotFoundError, songService } from "./song-service";

const songs = songService.getAllSongs();

describe("song library", () => {
  it.each(songs.map((song) => song.slug))("%s loads, validates and matches the catalog", async (slug) => {
    const { notes, ...meta } = await songService.getSongBySlug(slug);
    expect(meta).toEqual(songService.getSongMeta(slug));
    expect(new Set(notes.map((note) => note.hand))).toEqual(new Set(["left", "right"]));
    // The same key is never struck again while it is still held.
    const heldUntil = new Map<number, number>();
    for (const note of notes) {
      expect(note.startTime).toBeGreaterThanOrEqual((heldUntil.get(note.midi) ?? 0) - 0.002);
      heldUntil.set(note.midi, note.startTime + note.duration);
    }
  });

  it("puts every song in a known category and leaves no category empty", () => {
    for (const song of songs) expect(songService.getCategory(song.category)).toBeDefined();
    for (const { slug } of songService.getCategories()) expect(songService.getSongsByCategory(slug)).not.toHaveLength(0);
  });

  it("searches title and artist, ignoring case and accents", () => {
    expect(songService.searchSongs("fur ELISE").map((s) => s.slug)).toEqual(["fur-elise"]);
    expect(songService.searchSongs("ben song").map((s) => s.slug)).toEqual(["ben-song-chieu"]);
    expect(songService.searchSongs("bach").map((s) => s.slug)).toEqual(["prelude-in-c"]);
    expect(songService.searchSongs("zzz")).toEqual([]);
  });

  it("combines filters and sorts", () => {
    const result = songService.filterSongs({ category: "classical", difficulty: "advanced", sort: "duration" });
    expect(result.map((s) => s.slug)).toEqual(["canon-in-d", "prelude-in-c"]);
  });

  it("reports missing and damaged songs", async () => {
    await expect(songService.getSongBySlug("nope")).rejects.toBeInstanceOf(SongNotFoundError);
    await expect(songService.getSongBySlug("catalog")).rejects.toBeInstanceOf(SongNotFoundError);
    const song = await songService.getSongBySlug("ode-to-joy");
    const broken = { ...song, notes: song.notes.map((n, i) => (i === 3 ? { ...n, duration: -1 } : n)) };
    expect(() => parseSong("ode-to-joy", broken)).toThrow(InvalidSongError);
  });
});
