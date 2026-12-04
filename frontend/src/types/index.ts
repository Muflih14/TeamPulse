/** Re-export domain types from the backend package; keep UI-only types here. */

export type {
  AppData,
  BaseEntity,
  CollectionName,
  CreateInput,
  EntityId,
  Office,
  Shift,
  ShiftAssignment,
  Staff,
  StaffOfficeAssignment,
  StaffStatus,
  UpdateInput,
  WorkDuration,
} from "@staff-dashboard/backend/types";

export interface NavItem {
  href: string;
  label: string;
}
