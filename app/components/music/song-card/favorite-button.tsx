import { motion } from "motion/react";
import { HeartIcon } from "~/components/ui/icons";
import { useI18n } from "~/i18n";
import { useLibrary } from "~/stores/library-store";
import { cn } from "~/utils/cn";

interface FavoriteButtonProps {
  songId: string;
  title: string;
  className?: string;
  showText?: boolean;
}

export function FavoriteButton({ songId, title, className, showText = false }: FavoriteButtonProps) {
  const { t } = useI18n();
  const isFavorite = useLibrary((state) => state.favorites.includes(songId));
  const toggle = useLibrary((state) => state.toggleFavorite);
  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      aria-label={showText ? undefined : isFavorite ? t.song.removeFavoriteLabel(title) : t.song.addFavoriteLabel(title)}
      onClick={() => toggle(songId)}
      className={cn("grid size-10 place-items-center rounded-full transition-colors duration-200", isFavorite ? "text-accent-ink" : "text-muted hover:text-fg", className)}
    >
      <motion.span key={String(isFavorite)} initial={{ scale: 0.7 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 14 }}>
        <HeartIcon className={cn("size-5", isFavorite && "*:opacity-100")} aria-hidden />
      </motion.span>
      {showText && (isFavorite ? t.song.inFavorites : t.song.addFavorite)}
    </button>
  );
}
