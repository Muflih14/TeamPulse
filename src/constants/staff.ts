import type { StaffStatus } from "@/types";
import { titleCaseStatus } from "@/utils/format";

export const STAFF_STATUSES: StaffStatus[] = ["active", "inactive", "on_leave"];

export const STAFF_STATUS_OPTIONS = STAFF_STATUSES.map((status) => ({
  value: status,
  label: titleCaseStatus(status),
}));
