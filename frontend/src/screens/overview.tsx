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
        <p className="label">Operations</p>
        <h1 className="headline mt-2">Staff overview</h1>
        <p className="subtitle mt-2 max-w-2xl">
          Manage people, offices, shifts, and daily work tracking from one place.
          Shared repositories and UI primitives keep later refactors low-friction.
        </p>
      </div>

      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-line bg-white px-4 py-5"
          >
            <p className="body-muted">{stat.label}</p>
            <p className="stat mt-1">{loading ? "…" : stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {OVERVIEW_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="card-link"
          >
            <h2 className="title-sm">{link.title}</h2>
            <p className="body-muted mt-1">{link.blurb}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
