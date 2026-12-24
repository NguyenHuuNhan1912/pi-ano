import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import type { SongSection } from "~/features/songs/song-schema";
import type { PlaybackRange } from "~/features/playback/playback-engine";
import { useI18n } from "~/i18n";
import { cn } from "~/utils/cn";
import { formatTime } from "~/utils/format";

interface PlaybackProgressProps {
  duration: number;
  sections: SongSection[];
  range?: PlaybackRange | null;
  getPosition: () => number;
  onSeek: (position: number) => void;
  className?: string;
}

const STEP = 5;

/**
 * Seekable progress bar. It reads the playback clock in its own animation
 * frame and writes straight to the DOM, so React does not render while playing.
 */
export function PlaybackProgress({ duration, sections, range, getPosition, onSeek, className }: PlaybackProgressProps) {
  const { t } = useI18n();
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const dragging = useRef<number | null>(null);

  useEffect(() => {
    let request = 0;
    let shown = -1;
    const loop = () => {
      request = requestAnimationFrame(loop);
      const position = Math.min(duration, Math.max(0, dragging.current ?? getPosition()));
      if (position === shown) return;
      if (Math.floor(position) !== Math.floor(shown)) {
        timeRef.current!.textContent = formatTime(position);
        trackRef.current!.setAttribute("aria-valuenow", String(Math.floor(position)));
        trackRef.current!.setAttribute("aria-valuetext", t.player.positionValue(formatTime(position), formatTime(duration)));
      }
      shown = position;
      fillRef.current!.style.transform = `scaleX(${position / duration})`;
      thumbRef.current!.style.left = `${(position / duration) * 100}%`;
    };
    request = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(request);
  }, [duration, getPosition, t]);

  const positionAt = (event: PointerEvent) => {
    const { left, width } = trackRef.current!.getBoundingClientRect();
    return Math.min(1, Math.max(0, (event.clientX - left) / width)) * duration;
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const target = { ArrowLeft: getPosition() - STEP, ArrowRight: getPosition() + STEP, Home: 0, End: duration }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    onSeek(Math.min(duration, Math.max(0, target)));
  };

  return (
    <div className={cn("flex items-center gap-3 text-[13px] tabular-nums text-muted", className)}>
      <span ref={timeRef} className="w-9 text-right">0:00</span>
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label={t.player.position}
        aria-valuemin={0}
        aria-valuemax={Math.floor(duration)}
        aria-valuenow={0}
        className="group relative flex h-7 flex-1 cursor-pointer touch-none items-center rounded-sm"
        onKeyDown={onKeyDown}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          dragging.current = positionAt(event);
        }}
        onPointerMove={(event) => {
          if (dragging.current !== null) dragging.current = positionAt(event);
        }}
        onPointerUp={() => {
          if (dragging.current !== null) onSeek(dragging.current);
          dragging.current = null;
        }}
        onPointerCancel={() => void (dragging.current = null)}
      >
        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-line-strong">
          {range && <div className="absolute inset-y-0 bg-accent/30" style={{ left: `${(range.start / duration) * 100}%`, width: `${((range.end - range.start) / duration) * 100}%` }} />}
          <div ref={fillRef} className="absolute inset-0 origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
          {sections.slice(1).map((section) => (
            <div key={section.startTime} className="absolute inset-y-0 w-0.5 bg-bg" style={{ left: `${(section.startTime / duration) * 100}%` }} />
          ))}
        </div>
        <div ref={thumbRef} className="pointer-events-none absolute size-3.5 -translate-x-1/2 rounded-full bg-fg shadow-sm transition-transform duration-150 group-hover:scale-115" />
      </div>
      <span className="w-9">{formatTime(duration)}</span>
    </div>
  );
}
