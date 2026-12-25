import { useState } from "react";
import { ImportIcon, LoadingIcon } from "~/components/ui/icons";
import { useI18n } from "~/i18n";
import { cn } from "~/utils/cn";

export function FileDrop({ busy, onFile }: { busy: boolean; onFile: (file: File) => void }) {
  const { t } = useI18n();
  const [over, setOver] = useState(false);
  const Icon = busy ? LoadingIcon : ImportIcon;
  return (
    <label
      onDragOver={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setOver(false);
        const file = event.dataTransfer.files[0];
        if (file) onFile(file);
      }}
      className={cn(
        "mt-6 flex cursor-pointer flex-col items-center rounded-lg border-2 border-dashed border-line-strong px-6 py-12 text-center transition-colors duration-200 hover:bg-hover has-focus-visible:border-accent",
        over && "border-accent bg-accent-subtle",
      )}
    >
      <Icon className={cn("size-8 text-accent-ink", busy && "animate-spin")} aria-hidden />
      <span className="mt-3 font-medium">{busy ? t.import.reading : t.import.choose}</span>
      <span className="mt-1 text-sm text-muted">{t.import.chooseHelp}</span>
      <input
        type="file"
        accept=".mid,.midi,.kar,audio/midi,audio/x-midi"
        className="sr-only"
        disabled={busy}
        onChange={(event) => {
          const file = event.target.files?.[0];
          // Lets the same file be picked again after an error.
          event.target.value = "";
          if (file) onFile(file);
        }}
      />
    </label>
  );
}
