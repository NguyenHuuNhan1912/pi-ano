import { Link } from "react-router";
import { freePlayUrl, playerUrl } from "~/features/songs/player-url";
import type { SongMeta } from "~/features/songs/song-schema";
import { useI18n } from "~/i18n";
import { cn } from "~/utils/cn";
import { formatTime } from "~/utils/format";
import { DifficultyBadge } from "./difficulty-badge";
import { FavoriteButton } from "./favorite-button";
import { PreviewButton } from "./preview-button";

// Shown on hover or focus; always visible where there is no hover.
const REVEAL =
  "opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 data-active:opacity-100 data-active:translate-y-0 [@media(hover:none)]:opacity-100 [@media(hover:none)]:translate-y-0";
const PILL = cn("rounded-full bg-black/65 px-3 py-2.5 text-sm font-medium text-white transition-[opacity,translate,background-color] duration-200 hover:bg-black/85 sm:px-4", REVEAL);

export function SongCard({ song, className }: { song: SongMeta; className?: string }) {
  const { t, text } = useI18n();
  return (
    <article className={cn("group relative", className)}>
      <div className="relative aspect-square overflow-hidden rounded-lg">
        <img src={song.cover} alt="" width={480} height={480} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]" />
        <Link to={`/songs/${song.slug}`} className="absolute inset-0 rounded-lg" aria-label={t.song.by(song.title, text(song.artist))} />
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between">
          <PreviewButton slug={song.slug} title={song.title} className={cn("pointer-events-auto", REVEAL)} />
          <div className="flex flex-col items-end gap-2 *:pointer-events-auto">
            <Link to={freePlayUrl(song.slug)} aria-label={t.song.freePlayWith(song.title)} className={PILL}>
              {t.nav.freePlay}
            </Link>
            <Link to={playerUrl(song.slug)} className={PILL}>
              <span className="max-sm:hidden">{t.song.startLearning}</span>
              <span className="sm:hidden">{t.song.learn}</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-start gap-1">
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-medium">
            <Link to={`/songs/${song.slug}`} tabIndex={-1}>
              {song.title}
            </Link>
          </h3>
          <p className="truncate text-sm text-soft">{text(song.artist)}</p>
        </div>
        <FavoriteButton songId={song.id} title={song.title} className="-mr-2 -mt-1.5" />
      </div>
      <p className="mt-1.5 flex flex-wrap items-center gap-x-3 text-[13px] tabular-nums text-muted">
        <DifficultyBadge difficulty={song.difficulty} />
        <span>{formatTime(song.duration)}</span>
        <span>{Math.round(song.bpm)} BPM</span>
      </p>
    </article>
  );
}
