import { motion } from "motion/react";
import { useState } from "react";
import { Link, NavLink } from "react-router";
import { LogoMark } from "~/components/shared/logo";
import { songService } from "~/features/songs/song-service";
import { useMediaQuery } from "~/hooks/use-media-query";
import { useI18n } from "~/i18n";
import { cn } from "~/utils/cn";
import { NAV_ITEMS } from "./nav-items";
import { CollapseIcon, ExpandIcon, FolderIcon } from "~/components/ui/icons";

const MY_SONGS = "my-songs";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn("relative flex h-10 items-center gap-3 rounded-md px-3 text-[15px] transition-colors duration-200", isActive ? "font-semibold text-accent-ink" : "font-medium text-soft hover:bg-hover hover:text-fg");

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

      <nav aria-label={t.nav.main} className="mt-6 flex flex-col gap-0.5">
        {NAV_ITEMS.map(({ to, key, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === "/"} className={linkClass} title={open ? undefined : t.nav[key]}>
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId="nav-active" transition={{ type: "spring", bounce: 0.15, duration: 0.45 }} className="absolute inset-0 rounded-md bg-accent-subtle before:absolute before:inset-y-2 before:left-0 before:w-1 before:rounded-full before:bg-accent" />}
                <Icon className="relative size-5.5 shrink-0" aria-hidden />
                <span className={cn("relative", label)}>{t.nav[key]}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <nav aria-label={t.nav.categories} className={cn("mt-6 flex min-h-0 flex-col overflow-y-auto border-t border-line pt-5 transition-opacity duration-200", !open && "pointer-events-none invisible opacity-0")}>
        <h2 className="whitespace-nowrap px-3 pb-1.5 text-sm font-medium text-muted">{t.nav.categories}</h2>
        {[songService.getMySongsCategory(), ...songService.getCategories()].map(({ slug, name }) => (
          <NavLink key={slug} to={`/categories/${slug}`} className={({ isActive }) => cn("flex items-center gap-3 whitespace-nowrap rounded-md px-3 py-1.5 text-sm transition-colors duration-200", isActive ? "bg-accent-subtle font-semibold text-accent-ink" : "text-soft hover:bg-hover hover:text-fg")}>
            <span className="grid size-5 shrink-0 place-items-center" aria-hidden>
              {slug === MY_SONGS ? <FolderIcon className="size-4" /> : <span className="size-2.5 rounded-full" style={{ background: `var(--cat-${slug}, var(--faint))` }} />}
            </span>
            {text(name)}
          </NavLink>
        ))}
      </nav>

      <button type="button" onClick={() => setChoice(!open)} aria-expanded={open} className="mt-auto flex h-11 shrink-0 items-center gap-3 rounded-md px-3 text-sm text-muted transition-colors duration-200 hover:bg-hover hover:text-fg">
        {open ? <CollapseIcon className="size-5 shrink-0" aria-hidden /> : <ExpandIcon className="size-5 shrink-0" aria-hidden />}
        <span className={label}>{open ? t.nav.collapse : t.nav.expand}</span>
      </button>
    </motion.aside>
  );
}
