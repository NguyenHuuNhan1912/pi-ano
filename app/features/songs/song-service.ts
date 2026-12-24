import categoriesJson from "~/data/categories.json";
import { loadRawSong, rawCatalog } from "~/data/songs";
import { localizedTextSchema, type LocalizedText } from "~/i18n/localized";
import { MY_SONGS } from "~/features/import/build-song";
import { useImportedSongs } from "~/stores/imported-songs-store";
import { z } from "zod";
import { songMetaSchema, songSchema, type Difficulty, type PianoSong, type SongMeta } from "./song-schema";

const categorySchema = z.object({ slug: z.string(), name: localizedTextSchema, description: localizedTextSchema });
export type Category = z.infer<typeof categorySchema>;
export type SongSort = "title" | "difficulty" | "duration";

export interface SongFilters {
  query?: string;
  category?: string;
  difficulty?: Difficulty;
  sort?: SongSort;
}

export class SongNotFoundError extends Error {
  constructor(slug: string) {
    super(`There is no song called “${slug}” in the library.`);
    this.name = "SongNotFoundError";
  }
}

export class InvalidSongError extends Error {
  constructor(slug: string, readonly issues: string[]) {
    super(`The file for “${slug}” is damaged or incomplete, so it can't be played.`);
    this.name = "InvalidSongError";
  }
}

const DIFFICULTY_ORDER: Record<Difficulty, number> = { beginner: 0, intermediate: 1, advanced: 2 };

const categories = z.array(categorySchema).parse(categoriesJson);

const mySongs: Category = {
  slug: MY_SONGS,
  name: { vi: "Bài của tôi", en: "My songs" },
  description: { vi: "Những bài bạn nhập từ file MIDI hoặc tự ghi lại. Chúng chỉ nằm trên trình duyệt này.", en: "Songs you imported from MIDI files or recorded yourself. They stay in this browser." },
};

// One broken entry must not take the whole library down with it.
const builtInSongs: SongMeta[] = rawCatalog.flatMap((entry) => {
  const result = songMetaSchema.safeParse(entry);
  if (result.success) return [result.data];
  console.warn("Skipped an invalid song in catalog.json:", z.prettifyError(result.error));
  return [];
});

/** Lower-cases and strips accents, so "fur elise" finds "Für Elise". */
function normalize(text: string): string {
  return text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/đ/g, "d");
}

function allLanguages(text: LocalizedText): string {
  return typeof text === "string" ? text : Object.values(text).join(" ");
}

function inCategory(song: SongMeta, category: string): boolean {
  // "Beginner" doubles as a shelf for every easy piece, whatever its genre.
  return song.category === category || (category === "beginner" && song.difficulty === "beginner");
}

export function parseSong(slug: string, raw: unknown): PianoSong {
  const result = songSchema.safeParse(raw);
  if (result.success) return result.data;
  throw new InvalidSongError(slug, result.error.issues.slice(0, 5).map((issue) => `${issue.path.join(".")}: ${issue.message}`));
}

const importedSongs = () => useImportedSongs.getState().songs;
const allSongs = (): SongMeta[] => [...importedSongs(), ...builtInSongs];

const cache = new Map<string, Promise<PianoSong>>();

export const songService = {
  getAllSongs: allSongs,
  /** Songs that ship with the app, without the user's imports. */
  getBuiltInSongs: (): SongMeta[] => builtInSongs,
  isImported: (id: string): boolean => importedSongs().some((song) => song.id === id),

  getSongMeta: (slug: string): SongMeta | undefined => allSongs().find((song) => song.slug === slug),

  /** Loads and validates a full song, notes included. */
  getSongBySlug(slug: string): Promise<PianoSong> {
    const imported = importedSongs().find((song) => song.slug === slug);
    if (imported) return Promise.resolve(imported);
    const cached = cache.get(slug);
    if (cached) return cached;
    const file = loadRawSong(slug);
    if (!file) return Promise.reject(new SongNotFoundError(slug));
    const song = file.then((raw) => parseSong(slug, raw));
    cache.set(slug, song);
    song.catch(() => cache.delete(slug));
    return song;
  },

  searchSongs: (query: string): SongMeta[] => songService.filterSongs({ query }),

  filterSongs({ query, category, difficulty, sort = "title" }: SongFilters): SongMeta[] {
    const terms = normalize(query ?? "").split(/\s+/).filter(Boolean);
    return allSongs()
      .filter((song) => {
        const haystack = normalize(`${song.title} ${allLanguages(song.artist)}`);
        return (
          terms.every((term) => haystack.includes(term)) &&
          (!category || inCategory(song, category)) &&
          (!difficulty || song.difficulty === difficulty)
        );
      })
      .sort((a, b) => {
        const byTitle = a.title.localeCompare(b.title);
        if (sort === "duration") return a.duration - b.duration || byTitle;
        if (sort === "difficulty") return DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty] || byTitle;
        return byTitle;
      });
  },

  getSongsByCategory: (category: string): SongMeta[] => allSongs().filter((song) => inCategory(song, category)),
  getFeaturedSongs: (): SongMeta[] => builtInSongs.filter((song) => song.featured),
  getPopularSongs: (): SongMeta[] => builtInSongs.filter((song) => song.popular),
  getCategories: (): Category[] => categories,
  getMySongsCategory: (): Category => mySongs,
  getCategory: (slug: string): Category | undefined => [mySongs, ...categories].find((category) => category.slug === slug),
};
