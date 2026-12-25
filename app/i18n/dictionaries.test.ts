import { describe, expect, it } from "vitest";
import band from "~/data/band.json";
import categories from "~/data/categories.json";
import instruments from "~/data/instruments.json";
import catalog from "~/data/songs/catalog.json";
import { getDictionary, loadDictionary } from "./dictionaries";
import { en } from "./en";
import { LANGUAGES, localize, translateContent } from "./localized";

/** The English wording of every translatable text in the data files. */
function englishTexts(value: unknown): string[] {
  if (!value || typeof value !== "object") return [];
  if ("vi" in value && "en" in value) return [String(value.en)];
  return Object.values(value).flatMap(englishTexts);
}

/** Every message, with its functions called so their wording is checked too. */
function wordings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (typeof value === "function") return [String(value(2, 3, 4))];
  return Object.values(value as object).flatMap(wordings);
}

describe.each(LANGUAGES.filter((language) => language !== "vi" && language !== "en"))("%s", (language) => {
  it("translates every song, category and instrument", async () => {
    await loadDictionary(language);
    const { content } = getDictionary(language);
    const missing = englishTexts([catalog, categories, instruments, band]).filter((text) => !translateContent(text, content));
    expect(missing).toEqual([]);
  });

  it("has wording for every message and leaves no placeholder behind", async () => {
    await loadDictionary(language);
    const all = wordings(getDictionary(language).messages);
    expect(all).toHaveLength(wordings(en).length);
    expect(all.filter((text) => !text.trim() || /\{\w+\}/.test(text))).toEqual([]);
  });
});

describe("localize", () => {
  const content = { "Chorus {n}": "サビ {n}", Intro: "イントロ" };

  it("fills in numbers and ranges", () => {
    expect(localize({ vi: "Điệp khúc 2", en: "Chorus 2" }, "ja", content)).toBe("サビ 2");
    expect(localize({ vi: "Ô nhịp 1–8", en: "Bars 1–8" }, "ja", { "Bars {n}": "{n}小節" })).toBe("1–8小節");
  });

  it("falls back to English, and keeps plain text as it is", () => {
    expect(localize({ vi: "Lạ", en: "Unknown" }, "ja", content)).toBe("Unknown");
    expect(localize("Jack", "ja", content)).toBe("Jack");
  });
});
