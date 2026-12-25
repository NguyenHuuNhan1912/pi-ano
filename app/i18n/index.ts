import { useMemo } from "react";
import { usePreferences } from "~/stores/preferences-store";
import { getDictionary } from "./dictionaries";
import { createFormatters } from "./format";
import { localize, type Language, type LocalizedText } from "./localized";

function createI18n(language: Language) {
  const { messages: t, content } = getDictionary(language);
  return { t, language, text: (value: LocalizedText) => localize(value, language, content), ...createFormatters(language, t) };
}

/** Messages, data text and formatters in the current language. */
export function useI18n() {
  const language = usePreferences((state) => state.language);
  return useMemo(() => createI18n(language), [language]);
}

/** For code outside components, such as route `meta`. */
export function getI18n() {
  return createI18n(usePreferences.getState().language);
}

export function pageTitle(title: string) {
  return [{ title: `${title} | Pi-Ano` }];
}
