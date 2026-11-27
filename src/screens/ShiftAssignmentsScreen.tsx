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
import type { Shift, ShiftAssignment, Staff } from "@/types";
import { createLookup, staffFullName, todayIsoDate } from "@/utils";

type FormState = {
  staffId: string;
  shiftId: string;
  date: string;
  notes: string;
};

const emptyForm: FormState = {
  staffId: "",
  shiftId: "",
  date: todayIsoDate(),
  notes: "",
};

export function ShiftAssignmentsScreen() {
  const assignments = useResource<ShiftAssignment>(API_PATHS.shiftAssignments);
  const staff = useResource<Staff>(API_PATHS.staff);
  const shifts = useResource<Shift>(API_PATHS.shifts);
  const formState = useCrudForm<ShiftAssignment, FormState>(emptyForm);

  const labels = useMemo(
    () => ({
      staff: createLookup(staff.items, (s) => s.id, staffFullName, "Unknown staff"),
      shift: createLookup(
        shifts.items,
        (s) => s.id,
        (s) => s.name,
        "Unknown shift",
      ),
    }),
    [staff.items, shifts.items],
  );

  const columns: Column<ShiftAssignment>[] = [
    {
      key: "staff",
      header: "Staff",
      render: (row) => labels.staff(row.staffId),
    },
    {
      key: "shift",
      header: "Shift",
      render: (row) => labels.shift(row.shiftId),
    },
    { key: "date", header: "Date", render: (row) => row.date },
    { key: "notes", header: "Notes", render: (row) => row.notes || "—" },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <RowActions
          onEdit={() =>
            formState.openEdit(row, {
              staffId: row.staffId,
              shiftId: row.shiftId,
              date: row.date,
              notes: row.notes,
            })
          }
          onDelete={() => void assignments.remove(row.id)}
        />
      ),
    },
  ];

  return (
    <>
      <ResourcePage
        title="Shift assignments"
        description="Assign staff members to shifts for specific days."
        onCreate={() =>
          formState.openCreate({
            staffId: staff.items[0]?.id ?? "",
            shiftId: shifts.items[0]?.id ?? "",
            date: todayIsoDate(),
          })
        }
        createLabel="Assign shift"
        loading={assignments.loading}
        error={assignments.error}
      >
        <DataTable
          columns={columns}
          rows={assignments.items}
          rowKey={(row) => row.id}
        />
      </ResourcePage>

      <Modal
        open={formState.open}
        title={formState.isEditing ? "Update assignment" : "Assign shift"}
        onClose={formState.close}
        footer={
          <FormModalActions
            formId="shift-assignment-form"
            saving={assignments.saving}
            isEditing={formState.isEditing}
            onCancel={formState.close}
          />
        }
      >
        <form
          id="shift-assignment-form"
          className="grid gap-3"
          onSubmit={(event) =>
            void formState.save(event, formState.form, assignments)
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
          <Select
            label="Shift"
            required
            value={formState.form.shiftId}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, shiftId: e.target.value }))
            }
            options={shifts.items.map((s) => ({
              value: s.id,
              label: `${s.name} (${s.startTime}–${s.endTime})`,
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
