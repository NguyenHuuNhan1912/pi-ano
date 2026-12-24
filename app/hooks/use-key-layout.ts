import { KEY_LAYOUTS, type KeyLayout } from "~/features/piano/key-map";
import { usePreferences } from "~/stores/preferences-store";
import { useMediaQuery } from "./use-media-query";

/** Which computer keys play the piano. Touch screens only use its window to scroll. */
export function useKeyLayout(): KeyLayout {
  const chosen = usePreferences((state) => state.keyLayout);
  const touchOnly = useMediaQuery("(hover: none) and (pointer: coarse)");
  return KEY_LAYOUTS[touchOnly ? "compact" : chosen];
}
