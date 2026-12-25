import { useState } from "react";
import { Link } from "react-router";
import { DeleteSong } from "~/components/import/delete-song";
import { DifficultyBadge } from "~/components/music/song-card/difficulty-badge";
import { FavoriteButton } from "~/components/music/song-card/favorite-button";
import { SongError } from "~/components/shared/error-screen";
import { HandPicker } from "~/components/song-detail/hand-picker";
import { InstrumentCards } from "~/components/song-detail/instrument-cards";
import { ModeCards } from "~/components/song-detail/mode-cards";
import { SongDeck } from "~/components/song-detail/song-deck";
import { SongHero } from "~/components/song-detail/song-hero";
import { Button } from "~/components/ui/button";
import { HeadphonesIcon } from "~/components/ui/icons";
import { freePlayUrl, playerUrl } from "~/features/songs/player-url";
import type { SongMeta } from "~/features/songs/song-schema";
import { SongNotFoundError, songService } from "~/features/songs/song-service";
import { useSong } from "~/hooks/use-song";
import { getI18n, pageTitle, useI18n } from "~/i18n";
import type { HandSelection } from "~/services/storage-schema";
import { useLibrary } from "~/stores/library-store";
import { cn } from "~/utils/cn";
import { formatPercent, formatTime } from "~/utils/format";
import type { Route } from "./+types/song-detail";

export const meta = ({ params }: Route.MetaArgs) => pageTitle(songService.getSongMeta(params.slug)?.title ?? getI18n().t.errors.songNotFound);

export default function SongDetail({ params }: Route.ComponentProps) {
  const song = songService.getSongMeta(params.slug);
  if (!song) return <SongError error={new SongNotFoundError(params.slug)} />;
  return <SongPage key={song.slug} song={song} />;
}

function SongPage({ song }: { song: SongMeta }) {
  const { t, text, formatRelativeDate } = useI18n();
  const [hands, setHands] = useState<HandSelection>("right");
  const progress = useLibrary((state) => state.progress.find((entry) => entry.songId === song.id));
  const loaded = useSong(song.slug);
  const full = loaded.status === "ready" ? loaded.song : null;
  const learnUrl = playerUrl(song.slug, "learn", hands);

  return (
    <>
      <SongHero song={full} hands={hands}>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
          <img src={song.cover} alt="" width={640} height={640} className="size-28 shrink-0 rounded-xl object-cover sm:size-40 lg:size-48" />
          <div className="min-w-0">
            <h1 className={cn("text-balance break-words font-bold tracking-[-0.035em]", song.title.length > 22 ? "max-w-[18ch] text-[clamp(2.125rem,5vw,3.75rem)]/[1.12]" : "max-w-[16ch] text-[clamp(2.625rem,6vw,4.5rem)]/[1.12]")}>{song.title}</h1>
            <p className="mt-2 text-lg font-medium text-soft sm:text-xl">{text(song.artist)}</p>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[15px] tabular-nums text-soft">
              <DifficultyBadge difficulty={song.difficulty} />
              <span>{formatTime(song.duration)}</span>
              <span>{Math.round(song.bpm)} BPM</span>
              <span>{t.units.notes(song.totalNotes)}</span>
            </p>
          </div>
        </div>
        <p className="mt-5 max-w-lg text-pretty text-[15px] leading-normal text-soft sm:text-base sm:leading-relaxed">{text(song.description)}</p>
        {progress && (
          <p className="mt-3 max-w-lg text-sm text-soft">
            {t.song.summary(progress.completed ? t.progress.completed : t.progress.learned(formatPercent(progress.progress)), formatPercent(progress.accuracy), formatRelativeDate(progress.lastPlayedAt))}
          </p>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-3 *:pointer-events-auto sm:mt-7">
          <Button asChild size="lg" className="h-14 px-8 text-lg font-semibold max-md:hidden">
            <Link to={learnUrl}>{t.song.startLearning}</Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="bg-stage/70 md:h-14">
            <Link to={freePlayUrl(song.slug)} aria-label={t.song.freePlayWith(song.title)}>{t.nav.freePlay}</Link>
          </Button>
          <FavoriteButton songId={song.id} title={song.title} className="size-13 border border-line-strong bg-stage/70 md:size-14" />
          {songService.isImported(song.id) && <DeleteSong id={song.id} title={song.title} />}
        </div>
      </SongHero>
      <SongDeck song={song} notes={full?.notes} />

      <div className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-8 sm:pt-14">
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t.song.waysToPlay}</h2>
            <HandPicker value={hands} onChange={setHands} />
          </div>
          <ModeCards slug={song.slug} hands={hands} />
        </section>
        <section className="mt-12 sm:mt-16">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t.song.instrument}</h2>
            <Button asChild variant="secondary">
              <Link to={`/listen?song=${song.slug}`}>
                <HeadphonesIcon className="size-5" />
                {t.listen.otherInstruments}
              </Link>
            </Button>
          </div>
          <InstrumentCards />
        </section>
      </div>

      {/* On phones the main button stays within reach of the thumb, above the tab bar. */}
      <div className="sticky bottom-[calc(3.75rem+env(safe-area-inset-bottom))] z-20 border-t border-line bg-bg px-4 py-3 md:hidden">
        <Button asChild size="lg" className="w-full text-lg font-semibold">
          <Link to={learnUrl}>{t.song.startLearning}</Link>
        </Button>
      </div>
    </>
  );
}
