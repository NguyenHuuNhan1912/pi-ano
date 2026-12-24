import type { HandSelection, PlaybackMode, PracticeProgress } from "~/services/storage-schema";

export function playerUrl(slug: string, mode: PlaybackMode = "learn", hands: HandSelection = "right", from = 0): string {
  const params = new URLSearchParams({ mode, hands });
  if (from > 0) params.set("from", String(Math.floor(from)));
  return `/player/${slug}?${params}`;
}

export function continueUrl(slug: string, progress: PracticeProgress): string {
  return playerUrl(slug, progress.lastMode, progress.lastHands, progress.lastPosition);
}
