import type { Language } from "./localized";

interface LanguageInfo {
  /** In its own language, so anyone can find theirs. */
  name: string;
  /** Tells the browser how to write dates and which glyphs to use. */
  locale: string;
}

export const LANGUAGE_INFO: Record<Language, LanguageInfo> = {
  vi: { name: "Tiếng Việt", locale: "vi-VN" },
  en: { name: "English", locale: "en-US" },
  zh: { name: "简体中文", locale: "zh-CN" },
  ja: { name: "日本語", locale: "ja-JP" },
  ko: { name: "한국어", locale: "ko-KR" },
  es: { name: "Español", locale: "es-ES" },
  fr: { name: "Français", locale: "fr-FR" },
  de: { name: "Deutsch", locale: "de-DE" },
  pt: { name: "Português", locale: "pt-BR" },
  ru: { name: "Русский", locale: "ru-RU" },
};
