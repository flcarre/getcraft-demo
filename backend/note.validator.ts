import { z } from 'zod';

export const createNoteSchema = z.object({
  title: z.string().min(1).max(255),
  content: z.string().min(1),
});

export const updateNoteSchema = z.object({
  id: z.string(),
  title: z.string().min(1).max(255).optional(),
  content: z.string().min(1).optional(),
});

export const deleteNoteSchema = z.object({
  id: z.string(),
});

export const getNoteSchema = z.object({
  id: z.string(),
});

export const listNotesSchema = z.object({
  limit: z.number().min(1).max(100).optional().default(50),
  cursor: z.string().optional(),
});

export type CreateNoteInput = z.infer<typeof createNoteSchema>;
export type UpdateNoteInput = z.infer<typeof updateNoteSchema>;
export type DeleteNoteInput = z.infer<typeof deleteNoteSchema>;
export type GetNoteInput = z.infer<typeof getNoteSchema>;
export type ListNotesInput = z.infer<typeof listNotesSchema>;
