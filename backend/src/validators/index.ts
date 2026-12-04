import { STAFF_STATUSES } from "../constants/staff.js";
import type {
  CreateInput,
  Office,
  Shift,
  ShiftAssignment,
  Staff,
  StaffOfficeAssignment,
  StaffStatus,
  WorkDuration,
} from "../types/index.js";
import {
  asBoolean,
  asNumber,
  asOptionalString,
  asString,
  isRecord,
} from "./parse.js";

export function validateStaffCreate(body: unknown): CreateInput<Staff> | null {
  if (!isRecord(body)) return null;
  const firstName = asString(body.firstName);
  const lastName = asString(body.lastName);
  const email = asString(body.email);
  const phone = asString(body.phone);
  const role = asString(body.role);
  const status = asString(body.status) as StaffStatus | null;
  if (!firstName || !lastName || !email || !phone || !role || !status)
    return null;
  if (!STAFF_STATUSES.includes(status)) return null;

  return {
    firstName,
    lastName,
    email,
    phone,
    role,
    status,
    officeId: asOptionalString(body.officeId),
  };
}

export function validateStaffUpdate(body: unknown) {
  if (!isRecord(body)) return null;
  const next: Partial<CreateInput<Staff>> = {};
  if ("firstName" in body) {
    const v = asString(body.firstName);
    if (!v) return null;
    next.firstName = v;
  }
  if ("lastName" in body) {
    const v = asString(body.lastName);
    if (!v) return null;
    next.lastName = v;
  }
  if ("email" in body) {
    const v = asString(body.email);
    if (!v) return null;
    next.email = v;
  }
  if ("phone" in body) {
    const v = asString(body.phone);
    if (!v) return null;
    next.phone = v;
  }
  if ("role" in body) {
    const v = asString(body.role);
    if (!v) return null;
    next.role = v;
  }
  if ("status" in body) {
    const v = asString(body.status) as StaffStatus | null;
    if (!v || !STAFF_STATUSES.includes(v)) return null;
    next.status = v;
  }
  if ("officeId" in body) {
    next.officeId = asOptionalString(body.officeId);
  }
  return next;
}

export function validateOfficeCreate(
  body: unknown,
): CreateInput<Office> | null {
  if (!isRecord(body)) return null;
  const name = asString(body.name);
  const code = asString(body.code);
  const address = asString(body.address);
  const city = asString(body.city);
  const capacity = asNumber(body.capacity);
  if (
    !name ||
    !code ||
    !address ||
    !city ||
    capacity === null ||
    capacity < 0
  ) {
    return null;
  }
  return { name, code, address, city, capacity };
}

export function validateOfficeUpdate(body: unknown) {
  if (!isRecord(body)) return null;
  const next: Partial<CreateInput<Office>> = {};
  if ("name" in body) {
    const v = asString(body.name);
    if (!v) return null;
    next.name = v;
  }
  if ("code" in body) {
    const v = asString(body.code);
    if (!v) return null;
    next.code = v;
  }
  if ("address" in body) {
    const v = asString(body.address);
    if (!v) return null;
    next.address = v;
  }
  if ("city" in body) {
    const v = asString(body.city);
    if (!v) return null;
    next.city = v;
  }
  if ("capacity" in body) {
    const v = asNumber(body.capacity);
    if (v === null || v < 0) return null;
    next.capacity = v;
  }
  return next;
}

export function validateShiftCreate(body: unknown): CreateInput<Shift> | null {
  if (!isRecord(body)) return null;
  const name = asString(body.name);
  const startTime = asString(body.startTime);
  const endTime = asString(body.endTime);
  const description = asString(body.description) ?? "";
  if (!name || !startTime || !endTime) return null;
  return { name, startTime, endTime, description };
}

