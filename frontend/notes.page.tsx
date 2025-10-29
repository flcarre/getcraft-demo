// Notes Page (/notes)
// Dependencies:
// - shadcn/ui (Button, Input, Card, Label)
// - useNotes hook
// - NoteCard component

'use client';

import { useState } from 'react';

export default function NotesPage() {
  const { notes, isAuthenticated, handleCreate, handleUpdate, handleDelete, isLoading } = useNotes();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;

    if (editingId) {
      handleUpdate(editingId, title, content);
      setEditingId(null);
    } else {
      handleCreate(title, content);
    }

    resetForm();
  };

  const startEdit = (id: string, noteTitle: string, noteContent: string) => {
    setEditingId(id);
    setTitle(noteTitle);
    setContent(noteContent);
  };

  const cancelEdit = () => {
    setEditingId(null);
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setContent('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="border-b bg-white/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold">My Notes</h1>
          {!isAuthenticated && (
            <p className="text-sm text-muted-foreground mt-1">
              Notes are stored locally. Sign in to sync across devices.
            </p>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Card className="p-6 mb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter note title..."
                maxLength={255}
              />
            </div>
            <div>
              <Label htmlFor="content">Content</Label>
              <textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your note..."
                className="w-full min-h-[120px] px-3 py-2 border rounded-md"
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={isLoading}>
                {editingId ? 'Update Note' : 'Create Note'}
              </Button>
              {editingId && (
                <Button type="button" variant="outline" onClick={cancelEdit}>
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </Card>

        <div className="space-y-4">
          {notes.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">
                No notes yet. Create your first note above!
              </p>
            </Card>
          ) : (
            notes.map((note) => (
              <NoteCard
                key={note.id}
                title={note.title}
                content={note.content}
                createdAt={note.createdAt}
                onEdit={() => startEdit(note.id, note.title, note.content)}
                onDelete={() => handleDelete(note.id)}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
}
