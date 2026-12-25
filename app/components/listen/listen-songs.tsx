import { PauseIcon, PlayIcon } from "~/components/ui/icons";
import type { SongMeta } from "~/features/songs/song-schema";
import { useI18n } from "~/i18n";
import { cn } from "~/utils/cn";
import { formatTime } from "~/utils/format";

interface ListenSongsProps {
  songs: SongMeta[];
  current: SongMeta;
  playing: boolean;
  onChoose: (song: SongMeta) => void;
}

export function ListenSongs({ songs, current, playing, onChoose }: ListenSongsProps) {
  const { t, text } = useI18n();
  return (
    <ul className="-mx-2 grid grid-cols-1 gap-x-6 gap-y-1 md:grid-cols-2">
      {songs.map((song) => {
        const chosen = song.id === current.id;
        const sounding = chosen && playing;
        const Icon = sounding ? PauseIcon : PlayIcon;
        return (
          <li key={song.id}>
            <button type="button" onClick={() => onChoose(song)} aria-current={chosen || undefined} aria-label={sounding ? t.listen.pause : t.listen.playSong(song.title)} className={cn("group flex w-full items-center gap-4 rounded-lg p-2 text-left transition-colors duration-200", chosen ? "bg-accent-subtle" : "hover:bg-hover")}>
              <img src={song.cover} alt="" width={52} height={52} loading="lazy" decoding="async" className="size-13 shrink-0 rounded-md object-cover" />
              <span className="min-w-0 flex-1">
                <span className={cn("block truncate font-medium", chosen && "text-accent-ink")}>{song.title}</span>
                <span className="block truncate text-sm text-soft">{text(song.artist)}</span>
              </span>
              <span className="text-sm tabular-nums text-muted">{formatTime(song.duration)}</span>
              <Icon className={cn("mr-1 size-6 shrink-0 transition-colors duration-200", chosen ? "text-accent-ink" : "text-muted group-hover:text-fg")} />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
