import { useCallback, useRef } from "react";
import type { PlaybackRange } from "~/features/playback/playback-engine";
import type { SongSection } from "~/features/songs/song-schema";
import { useSeekBar } from "~/hooks/use-seek-bar";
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

/** A thin seekable bar, for toolbars. */
export function PlaybackProgress({ duration, sections, range, getPosition, onSeek, className }: PlaybackProgressProps) {
  const fillRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const onMove = useCallback((fraction: number) => {
    fillRef.current!.style.transform = `scaleX(${fraction})`;
    thumbRef.current!.style.left = `${fraction * 100}%`;
  }, []);
  const { slider } = useSeekBar({ duration, getPosition, onSeek, timeRef, onMove });

  return (
    <div className={cn("flex items-center gap-3 text-[13px] tabular-nums text-muted", className)}>
      <span ref={timeRef} className="w-9 text-right">0:00</span>
      <div {...slider} className="group relative flex h-7 flex-1 cursor-pointer touch-none items-center rounded-sm">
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
