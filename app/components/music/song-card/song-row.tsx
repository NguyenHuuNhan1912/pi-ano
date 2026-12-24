import type { ReactNode } from "react";
import { Link } from "react-router";
import { freePlayUrl, playerUrl } from "~/features/songs/player-url";
import type { SongMeta } from "~/features/songs/song-schema";
import { useI18n } from "~/i18n";
import { Button } from "~/components/ui/button";
import { formatTime } from "~/utils/format";
import { DifficultyBadge } from "./difficulty-badge";
import { FavoriteButton } from "./favorite-button";
import { PreviewButton } from "./preview-button";

export function SongRow({ song }: { song: SongMeta }) {
  const { t, text } = useI18n();
  return (
    <article className="@container relative">
      <div className="flex items-center gap-4 rounded-lg p-2 transition-colors duration-200 hover:bg-hover">
      <img src={song.cover} alt="" width={56} height={56} loading="lazy" decoding="async" className="size-14 rounded-md" />
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-medium">
          <Link to={`/songs/${song.slug}`} className="after:absolute after:inset-0 after:rounded-lg">
            {song.title}
          </Link>
        </h3>
        <p className="truncate text-sm text-soft">{text(song.artist)}</p>
      </div>
      <DifficultyBadge difficulty={song.difficulty} className="hidden w-32 text-sm text-soft @xl:inline-flex" />
      <span className="hidden w-20 text-right text-sm tabular-nums text-muted @3xl:block">{Math.round(song.bpm)} BPM</span>
      <span className="hidden w-12 text-right text-sm tabular-nums text-muted @md:block">{formatTime(song.duration)}</span>
      <div className="relative z-1 flex items-center gap-1">
        <FavoriteButton songId={song.id} title={song.title} />
        <PreviewButton slug={song.slug} title={song.title} className="size-9 bg-hover text-fg shadow-none" />
        <Button asChild variant="ghost" size="sm" className="hidden @3xl:inline-flex">
          <Link to={freePlayUrl(song.slug)} aria-label={t.song.freePlayWith(song.title)}>{t.nav.freePlay}</Link>
        </Button>
        <Button asChild variant="ghost" size="sm" className="hidden @md:inline-flex">
          <Link to={playerUrl(song.slug)}>{t.song.learn}</Link>
        </Button>
      </div>
      </div>
    </article>
  );
}

export function SongGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 xl:grid-cols-4">{children}</div>;
}
