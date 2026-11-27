import { Button } from "@/components/ui/Button";

interface RowActionsProps {
  onEdit: () => void;
  onDelete: () => void;
}

export function RowActions({ onEdit, onDelete }: RowActionsProps) {
  return (
    <div className="flex gap-2">
      <Button type="button" variant="secondary" onClick={onEdit}>
        Edit
      </Button>
      <Button type="button" variant="danger" onClick={onDelete}>
        Delete
      </Button>
    </div>
  );
}
