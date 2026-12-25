import type { ComponentType } from "react";
import { Link } from "react-router";
import { playerUrl } from "~/features/songs/player-url";
import { useI18n } from "~/i18n";
import type { HandSelection } from "~/services/storage-schema";
import { cn } from "~/utils/cn";
import { LearnArt, PracticeArt, WatchArt } from "./mode-art";

const CARD =
  "group relative flex overflow-hidden rounded-xl border bg-surface shadow-lift transition-[translate,border-color] duration-200 hover:-translate-y-1 active:translate-y-0";

function SmallCard({ to, title, body, art: Art, className }: { to: string; title: string; body: string; art: ComponentType; className?: string }) {
  return (
    <Link to={to} className={cn(CARD, "items-center gap-5 border-line p-5 hover:border-line-strong sm:gap-7 sm:p-6", className)}>
      <span className="min-w-0 flex-1">
        <span className="block text-xl font-semibold tracking-tight">{title}</span>
        <span className="mt-1.5 block text-pretty text-soft">{body}</span>
      </span>
      <span className="grid w-24 shrink-0 place-items-center sm:w-44 xl:w-52">
        <Art />
      </span>
    </Link>
  );
}

/** Three ways to play. Learn comes first and largest: it is where to start. */
export function ModeCards({ slug, hands }: { slug: string; hands: HandSelection }) {
  const { t } = useI18n();
  return (
    <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr] lg:grid-rows-2">
      <Link to={playerUrl(slug, "learn", hands)} className={cn(CARD, "flex-col border-accent/45 hover:border-accent lg:row-span-2")}>
        <span className="flex flex-1 flex-col p-5 sm:p-7">
          <span className="text-sm font-medium text-accent-ink">{t.song.recommended}</span>
          <span className="mt-1 text-3xl font-semibold tracking-tight">{t.song.learnTitle}</span>
          <span className="mt-2 max-w-md text-pretty text-lg text-soft">{t.song.learnText}</span>
        </span>
        <span className="block bg-stage px-5 sm:px-7">
          <LearnArt />
        </span>
      </Link>
      <SmallCard to={playerUrl(slug, "watch", hands)} title={t.song.watchTitle} body={t.song.watchText} art={WatchArt} />
      <SmallCard to={playerUrl(slug, "practice", hands)} title={t.song.practiceTitle} body={t.song.practiceText} art={PracticeArt} />
    </div>
  );
}
