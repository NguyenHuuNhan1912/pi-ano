import { z } from "zod";
import type { ImportedSong } from "~/features/import/build-song";
import {
  importedSongSchema,
  preferencesSchema,
  progressSchema,
  sessionSchema,
  type PracticeProgress,
  type PracticeSession,
  type UserPreferences,
} from "./storage-schema";

// The app's former name. Keep it: changing it would orphan everything users have saved.
const PREFIX = "melody-flow:";
const KEYS = { preferences: "preferences", favorites: "favorites", progress: "progress", sessions: "sessions", importedSongs: "imported-songs", lyrics: "lyrics" } as const;
const MAX_SESSIONS = 300;

/** Null when missing, unreadable or not JSON; storage may also be blocked entirely. */
function read(key: string): unknown {
  try {
    const text = window.localStorage.getItem(PREFIX + key);
    return text === null ? null : JSON.parse(text);
  } catch {
    return null;
  }
}

function write(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/** Keeps the valid entries of a list and drops the rest. */
function validItems<T>(schema: z.ZodType<T>, value: unknown): T[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    const result = schema.safeParse(item);
    return result.success ? [result.data] : [];
  });
}

export const storageService = {
  getPreferences(): UserPreferences {
    const stored = preferencesSchema.safeParse(read(KEYS.preferences));
    return stored.success ? stored.data : preferencesSchema.parse({});
  },
  savePreferences: (preferences: UserPreferences) => write(KEYS.preferences, preferences),

  getFavorites: (): string[] => [...new Set(validItems(z.string().min(1), read(KEYS.favorites)))],
  saveFavorites: (favorites: string[]) => write(KEYS.favorites, favorites),

  getProgress: (): PracticeProgress[] => validItems(progressSchema, read(KEYS.progress)),
  saveProgress: (progress: PracticeProgress[]) => write(KEYS.progress, progress),

  /** Newest first. */
  getSessions: (): PracticeSession[] => validItems(sessionSchema, read(KEYS.sessions)),
  saveSessions: (sessions: PracticeSession[]) => write(KEYS.sessions, sessions.slice(0, MAX_SESSIONS)),

  getImportedSongs: (): ImportedSong[] => validItems(importedSongSchema, read(KEYS.importedSongs)),
  /** False when the browser refuses, usually because storage is full. */
  saveImportedSongs: (songs: ImportedSong[]) => write(KEYS.importedSongs, songs),

  getLyrics(): Record<string, string> {
    const stored = z.record(z.string(), z.string()).safeParse(read(KEYS.lyrics));
    return stored.success ? stored.data : {};
  },
  saveLyrics: (lyrics: Record<string, string>) => write(KEYS.lyrics, lyrics),

  clearAll() {
    try {
      for (const key of Object.values(KEYS)) window.localStorage.removeItem(PREFIX + key);
    } catch {
      // Storage is blocked, so there is nothing to clear.
    }
  },
};
