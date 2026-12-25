import { MonitorIcon, MoonIcon, SunIcon } from "~/components/ui/icons";
import { Select } from "~/components/ui/select";
import { useI18n } from "~/i18n";
import { usePreferences } from "~/stores/preferences-store";

const THEMES = [
  { value: "light", icon: SunIcon },
  { value: "dark", icon: MoonIcon },
  { value: "system", icon: MonitorIcon },
] as const;

export function ThemeSelect({ compact }: { compact?: boolean }) {
  const { t } = useI18n();
  const theme = usePreferences((state) => state.theme);
  const update = usePreferences((state) => state.update);
  const options = THEMES.map(({ value, icon: Icon }) => ({ value, label: t.settings[value], icon: <Icon className="size-5" /> }));
  return <Select label={t.settings.theme} value={theme} options={options} onChange={(next) => update({ theme: next })} compact={compact} className={compact ? undefined : "w-52"} />;
}
