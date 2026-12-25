import { create } from "zustand";
import { audioEngine } from "~/features/audio/audio-engine";
import { audition } from "~/features/audio/audition";
import { bandSounds, bestOctave, type BandId } from "~/features/audio/band";
import { loadBandSound } from "~/features/audio/band-samples";
import type { Voice, VoiceRequest } from "~/features/audio/voices";
import type { Hand, PianoSong } from "~/features/songs/song-schema";
import { songService } from "~/features/songs/song-service";
import { PlaybackEngine } from "./playback-engine";
import { preview } from "./preview";

export interface Arrangement {
  instrument: BandId;
  /** A piano plays the left hand under the instrument. */
  backing: boolean;
}

interface ListeningState {
  status: "idle" | "playing" | "paused";
  /** Fetching a song or the sound of an instrument. */
  loading: boolean;
  failed: boolean;
}

export const useListeningStatus = create<ListeningState>()(() => ({ status: "idle", loading: false, failed: false }));

type Player = (request: VoiceRequest) => Voice | null;

const PIANO = "grand-piano";
const piano: Player = (request) => audioEngine.play(request, PIANO);

let engine: PlaybackEngine | null = null;
let playing: PianoSong | null = null;
let players: Record<Hand, Player> = { left: piano, right: piano };
let request = 0;

async function preparePlayers(song: PianoSong, { instrument, backing }: Arrangement): Promise<Record<Hand, Player>> {
  if (instrument === "piano") {
    await audioEngine.prepare(PIANO);
    return { left: piano, right: piano };
  }
  const context = await audioEngine.unlock();
  const [factory] = await Promise.all([loadBandSound(context, instrument), backing && audioEngine.prepare(PIANO)]);
  const tune = song.notes.filter(({ hand }) => hand === "right").map(({ midi }) => midi);
  const octave = bestOctave(tune, bandSounds[instrument]);
  const own: Player = (note) => audioEngine.sound(factory, { ...note, midi: note.midi + octave });
  return { left: backing ? piano : own, right: own };
}

function stop() {
  request++;
  engine?.dispose();
  engine = null;
  useListeningStatus.setState({ status: "idle", loading: false, failed: false });
}

function fail(error: unknown) {
  console.error("Listening failed", error);
  stop();
  useListeningStatus.setState({ failed: true });
}

async function start(slug: string, arrangement: Arrangement, from = 0) {
  preview.stop();
  audition.stop();
  stop();
  const current = request;
  useListeningStatus.setState({ status: "playing", loading: true });
  try {
    const song = await songService.getSongBySlug(slug);
    const ready = await preparePlayers(song, arrangement);
    if (current !== request) return;
    playing = song;
    players = ready;
    engine = new PlaybackEngine(song, {
      currentTime: () => audioEngine.currentTime(),
      audibleTime: () => audioEngine.audibleTime(),
      onTick: (listener) => audioEngine.onTick(listener),
      click: (time, accent) => audioEngine.click(time, accent),
      play: (note) => players[note.hand](note),
    });
    engine.onEnded = () => {
      stop();
      listening.onEnded();
    };
    engine.seek(from);
    engine.play();
    useListeningStatus.setState({ loading: false });
  } catch (error) {
    if (current === request) fail(error);
  }
}

/** Plays songs on any instrument, just to listen. One song at a time. */
export const listening = {
  start,
  stop,
  /** Called when a song has played to its end. */
  onEnded: () => {},
  toggle(slug: string, arrangement: Arrangement) {
    if (!engine) return useListeningStatus.getState().loading ? stop() : void start(slug, arrangement);
    if (engine.isPlaying) engine.pause();
    else engine.play();
    useListeningStatus.setState({ status: engine.isPlaying ? "playing" : "paused" });
  },
  pause() {
    if (!engine) return stop();
    engine.pause();
    useListeningStatus.setState({ status: "paused" });
  },
  /** Changes who plays without losing the place; the old sound goes on until the new one is ready. */
  async rearrange(arrangement: Arrangement) {
    if (!engine || !playing) return;
    const current = ++request;
    useListeningStatus.setState({ loading: true, failed: false });
    try {
      const ready = await preparePlayers(playing, arrangement);
      if (current !== request) return;
      players = ready;
      engine.refresh();
      useListeningStatus.setState({ loading: false });
    } catch (error) {
      if (current === request) fail(error);
    }
  },
  seek(slug: string, arrangement: Arrangement, position: number) {
    if (engine) engine.seek(position);
    else void start(slug, arrangement, position);
  },
  /** False while the song is still being fetched. */
  isReady: (): boolean => engine !== null,
  getPosition: (): number => Math.max(0, engine?.getPosition() ?? 0),
};
