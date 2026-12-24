import { Select } from "~/components/ui/select";
import { Segmented } from "~/components/ui/segmented";
import { MAX_OCTAVES, MIN_OCTAVES } from "~/features/piano/keyboard-layout";
import { useI18n } from "~/i18n";
import { usePreferences } from "~/stores/preferences-store";

/** `piano` is all 88 keys, `auto` just what the song needs. */
export type KeyboardSize = "auto" | "piano" | number;

const OCTAVES = Array.from({ length: MAX_OCTAVES - MIN_OCTAVES + 1 }, (_, index) => MIN_OCTAVES + index);

interface KeyboardSizeRowProps {
  size: KeyboardSize;
  onSize: (size: KeyboardSize) => void;
  /** Free play has no song to fit. */
  canFit?: boolean;
}

export function KeyboardSizeRow({ size, onSize, canFit = false }: KeyboardSizeRowProps) {
  const { t } = useI18n();
  const options = [
    { value: "piano", label: t.player.wholePiano },
    ...(canFit ? [{ value: "auto", label: t.player.fitSong }] : []),
    ...OCTAVES.map((count) => ({ value: String(count), label: t.player.octaves(count) })),
  ];
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <span className="text-[15px] font-medium">{t.player.size}</span>
      <Select label={t.player.keyboardSize} value={String(size)} options={options} onChange={(value) => onSize(value === "auto" || value === "piano" ? value : Number(value))} />
    </div>
  );
}

export function KeyLayoutRow() {
  const { t } = useI18n();
  const keyLayout = usePreferences((state) => state.keyLayout);
  const update = usePreferences((state) => state.update);
  return (
    <div className="py-3 [@media(hover:none)_and_(pointer:coarse)]:hidden">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <span className="text-[15px] font-medium">{t.settings.keyLayout}</span>
        <Segmented label={t.settings.keyLayout} value={keyLayout} options={(["full", "compact"] as const).map((value) => ({ value, label: t.settings.keyLayouts[value] }))} onChange={(next) => update({ keyLayout: next })} />
      </div>
      <p className="mt-1.5 text-pretty text-sm text-muted">{t.settings.keyLayoutHelp[keyLayout]}</p>
    </div>
  );
}
