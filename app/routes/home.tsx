import type { ReactNode } from "react";
import { Link } from "react-router";
import { CategoryKeys } from "~/components/home/category-keys";
import { ContinueLearning } from "~/components/home/continue-learning";
import { DailyPractice } from "~/components/home/daily-practice";
import { Hero } from "~/components/home/hero";
import { SongCard } from "~/components/music/song-card/song-card";
import { SongGrid, SongRow } from "~/components/music/song-card/song-row";
import { useI18n } from "~/i18n";
import { songService } from "~/features/songs/song-service";

function Section({ title, link, children }: { title: string; link?: string; children: ReactNode }) {
  return (
    <section>
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        {link && (
          <Link to="/songs" className="text-sm font-medium text-soft transition-colors duration-200 hover:text-fg">
            {link}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  const { t } = useI18n();
  return (
    <>
      <Hero />
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-14 sm:px-8 lg:gap-20">
        <Section title={t.home.continueTitle}>
          <ContinueLearning />
        </Section>
        <Section title={t.home.featured} link={t.home.seeAll}>
          <SongGrid>
            {songService.getFeaturedSongs().slice(0, 4).map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </SongGrid>
        </Section>
        <Section title={t.nav.categories}>
          <CategoryKeys />
        </Section>
        <DailyPractice />
        <Section title={t.home.popular}>
          <p className="-mt-3 mb-4 text-soft">{t.home.popularNote}</p>
          <div className="-mx-2 grid gap-x-8 xl:grid-cols-2">
            {songService.getPopularSongs().map((song) => (
              <SongRow key={song.id} song={song} />
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}
