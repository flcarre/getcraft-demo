// Tests for note.service
// Dependencies: vitest, Prisma client (mocked), note.service

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { db } from '@balanced/database';
import {
  createNote,
  updateNote,
  deleteNote,
  getNote,
  listNotes,
} from './note.service';

vi.mock('@balanced/database', () => ({
  db: {
    note: {
      create: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      findMany: vi.fn(),
    },
  },
}));

describe('NoteService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('createNote', () => {
    it('should create a new note', async () => {
      const mockNote = {
        id: 'note_1',
        userId: 'user_1',
        title: 'Test Note',
        content: 'Test content',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      vi.mocked(db.note.create).mockResolvedValue(mockNote as any);

      const result = await createNote('user_1', {
        title: 'Test Note',
        content: 'Test content',
      });

      expect(result).toEqual(mockNote);
      expect(db.note.create).toHaveBeenCalledWith({
        data: {
          userId: 'user_1',
          title: 'Test Note',
          content: 'Test content',
        },
      });
    });
  });

  describe('updateNote', () => {
    it('should update an existing note', async () => {
      const mockNote = {
        id: 'note_1',
        userId: 'user_1',
        title: 'Original Title',
        content: 'Original content',
      };

      const updatedNote = {
        ...mockNote,
        title: 'Updated Title',
      };

      vi.mocked(db.note.findUnique).mockResolvedValue(mockNote as any);
      vi.mocked(db.note.update).mockResolvedValue(updatedNote as any);

      const result = await updateNote('user_1', {
        id: 'note_1',
        title: 'Updated Title',
      });

      expect(result).toEqual(updatedNote);
      expect(db.note.update).toHaveBeenCalledWith({
        where: { id: 'note_1' },
        data: { title: 'Updated Title' },
      });
    });

    it('should throw when note not found', async () => {
      vi.mocked(db.note.findUnique).mockResolvedValue(null);

      await expect(
        updateNote('user_1', {
          id: 'note_1',
          title: 'Updated Title',
        })
      ).rejects.toThrow('Note not found');
    });

    it('should throw when user unauthorized', async () => {
      const mockNote = {
        id: 'note_1',
        userId: 'user_2',
        title: 'Original Title',
        content: 'Original content',
      };

      vi.mocked(db.note.findUnique).mockResolvedValue(mockNote as any);

      await expect(
        updateNote('user_1', {
          id: 'note_1',
          title: 'Updated Title',
        })
      ).rejects.toThrow('Unauthorized');
    });
  });

  describe('deleteNote', () => {
    it('should delete an existing note', async () => {
      const mockNote = {
        id: 'note_1',
        userId: 'user_1',
        title: 'Test Note',
        content: 'Test content',
      };

      vi.mocked(db.note.findUnique).mockResolvedValue(mockNote as any);
      vi.mocked(db.note.delete).mockResolvedValue(mockNote as any);

      const result = await deleteNote('user_1', { id: 'note_1' });

      expect(result).toEqual({ success: true });
      expect(db.note.delete).toHaveBeenCalledWith({
        where: { id: 'note_1' },
      });
    });

    it('should throw when note not found', async () => {
      vi.mocked(db.note.findUnique).mockResolvedValue(null);

      await expect(deleteNote('user_1', { id: 'note_1' })).rejects.toThrow(
        'Note not found'
      );
    });

    it('should throw when user unauthorized', async () => {
      const mockNote = {
        id: 'note_1',
        userId: 'user_2',
        title: 'Test Note',
        content: 'Test content',
      };

      vi.mocked(db.note.findUnique).mockResolvedValue(mockNote as any);

      await expect(deleteNote('user_1', { id: 'note_1' })).rejects.toThrow(
        'Unauthorized'
      );
    });
  });

  describe('getNote', () => {
    it('should get a note by id', async () => {
      const mockNote = {
        id: 'note_1',
        userId: 'user_1',
        title: 'Test Note',
        content: 'Test content',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      vi.mocked(db.note.findUnique).mockResolvedValue(mockNote as any);

      const result = await getNote('user_1', { id: 'note_1' });

      expect(result).toEqual(mockNote);
      expect(db.note.findUnique).toHaveBeenCalledWith({
        where: { id: 'note_1' },
      });
    });

    it('should throw when note not found', async () => {
      vi.mocked(db.note.findUnique).mockResolvedValue(null);

      await expect(getNote('user_1', { id: 'note_1' })).rejects.toThrow(
        'Note not found'
      );
    });

    it('should throw when user unauthorized', async () => {
      const mockNote = {
        id: 'note_1',
        userId: 'user_2',
        title: 'Test Note',
        content: 'Test content',
      };

      vi.mocked(db.note.findUnique).mockResolvedValue(mockNote as any);

      await expect(getNote('user_1', { id: 'note_1' })).rejects.toThrow(
        'Unauthorized'
      );
    });
  });

  describe('listNotes', () => {
    it('should list all notes for a user', async () => {
      const mockNotes = [
        {
          id: 'note_1',
          userId: 'user_1',
          title: 'Note 1',
          content: 'Content 1',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'note_2',
          userId: 'user_1',
          title: 'Note 2',
          content: 'Content 2',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      vi.mocked(db.note.findMany).mockResolvedValue(mockNotes as any);

      const result = await listNotes('user_1', { limit: 50 });

      expect(result).toEqual(mockNotes);
      expect(db.note.findMany).toHaveBeenCalledWith({
        where: { userId: 'user_1' },
        orderBy: { createdAt: 'desc' },
        take: 50,
      });
    });

    it('should support cursor-based pagination', async () => {
      const mockNotes = [
        {
          id: 'note_3',
          userId: 'user_1',
          title: 'Note 3',
          content: 'Content 3',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      vi.mocked(db.note.findMany).mockResolvedValue(mockNotes as any);

      const result = await listNotes('user_1', {
        limit: 10,
        cursor: 'note_2',
      });

      expect(result).toEqual(mockNotes);
      expect(db.note.findMany).toHaveBeenCalledWith({
        where: {
          userId: 'user_1',
          id: { lt: 'note_2' },
        },
        orderBy: { createdAt: 'desc' },
        take: 10,
      });
    });
  });
});
