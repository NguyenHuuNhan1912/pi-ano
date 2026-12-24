import { useAudioStatus } from "~/features/audio/audio-store";
import { useMediaQuery } from "~/hooks/use-media-query";
import { useKeyLayout } from "~/hooks/use-key-layout";
import { useI18n } from "~/i18n";
import { useFreePlay } from "~/stores/free-play-store";

/** Welcome hint and notices, on top of the empty stage. */
export function FreePlayOverlay() {
  const { t } = useI18n();
  const touched = useFreePlay((state) => state.touched);
  const fallback = useAudioStatus((state) => state.status === "fallback");
  const touchOnly = useMediaQuery("(hover: none) and (pointer: coarse)");
  const { id } = useKeyLayout();
  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
      {!touched && (
        <>
          <p className="text-balance text-2xl font-semibold tracking-tight">{t.freePlay.welcome}</p>
          <p className="mt-2 max-w-lg text-balance text-soft">{touchOnly ? t.freePlay.helpTouch : t.freePlay.help[id]}</p>
        </>
      )}
      {fallback && <p role="status" className="absolute top-4 left-4 max-w-60 rounded-md bg-elevated/90 px-3 py-2 text-left text-sm text-soft">{t.player.fallback}</p>}
    </div>
  );
}
