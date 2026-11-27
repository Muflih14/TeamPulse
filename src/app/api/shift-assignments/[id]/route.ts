import { createItemHandlers } from "@server/http";
import { shiftAssignmentRepository } from "@server/db";
import { validateShiftAssignmentUpdate } from "@server/validators";

const handlers = createItemHandlers(
  shiftAssignmentRepository,
  validateShiftAssignmentUpdate,
);

export const GET = handlers.GET;
export const PUT = handlers.PUT;
export const DELETE = handlers.DELETE;
