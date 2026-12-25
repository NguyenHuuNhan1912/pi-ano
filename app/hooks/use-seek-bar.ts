import { useEffect, useRef, type KeyboardEvent, type PointerEvent, type RefObject } from "react";
import { useI18n } from "~/i18n";
import { formatTime } from "~/utils/format";

interface SeekBarOptions {
  duration: number;
  getPosition: () => number;
  onSeek: (position: number) => void;
  timeRef: RefObject<HTMLElement | null>;
  /** Writes the position to the DOM; called only when it changed. Must be stable. */
  onMove: (fraction: number) => void;
}

const STEP = 5;

/**
 * Behaviour of a seekable bar. It reads the playback clock in its own animation
 * frame and writes straight to the DOM, so React does not render while playing.
 */
export function useSeekBar({ duration, getPosition, onSeek, timeRef, onMove }: SeekBarOptions) {
  const { t } = useI18n();
  const trackRef = useRef<HTMLDivElement>(null);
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
      onMove(position / duration);
    };
    request = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(request);
  }, [duration, getPosition, t, timeRef, onMove]);

  const positionAt = (event: PointerEvent) => {
    const { left, width } = trackRef.current!.getBoundingClientRect();
    return Math.min(1, Math.max(0, (event.clientX - left) / width)) * duration;
  };

  return {
    positionAt,
    slider: {
      ref: trackRef,
      role: "slider" as const,
      tabIndex: 0,
      "aria-label": t.player.position,
      "aria-valuemin": 0,
      "aria-valuemax": Math.floor(duration),
      "aria-valuenow": 0,
      onKeyDown: (event: KeyboardEvent) => {
        const target = { ArrowLeft: getPosition() - STEP, ArrowRight: getPosition() + STEP, Home: 0, End: duration }[event.key];
        if (target === undefined) return;
        event.preventDefault();
        onSeek(Math.min(duration, Math.max(0, target)));
      },
      onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        dragging.current = positionAt(event);
      },
      onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
        if (dragging.current !== null) dragging.current = positionAt(event);
      },
      onPointerUp: () => {
        if (dragging.current !== null) onSeek(dragging.current);
        dragging.current = null;
      },
      onPointerCancel: () => void (dragging.current = null),
    },
  };
}
