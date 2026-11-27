"use client";

import { useMemo } from "react";
import { FormModalActions, ResourcePage, RowActions } from "@/components/crud";
import {
  DataTable,
  Input,
  Modal,
  Select,
  Textarea,
  type Column,
} from "@/components/ui";
import { API_PATHS } from "@/constants";
import { useCrudForm, useResource } from "@/hooks";
import type { Staff, WorkDuration } from "@/types";
import { createLookup, staffFullName, todayIsoDate } from "@/utils";

type FormState = {
  staffId: string;
  date: string;
  hoursWorked: string;
  notes: string;
};

const emptyForm: FormState = {
  staffId: "",
  date: todayIsoDate(),
  hoursWorked: "8",
  notes: "",
};

export function WorkDurationsScreen() {
  const durations = useResource<WorkDuration>(API_PATHS.workDurations);
  const staff = useResource<Staff>(API_PATHS.staff);
  const formState = useCrudForm<WorkDuration, FormState>(emptyForm);

  const staffName = useMemo(
    () =>
      createLookup(staff.items, (s) => s.id, staffFullName, "Unknown staff"),
    [staff.items],
  );

  const columns: Column<WorkDuration>[] = [
    {
      key: "staff",
      header: "Staff",
      render: (row) => staffName(row.staffId),
    },
    { key: "date", header: "Date", render: (row) => row.date },
    {
      key: "hours",
      header: "Hours",
      render: (row) => `${row.hoursWorked}h`,
    },
    { key: "notes", header: "Notes", render: (row) => row.notes || "—" },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <RowActions
          onEdit={() =>
            formState.openEdit(row, {
              staffId: row.staffId,
              date: row.date,
              hoursWorked: String(row.hoursWorked),
              notes: row.notes,
            })
          }
          onDelete={() => void durations.remove(row.id)}
        />
      ),
    },
  ];

  return (
    <>
      <ResourcePage
        title="Work duration"
        description="Track how many hours each staff member worked per day."
        onCreate={() =>
          formState.openCreate({
            staffId: staff.items[0]?.id ?? "",
            date: todayIsoDate(),
          })
        }
        createLabel="Log hours"
        loading={durations.loading}
        error={durations.error}
      >
        <DataTable
          columns={columns}
          rows={durations.items}
          rowKey={(row) => row.id}
        />
      </ResourcePage>

      <Modal
        open={formState.open}
        title={
          formState.isEditing ? "Update work duration" : "Log work duration"
        }
        onClose={formState.close}
        footer={
          <FormModalActions
            formId="work-duration-form"
            saving={durations.saving}
            isEditing={formState.isEditing}
            onCancel={formState.close}
          />
        }
      >
        <form
          id="work-duration-form"
          className="grid gap-3"
          onSubmit={(event) =>
            void formState.save(
              event,
              {
                staffId: formState.form.staffId,
                date: formState.form.date,
                hoursWorked: Number(formState.form.hoursWorked),
                notes: formState.form.notes,
              },
              durations,
            )
          }
        >
          <Select
            label="Staff"
            required
            value={formState.form.staffId}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, staffId: e.target.value }))
            }
            options={staff.items.map((s) => ({
              value: s.id,
              label: staffFullName(s),
            }))}
          />
          <Input
            label="Date"
            type="date"
            required
            value={formState.form.date}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, date: e.target.value }))
            }
          />
          <Input
            label="Hours worked"
            type="number"
            min={0}
            step="0.25"
            required
            value={formState.form.hoursWorked}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, hoursWorked: e.target.value }))
            }
          />
          <Textarea
            label="Notes"
            value={formState.form.notes}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, notes: e.target.value }))
            }
          />
        </form>
      </Modal>
    </>
  );
}
