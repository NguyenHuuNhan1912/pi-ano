import { create } from "zustand";
import { preferencesSchema, type UserPreferences } from "~/services/storage-schema";
import { storageService } from "~/services/storage-service";

interface PreferencesState extends UserPreferences {
  hydrate: () => void;
  update: (changes: Partial<UserPreferences>) => void;
  reset: () => void;
}

const defaults = preferencesSchema.parse({});

export const usePreferences = create<PreferencesState>()((set, get) => ({
  ...defaults,
  hydrate: () => set(storageService.getPreferences()),
  update: (changes) => {
    set(changes);
    storageService.savePreferences(preferencesSchema.parse(get()));
  },
  reset: () => set(defaults),
}));
