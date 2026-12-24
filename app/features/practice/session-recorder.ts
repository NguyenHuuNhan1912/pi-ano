import type { PianoSong } from "~/features/songs/song-schema";
import type { HandSelection, PlaybackMode } from "~/services/storage-schema";
import { useLibrary } from "~/stores/library-store";
import { accuracyOf, type PracticeStats } from "./note-matcher";

/** Shorter attempts are treated as false starts and not kept. */
const MIN_SECONDS = 8;

interface Attempt {
  song: PianoSong;
  mode: PlaybackMode;
  hands: HandSelection;
  speed: number;
  stats: PracticeStats;
  seconds: number;
  /** The stretch of the song that was played, in song seconds. */
  from: number;
  to: number;
  finished: boolean;
}

/** Saves an attempt to the practice history; false if it was too short to count. */
export function recordAttempt({ song, mode, hands, speed, stats, seconds, from, to, finished }: Attempt): boolean {
  if (mode === "watch" || stats.correct === 0 || (!finished && seconds < MIN_SECONDS)) return false;

  // Skipping ahead must not count as having played what came before, but
  // picking up where the last session stopped does.
  const resumeAt = useLibrary.getState().progress.find((entry) => entry.songId === song.id)?.lastPosition ?? 0;
  const continued = from <= resumeAt + 1;
  const position = Math.max(0, Math.min(to, song.duration));
  const progress = Math.max(0, continued ? position : position - from) / song.duration;
  const completed = finished && progress > 0.98;

  useLibrary.getState().recordSession(
    {
      id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.round(performance.now())}`,
      songId: song.id,
      mode,
      hands,
      speed,
      correct: stats.correct,
      wrong: stats.wrong,
      missed: stats.missed,
      accuracy: accuracyOf(stats),
      progress: completed ? 1 : Math.min(progress, 1),
      completed,
      durationSeconds: Math.round(seconds),
      endedAt: new Date().toISOString(),
    },
    position,
  );
  return true;
}
