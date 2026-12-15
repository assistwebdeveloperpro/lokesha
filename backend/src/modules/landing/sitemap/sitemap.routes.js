const express = require("express");
const { validateQuery } = require("../../../middlewares/validate.middleware");
const controller = require("./sitemap.controller");
const {
  localitiesQuerySchema,
  cityQuerySchema,
  cityPropertiesQuerySchema,
  listingsQuerySchema,
} = require("./sitemap.validation");

const router = express.Router();

router.get("/cities", controller.listCities);
router.get("/localities", validateQuery(localitiesQuerySchema), controller.listLocalities);
router.get("/residential", validateQuery(cityQuerySchema), controller.listResidential);
router.get("/projects", validateQuery(cityQuerySchema), controller.listProjects);
router.get("/properties", validateQuery(cityPropertiesQuerySchema), controller.listProperties);
router.get("/listings", validateQuery(listingsQuerySchema), controller.listListings);

module.exports = router;
