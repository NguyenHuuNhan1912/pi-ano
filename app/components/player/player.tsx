import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { MusicControls } from "~/components/music/music-controls/music-controls";
import { PianoStage } from "~/components/music/piano-roll/piano-stage";
import { PlaybackProgress } from "~/components/music/playback-progress/playback-progress";
import { SheetDialog } from "~/components/sheet/sheet-dialog";
import { fitRange, rangeAround, WHOLE_PIANO } from "~/features/piano/keyboard-layout";
import { useI18n } from "~/i18n";
import type { PianoSong } from "~/features/songs/song-schema";
import { useComputerKeyboard } from "~/hooks/use-computer-keyboard";
import { usePlayerController } from "~/hooks/use-player-controller";
import { handSelectionSchema, playbackModeSchema } from "~/services/storage-schema";
import { usePlayerStore } from "~/stores/player-store";
import { usePreferences } from "~/stores/preferences-store";
import { OctaveControl } from "./octave-control";
import type { KeyboardSize } from "./keyboard-size-row";
import { PlayerSettings } from "./player-settings";
import { PlayerToolbar } from "./player-toolbar";
import { PracticeBar } from "./practice-bar";
import { ResultDialog } from "./result-dialog";
import { StageOverlay } from "./stage-overlay";

/** Room for all 88 keys without making them hard to read. */
const WIDE = "(min-width: 1280px)";

export function Player({ song }: { song: PianoSong }) {
  const { t, text } = useI18n();
  const [params, setParams] = useSearchParams();
  const mode = playbackModeSchema.catch("learn").parse(params.get("mode"));
  const hands = handSelectionSchema.catch("right").parse(params.get("hands"));
  const setParam = (key: "mode" | "hands", value: string) =>
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        next.set(key, value);
        next.delete("from");
        return next;
      },
      { replace: true },
    );

  const [speed, setSpeed] = useState(() => usePreferences.getState().playbackSpeed);
  const [size, setSize] = useState<KeyboardSize>(() => (window.matchMedia(WIDE).matches ? "piano" : "auto"));
  const [sheetOpen, setSheetOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const controller = usePlayerController({ song, mode, hands, speed, startAt: Math.max(0, Number(params.get("from")) || 0) });

  const status = usePlayerStore((state) => state.status);
  const metronome = usePlayerStore((state) => state.metronome);
  const range = usePlayerStore((state) => state.range);
  const baseMidi = usePlayerStore((state) => state.baseMidi);
  const hasResult = usePlayerStore((state) => state.result !== null);
  const showLabels = usePreferences((state) => state.showNoteLabels);
  const showFingers = usePreferences((state) => state.showFingerGuides);
  const showHints = usePreferences((state) => state.showKeyboardHints);

  useComputerKeyboard(controller, !settingsOpen && !sheetOpen && !hasResult);
  const getPosition = useCallback(() => controller?.getPosition() ?? 0, [controller]);
  const fitted = useMemo(() => fitRange(song.notes.map((note) => note.midi)), [song]);
  const keyboard = size === "piano" ? WHOLE_PIANO : size === "auto" ? fitted : rangeAround(baseMidi, size);

  if (!controller) return null;
  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-panel pb-[env(safe-area-inset-bottom)]">
      <PlayerToolbar title={song.title} subtitle={text(song.artist)} backTo={`/songs/${song.slug}`} backLabel={t.player.back} onOpenSettings={() => setSettingsOpen(true)}>
        <MusicControls status={status} metronome={metronome} speed={speed} onToggle={() => controller.toggle()} onRestart={() => controller.restart()} onMetronome={(on) => controller.setMetronome(on)} onSpeed={setSpeed} />
      </PlayerToolbar>
      <PracticeBar mode={mode} hands={hands} sections={song.sections} onMode={(next) => setParam("mode", next)} onHands={(next) => setParam("hands", next)} onRange={(next) => controller.setRange(next)}
        onSheet={() => {
          controller.pause();
          setSheetOpen(true);
        }}
      />
      <div className="flex items-center gap-2 px-3 pb-1.5 sm:px-4">
        <PlaybackProgress className="flex-1" duration={song.duration} sections={song.sections} range={range} getPosition={getPosition} onSeek={(position) => controller.seek(position)} />
        <OctaveControl onShift={(direction) => controller.shiftOctave(direction)} />
      </div>
      <PianoStage source={controller} range={keyboard} baseMidi={baseMidi} showLabels={showLabels} showFingers={showFingers} showHints={showHints} className="flex-1">
        <StageOverlay mode={mode} onPlay={() => void controller.play()} />
      </PianoStage>
      <PlayerSettings open={settingsOpen} onOpenChange={setSettingsOpen} mode={mode} size={size} onSize={setSize} onAccompaniment={(on) => controller.setAccompaniment(on)} />
      {sheetOpen && <SheetDialog song={song} initialHand={hands === "left" ? "left" : "right"} onClose={() => setSheetOpen(false)} />}
      <ResultDialog
        song={song}
        onRetry={() => {
          controller.restart();
          void controller.play();
        }}
      />
    </main>
  );
}
