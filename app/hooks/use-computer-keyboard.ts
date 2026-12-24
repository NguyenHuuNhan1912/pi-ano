import { useEffect } from "react";
import { usePlayerStore } from "~/stores/player-store";
import { useKeyLayout } from "./use-key-layout";

interface KeyboardControls {
  press: (midi: number) => void;
  release: (midi: number) => void;
  toggle: () => void;
  shiftOctave: (direction: 1 | -1) => void;
}

/** Elements that need the keys for themselves. */
const OWNS_KEYS = 'input, textarea, select, [contenteditable="true"], [role="dialog"], [role="listbox"]';
const OWNS_ARROWS = '[role="slider"], [role="radio"]';

/** Plays the piano from the computer keyboard; Space and arrows control it. */
export function useComputerKeyboard(controls: KeyboardControls | null, enabled: boolean) {
  const layout = useKeyLayout();
  useEffect(() => {
    if (!controls || !enabled) return;
    // Remember which note each key started, as the octave may shift meanwhile.
    const held = new Map<string, number>();

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as Element;
      if (event.ctrlKey || event.metaKey || event.altKey || target.closest?.(OWNS_KEYS)) return;
      const binding = layout.bindings.find(({ code }) => code === event.code);
      if (binding) {
        event.preventDefault();
        // A focused dropdown would take letters and digits as a search.
        event.stopPropagation();
        if (event.repeat || held.has(event.code)) return;
        const midi = usePlayerStore.getState().baseMidi + binding.offset + (event.shiftKey ? binding.shift : 0);
        held.set(event.code, midi);
        controls.press(midi);
      } else if (event.code === "Space") {
        event.preventDefault();
        if (!event.repeat) controls.toggle();
      } else if (layout.home === null && (event.code === "ArrowLeft" || event.code === "ArrowRight") && !target.closest?.(OWNS_ARROWS)) {
        event.preventDefault();
        controls.shiftOctave(event.code === "ArrowLeft" ? -1 : 1);
      }
    };
    const onKeyUp = (event: KeyboardEvent) => {
      // A focused button would otherwise also be clicked by Space.
      if (event.code === "Space" && !(event.target as Element).closest?.(OWNS_KEYS)) event.preventDefault();
      const midi = held.get(event.code);
      if (midi === undefined) return;
      held.delete(event.code);
      controls.release(midi);
    };
    const releaseAll = () => {
      for (const midi of held.values()) controls.release(midi);
      held.clear();
    };

    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", releaseAll);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", releaseAll);
      releaseAll();
    };
  }, [controls, enabled, layout]);
}
