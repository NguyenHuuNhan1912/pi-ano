import { RadioGroup } from "radix-ui";
import { useEffect } from "react";
import { instruments } from "~/components/shared/instrument-picker";
import { Button } from "~/components/ui/button";
import { useAudioStatus } from "~/features/audio/audio-store";
import { audition, useAudition } from "~/features/audio/audition";
import { preview } from "~/features/playback/preview";
import { useI18n } from "~/i18n";
import type { InstrumentId } from "~/services/storage-schema";
import { usePreferences } from "~/stores/preferences-store";
import { InstrumentArt } from "./instrument-art";
import { LoadingIcon, StopIcon, TickIcon, VolumeIcon } from "~/components/ui/icons";

export function InstrumentCards() {
  const { t, text } = useI18n();
  const instrument = usePreferences((state) => state.instrument);
  const update = usePreferences((state) => state.update);
  const sounding = useAudition((state) => state.instrument);
  const loading = useAudioStatus((state) => state.status === "loading");
  useEffect(() => audition.stop, []);

  return (
    <RadioGroup.Root aria-label={t.song.instrument} value={instrument} onValueChange={(id) => update({ instrument: id as InstrumentId })} className="grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 xl:grid-cols-5">
      {instruments.map(({ id, name, description }) => (
        <div key={id} className="relative">
          <RadioGroup.Item
            value={id}
            aria-label={text(name)}
            className="group flex size-full items-center gap-4 rounded-xl border border-line bg-panel p-4 pr-16 text-left transition-[translate,border-color,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-line-strong data-[state=checked]:border-accent data-[state=checked]:bg-surface data-[state=checked]:shadow-[0_0_0_1px_var(--accent)] md:flex-col md:items-start xl:p-4"
          >
            <InstrumentArt id={id} className="w-20 shrink-0 md:w-28" />
            <span className="min-w-0">
              <span className="flex items-center gap-2 font-semibold">
                {text(name)}
                <TickIcon className="hidden size-6 shrink-0 text-accent-ink group-data-[state=checked]:block" />
              </span>
              <span className="mt-1 block text-pretty text-sm text-soft">{text(description)}</span>
            </span>
          </RadioGroup.Item>
          <Button
            variant="secondary"
            size="icon"
            className="absolute right-4 top-4 size-11 rounded-full bg-elevated"
            aria-label={sounding === id ? t.song.stopInstrument(text(name)) : t.song.hearInstrument(text(name))}
            title={sounding === id ? t.song.stopInstrument(text(name)) : t.song.hearInstrument(text(name))}
            onClick={() => {
              preview.stop();
              void audition.toggle(id);
            }}
          >
            {sounding !== id ? <VolumeIcon className="size-5" /> : loading ? <LoadingIcon className="size-5 animate-spin" /> : <StopIcon className="size-4" />}
          </Button>
        </div>
      ))}
    </RadioGroup.Root>
  );
}
