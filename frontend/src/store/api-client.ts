/** Client-side data access. Keep auth headers / base URL changes here. */

import { API_PATHS } from "@/constants/api";
import { mapStaffBodyToApi, mapStaffFromApi } from "@/utils/staff-status";

interface ErrorPayload {
  error?: unknown;
}

function isErrorPayload(value: unknown): value is ErrorPayload {
  return typeof value === "object" && value !== null;
}

function isStaffPath(path: string) {
  return path === API_PATHS.staff || path.startsWith(`${API_PATHS.staff}/`);
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  headers.set("Content-Type", "application/json");

  const response = await fetch(url, {
    ...init,
    headers,
  });

  if (!response.ok) {
    const payload: unknown = await response.json().catch(() => ({}));
    const message =
      isErrorPayload(payload) && typeof payload.error === "string"
        ? payload.error
        : response.statusText;
    throw new Error(message || "Request failed");
  }

  return response.json() as Promise<T>;
}

export const apiClient = {
  async list<T>(path: string, signal?: AbortSignal) {
    const data = await request<T[]>(path, { signal });
    if (!isStaffPath(path)) return data;
    return data.map((item) => mapStaffFromApi(item));
  },
  async create<T>(path: string, body: unknown) {
    const payload = isStaffPath(path) ? mapStaffBodyToApi(body) : body;
    const created = await request<T>(path, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return isStaffPath(path) ? mapStaffFromApi(created) : created;
  },
  async update<T>(path: string, id: string, body: unknown) {
    const payload = isStaffPath(path) ? mapStaffBodyToApi(body) : body;
    const updated = await request<T>(`${path}/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
    return isStaffPath(path) ? mapStaffFromApi(updated) : updated;
  },
  remove(path: string, id: string) {
    return request<{ ok: boolean }>(`${path}/${id}`, { method: "DELETE" });
  },
};
