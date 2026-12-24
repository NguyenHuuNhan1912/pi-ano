import { useEffect, useRef, type PointerEvent } from "react";

interface KeyInput {
  press: (midi: number) => void;
  release: (midi: number) => void;
}

function keyAt(x: number, y: number): number | null {
  const key = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-midi]");
  return key ? Number(key.dataset.midi) : null;
}

/** Mouse and multi-touch input: each pointer holds one key and can slide. */
export function usePianoPointer({ press, release }: KeyInput) {
  const pointers = useRef(new Map<number, number | null>());

  useEffect(() => {
    const active = pointers.current;
    const lift = (event: globalThis.PointerEvent) => {
      const midi = active.get(event.pointerId);
      active.delete(event.pointerId);
      // Another finger may still be holding the same key.
      if (midi != null && ![...active.values()].includes(midi)) release(midi);
    };
    window.addEventListener("pointerup", lift);
    window.addEventListener("pointercancel", lift);
    return () => {
      window.removeEventListener("pointerup", lift);
      window.removeEventListener("pointercancel", lift);
      for (const midi of active.values()) if (midi != null) release(midi);
      active.clear();
    };
  }, [release]);

  return {
    onPointerDown(event: PointerEvent) {
      if (event.button !== 0) return;
      // Touch captures the pointer implicitly, which would block sliding.
      const target = event.target as Element;
      if (target.hasPointerCapture(event.pointerId)) target.releasePointerCapture(event.pointerId);
      const midi = keyAt(event.clientX, event.clientY);
      pointers.current.set(event.pointerId, midi);
      if (midi !== null) press(midi);
    },
    onPointerMove(event: PointerEvent) {
      const active = pointers.current;
      if (!active.has(event.pointerId)) return;
      const previous = active.get(event.pointerId);
      const midi = keyAt(event.clientX, event.clientY);
      if (midi === previous) return;
      active.set(event.pointerId, midi);
      if (previous != null && ![...active.values()].includes(previous)) release(previous);
      if (midi !== null) press(midi);
    },
  };
}
