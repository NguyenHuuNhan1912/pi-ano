import { z } from "zod";

export const LANGUAGES = ["vi", "en", "zh", "ja", "ko", "es", "fr", "de", "pt", "ru"] as const;
export type Language = (typeof LANGUAGES)[number];

/** Text in data files: one string for every language, or Vietnamese and English. */
export const localizedTextSchema = z.union([z.string().min(1), z.object({ vi: z.string().min(1), en: z.string().min(1) })]);
export type LocalizedText = z.infer<typeof localizedTextSchema>;

/** Translations of data text, looked up by its English wording. */
export type Content = Record<string, string>;

const NUMBER = /\d+(–\d+)?/;

/** Finds "Chorus 2" either as it is or through "Chorus {n}". */
export function translateContent(english: string, content: Content): string | undefined {
  return content[english] ?? content[english.replace(NUMBER, "{n}")]?.replace("{n}", NUMBER.exec(english)?.[0] ?? "");
}

export function localize(text: LocalizedText, language: Language, content: Content = {}): string {
  if (typeof text === "string") return text;
  return language === "vi" ? text.vi : (translateContent(text.en, content) ?? text.en);
}
