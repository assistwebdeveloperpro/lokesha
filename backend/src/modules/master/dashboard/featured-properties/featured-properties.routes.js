const express = require("express");
const validate = require("../../../../middlewares/validate.middleware");
const adminAuthMiddleware = require("../../../../middlewares/admin-auth.middleware");
const { createController } = require("./featured-properties.controller");
const { FEATURED_TYPES } = require("./featured-properties.config");
const { addPropertiesSchema, reorderSchema, propertyIdParamSchema } = require("./featured-properties.validation");

function createFeaturedPropertiesRouter(featuredType) {
  const router = express.Router();
  const controller = createController(featuredType);

  router.use(adminAuthMiddleware);

  router.get(
    "/search",
    validate.validateQuery(FEATURED_TYPES[featuredType].searchQuerySchema),
    controller.searchProperties
  );
  router.get("/", controller.listEntries);
  router.post("/", validate(addPropertiesSchema), controller.addProperties);
  router.put("/order", validate(reorderSchema), controller.saveOrder);
  router.delete("/:propertyId", validate.validateParams(propertyIdParamSchema), controller.removeProperty);

  return router;
}

module.exports = {
  adminPgFeaturedRoutes: createFeaturedPropertiesRouter("pg"),
  adminPlotLandFeaturedRoutes: createFeaturedPropertiesRouter("plot_land"),
};
