import { createItemHandlers } from "@server/http";
import { workDurationRepository } from "@server/db";
import { validateWorkDurationUpdate } from "@server/validators";

const handlers = createItemHandlers(
  workDurationRepository,
  validateWorkDurationUpdate,
);

export const GET = handlers.GET;
export const PUT = handlers.PUT;
export const DELETE = handlers.DELETE;
