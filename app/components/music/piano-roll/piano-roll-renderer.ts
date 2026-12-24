import { isTinyLabel } from "~/features/piano/key-map";
import type { KeyboardLayout } from "~/features/piano/keyboard-layout";
import { firstNoteFrom, longestDuration } from "~/features/playback/note-index";
import { NOTE_HIT, NOTE_MISSED } from "~/features/practice/note-matcher";
import type { PianoNote, PianoSong } from "~/features/songs/song-schema";
import type { Language } from "~/i18n/localized";
import { pitchName } from "~/utils/pitch";
import { createGlow, drawLanes, type RollPalette } from "./note-sprites";
import { Sparks } from "./sparks";

export interface RollOptions {
  language: Language;
  /** Show the computer key to press instead of the note name. */
  showKeys: boolean;
  showLabels: boolean;
  showFingers: boolean;
  showGrid: boolean;
  sparks: boolean;
}

/** What the stage needs from whatever paints its canvas. */
export interface StageRenderer {
  options: RollOptions | null;
  resize: (width: number, height: number, dpr: number) => void;
  setKeyboard: (layout: KeyboardLayout, keyWidth: number) => void;
  setPalette: (palette: RollPalette) => void;
  /** Returns true while something is still animating on its own. */
  draw: (position: number, scrollX: number, playing: boolean, states: Uint8Array | null, keyLabels: readonly string[] | null, emphasizes: (note: PianoNote) => boolean) => boolean;
}

/** Song seconds between the top edge and the target line. */
const VISIBLE_SECONDS = 3.2;
const NOTE_GAP = 3;

/** Draws the falling notes. Knows nothing about React, audio or scoring. */
export class PianoRollRenderer implements StageRenderer {
  private readonly context: CanvasRenderingContext2D;
  private readonly longest: number;
  private readonly sparks = new Sparks();
  private width = 0;
  private height = 0;
  private layout: KeyboardLayout | null = null;
  private keyWidth = 0;
  private palette: RollPalette | null = null;
  private glowRight: HTMLCanvasElement | null = null;
  private glowLeft: HTMLCanvasElement | null = null;
  private lastDraw = 0;

  options: RollOptions = { language: "vi", showKeys: false, showLabels: false, showFingers: false, showGrid: true, sparks: true };

  constructor(private readonly canvas: HTMLCanvasElement, private readonly song: PianoSong) {
    this.context = canvas.getContext("2d", { alpha: false })!;
    this.longest = longestDuration(song.notes);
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
    this.glowRight = createGlow(palette.right);
    this.glowLeft = createGlow(palette.left);
  }

  draw(position: number, scrollX: number, playing: boolean, states: Uint8Array | null, keyLabels: readonly string[] | null, emphasizes: (note: PianoNote) => boolean): boolean {
    const { context, layout, palette, width, height } = this;
    if (!layout || !palette || !width || !height) return false;
    const now = performance.now() / 1000;
    const elapsed = Math.min(now - this.lastDraw, 0.05);
    this.lastDraw = now;

    context.fillStyle = palette.background;
    context.fillRect(0, 0, width, height);
    const pixelsPerSecond = height / VISIBLE_SECONDS;
    drawLanes(context, layout, palette, this.keyWidth, scrollX, height);
    if (this.options.showGrid) this.drawBars(palette, position, pixelsPerSecond);

    const { notes } = this.song;
    const top = position + VISIBLE_SECONDS;
    for (let i = firstNoteFrom(notes, position - this.longest); i < notes.length && notes[i].startTime < top; i++) {
      const note = notes[i];
      const key = layout.byMidi[note.midi];
      if (!key || note.startTime + note.duration < position) continue;
      const x = key.x * this.keyWidth - scrollX;
      const w = key.width * this.keyWidth;
      if (x + w < 0 || x > width) continue;
      const bottom = height - (note.startTime - position) * pixelsPerSecond;
      const h = Math.max(6, note.duration * pixelsPerSecond - NOTE_GAP);
      const active = playing && note.startTime <= position;
      this.drawNote(note, x, bottom - h, w, h, active, states?.[i] ?? 0, emphasizes(note), this.options.showKeys ? keyLabels?.[i] : undefined);
    }

    const alive = this.options.sparks && this.sparks.draw(context, elapsed, palette.right, palette.left);
    this.drawTargetLine(palette);
    return alive;
  }

