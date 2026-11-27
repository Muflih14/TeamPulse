import { createCollectionHandlers } from "@server/http";
import { workDurationRepository } from "@server/db";
import { validateWorkDurationCreate } from "@server/validators";

const handlers = createCollectionHandlers(
  workDurationRepository,
  validateWorkDurationCreate,
);

export const GET = handlers.GET;
export const POST = handlers.POST;
