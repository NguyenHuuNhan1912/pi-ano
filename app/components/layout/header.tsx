import { Languages, Moon, Sun } from "lucide-react";
import { Link } from "react-router";
import { LogoMark } from "~/components/shared/logo";
import { Button } from "~/components/ui/button";
import { useI18n } from "~/i18n";
import { usePreferences } from "~/stores/preferences-store";
import { SearchBox } from "./search-box";

export function Header() {
  const { t, language } = useI18n();
  const theme = usePreferences((state) => state.theme);
  const update = usePreferences((state) => state.update);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 bg-bg/85 px-4 backdrop-blur-lg sm:px-8">
      <Link to="/" className="md:hidden" aria-label={t.nav.logo}>
        <LogoMark className="size-8" />
      </Link>
      <SearchBox />
      <Button variant="ghost" size="sm" className="ml-auto h-10 px-2.5" onClick={() => update({ language: language === "vi" ? "en" : "vi" })} aria-label={t.nav.switchLanguage} title={t.nav.switchLanguage}>
        <Languages className="size-5" aria-hidden />
        {language.toUpperCase()}
      </Button>
      <Button variant="ghost" size="icon" onClick={() => update({ theme: theme === "dark" ? "light" : "dark" })} aria-label={theme === "dark" ? t.nav.toLight : t.nav.toDark}>
        {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
      </Button>
    </header>
  );
}
