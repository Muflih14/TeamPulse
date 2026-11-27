import { NextResponse, type NextRequest } from "next/server";
import type { Repository } from "@server/db";
import type { BaseEntity, CreateInput, UpdateInput } from "@/types";

type CreateValidator<T extends BaseEntity> = (
  body: unknown,
) => CreateInput<T> | null;

type UpdateValidator<T extends BaseEntity> = (
  body: unknown,
) => UpdateInput<T> | null;

/**
 * Generic REST handlers for list/create and get/update/delete.
 * Arrow handlers stay safe when re-exported from route files.
 */
export function createCollectionHandlers<T extends BaseEntity>(
  repo: Repository<T>,
  validateCreate: CreateValidator<T>,
) {
  return {
    GET: async () => {
      const items = await repo.list();
      return NextResponse.json(items);
    },

    POST: async (request: NextRequest) => {
      const body: unknown = await request.json();
      const parsed = validateCreate(body);
      if (!parsed) {
        return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
      }
      const created = await repo.create(parsed);
      return NextResponse.json(created, { status: 201 });
    },
  };
}

export function createItemHandlers<T extends BaseEntity>(
  repo: Repository<T>,
  validateUpdate: UpdateValidator<T>,
) {
  return {
    GET: async (
      _request: NextRequest,
      context: { params: Promise<{ id: string }> },
    ) => {
      const { id } = await context.params;
      const item = await repo.getById(id);
      if (!item) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      }
      return NextResponse.json(item);
    },

    PUT: async (
      request: NextRequest,
      context: { params: Promise<{ id: string }> },
    ) => {
      const { id } = await context.params;
      const body: unknown = await request.json();
      const parsed = validateUpdate(body);
      if (!parsed) {
        return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
      }
      const updated = await repo.update(id, parsed);
      if (!updated) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      }
      return NextResponse.json(updated);
    },

    DELETE: async (
      _request: NextRequest,
      context: { params: Promise<{ id: string }> },
    ) => {
      const { id } = await context.params;
      const removed = await repo.remove(id);
      if (!removed) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      }
      return NextResponse.json({ ok: true });
    },
  };
}
