"use client";

import type { ReactNode } from "react";

/**
 * App-wide providers shell.
 * Add theme, auth, or query clients here without touching layouts/screens.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
