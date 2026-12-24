import { useEffect, useMemo, useState } from "react";
import { useBlocker, useNavigate, useSearchParams } from "react-router";
import { FreePlayControls } from "~/components/free-play/free-play-controls";
import { FreePlayOverlay } from "~/components/free-play/free-play-overlay";
import { FreePlaySheet, SongSelect } from "~/components/free-play/free-play-sheet";
import { InstrumentSelect } from "~/components/shared/instrument-picker";
import { FreePlaySettings } from "~/components/free-play/free-play-settings";
import { SaveTakeDialog, UnsavedTakeDialog } from "~/components/free-play/take-dialogs";
import { PianoStage } from "~/components/music/piano-roll/piano-stage";
import { OctaveControl } from "~/components/player/octave-control";
import { PlayerToolbar } from "~/components/player/player-toolbar";
import type { KeyboardSize } from "~/components/player/keyboard-size-row";
import { rangeAround, WHOLE_PIANO } from "~/features/piano/keyboard-layout";
import { useComputerKeyboard } from "~/hooks/use-computer-keyboard";
import { useKeyLayout } from "~/hooks/use-key-layout";
import { useFreePlayController } from "~/hooks/use-free-play";
import { getI18n, pageTitle, useI18n } from "~/i18n";
import { useFreePlay } from "~/stores/free-play-store";
import { useImportedSongs } from "~/stores/imported-songs-store";
import { usePlayerStore } from "~/stores/player-store";
import { usePreferences } from "~/stores/preferences-store";

export const meta = () => pageTitle(getI18n().t.nav.freePlay);

export default function FreePlay() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const songSlug = params.get("song");
  const controller = useFreePlayController();
  const [size, setSize] = useState<KeyboardSize>("piano");
  const [dialog, setDialog] = useState<"settings" | "save" | "replace" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const baseMidi = usePlayerStore((state) => state.baseMidi);
  const { home } = useKeyLayout();
  useEffect(() => usePlayerStore.setState({ baseMidi: home ?? 60 }), [controller, home]);
  const showLabels = usePreferences((state) => state.showNoteLabels);
  const showHints = usePreferences((state) => state.showKeyboardHints);
  const unsaved = useFreePlay((state) => state.unsaved);
  const range = useMemo(() => (typeof size === "number" ? rangeAround(baseMidi, size) : WHOLE_PIANO), [baseMidi, size]);

  const blocker = useBlocker(({ currentLocation, nextLocation }) => useFreePlay.getState().unsaved && currentLocation.pathname !== nextLocation.pathname);
  const leaving = blocker.state === "blocked";
  useComputerKeyboard(controller, dialog === null && !leaving);
  useEffect(() => {
    if (leaving) controller?.stop();
  }, [leaving, controller]);
  useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);

  if (!controller) return null;

  const openSave = () => {
    controller.stop();
    setError(null);
    setDialog("save");
  };
  const save = (title: string) => {
    const take = controller.named(title);
    if (!take) return;
    try {
      const song = useImportedSongs.getState().add(take);
      useFreePlay.setState({ unsaved: false });
      void navigate(`/songs/${song.slug}`);
    } catch (reason) {
      console.error("Take could not be saved", reason);
      setError(t.import.errors.storageFull);
    }
  };

  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-panel pb-[env(safe-area-inset-bottom)]">
      <PlayerToolbar title={t.nav.freePlay} subtitle={t.freePlay.subtitle} backTo="/" backLabel={t.common.goHome} onOpenSettings={() => setDialog("settings")}>
        <FreePlayControls controller={controller} onRecord={() => (unsaved ? setDialog("replace") : controller.record())} onSave={openSave} />
      </PlayerToolbar>
      <div className="flex items-center justify-between gap-3 px-3 py-1.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <InstrumentSelect className="shrink-0" />
          <SongSelect slug={songSlug} onChange={(slug) => setParams(slug ? { song: slug } : {}, { replace: true })} />
        </div>
        <OctaveControl onShift={(direction) => controller.shiftOctave(direction)} />
      </div>
      <PianoStage source={controller} range={range} baseMidi={baseMidi} showLabels={showLabels} showHints={showHints} className="flex-1">
        {songSlug ? <FreePlaySheet slug={songSlug} /> : <FreePlayOverlay />}
      </PianoStage>

      <FreePlaySettings open={dialog === "settings"} onOpenChange={(open) => setDialog(open ? "settings" : null)} size={size} onSize={setSize} />
      {dialog === "save" && <SaveTakeDialog error={error} onClose={() => setDialog(null)} onSave={save} />}
      {dialog === "replace" && (
        <UnsavedTakeDialog
          onKeep={() => setDialog(null)}
          onSave={openSave}
          onDiscard={() => {
            setDialog(null);
            controller.record();
          }}
        />
      )}
      {leaving && (
        <UnsavedTakeDialog
          onKeep={() => blocker.reset()}
          onDiscard={() => blocker.proceed()}
          onSave={() => {
            blocker.reset();
            openSave();
          }}
        />
      )}
    </main>
  );
}
