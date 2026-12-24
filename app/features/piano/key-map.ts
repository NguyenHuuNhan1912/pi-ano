export interface KeyBinding {
  /** Physical key (KeyboardEvent.code), so layouts such as AZERTY still line up. */
  code: string;
  label: string;
  /** Semitones above the base note. */
  offset: number;
  /** Semitones added while Shift is held. */
  shift: number;
}

export interface KeyLayout {
  id: "full" | "compact";
  bindings: readonly KeyBinding[];
  /** Semitones covered without Shift. */
  span: number;
  /** The base every note is played from, if keys never move; always a C. */
  home: number | null;
}

type Row = [codes: string[], labels: string, offsets: number[]];

const letters = (keys: string) => [...keys].map((key) => `Key${key}`);
const bind = ([codes, labels, offsets]: Row, shift: number): KeyBinding[] => codes.map((code, i) => ({ code, label: labels[i], offset: offsets[i], shift }));

/** One row of the keyboard; the window moves along the piano. */
const compact: KeyLayout = {
  id: "compact",
  bindings: bind([[...letters("AWSEDFTGYHUJKOLP"), "Semicolon"], "AWSEDFTGYHUJKOLP;", Array.from({ length: 17 }, (_, i) => i)], 0),
  span: 16,
  home: null,
};

/**
 * Nearly the whole keyboard: three octaves laid out like the piano itself, with
 * black keys between and above the white ones. The bottom half carries on into
 * the top half, and Shift reaches one octave further out on each side, so
 * every key always plays the same note.
 */
const full: KeyLayout = {
  id: "full",
  bindings: [
    ...bind([[...letters("ZXCVBNM"), "Comma", "Period", "Slash"], "ZXCVBNM,./", [0, 2, 4, 5, 7, 9, 11, 12, 14, 16]], -12),
    ...bind([[...letters("SDGHJL"), "Semicolon"], "SDGHJL;", [1, 3, 6, 8, 10, 13, 15]], -12),
    ...bind([[...letters("QWERTYUIOP"), "BracketLeft", "BracketRight"], "QWERTYUIOP[]", [17, 19, 21, 23, 24, 26, 28, 29, 31, 33, 35, 36]], 12),
    ...bind([["Digit2", "Digit3", "Digit4", "Digit6", "Digit7", "Digit9", "Digit0", "Minus"], "2346790-", [18, 20, 22, 25, 27, 30, 32, 34]], 12),
  ],
  span: 36,
  home: 48,
};

export const KEY_LAYOUTS: Record<KeyLayout["id"], KeyLayout> = { full, compact };

export const MIN_BASE = 24;
export const MAX_BASE = 84;

export function clampBase(base: number): number {
  return Math.max(MIN_BASE, Math.min(MAX_BASE, base));
}

/** The computer key for a note, such as "Z" or, with Shift, "⇧Z". */
export function keyLabelFor(layout: KeyLayout, midi: number, base: number): string | undefined {
  const offset = midi - base;
  const plain = layout.bindings.find((binding) => binding.offset === offset);
  if (plain) return plain.label;
  const shifted = layout.bindings.find((binding) => binding.shift && binding.offset + binding.shift === offset);
  return shifted && `⇧${shifted.label}`;
}

/** Marks so small that they need a bigger font to be told apart. */
export function isTinyLabel(label: string): boolean {
  return /[,.;]$/.test(label);
}

/** Moves the base only if `midi` cannot be reached from where it is. */
export function baseFor(layout: KeyLayout, midi: number, currentBase: number): number {
  if (layout.home !== null && keyLabelFor(layout, midi, layout.home)) return layout.home;
  if (keyLabelFor(layout, midi, currentBase)) return currentBase;
  return clampBase(Math.floor(midi / 12) * 12);
}
