import { animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { Dialog } from "~/components/ui/dialog";
import type { Messages } from "~/i18n/vi";
import type { SongMeta } from "~/features/songs/song-schema";
import { useI18n } from "~/i18n";
import { usePlayerStore, type PracticeResult } from "~/stores/player-store";
import { formatPercent } from "~/utils/format";

function verdict(accuracy: number, { result }: Messages): { title: string; tip: string } {
  if (accuracy >= 0.95) return { title: result.great, tip: result.greatTip };
  if (accuracy >= 0.8) return { title: result.good, tip: result.goodTip };
  return { title: accuracy >= 0.5 ? result.fair : result.start, tip: result.fairTip };
}

const RADIUS = 70;
const LENGTH = 2 * Math.PI * RADIUS;

function AccuracyRing({ accuracy }: { accuracy: number }) {
  const { t } = useI18n();
  const numberRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const show = (value: number) => {
      if (numberRef.current) numberRef.current.textContent = formatPercent(value);
    };
    if (reduced) return show(accuracy);
    const animation = animate(0, accuracy, { duration: 1, ease: "easeOut", onUpdate: show });
    return () => animation.stop();
  }, [accuracy, reduced]);

  return (
    <div className="relative mx-auto my-6 size-40" role="img" aria-label={t.result.accuracyLabel(formatPercent(accuracy))}>
      <svg viewBox="0 0 160 160" className="size-full -rotate-90">
        <circle cx="80" cy="80" r={RADIUS} fill="none" stroke="var(--line-strong)" strokeWidth="8" />
        <motion.circle cx="80" cy="80" r={RADIUS} fill="none" stroke="var(--accent)" strokeWidth="8" strokeLinecap={accuracy > 0 ? "round" : "butt"} strokeDasharray={LENGTH} initial={{ strokeDashoffset: reduced ? LENGTH * (1 - accuracy) : LENGTH }} animate={{ strokeDashoffset: LENGTH * (1 - accuracy) }} transition={{ duration: 1, ease: "easeOut" }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span ref={numberRef} className="text-4xl font-semibold tabular-nums tracking-tight" />
        <span className="text-sm text-muted">{t.result.accuracy}</span>
      </div>
    </div>
  );
}

function ResultBody({ result, song, onRetry }: { result: PracticeResult; song: SongMeta; onRetry: () => void }) {
  const { t, formatPracticeTime } = useI18n();
  const rows = [
    [t.result.correct, result.correct],
    [t.result.wrong, result.wrong],
    [t.result.missed, result.missed],
    [t.result.total, result.total],
    [t.result.time, formatPracticeTime(result.durationSeconds)],
  ];
  return (
    <>
      <AccuracyRing accuracy={result.accuracy} />
      <dl className="divide-y divide-line text-[15px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between py-2.5">
            <dt className="text-soft">{label}</dt>
            <dd className="font-medium tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <Button asChild variant="secondary">
          <Link to={`/songs/${song.slug}`}>{t.player.back}</Link>
        </Button>
        <Button onClick={onRetry}>{t.result.retry}</Button>
      </div>
    </>
  );
}

export function ResultDialog({ song, onRetry }: { song: SongMeta; onRetry: () => void }) {
  const { t } = useI18n();
  const result = usePlayerStore((state) => state.result);
  const { title, tip } = verdict(result?.accuracy ?? 0, t);
  return (
    <Dialog open={result !== null} onOpenChange={(open) => !open && usePlayerStore.setState({ result: null })} title={title} description={tip}>
      {result && <ResultBody result={result} song={song} onRetry={onRetry} />}
    </Dialog>
  );
}
