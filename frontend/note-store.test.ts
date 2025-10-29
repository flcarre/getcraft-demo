// Tests for note-store
// Dependencies: vitest, note-store

import { describe, it, expect, beforeEach } from 'vitest';
import { useNoteStore } from './note-store';

describe('useNoteStore', () => {
  beforeEach(() => {
    const { clearNotes } = useNoteStore.getState();
    clearNotes();
  });

  describe('addNote', () => {
    it('should add a note with generated ID and timestamps', () => {
      const { addNote, notes } = useNoteStore.getState();

      addNote({ title: 'Test Note', content: 'Test Content' });

      expect(notes).toHaveLength(1);
      expect(notes[0]).toMatchObject({
        title: 'Test Note',
        content: 'Test Content',
      });
      expect(notes[0].id).toMatch(/^local_/);
      expect(notes[0].createdAt).toBeDefined();
      expect(notes[0].updatedAt).toBeDefined();
    });

    it('should add notes in reverse chronological order', () => {
      const { addNote, notes } = useNoteStore.getState();

      addNote({ title: 'First', content: 'First content' });
      addNote({ title: 'Second', content: 'Second content' });

      const currentNotes = useNoteStore.getState().notes;
      expect(currentNotes[0].title).toBe('Second');
      expect(currentNotes[1].title).toBe('First');
    });
  });

  describe('updateNote', () => {
    it('should update note title and content', () => {
      const { addNote, updateNote, notes } = useNoteStore.getState();

      addNote({ title: 'Original', content: 'Original content' });
      const noteId = useNoteStore.getState().notes[0].id;

      updateNote(noteId, { title: 'Updated', content: 'Updated content' });

      const updatedNote = useNoteStore.getState().notes[0];
      expect(updatedNote.title).toBe('Updated');
      expect(updatedNote.content).toBe('Updated content');
    });

    it('should update only title when content not provided', () => {
      const { addNote, updateNote } = useNoteStore.getState();

      addNote({ title: 'Original', content: 'Original content' });
      const noteId = useNoteStore.getState().notes[0].id;

      updateNote(noteId, { title: 'Updated' });

      const updatedNote = useNoteStore.getState().notes[0];
      expect(updatedNote.title).toBe('Updated');
      expect(updatedNote.content).toBe('Original content');
    });

    it('should update timestamp when note is updated', () => {
      const { addNote, updateNote } = useNoteStore.getState();

      addNote({ title: 'Test', content: 'Test' });
      const noteId = useNoteStore.getState().notes[0].id;
      const originalTimestamp = useNoteStore.getState().notes[0].updatedAt;

      updateNote(noteId, { title: 'Updated' });

      const updatedTimestamp = useNoteStore.getState().notes[0].updatedAt;
      expect(updatedTimestamp).not.toBe(originalTimestamp);
    });
  });

  describe('deleteNote', () => {
    it('should delete a note by ID', () => {
      const { addNote, deleteNote } = useNoteStore.getState();

      addNote({ title: 'To Delete', content: 'Content' });
      const noteId = useNoteStore.getState().notes[0].id;

      deleteNote(noteId);

      expect(useNoteStore.getState().notes).toHaveLength(0);
    });

    it('should only delete the specified note', () => {
      const { addNote, deleteNote } = useNoteStore.getState();

      addNote({ title: 'First', content: 'First' });
      addNote({ title: 'Second', content: 'Second' });
      const firstNoteId = useNoteStore.getState().notes[1].id;

      deleteNote(firstNoteId);

      const remainingNotes = useNoteStore.getState().notes;
      expect(remainingNotes).toHaveLength(1);
      expect(remainingNotes[0].title).toBe('Second');
    });
  });

  describe('clearNotes', () => {
    it('should remove all notes', () => {
      const { addNote, clearNotes } = useNoteStore.getState();

      addNote({ title: 'Note 1', content: 'Content 1' });
      addNote({ title: 'Note 2', content: 'Content 2' });

      clearNotes();

      expect(useNoteStore.getState().notes).toHaveLength(0);
    });
  });
});
