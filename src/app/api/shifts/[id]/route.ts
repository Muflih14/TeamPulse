import { createItemHandlers } from "@server/http";
import { shiftRepository } from "@server/db";
import { validateShiftUpdate } from "@server/validators";

const handlers = createItemHandlers(shiftRepository, validateShiftUpdate);

export const GET = handlers.GET;
export const PUT = handlers.PUT;
export const DELETE = handlers.DELETE;
