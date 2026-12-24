import { useEffect, useState } from "react";
import { audioEngine } from "~/features/audio/audio-engine";
import { FreePlayController } from "~/features/free-play/free-play-controller";

export function useFreePlayController(): FreePlayController | null {
  const [controller, setController] = useState<FreePlayController | null>(null);
  useEffect(() => {
    const next = new FreePlayController(audioEngine);
    setController(next);
    return () => next.dispose();
  }, []);
  return controller;
}
