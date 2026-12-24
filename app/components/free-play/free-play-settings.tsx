import { VolumeControl } from "~/components/player/player-toolbar";
import { KeyboardSizeRow, KeyLayoutRow, type KeyboardSize } from "~/components/player/keyboard-size-row";
import { InstrumentPicker } from "~/components/shared/instrument-picker";
import { Dialog } from "~/components/ui/dialog";
import { SwitchRow } from "~/components/ui/switch";
import { useI18n } from "~/i18n";
import { usePreferences } from "~/stores/preferences-store";

interface FreePlaySettingsProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  size: KeyboardSize;
  onSize: (size: KeyboardSize) => void;
}

export function FreePlaySettings({ open, onOpenChange, size, onSize }: FreePlaySettingsProps) {
  const { t } = useI18n();
  const { showNoteLabels, showKeyboardHints, update } = usePreferences();
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={t.player.settings} variant="drawer">
      <VolumeControl className="mt-6 flex items-center gap-3 md:hidden" />
      <h3 className="mb-1 mt-6 text-sm text-muted">{t.player.keyboardGroup}</h3>
      <KeyboardSizeRow size={size} onSize={onSize} />
      <KeyLayoutRow />
      <SwitchRow label={t.settings.noteNames} checked={showNoteLabels} onChange={(on) => update({ showNoteLabels: on })} />
      <SwitchRow label={t.settings.hints} checked={showKeyboardHints} onChange={(on) => update({ showKeyboardHints: on })} />
      <h3 className="mb-2 mt-6 text-sm text-muted">{t.song.instrument}</h3>
      <InstrumentPicker />
    </Dialog>
  );
}
