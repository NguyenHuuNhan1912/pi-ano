import { RadioGroup } from "radix-ui";
import { z } from "zod";
import { Select } from "~/components/ui/select";
import instrumentsJson from "~/data/instruments.json";
import { useI18n } from "~/i18n";
import { localizedTextSchema } from "~/i18n/localized";
import { instrumentIdSchema, type InstrumentId } from "~/services/storage-schema";
import { usePreferences } from "~/stores/preferences-store";

export const instruments = z.array(z.object({ id: instrumentIdSchema, name: localizedTextSchema, description: localizedTextSchema })).parse(instrumentsJson);

export function InstrumentPicker() {
  const { t, text } = useI18n();
  const instrument = usePreferences((state) => state.instrument);
  const update = usePreferences((state) => state.update);
  return (
    <RadioGroup.Root aria-label={t.song.instrument} value={instrument} onValueChange={(id) => update({ instrument: id as InstrumentId })} className="flex flex-col gap-1">
      {instruments.map(({ id, name, description }) => (
        <RadioGroup.Item key={id} value={id} aria-label={text(name)} className="group -mx-3 flex items-center gap-3 rounded-md px-3 py-2 text-left transition-colors duration-200 hover:bg-hover">
          <span className="size-4 shrink-0 rounded-full border-[1.5px] border-faint transition-[border-width,border-color] duration-150 group-data-[state=checked]:border-[5px] group-data-[state=checked]:border-accent" />
          <span>
            <span className="block text-[15px] font-medium">{text(name)}</span>
            <span className="block text-sm text-muted">{text(description)}</span>
          </span>
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}

/** The same choice as one compact control, for toolbars. */
export function InstrumentSelect({ className }: { className?: string }) {
  const { t, text } = useI18n();
  const instrument = usePreferences((state) => state.instrument);
  const update = usePreferences((state) => state.update);
  const options = instruments.map(({ id, name }) => ({ value: id, label: text(name) }));
  return <Select label={t.song.instrument} value={instrument} options={options} onChange={(id) => update({ instrument: id })} className={className} />;
}
