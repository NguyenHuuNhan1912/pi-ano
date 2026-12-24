import { Link } from "react-router";
import { SongCard } from "~/components/music/song-card/song-card";
import { SongGrid } from "~/components/music/song-card/song-row";
import { EmptyState } from "~/components/shared/empty-state";
import { Page } from "~/components/shared/page";
import { PageHeading } from "~/components/shared/page-heading";
import { Button } from "~/components/ui/button";
import { getI18n, pageTitle, useI18n } from "~/i18n";
import { songService } from "~/features/songs/song-service";
import { useLibrary } from "~/stores/library-store";

export const meta = () => pageTitle(getI18n().t.nav.favorites);

export default function Favorites() {
  const { t } = useI18n();
  const favorites = useLibrary((state) => state.favorites);
  const songs = favorites.flatMap((id) => songService.getSongMeta(id) ?? []);
  return (
    <Page>
      <PageHeading title={t.nav.favorites} />
      {songs.length ? (
        <SongGrid>
          {songs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </SongGrid>
      ) : (
        <EmptyState title={t.favorites.empty} action={<Button asChild><Link to="/songs">{t.common.browse}</Link></Button>}>
          {t.favorites.help}
        </EmptyState>
      )}
    </Page>
  );
}
