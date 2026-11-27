import { createCollectionHandlers } from "@server/http";
import { officeRepository } from "@server/db";
import { validateOfficeCreate } from "@server/validators";

const handlers = createCollectionHandlers(
  officeRepository,
  validateOfficeCreate,
);

export const GET = handlers.GET;
export const POST = handlers.POST;
