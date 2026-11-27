import { createCollectionHandlers } from "@server/http";
import { staffOfficeAssignmentRepository } from "@server/db";
import { validateStaffOfficeAssignmentCreate } from "@server/validators";

const handlers = createCollectionHandlers(
  staffOfficeAssignmentRepository,
  validateStaffOfficeAssignmentCreate,
);

export const GET = handlers.GET;
export const POST = handlers.POST;
