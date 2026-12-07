import type { Staff } from "@/types";

export function staffFullName(staff: Pick<Staff, "firstName" | "lastName">) {
  return `${staff.firstName} ${staff.lastName}`;
}

/** Turn camelCase / snake_case status tokens into a readable label. */
export function formatStatus(status: string) {
  return status
    .replaceAll("_", " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .toLowerCase();
}

export function titleCaseStatus(status: string) {
  const label = formatStatus(status);
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}
