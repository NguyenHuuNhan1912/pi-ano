import { PlaybackProgress } from "~/components/music/playback-progress/playback-progress";
import { VolumeControl } from "~/components/player/player-toolbar";
import { Button } from "~/components/ui/button";
import { ChevronLeftIcon, ChevronRightIcon, LoadingIcon, PauseIcon, PlayIcon } from "~/components/ui/icons";
import type { SongMeta } from "~/features/songs/song-schema";
import { useI18n } from "~/i18n";
import { RecordButton } from "./record-button";

interface ListenBarProps {
  song: SongMeta;
  instrumentName: string;
  playing: boolean;
  loading: boolean;
  onToggle: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  getPosition: () => number;
  onSeek: (position: number) => void;
  onRecord: () => void;
}

/** What is playing, always within reach at the bottom of the page. */
export function ListenBar({ song, instrumentName, playing, loading, onToggle, onPrevious, onNext, getPosition, onSeek, onRecord }: ListenBarProps) {
  const { t, text } = useI18n();
  return (
    <section aria-label={t.listen.nowPlaying} className="sticky bottom-[calc(3.75rem+env(safe-area-inset-bottom))] z-20 border-t border-line bg-panel md:bottom-0">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 px-4 pb-2.5 pt-3 sm:px-8 md:grid-cols-[minmax(0,15rem)_auto_minmax(0,1fr)] md:gap-x-6 md:py-3.5 xl:grid-cols-[minmax(0,17rem)_auto_minmax(0,1fr)_9rem]">
        <div className="flex min-w-0 items-center gap-3">
          <img src={song.cover} alt="" width={52} height={52} className="size-13 shrink-0 rounded-md object-cover" />
          <div className="min-w-0">
            <p className="truncate font-semibold">{song.title}</p>
            <p className="truncate text-sm text-soft">{instrumentName}<span className="text-muted">, {text(song.artist)}</span></p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={onPrevious} disabled={!onPrevious} aria-label={t.listen.previous} title={t.listen.previous}>
            <ChevronLeftIcon className="size-6" />
          </Button>
          <Button size="icon" className="size-12 rounded-full" onClick={onToggle} aria-label={playing ? t.listen.pause : t.listen.play}>
            {loading ? <LoadingIcon className="size-6 animate-spin" /> : playing ? <PauseIcon className="size-6" /> : <PlayIcon className="size-6 translate-x-px" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={onNext} disabled={!onNext} aria-label={t.listen.next} title={t.listen.next}>
            <ChevronRightIcon className="size-6" />
          </Button>
        </div>
        <div className="flex min-w-0 items-center gap-3 max-md:col-span-2 max-md:mt-1.5 md:gap-5">
          <PlaybackProgress className="min-w-0 flex-1" duration={song.duration} sections={song.sections} getPosition={getPosition} onSeek={onSeek} />
          <RecordButton onStart={onRecord} />
        </div>
        <VolumeControl className="hidden items-center gap-2.5 xl:flex" />
      </div>
    </section>
  );
}
