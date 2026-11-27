import { promises as fs } from "fs";
import path from "path";
import { seedData } from "@server/db/seed";
import type { AppData, CollectionName } from "@/types";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "store.json");

async function ensureStore(): Promise<AppData> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    return JSON.parse(raw) as AppData;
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
