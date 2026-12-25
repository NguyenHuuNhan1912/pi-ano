import { useEffect, useState } from "react";
import { Button } from "~/components/ui/button";
import { MetronomeIcon, PlayIcon, RecordIcon, SaveIcon, StopIcon } from "~/components/ui/icons";
import { Select } from "~/components/ui/select";
import type { FreePlayController } from "~/features/free-play/free-play-controller";
import { useI18n } from "~/i18n";
import { useFreePlay } from "~/stores/free-play-store";
import { cn } from "~/utils/cn";
import { formatTime } from "~/utils/format";

const TEMPOS = Array.from({ length: 15 }, (_, index) => 40 + index * 10).map((bpm) => ({ value: String(bpm), label: `${bpm} BPM` }));

function Elapsed({ controller }: { controller: FreePlayController }) {
  const [now, setNow] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setNow(controller.getElapsed()), 200);
    return () => clearInterval(timer);
  }, [controller]);
  return <span className="tabular-nums">{formatTime(now)}</span>;
}

interface FreePlayControlsProps {
  controller: FreePlayController;
  onRecord: () => void;
  onSave: () => void;
}

export function FreePlayControls({ controller, onRecord, onSave }: FreePlayControlsProps) {
  const { t } = useI18n();
  const { status, hasTake, unsaved, metronome, bpm } = useFreePlay();
  const recording = status === "recording";
  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="icon" aria-pressed={metronome} aria-label={t.player.metronome} title={t.player.metronome} onClick={() => controller.setMetronome(!metronome)} className={cn(metronome && "bg-accent-subtle text-accent-ink hover:text-accent-ink")}>
        <MetronomeIcon className="size-5" />
      </Button>
      {/* A take keeps one tempo, so it can't change half-way. */}
      {metronome && <Select label={t.player.speed} value={String(bpm)} options={TEMPOS} disabled={status !== "idle"} onChange={(value) => controller.setBpm(Number(value))} className="w-29" />}
      {status === "idle" ? (
        <Button variant="secondary" onClick={onRecord} aria-label={hasTake ? t.freePlay.recordAgain : t.freePlay.record} className={cn(hasTake && "max-sm:w-11 max-sm:px-0")}>
          <RecordIcon className="size-4 text-danger" aria-hidden />
          <span className={cn(hasTake && "max-sm:hidden")}>{hasTake ? t.freePlay.recordAgain : t.freePlay.record}</span>
        </Button>
      ) : (
        <Button variant="secondary" onClick={() => controller.stop()} className={cn("min-w-28", recording && "border-danger/50")} aria-label={recording ? t.freePlay.stopRecording : t.freePlay.stopPlaying}>
          <StopIcon className={cn("size-4", recording && "text-danger")} aria-hidden />
          <Elapsed controller={controller} />
        </Button>
      )}
      {hasTake && status === "idle" && (
        <>
          <Button variant="secondary" onClick={() => void controller.playTake()} aria-label={t.freePlay.listen} className="max-sm:w-11 max-sm:px-0">
            <PlayIcon className="size-4" aria-hidden />
            <span className="max-sm:hidden">{t.freePlay.listen}</span>
          </Button>
          {unsaved && (
            <Button onClick={onSave} aria-label={t.freePlay.save} className="max-sm:w-11 max-sm:px-0">
              <SaveIcon className="size-4" aria-hidden />
              <span className="max-sm:hidden">{t.freePlay.save}</span>
            </Button>
          )}
        </>
      )}
    </div>
  );
}