export function validateShiftUpdate(body: unknown) {
  if (!isRecord(body)) return null;
  const next: Partial<CreateInput<Shift>> = {};
  if ("name" in body) {
    const v = asString(body.name);
    if (!v) return null;
    next.name = v;
  }
  if ("startTime" in body) {
    const v = asString(body.startTime);
    if (!v) return null;
    next.startTime = v;
  }
  if ("endTime" in body) {
    const v = asString(body.endTime);
    if (!v) return null;
    next.endTime = v;
  }
  if ("description" in body) {
    next.description = asString(body.description) ?? "";
  }
  return next;
}

export function validateShiftAssignmentCreate(
  body: unknown,
): CreateInput<ShiftAssignment> | null {
  if (!isRecord(body)) return null;
  const staffId = asString(body.staffId);
  const shiftId = asString(body.shiftId);
  const date = asString(body.date);
  const notes = asString(body.notes) ?? "";
  if (!staffId || !shiftId || !date) return null;
  return { staffId, shiftId, date, notes };
}

export function validateShiftAssignmentUpdate(body: unknown) {
  if (!isRecord(body)) return null;
  const next: Partial<CreateInput<ShiftAssignment>> = {};
  if ("staffId" in body) {
    const v = asString(body.staffId);
    if (!v) return null;
    next.staffId = v;
  }
  if ("shiftId" in body) {
    const v = asString(body.shiftId);
    if (!v) return null;
    next.shiftId = v;
  }
  if ("date" in body) {
    const v = asString(body.date);
    if (!v) return null;
    next.date = v;
  }
  if ("notes" in body) {
    next.notes = asString(body.notes) ?? "";
  }
  return next;
}

export function validateWorkDurationCreate(
  body: unknown,
): CreateInput<WorkDuration> | null {
  if (!isRecord(body)) return null;
  const staffId = asString(body.staffId);
  const date = asString(body.date);
  const hoursWorked = asNumber(body.hoursWorked);
  const notes = asString(body.notes) ?? "";
  if (!staffId || !date || hoursWorked === null || hoursWorked < 0) return null;
  return { staffId, date, hoursWorked, notes };
}

export function validateWorkDurationUpdate(body: unknown) {
  if (!isRecord(body)) return null;
  const next: Partial<CreateInput<WorkDuration>> = {};
  if ("staffId" in body) {
    const v = asString(body.staffId);
    if (!v) return null;
    next.staffId = v;
  }
  if ("date" in body) {
    const v = asString(body.date);
    if (!v) return null;
    next.date = v;
  }
  if ("hoursWorked" in body) {
    const v = asNumber(body.hoursWorked);
    if (v === null || v < 0) return null;
    next.hoursWorked = v;
  }
  if ("notes" in body) {
    next.notes = asString(body.notes) ?? "";
  }
  return next;
}

export function validateStaffOfficeAssignmentCreate(
  body: unknown,
): CreateInput<StaffOfficeAssignment> | null {
  if (!isRecord(body)) return null;
  const staffId = asString(body.staffId);
  const officeId = asString(body.officeId);
  const startDate = asString(body.startDate);
  const endDateRaw = asString(body.endDate);
  const isPrimary = asBoolean(body.isPrimary);
  if (!staffId || !officeId || !startDate || isPrimary === null) return null;
  return {
    staffId,
    officeId,
    startDate,
    endDate: endDateRaw && endDateRaw.length > 0 ? endDateRaw : null,
    isPrimary,
  };
}

export function validateStaffOfficeAssignmentUpdate(body: unknown) {
  if (!isRecord(body)) return null;
  const next: Partial<CreateInput<StaffOfficeAssignment>> = {};
  if ("staffId" in body) {
    const v = asString(body.staffId);
    if (!v) return null;
    next.staffId = v;
  }
  if ("officeId" in body) {
    const v = asString(body.officeId);
    if (!v) return null;
    next.officeId = v;
  }
  if ("startDate" in body) {
    const v = asString(body.startDate);
    if (!v) return null;
    next.startDate = v;
  }
  if ("endDate" in body) {
    next.endDate = asOptionalString(body.endDate);
  }
  if ("isPrimary" in body) {
    const v = asBoolean(body.isPrimary);
    if (v === null) return null;
    next.isPrimary = v;
  }
  return next;
}
