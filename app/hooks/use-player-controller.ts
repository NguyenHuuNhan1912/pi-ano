import { useEffect, useState } from "react";
import { audioEngine } from "~/features/audio/audio-engine";
import { PlayerController } from "~/features/practice/player-controller";
import type { PianoSong } from "~/features/songs/song-schema";
import type { HandSelection, PlaybackMode } from "~/services/storage-schema";
import { useKeyLayout } from "./use-key-layout";
import { usePreferences } from "~/stores/preferences-store";

interface Session {
  song: PianoSong;
  mode: PlaybackMode;
  hands: HandSelection;
  speed: number;
  startAt: number;
}

/** Creates the controller for a song and keeps it in step with the settings. */
export function usePlayerController({ song, mode, hands, speed, startAt }: Session): PlayerController | null {
  const autoPause = usePreferences((state) => state.autoPause);
  const followOctave = usePreferences((state) => state.followOctave);
  const layout = useKeyLayout();
  const [controller, setController] = useState<PlayerController | null>(null);

  useEffect(() => {
    const next = new PlayerController(song, audioEngine, { mode, hands, speed, autoPause, followOctave, layout }, startAt);
    setController(next);
    const onHide = () => {
      // Watching may go on in the background; playing along can't.
      if (document.visibilityState === "hidden" && next.isPlaying() && !next.isWatching()) next.pause();
    };
    const save = () => next.save();
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", save);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", save);
      next.dispose();
    };
    // Later option changes go through setOptions below instead of a rebuild.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [song]);

  useEffect(() => {
    controller?.setOptions({ mode, hands, speed, autoPause, followOctave, layout });
  }, [controller, mode, hands, speed, autoPause, followOctave, layout]);

  return controller;
}
