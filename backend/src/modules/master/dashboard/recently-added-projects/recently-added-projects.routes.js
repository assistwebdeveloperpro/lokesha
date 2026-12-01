const express = require("express");
const validate = require("../../../../middlewares/validate.middleware");
const adminAuthMiddleware = require("../../../../middlewares/admin-auth.middleware");
const controller = require("./recently-added-projects.controller");
const {
  searchQuerySchema,
  entriesQuerySchema,
  addProjectsSchema,
  reorderSchema,
  projectIdParamSchema,
} = require("./recently-added-projects.validation");

const router = express.Router();

router.use(adminAuthMiddleware);

router.get("/search", validate.validateQuery(searchQuerySchema), controller.searchProjects);
router.get("/", validate.validateQuery(entriesQuerySchema), controller.listEntries);
router.post("/", validate(addProjectsSchema), controller.addProjects);
router.put("/order", validate(reorderSchema), controller.saveOrder);
router.delete("/:projectId", validate.validateParams(projectIdParamSchema), controller.removeProject);

module.exports = router;
