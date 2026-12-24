import { NavLink } from "react-router";
import { useI18n } from "~/i18n";
import { cn } from "~/utils/cn";
import { NAV_ITEMS } from "./nav-items";

export function MobileNav() {
  const { t } = useI18n();
  return (
    <nav aria-label={t.nav.main} className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-bg/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg md:hidden">
      {NAV_ITEMS.map(({ to, key, icon: Icon }) => (
        <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => cn("flex h-15 flex-1 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors duration-200", isActive ? "text-accent-ink" : "text-muted")}>
          <Icon className="size-5" aria-hidden />
          {t.nav[key]}
        </NavLink>
      ))}
    </nav>
  );
}
