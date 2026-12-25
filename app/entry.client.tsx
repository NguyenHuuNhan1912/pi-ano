import { startTransition, StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { HydratedRouter } from "react-router/dom";
import { loadDictionary } from "./i18n/dictionaries";
import { storageService } from "./services/storage-service";

// The first render needs its words. Offline, English stands in for them.
await loadDictionary(storageService.getPreferences().language).catch(() => {});

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <HydratedRouter />
    </StrictMode>,
  );
});
