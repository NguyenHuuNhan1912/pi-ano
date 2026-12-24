import { Eye, GraduationCap, Target } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { DeleteSong } from "~/components/import/delete-song";
import { DifficultyBadge } from "~/components/music/song-card/difficulty-badge";
import { FavoriteButton } from "~/components/music/song-card/favorite-button";
import { SongPreview } from "~/components/music/song-preview";
import { SongError } from "~/components/shared/error-screen";
import { InstrumentPicker } from "~/components/shared/instrument-picker";
import { Page } from "~/components/shared/page";
import { Button } from "~/components/ui/button";
import { Segmented } from "~/components/ui/segmented";
import { getI18n, pageTitle, useI18n } from "~/i18n";
import { freePlayUrl, playerUrl } from "~/features/songs/player-url";
import { SongNotFoundError, songService } from "~/features/songs/song-service";
import type { HandSelection } from "~/services/storage-schema";
import { useLibrary } from "~/stores/library-store";
import { formatPercent, formatTime } from "~/utils/format";
import type { Route } from "./+types/song-detail";

export const meta = ({ params }: Route.MetaArgs) => pageTitle(songService.getSongMeta(params.slug)?.title ?? getI18n().t.errors.songNotFound);

const HANDS = ["left", "right", "both"] as const;

const MODES = [
  { mode: "watch", icon: Eye, title: "watchTitle", text: "watchText" },
  { mode: "learn", icon: GraduationCap, title: "learnTitle", text: "learnText" },
  { mode: "practice", icon: Target, title: "practiceTitle", text: "practiceText" },
] as const;

export default function SongDetail({ params }: Route.ComponentProps) {
  const { t, text, formatRelativeDate } = useI18n();
  const song = songService.getSongMeta(params.slug);
  const [hands, setHands] = useState<HandSelection>("right");
  const progress = useLibrary((state) => state.progress.find((entry) => entry.songId === song?.id));
  if (!song) return <SongError error={new SongNotFoundError(params.slug)} />;

  return (
    <Page className="max-w-6xl">
      <div className="grid gap-8 md:grid-cols-[minmax(0,22rem)_1fr] lg:gap-14">
        <img src={song.cover} alt="" width={480} height={480} className="w-full max-w-88 rounded-xl max-md:mx-auto max-md:max-w-60" />
        <div className="flex flex-col justify-end">
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">{song.title}</h1>
          <p className="mt-2 text-lg text-soft">{text(song.artist)}</p>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm tabular-nums text-soft">
            <DifficultyBadge difficulty={song.difficulty} />
            <span>{formatTime(song.duration)}</span>
            <span>{Math.round(song.bpm)} BPM</span>
            <span>{t.units.notes(song.totalNotes)}</span>
          </p>
          <p className="mt-4 max-w-prose text-pretty leading-relaxed text-soft">{text(song.description)}</p>
          {progress && (
            <p className="mt-4 text-sm text-muted">
              {t.song.summary(progress.completed ? t.progress.completed : t.progress.learned(formatPercent(progress.progress)), formatPercent(progress.accuracy), formatRelativeDate(progress.lastPlayedAt))}
            </p>
          )}
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to={playerUrl(song.slug, "learn", hands)}>{t.song.startLearning}</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link to={freePlayUrl(song.slug)} aria-label={t.song.freePlayWith(song.title)}>{t.nav.freePlay}</Link>
            </Button>
            <FavoriteButton songId={song.id} title={song.title} showText className="flex h-13 w-auto items-center gap-2 rounded-lg px-4 font-medium" />
            {songService.isImported(song.id) && <DeleteSong id={song.id} title={song.title} />}
          </div>
          <div className="mt-6 max-w-xl">
            <SongPreview song={song} />
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_18rem]">
        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">{t.song.waysToPlay}</h2>
            <Segmented label={t.song.whichHand} value={hands} options={HANDS.map((value) => ({ value, label: t.hands[value] }))} onChange={setHands} />
          </div>
          <ul className="border-t border-line">
            {MODES.map(({ mode, icon: Icon, title, text: body }) => (
              <li key={mode} className="border-b border-line">
                <Link to={playerUrl(song.slug, mode, hands)} className="group flex items-center gap-5 py-5 transition-colors duration-200">
                  <Icon className="size-6 shrink-0 text-muted transition-colors duration-200 group-hover:text-accent-ink" aria-hidden />
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-medium">{t.song[title]}</span>
                    <span className="block text-pretty text-soft">{t.song[body]}</span>
                  </span>
                  <span className="text-sm font-medium text-soft transition-[color,translate] duration-200 group-hover:translate-x-1 group-hover:text-fg">{t.song.open}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="mb-4 text-2xl font-semibold tracking-tight">{t.song.instrument}</h2>
          <InstrumentPicker />
        </section>
      </div>
    </Page>
  );
}
