import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { useI18n } from "~/i18n";
import { InvalidSongError, SongNotFoundError } from "~/features/songs/song-service";

/** Explains why a song could not be opened, and what to do next. */
export function SongError({ error }: { error: Error }) {
  const { t } = useI18n();
  const notFound = error instanceof SongNotFoundError;
  const help = notFound ? t.errors.songNotFoundHelp : error instanceof InvalidSongError ? t.errors.songInvalid : t.errors.songLoad;
  return (
    <div className="mx-auto flex min-h-[60dvh] max-w-md flex-col items-center justify-center px-6 text-center" role="alert">
      <h1 className="text-2xl font-semibold tracking-tight">{notFound ? t.errors.songNotFound : t.errors.songBroken}</h1>
      <p className="mt-2 text-soft">{help}</p>
      {error instanceof InvalidSongError && (
        <ul className="mt-4 w-full rounded-md bg-panel p-4 text-left font-mono text-xs text-muted">
          {error.issues.map((issue) => (
            <li key={issue}>{issue}</li>
          ))}
        </ul>
      )}
      <Button asChild className="mt-6">
        <Link to="/songs">{t.common.browse}</Link>
      </Button>
    </div>
  );
}
