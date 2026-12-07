/** Map API snake_case timestamps ↔ frontend camelCase. */

type ApiTimestamps = {
  created_at?: string;
  updated_at?: string;
};

type FrontendTimestamps = {
  createdAt?: string;
  updatedAt?: string;
};

export function mapTimestampsFromApi<T>(value: T): T {
  if (!value || typeof value !== "object") return value;

  const record = value as T & ApiTimestamps & FrontendTimestamps;
  const {created_at, updated_at, ...rest} = record;

  return {
    ...rest,
    ...(created_at !== undefined ? {createdAt: created_at} : {}),
    ...(updated_at !== undefined ? {updatedAt: updated_at} : {}),
  } as T;
}

export function mapTimestampsToApi(body: unknown): unknown {
  if (!body || typeof body !== "object") return body;

  const record = body as FrontendTimestamps & ApiTimestamps;
  const {createdAt, updatedAt, ...rest} = record;

  return {
    ...rest,
    ...(createdAt !== undefined ? {created_at: createdAt} : {}),
    ...(updatedAt !== undefined ? {updated_at: updatedAt} : {}),
  };
}
