import { z } from "zod";

export const LANGUAGES = ["vi", "en"] as const;
export type Language = (typeof LANGUAGES)[number];

/** Text in data files: one string for every language, or one per language. */
export const localizedTextSchema = z.union([z.string().min(1), z.object({ vi: z.string().min(1), en: z.string().min(1) })]);
export type LocalizedText = z.infer<typeof localizedTextSchema>;

export function localize(text: LocalizedText, language: Language): string {
  return typeof text === "string" ? text : text[language];
}
