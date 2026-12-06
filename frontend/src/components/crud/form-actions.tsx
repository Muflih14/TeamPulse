import { Button } from "@/components/ui/Button";

interface FormModalActionsProps {
  formId: string;
  saving?: boolean;
  isEditing: boolean;
  onCancel: () => void;
  createLabel?: string;
  saveLabel?: string;
}

/** Shared modal footer for create/edit forms. */
export function FormModalActions({
  formId,
  saving,
  isEditing,
  onCancel,
  createLabel = "Create",
  saveLabel = "Save changes",
}: FormModalActionsProps) {
  return (
    <>
      <Button type="button" variant="secondary" onClick={onCancel}>
        Cancel
      </Button>
      <Button type="submit" form={formId} disabled={saving}>
        {isEditing ? saveLabel : createLabel}
      </Button>
    </>
  );
}
