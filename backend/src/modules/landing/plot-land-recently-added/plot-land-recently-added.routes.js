const express = require("express");
const { validateQuery } = require("../../../middlewares/validate.middleware");
const controller = require("./plot-land-recently-added.controller");
const { listQuerySchema } = require("./plot-land-recently-added.validation");

const router = express.Router();

router.get("/", validateQuery(listQuerySchema), controller.listPlotLandRecentlyAdded);

module.exports = router;
