const CAPACITY = 90;

/** A fixed pool of drifting particles; never allocates while running. */
export class Sparks {
  private x = new Float32Array(CAPACITY);
  private y = new Float32Array(CAPACITY);
  private vx = new Float32Array(CAPACITY);
  private vy = new Float32Array(CAPACITY);
  private life = new Float32Array(CAPACITY);
  private right = new Uint8Array(CAPACITY);
  private next = 0;

  emit(x: number, y: number, width: number, isRight: boolean) {
    const i = this.next;
    this.next = (i + 1) % CAPACITY;
    this.x[i] = x + Math.random() * width;
    this.y[i] = y;
    this.vx[i] = (Math.random() - 0.5) * 26;
    this.vy[i] = -40 - Math.random() * 70;
    this.life[i] = 1;
    this.right[i] = isRight ? 1 : 0;
  }

  /** Returns whether any particle is still visible. */
  draw(context: CanvasRenderingContext2D, seconds: number, rightColor: string, leftColor: string): boolean {
    let alive = false;
    for (let i = 0; i < CAPACITY; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= seconds * 1.5;
      if (this.life[i] <= 0) continue;
      alive = true;
      this.x[i] += this.vx[i] * seconds;
      this.y[i] += this.vy[i] * seconds;
      context.globalAlpha = this.life[i] * 0.8;
      context.fillStyle = this.right[i] ? rightColor : leftColor;
      context.beginPath();
      context.arc(this.x[i], this.y[i], 0.8 + this.life[i] * 1.1, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;
    return alive;
  }
}
