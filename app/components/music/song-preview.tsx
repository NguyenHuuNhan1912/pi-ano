import { LoaderCircle, Pause, Play } from "lucide-react";
import { useCallback } from "react";
import { PlaybackProgress } from "~/components/music/playback-progress/playback-progress";
import { Button } from "~/components/ui/button";
import { preview, usePreview } from "~/features/playback/preview";
import { useI18n } from "~/i18n";
import type { SongMeta } from "~/features/songs/song-schema";

/** Plays the whole piece on the detail page. */
export function SongPreview({ song }: { song: SongMeta }) {
  const { t } = useI18n();
  const status = usePreview((state) => (state.slug === song.slug ? state.status : "idle"));
  const getPosition = useCallback(() => preview.getPosition(song.slug), [song.slug]);
  return (
    <div className="flex items-center gap-3">
      <Button variant="secondary" size="icon" className="size-11 rounded-full" onClick={() => preview.toggle(song.slug)} aria-label={status === "playing" ? t.player.pausePreview : t.player.listen}>
        {status === "loading" ? <LoaderCircle className="size-5 animate-spin" /> : status === "playing" ? <Pause className="size-5 fill-current" /> : <Play className="size-5 translate-x-px fill-current" />}
      </Button>
      <PlaybackProgress className="flex-1" duration={song.duration} sections={song.sections} getPosition={getPosition} onSeek={(position) => preview.seek(song.slug, position)} />
    </div>
  );
}
