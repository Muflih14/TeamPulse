/** Client-side data access. Keep auth headers / base URL changes here. */

interface ErrorPayload {
  error?: unknown;
}

function isErrorPayload(value: unknown): value is ErrorPayload {
  return typeof value === "object" && value !== null;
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
  list<T>(path: string, signal?: AbortSignal) {
    return request<T[]>(path, { signal });
  },
  create<T>(path: string, body: unknown) {
    return request<T>(path, { method: "POST", body: JSON.stringify(body) });
  },
  update<T>(path: string, id: string, body: unknown) {
    return request<T>(`${path}/${id}`, {
      method: "PUT",
      body: JSON.stringify(body),
    });
  },
  remove(path: string, id: string) {
    return request<{ ok: boolean }>(`${path}/${id}`, { method: "DELETE" });
  },
};
