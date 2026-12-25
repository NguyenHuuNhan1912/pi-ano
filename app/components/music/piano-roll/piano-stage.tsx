import { useEffect, useMemo, useRef, type PointerEvent, type ReactNode } from "react";
import { PianoKeyboard } from "~/components/music/piano-keyboard/piano-keyboard";
import type { KeyStateStore } from "~/features/piano/key-state-store";
import { createKeyboardLayout } from "~/features/piano/keyboard-layout";
import type { PianoNote, PianoSong } from "~/features/songs/song-schema";
import { useI18n } from "~/i18n";
import { useDarkTheme } from "~/hooks/use-dark-theme";
import { useKeyLayout } from "~/hooks/use-key-layout";
import { useElementSize } from "~/hooks/use-element-size";
import { useMediaQuery, usePrefersReducedMotion } from "~/hooks/use-media-query";
import { cn } from "~/utils/cn";
import { readPalette } from "./note-sprites";
import { PianoRollRenderer, type StageRenderer } from "./piano-roll-renderer";
import { TrailRenderer, type Trail } from "./trail-renderer";

/** Anything that can drive the stage: the player, free play, or the home page demo. */
export interface StageSource {
  /** Its notes fall towards the keys. Null for free play, which shows `trails`. */
  readonly song: PianoSong | null;
  readonly trails?: readonly Trail[];
  readonly keys: KeyStateStore;
  /** Advances one frame; returns the song position. */
  frame: () => number;
  isPlaying: () => boolean;
  noteStates: () => Uint8Array | null;
  /** The computer key for each note, or null if there is nothing to press. */
  keyLabels: () => readonly string[] | null;
  /** False for notes that only accompany; they are drawn dimmed. */
  emphasizes: (note: PianoNote) => boolean;
  press: (midi: number) => void;
  release: (midi: number) => void;
}

interface PianoStageProps {
  source: StageSource;
  range: { low: number; octaves: number };
  /** Computer-keyboard window; kept in view when the keyboard scrolls. */
  baseMidi?: number;
  showLabels?: boolean;
  showFingers?: boolean;
  showHints?: boolean;
  showGrid?: boolean;
  /** Narrowest white key before the keyboard scrolls; by default, wide enough to play on. */
  minKeyWidth?: number;
  className?: string;
  keyboardClassName?: string;
  children?: ReactNode;
}

/** Below this width keys get too small to hit, so the keyboard scrolls. */
const MIN_KEY = 20;
/** On touch screens, show the ten white keys of one window if fingers allow. */
const touchKeyWidth = (width: number) => Math.min(42, Math.max(34, width / 10));

