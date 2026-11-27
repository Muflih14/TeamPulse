"use client";

import { FormModalActions, ResourcePage, RowActions } from "@/components/crud";
import { DataTable, Input, Modal, type Column } from "@/components/ui";
import { API_PATHS } from "@/constants";
import { useCrudForm, useResource } from "@/hooks";
import type { Office } from "@/types";

type OfficeForm = {
  name: string;
  code: string;
  address: string;
  city: string;
  capacity: string;
};

const emptyForm: OfficeForm = {
  name: "",
  code: "",
  address: "",
  city: "",
  capacity: "50",
};

export function OfficesScreen() {
  const offices = useResource<Office>(API_PATHS.offices);
  const formState = useCrudForm<Office, OfficeForm>(emptyForm);

  const columns: Column<Office>[] = [
    { key: "name", header: "Name", render: (row) => row.name },
    { key: "code", header: "Code", render: (row) => row.code },
    { key: "city", header: "City", render: (row) => row.city },
    { key: "capacity", header: "Capacity", render: (row) => row.capacity },
    { key: "address", header: "Address", render: (row) => row.address },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <RowActions
          onEdit={() =>
            formState.openEdit(row, {
              name: row.name,
              code: row.code,
              address: row.address,
              city: row.city,
              capacity: String(row.capacity),
            })
          }
          onDelete={() => void offices.remove(row.id)}
        />
      ),
    },
  ];

  return (
    <>
      <ResourcePage
        title="Offices"
        description="Create and maintain office locations used for staff assignment."
        onCreate={() => formState.openCreate()}
        createLabel="Add office"
        loading={offices.loading}
        error={offices.error}
      >
        <DataTable
          columns={columns}
          rows={offices.items}
          rowKey={(row) => row.id}
        />
      </ResourcePage>

      <Modal
        open={formState.open}
        title={formState.isEditing ? "Update office" : "Add office"}
        onClose={formState.close}
        footer={
          <FormModalActions
            formId="office-form"
            saving={offices.saving}
            isEditing={formState.isEditing}
            onCancel={formState.close}
          />
        }
      >
        <form
          id="office-form"
          className="grid gap-3 sm:grid-cols-2"
          onSubmit={(event) =>
            void formState.save(
              event,
              {
                ...formState.form,
                capacity: Number(formState.form.capacity),
              },
              offices,
            )
          }
        >
          <Input
            label="Name"
            required
            value={formState.form.name}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, name: e.target.value }))
            }
          />
          <Input
            label="Code"
            required
            value={formState.form.code}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, code: e.target.value }))
            }
          />
          <Input
            label="City"
            required
            value={formState.form.city}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, city: e.target.value }))
            }
          />
          <Input
            label="Capacity"
            type="number"
            min={0}
            required
            value={formState.form.capacity}
            onChange={(e) =>
              formState.setForm((f) => ({ ...f, capacity: e.target.value }))
            }
          />
          <div className="sm:col-span-2">
            <Input
              label="Address"
              required
              value={formState.form.address}
              onChange={(e) =>
                formState.setForm((f) => ({ ...f, address: e.target.value }))
              }
            />
          </div>
        </form>
      </Modal>
    </>
  );
}
