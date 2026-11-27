"use client";

import { useMemo } from "react";
import { FormModalActions, ResourcePage, RowActions } from "@/components/crud";
import {
  DataTable,
  Input,
  Modal,
  Select,
  StatusBadge,
  type Column,
} from "@/components/ui";
import { API_PATHS, STAFF_STATUS_OPTIONS } from "@/constants";
import { useCrudForm, useResource } from "@/hooks";
import type { Office, Staff, StaffStatus } from "@/types";
import { createLookup, staffFullName } from "@/utils";

type StaffForm = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  status: StaffStatus;
  officeId: string;
};

const emptyForm: StaffForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  role: "",
  status: "active",
  officeId: "",
};

export function StaffScreen() {
  const staff = useResource<Staff>(API_PATHS.staff);
  const offices = useResource<Office>(API_PATHS.offices);
  const formState = useCrudForm<Staff, StaffForm>(emptyForm);

  const officeName = useMemo(() => {
    const lookup = createLookup(
      offices.items,
      (office) => office.id,
      (office) => office.name,
    );
    return (id: string | null) => (id ? lookup(id) : "Unassigned");
  }, [offices.items]);

  const columns: Column<Staff>[] = [
    {
      key: "name",
      header: "Name",
      render: (row) => staffFullName(row),
    },
    { key: "email", header: "Email", render: (row) => row.email },
    { key: "role", header: "Role", render: (row) => row.role },
    {
      key: "status",
      header: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "office",
      header: "Office",
      render: (row) => officeName(row.officeId),
    },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <RowActions
          onEdit={() =>
            formState.openEdit(row, {
              firstName: row.firstName,
              lastName: row.lastName,
              email: row.email,
              phone: row.phone,
              role: row.role,
              status: row.status,
              officeId: row.officeId ?? "",
            })
          }
          onDelete={() => void staff.remove(row.id)}
        />
      ),
    },
  ];

  return (
    <>
      <ResourcePage
        title="Staff"
        description="Register new staff, update profiles, and remove records."
        onCreate={() => formState.openCreate()}
        createLabel="Register staff"
        loading={staff.loading}
        error={staff.error}
      >
        <DataTable
          columns={columns}
          rows={staff.items}
          rowKey={(row) => row.id}
          emptyMessage="No staff registered yet."
        />
      </ResourcePage>

      <Modal
        open={formState.open}
        title={formState.isEditing ? "Update staff" : "Register staff"}
        onClose={formState.close}
        footer={
          <FormModalActions
            formId="staff-form"
            saving={staff.saving}
            isEditing={formState.isEditing}
            onCancel={formState.close}
          />
        }
      >
        <form
          id="staff-form"
          className="grid gap-3 sm:grid-cols-2"
          onSubmit={(event) =>
            void formState.save(
              event,
              {
                ...formState.form,
                officeId: formState.form.officeId || null,
              },
              staff,
            )
          }
        >
          <Input
            label="First name"
            name="firstName"
            required
            value={formState.form.firstName}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, firstName: e.target.value }))
            }
          />
          <Input
            label="Last name"
            name="lastName"
            required
            value={formState.form.lastName}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, lastName: e.target.value }))
            }
          />
          <Input
            label="Email"
            name="email"
            type="email"
            required
            value={formState.form.email}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, email: e.target.value }))
            }
          />
          <Input
            label="Phone"
            name="phone"
            required
            value={formState.form.phone}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, phone: e.target.value }))
            }
          />
          <Input
            label="Role"
            name="role"
            required
            value={formState.form.role}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, role: e.target.value }))
            }
          />
          <Select
            label="Status"
            name="status"
            required
            value={formState.form.status}
            onChange={(e) =>
              formState.setForm((f) => ({
                ...f,
                status: e.target.value as StaffStatus,
              }))
            }
            options={STAFF_STATUS_OPTIONS}
          />
          <div className="sm:col-span-2">
            <Select
              label="Primary office"
              name="officeId"
              value={formState.form.officeId}
              placeholder="Unassigned"
              onChange={(e) =>
                formState.setForm((f) => ({ ...f, officeId: e.target.value }))
              }
              options={offices.items.map((office) => ({
                value: office.id,
                label: office.name,
              }))}
            />
          </div>
        </form>
      </Modal>
    </>
  );
}
