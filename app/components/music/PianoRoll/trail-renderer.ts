import type { KeyboardLayout } from "~/features/piano/keyboard-layout";
import { createGlow, drawLanes, type RollPalette } from "./note-sprites";
import type { RollOptions, StageRenderer } from "./piano-roll-renderer";
import { Sparks } from "./sparks";

export interface Trail {
  midi: number;
  /** Seconds, on the same clock as the drawing position. */
  start: number;
  /** Null while the key is still down. */
  end: number | null;
}

const PIXELS_PER_SECOND = 130;

/** Free play: what you play rises from the keys instead of falling on them. */
export class TrailRenderer implements StageRenderer {
  private readonly context: CanvasRenderingContext2D;
  private readonly sparks = new Sparks();
  private width = 0;
  private height = 0;
  private layout: KeyboardLayout | null = null;
  private keyWidth = 0;
  private palette: RollPalette | null = null;
  private glow: HTMLCanvasElement | null = null;
  private lastDraw = 0;
  options: RollOptions | null = null;

  constructor(private readonly canvas: HTMLCanvasElement, private readonly trails: readonly Trail[]) {
    this.context = canvas.getContext("2d", { alpha: false })!;
  }

  resize(width: number, height: number, dpr: number) {
    this.width = width;
    this.height = height;
    this.canvas.width = Math.round(width * dpr);
    this.canvas.height = Math.round(height * dpr);
    this.context.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  setKeyboard(layout: KeyboardLayout, keyWidth: number) {
    this.layout = layout;
    this.keyWidth = keyWidth;
  }

  setPalette(palette: RollPalette) {
    this.palette = palette;
    this.glow = createGlow(palette.right);
  }

  draw(now: number, scrollX: number): boolean {
    const { context, layout, palette, width, height, keyWidth } = this;
    if (!layout || !palette || !width || !height) return false;
    const wall = performance.now() / 1000;
    const elapsed = Math.min(wall - this.lastDraw, 0.05);
    this.lastDraw = wall;

    context.fillStyle = palette.background;
    context.fillRect(0, 0, width, height);
    drawLanes(context, layout, palette, keyWidth, scrollX, height);

    for (const trail of this.trails) {
      const key = layout.byMidi[trail.midi];
      if (!key) continue;
      const x = key.x * keyWidth - scrollX;
      const w = key.width * keyWidth;
      const bottom = height - (trail.end === null ? 0 : now - trail.end) * PIXELS_PER_SECOND;
      const top = Math.min(bottom - 6, height - (now - trail.start) * PIXELS_PER_SECOND);
      if (x + w < 0 || x > width || bottom < 0) continue;
      if (trail.end === null) this.drawLight(x, w, palette);
      const inset = Math.min(2, w * 0.06);
      // Notes fade as they drift away.
      context.globalAlpha = Math.max(0.15, Math.min(1, bottom / height));
      context.fillStyle = palette.right;
      context.beginPath();
      context.roundRect(x + inset, top, w - inset * 2, bottom - top, Math.min(6, w / 2 - inset, (bottom - top) / 2));
      context.fill();
      context.globalAlpha = 1;
    }
    const alive = !!this.options?.sparks && this.sparks.draw(context, elapsed, palette.right, palette.left);
    context.globalAlpha = 0.85;
    context.fillStyle = palette.right;
    context.fillRect(0, height - 2, width, 2);
    context.globalAlpha = 1;
    return alive;
  }

  private drawLight(x: number, w: number, palette: RollPalette) {
    const { context, height } = this;
    const size = Math.max(w * 4.5, 90);
    context.globalCompositeOperation = palette.additive ? "lighter" : "source-over";
    context.globalAlpha = 0.9;
    context.drawImage(this.glow!, x + w / 2 - size / 2, height - size / 2, size, size);
    context.globalCompositeOperation = "source-over";
    if (this.options?.sparks && Math.random() < 0.3) this.sparks.emit(x, height - 2, w, true);
  }
}
