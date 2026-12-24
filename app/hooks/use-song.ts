import { useEffect, useState } from "react";
import type { PianoSong } from "~/features/songs/song-schema";
import { songService } from "~/features/songs/song-service";

type SongState = { status: "loading" } | { status: "ready"; song: PianoSong } | { status: "error"; error: Error };

/** Loads and validates a full song file. */
export function useSong(slug: string): SongState {
  const [result, setResult] = useState<{ slug: string; state: SongState } | null>(null);
  useEffect(() => {
    let active = true;
    songService.getSongBySlug(slug).then(
      (song) => active && setResult({ slug, state: { status: "ready", song } }),
      (error) => active && setResult({ slug, state: { status: "error", error: error instanceof Error ? error : new Error(String(error)) } }),
    );
    return () => {
      active = false;
    };
  }, [slug]);
  // Ignore a result that belongs to the previous slug.
  return result?.slug === slug ? result.state : { status: "loading" };
}
