import { Player } from "~/components/player/player";
import { SongError } from "~/components/shared/error-screen";
import { getI18n, pageTitle, useI18n } from "~/i18n";
import { songService } from "~/features/songs/song-service";
import { useSong } from "~/hooks/use-song";
import type { Route } from "./+types/player";

export const meta = ({ params }: Route.MetaArgs) => pageTitle(songService.getSongMeta(params.slug)?.title ?? getI18n().t.errors.songNotFound);

function PlayerSkeleton() {
  const { t } = useI18n();
  return (
    <div className="flex h-dvh flex-col gap-3 bg-panel p-4" role="status" aria-label={t.common.loadingSong}>
      <div className="flex justify-between">
        <div className="skeleton h-10 w-56 rounded-md" />
        <div className="skeleton h-10 w-40 rounded-md" />
      </div>
      <div className="skeleton h-9 w-80 max-w-full rounded-md" />
      <div className="skeleton flex-1 rounded-lg" />
      <div className="skeleton h-40 rounded-lg" />
    </div>
  );
}

export default function PlayerPage({ params }: Route.ComponentProps) {
  const state = useSong(params.slug);
  if (state.status === "loading") return <PlayerSkeleton />;
  if (state.status === "error") return <SongError error={state.error} />;
  return <Player key={state.song.id} song={state.song} />;
}
