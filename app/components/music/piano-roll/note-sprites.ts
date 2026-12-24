import type { KeyboardLayout } from "~/features/piano/keyboard-layout";

export interface RollPalette {
  background: string;
  right: string;
  left: string;
  hit: string;
  missed: string;
  grid: string;
  gridStrong: string;
  text: string;
  /** Text drawn on top of a note. */
  ink: string;
  additive: boolean;
}

/** Reads the current theme's colours from CSS so the canvas always matches it. */
export function readPalette(element: Element): RollPalette {
  const style = getComputedStyle(element);
  const color = (name: string) => style.getPropertyValue(name).trim();
  return {
    background: color("--stage"),
    right: color("--hand-right"),
    left: color("--hand-left"),
    hit: color("--note-hit"),
    missed: color("--faint"),
    grid: color("--stage-grid"),
    gridStrong: color("--stage-grid-strong"),
    text: color("--muted"),
    ink: color("--note-ink"),
    additive: document.documentElement.classList.contains("dark"),
  };
}

/**
 * Pre-renders a soft light. Stretching a bitmap is far cheaper than
 * `shadowBlur`, which would re-blur every note on every frame.
 */
export function createGlow(color: string): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d")!;
  context.fillStyle = color;
  context.fillRect(0, 0, 128, 128);
  context.globalCompositeOperation = "destination-in";
  const mask = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  mask.addColorStop(0, "rgba(0,0,0,0.75)");
  mask.addColorStop(0.35, "rgba(0,0,0,0.28)");
  mask.addColorStop(1, "rgba(0,0,0,0)");
  context.fillStyle = mask;
  context.fillRect(0, 0, 128, 128);
  return canvas;
}

/** Faint vertical lines that tie the stage to the keys below it. */
export function drawLanes(context: CanvasRenderingContext2D, layout: KeyboardLayout, palette: RollPalette, keyWidth: number, scrollX: number, height: number) {
  for (let midi = layout.low; midi <= layout.high; midi++) {
    const key = layout.byMidi[midi]!;
    // C starts each octave, F marks where its second group begins.
    const pitchClass = midi % 12;
    if (pitchClass !== 0 && pitchClass !== 5) continue;
    context.fillStyle = pitchClass === 0 ? palette.gridStrong : palette.grid;
    context.fillRect(Math.round(key.x * keyWidth - scrollX), 0, 1, height);
  }
}
