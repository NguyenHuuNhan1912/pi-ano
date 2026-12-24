import { InstrumentPicker } from "~/components/shared/instrument-picker";
import { Dialog } from "~/components/ui/dialog";
import { SwitchRow } from "~/components/ui/switch";
import { useKeyLayout } from "~/hooks/use-key-layout";
import { useI18n } from "~/i18n";
import type { PlaybackMode } from "~/services/storage-schema";
import { usePlayerStore } from "~/stores/player-store";
import { usePreferences } from "~/stores/preferences-store";
import { KeyboardSizeRow, KeyLayoutRow, type KeyboardSize } from "./keyboard-size-row";
import { VolumeControl } from "./player-toolbar";

interface PlayerSettingsProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: PlaybackMode;
  size: KeyboardSize;
  onSize: (size: KeyboardSize) => void;
  onAccompaniment: (on: boolean) => void;
}

export function PlayerSettings({ open, onOpenChange, mode, size, onSize, onAccompaniment }: PlayerSettingsProps) {
  const { t } = useI18n();
  const preferences = usePreferences();
  const { update } = preferences;
  const layout = useKeyLayout();
  const accompaniment = usePlayerStore((state) => state.accompaniment);
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={t.player.settings} variant="drawer">
      <VolumeControl className="mt-6 flex items-center gap-3 md:hidden" />
      <h3 className="mb-1 mt-6 text-sm text-muted">{t.settings.playing}</h3>
      {mode === "learn" && <SwitchRow label={t.player.waitForMe} description={t.player.waitForMeHelp} checked={preferences.autoPause} onChange={(autoPause) => update({ autoPause })} />}
      {mode !== "watch" && <SwitchRow label={t.player.otherHand} description={t.player.otherHandHelp} checked={accompaniment} onChange={onAccompaniment} />}
      {layout.home === null && <SwitchRow label={t.player.follow} description={t.player.followHelp} checked={preferences.followOctave} onChange={(followOctave) => update({ followOctave })} />}
      <h3 className="mb-1 mt-6 text-sm text-muted">{t.player.keyboardGroup}</h3>
      <KeyboardSizeRow size={size} onSize={onSize} canFit />
      <KeyLayoutRow />
      <SwitchRow label={t.settings.noteNames} checked={preferences.showNoteLabels} onChange={(showNoteLabels) => update({ showNoteLabels })} />
      <SwitchRow label={t.settings.fingers} checked={preferences.showFingerGuides} onChange={(showFingerGuides) => update({ showFingerGuides })} />
      <SwitchRow label={t.settings.hints} checked={preferences.showKeyboardHints} onChange={(showKeyboardHints) => update({ showKeyboardHints })} />
      <h3 className="mb-2 mt-6 text-sm text-muted">{t.song.instrument}</h3>
      <InstrumentPicker />
    </Dialog>
  );
}
