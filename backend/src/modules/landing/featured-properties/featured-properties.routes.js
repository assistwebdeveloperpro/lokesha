const express = require("express");
const { validateQuery } = require("../../../middlewares/validate.middleware");
const { createController } = require("./featured-properties.controller");
const { FEATURED_TYPES } = require("./featured-properties.config");

function createFeaturedPropertiesRouter(featuredType) {
  const router = express.Router();
  const controller = createController(featuredType);

  router.get("/", validateQuery(FEATURED_TYPES[featuredType].listQuerySchema), controller.listFeatured);
  return router;
}

module.exports = {
  pgFeaturedRoutes: createFeaturedPropertiesRouter("pg"),
  plotLandFeaturedRoutes: createFeaturedPropertiesRouter("plot_land"),
};
