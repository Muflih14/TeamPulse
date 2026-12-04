"use client";

import Link from "next/link";
import { API_PATHS, OVERVIEW_LINKS } from "@/constants";
import { useResource } from "@/hooks";
import type {
  Office,
  Shift,
  ShiftAssignment,
  Staff,
  StaffOfficeAssignment,
  WorkDuration,
} from "@/types";

export function OverviewScreen() {
  const staff = useResource<Staff>(API_PATHS.staff);
  const offices = useResource<Office>(API_PATHS.offices);
  const shifts = useResource<Shift>(API_PATHS.shifts);
  const shiftAssignments = useResource<ShiftAssignment>(
    API_PATHS.shiftAssignments,
  );
  const workDurations = useResource<WorkDuration>(API_PATHS.workDurations);
  const officeAssignments = useResource<StaffOfficeAssignment>(
    API_PATHS.officeAssignments,
  );

  const stats = [
    { label: "Staff", value: staff.items.length },
    { label: "Offices", value: offices.items.length },
    { label: "Shifts", value: shifts.items.length },
    {
      label: "Assignments",
      value:
        shiftAssignments.items.length +
        officeAssignments.items.length +
        workDurations.items.length,
    },
  ];

  const loading =
    staff.loading ||
    offices.loading ||
    shifts.loading ||
    shiftAssignments.loading;

  return (
    <section>
      <div className="mb-8">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
          Operations
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl tracking-tight text-[var(--ink)]">
          StaffDesk overview
        </h1>
        <p className="mt-2 max-w-2xl text-[var(--ink-muted)]">
          Manage people, offices, shifts, and daily work tracking from one place.
          Shared repositories and UI primitives keep later refactors low-friction.
        </p>
      </div>

      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-[var(--line)] bg-white px-4 py-5"
          >
            <p className="text-sm text-[var(--ink-muted)]">{stat.label}</p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-3xl text-[var(--ink)]">
              {loading ? "…" : stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {OVERVIEW_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-xl border border-[var(--line)] bg-white px-5 py-5 transition hover:border-[var(--accent)] hover:shadow-sm"
          >
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
              {link.title}
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">{link.blurb}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
