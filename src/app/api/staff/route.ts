import { createCollectionHandlers } from "@server/http";
import { staffRepository } from "@server/db";
import { validateStaffCreate } from "@server/validators";

const handlers = createCollectionHandlers(staffRepository, validateStaffCreate);

export const GET = handlers.GET;
export const POST = handlers.POST;
