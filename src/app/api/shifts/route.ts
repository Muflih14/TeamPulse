import { createCollectionHandlers } from "@server/http";
import { shiftRepository } from "@server/db";
import { validateShiftCreate } from "@server/validators";

const handlers = createCollectionHandlers(shiftRepository, validateShiftCreate);

export const GET = handlers.GET;
export const POST = handlers.POST;
