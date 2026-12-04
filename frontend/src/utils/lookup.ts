/** Build a stable id → label resolver for tables and selects. */
export function createLookup<T>(
  items: T[],
  getId: (item: T) => string,
  getLabel: (item: T) => string,
  fallback = "Unknown",
) {
  const map = new Map(items.map((item) => [getId(item), getLabel(item)]));
  return (id: string) => map.get(id) ?? fallback;
}
