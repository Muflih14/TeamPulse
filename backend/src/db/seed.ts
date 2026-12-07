import type { AppData } from "../types/index.js";

const now = new Date().toISOString();

/** Seed data used when the JSON store is empty. Easy to replace with a DB later. */
export const seedData: AppData = {
  offices: [
    {
      id: "office-hq",
      name: "Headquarters",
      code: "HQ",
      address: "100 Market Street",
      city: "San Francisco",
      capacity: 120,
      created_at: now,
      updated_at: now,
    },
    {
      id: "office-east",
      name: "East Hub",
      code: "EAST",
      address: "45 Lexington Ave",
      city: "New York",
      capacity: 80,
      created_at: now,
      updated_at: now,
    },
  ],
  shifts: [
    {
      id: "shift-morning",
      name: "Morning",
      startTime: "08:00",
      endTime: "16:00",
      description: "Standard morning coverage",
      created_at: now,
      updated_at: now,
    },
    {
      id: "shift-evening",
      name: "Evening",
      startTime: "16:00",
      endTime: "00:00",
      description: "Evening coverage",
      created_at: now,
      updated_at: now,
    },
  ],
  staff: [
    {
      id: "staff-1",
      firstName: "Amina",
      lastName: "Okoro",
      email: "amina.okoro@example.com",
      phone: "+1 415 555 0101",
      role: "Operations Lead",
      status: "active",
      officeId: "office-hq",
      created_at: now,
      updated_at: now,
    },
    {
      id: "staff-2",
      firstName: "Jonas",
      lastName: "Reed",
      email: "jonas.reed@example.com",
      phone: "+1 212 555 0144",
      role: "Floor Supervisor",
      status: "active",
      officeId: "office-east",
      created_at: now,
      updated_at: now,
    },
  ],
  shiftAssignments: [
    {
      id: "sa-1",
      staffId: "staff-1",
      shiftId: "shift-morning",
      date: new Date().toISOString().slice(0, 10),
      notes: "Primary floor lead",
      created_at: now,
      updated_at: now,
    },
  ],
  workDurations: [
    {
      id: "wd-1",
      staffId: "staff-1",
      date: new Date().toISOString().slice(0, 10),
      hoursWorked: 8,
      notes: "Full day",
      created_at: now,
      updated_at: now,
    },
  ],
  staffOfficeAssignments: [
    {
      id: "soa-1",
      staffId: "staff-1",
      officeId: "office-hq",
      startDate: "2025-01-01",
      endDate: null,
      isPrimary: true,
      created_at: now,
      updated_at: now,
    },
    {
      id: "soa-2",
      staffId: "staff-2",
      officeId: "office-east",
      startDate: "2025-03-01",
      endDate: null,
      isPrimary: true,
      created_at: now,
      updated_at: now,
    },
  ],
};
