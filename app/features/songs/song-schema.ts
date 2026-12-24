import { z } from "zod";
// Relative, because the build script imports this file without the "~" alias.
import { localizedTextSchema } from "../../i18n/localized.ts";

export const handSchema = z.enum(["left", "right"]);
export const difficultySchema = z.enum(["beginner", "intermediate", "advanced"]);

export const noteSchema = z.object({
  id: z.string().min(1),
  pitch: z.string().regex(/^[A-G]#?\d$/, "must look like C4 or F#5"),
  midi: z.number().int().min(21).max(108),
  /** Seconds from the start of the song, at 1x speed. */
  startTime: z.number().min(0),
  duration: z.number().positive(),
  velocity: z.number().gt(0).max(1),
  hand: handSchema,
  /** Suggested finger, 1 = thumb. */
  finger: z.number().int().min(1).max(5).optional(),
  /** Has no syllable of its own: instrumental, or sung on the previous one. */
  wordless: z.literal(true).optional(),
});

export const sectionSchema = z
  .object({ name: localizedTextSchema, startTime: z.number().min(0), endTime: z.number().positive() })
  .refine((section) => section.endTime > section.startTime, "must end after it starts");

export const songMetaSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  artist: localizedTextSchema,
  description: localizedTextSchema,
  cover: z.string().min(1),
  category: z.string().min(1),
  difficulty: difficultySchema,
  duration: z.number().positive(),
  bpm: z.number().positive(),
  timeSignature: z.tuple([z.number().int().positive(), z.number().int().positive()]),
  featured: z.boolean().default(false),
  popular: z.boolean().default(false),
  totalNotes: z.number().int().positive(),
  sections: z.array(sectionSchema).default([]),
});

const PITCH_CLASSES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

export const songSchema = songMetaSchema
  .extend({ notes: z.array(noteSchema).min(1) })
  .superRefine((song, ctx) => {
    if (song.totalNotes !== song.notes.length) {
      ctx.addIssue({ code: "custom", path: ["totalNotes"], message: `is ${song.totalNotes}, but there are ${song.notes.length} notes` });
    }
    song.notes.forEach((note, index) => {
      const expected = `${PITCH_CLASSES[note.midi % 12]}${Math.floor(note.midi / 12) - 1}`;
      if (note.pitch !== expected) {
        ctx.addIssue({ code: "custom", path: ["notes", index, "pitch"], message: `is ${note.pitch}, but MIDI ${note.midi} is ${expected}` });
      }
      if (index > 0 && note.startTime < song.notes[index - 1].startTime) {
        ctx.addIssue({ code: "custom", path: ["notes", index, "startTime"], message: "notes must be sorted by startTime" });
      }
      if (note.startTime >= song.duration) {
        ctx.addIssue({ code: "custom", path: ["notes", index, "startTime"], message: "starts after the song ends" });
      }
    });
  });

export type Hand = z.infer<typeof handSchema>;
export type Difficulty = z.infer<typeof difficultySchema>;
export type PianoNote = z.infer<typeof noteSchema>;
export type SongSection = z.infer<typeof sectionSchema>;
export type SongMeta = z.infer<typeof songMetaSchema>;
export type PianoSong = z.infer<typeof songSchema>;
