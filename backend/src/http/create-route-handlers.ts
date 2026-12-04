import type { Request, Response } from "express";
import type { Repository } from "../db/create-repository.js";
import type { BaseEntity, CreateInput, UpdateInput } from "../types/index.js";

type CreateValidator<T extends BaseEntity> = (
  body: unknown,
) => CreateInput<T> | null;

type UpdateValidator<T extends BaseEntity> = (
  body: unknown,
) => UpdateInput<T> | null;

/**
 * Generic REST handlers for list/create and get/update/delete.
 * Arrow handlers stay safe when mounted on Express routers.
 */
export function createCollectionHandlers<T extends BaseEntity>(
  repo: Repository<T>,
  validateCreate: CreateValidator<T>,
) {
  return {
    list: async (_req: Request, res: Response) => {
      const items = await repo.list();
      res.json(items);
    },

    create: async (req: Request, res: Response) => {
      const parsed = validateCreate(req.body);
      if (!parsed) {
        res.status(400).json({ error: "Invalid payload" });
        return;
      }
      const created = await repo.create(parsed);
      res.status(201).json(created);
    },
  };
}

export function createItemHandlers<T extends BaseEntity>(
  repo: Repository<T>,
  validateUpdate: UpdateValidator<T>,
) {
  return {
    get: async (req: Request, res: Response) => {
      const item = await repo.getById(String(req.params.id));
      if (!item) {
        res.status(404).json({ error: "Not found" });
        return;
      }
      res.json(item);
    },

    update: async (req: Request, res: Response) => {
      const parsed = validateUpdate(req.body);
      if (!parsed) {
        res.status(400).json({ error: "Invalid payload" });
        return;
      }
      const updated = await repo.update(String(req.params.id), parsed);
      if (!updated) {
        res.status(404).json({ error: "Not found" });
        return;
      }
      res.json(updated);
    },

    remove: async (req: Request, res: Response) => {
      const removed = await repo.remove(String(req.params.id));
      if (!removed) {
        res.status(404).json({ error: "Not found" });
        return;
      }
      res.json({ ok: true });
    },
  };
}
