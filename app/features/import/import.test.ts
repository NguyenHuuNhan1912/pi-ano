import tonejsMidi from "@tonejs/midi";
import { describe, expect, it } from "vitest";
import { songSchema } from "~/features/songs/song-schema";
import { importedSongSchema } from "~/services/storage-schema";
import { createImportedSong, expandImportedSong } from "./build-song";
import { splitHands, suggestRoles } from "./hand-split";
import { parseMidi } from "./midi-parser";

type TrackSpec = { name: string; channel?: number; program?: number; notes: [midi: number, time: number, duration: number][] };

function midiFile(tracks: TrackSpec[], bpm = 120): ArrayBuffer {
  const midi = new tonejsMidi.Midi();
  midi.header.setTempo(bpm);
  for (const spec of tracks) {
    const track = midi.addTrack();
    track.name = spec.name;
    track.channel = spec.channel ?? 0;
    track.instrument.number = spec.program ?? 0;
    for (const [note, time, duration] of spec.notes) track.addNote({ midi: note, time, duration, velocity: 0.7 });
  }
  return new Uint8Array(midi.toArray()).buffer;
}

const melody: TrackSpec["notes"] = [[72, 4, 0.5], [74, 4.5, 0.5], [76, 5, 1]];
const bass: TrackSpec["notes"] = [[48, 4, 1], [43, 5, 1]];

describe("MIDI import", () => {
  it("turns a two-track piano file into a valid song", async () => {
    const parsed = await parseMidi(midiFile([{ name: "LH", notes: bass }, { name: "RH", channel: 1, notes: melody }]));
    const roles = suggestRoles(parsed.tracks);
    expect(roles).toEqual(["left", "right"]);

    const stored = importedSongSchema.parse(JSON.parse(JSON.stringify(createImportedSong(parsed, roles, "Test", ""))));
    const song = songSchema.parse(expandImportedSong(stored));
    // Two empty bars of 4/4 at 120 bpm are trimmed.
    expect(song.notes.map((n) => [n.midi, n.startTime, n.hand])).toEqual([
      [48, 0, "left"], [72, 0, "right"], [74, 0.5, "right"], [43, 1, "left"], [76, 1, "right"],
    ]);
    expect(song.bpm).toBeCloseTo(120, 1);
    expect(song.duration).toBeCloseTo(2, 2);
  });

  it("ignores drums and prefers the piano over other instruments", async () => {
    const parsed = await parseMidi(
      midiFile([
        { name: "Drums", channel: 9, notes: [[36, 0, 0.1], [38, 0.5, 0.1]] },
        { name: "Strings", channel: 1, program: 48, notes: melody },
        { name: "Piano", channel: 2, notes: [...bass, ...melody] },
      ]),
    );
    expect(parsed.tracks.map((track) => track.name)).toEqual(["Strings", "Piano"]);
    expect(suggestRoles(parsed.tracks)).toEqual(["off", "split"]);
  });

  it("splits a single track between the hands", () => {
    const notes = [[48, 0], [55, 0], [64, 0], [72, 0], [50, 1], [76, 1], [43, 2], [79, 2]].map(([midi, start]) => ({ midi, start, duration: 1, velocity: 0.7 }));
    expect(splitHands(notes)).toEqual(["left", "left", "right", "right", "left", "right", "left", "right"]);
  });

  it("merges doubled notes and shortens re-struck ones", async () => {
    const parsed = await parseMidi(midiFile([{ name: "A", notes: [[60, 0, 2], [60, 1, 1]] }, { name: "B", channel: 1, notes: [[60, 0, 1]] }]));
    const song = songSchema.parse(expandImportedSong(createImportedSong(parsed, ["right", "right"], "Test", "")));
    expect(song.notes.map((n) => [n.startTime, n.duration])).toEqual([[0, 1], [1, 1]]);
  });

  it("explains files it cannot use", async () => {
    await expect(parseMidi(new TextEncoder().encode("not a midi file").buffer as ArrayBuffer)).rejects.toMatchObject({ code: "notMidi" });
    await expect(parseMidi(midiFile([{ name: "Drums", channel: 9, notes: [[36, 0, 0.1]] }]))).rejects.toMatchObject({ code: "noNotes" });
    await expect(parseMidi(new ArrayBuffer(3_000_000))).rejects.toMatchObject({ code: "tooLarge" });
    const parsed = await parseMidi(midiFile([{ name: "RH", notes: melody }]));
    expect(() => createImportedSong(parsed, ["off"], "Test", "")).toThrow("noNotes");
  });
});
