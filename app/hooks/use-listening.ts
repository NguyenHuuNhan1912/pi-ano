import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { bandIdSchema, wantsBacking, type BandId } from "~/features/audio/band";
import { listening, useListeningStatus, type Arrangement } from "~/features/playback/listening";
import { recording } from "~/features/recording/recording";
import { songService } from "~/features/songs/song-service";
import type { SongMeta } from "~/features/songs/song-schema";
import { useImportedSongs } from "~/stores/imported-songs-store";

const DEFAULT_INSTRUMENT: BandId = "violin";

/** State and actions of the listening page. Song and instrument live in the URL, so they survive a reload. */
export function useListening() {
  useImportedSongs((state) => state.songs); // Re-render when a song is imported.
  const { status, loading, failed } = useListeningStatus();
  const [params, setParams] = useSearchParams();
  const [backingChoice, setBackingChoice] = useState<boolean | null>(null);

  const songs = songService.filterSongs({});
  const index = Math.max(0, songs.findIndex(({ slug }) => slug === params.get("song")));
  const song = songs[index];
  const instrument = bandIdSchema.safeParse(params.get("with")).data ?? DEFAULT_INSTRUMENT;
  const arrange = (id: BandId, choice = backingChoice): Arrangement => ({ instrument: id, backing: id !== "piano" && (choice ?? wantsBacking(id)) });
  const arrangement = arrange(instrument);

  const set = (key: "song" | "with", value: string) =>
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        next.set(key, value);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  const playSong = (next: SongMeta) => {
    set("song", next.slug);
    void listening.start(next.slug, arrangement);
  };
  const neighbour = (step: number) => {
    const next = songs[index + step];
    return next && (() => playSong(next));
  };
  const next = neighbour(1);

  useEffect(() => {
    listening.onEnded = () => (recording.isActive() ? void recording.finish() : next?.());
  });
  useEffect(
    () => () => {
      listening.onEnded = () => {};
      listening.stop();
      recording.discard();
    },
    [],
  );

  return {
    songs,
    song,
    instrument,
    backing: arrangement.backing,
    playing: status === "playing",
    loading,
    failed,
    next,
    previous: neighbour(-1),
    toggle: () => listening.toggle(song.slug, arrangement),
    chooseSong: (chosen: SongMeta) => (chosen.id === song.id ? listening.toggle(song.slug, arrangement) : playSong(chosen)),
    chooseInstrument(id: BandId) {
      set("with", id);
      if (status === "paused" || status === "idle" || !listening.isReady()) void listening.start(song.slug, arrange(id), listening.getPosition());
      else void listening.rearrange(arrange(id));
    },
    setBacking(on: boolean) {
      setBackingChoice(on);
      if (status === "idle") return;
      if (listening.isReady()) void listening.rearrange(arrange(instrument, on));
      else void listening.start(song.slug, arrange(instrument, on));
    },
    record() {
      void recording.start(song.slug);
      if (status === "idle") void listening.start(song.slug, arrangement);
      else if (status === "paused") listening.toggle(song.slug, arrangement);
    },
    seek: (position: number) => listening.seek(song.slug, arrangement, position),
  };
}
