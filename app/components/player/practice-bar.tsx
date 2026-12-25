import { InstrumentSelect } from "~/components/shared/instrument-picker";
import { Button } from "~/components/ui/button";
import { LettersIcon } from "~/components/ui/icons";
import { Segmented } from "~/components/ui/segmented";
import { Select } from "~/components/ui/select";
import type { SongSection } from "~/features/songs/song-schema";
import type { PlaybackRange } from "~/features/playback/playback-engine";
import type { HandSelection, PlaybackMode } from "~/services/storage-schema";
import { useI18n } from "~/i18n";
import { usePlayerStore } from "~/stores/player-store";
import { cn } from "~/utils/cn";

const MODES = ["watch", "learn", "practice"] as const;
const HANDS = ["left", "right", "both"] as const;

function LiveStats() {
  const { t } = useI18n();
  const { correct, wrong, missed, total } = usePlayerStore((state) => state.stats);
  return (
    <dl className="flex gap-5 text-sm tabular-nums">
      <Stat label={t.player.correct} value={`${correct}/${total}`} className="text-success" />
      <Stat label={t.player.wrong} value={wrong} className={wrong ? "text-danger" : undefined} />
      <Stat label={t.player.missed} value={missed} className={missed ? "text-warning" : undefined} />
    </dl>
  );
}

function Stat({ label, value, className }: { label: string; value: string | number; className?: string }) {
  return (
    <div className="flex items-baseline gap-1.5">
      <dt className="text-muted">{label}</dt>
      <dd className={cn("font-semibold", className)}>{value}</dd>
    </div>
  );
}

interface PracticeBarProps {
  mode: PlaybackMode;
  hands: HandSelection;
  sections: SongSection[];
  onMode: (mode: PlaybackMode) => void;
  onHands: (hands: HandSelection) => void;
  onRange: (range: PlaybackRange | null) => void;
  onSheet: () => void;
}

export function PracticeBar({ mode, hands, sections, onMode, onHands, onRange, onSheet }: PracticeBarProps) {
  const { t, text } = useI18n();
  const range = usePlayerStore((state) => state.range);
  const options = [{ value: "all", label: t.player.wholeSong }, ...sections.map((section, index) => ({ value: String(index), label: text(section.name) }))];
  const selected = sections.findIndex((section) => section.startTime === range?.start);

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2 sm:px-4">
      <Segmented label={t.player.mode} value={mode} options={MODES.map((value) => ({ value, label: t.modes[value] }))} onChange={onMode} />
      {mode !== "watch" && <Segmented label={t.player.handsToPlay} value={hands} options={HANDS.map((value) => ({ value, label: t.handsShort[value], ariaLabel: t.hands[value] }))} onChange={onHands} />}
      <Select
        label={t.player.section}
        className="max-w-48"
        value={selected === -1 ? "all" : String(selected)}
        options={options}
        onChange={(value) => {
          const section = sections[Number(value)];
          onRange(section ? { start: section.startTime, end: section.endTime } : null);
        }}
      />
      <InstrumentSelect className="max-w-48" />
      <Button variant="secondary" size="sm" className="h-10" onClick={onSheet}>
        <LettersIcon className="size-4" aria-hidden />
        {t.sheet.open}
      </Button>
      <div className="ml-auto max-md:ml-0">{mode !== "watch" && <LiveStats />}</div>
    </div>
  );
}
