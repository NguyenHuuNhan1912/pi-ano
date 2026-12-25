import { useSearchParams } from "react-router";
import { ImportButton } from "~/components/import/import-button";
import { useImportedSongs } from "~/stores/imported-songs-store";
import { SongCard } from "~/components/music/song-card/song-card";
import { SongGrid, SongRow } from "~/components/music/song-card/song-row";
import { EmptyState } from "~/components/shared/empty-state";
import { Page } from "~/components/shared/page";
import { PageHeading } from "~/components/shared/page-heading";
import { Button } from "~/components/ui/button";
import { GridIcon, ListIcon } from "~/components/ui/icons";
import { Segmented } from "~/components/ui/segmented";
import { Select } from "~/components/ui/select";
import { getI18n, pageTitle, useI18n } from "~/i18n";
import { difficultySchema } from "~/features/songs/song-schema";
import { songService, type SongSort } from "~/features/songs/song-service";

function useFilterOptions() {
  const { t, text } = useI18n();
  const sort: { value: SongSort; label: string }[] = [
    { value: "title", label: t.library.byTitle },
    { value: "difficulty", label: t.library.byDifficulty },
    { value: "duration", label: t.library.byDuration },
  ];
  return {
    category: [{ value: "all", label: t.library.allCategories }, ...[songService.getMySongsCategory(), ...songService.getCategories()].map(({ slug, name }) => ({ value: slug, label: text(name) }))],
    difficulty: [{ value: "all", label: t.library.anyDifficulty }, ...difficultySchema.options.map((value) => ({ value, label: t.difficulty[value] }))],
    sort,
    view: [
      { value: "grid", label: <GridIcon className="size-4" />, ariaLabel: t.library.grid },
      { value: "list", label: <ListIcon className="size-4" />, ariaLabel: t.library.list },
    ] as const,
  };
}

export const meta = () => pageTitle(getI18n().t.nav.songs);

export default function Songs() {
  const { t } = useI18n();
  const options = useFilterOptions();
  useImportedSongs((state) => state.songs); // Re-render when a song is imported.
  // Filters live in the URL, so they survive reloads and can be shared.
  const [params, setParams] = useSearchParams();
  const set = (key: string, value: string, fallback: string) =>
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (value === fallback) next.delete(key);
        else next.set(key, value);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );

  const query = params.get("q") ?? "";
  const category = songService.getCategory(params.get("category") ?? "")?.slug;
  const difficulty = difficultySchema.safeParse(params.get("difficulty")).data;
  const sort = options.sort.find((option) => option.value === params.get("sort"))?.value ?? "title";
  const view = params.get("view") === "list" ? "list" : "grid";
  const songs = songService.filterSongs({ query, category, difficulty, sort });

  return (
    <Page>
      <div className="flex flex-wrap items-start justify-between gap-x-6 max-sm:mb-8 max-sm:[&>header]:mb-4">
        <PageHeading title={t.nav.songs}>{t.library.intro}</PageHeading>
        <ImportButton />
      </div>
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <Select label={t.library.category} value={category ?? "all"} options={options.category} onChange={(value) => set("category", value, "all")} />
        <Select label={t.library.difficulty} value={difficulty ?? "all"} options={options.difficulty} onChange={(value) => set("difficulty", value, "all")} />
        <Select label={t.library.sort} value={sort} options={options.sort} onChange={(value) => set("sort", value, "title")} />
        <p className="ml-1 text-sm tabular-nums text-muted" aria-live="polite">
          {t.units.songs(songs.length)}
        </p>
        <Segmented label={t.library.view} value={view} options={options.view} onChange={(value) => set("view", value, "grid")} className="ml-auto" />
      </div>

      {songs.length === 0 ? (
        <EmptyState title={t.library.noMatch} action={<Button variant="secondary" onClick={() => setParams({}, { replace: true })}>{t.library.clear}</Button>}>
          {t.library.noMatchHelp}
        </EmptyState>
      ) : view === "grid" ? (
        <SongGrid>
          {songs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </SongGrid>
      ) : (
        <div className="-mx-2">
          {songs.map((song) => (
            <SongRow key={song.id} song={song} />
          ))}
        </div>
      )}
    </Page>
  );
}
