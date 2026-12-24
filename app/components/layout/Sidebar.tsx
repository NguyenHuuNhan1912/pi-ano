import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Link, NavLink } from "react-router";
import { LogoMark } from "~/components/shared/Logo";
import { songService } from "~/features/songs/song-service";
import { useMediaQuery } from "~/hooks/use-media-query";
import { useI18n } from "~/i18n";
import { cn } from "~/utils/cn";
import { NAV_ITEMS } from "./nav-items";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn("relative flex h-11 items-center gap-3 rounded-md px-3 text-[15px] font-medium transition-colors duration-200", isActive ? "text-fg" : "text-soft hover:bg-hover hover:text-fg");

export function Sidebar() {
  const { t, text } = useI18n();
  const wide = useMediaQuery("(min-width: 1100px)");
  const [choice, setChoice] = useState<boolean | null>(null);
  const open = choice ?? wide;
  const label = cn("whitespace-nowrap transition-opacity duration-200", !open && "opacity-0");

  return (
    <motion.aside
      initial={false}
      animate={{ width: open ? 236 : 68 }}
      transition={{ type: "spring", bounce: 0, duration: 0.4 }}
      className="sticky top-0 hidden h-dvh shrink-0 flex-col overflow-hidden border-r border-line bg-panel px-3 py-4 md:flex"
    >
      <Link to="/" className="flex items-center gap-3 rounded-md px-1.5 py-1" aria-label={t.nav.logo}>
        <LogoMark className="size-8 shrink-0" />
        <span className={cn("text-[17px] font-semibold tracking-tight", label)}>Pi-Ano</span>
      </Link>

      <nav aria-label={t.nav.main} className="mt-8 flex flex-col gap-0.5">
        {NAV_ITEMS.map(({ to, key, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === "/"} className={linkClass} title={open ? undefined : t.nav[key]}>
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId="nav-active" transition={{ type: "spring", bounce: 0.15, duration: 0.45 }} className="absolute inset-0 rounded-md bg-accent-subtle" />}
                <Icon className={cn("relative size-5 shrink-0", isActive && "text-accent-ink")} aria-hidden />
                <span className={cn("relative", label)}>{t.nav[key]}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <nav aria-label={t.nav.categories} className={cn("mt-8 flex min-h-0 flex-col overflow-y-auto transition-opacity duration-200", !open && "pointer-events-none invisible opacity-0")}>
        <h2 className="whitespace-nowrap px-3 pb-2 text-sm text-muted">{t.nav.categories}</h2>
        {[songService.getMySongsCategory(), ...songService.getCategories()].map(({ slug, name }) => (
          <NavLink key={slug} to={`/categories/${slug}`} className={({ isActive }) => cn("whitespace-nowrap rounded-md px-3 py-1.5 text-sm transition-colors duration-200", isActive ? "bg-hover text-fg" : "text-soft hover:text-fg")}>
            {text(name)}
          </NavLink>
        ))}
      </nav>

      <button type="button" onClick={() => setChoice(!open)} aria-expanded={open} className="mt-auto flex h-11 shrink-0 items-center gap-3 rounded-md px-3 text-sm text-muted transition-colors duration-200 hover:bg-hover hover:text-fg">
        {open ? <PanelLeftClose className="size-5 shrink-0" aria-hidden /> : <PanelLeftOpen className="size-5 shrink-0" aria-hidden />}
        <span className={label}>{open ? t.nav.collapse : t.nav.expand}</span>
      </button>
    </motion.aside>
  );
}
