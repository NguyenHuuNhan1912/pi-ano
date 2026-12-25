import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { isRouteErrorResponse, Link, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { Route } from "./+types/root";
import "./app.css";
import { LogoMark } from "./components/shared/logo";
import { Button } from "./components/ui/button";
import { useAppEffects } from "./hooks/use-app-effects";
import { getI18n, useI18n } from "./i18n";
import { LANGUAGE_INFO } from "./i18n/languages";
import { useImportedSongs } from "./stores/imported-songs-store";
import { useLyrics } from "./stores/lyrics-store";
import { useLibrary } from "./stores/library-store";
import { usePreferences } from "./stores/preferences-store";

// index.html is rendered at build time, where there is no localStorage.
if (typeof window !== "undefined") {
  usePreferences.getState().hydrate();
  useLibrary.getState().hydrate();
  useImportedSongs.getState().hydrate();
  useLyrics.getState().hydrate();
}

/** Runs before first paint, so a light theme never flashes dark. */
const THEME_SCRIPT = `try{var t=JSON.parse(localStorage.getItem("melody-flow:preferences")).theme;if(t==="light"||t==="system"&&!matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.remove("dark")}catch(e){}`;

export function Layout({ children }: { children: ReactNode }) {
  // Subscribing here also re-evaluates every route's translated <title>.
  const { language } = useI18n();
  return (
    <html lang={LANGUAGE_INFO[language].locale} className="dark" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export function meta() {
  const { t } = getI18n();
  return [{ title: t.meta.title }, { name: "description", content: t.meta.description }];
}

export function HydrateFallback() {
  const { t } = useI18n();
  return (
    <div className="grid min-h-dvh place-items-center" role="status" aria-label={t.common.loading}>
      <LogoMark className="size-12 animate-pulse" />
    </div>
  );
}

export default function App() {
  useAppEffects();
  return (
    <MotionConfig reducedMotion="user">
      <Outlet />
    </MotionConfig>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const { t } = useI18n();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-6 text-center">
      <LogoMark className="mb-6 size-12" />
      <h1 className="text-2xl font-semibold tracking-tight">{notFound ? t.errors.pageNotFound : t.errors.crash}</h1>
      <p className="mt-2 text-soft">{notFound ? t.errors.pageNotFoundHelp : t.errors.crashHelp}</p>
      {import.meta.env.DEV && error instanceof Error && <pre className="mt-4 max-w-full overflow-x-auto rounded-md bg-panel p-4 text-left text-xs">{error.stack}</pre>}
      <Button asChild className="mt-6">
        <Link to="/" reloadDocument>{t.common.goHome}</Link>
      </Button>
    </main>
  );
}
