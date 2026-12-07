import { randomUUID } from "crypto";
import { readCollection, writeCollection } from "./json-store.js";
import type {
  AppData,
  BaseEntity,
  CollectionName,
  CreateInput,
  UpdateInput,
} from "../types/index.js";

export interface Repository<T extends BaseEntity> {
  list(): Promise<T[]>;
  getById(id: string): Promise<T | null>;
  create(input: CreateInput<T>): Promise<T>;
  update(id: string, input: UpdateInput<T>): Promise<T | null>;
  remove(id: string): Promise<boolean>;
}

/**
 * Generic CRUD repository factory.
 * New entities: call createRepository("collectionName") instead of duplicating logic.
 */
export function createRepository<K extends CollectionName>(
  collection: K,
): Repository<AppData[K][number]> {
  type T = AppData[K][number];

  return {
    async list(): Promise<T[]> {
      return await readCollection(collection);
    },

    async getById(id: string): Promise<T | null> {
      const items = await this.list();
      return items.find((item) => item.id === id) ?? null;
    },

    async create(input: CreateInput<T>): Promise<T> {
      const now = new Date().toISOString();
      const entity = {
        ...input,
        id: randomUUID(),
        created_at: now,
        updated_at: now,
      } as T;

      const items = await this.list();
      items.push(entity);
      await writeCollection(collection, items as AppData[K]);
      return entity;
    },

    async update(id: string, input: UpdateInput<T>): Promise<T | null> {
      const items = await this.list();
      const current = items.find((item) => item.id === id);
      if (!current) return null;

      const updated = {
        ...current,
        ...input,
        id: current.id,
        created_at: current.created_at,
        updated_at: new Date().toISOString(),
      };

      const index = items.findIndex((item) => item.id === id);
      items[index] = updated;
      await writeCollection(collection, items as AppData[K]);
      return updated;
    },

    async remove(id: string): Promise<boolean> {
      const items = await this.list();
      const next = items.filter((item) => item.id !== id);
      if (next.length === items.length) return false;
      await writeCollection(collection, next as AppData[K]);
      return true;
    },
  };
}
