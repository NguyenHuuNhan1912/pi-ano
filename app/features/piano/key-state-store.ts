export const KEY_PRESSED = 1;
export const KEY_PLAYING_RIGHT = 2;
export const KEY_PLAYING_LEFT = 4;
export const KEY_NEXT_RIGHT = 8;
export const KEY_NEXT_LEFT = 16;
export const KEY_WRONG = 32;
export const KEY_CORRECT = 64;

const KEYS = 128;

/**
 * Visual state of every key as one small number, with a listener per key.
 *
 * A frame is written with `begin`/`add`/`commit`, and only the keys that
 * actually changed notify their component. Nothing is allocated per frame.
 */
export class KeyStateStore {
  private current = new Uint16Array(KEYS);
  private draft = new Uint16Array(KEYS);
  private listeners = new Map<number, Set<() => void>>();

  begin() {
    this.draft.fill(0);
  }

  /** `finger` (1-5) is packed into the upper bits. */
  add(midi: number, flag: number, finger = 0) {
    this.draft[midi] |= flag | (finger << 8);
  }

  commit() {
    for (let midi = 0; midi < KEYS; midi++) {
      if (this.current[midi] === this.draft[midi]) continue;
      this.current[midi] = this.draft[midi];
      this.listeners.get(midi)?.forEach((notify) => notify());
    }
  }

  get(midi: number): number {
    return this.current[midi];
  }

  subscribe(midi: number, listener: () => void): () => void {
    let set = this.listeners.get(midi);
    if (!set) this.listeners.set(midi, (set = new Set()));
    set.add(listener);
    return () => set.delete(listener);
  }
}

export function fingerOf(state: number): number {
  return state >> 8;
}
