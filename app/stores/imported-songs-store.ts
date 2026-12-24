import { create } from "zustand";
import { expandImportedSong, type ImportedSong } from "~/features/import/build-song";
import { ImportError } from "~/features/import/midi-parser";
import { songSchema, type PianoSong } from "~/features/songs/song-schema";
import { storageService } from "~/services/storage-service";

interface ImportedSongsState {
  /** Newest first. */
  songs: PianoSong[];
  hydrate: () => void;
  /** Throws an ImportError if the browser has no room left. */
  add: (song: ImportedSong) => PianoSong;
  remove: (id: string) => void;
  clear: () => void;
}

export const useImportedSongs = create<ImportedSongsState>()((set, get) => ({
  songs: [],

  hydrate: () =>
    set({
      songs: storageService.getImportedSongs().flatMap((stored) => {
        const result = songSchema.safeParse(expandImportedSong(stored));
        return result.success ? [result.data] : [];
      }),
    }),

  add: (stored) => {
    const song = songSchema.parse(expandImportedSong(stored));
    if (!storageService.saveImportedSongs([stored, ...storageService.getImportedSongs()])) throw new ImportError("storageFull");
    set({ songs: [song, ...get().songs] });
    return song;
  },

  remove: (id) => {
    storageService.saveImportedSongs(storageService.getImportedSongs().filter((song) => song.id !== id));
    set({ songs: get().songs.filter((song) => song.id !== id) });
  },

  clear: () => set({ songs: [] }),
}));
