import { createItemHandlers } from "@server/http";
import { staffRepository } from "@server/db";
import { validateStaffUpdate } from "@server/validators";

const handlers = createItemHandlers(staffRepository, validateStaffUpdate);

export const GET = handlers.GET;
export const PUT = handlers.PUT;
export const DELETE = handlers.DELETE;
