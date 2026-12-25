import { HeartIcon, HeadphonesIcon, HistoryIcon, HomeIcon, PianoIcon, SettingsIcon, SongsIcon } from "~/components/ui/icons";

export const NAV_ITEMS = [
  { to: "/", key: "home", icon: HomeIcon },
  { to: "/songs", key: "songs", icon: SongsIcon },
  { to: "/free-play", key: "freePlay", icon: PianoIcon },
  { to: "/listen", key: "listen", icon: HeadphonesIcon },
  { to: "/favorites", key: "favorites", icon: HeartIcon },
  { to: "/history", key: "history", icon: HistoryIcon },
  { to: "/settings", key: "settings", icon: SettingsIcon },
] as const;

/** Settings sit in the header on phones, where the tab bar has room for six. */
export const TAB_ITEMS = NAV_ITEMS.filter(({ key }) => key !== "settings");
