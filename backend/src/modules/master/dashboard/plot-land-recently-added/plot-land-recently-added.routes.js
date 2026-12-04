const express = require("express");
const validate = require("../../../../middlewares/validate.middleware");
const adminAuthMiddleware = require("../../../../middlewares/admin-auth.middleware");
const controller = require("./plot-land-recently-added.controller");
const {
  searchQuerySchema,
  addPropertiesSchema,
  reorderSchema,
  propertyIdParamSchema,
} = require("./plot-land-recently-added.validation");

const router = express.Router();

router.use(adminAuthMiddleware);

router.get("/search", validate.validateQuery(searchQuerySchema), controller.searchProperties);
router.get("/", controller.listEntries);
router.post("/", validate(addPropertiesSchema), controller.addProperties);
router.put("/order", validate(reorderSchema), controller.saveOrder);
router.delete("/:propertyId", validate.validateParams(propertyIdParamSchema), controller.removeProperty);

module.exports = router;
