import { create } from "zustand";
import type { PracticeProgress, PracticeSession } from "~/services/storage-schema";
import { storageService } from "~/services/storage-service";

interface LibraryState {
  favorites: string[];
  /** Most recently played first. */
  progress: PracticeProgress[];
  /** Newest first. */
  sessions: PracticeSession[];
  hydrate: () => void;
  toggleFavorite: (songId: string) => void;
  recordSession: (session: PracticeSession, position: number) => void;
  clear: () => void;
}

/** Full run-throughs outrank partial ones; among full runs the best one counts. */
function bestAccuracy(session: PracticeSession, previous?: PracticeProgress): number {
  if (!previous?.completed) return session.accuracy;
  return session.completed ? Math.max(session.accuracy, previous.accuracy) : previous.accuracy;
}

export const useLibrary = create<LibraryState>()((set, get) => ({
  favorites: [],
  progress: [],
  sessions: [],

  hydrate: () =>
    set({
      favorites: storageService.getFavorites(),
      progress: storageService.getProgress().sort((a, b) => b.lastPlayedAt.localeCompare(a.lastPlayedAt)),
      sessions: storageService.getSessions(),
    }),

  toggleFavorite: (songId) => {
    const current = get().favorites;
    const favorites = current.includes(songId) ? current.filter((id) => id !== songId) : [songId, ...current];
    set({ favorites });
    storageService.saveFavorites(favorites);
  },

  recordSession: (session, position) => {
    const previous = get().progress.find((entry) => entry.songId === session.songId);
    const entry: PracticeProgress = {
      songId: session.songId,
      completed: session.completed || (previous?.completed ?? false),
      progress: Math.max(session.progress, previous?.progress ?? 0),
      accuracy: bestAccuracy(session, previous),
      lastPlayedAt: session.endedAt,
      lastPosition: session.completed ? 0 : position,
      lastMode: session.mode,
      lastHands: session.hands,
    };
    const progress = [entry, ...get().progress.filter((other) => other.songId !== session.songId)];
    const sessions = [session, ...get().sessions];
    set({ progress, sessions });
    storageService.saveProgress(progress);
    storageService.saveSessions(sessions);
  },

  clear: () => {
    storageService.clearAll();
    set({ favorites: [], progress: [], sessions: [] });
  },
}));
