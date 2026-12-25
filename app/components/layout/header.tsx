import { Link } from "react-router";
import { LanguageSelect } from "~/components/shared/language-select";
import { LogoMark } from "~/components/shared/logo";
import { ThemeSelect } from "~/components/shared/theme-select";
import { Button } from "~/components/ui/button";
import { SettingsIcon } from "~/components/ui/icons";
import { useI18n } from "~/i18n";
import { SearchBox } from "./search-box";

export function Header() {
  const { t } = useI18n();
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 bg-bg/85 px-4 backdrop-blur-lg sm:px-8">
      <Link to="/" className="shrink-0 md:hidden" aria-label={t.nav.logo}>
        <LogoMark className="size-8" />
      </Link>
      <SearchBox />
      <div className="ml-auto flex shrink-0 gap-1 sm:gap-2">
        <LanguageSelect compact />
        <div className="max-md:hidden">
          <ThemeSelect compact />
        </div>
        <Button asChild variant="ghost" size="icon" className="md:hidden">
          <Link to="/settings" aria-label={t.nav.settings}>
            <SettingsIcon className="size-5" />
          </Link>
        </Button>
      </div>
    </header>
  );
}
