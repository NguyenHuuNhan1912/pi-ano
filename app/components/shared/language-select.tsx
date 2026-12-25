import { Select } from "~/components/ui/select";
import { useI18n } from "~/i18n";
import { loadDictionary } from "~/i18n/dictionaries";
import { LANGUAGE_INFO } from "~/i18n/languages";
import { LANGUAGES, type Language } from "~/i18n/localized";
import { usePreferences } from "~/stores/preferences-store";

const OPTIONS = LANGUAGES.map((value) => ({
  value,
  label: LANGUAGE_INFO[value].name,
  icon: <img src={`/flags/${value}.svg`} alt="" width={24} height={16} className="h-4 w-6 rounded-[3px] object-cover shadow-[0_0_0_1px_var(--line-strong)]" />,
}));

let latest: Language | null = null;

export function LanguageSelect({ compact }: { compact?: boolean }) {
  const { t } = useI18n();
  const language = usePreferences((state) => state.language);
  const update = usePreferences((state) => state.update);
  const choose = async (next: Language) => {
    latest = next;
    try {
      await loadDictionary(next);
    } catch {
      return; // Offline: stay in the language that is already here.
    }
    // A slower download must not undo a later choice.
    if (latest === next) update({ language: next });
  };
  return <Select label={t.settings.language} value={language} options={OPTIONS} onChange={(next) => void choose(next)} compact={compact} className={compact ? undefined : "w-52"} />;
}
