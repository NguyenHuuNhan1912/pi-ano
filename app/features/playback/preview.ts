import { create } from "zustand";
import { audioEngine } from "~/features/audio/audio-engine";
import { songService } from "~/features/songs/song-service";
import { PlaybackEngine } from "./playback-engine";

interface PreviewState {
  slug: string | null;
  status: "idle" | "loading" | "playing" | "paused";
  failed: boolean;
}

/** Which song is being previewed; at most one at a time, app-wide. */
export const usePreview = create<PreviewState>()(() => ({ slug: null, status: "idle", failed: false }));

let engine: PlaybackEngine | null = null;
let request = 0;

function stop() {
  request++;
  engine?.dispose();
  engine = null;
  if (usePreview.getState().slug) usePreview.setState({ slug: null, status: "idle", failed: false });
}

async function start(slug: string, from: number, limit?: number) {
  stop();
  const current = request;
  usePreview.setState({ slug, status: "loading", failed: false });
  try {
    const [song] = await Promise.all([songService.getSongBySlug(slug), audioEngine.prepare()]);
    if (current !== request) return;
    engine = new PlaybackEngine(song, audioEngine);
    if (limit) engine.setRange({ start: 0, end: Math.min(limit, song.duration) });
    engine.onEnded = stop;
    engine.seek(from);
    engine.play();
    usePreview.setState({ status: "playing" });
  } catch (error) {
    if (current !== request) return;
    console.error("Preview failed", error);
    usePreview.setState({ status: "idle", failed: true });
  }
}

export const preview = {
  /** `limit` cuts the preview short, in seconds. */
  toggle(slug: string, limit?: number) {
    const state = usePreview.getState();
    if (state.slug !== slug || state.status === "idle") return void start(slug, 0, limit);
    if (state.status === "loading") return stop();
    if (state.status === "playing") {
      engine?.pause();
      usePreview.setState({ status: "paused" });
    } else {
      engine?.play();
      usePreview.setState({ status: "playing" });
    }
  },
  seek(slug: string, position: number) {
    if (engine && usePreview.getState().slug === slug) engine.seek(position);
    else void start(slug, position);
  },
  stop,
  getPosition: (slug: string): number => (engine && usePreview.getState().slug === slug ? Math.max(0, engine.getPosition()) : 0),
};
