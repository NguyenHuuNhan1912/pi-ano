import { useEffect, useMemo, type ReactNode } from "react";
import { PianoStage } from "~/components/music/piano-roll/piano-stage";
import { fitRange } from "~/features/piano/keyboard-layout";
import { SongHeroSource } from "~/features/songs/song-hero-source";
import type { PianoSong } from "~/features/songs/song-schema";
import { usePrefersReducedMotion } from "~/hooks/use-media-query";
import type { HandSelection } from "~/services/storage-schema";

function SongPiano({ song, hands }: { song: PianoSong; hands: HandSelection }) {
  const still = usePrefersReducedMotion();
  const source = useMemo(() => new SongHeroSource(song, still), [song, still]);
  useEffect(() => source.dispose, [source]);
  useEffect(() => {
    source.hands = hands;
  }, [source, hands]);
  const range = useMemo(() => fitRange(song.notes.map((note) => note.midi)), [song]);
  return <PianoStage source={source} range={range} showGrid={false} minKeyWidth={6} className="absolute inset-0" keyboardClassName="h-(--keys)" />;
}

interface SongHeroProps {
  /** Null while the notes are still loading. */
  song: PianoSong | null;
  hands: HandSelection;
  children: ReactNode;
}

/** The song's own notes, falling onto a piano behind its title. */
export function SongHero({ song, hands, children }: SongHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-stage [--keys:4.75rem] [--runway:4.5rem] sm:[--keys:8.5rem] sm:[--runway:10rem]">
      <div className="absolute inset-x-0 bottom-0 h-(--keys) bg-key-bed" aria-hidden />
      {song && <SongPiano song={song} hands={hands} />}
      <div className="pointer-events-none relative pb-[calc(var(--keys)+var(--runway))]">
        {/* Hides the notes behind the words; they show beside them and on the way to the keys. */}
        <div className="absolute inset-x-0 -bottom-20 top-0 bg-linear-to-b from-stage/90 from-75% to-transparent sm:mask-linear-to-r sm:mask-linear-90 sm:mask-linear-from-50% sm:mask-linear-to-85% sm:from-stage/95 sm:from-70%" style={{ bottom: "calc(var(--keys) + 1.5rem)" }} aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-8 sm:pt-12 lg:pt-16">{children}</div>
      </div>
    </section>
  );
}
