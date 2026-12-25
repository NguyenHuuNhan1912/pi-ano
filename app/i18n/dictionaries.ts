import { en } from "./en";
import type { Content, Language } from "./localized";
import { vi, type Messages } from "./vi";

export interface Dictionary {
  messages: Messages;
  content: Content;
}

const loaded: Partial<Record<Language, Dictionary>> = {
  vi: { messages: vi, content: {} },
  en: { messages: en, content: {} },
};

/** Fetched only when chosen, so nobody downloads nine languages they don't read. */
const files: Partial<Record<Language, () => Promise<Dictionary>>> = {
  zh: () => import("./zh"),
  ja: () => import("./ja"),
  ko: () => import("./ko"),
  es: () => import("./es"),
  fr: () => import("./fr"),
  de: () => import("./de"),
  pt: () => import("./pt"),
  ru: () => import("./ru"),
};

/** Must finish before the app switches to `language`. */
export async function loadDictionary(language: Language): Promise<void> {
  loaded[language] ??= await files[language]!();
}

/** English stands in when a language could not be downloaded. */
export function getDictionary(language: Language): Dictionary {
  return loaded[language] ?? loaded.en!;
}