export function PianoStage({ source, range, baseMidi, showLabels = false, showFingers = false, showHints = false, showGrid = true, minKeyWidth, className, keyboardClassName, children }: PianoStageProps) {
  const rollRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<StageRenderer | null>(null);
  const scrollX = useRef(0);
  const dirty = useRef(true);
  const drag = useRef<{ id: number; x: number; scroll: number } | null>(null);

  const { width, height } = useElementSize(rollRef);
  const { language } = useI18n();
  const keyLayout = useKeyLayout();
  const touchOnly = useMediaQuery("(hover: none) and (pointer: coarse)");
  const coarse = useMediaQuery("(pointer: coarse)");
  const reducedMotion = usePrefersReducedMotion();
  const dark = useDarkTheme();

  const layout = useMemo(() => createKeyboardLayout(range.low, range.octaves), [range.low, range.octaves]);
  const keyWidth = Math.max(minKeyWidth ?? (coarse ? touchKeyWidth(width) : MIN_KEY), width / layout.whiteCount);
  const scrollable = width > 0 && keyWidth * layout.whiteCount > width + 1;

  useEffect(() => {
    const renderer: StageRenderer = source.song ? new PianoRollRenderer(canvasRef.current!, source.song) : new TrailRenderer(canvasRef.current!, source.trails ?? []);
    rendererRef.current = renderer;
    let request = 0;
    let lastPosition = NaN;
    const loop = () => {
      request = requestAnimationFrame(loop);
      const position = source.frame();
      const playing = source.isPlaying();
      // Nothing moved since the last frame, so the picture is still right.
      if (!playing && position === lastPosition && !dirty.current) return;
      lastPosition = position;
      dirty.current = renderer.draw(position, scrollX.current, playing, source.noteStates(), source.keyLabels(), source.emphasizes);
    };
    // Scrolled out of view, there is nothing to draw. (Hidden tabs get no frames anyway.)
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(request);
      if (entry.isIntersecting) request = requestAnimationFrame(loop);
    });
    observer.observe(canvasRef.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(request);
      rendererRef.current = null;
    };
  }, [source]);

  useEffect(() => {
    const renderer = rendererRef.current;
    if (!renderer || !width) return;
    renderer.resize(width, height, Math.min(window.devicePixelRatio || 1, 2));
    renderer.setKeyboard(layout, keyWidth);
    dirty.current = true;
  }, [source, width, height, layout, keyWidth]);

  useEffect(() => {
    // Runs after the theme class has been applied to <html>.
    const request = requestAnimationFrame(() => {
      rendererRef.current?.setPalette(readPalette(canvasRef.current!));
      dirty.current = true;
    });
    return () => cancelAnimationFrame(request);
  }, [source, dark]);

  useEffect(() => {
    if (!rendererRef.current) return;
    rendererRef.current.options = { language, showLabels, showKeys: showHints && !touchOnly, showFingers, showGrid, sparks: !reducedMotion };
    dirty.current = true;
  }, [source, language, showLabels, showHints, touchOnly, showFingers, showGrid, reducedMotion]);

  useEffect(() => {
    // Canvas text drawn before its font arrived has to be drawn again.
    const redraw = () => {
      dirty.current = true;
    };
    document.fonts.addEventListener("loadingdone", redraw);
    return () => document.fonts.removeEventListener("loadingdone", redraw);
  }, []);

  // A new mode or hand changes which notes are highlighted.
  useEffect(() => {
    dirty.current = true;
  });

  useEffect(() => {
    if (!scrollable || baseMidi === undefined) return;
    const first = layout.byMidi[Math.max(baseMidi, layout.low)];
    const last = layout.byMidi[Math.min(baseMidi + keyLayout.span, layout.high)];
    if (!first || !last) return;
    const center = ((first.x + last.x + last.width) / 2) * keyWidth;
    scrollerRef.current?.scrollTo({ left: center - width / 2, behavior: reducedMotion ? "auto" : "smooth" });
  }, [scrollable, baseMidi, keyLayout, layout, keyWidth, width, reducedMotion]);

  // The keys take touches for playing, so dragging the roll moves the view.
  const pan = {
    onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
      drag.current = { id: event.pointerId, x: event.clientX, scroll: scrollX.current };
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    onPointerMove: (event: PointerEvent) => {
      if (drag.current?.id !== event.pointerId) return;
      scrollerRef.current?.scrollTo({ left: drag.current.scroll - (event.clientX - drag.current.x) });
    },
    onPointerUp: () => void (drag.current = null),
    onPointerCancel: () => void (drag.current = null),
  };

  return (
    <div className={cn("flex min-h-0 flex-col bg-stage", className)}>
      <div ref={rollRef} className={cn("relative min-h-0 flex-1 overflow-hidden", scrollable && "cursor-grab touch-none active:cursor-grabbing")} {...(scrollable ? pan : {})}>
        <canvas ref={canvasRef} className="absolute inset-0 size-full" aria-hidden="true" />
        {children}
      </div>
      <div
        ref={scrollerRef}
        className={cn("no-scrollbar h-[clamp(120px,24vh,210px)] shrink-0 overflow-x-auto overflow-y-hidden bg-key-bed", keyboardClassName)}
        onScroll={(event) => {
          scrollX.current = event.currentTarget.scrollLeft;
          dirty.current = true;
        }}
      >
        <div className="h-full" style={{ width: scrollable ? keyWidth * layout.whiteCount : "100%" }}>
          <PianoKeyboard
            layout={layout}
            store={source.keys}
            onPress={source.press}
            onRelease={source.release}
            showLabels={showLabels}
            showFingers={showFingers}
            keyLayout={keyLayout}
            hintBase={showHints ? baseMidi : null}
          />
        </div>
      </div>
    </div>
  );
}
