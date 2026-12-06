import { Router } from "express";
import {
  createCollectionHandlers,
  createItemHandlers,
} from "../http/index.js";
import {
  officeRepository,
  shiftAssignmentRepository,
  shiftRepository,
  staffOfficeAssignmentRepository,
  staffRepository,
  workDurationRepository,
} from "../db/index.js";
import {
  validateOfficeCreate,
  validateOfficeUpdate,
  validateShiftAssignmentCreate,
  validateShiftAssignmentUpdate,
  validateShiftCreate,
  validateShiftUpdate,
  validateStaffCreate,
  validateStaffOfficeAssignmentCreate,
  validateStaffOfficeAssignmentUpdate,
  validateStaffUpdate,
  validateWorkDurationCreate,
  validateWorkDurationUpdate,
} from "../validators/index.js";

function mountResource(
  router: Router,
  path: string,
  collection: ReturnType<typeof createCollectionHandlers>,
  item: ReturnType<typeof createItemHandlers>,
) {
  router.get(path, collection.list);
  router.post(path, collection.create);
  router.get(`${path}/:id`, item.get);
  router.put(`${path}/:id`, item.update);
  router.delete(`${path}/:id`, item.remove);
}

export function createApiRouter(): Router {
  const router = Router();

  mountResource(
    router,
    "/staff",
    createCollectionHandlers(staffRepository, validateStaffCreate),
    createItemHandlers(staffRepository, validateStaffUpdate),
  );

  mountResource(
    router,
    "/offices",
    createCollectionHandlers(officeRepository, validateOfficeCreate),
    createItemHandlers(officeRepository, validateOfficeUpdate),
  );

  mountResource(
    router,
    "/shifts",
    createCollectionHandlers(shiftRepository, validateShiftCreate),
    createItemHandlers(shiftRepository, validateShiftUpdate),
  );

  mountResource(
    router,
    "/shift-assignments",
    createCollectionHandlers(
      shiftAssignmentRepository,
      validateShiftAssignmentCreate,
    ),
    createItemHandlers(
      shiftAssignmentRepository,
      validateShiftAssignmentUpdate,
    ),
  );

  mountResource(
    router,
    "/work-durations",
    createCollectionHandlers(
      workDurationRepository,
      validateWorkDurationCreate,
    ),
    createItemHandlers(workDurationRepository, validateWorkDurationUpdate),
  );

  mountResource(
    router,
    "/office-assignments",
    createCollectionHandlers(
      staffOfficeAssignmentRepository,
      validateStaffOfficeAssignmentCreate,
    ),
    createItemHandlers(
      staffOfficeAssignmentRepository,
      validateStaffOfficeAssignmentUpdate,
    ),
  );

  router.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  return router;
}
