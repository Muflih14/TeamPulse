import type { Staff } from "@/types";

export function staffFullName(staff: Pick<Staff, "firstName" | "lastName">) {
  return `${staff.firstName} ${staff.lastName}`;
}

export function formatStatus(status: string) {
  return status.replaceAll("_", " ");
}

export function titleCaseStatus(status: string) {
  const label = formatStatus(status);
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}
