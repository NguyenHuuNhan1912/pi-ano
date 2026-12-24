import { Link } from "react-router";
import { useI18n } from "~/i18n";
import { songService } from "~/features/songs/song-service";

/** The categories, laid out as a strip of piano keys that dip on hover. */
export function CategoryKeys() {
  const { t, text } = useI18n();
  return (
    <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-6">
      {songService.getCategories().map(({ slug, name }) => {
        const count = songService.getSongsByCategory(slug).length;
        return (
          <li key={slug}>
            <Link
              to={`/categories/${slug}`}
              className="group flex h-32 flex-col justify-end rounded-b-lg rounded-t-sm bg-key-white p-4 text-zinc-900 shadow-[inset_0_-7px_0_var(--key-lip),inset_0_0_0_1px_rgb(9_9_11/0.06)] transition-[translate,box-shadow,background-color] duration-150 hover:translate-y-1 hover:bg-hand-right hover:shadow-[inset_0_-2px_0_rgb(0_0_0/0.15)] lg:h-52"
            >
              <span className="text-balance font-semibold leading-tight tracking-tight">{text(name)}</span>
              <span className="mt-1 text-sm text-zinc-600 transition-colors duration-150 group-hover:text-zinc-900">
                {t.units.songs(count)}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
