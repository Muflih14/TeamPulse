"use client";

import type { ReactNode } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";

interface ResourcePageProps {
  title: string;
  description: string;
  onCreate: () => void;
  createLabel?: string;
  loading?: boolean;
  error?: string | null;
  children: ReactNode;
}

/** Shared page chrome for CRUD screens — keeps headers/actions consistent. */
export function ResourcePage({
  title,
  description,
  onCreate,
  createLabel = "Add new",
  loading,
  error,
  children,
}: ResourcePageProps) {
  return (
    <section>
      <PageHeader
        title={title}
        description={description}
        actions={
          <Button type="button" onClick={onCreate}>
            {createLabel}
          </Button>
        }
      />
      {error ? (
        <p className="body-sm mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-red-700">
          {error}
        </p>
      ) : null}
      {loading ? (
        <p className="body-muted mb-4" aria-live="polite">
          Loading…
        </p>
      ) : null}
      {/* Keep children mounted so a stuck/flickering loading flag never blanks the page */}
      <div className={loading ? "pointer-events-none opacity-60" : undefined}>
        {children}
      </div>
    </section>
  );
}
