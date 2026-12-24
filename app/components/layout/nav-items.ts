import { Heart, History, Home, Library, Piano, Settings } from "lucide-react";

export const NAV_ITEMS = [
  { to: "/", key: "home", icon: Home },
  { to: "/songs", key: "songs", icon: Library },
  { to: "/free-play", key: "freePlay", icon: Piano },
  { to: "/favorites", key: "favorites", icon: Heart },
  { to: "/history", key: "history", icon: History },
  { to: "/settings", key: "settings", icon: Settings },
] as const;
