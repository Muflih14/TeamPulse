export function mockResource<T>(overrides: Partial<{
  items: T[];
  loading: boolean;
  error: string | null;
  saving: boolean;
}> = {}) {
  return {
    items: overrides.items ?? [],
    loading: overrides.loading ?? false,
    error: overrides.error ?? null,
    saving: overrides.saving ?? false,
    refresh: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };
}

export function mockCrudForm(emptyForm: Record<string, unknown> = {}) {
  return {
    open: false,
    editing: null,
    isEditing: false,
    form: emptyForm,
    setForm: jest.fn(),
    openCreate: jest.fn(),
    openEdit: jest.fn(),
    close: jest.fn(),
    save: jest.fn(),
  };
}
