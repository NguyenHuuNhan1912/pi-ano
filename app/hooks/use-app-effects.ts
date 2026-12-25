import { useEffect } from "react";
import { audioEngine } from "~/features/audio/audio-engine";
import { LANGUAGE_INFO } from "~/i18n/languages";
import { usePreferences } from "~/stores/preferences-store";
import { useDarkTheme } from "./use-dark-theme";

/** Applies saved preferences to the document and the audio engine. */
export function useAppEffects() {
  const language = usePreferences((state) => state.language);
  const dark = useDarkTheme();
  const volume = usePreferences((state) => state.volume);
  const instrument = usePreferences((state) => state.instrument);

  useEffect(() => {
    document.documentElement.lang = LANGUAGE_INFO[language].locale;
  }, [language]);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  useEffect(() => audioEngine.setVolume(volume), [volume]);
  useEffect(() => audioEngine.setInstrument(instrument), [instrument]);

  // Browsers only allow sound after a gesture, so the first one starts audio.
  useEffect(() => {
    const events = ["pointerup", "keydown"] as const;
    const stop = () => events.forEach((event) => window.removeEventListener(event, unlock, true));
    const unlock = () => {
      audioEngine.unlock().then(() => audioEngine.isRunning && stop(), () => {});
    };
    events.forEach((event) => window.addEventListener(event, unlock, true));
    return stop;
  }, []);
}
