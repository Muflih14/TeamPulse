"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { apiClient } from "@/store";
import type { BaseEntity } from "@/types";

/**
 * Shared CRUD client state. Screens pass only the API path and stay thin.
 *
 * Uses a request generation counter so aborted/stale responses never leave
 * `loading` stuck true (important if Cache Components / Activity is re-enabled).
 */
export function useResource<T extends BaseEntity>(path: string) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const requestIdRef = useRef(0);

  const refresh = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.list<T>(path);
      if (requestId !== requestIdRef.current) return;
      setItems(data);
    } catch (err) {
      if (requestId !== requestIdRef.current) return;
      setError(err instanceof Error ? err.message : "Failed to load");
    } finally {
      if (requestId === requestIdRef.current) setLoading(false);
    }
  }, [path]);

  useEffect(() => {
    const controller = new AbortController();
    const requestId = ++requestIdRef.current;
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await apiClient.list<T>(path, controller.signal);
        if (cancelled || requestId !== requestIdRef.current) return;
        setItems(data);
      } catch (err) {
        if (
          cancelled ||
          requestId !== requestIdRef.current ||
          controller.signal.aborted
        ) {
          return;
        }
        setError(err instanceof Error ? err.message : "Failed to load");
      } finally {
        if (!cancelled && requestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    }

    // Defer so setState is not synchronous inside the effect body
    // (react-hooks/set-state-in-effect).
    const frame = requestAnimationFrame(() => {
      void load();
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      // Invalidate in-flight work AND clear loading if this was the active request.
      // Activity hide runs this cleanup while preserving state — without this,
      // loading stays true forever when the route is shown again.
      if (requestId === requestIdRef.current) {
        requestIdRef.current += 1;
        requestAnimationFrame(() => {
          setLoading(false);
        });
      }
      controller.abort();
    };
  }, [path]);

  const create = useCallback(
    async (body: unknown) => {
      setSaving(true);
      setError(null);
      try {
        const created = await apiClient.create<T>(path, body);
        setItems((prev) => [...prev, created]);
        return created;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Create failed";
        setError(message);
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [path],
  );

  const update = useCallback(
    async (id: string, body: unknown) => {
      setSaving(true);
      setError(null);
      try {
        const updated = await apiClient.update<T>(path, id, body);
        setItems((prev) =>
          prev.map((item) => (item.id === id ? updated : item)),
        );
        return updated;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Update failed";
        setError(message);
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [path],
  );

  const remove = useCallback(
    async (id: string) => {
      setSaving(true);
      setError(null);
      try {
        await apiClient.remove(path, id);
        setItems((prev) => prev.filter((item) => item.id !== id));
      } catch (err) {
        const message = err instanceof Error ? err.message : "Delete failed";
        setError(message);
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [path],
  );

  return { items, loading, error, saving, refresh, create, update, remove };
}
