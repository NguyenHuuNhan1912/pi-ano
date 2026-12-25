import { index, layout, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  layout("routes/app-layout.tsx", [
    index("routes/home.tsx"),
    route("songs", "routes/songs.tsx"),
    route("songs/:slug", "routes/song-detail.tsx"),
    route("categories/:slug", "routes/category.tsx"),
    route("listen", "routes/listen.tsx"),
    route("favorites", "routes/favorites.tsx"),
    route("history", "routes/history.tsx"),
    route("settings", "routes/settings.tsx"),
    route("*", "routes/not-found.tsx"),
  ]),
  route("free-play", "routes/free-play.tsx"),
  route("player/:slug", "routes/player.tsx"),
] satisfies RouteConfig;
