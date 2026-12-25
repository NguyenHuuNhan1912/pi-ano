import { useCallback, useMemo, useRef, type PointerEvent } from "react";
import { noteDensity } from "~/features/songs/note-density";
import type { PianoNote, SongSection } from "~/features/songs/song-schema";
import { useElementSize } from "~/hooks/use-element-size";
import { useSeekBar } from "~/hooks/use-seek-bar";
import { useI18n } from "~/i18n";
import { formatTime } from "~/utils/format";

interface DensityBarProps {
  notes: readonly PianoNote[];
  duration: number;
  sections: SongSection[];
  getPosition: () => number;
  onSeek: (position: number) => void;
}

const HEIGHT = 52;
const BAR = 3;
const PITCH = 5;
/** Roughly how wide one letter of a section name is. */
const LETTER = 6.6;

/** One path for all the bars, so the played copy only has to be clipped. */
function drawBars(density: number[]): string {
  return density
    .map((value, i) => {
      // Stretched, so a quiet verse and a full chorus look clearly different.
      const height = 4 + value ** 1.7 * (HEIGHT - 4);
      return `M${i * PITCH} ${HEIGHT}v${-height}h${BAR}v${height}z`;
    })
    .join("");
}

/** The whole song at a glance: tall where the notes are dense. Click, drag or use the arrow keys to seek. */
export function DensityBar({ notes, duration, sections, getPosition, onSeek }: DensityBarProps) {
  const { text } = useI18n();
  const boxRef = useRef<HTMLDivElement>(null);
  const playedRef = useRef<SVGSVGElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const { width } = useElementSize(boxRef);
  const slices = Math.floor(width / PITCH);
  const path = useMemo(() => (slices ? drawBars(noteDensity(notes, duration, slices)) : ""), [notes, duration, slices]);

  const onMove = useCallback((fraction: number) => {
    playedRef.current!.style.clipPath = `inset(0 ${(1 - fraction) * 100}% 0 0)`;
    headRef.current!.style.left = `${fraction * 100}%`;
  }, []);
  const { slider, positionAt } = useSeekBar({ duration, getPosition, onSeek, timeRef, onMove });

  const showTip = (event: PointerEvent<HTMLDivElement>) => {
    slider.onPointerMove(event);
    const position = positionAt(event);
    const section = sections.find(({ startTime, endTime }) => position >= startTime && position < endTime);
    tipRef.current!.style.left = `${(position / duration) * 100}%`;
    tipRef.current!.firstElementChild!.textContent = section ? `${formatTime(position)}  ${text(section.name)}` : formatTime(position);
  };

  return (
    <div className="flex min-w-0 flex-1 items-start gap-3 text-[13px] tabular-nums text-soft sm:gap-4">
      <span ref={timeRef} className="w-9 pt-7 text-right">0:00</span>
      <div className="min-w-0 flex-1">
        <div {...slider} onPointerMove={showTip} className="group relative cursor-pointer touch-none rounded-sm" style={{ height: HEIGHT }}>
          <div ref={boxRef} className="absolute inset-0 overflow-hidden">
            <svg className="absolute inset-0 size-full fill-soft/45" aria-hidden><path d={path} /></svg>
            <svg ref={playedRef} className="absolute inset-0 size-full fill-accent" style={{ clipPath: "inset(0 100% 0 0)" }} aria-hidden><path d={path} /></svg>
            {sections.slice(1).map(({ startTime }) => (
              <span key={startTime} className="absolute inset-y-0 w-1 -translate-x-1/2 bg-panel" style={{ left: `${(startTime / duration) * 100}%` }} />
            ))}
          </div>
          <div ref={headRef} className="pointer-events-none absolute -inset-y-1 w-0.5 -translate-x-1/2 rounded-full bg-fg" />
          <div ref={tipRef} className="pointer-events-none absolute -inset-y-1 w-px bg-fg/50 opacity-0 transition-opacity duration-150 group-hover:opacity-100 [@media(hover:none)]:hidden">
            <span className="absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 whitespace-pre rounded-sm bg-fg px-2 py-1 text-xs font-medium text-bg" />
          </div>
        </div>
        {sections.length > 1 && (
          <div className="relative mt-2 h-4 max-sm:hidden" aria-hidden>
            {/* A name that would be cut short is left out; pointing at the section still shows it. */}
            {sections.filter(({ name, startTime, endTime }) => ((endTime - startTime) / duration) * width >= text(name).length * LETTER).map(({ name, startTime, endTime }) => (
              <span key={startTime} className="absolute whitespace-nowrap text-xs leading-4 text-muted" style={{ left: `${(startTime / duration) * 100}%`, width: `${((endTime - startTime) / duration) * 100}%` }}>
                {text(name)}
              </span>
            ))}
          </div>
        )}
      </div>
      <span className="w-9 pt-7">{formatTime(duration)}</span>
    </div>
  );
}
