import { RadioGroup } from "radix-ui";
import { LoadingIcon, TickIcon } from "~/components/ui/icons";
import { band, bandIdSchema, type BandId } from "~/features/audio/band";
import { useI18n } from "~/i18n";
import { BandArt } from "./band-art";

interface BandPickerProps {
  value: BandId;
  loading: boolean;
  onChange: (id: BandId) => void;
}

export function BandPicker({ value, loading, onChange }: BandPickerProps) {
  const { t, text } = useI18n();
  return (
    <RadioGroup.Root aria-label={t.listen.instruments} value={value} onValueChange={(id) => onChange(bandIdSchema.parse(id))} className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-4 lg:grid-cols-7">
      {band.map(({ id, name }) => (
        <RadioGroup.Item
          key={id}
          value={id}
          className="group relative flex flex-col items-center gap-3 rounded-xl border border-line bg-panel px-2 pb-3.5 pt-5 transition-[translate,border-color,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-line-strong data-[state=checked]:border-accent data-[state=checked]:bg-surface data-[state=checked]:shadow-[0_0_0_1px_var(--accent)]"
        >
          <span className="grid h-18 place-items-center sm:h-24">
            <BandArt id={id} className={id === "piano" ? "w-22 sm:w-28" : "size-18 sm:size-24"} />
          </span>
          <span className="text-balance text-center text-sm font-medium sm:text-[15px]">{text(name)}</span>
          <span className="absolute right-2 top-2 hidden text-accent-ink group-data-[state=checked]:block">
            {loading ? <LoadingIcon className="size-5 animate-spin" /> : <TickIcon className="size-5" />}
          </span>
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}
