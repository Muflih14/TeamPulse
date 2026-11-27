import { createItemHandlers } from "@server/http";
import { staffOfficeAssignmentRepository } from "@server/db";
import { validateStaffOfficeAssignmentUpdate } from "@server/validators";

const handlers = createItemHandlers(
  staffOfficeAssignmentRepository,
  validateStaffOfficeAssignmentUpdate,
);

export const GET = handlers.GET;
export const PUT = handlers.PUT;
export const DELETE = handlers.DELETE;
