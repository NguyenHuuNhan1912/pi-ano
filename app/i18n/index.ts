import { useMemo } from "react";
import { usePreferences } from "~/stores/preferences-store";
import { en } from "./en";
import { createFormatters } from "./format";
import { localize, type Language, type LocalizedText } from "./localized";
import { vi, type Messages } from "./vi";

const MESSAGES: Record<Language, Messages> = { vi, en };

function createI18n(language: Language) {
  const t = MESSAGES[language];
  return { t, language, text: (value: LocalizedText) => localize(value, language), ...createFormatters(language, t) };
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
