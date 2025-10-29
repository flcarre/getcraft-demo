// tRPC router for notes
// Dependencies: tRPC (router, protectedProcedure), validators, services

import { protectedProcedure, router } from '../trpc';
import {
  createNoteSchema,
  updateNoteSchema,
  deleteNoteSchema,
  getNoteSchema,
  listNotesSchema,
} from './note.validator';
import {
  createNote,
  updateNote,
  deleteNote,
  getNote,
  listNotes,
} from './note.service';

export const noteRouter = router({
  create: protectedProcedure
    .input(createNoteSchema)
    .mutation(({ ctx, input }) => createNote(ctx.userId, input)),

  update: protectedProcedure
    .input(updateNoteSchema)
    .mutation(({ ctx, input }) => updateNote(ctx.userId, input)),

  delete: protectedProcedure
    .input(deleteNoteSchema)
    .mutation(({ ctx, input }) => deleteNote(ctx.userId, input)),

  get: protectedProcedure
    .input(getNoteSchema)
    .query(({ ctx, input }) => getNote(ctx.userId, input)),

  list: protectedProcedure
    .input(listNotesSchema)
    .query(({ ctx, input }) => listNotes(ctx.userId, input)),
});
