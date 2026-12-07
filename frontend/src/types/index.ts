/** Re-export domain types from the backend package; keep UI-only types here. */

import type { Staff as BackendStaff } from "@staff-dashboard/backend/types";

export type {
  AppData,
  BaseEntity,
  CollectionName,
  CreateInput,
  EntityId,
  Office,
  Shift,
  ShiftAssignment,
  StaffOfficeAssignment,
  UpdateInput,
  WorkDuration,
} from "@staff-dashboard/backend/types";

/** Frontend-only status values — API wire format stays snake_case. */
export type StaffStatus = "active" | "inactive" | "onLeave";

export type Staff = Omit<BackendStaff, "status"> & {
  status: StaffStatus;
};

export interface NavItem {
  href: string;
  label: string;
}
