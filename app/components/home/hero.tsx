import { useEffect, useMemo } from "react";
import { Link } from "react-router";
import { PianoStage } from "~/components/music/piano-roll/piano-stage";
import { Button } from "~/components/ui/button";
import { PlayIcon } from "~/components/ui/icons";
import { HeroSource } from "~/features/home/hero-source";
import { fitRange } from "~/features/piano/keyboard-layout";
import { playerUrl } from "~/features/songs/player-url";
import type { PianoSong } from "~/features/songs/song-schema";
import { useI18n } from "~/i18n";
import { useMediaQuery, usePrefersReducedMotion } from "~/hooks/use-media-query";
import { useSong } from "~/hooks/use-song";

const HERO_SONG = "canon-in-d";
const FIRST_SONG = "twinkle-twinkle";

function LivePiano({ song }: { song: PianoSong }) {
  const still = usePrefersReducedMotion();
  const small = useMediaQuery("(max-width: 640px)");
  const source = useMemo(() => new HeroSource(song, still), [song, still]);
  useEffect(() => source.dispose, [source]);
  const range = useMemo(() => (small ? { low: 60, octaves: 2 } : fitRange(song.notes.map((note) => note.midi))), [song, small]);
  return <PianoStage source={source} range={range} showGrid={false} className="absolute inset-0" keyboardClassName="h-28 sm:h-36" />;
}

export function Hero() {
  const { t } = useI18n();
  const state = useSong(HERO_SONG);
  return (
    <section className="relative h-[min(44rem,calc(100dvh-5rem))] min-h-[34rem] overflow-hidden bg-stage [--headline:clamp(2.375rem,5.6vw,4.75rem)]">
      {state.status === "ready" && <LivePiano song={state.song} />}
      {/* Hides the notes behind the text; they come into view beside it and just above the keys. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-28 top-0 bg-linear-to-b from-bg from-[24rem] to-transparent to-[31rem] sm:bottom-36 sm:mask-linear-180 sm:mask-linear-from-80% sm:mask-linear-to-100% sm:bg-linear-to-r sm:from-[calc(2rem+var(--headline)*9.4)] sm:to-[calc(12rem+var(--headline)*9.4)]"
        aria-hidden="true"
      />
      <div className="pointer-events-none relative px-4 pt-10 sm:px-8 sm:pt-[min(7rem,13dvh)]">
        <h1 className="text-(length:--headline) font-semibold leading-[1.12] tracking-[-0.04em]">
          {t.home.headline.map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
        </h1>
        <p className="mt-6 max-w-[26rem] text-pretty text-lg text-soft">{t.home.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3 *:pointer-events-auto">
          <Button asChild size="lg">
            <Link to={playerUrl(FIRST_SONG)}>
              <PlayIcon className="size-5" aria-hidden />
              {t.home.start}
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="bg-bg/60 backdrop-blur-sm">
            <Link to="/songs">{t.home.explore}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
