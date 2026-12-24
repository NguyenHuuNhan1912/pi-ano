export interface CoverNote {
  midi: number;
  start: number;
  length: number;
  hand: "left" | "right";
}

export type CoverColors = readonly [background: string, right: string, left: string];

const SIZE = 480;

/**
 * Draws a cover from the piece itself: its opening laid out as a piano roll,
 * pitch upwards and time to the right. `span` is in the notes' own time unit.
 */
export function renderCover([background, right, left]: CoverColors, notes: readonly CoverNote[], span: number): string {
  const visible = notes.filter((n) => n.start < span);
  const pitches = visible.map((n) => n.midi);
  const low = Math.min(...pitches);
  const high = Math.max(...pitches);
  const pad = 44;
  const row = (SIZE - pad * 2) / (high - low + 1);
  const thickness = Math.max(9, Math.min(row * 1.7, 24));
  const unit = (SIZE - pad * 2) / span;

  const bars = visible.map((n) => {
    const x = pad + n.start * unit;
    const width = Math.max(thickness, Math.min(n.length, span - n.start) * unit - 5);
    const y = SIZE - pad - (n.midi - low + 0.5) * row - thickness / 2;
    const color = n.hand === "right" ? right : left;
    const opacity = n.hand === "right" ? 1 : 0.6;
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${width.toFixed(1)}" height="${thickness.toFixed(1)}" rx="${(thickness / 2).toFixed(1)}" fill="${color}" opacity="${opacity}"/>`;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}"><rect width="${SIZE}" height="${SIZE}" fill="${background}"/>${bars.join("")}</svg>\n`;
}
