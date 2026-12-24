import catalog from "./catalog.json";

/** Song metadata without notes; small enough to ship with the library. */
export const rawCatalog: unknown[] = catalog;

const files = import.meta.glob<unknown>(["./*.json", "!./catalog.json"], { import: "default" });

/** Loads one full song file on demand, or returns null if there is none. */
export function loadRawSong(slug: string): Promise<unknown> | null {
  return files[`./${slug}.json`]?.() ?? null;
}
