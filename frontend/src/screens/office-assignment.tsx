"use client";

import { useMemo } from "react";
import { FormModalActions, ResourcePage, RowActions } from "@/components/crud";
import { DataTable, Input, Modal, Select, type Column } from "@/components/ui";
import { API_PATHS } from "@/constants";
import { useCrudForm, useResource } from "@/hooks";
import type { Office, Staff, StaffOfficeAssignment } from "@/types";
import { createLookup, staffFullName, todayIsoDate } from "@/utils";

type FormState = {
  staffId: string;
  officeId: string;
  startDate: string;
  endDate: string;
  isPrimary: string;
};

const emptyForm: FormState = {
  staffId: "",
  officeId: "",
  startDate: todayIsoDate(),
  endDate: "",
  isPrimary: "true",
};

export function OfficeAssignmentsScreen() {
  const assignments = useResource<StaffOfficeAssignment>(
    API_PATHS.officeAssignments,
  );
  const staff = useResource<Staff>(API_PATHS.staff);
  const offices = useResource<Office>(API_PATHS.offices);
  const formState = useCrudForm<StaffOfficeAssignment, FormState>(emptyForm);

  const labels = useMemo(
    () => ({
      staff: createLookup(staff.items, (s) => s.id, staffFullName, "Unknown staff"),
      office: createLookup(
        offices.items,
        (o) => o.id,
        (o) => o.name,
        "Unknown office",
      ),
    }),
    [staff.items, offices.items],
  );

  const columns: Column<StaffOfficeAssignment>[] = [
    {
      key: "staff",
      header: "Staff",
      render: (row) => labels.staff(row.staffId),
    },
    {
      key: "office",
      header: "Office",
      render: (row) => labels.office(row.officeId),
    },
    { key: "start", header: "Start", render: (row) => row.startDate },
    {
      key: "end",
      header: "End",
      render: (row) => row.endDate ?? "Ongoing",
    },
    {
      key: "primary",
      header: "Primary",
      render: (row) => (row.isPrimary ? "Yes" : "No"),
    },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <RowActions
          onEdit={() =>
            formState.openEdit(row, {
              staffId: row.staffId,
              officeId: row.officeId,
              startDate: row.startDate,
              endDate: row.endDate ?? "",
              isPrimary: String(row.isPrimary),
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
        title="Office assignments"
        description="Assign staff to offices and mark primary workplace."
        onCreate={() =>
          formState.openCreate({
            staffId: staff.items[0]?.id ?? "",
            officeId: offices.items[0]?.id ?? "",
            startDate: todayIsoDate(),
          })
        }
        createLabel="Assign office"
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
        title={
          formState.isEditing ? "Update office assignment" : "Assign office"
        }
        onClose={formState.close}
        footer={
          <FormModalActions
            formId="office-assignment-form"
            saving={assignments.saving}
            isEditing={formState.isEditing}
            onCancel={formState.close}
          />
        }
      >
        <form
          id="office-assignment-form"
          className="grid gap-3 sm:grid-cols-2"
          onSubmit={(event) =>
            void formState.save(
              event,
              {
                staffId: formState.form.staffId,
                officeId: formState.form.officeId,
                startDate: formState.form.startDate,
                endDate: formState.form.endDate || null,
                isPrimary: formState.form.isPrimary === "true",
              },
              assignments,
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
          <Select
            label="Office"
            required
            value={formState.form.officeId}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, officeId: e.target.value }))
            }
            options={offices.items.map((o) => ({
              value: o.id,
              label: o.name,
            }))}
          />
          <Input
            label="Start date"
            type="date"
            required
            value={formState.form.startDate}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, startDate: e.target.value }))
            }
          />
          <Input
            label="End date"
            type="date"
            value={formState.form.endDate}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, endDate: e.target.value }))
            }
          />
          <div className="sm:col-span-2">
            <Select
              label="Primary office"
              required
              value={formState.form.isPrimary}
              onChange={(e) =>
                formState.setForm((f) => ({ ...f, isPrimary: e.target.value }))
              }
              options={[
                { value: "true", label: "Yes" },
                { value: "false", label: "No" },
              ]}
            />
          </div>
        </form>
      </Modal>
    </>
  );
}
