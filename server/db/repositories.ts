import { createRepository } from "@server/db/create-repository";

/** One repo per collection — swap implementations here during a later refactor. */
export const staffRepository = createRepository("staff");
export const officeRepository = createRepository("offices");
export const shiftRepository = createRepository("shifts");
export const shiftAssignmentRepository = createRepository("shiftAssignments");
export const workDurationRepository = createRepository("workDurations");
export const staffOfficeAssignmentRepository = createRepository(
  "staffOfficeAssignments",
);
