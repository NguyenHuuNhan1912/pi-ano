import { SheetContent } from "~/components/sheet/sheet-content";
import { Select } from "~/components/ui/select";
import { songService } from "~/features/songs/song-service";
import { useSong } from "~/hooks/use-song";
import { useI18n } from "~/i18n";
import { usePlayerStore } from "~/stores/player-store";

const NONE = "none";

export function SongSelect({ slug, onChange }: { slug: string | null; onChange: (slug: string | null) => void }) {
  const { t } = useI18n();
  const options = [{ value: NONE, label: t.freePlay.noSong }, ...songService.filterSongs({ sort: "title" }).map((song) => ({ value: song.slug, label: song.title }))];
  return <Select label={t.freePlay.chooseSong} value={slug ?? NONE} options={options} onChange={(value) => onChange(value === NONE ? null : value)} className="min-w-0 max-w-64" />;
}

/** A song's letters above the keys, to read while playing. Not a dialog, so the piano keeps working. */
export function FreePlaySheet({ slug }: { slug: string }) {
  const { t } = useI18n();
  const state = useSong(slug);
  const baseMidi = usePlayerStore((player) => player.baseMidi);
  return (
    <section
      tabIndex={0}
      aria-label={t.sheet.open}
      // Dragging here scrolls the sheet; elsewhere on the stage it moves the piano.
      onPointerDown={(event) => event.stopPropagation()}
      className="absolute inset-0 cursor-auto touch-pan-y overflow-y-auto overscroll-contain bg-stage/90 px-4 py-4 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {state.status === "loading" && <p role="status" className="text-soft">{t.common.loadingSong}</p>}
        {state.status === "error" && <p role="alert" className="text-soft">{t.errors.songBroken}</p>}
        {state.status === "ready" && (
          <>
            <h2 className="text-lg font-semibold tracking-tight">{state.song.title}</h2>
            <SheetContent key={state.song.id} song={state.song} baseMidi={baseMidi} />
          </>
        )}
      </div>
    </section>
  );
}
