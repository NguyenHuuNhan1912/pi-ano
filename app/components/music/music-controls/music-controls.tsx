import { Button } from "~/components/ui/button";
import { LoadingIcon, MetronomeIcon, PauseIcon, PlayIcon, RestartIcon } from "~/components/ui/icons";
import { Select } from "~/components/ui/select";
import { useI18n } from "~/i18n";
import { PLAYBACK_SPEEDS } from "~/services/storage-schema";
import type { PlayerState } from "~/stores/player-store";
import { cn } from "~/utils/cn";

const SPEED_OPTIONS = PLAYBACK_SPEEDS.map((speed) => ({ value: String(speed), label: `${speed}x` }));

interface MusicControlsProps {
  status: PlayerState["status"];
  metronome: boolean;
  speed: number;
  onToggle: () => void;
  onRestart: () => void;
  onMetronome: (on: boolean) => void;
  onSpeed: (speed: number) => void;
}

export function MusicControls({ status, metronome, speed, onToggle, onRestart, onMetronome, onSpeed }: MusicControlsProps) {
  const { t } = useI18n();
  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="icon" aria-pressed={metronome} aria-label={t.player.metronome} title={t.player.metronome} onClick={() => onMetronome(!metronome)} className={cn(metronome && "bg-accent-subtle text-accent-ink hover:text-accent-ink")}>
        <MetronomeIcon className="size-5" />
      </Button>
      <Button variant="ghost" size="icon" aria-label={t.player.restart} title={t.player.restart} onClick={onRestart}>
        <RestartIcon className="size-5" />
      </Button>
      <Button size="icon" className="size-12 rounded-full" onClick={onToggle} aria-label={status === "paused" ? t.player.play : t.player.pause} title="Space">
        {status === "loading" ? <LoadingIcon className="size-5 animate-spin" /> : status === "playing" ? <PauseIcon className="size-5" /> : <PlayIcon className="size-5 translate-x-px" />}
      </Button>
      <Select label={t.player.speed} value={String(speed)} options={SPEED_OPTIONS} onChange={(value) => onSpeed(Number(value))} className="w-21 border-transparent" />
    </div>
  );
}
