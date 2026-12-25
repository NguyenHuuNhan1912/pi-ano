import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { Slider } from "~/components/ui/slider";
import { useFullscreen } from "~/hooks/use-fullscreen";
import { useI18n } from "~/i18n";
import { usePreferences } from "~/stores/preferences-store";
import { formatPercent } from "~/utils/format";
import type { ReactNode } from "react";
import { ArrowLeftIcon, ExitFullscreenIcon, FullscreenIcon, MutedIcon, SlidersIcon, VolumeIcon } from "~/components/ui/icons";

export function VolumeControl({ className }: { className?: string }) {
  const { t } = useI18n();
  const volume = usePreferences((state) => state.volume);
  const update = usePreferences((state) => state.update);
  return (
    <div className={className}>
      {volume === 0 ? <MutedIcon className="size-5 shrink-0 text-muted" aria-hidden /> : <VolumeIcon className="size-5 shrink-0 text-muted" aria-hidden />}
      <Slider label={t.settings.volume} value={volume} max={1} step={0.01} valueText={formatPercent(volume)} onChange={(next) => update({ volume: next })} />
    </div>
  );
}

interface PlayerToolbarProps {
  title: string;
  subtitle: string;
  backTo: string;
  backLabel: string;
  onOpenSettings: () => void;
  children: ReactNode;
}

export function PlayerToolbar({ title, subtitle, backTo, backLabel, onOpenSettings, children }: PlayerToolbarProps) {
  const { t } = useI18n();
  const fullscreen = useFullscreen();
  return (
    <header className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-3 pt-2 sm:px-4 lg:grid-cols-[1fr_auto_1fr]">
      <div className="flex min-w-0 items-center gap-2">
        <Button asChild variant="ghost" size="icon">
          <Link to={backTo} aria-label={backLabel}>
            <ArrowLeftIcon className="size-5" />
          </Link>
        </Button>
        <div className="min-w-0">
          <h1 className="truncate font-semibold leading-tight tracking-tight">{title}</h1>
          <p className="truncate text-sm text-muted">{subtitle}</p>
        </div>
      </div>
      <div className="max-lg:order-last max-lg:col-span-2 max-lg:justify-self-center">{children}</div>
      <div className="flex items-center justify-end gap-1">
        <VolumeControl className="mr-2 hidden w-36 items-center gap-2.5 md:flex" />
        <Button variant="ghost" size="icon" onClick={onOpenSettings} aria-label={t.player.settings}>
          <SlidersIcon className="size-5" />
        </Button>
        {fullscreen.supported && (
          <Button variant="ghost" size="icon" onClick={fullscreen.toggle} aria-label={fullscreen.active ? t.player.exitFullscreen : t.player.fullscreen}>
            {fullscreen.active ? <ExitFullscreenIcon className="size-5" /> : <FullscreenIcon className="size-5" />}
          </Button>
        )}
      </div>
    </header>
  );
}
