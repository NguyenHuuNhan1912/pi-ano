import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { pickOfTheDay, summarizePractice } from "~/features/progress/daily-practice";
import { playerUrl } from "~/features/songs/player-url";
import { songService } from "~/features/songs/song-service";
import { useI18n } from "~/i18n";
import { useLibrary } from "~/stores/library-store";
import { usePreferences } from "~/stores/preferences-store";
import { cn } from "~/utils/cn";

export function DailyPractice() {
  const { t, formatPracticeTime, formatWeekday } = useI18n();
  const sessions = useLibrary((state) => state.sessions);
  const goalSeconds = usePreferences((state) => state.dailyGoalMinutes) * 60;
  const { week, streak, todaySeconds } = summarizePractice(sessions);
  const song = pickOfTheDay(songService.getBuiltInSongs());
  const remaining = goalSeconds - todaySeconds;

  return (
    <section className="grid items-center gap-10 rounded-xl bg-panel p-6 sm:p-10 lg:grid-cols-[1fr_auto]">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{remaining <= 0 ? t.daily.doneTitle : t.daily.title}</h2>
        <p className="mt-2 max-w-md text-pretty text-soft">
          {remaining <= 0
            ? t.daily.done(formatPracticeTime(todaySeconds))
            : todaySeconds > 0
              ? t.daily.remaining(formatPracticeTime(remaining), formatPracticeTime(goalSeconds))
              : t.daily.goal(formatPracticeTime(goalSeconds))}
          {streak > 1 && ` ${t.daily.streak(streak)}`}
        </p>
        {song && (
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <img src={song.cover} alt="" width={56} height={56} loading="lazy" className="size-14 rounded-md" />
            <div className="min-w-0">
              <p className="text-sm text-muted">{t.daily.pick}</p>
              <p className="truncate font-medium">{song.title}</p>
            </div>
            <Button asChild size="sm" className="sm:ml-2">
              <Link to={playerUrl(song.slug)}>{t.daily.practiceNow}</Link>
            </Button>
          </div>
        )}
      </div>
      <ol className="flex h-36 items-stretch gap-2.5" aria-label={t.daily.week}>
        {week.map((day) => (
          <li key={day.key} className="flex w-8 flex-col items-center gap-2" aria-label={`${formatWeekday(day.date, "long")}: ${day.seconds ? formatPracticeTime(day.seconds) : t.daily.noPractice}`}>
            <span className="relative w-full flex-1 overflow-hidden rounded-md bg-hover">
              <span className={cn("absolute inset-x-0 bottom-0 rounded-md", day.seconds >= goalSeconds ? "bg-accent" : "bg-accent/45")} style={{ height: `${day.seconds ? Math.max(8, Math.min(100, (day.seconds / goalSeconds) * 100)) : 0}%` }} />
            </span>
            <span className={cn("text-xs", day.isToday ? "font-semibold text-fg" : "text-muted")}>{formatWeekday(day.date, "narrow")}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
