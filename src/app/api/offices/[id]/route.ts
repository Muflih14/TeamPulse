import { createItemHandlers } from "@server/http";
import { officeRepository } from "@server/db";
import { validateOfficeUpdate } from "@server/validators";

const handlers = createItemHandlers(officeRepository, validateOfficeUpdate);

export const GET = handlers.GET;
export const PUT = handlers.PUT;
export const DELETE = handlers.DELETE;
