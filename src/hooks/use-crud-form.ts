"use client";

import { useCallback, useState, type SyntheticEvent } from "react";

interface ResourceActions {
  create: (body: unknown) => Promise<unknown>;
  update: (id: string, body: unknown) => Promise<unknown>;
}

/**
 * Shared create/edit modal state for CRUD screens.
 * Form field shape stays local to each screen; only chrome is shared.
 */
export function useCrudForm<TEntity extends { id: string }, TForm>(
  emptyForm: TForm,
) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<TEntity | null>(null);
  const [form, setForm] = useState<TForm>(emptyForm);

  const openCreate = useCallback(
    (preset?: Partial<TForm>) => {
      setEditing(null);
      setForm({ ...emptyForm, ...preset });
      setOpen(true);
    },
    [emptyForm],
  );

  const openEdit = useCallback((entity: TEntity, nextForm: TForm) => {
    setEditing(entity);
    setForm(nextForm);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
  }, []);

  const save = useCallback(
    async (
      event: SyntheticEvent<HTMLFormElement>,
      payload: unknown,
      actions: ResourceActions,
    ) => {
      event.preventDefault();
      if (editing) {
        await actions.update(editing.id, payload);
      } else {
        await actions.create(payload);
      }
      setOpen(false);
    },
    [editing],
  );

  return {
    open,
    editing,
    isEditing: editing !== null,
    form,
    setForm,
    openCreate,
    openEdit,
    close,
    save,
  };
}
