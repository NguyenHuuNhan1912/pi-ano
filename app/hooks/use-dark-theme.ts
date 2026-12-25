import { usePreferences } from "~/stores/preferences-store";
import { useMediaQuery } from "./use-media-query";

/** Whether to show the dark theme, following the device when asked to. */
export function useDarkTheme(): boolean {
  const theme = usePreferences((state) => state.theme);
  const systemDark = useMediaQuery("(prefers-color-scheme: dark)");
  return theme === "system" ? systemDark : theme === "dark";
}
