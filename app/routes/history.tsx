import { Link } from "react-router";
import { EmptyState } from "~/components/shared/empty-state";
import { Page } from "~/components/shared/page";
import { PageHeading } from "~/components/shared/page-heading";
import { Button } from "~/components/ui/button";
import { getI18n, pageTitle, useI18n } from "~/i18n";
import { songService } from "~/features/songs/song-service";
import type { PracticeSession } from "~/services/storage-schema";
import { useLibrary } from "~/stores/library-store";
import { formatPercent } from "~/utils/format";

export const meta = () => pageTitle(getI18n().t.history.title);

function SessionRow({ session }: { session: PracticeSession }) {
  const { t, formatPracticeTime, formatRelativeDate } = useI18n();
  const song = songService.getSongMeta(session.songId);
  if (!song) return null;
  return (
    <li className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 border-b border-line py-4 sm:grid-cols-[auto_1fr_7rem_7rem_8rem]">
      <img src={song.cover} alt="" width={48} height={48} loading="lazy" className="size-12 rounded-md" />
      <div className="min-w-0">
        <Link to={`/songs/${song.slug}`} className="block truncate font-medium hover:underline">
          {song.title}
        </Link>
        <p className="truncate text-sm text-soft">
          {t.modes[session.mode]}, {t.hands[session.hands].toLowerCase()}
          {session.speed !== 1 && `, ${session.speed}x`}
        </p>
      </div>
      <p className="hidden text-sm tabular-nums text-soft sm:block">{formatPracticeTime(session.durationSeconds)}</p>
      <p className="hidden text-sm tabular-nums text-soft sm:block">{session.completed ? <span className="text-success">{t.progress.completed}</span> : t.history.played(formatPercent(session.progress))}</p>
      <div className="text-right">
        <p className="font-medium tabular-nums">{formatPercent(session.accuracy)}</p>
        <p className="text-[13px] text-muted">{formatRelativeDate(session.endedAt)}</p>
      </div>
    </li>
  );
}

export default function PracticeHistory() {
  const { t, formatPracticeTime } = useI18n();
  const sessions = useLibrary((state) => state.sessions);
  const progress = useLibrary((state) => state.progress);

  if (!sessions.length) {
    return (
      <Page>
        <PageHeading title={t.history.title} />
        <EmptyState title={t.history.empty} action={<Button asChild><Link to="/songs">{t.history.choose}</Link></Button>}>
          {t.history.help}
        </EmptyState>
      </Page>
    );
  }

  const notes = sessions.reduce((sum, s) => ({ correct: sum.correct + s.correct, all: sum.all + s.correct + s.wrong + s.missed }), { correct: 0, all: 0 });
  const summary = [
    { label: t.history.time, value: formatPracticeTime(sessions.reduce((sum, s) => sum + s.durationSeconds, 0)) },
    { label: t.history.accuracy, value: formatPercent(notes.all ? notes.correct / notes.all : 0) },
    { label: t.history.practiced, value: progress.length },
    { label: t.history.completed, value: progress.filter((entry) => entry.completed).length },
  ];

  return (
    <Page className="max-w-5xl">
      <PageHeading title={t.history.title} />
      <dl className="mb-10 grid grid-cols-2 gap-y-6 sm:grid-cols-4">
        {summary.map(({ label, value }) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="text-3xl font-semibold tabular-nums tracking-tight">{value}</dd>
          </div>
        ))}
      </dl>
      <ul className="border-t border-line">
        {sessions.map((session) => (
          <SessionRow key={session.id} session={session} />
        ))}
      </ul>
    </Page>
  );
}
