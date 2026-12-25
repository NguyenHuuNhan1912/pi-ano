import { HandIcon } from "~/components/ui/icons";
import { Segmented } from "~/components/ui/segmented";
import { useI18n } from "~/i18n";
import type { HandSelection } from "~/services/storage-schema";
import { cn } from "~/utils/cn";

const HANDS = ["left", "right", "both"] as const;

/** Seen from above, as on the keys: the thumbs point at each other. */
function Hands({ value, selected }: { value: HandSelection; selected: boolean }) {
  return (
    <span className="flex" aria-hidden>
      {value !== "right" && <HandIcon className={cn("size-[18px] -scale-x-100 transition-colors duration-200", selected && "text-hand-left")} />}
      {value !== "left" && <HandIcon className={cn("size-[18px] transition-colors duration-200", selected && "text-hand-right")} />}
    </span>
  );
}

export function HandPicker({ value, onChange }: { value: HandSelection; onChange: (hands: HandSelection) => void }) {
  const { t } = useI18n();
  const options = HANDS.map((hands) => ({
    value: hands,
    ariaLabel: t.hands[hands],
    label: (
      <>
        <Hands value={hands} selected={hands === value} />
        <span className="max-sm:hidden">{t.hands[hands]}</span>
        <span className="sm:hidden">{t.handsShort[hands]}</span>
      </>
    ),
  }));
  return <Segmented label={t.song.whichHand} value={value} options={options} onChange={onChange} className="max-sm:w-full [&_button]:h-11" />;
}
