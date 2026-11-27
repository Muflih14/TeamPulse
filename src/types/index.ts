/** Shared domain types — extend here when adding fields across entities. */

export type EntityId = string;

export interface BaseEntity {
  id: EntityId;
  createdAt: string;
  updatedAt: string;
}

export interface Staff extends BaseEntity {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  status: StaffStatus;
  officeId: EntityId | null;
}

export type StaffStatus = "active" | "inactive" | "on_leave";

export interface Office extends BaseEntity {
  name: string;
  code: string;
  address: string;
  city: string;
  capacity: number;
}

export interface Shift extends BaseEntity {
  name: string;
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  description: string;
}

export interface ShiftAssignment extends BaseEntity {
  staffId: EntityId;
  shiftId: EntityId;
  date: string; // YYYY-MM-DD
  notes: string;
}

export interface WorkDuration extends BaseEntity {
  staffId: EntityId;
  date: string; // YYYY-MM-DD
  hoursWorked: number;
  notes: string;
}

export interface StaffOfficeAssignment extends BaseEntity {
  staffId: EntityId;
  officeId: EntityId;
  startDate: string; // YYYY-MM-DD
  endDate: string | null;
  isPrimary: boolean;
}

export type CollectionName =
  | "staff"
  | "offices"
  | "shifts"
  | "shiftAssignments"
  | "workDurations"
  | "staffOfficeAssignments";

export interface AppData {
  staff: Staff[];
  offices: Office[];
  shifts: Shift[];
  shiftAssignments: ShiftAssignment[];
  workDurations: WorkDuration[];
  staffOfficeAssignments: StaffOfficeAssignment[];
}

export type CreateInput<T extends BaseEntity> = Omit<
  T,
  "id" | "createdAt" | "updatedAt"
>;

export type UpdateInput<T extends BaseEntity> = Partial<CreateInput<T>>;

export interface NavItem {
  href: string;
  label: string;
}
