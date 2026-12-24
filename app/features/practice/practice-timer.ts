/** Waiting on the same note longer than this is a break, not practice. */
const IDLE_LIMIT = 15;
/** Longer gaps between frames mean the tab was in the background. */
const MAX_FRAME = 0.25;

/** Adds up active practice time, frame by frame. */
export class PracticeTimer {
  seconds = 0;
  private lastFrame = 0;
  private lastActivity = 0;

  reset() {
    this.seconds = 0;
    this.lastActivity = performance.now() / 1000;
  }

  touch() {
    this.lastActivity = performance.now() / 1000;
  }

  frame(running: boolean, waiting: boolean) {
    const now = performance.now() / 1000;
    const elapsed = Math.min(now - this.lastFrame, MAX_FRAME);
    this.lastFrame = now;
    if (!running) return;
    if (!waiting) this.lastActivity = now;
    if (now - this.lastActivity < IDLE_LIMIT) this.seconds += elapsed;
  }
}
