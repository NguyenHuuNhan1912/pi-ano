import { Button } from "~/components/ui/button";
import { ChevronLeftIcon, ChevronRightIcon } from "~/components/ui/icons";
import { MAX_BASE, MIN_BASE } from "~/features/piano/key-map";
import { useKeyLayout } from "~/hooks/use-key-layout";
import { useI18n } from "~/i18n";
import { usePlayerStore } from "~/stores/player-store";
import { pitchLabel } from "~/utils/pitch";

/** Moves the computer-key window, and with it the visible part of the piano. */
export function OctaveControl({ onShift }: { onShift: (direction: 1 | -1) => void }) {
  const { t, language } = useI18n();
  const base = usePlayerStore((state) => state.baseMidi);
  const { span, home } = useKeyLayout();
  // Keys that never move need no control for moving them.
  if (home !== null) return null;
  return (
    <div className="flex items-center gap-1" role="group" aria-label={t.player.octave}>
      <Button variant="ghost" size="icon" className="size-9" disabled={base <= MIN_BASE} onClick={() => onShift(-1)} aria-label={t.player.octaveDown} title={`${t.player.octaveDown} (←)`}>
        <ChevronLeftIcon className="size-6" />
      </Button>
      <span className="min-w-24 text-center max-sm:hidden text-[13px] font-medium tabular-nums text-soft">
        {t.player.range(pitchLabel(base, language), pitchLabel(base + span, language))}
      </span>
      <Button variant="ghost" size="icon" className="size-9" disabled={base >= MAX_BASE} onClick={() => onShift(1)} aria-label={t.player.octaveUp} title={`${t.player.octaveUp} (→)`}>
        <ChevronRightIcon className="size-6" />
      </Button>
    </div>
  );
}
