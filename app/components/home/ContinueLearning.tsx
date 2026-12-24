import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { continueUrl, playerUrl } from "~/features/songs/player-url";
import { songService } from "~/features/songs/song-service";
import { useLibrary } from "~/stores/library-store";
import { useI18n } from "~/i18n";
import { formatPercent } from "~/utils/format";

const MAX_ITEMS = 3;

export function ContinueLearning() {
  const { t, text, formatRelativeDate } = useI18n();
  const progress = useLibrary((state) => state.progress);
  const items = progress.flatMap((entry) => {
    const song = songService.getSongMeta(entry.songId);
    return song ? [{ entry, song }] : [];
  });

  if (!items.length) {
    return (
      <p className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-5 text-soft">
        {t.home.continueEmpty}
        <Button asChild variant="secondary" size="sm">
          <Link to={playerUrl("twinkle-twinkle")}>{t.home.firstSong}</Link>
        </Button>
      </p>
    );
  }

  return (
    <ul className="grid gap-x-8 gap-y-5 lg:grid-cols-3">
      {items.slice(0, MAX_ITEMS).map(({ entry, song }) => (
        <li key={song.id} className="flex items-center gap-4">
          <img src={song.cover} alt="" width={80} height={80} className="size-20 rounded-lg" />
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-medium">
              <Link to={`/songs/${song.slug}`}>{song.title}</Link>
            </h3>
            <p className="truncate text-sm text-soft">{text(song.artist)}</p>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-line-strong">
              <div className="h-full rounded-full bg-accent" style={{ width: formatPercent(entry.progress) }} />
            </div>
            <p className="mt-1.5 text-[13px] tabular-nums text-muted">
              {entry.completed ? t.progress.completed : t.progress.learned(formatPercent(entry.progress))}, {formatRelativeDate(entry.lastPlayedAt)}
            </p>
          </div>
          <Button asChild variant="secondary" size="sm">
            <Link to={continueUrl(song.slug, entry)} aria-label={t.home.continueSong(song.title)}>
              {entry.completed ? t.home.playAgain : t.home.continue}
            </Link>
          </Button>
        </li>
      ))}
    </ul>
  );
}
