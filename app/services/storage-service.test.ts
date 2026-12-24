import { beforeEach, describe, expect, it, vi } from "vitest";
import { storageService } from "./storage-service";

const data = new Map<string, string>();
beforeEach(() => {
  data.clear();
  vi.stubGlobal("window", {
    localStorage: {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => void data.set(key, value),
      removeItem: (key: string) => void data.delete(key),
    },
  });
});

describe("storageService", () => {
  it("falls back to defaults when nothing or garbage is stored", () => {
    expect(storageService.getPreferences()).toMatchObject({ volume: 0.8, theme: "dark" });
    for (const garbage of ["{not json", "null", "[]", "42"]) {
      data.set("melody-flow:preferences", garbage);
      data.set("melody-flow:favorites", garbage);
      expect(storageService.getPreferences().playbackSpeed).toBe(1);
      expect(storageService.getFavorites()).toEqual([]);
    }
  });

  it("repairs single bad fields and keeps the good ones", () => {
    data.set("melody-flow:preferences", JSON.stringify({ volume: 7, theme: "light", playbackSpeed: 3 }));
    expect(storageService.getPreferences()).toMatchObject({ volume: 0.8, theme: "light", playbackSpeed: 1 });
  });

  it("drops damaged progress entries only", () => {
    const good = { songId: "a", completed: false, progress: 0.5, accuracy: 0.9, lastPlayedAt: new Date().toISOString() };
    data.set("melody-flow:progress", JSON.stringify([good, { songId: "b" }, null]));
    expect(storageService.getProgress()).toEqual([{ ...good, lastPosition: 0, lastMode: "learn", lastHands: "right" }]);
  });

  it("survives blocked storage", () => {
    vi.stubGlobal("window", { get localStorage() { throw new Error("denied"); } });
    expect(storageService.getFavorites()).toEqual([]);
    expect(storageService.saveFavorites(["a"])).toBe(false);
    expect(() => storageService.clearAll()).not.toThrow();
  });
});
