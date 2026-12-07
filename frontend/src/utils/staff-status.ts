import type { StaffStatus } from "@/types";

const FROM_API: Record<string, StaffStatus> = {
  active: "active",
  inactive: "inactive",
  on_leave: "onLeave",
};

const TO_API: Record<StaffStatus, string> = {
  active: "active",
  inactive: "inactive",
  onLeave: "on_leave",
};

export function staffStatusFromApi(status: string): StaffStatus {
  return FROM_API[status] ?? (status as StaffStatus);
}

export function staffStatusToApi(status: StaffStatus): string {
  return TO_API[status] ?? status;
}

export function mapStaffFromApi<T>(value: T): T {
  if (!value || typeof value !== "object" || !("status" in value)) {
    return value;
  }

  const record = value as T & { status: string };
  return {
    ...record,
    status: staffStatusFromApi(record.status),
  };
}

export function mapStaffBodyToApi(body: unknown): unknown {
  if (!body || typeof body !== "object" || !("status" in body)) {
    return body;
  }

  const record = body as { status: StaffStatus };
  return {
    ...record,
    status: staffStatusToApi(record.status),
  };
}
