/** Re-export domain types from the backend package; keep UI-only types here. */

import type {
  BaseEntity as BackendBaseEntity,
  EntityId,
  Office as BackendOffice,
  Shift as BackendShift,
  ShiftAssignment as BackendShiftAssignment,
  Staff as BackendStaff,
  StaffOfficeAssignment as BackendStaffOfficeAssignment,
  WorkDuration as BackendWorkDuration,
} from "@staff-dashboard/backend/types";

export type {
  AppData,
  CollectionName,
  CreateInput,
  EntityId,
  UpdateInput,
} from "@staff-dashboard/backend/types";

/** Frontend entity timestamps — API wire format stays snake_case. */
export interface BaseEntity {
  id: EntityId;
  createdAt: string;
  updatedAt: string;
}

type ToFrontendEntity<T extends BackendBaseEntity> = Omit<
  T,
  "created_at" | "updated_at"
> &
  BaseEntity;

/** Frontend-only status values — API wire format stays snake_case. */
export type StaffStatus = "active" | "inactive" | "onLeave";

export type Staff = ToFrontendEntity<Omit<BackendStaff, "status">> & {
  status: StaffStatus;
};

export type Office = ToFrontendEntity<BackendOffice>;
export type Shift = ToFrontendEntity<BackendShift>;
export type ShiftAssignment = ToFrontendEntity<BackendShiftAssignment>;
export type WorkDuration = ToFrontendEntity<BackendWorkDuration>;
export type StaffOfficeAssignment =
  ToFrontendEntity<BackendStaffOfficeAssignment>;

export interface NavItem {
  href: string;
  label: string;
}
