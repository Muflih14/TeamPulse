"use client";

import { FormModalActions, ResourcePage, RowActions } from "@/components/crud";
import { DataTable, Input, Modal, Textarea, type Column } from "@/components/ui";
import { API_PATHS } from "@/constants";
import { useCrudForm, useResource } from "@/hooks";
import type { Shift } from "@/types";

type ShiftForm = {
  name: string;
  startTime: string;
  endTime: string;
  description: string;
};

const emptyForm: ShiftForm = {
  name: "",
  startTime: "09:00",
  endTime: "17:00",
  description: "",
};

export function ShiftsScreen() {
  const shifts = useResource<Shift>(API_PATHS.shifts);
  const formState = useCrudForm<Shift, ShiftForm>(emptyForm);

  const columns: Column<Shift>[] = [
    { key: "name", header: "Name", render: (row) => row.name },
    {
      key: "window",
      header: "Window",
      render: (row) => `${row.startTime} – ${row.endTime}`,
    },
    {
      key: "description",
      header: "Description",
      render: (row) => row.description || "—",
    },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <RowActions
          onEdit={() =>
            formState.openEdit(row, {
              name: row.name,
              startTime: row.startTime,
              endTime: row.endTime,
              description: row.description,
            })
          }
          onDelete={() => void shifts.remove(row.id)}
        />
      ),
    },
  ];

  return (
    <>
      <ResourcePage
        title="Shifts"
        description="Define reusable shift templates for daily staff assignment."
        onCreate={() => formState.openCreate()}
        createLabel="Add shift"
        loading={shifts.loading}
        error={shifts.error}
      >
        <DataTable
          columns={columns}
          rows={shifts.items}
          rowKey={(row) => row.id}
        />
      </ResourcePage>

      <Modal
        open={formState.open}
        title={formState.isEditing ? "Update shift" : "Add shift"}
        onClose={formState.close}
        footer={
          <FormModalActions
            formId="shift-form"
            saving={shifts.saving}
            isEditing={formState.isEditing}
            onCancel={formState.close}
          />
        }
      >
        <form
          id="shift-form"
          className="grid gap-3 sm:grid-cols-2"
          onSubmit={(event) =>
            void formState.save(event, formState.form, shifts)
          }
        >
          <div className="sm:col-span-2">
            <Input
              label="Name"
              required
              value={formState.form.name}
              onChange={(e) =>
                formState.setForm((f) => ({ ...f, name: e.target.value }))
              }
            />
          </div>
          <Input
            label="Start time"
            type="time"
            required
            value={formState.form.startTime}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, startTime: e.target.value }))
            }
          />
          <Input
            label="End time"
            type="time"
            required
            value={formState.form.endTime}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, endTime: e.target.value }))
            }
          />
          <div className="sm:col-span-2">
            <Textarea
              label="Description"
              value={formState.form.description}
              onChange={(e) =>
                formState.setForm((f) => ({
                  ...f,
                  description: e.target.value,
                }))
              }
            />
          </div>
        </form>
      </Modal>
    </>
  );
}
