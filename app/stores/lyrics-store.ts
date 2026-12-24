import { create } from "zustand";
import { storageService } from "~/services/storage-service";

interface LyricsState {
  /** Lyrics the user added, by song id. */
  lyrics: Record<string, string>;
  hydrate: () => void;
  /** False if the browser could not store them. Empty text removes them. */
  save: (songId: string, text: string) => boolean;
  clear: () => void;
}

export const useLyrics = create<LyricsState>()((set, get) => ({
  lyrics: {},
  hydrate: () => set({ lyrics: storageService.getLyrics() }),
  save: (songId, text) => {
    const { [songId]: _previous, ...others } = get().lyrics;
    const lyrics = text.trim() ? { ...others, [songId]: text.trim() } : others;
    if (!storageService.saveLyrics(lyrics)) return false;
    set({ lyrics });
    return true;
  },
  clear: () => set({ lyrics: {} }),
}));
