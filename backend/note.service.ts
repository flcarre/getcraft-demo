// Service for note management
// Dependencies: Prisma client (db), validators

import type {
  CreateNoteInput,
  UpdateNoteInput,
  DeleteNoteInput,
  GetNoteInput,
  ListNotesInput,
} from './note.validator';

// Utility function to verify note ownership
async function verifyNoteOwnership(noteId: string, userId: string) {
  const note = await db.note.findUnique({
    where: { id: noteId },
  });

  if (!note) {
    throw new Error('Note not found');
  }

  if (note.userId !== userId) {
    throw new Error('Unauthorized');
  }

  return note;
}

export async function createNote(userId: string, input: CreateNoteInput) {
  return await db.note.create({
    data: {
      userId,
      title: input.title,
      content: input.content,
    },
  });
}

export async function updateNote(userId: string, input: UpdateNoteInput) {
  await verifyNoteOwnership(input.id, userId);

  return await db.note.update({
    where: { id: input.id },
    data: {
      ...(input.title && { title: input.title }),
      ...(input.content && { content: input.content }),
    },
  });
}

export async function deleteNote(userId: string, input: DeleteNoteInput) {
  await verifyNoteOwnership(input.id, userId);

  await db.note.delete({
    where: { id: input.id },
  });

  return { success: true };
}

export async function getNote(userId: string, input: GetNoteInput) {
  return await verifyNoteOwnership(input.id, userId);
}

export async function listNotes(userId: string, input: ListNotesInput) {
  const notes = await db.note.findMany({
    where: {
      userId,
      ...(input.cursor && {
        id: { lt: input.cursor },
      }),
    },
    orderBy: {
      createdAt: 'desc',
    },
    take: input.limit || 50,
  });

  return notes;
}
