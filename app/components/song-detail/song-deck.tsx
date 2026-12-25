import { useCallback } from "react";
import { Button } from "~/components/ui/button";
import { audition } from "~/features/audio/audition";
import { preview, usePreview } from "~/features/playback/preview";
import type { PianoNote, SongMeta } from "~/features/songs/song-schema";
import { useI18n } from "~/i18n";
import { DensityBar } from "./density-bar";
import { LoadingIcon, PauseIcon, PlayIcon } from "~/components/ui/icons";

const NO_NOTES: PianoNote[] = [];

/** Plays the whole piece on the piano above it. */
export function SongDeck({ song, notes = NO_NOTES }: { song: SongMeta; notes?: PianoNote[] }) {
  const { t } = useI18n();
  const status = usePreview((state) => (state.slug === song.slug ? state.status : "idle"));
  const getPosition = useCallback(() => preview.getPosition(song.slug), [song.slug]);
  const playing = status === "playing";
  return (
    <div className="border-y border-line bg-panel">
      <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 py-4 sm:gap-5 sm:px-8 sm:py-5">
        <Button
          variant="secondary"
          size="icon"
          className="size-13 rounded-full bg-elevated shadow-lift"
          onClick={() => {
            audition.stop();
            preview.toggle(song.slug);
          }}
          aria-label={playing ? t.player.pausePreview : t.player.listen}
        >
          {status === "loading" ? <LoadingIcon className="size-6 animate-spin" /> : playing ? <PauseIcon className="size-6" /> : <PlayIcon className="size-6 translate-x-px" />}
        </Button>
        <DensityBar
          notes={notes}
          duration={song.duration}
          sections={song.sections}
          getPosition={getPosition}
          onSeek={(position) => {
            audition.stop();
            preview.seek(song.slug, position);
          }}
        />
      </div>
    </div>
  );
}
