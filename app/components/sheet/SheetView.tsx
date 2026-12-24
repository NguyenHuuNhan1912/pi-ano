import { isTinyLabel } from "~/features/piano/key-map";
import type { SheetSection, SheetStep } from "~/features/sheet/letter-sheet";
import { useI18n } from "~/i18n";
import { cn } from "~/utils/cn";
import { pitchName } from "~/utils/pitch";

function Step({ step, showWords }: { step: SheetStep; showWords: boolean }) {
  const { language } = useI18n();
  const names = step.midis.map((midi) => pitchName(midi, language)).join(" ");
  return (
    <span className="flex min-w-8 flex-col items-center gap-1">
      <kbd className="flex h-8 min-w-8 items-center justify-center gap-1 rounded-md bg-hover px-1.5 font-sans text-[15px] font-semibold">
        {step.keys.map((key, index) => (
          <span key={index} className={cn(isTinyLabel(key) && "-translate-y-1 text-2xl leading-none")}>{key}</span>
        ))}
      </kbd>
      <span className={showWords ? "min-h-5 text-sm" : "min-h-5 text-xs text-muted"}>{showWords ? step.word : names}</span>
    </span>
  );
}

/** The song as letters to press, with the lyrics or the note names underneath. */
export function SheetView({ sections, showWords }: { sections: SheetSection[]; showWords: boolean }) {
  const { t, text } = useI18n();
  return (
    <div className="mt-6 flex flex-col gap-8">
      {sections.map((section, index) => (
        <section key={index}>
          {section.name && <h3 className="mb-3 font-semibold">{text(section.name)}</h3>}
          <ol className="flex flex-wrap gap-y-4">
            {section.bars.map((bar) => (
              <li key={bar.number} aria-label={t.sheet.bar(bar.number)} className="mr-3 flex flex-wrap gap-x-1.5 gap-y-2 border-r border-line-strong pr-3">
                {bar.steps.map((step, position) => (
                  <Step key={position} step={step} showWords={showWords} />
                ))}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
