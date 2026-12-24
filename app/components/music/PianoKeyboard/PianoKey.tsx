import { memo, useCallback, useSyncExternalStore } from "react";
import { isTinyLabel } from "~/features/piano/key-map";
import { cn } from "~/utils/cn";
import {
  fingerOf,
  KEY_CORRECT,
  KEY_NEXT_LEFT,
  KEY_NEXT_RIGHT,
  KEY_PLAYING_LEFT,
  KEY_PLAYING_RIGHT,
  KEY_PRESSED,
  KEY_WRONG,
  type KeyStateStore,
} from "~/features/piano/key-state-store";

interface PianoKeyProps {
  midi: number;
  black: boolean;
  left: string;
  width: string;
  store: KeyStateStore;
  /** Note name, if it should be shown. */
  label?: string;
  showFinger: boolean;
  /** Computer key that plays this note, if any. */
  hint?: string;
}

function lightOf(state: number): string | undefined {
  if (state & KEY_WRONG) return "wrong";
  if (state & KEY_CORRECT) return "correct";
  if (state & KEY_PLAYING_RIGHT) return "right";
  if (state & KEY_PLAYING_LEFT) return "left";
  if (state & KEY_PRESSED) return "pressed";
  if (state & KEY_NEXT_RIGHT) return "next-right";
  if (state & KEY_NEXT_LEFT) return "next-left";
  return undefined;
}

const DOWN = KEY_PRESSED | KEY_PLAYING_LEFT | KEY_PLAYING_RIGHT;

/** Subscribes to its own state only, so a note never re-renders the keyboard. */
export const PianoKey = memo(function PianoKey({ midi, black, left, width, store, label, showFinger, hint }: PianoKeyProps) {
  const subscribe = useCallback((listener: () => void) => store.subscribe(midi, listener), [store, midi]);
  const state = useSyncExternalStore(subscribe, () => store.get(midi), () => 0);
  const finger = fingerOf(state);

  return (
    <div
      data-midi={midi}
      data-light={lightOf(state)}
      data-down={state & DOWN ? "" : undefined}
      className={black ? "piano-key piano-key-black" : "piano-key piano-key-white"}
      style={{ left, width }}
    >
      {showFinger && finger > 0 && <span className="piano-key-finger">{finger}</span>}
      {hint && (
        <kbd className={cn("piano-key-hint", hint.length > 1 && "piano-key-hint-shift")}>
          {hint.length > 1 && <span>⇧</span>}
          <span className={cn(isTinyLabel(hint) && "piano-key-hint-mark")}>{hint.at(-1)}</span>
        </kbd>
      )}
      {label && <span className="piano-key-label">{label}</span>}
    </div>
  );
});
