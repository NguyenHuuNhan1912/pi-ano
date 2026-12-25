/**
 * npm run songs:build
 *
 * 1. Compiles scripts/scores/*.ts into app/data/songs/<slug>.json. The cover is
 *    public/covers/<slug>.webp when there is one, else an SVG drawn from the notes.
 * 2. Rebuilds app/data/songs/catalog.json from every song file in that folder,
 *    so hand-written JSON songs are picked up as well.
 */
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { songSchema } from "../app/features/songs/song-schema.ts";
import { renderCover } from "../app/features/songs/cover.ts";
import { suggestFingering } from "../app/features/songs/fingering.ts";
import { barBeats, parseVoice, toPitch, type RawNote, type Score } from "./score.ts";

const root = join(import.meta.dirname, "..");
const songsDir = join(root, "app/data/songs");
const scoresDir = join(root, "scripts/scores");
const coverFile = (slug: string, type: "webp" | "svg") => join(root, "public/covers", `${slug}.${type}`);
const round = (value: number) => Math.round(value * 1000) / 1000;

/** One key cannot sound twice at once: end a note before its key is re-struck. */
function resolveOverlaps(notes: RawNote[]): RawNote[] {
  const sorted = [...notes].sort((a, b) => a.start - b.start || a.midi - b.midi);
  const lastByKey = new Map<number, RawNote>();
  return sorted.filter((note) => {
    const previous = lastByKey.get(note.midi);
    if (previous && previous.start === note.start) {
      previous.beats = Math.max(previous.beats, note.beats);
      return false;
    }
    if (previous) previous.beats = Math.min(previous.beats, note.start - previous.start);
    lastByKey.set(note.midi, note);
    return true;
  });
}

function compile(score: Score) {
  const beatsPerBar = barBeats(score.timeSignature);
  const voices = score.voices.map((voice) => parseVoice(voice, beatsPerBar));
  const bars = voices[0].bars;
  if (voices.some((voice) => voice.bars !== bars)) {
    throw new Error(`voices differ in length: ${voices.map((voice) => voice.bars).join(", ")} bars`);
  }

  const notes = resolveOverlaps(voices.flatMap((voice) => voice.notes));
  const fingers = new Map([...suggestFingering(notes, "left"), ...suggestFingering(notes, "right")]);
  const beat = 60 / score.bpm;

  const song = {
    id: score.slug,
    slug: score.slug,
    title: score.title,
    artist: score.artist,
    description: score.description,
    cover: `/covers/${score.slug}.${existsSync(coverFile(score.slug, "webp")) ? "webp" : "svg"}`,
    category: score.category,
    difficulty: score.difficulty,
    duration: round(bars * beatsPerBar * beat),
    bpm: score.bpm,
    timeSignature: score.timeSignature,
    featured: score.featured ?? false,
    popular: score.popular ?? false,
    totalNotes: notes.length,
    sections: score.sections.map((section) => ({
      name: section.name,
      startTime: round((section.fromBar - 1) * beatsPerBar * beat),
      endTime: round(section.toBar * beatsPerBar * beat),
    })),
    notes: notes.map((note, index) => ({
      id: `n${index + 1}`,
      pitch: toPitch(note.midi),
      midi: note.midi,
      startTime: round(note.start * beat),
      duration: round(note.beats * beat),
      velocity: round(note.velocity),
      hand: note.hand,
      finger: fingers.get(note),
      wordless: note.wordless,
    })),
  };
  return { song: songSchema.parse(song), cover: renderCover(
    score.colors,
    notes.map((note) => ({ ...note, length: note.beats })),
    Math.max(beatsPerBar * 4, 8),
  ) };
}

for (const file of readdirSync(scoresDir)) {
  const { default: score } = (await import(`./scores/${file}`)) as { default: Score };
  try {
    const { song, cover } = compile(score);
    // One note per line keeps diffs readable without bloating the file.
    const notes = song.notes.map((note) => `    ${JSON.stringify(note)}`).join(",\n");
    const json = JSON.stringify({ ...song, notes: [] }, null, 2).replace('"notes": []', `"notes": [\n${notes}\n  ]`);
    writeFileSync(join(songsDir, `${song.slug}.json`), `${json}\n`);
    if (song.cover.endsWith(".svg")) writeFileSync(coverFile(song.slug, "svg"), cover);
    else rmSync(coverFile(song.slug, "svg"), { force: true });
    console.log(`${song.slug.padEnd(28)} ${String(song.totalNotes).padStart(4)} notes  ${Math.round(song.duration)}s`);
  } catch (error) {
    throw new Error(`${file}: ${error instanceof Error ? error.message : error}`);
  }
}

const catalog = readdirSync(songsDir)
  .filter((file) => file.endsWith(".json") && file !== "catalog.json")
  .map((file) => {
    const { notes: _notes, ...meta } = songSchema.parse(JSON.parse(readFileSync(join(songsDir, file), "utf8")));
    return meta;
  });
writeFileSync(join(songsDir, "catalog.json"), `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`catalog.json: ${catalog.length} songs`);
