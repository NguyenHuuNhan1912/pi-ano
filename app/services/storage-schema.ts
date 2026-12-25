import { z } from "zod";
import { LANGUAGES } from "~/i18n/localized";

export const PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5] as const;
export const playbackModeSchema = z.enum(["watch", "learn", "practice"]);
export const handSelectionSchema = z.enum(["left", "right", "both"]);
export const instrumentIdSchema = z.enum([
  "grand-piano", "bright-piano", "felt-piano", "upright-piano", "honky-tonk",
  "lofi-piano", "dream-piano", "muted-piano", "electric-piano", "music-box",
]);

/** `catch` lets a single bad field fall back without losing the others. */
export const preferencesSchema = z.object({
  volume: z.number().min(0).max(1).catch(0.8),
  playbackSpeed: z.number().refine((speed) => PLAYBACK_SPEEDS.some((s) => s === speed)).catch(1),
  showNoteLabels: z.boolean().catch(true),
  showKeyboardHints: z.boolean().catch(true),
  keyLayout: z.enum(["full", "compact"]).catch("full"),
  showFingerGuides: z.boolean().catch(false),
  autoPause: z.boolean().catch(true),
  followOctave: z.boolean().catch(true),
  language: z.enum(LANGUAGES).catch("vi"),
  theme: z.enum(["light", "dark", "system"]).catch("dark"),
  instrument: instrumentIdSchema.catch("grand-piano"),
  dailyGoalMinutes: z.number().int().min(5).max(60).catch(10),
});

export const progressSchema = z.object({
  songId: z.string(),
  completed: z.boolean(),
  /** Furthest point reached, 0-1. */
  progress: z.number().min(0).max(1),
  /** Best full run, or the latest attempt until there is one. 0-1. */
  accuracy: z.number().min(0).max(1),
  lastPlayedAt: z.iso.datetime(),
  /** Where to pick up again, in song seconds. */
  lastPosition: z.number().min(0).catch(0),
  lastMode: playbackModeSchema.catch("learn"),
  lastHands: handSelectionSchema.catch("right"),
});

export const sessionSchema = z.object({
  id: z.string(),
  songId: z.string(),
  mode: playbackModeSchema,
  hands: handSelectionSchema,
  speed: z.number().positive(),
  correct: z.number().int().min(0),
  wrong: z.number().int().min(0),
  missed: z.number().int().min(0),
  accuracy: z.number().min(0).max(1),
  /** Part of the song covered, 0-1. */
  progress: z.number().min(0).max(1),
  completed: z.boolean(),
  durationSeconds: z.number().min(0),
  endedAt: z.iso.datetime(),
});

export const importedSongSchema = z.object({
  id: z.string().regex(/^my-[a-z0-9]+$/),
  title: z.string().min(1),
  artist: z.string(),
  bpm: z.number().positive(),
  timeSignature: z.tuple([z.number().int().positive(), z.number().int().positive()]),
  notes: z
    .array(z.tuple([z.number().int(), z.number().min(0), z.number().positive(), z.number().positive(), z.union([z.literal(0), z.literal(1)])]))
    .min(1),
  recorded: z.boolean().optional(),
});

export type UserPreferences = z.infer<typeof preferencesSchema>;
export type PracticeProgress = z.infer<typeof progressSchema>;
export type PracticeSession = z.infer<typeof sessionSchema>;
export type PlaybackMode = z.infer<typeof playbackModeSchema>;
export type HandSelection = z.infer<typeof handSelectionSchema>;
export type InstrumentId = z.infer<typeof instrumentIdSchema>;
