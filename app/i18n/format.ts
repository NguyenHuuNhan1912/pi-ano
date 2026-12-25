import { LANGUAGE_INFO } from "./languages";
import type { Language } from "./localized";
import type { Messages } from "./vi";

export function createFormatters(language: Language, { units }: Messages) {
  const { locale } = LANGUAGE_INFO[language];
  const relative = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });

  const formatPracticeTime = (seconds: number): string => {
    if (seconds < 60) return units.seconds(Math.round(seconds));
    const minutes = Math.round(seconds / 60);
    return minutes < 60 ? units.minutes(minutes) : units.hours(Math.floor(minutes / 60), minutes % 60);
  };

  const formatRelativeDate = (iso: string, now = new Date()): string => {
    const date = new Date(iso);
    const minutes = Math.round((now.getTime() - date.getTime()) / 60_000);
    if (minutes < 1) return units.justNow;
    if (minutes < 60) return relative.format(-minutes, "minute");
    const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const days = Math.round((startOfDay(now) - startOfDay(date)) / 86_400_000);
    if (days === 0) return relative.format(-Math.round(minutes / 60), "hour");
    if (days < 7) return relative.format(-days, "day");
    return date.toLocaleDateString(locale, { month: "short", day: "numeric", year: "numeric" });
  };

  const formatWeekday = (date: Date, style: "long" | "narrow"): string => {
    if (style === "long") return date.toLocaleDateString(locale, { weekday: "long" });
    if (language === "vi") return ["CN", "T2", "T3", "T4", "T5", "T6", "T7"][date.getDay()];
    // Two letters can't tell Portuguese Monday (seg) from Friday (sex).
    return date.toLocaleDateString(locale, { weekday: "short" }).slice(0, language === "pt" ? 3 : 2);
  };

  return { formatPracticeTime, formatRelativeDate, formatWeekday };
}
