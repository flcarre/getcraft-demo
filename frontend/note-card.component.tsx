// Card component to display a note
// Dependencies: shadcn/ui (Card, Button)

interface NoteCardProps {
  title: string;
  content: string;
  createdAt: string;
  onEdit: () => void;
  onDelete: () => void;
}

export function NoteCard({ title, content, createdAt, onEdit, onDelete }: NoteCardProps) {
  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-2">{title}</h3>
            <p className="text-muted-foreground text-sm line-clamp-3">{content}</p>
          </div>
        </div>
        <div className="flex items-center justify-between pt-2 border-t">
          <span className="text-xs text-muted-foreground">{formattedDate}</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onEdit}>
              Edit
            </Button>
            <Button variant="outline" size="sm" onClick={onDelete}>
              Delete
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
