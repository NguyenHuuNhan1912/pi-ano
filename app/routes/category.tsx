import { Link } from "react-router";
import { SongCard } from "~/components/music/song-card/song-card";
import { SongGrid } from "~/components/music/song-card/song-row";
import { EmptyState } from "~/components/shared/empty-state";
import { Page } from "~/components/shared/page";
import { PageHeading } from "~/components/shared/page-heading";
import { Button } from "~/components/ui/button";
import { getI18n, pageTitle, useI18n } from "~/i18n";
import { songService } from "~/features/songs/song-service";
import { ImportButton } from "~/components/import/import-button";
import { MY_SONGS } from "~/features/import/build-song";
import { useImportedSongs } from "~/stores/imported-songs-store";
import type { Route } from "./+types/category";

export function meta({ params }: Route.MetaArgs) {
  const { t, text } = getI18n();
  const category = songService.getCategory(params.slug);
  return pageTitle(category ? text(category.name) : t.library.categoryNotFound);
}

export default function CategoryPage({ params }: Route.ComponentProps) {
  const { t, text } = useI18n();
  useImportedSongs((state) => state.songs); // Re-render when a song is imported or deleted.
  const category = songService.getCategory(params.slug);
  if (!category) {
    return (
      <EmptyState title={t.library.categoryNotFound} action={<Button asChild><Link to="/songs">{t.common.browse}</Link></Button>}>
        {t.library.categoryNotFoundHelp}
      </EmptyState>
    );
  }
  const songs = songService.getSongsByCategory(category.slug);
  const isMine = category.slug === MY_SONGS;
  return (
    <Page>
      <PageHeading title={text(category.name)}>{text(category.description)}</PageHeading>
      {isMine && songs.length > 0 && <div className="mb-8"><ImportButton /></div>}
      {isMine && !songs.length && (
        <EmptyState title={t.import.empty} action={<ImportButton variant="primary" />}>
          {t.import.help}
        </EmptyState>
      )}
      <SongGrid>
        {songs.map((song) => (
          <SongCard key={song.id} song={song} />
        ))}
      </SongGrid>
    </Page>
  );
}
