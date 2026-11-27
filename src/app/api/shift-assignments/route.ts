import { createCollectionHandlers } from "@server/http";
import { shiftAssignmentRepository } from "@server/db";
import { validateShiftAssignmentCreate } from "@server/validators";

const handlers = createCollectionHandlers(
  shiftAssignmentRepository,
  validateShiftAssignmentCreate,
);

export const GET = handlers.GET;
export const POST = handlers.POST;
