import { LoadingIcon, PauseIcon, PlayIcon } from "~/components/ui/icons";
import { preview, usePreview } from "~/features/playback/preview";
import { useI18n } from "~/i18n";
import { cn } from "~/utils/cn";

/** Card previews are a taste, not the whole piece. */
const PREVIEW_SECONDS = 20;

export function PreviewButton({ slug, title, className }: { slug: string; title: string; className?: string }) {
  const { t } = useI18n();
  const status = usePreview((state) => (state.slug === slug ? state.status : "idle"));
  const Icon = status === "loading" ? LoadingIcon : status === "playing" ? PauseIcon : PlayIcon;
  return (
    <button
      type="button"
      onClick={() => preview.toggle(slug, PREVIEW_SECONDS)}
      aria-label={status === "playing" ? t.song.pausePreview(title) : t.song.playPreview(title)}
      data-active={status !== "idle" || undefined}
      className={cn("grid size-11 place-items-center rounded-full bg-white text-zinc-950 shadow-lg transition-[scale,opacity,translate] duration-200 hover:scale-105 active:scale-95", className)}
    >
      <Icon className={cn("size-5", status === "loading" && "animate-spin", status !== "loading" && status !== "playing" && "translate-x-px")} aria-hidden />
    </button>
  );
}
