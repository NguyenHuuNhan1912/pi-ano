import { useCallback, useSyncExternalStore } from "react";

const subscribe = (listener: () => void) => {
  document.addEventListener("fullscreenchange", listener);
  return () => document.removeEventListener("fullscreenchange", listener);
};

export function useFullscreen() {
  const active = useSyncExternalStore(subscribe, () => document.fullscreenElement !== null, () => false);
  const toggle = useCallback(() => {
    const change = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    change.catch(() => {});
  }, []);
  // iPhones have no fullscreen API for pages.
  return { active, toggle, supported: typeof document !== "undefined" && document.fullscreenEnabled };
}
