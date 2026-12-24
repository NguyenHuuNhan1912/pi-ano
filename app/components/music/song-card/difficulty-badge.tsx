import type { Difficulty } from "~/features/songs/song-schema";
import { useI18n } from "~/i18n";
import { cn } from "~/utils/cn";

const LEVEL: Record<Difficulty, number> = { beginner: 1, intermediate: 2, advanced: 3 };

export function DifficultyBadge({ difficulty, className }: { difficulty: Difficulty; className?: string }) {
  const { t } = useI18n();
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
        {[1, 2, 3].map((level) => (
          <span key={level} className={cn("w-[3px] rounded-full", level <= LEVEL[difficulty] ? "bg-accent" : "bg-line-strong")} style={{ height: `${level * 4}px` }} />
        ))}
      </span>
      {t.difficulty[difficulty]}
    </span>
  );
}
