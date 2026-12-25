import { AnimatePresence, motion } from "motion/react";
import { PlayIcon } from "~/components/ui/icons";
import { useAudioStatus } from "~/features/audio/audio-store";
import { useI18n } from "~/i18n";
import type { PlaybackMode } from "~/services/storage-schema";
import { usePlayerStore } from "~/stores/player-store";
import { cn } from "~/utils/cn";

const FEEDBACK_COLOR = { correct: "text-success", wrong: "text-danger", early: "text-soft", missed: "text-warning" };

function Feedback() {
  const { t } = useI18n();
  const feedback = usePlayerStore((state) => state.feedback);
  if (!feedback) return null;
  return (
    <motion.p
      key={feedback.id}
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.8, ease: "easeOut", opacity: { delay: 0.25, duration: 0.55 } }}
      className={cn("absolute bottom-10 text-lg font-semibold", FEEDBACK_COLOR[feedback.kind])}
    >
      {t.player.feedback[feedback.kind]}
    </motion.p>
  );
}

/** Start prompt, loading progress and note feedback, on top of the roll. */
export function StageOverlay({ mode, onPlay }: { mode: PlaybackMode; onPlay: () => void }) {
  const { t } = useI18n();
  const status = usePlayerStore((state) => state.status);
  const waiting = usePlayerStore((state) => state.waiting);
  const hasResult = usePlayerStore((state) => state.result !== null);
  const audio = useAudioStatus();

  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
      <AnimatePresence>
        {status !== "playing" && !hasResult && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-stage/65 px-6 text-center">
            {status === "loading" ? (
              <div role="status" className="w-56">
                <p className="font-medium">{t.player.tuning}</p>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-line-strong">
                  <div className="h-full origin-left bg-accent transition-transform duration-200" style={{ transform: `scaleX(${audio.status === "loading" ? audio.progress : 0})` }} />
                </div>
              </div>
            ) : (
              <>
                <button type="button" onClick={onPlay} aria-label={t.player.play} className="pointer-events-auto grid size-18 place-items-center rounded-full bg-accent-fill text-on-accent shadow-lift transition-[scale,background-color] duration-200 hover:scale-105 active:scale-95">
                  <PlayIcon className="size-8 translate-x-0.5" aria-hidden />
                </button>
                <p className="max-w-xs text-balance font-medium">{t.player.prompt[mode]}</p>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      {waiting && <p className="absolute top-4 rounded-full bg-elevated/90 px-4 py-1.5 text-sm font-medium shadow-lift">{t.player.waiting}</p>}
      {audio.status === "fallback" && <p role="status" className="absolute top-4 left-4 max-w-60 rounded-md bg-elevated/90 px-3 py-2 text-left text-sm text-soft">{t.player.fallback}</p>}
      <Feedback />
    </div>
  );
}
