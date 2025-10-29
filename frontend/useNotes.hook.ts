// Custom hook to manage notes (hybrid auth/non-auth)
// Dependencies:
// - tRPC client (api.auth.me, api.note.*)
// - note-store (useNoteStore)

export function useNotes() {
  // Get authentication state
  const { data: user } = api.auth.me.useQuery();
  const isAuthenticated = !!user;

  // Local store (for unauthenticated users)
  const { notes: localNotes, addNote, updateNote, deleteNote } = useNoteStore();

  // Server queries/mutations (for authenticated users)
  const { data: serverNotes, refetch } = api.note.list.useQuery(
    { limit: 50 },
    { enabled: isAuthenticated }
  );

  const createMutation = api.note.create.useMutation({
    onSuccess: () => refetch(),
  });

  const updateMutation = api.note.update.useMutation({
    onSuccess: () => refetch(),
  });

  const deleteMutation = api.note.delete.useMutation({
    onSuccess: () => refetch(),
  });

  // Normalize server dates to strings
  const normalizedServerNotes = serverNotes?.map(note => ({
    ...note,
    createdAt: note.createdAt instanceof Date ? note.createdAt.toISOString() : note.createdAt,
    updatedAt: note.updatedAt instanceof Date ? note.updatedAt.toISOString() : note.updatedAt,
  })) || [];

  // Choose store based on authentication
  const notes = isAuthenticated ? normalizedServerNotes : localNotes;

  // Unified handlers
  const handleCreate = (title: string, content: string) => {
    return isAuthenticated
      ? createMutation.mutate({ title, content })
      : addNote({ title, content });
  };

  const handleUpdate = (id: string, title?: string, content?: string) => {
    return isAuthenticated
      ? updateMutation.mutate({ id, title, content })
      : updateNote(id, { title, content });
  };

  const handleDelete = (id: string) => {
    return isAuthenticated
      ? deleteMutation.mutate({ id })
      : deleteNote(id);
  };

  return {
    notes,
    isAuthenticated,
    handleCreate,
    handleUpdate,
    handleDelete,
    isLoading: createMutation.isPending || updateMutation.isPending || deleteMutation.isPending,
  };
}
