import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { seedData } from "./seed.js";
import type { AppData, CollectionName } from "../types/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, "../../data");
const DATA_FILE = path.join(DATA_DIR, "store.json");

type LegacyTimestamps = {
  createdAt?: string;
  updatedAt?: string;
  created_at?: string;
  updated_at?: string;
};

/** Normalize legacy camelCase timestamps to snake_case wire format. */
function normalizeEntityTimestamps<T extends object>(item: T): T {
  const record = item as T & LegacyTimestamps;
  const created_at = record.created_at ?? record.createdAt;
  const updated_at = record.updated_at ?? record.updatedAt;
  const { createdAt: _c, updatedAt: _u, ...rest } = record;
  return {
    ...rest,
    ...(created_at !== undefined ? { created_at } : {}),
    ...(updated_at !== undefined ? { updated_at } : {}),
  } as T;
}

function normalizeStore(data: AppData): AppData {
  return {
    staff: data.staff.map(normalizeEntityTimestamps),
    offices: data.offices.map(normalizeEntityTimestamps),
    shifts: data.shifts.map(normalizeEntityTimestamps),
    shiftAssignments: data.shiftAssignments.map(normalizeEntityTimestamps),
    workDurations: data.workDurations.map(normalizeEntityTimestamps),
    staffOfficeAssignments: data.staffOfficeAssignments.map(
      normalizeEntityTimestamps,
    ),
  };
}

async function ensureStore(): Promise<AppData> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    return normalizeStore(JSON.parse(raw) as AppData);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(seedData, null, 2), "utf8");
    return structuredClone(seedData);
  }
}

export async function readStore(): Promise<AppData> {
  return ensureStore();
}

export async function writeStore(data: AppData): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
}

export async function readCollection<K extends CollectionName>(
  name: K,
): Promise<AppData[K]> {
  const store = await readStore();
  return store[name];
}

export async function writeCollection<K extends CollectionName>(
  name: K,
  items: AppData[K],
): Promise<AppData[K]> {
  const store = await readStore();
  store[name] = items;
  await writeStore(store);
  return items;
}