  private drawBars(palette: RollPalette, position: number, pixelsPerSecond: number) {
    const { context, width, height, song } = this;
    const [beats, unit] = song.timeSignature;
    const barLength = (60 / song.bpm) * (4 / unit) * beats;
    const last = Math.min(Math.floor((position + VISIBLE_SECONDS) / barLength), Math.ceil(song.duration / barLength - 0.01) - 1);
    context.font = '500 11px "Be Vietnam Pro", sans-serif';
    context.textAlign = "left";
    context.textBaseline = "bottom";
    for (let bar = Math.max(0, Math.ceil(position / barLength)); bar <= last; bar++) {
      const y = Math.round(height - (bar * barLength - position) * pixelsPerSecond);
      context.fillStyle = palette.gridStrong;
      context.fillRect(0, y, width, 1);
      context.fillStyle = palette.text;
      context.fillText(String(bar + 1), 8, y - 4);
    }
  }

  private drawNote(note: PianoNote, x: number, y: number, w: number, h: number, active: boolean, state: number, target: boolean, keyLabel: string | undefined) {
    const { context } = this;
    const palette = this.palette!;
    const isRight = note.hand === "right";
    const lit = active && (!target || state === NOTE_HIT || state === 0);
    const inset = Math.min(2, w * 0.06);
    const radius = Math.min(6, w / 2 - inset, h / 2);

    if (lit) {
      const glow = (isRight ? this.glowRight : this.glowLeft)!;
      context.globalCompositeOperation = palette.additive ? "lighter" : "source-over";
      context.globalAlpha = target ? 0.9 : 0.45;
      const size = Math.max(w * 4.5, 90);
      context.drawImage(glow, x + w / 2 - size / 2, this.height - size / 2, size, size);
      context.globalCompositeOperation = "source-over";
      if (this.options.sparks && Math.random() < 0.3) this.sparks.emit(x, this.height - 2, w, isRight);
    }

    context.globalAlpha = state === NOTE_MISSED ? 0.45 : target ? 1 : 0.32;
    context.fillStyle = state === NOTE_MISSED ? palette.missed : state === NOTE_HIT ? palette.hit : isRight ? palette.right : palette.left;
    context.beginPath();
    context.roundRect(x + inset, y, w - inset * 2, h, Math.max(1, radius));
    context.fill();

    if (target) this.drawNoteText(note, x, y, w, h, keyLabel, palette.ink);
    context.globalAlpha = 1;
  }

  private drawNoteText(note: PianoNote, x: number, y: number, w: number, h: number, keyLabel: string | undefined, ink: string) {
    const { showLabels, showFingers, language } = this.options;
    const finger = showFingers && note.finger ? String(note.finger) : "";
    const center = x + w / 2;
    const bottom = y + h;
    if (!keyLabel) {
      const label = finger || (showLabels ? pitchName(note.midi, language) : "");
      if (h >= 16) this.drawText(label, center, bottom - 9, w - 4, ink);
      return;
    }
    // The same keycap as on the piano, so the two are easy to match up.
    const size = Math.min(24, w - 3, h - 4);
    if (size < 11) return;
    this.context.fillStyle = "#27272a";
    this.context.beginPath();
    this.context.roundRect(center - size / 2, bottom - size - 3, size, size, size * 0.22);
    this.context.fill();
    const tiny = isTinyLabel(keyLabel);
    this.drawText(keyLabel, center, bottom - size / 2 - (tiny ? 7 : 3), size, "#fafafa", tiny ? 22 : 14);
    if (h >= size + 22) this.drawText(finger, center, bottom - size - 13, w - 4, ink);
  }

  /** Centred text, shrunk to fit; left out if it would be too small to read. */
  private drawText(text: string, x: number, y: number, maxWidth: number, color: string, largest = 14) {
    const size = Math.min(largest, maxWidth / (text.length * 0.62));
    if (!text || size < 7.5) return;
    const { context } = this;
    context.fillStyle = color;
    context.font = `700 ${size}px "Be Vietnam Pro", sans-serif`;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(text, x, y + 0.5);
  }

  private drawTargetLine(palette: RollPalette) {
    this.context.globalAlpha = 0.85;
    this.context.fillStyle = palette.right;
    this.context.fillRect(0, this.height - 2, this.width, 2);
    this.context.globalAlpha = 1;
  }
}
