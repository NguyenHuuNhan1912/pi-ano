import { Link } from "react-router";
import { useI18n } from "~/i18n";
import { songService } from "~/features/songs/song-service";

/** The categories as piano keys in their own colours, each with a cover from inside. They dip on hover. */
export function CategoryKeys() {
  const { t, text } = useI18n();
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
      {songService.getCategories().map(({ slug, name }) => {
        const songs = songService.getSongsByCategory(slug);
        // The beginner category also gathers easy songs from the others: show one of its own.
        const own = songs.filter((song) => song.category === slug);
        const cover = (own.find((song) => song.popular) ?? own[0] ?? songs[0])?.cover;
        return (
          <li key={slug}>
            <Link
              to={`/categories/${slug}`}
              style={{ backgroundColor: `color-mix(in oklab, var(--cat-${slug}, var(--faint)) 85%, white)` }}
              className="group flex h-full flex-col overflow-hidden rounded-b-xl rounded-t-md text-zinc-950 shadow-[inset_0_-7px_0_rgb(0_0_0/0.22)] transition-[translate,box-shadow] duration-150 hover:translate-y-1 hover:shadow-[inset_0_-2px_0_rgb(0_0_0/0.22)]"
            >
              {cover && <img src={cover} alt="" width={320} height={320} loading="lazy" decoding="async" className="aspect-4/3 w-full object-cover lg:aspect-square" />}
              <span className="flex flex-1 flex-col px-4 pb-5 pt-3">
                <span className="text-balance font-semibold leading-tight tracking-tight">{text(name)}</span>
                <span className="mt-1 text-sm">{t.units.songs(songs.length)}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
